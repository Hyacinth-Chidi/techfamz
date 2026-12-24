/** Talks to OpenRouter: asks a model, searches the web, and moves to the next key when one runs out. */

const CHAT_URL = "https://openrouter.ai/api/v1/chat/completions";
const TIMEOUT_MS = 240_000;
const SEARCH_TOKENS = 3000;
const RETRY_KEY_AFTER_MS = 24 * 3_600_000;

export type KeyStatus = "ready" | "no-credit" | "limit-reached" | "invalid";
export type LiveKey = { id: string; secret: string; status: KeyStatus; statusAt: Date | null };
export type AiReply = { text: string; model: string; costUsd: number };
export type SearchHit = { url: string; title: string };
export type Ai = {
  complete(p: { system: string; user: string; maxTokens: number }): Promise<AiReply>;
  search(query: string, sites: string[]): Promise<AiReply & { hits: SearchHit[] }>;
};

/** Nothing can work right now. Try again at the next hourly call. */
export class AiWaitError extends Error {}

/** This attempt failed. It may still have cost something. */
export class AiFailError extends Error {
  costUsd: number;
  constructor(message: string, costUsd = 0) {
    super(message);
    this.costUsd = costUsd;
  }
}

type Annotation = { type?: string; url_citation?: { url?: string; title?: string } };
type ChatAnswer = {
  model?: string;
  error?: { message?: string; metadata?: { limit_source?: string } };
  choices?: { finish_reason?: string; error?: { message?: string }; message?: { content?: string | null; annotations?: Annotation[] } }[];
  usage?: { cost?: number };
};

