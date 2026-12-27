/** Techfamz writes about technology only, so other news from general news websites never reaches the AI. */
import { GENERAL_NEWS_SITES } from "./config.ts";
import { siteOf } from "./evidence.ts";

/** Words that name technology by themselves. Left out on purpose, because they often mean something else: drone (war), Amazon (the forest), online, data, power, network. */
const TECHNOLOGY = new RegExp(
  `\\b(?:${[
    "tech", "technolog(?:y|ies|ical)", "artificial intelligence", "machine learning", "chatbots?", "algorithms?", "deepfakes?", "robots?", "robotics?",
    "software", "smartphones?", "laptops?", "computers?", "computing", "supercomputers?", "semiconductors?", "chipmakers?", "microchips?", "gadgets?",
    "internet", "broadband", "fibre[- ]optic", "telecoms?", "telecommunications?", "[45]g", "satellites?", "websites?", "wikipedia", "social media", "digital", "e-?commerce", "start-?ups?", "fintechs?",
    "cyber\\w*", "hackers?", "hacked", "hacking", "malware", "ransomware", "phishing", "spyware", "data (?:breach(?:es)?|cent(?:re|er)s?|protection|privacy|leaks?)", "cloud computing",
    "crypto\\w*", "bitcoin", "stablecoins?", "blockchain", "electric (?:vehicles?|cars?|buses|motorcycles?)", "spacecraft", "quantum",
    "openai", "chatgpt", "anthropic", "gemini", "google", "microsoft", "nvidia", "samsung", "huawei", "spacex", "starlink", "tiktok", "whatsapp", "facebook", "instagram", "youtube", "android", "iphones?",
  ].join("|")})\\b`,
  "i",
);
/** Only with these capitals: "AI" is not the "ai" in a name, "APP" is a paper company, and "Meta" and "Apple" are companies. */
const TECHNOLOGY_NAMES = /\b(?:[Aa]pps?|AI|EVs?|Meta|Apple|NITDA|NCC|MTN|Airtel)\b/;

const isGeneral = (site: string) => GENERAL_NEWS_SITES.some((general) => site === general || site.endsWith(`.${general}`));

/**
 * Whether the AI may choose this headline. A headline from a general news website, or from any
 * website in a topic that holds such websites, has to name technology in its title.
 */
export function fitsTheBlog(headline: { title: string; url: string }, topic: { searchSites: string[] }): boolean {
  if (!isGeneral(siteOf(headline.url)) && !topic.searchSites.some(isGeneral)) return true;
  return TECHNOLOGY.test(headline.title) || TECHNOLOGY_NAMES.test(headline.title);
}
