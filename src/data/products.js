/* ============================================================
   Room For Golf product dataset — SEED DATA (illustrative 2026).
   VERIFY every value + affiliate term before production.
   See schema.md for field definitions.
   ============================================================ */

export const RETAILERS = [
  { name: "PlayBetter",       rate: "5–10%", network: "In-house (Impact-style)" },
  { name: "Rain or Shine",    rate: "5–15%", network: "ShareASale" },
  { name: "Shop Indoor Golf", rate: "3–10%", network: "CJ / Affiliately" },
];

export const SOFTWARE = {
  gspro:   { name: "GSPro",              price: 299, model: "one-time",     platforms: ["windows"],                    note: "Community favorite; Windows only" },
  e6:      { name: "E6 Connect",         price: 299, model: "/yr",          platforms: ["windows", "tablet"],          note: "Cross-platform subscription" },
  fsx:     { name: "FSX Play",           price: 0,   model: "often bundled",platforms: ["windows"],                    note: "Foresight ecosystem" },
  awesome: { name: "Awesome Golf",       price: 200, model: "/yr",          platforms: ["windows", "tablet"],          note: "Casual, family-friendly" },
  native:  { name: "Native app (incl.)", price: 0,   model: "included",     platforms: ["windows", "mac", "tablet"],   note: "Bundled practice/play app" },
};

// editorial.* are PLACEHOLDERS — replace with your own hands-on words.
export const LMS = [
  { id: "r10", name: "Garmin Approach R10", brand: "Garmin", price: 599, tech: "radar", placement: "behind", minCeiling: 8.0, minDepth: 16, clubData: "limited", accuracy: 2, platforms: ["windows","mac","tablet"], software: ["native","e6","gspro"], affiliate: true, tier: "budget",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the R10 as an entry point.]", pros: ["Lowest-cost real ball data", "Portable, works indoor/outdoor"], cons: ["Limited club data", "Radar needs room depth"] } },
  { id: "mlm2", name: "Rapsodo MLM2PRO", brand: "Rapsodo", price: 699, tech: "hybrid", placement: "behind", minCeiling: 8.0, minDepth: 15, clubData: "limited", accuracy: 2, platforms: ["tablet"], software: ["native","e6"], affiliate: true, tier: "budget",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the MLM2PRO.]", pros: ["Camera + radar combo", "Great practice video features"], cons: ["iOS/Android-centric", "Depth-hungry"] } },
  { id: "square", name: "Square Golf", brand: "Square", price: 699, tech: "hybrid", placement: "side", minCeiling: 8.0, minDepth: 12, clubData: "limited", accuracy: 3, platforms: ["windows","tablet"], software: ["native","e6","awesome"], affiliate: true, tier: "budget",
    editorial: { verdict: "[PLACEHOLDER — your verdict on Square Golf for tight rooms.]", pros: ["Side placement fits shallow rooms", "Strong value"], cons: ["Newer ecosystem", "Limited club metrics"] } },
  { id: "mevo", name: "FlightScope Mevo+", brand: "FlightScope", price: 2000, tech: "radar", placement: "behind", minCeiling: 8.5, minDepth: 16, clubData: "full", accuracy: 4, platforms: ["windows","tablet"], software: ["native","gspro","e6","awesome"], affiliate: true, tier: "mid",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the Mevo+.]", pros: ["Full data at a mid price", "Wide software support"], cons: ["Radar needs 16 ft+ depth", "Alignment fussier than photometric"] } },
  { id: "skytrak", name: "SkyTrak+ (ST MAX)", brand: "SkyTrak", price: 2995, tech: "hybrid", placement: "side", minCeiling: 8.5, minDepth: 12, clubData: "full", accuracy: 4, platforms: ["windows","tablet"], software: ["native","gspro","e6","awesome"], affiliate: true, tier: "mid",
    editorial: { verdict: "[PLACEHOLDER — your verdict on SkyTrak+.]", pros: ["Side placement = space-friendly", "Huge software ecosystem"], cons: ["Some features are subscription-gated"] } },
  { id: "launchpro", name: "Bushnell Launch Pro", brand: "Bushnell", price: 3500, tech: "photometric", placement: "side", minCeiling: 8.5, minDepth: 12, clubData: "full", accuracy: 5, platforms: ["windows","tablet"], software: ["fsx","gspro","e6","awesome"], affiliate: true, tier: "premium",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the Launch Pro.]", pros: ["Near-pro accuracy", "Compact side placement"], cons: ["Club data behind a subscription tier"] } },
  { id: "gc3", name: "Foresight GC3", brand: "Foresight", price: 7000, tech: "photometric", placement: "side", minCeiling: 8.5, minDepth: 12, clubData: "full", accuracy: 5, platforms: ["windows","tablet"], software: ["fsx","gspro","e6"], affiliate: true, tier: "premium",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the GC3.]", pros: ["Pro-grade ball + club data", "Trusted by fitters"], cons: ["High price", "FSX ecosystem cost"] } },
  { id: "eyexo2", name: "Uneekor EYE XO2", brand: "Uneekor", price: 9000, tech: "photometric", placement: "overhead", minCeiling: 9.5, minDepth: 12, clubData: "full", accuracy: 5, platforms: ["windows"], software: ["native","gspro","e6"], affiliate: true, tier: "premium",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the EYE XO2.]", pros: ["Overhead = clean floor", "Rich club + impact data"], cons: ["Needs 9.5 ft+ ceiling", "Premium price"] } },
  { id: "trackman", name: "Trackman iO", brand: "Trackman", price: 19000, tech: "hybrid", placement: "overhead", minCeiling: 9.5, minDepth: 14, clubData: "full", accuracy: 5, platforms: ["windows","tablet"], software: ["native","gspro","e6"], affiliate: false, tier: "elite",
    editorial: { verdict: "[PLACEHOLDER — your verdict on the Trackman iO.]", pros: ["Industry-standard accuracy", "Overhead ceiling mount"], cons: ["Dealer-direct (no online affiliate link)", "Top of the price range"] } },
];