export function createAi(o: {
  keys: LiveKey[];
  models: string[];
  /** The models that can use tools, which web search needs. */
  searchModels: string[];
  onKeyStatus(id: string, status: KeyStatus): Promise<void>;
  fetch?: typeof fetch;
  now?: () => Date;
}): Ai {
  const send = o.fetch ?? fetch;
  const now = o.now ?? (() => new Date());
  const keys = o.keys.map((k) => ({ ...k }));

  const usable = (k: LiveKey) => k.status === "ready" || !k.statusAt || now().getTime() - k.statusAt.getTime() >= RETRY_KEY_AFTER_MS;

  async function mark(key: LiveKey, status: KeyStatus) {
    key.status = status;
    key.statusAt = now();
    await o.onKeyStatus(key.id, status);
  }

  async function ask(body: { models: string[] } & Record<string, unknown>, isSearch = false): Promise<ChatAnswer> {
    // OpenRouter would choose a model itself, and it might not be free
    if (body.models.length === 0) throw new AiWaitError("No model is chosen yet. Choose one on the AI Writer page.");
    for (const key of keys.filter(usable)) {
      const hide = (text: string) => text.replaceAll(key.secret, "[key]").slice(0, 300);
      let status: number;
      let answer: ChatAnswer | null;
      try {
        const res = await send(CHAT_URL, {
          method: "POST",
          headers: { Authorization: `Bearer ${key.secret}`, "Content-Type": "application/json" },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        status = res.status;
        answer = await res.json().catch(() => null);
      } catch (error) {
        const timedOut = error instanceof Error && error.name === "TimeoutError";
        throw new AiFailError(timedOut ? "The model took too long to answer." : "Could not reach OpenRouter.");
      }

      const limitSource = answer?.error?.metadata?.limit_source ?? "";
      if (status === 401) {
        await mark(key, "invalid");
        continue;
      }
      if (status === 402) {
        if (limitSource === "openrouter_in_flight_budget") throw new AiWaitError("OpenRouter is still finishing earlier requests.");
        // A search always costs money. Without credit the free models still work, so the key stays in use
        if (!isSearch) await mark(key, "no-credit");
        continue;
      }
      if (status === 403 && limitSource.startsWith("openrouter_")) {
        if (!isSearch) await mark(key, "limit-reached");
        continue;
      }
      // More keys do not raise OpenRouter's free limit, so switching would not help
      if (status === 429) {
        if (limitSource.startsWith("upstream_")) throw new AiWaitError("The model is busy right now. Try again in a few minutes, or add a backup model.");
        throw new AiWaitError("OpenRouter's request limit is reached for now.");
      }

      if (key.status !== "ready" && status === 200) await mark(key, "ready");
      const problem = answer?.error ?? answer?.choices?.[0]?.error;
      const costUsd = answer?.usage?.cost ?? 0;
      if (status !== 200 || !answer || problem) {
        throw new AiFailError(`OpenRouter answered with an error: ${hide(problem?.message ?? `HTTP ${status}`)}`, costUsd);
      }
      return answer;
    }
    if (isSearch) throw new AiFailError("no OpenRouter key has credit for it.");
    throw new AiWaitError("No OpenRouter key can be used right now. Check your keys.");
  }

  const reply = (answer: ChatAnswer): AiReply => ({
    text: answer.choices?.[0]?.message?.content?.trim() ?? "",
    model: answer.model ?? "",
    costUsd: answer.usage?.cost ?? 0,
  });
  const messages = (system: string, user: string) => [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
  /**
   * Thinking counts towards the length limit, so it gets a fixed share. Some models ignore
   * `effort` and think until nothing is left for the answer. OpenRouter refuses both together.
   */
  const thinking = (maxTokens: number) => ({ max_tokens: Math.max(1024, Math.round(maxTokens / 5)), exclude: true });

  return {
    async complete({ system, user, maxTokens }) {
      const answer = await ask({ models: o.models, messages: messages(system, user), max_tokens: maxTokens, reasoning: thinking(maxTokens) });
      const result = reply(answer);
      if (answer.choices?.[0]?.finish_reason === "length") {
        throw new AiFailError("The model's answer was cut off before it was finished. If this happens again, choose another model.", result.costUsd);
      }
      if (!result.text) throw new AiFailError("The model gave an empty answer.", result.costUsd);
      return result;
    },

    async search(query, sites) {
      if (o.searchModels.length === 0) return { text: "", model: "", costUsd: 0, hits: [] };
      const request = {
        models: o.searchModels,
        messages: messages("Search the web once for news reports about the story you are given. Then list the pages you found, with their links.", query),
        max_tokens: SEARCH_TOKENS,
        reasoning: thinking(SEARCH_TOKENS),
        tools: [
          {
            type: "openrouter:web_search",
            parameters: { engine: "exa", max_results: 6, max_uses: 1, ...(sites.length > 0 && { allowed_domains: sites }) },
          },
        ],
      };
      const answer = await ask(request, true);
      const hits = new Map<string, SearchHit>();
      for (const { url_citation: c } of answer.choices?.[0]?.message?.annotations ?? []) {
        if (c?.url && !hits.has(c.url)) hits.set(c.url, { url: c.url, title: c.title ?? "" });
      }
      return { ...reply(answer), hits: [...hits.values()] };
    },
  };
}

export type ModelInfo = {
  id: string;
  name: string;
  free: boolean;
  inputPerMillion: number;
  outputPerMillion: number;
  canSearch: boolean;
};

type RawModel = {
  id?: string;
  name?: string;
  pricing?: { prompt?: string; completion?: string };
  architecture?: { output_modalities?: string[] };
  supported_parameters?: string[];
  endpoints?: string[];
} | null;

/**
 * Text models with a known price, by name. Leaves out image and music models, routers whose
 * price varies, and batch models, which can take a day to answer.
 */
export function parseModels(json: unknown): ModelInfo[] {
  const data = (json as { data?: RawModel[] } | null)?.data;
  if (!Array.isArray(data)) return [];
  return data
    .flatMap((m) => {
      const input = Number(m?.pricing?.prompt ?? NaN);
      const output = Number(m?.pricing?.completion ?? NaN);
      const onlyText = m?.architecture?.output_modalities?.join() === "text";
      if (!m?.id || !onlyText || !(input >= 0) || !(output >= 0)) return [];
      if (m.id.endsWith(":batch") || (m.endpoints && !m.endpoints.some((e) => e.endsWith("/chat/completions")))) return [];
      const perMillion = (price: number) => Number((price * 1_000_000).toFixed(4));
      return {
        id: m.id,
        name: m.name ?? m.id,
        free: input === 0 && output === 0,
        inputPerMillion: perMillion(input),
        outputPerMillion: perMillion(output),
        canSearch: m.supported_parameters?.includes("tools") ?? false,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}
