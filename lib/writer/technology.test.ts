import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_TOPICS } from "./config.ts";
import { fitsTheBlog } from "./technology.ts";

const topic = (name: string) => DEFAULT_TOPICS.find((t) => t.name === name)!;
const GLOBAL = topic("Global news");
const fits = (title: string, url = "https://channelstv.com/a", t: { searchSites: string[] } = GLOBAL) => fitsTheBlog({ title, url }, t);

test("politics, crime, sport and accidents from a general news website stay out", () => {
  for (const title of [
    "2027: ADC Warns Tinubu Against Alleged Moves To Block Atiku, Other Candidates",
    "Man Utd Beat Forest To Climb Out Of Premier League Relegation Zone",
    "Two Dead, Four Injured In Engine Oil Drum Explosion In Kano",
    "NDLEA Arrests Businessman Over 21.45kg Cocaine Concealed In Dried Fish",
    "CPPE projects 5.5% GDP growth for Nigeria in 2027, warns of election risks",
    "Drone attack kills nine in border town",
    "Fires return to the Amazon as the dry season ends",
    "Governor said he will maintain peace, aides explain",
    "Protesters hack down trees along the road",
    "Clearing peatlands exposes loophole in paper giant APP’s sustainability pledge",
  ]) assert.equal(fits(title), false, title);
});

test("technology from the same websites stays in", () => {
  for (const title of [
    "Nigeria opens its first AI data centre in Lagos",
    "Hackers steal customer data from three Kenyan banks",
    "NCC fines telecom companies over poor network quality",
    "Starlink raises its prices in Nigeria",
    "Senate passes bill to protect children on social media",
    "New satellite will bring broadband to rural schools",
    "Google opens a cloud region in Johannesburg",
    "UN adopts first treaty on artificial intelligence",
    "Lagos startup raises $10m for electric vehicles",
    "New app helps farmers in Ghana find buyers",
    "Wikipedia volunteers are making Nigeria visible online",
  ]) assert.equal(fits(title), true, title);
});

test("websites that only write about technology are not filtered by words", () => {
  assert.equal(fits("Animating worlds", "https://openai.com/a", topic("AI")), true);
  assert.equal(fits("Moniepoint buys a bank in Kenya", "https://techcabal.com/a", topic("Tech updates")), true);
});

test("a general news website is filtered in every topic, and so is a new website in a general topic", () => {
  assert.equal(fits("Senate rejects the budget", "https://www.premiumtimesng.com/a", topic("Tech updates")), false);
  assert.equal(fits("Senate rejects the budget", "https://new-paper.test/a"), false);
  assert.equal(fits("Senate rejects the budget", "https://new-paper.test/a", { searchSites: [] }), true, "a topic of the owner's own keeps its headlines");
});