export const SCREENS = [
  { id: "net",    name: "Hitting net + side barriers", price: 250,  minWidth: 8,   quality: 1 },
  { id: "diy",    name: "DIY impact screen + frame",   price: 600,  minWidth: 9,   quality: 2 },
  { id: "encl8",  name: "Enclosure — 8 ft bay",         price: 1500, minWidth: 9.5, quality: 3 },
  { id: "encl10", name: "Enclosure — 10–12 ft bay",     price: 2500, minWidth: 12,  quality: 4 },
];
export const MATS = [
  { id: "m1", name: "Foam hitting mat",            price: 150, quality: 1 },
  { id: "m2", name: "Fairway-turf mat",            price: 450, quality: 2 },
  { id: "m3", name: "Premium combo/landing mat",   price: 750, quality: 3 },
];
export const PROJ = {
  standard: { id: "pstd",   name: "1080p standard-throw projector", price: 600 },
  short:    { id: "pshort", name: "Short-throw 1080p/4K projector", price: 900 },
};
export const PC = { id: "pc", name: "Windows mini-PC (sim-ready)", price: 900 };

/* ---- programmatic-page inputs (intros are PLACEHOLDERS) ---- */
export const BEST_LISTS = [
  { slug: "best-under-1000",         title: "Best Golf Launch Monitors Under $1,000",              intro: "[PLACEHOLDER — your intro: who this is for and how you picked.]", ids: ["square","r10","mlm2"] },
  { slug: "best-for-low-ceilings",   title: "Best Golf Simulators for Low Ceilings (Under 8.5 ft)", intro: "[PLACEHOLDER — your intro on low-ceiling setups.]",             ids: ["skytrak","launchpro","square"] },
  { slug: "best-for-improvement",    title: "Best Launch Monitors for Serious Game Improvement",    intro: "[PLACEHOLDER — your intro on data-driven practice.]",           ids: ["launchpro","gc3","skytrak","mevo"] },
  { slug: "best-for-small-rooms",    title: "Best Golf Simulators for Small Rooms",                 intro: "[PLACEHOLDER — your intro on shallow/narrow spaces.]",          ids: ["square","skytrak","launchpro"] },
  { slug: "best-budget-garage-setup",title: "Best Budget Garage Golf Simulator Setups",            intro: "[PLACEHOLDER — your intro on the classic garage build.]",       ids: ["r10","square","mevo"] },
  { slug: "best-portable",           title: "Best Portable Launch Monitors",                        intro: "[PLACEHOLDER — your intro on take-anywhere units.]",            ids: ["r10","mlm2","square"] },
];
export const COMPARISONS = [
  { a: "skytrak",   b: "mevo" },
  { a: "launchpro", b: "gc3" },
  { a: "r10",       b: "mlm2" },
  { a: "skytrak",   b: "launchpro" },
];

export const LM_BY_ID = Object.fromEntries(LMS.map((lm) => [lm.id, lm]));
