import { parseModels, type ModelInfo } from "./openrouter.ts";

const MODELS_URL = "https://openrouter.ai/api/v1/models";
const KEEP_MS = 3_600_000;

let kept: { at: number; models: ModelInfo[] } | null = null;

/** OpenRouter's current text models, or an empty list when it cannot be reached. */
export async function listModels(): Promise<ModelInfo[]> {
  if (kept && Date.now() - kept.at < KEEP_MS) return kept.models;
  try {
    const res = await fetch(MODELS_URL, { signal: AbortSignal.timeout(15_000), cache: "no-store" });
    const models = parseModels(await res.json());
    if (models.length > 0) kept = { at: Date.now(), models };
    return models;
  } catch {
    return kept?.models ?? [];
  }
}
