/* ============================================================
   Room For Golf recommendation engine — DOM-free & framework-free.
   Imported by both the React island and (potentially) build-time code.
   Logic verified via Node test harness across edge cases.
   ============================================================ */
import { LMS, SOFTWARE, SCREENS, MATS, PROJ, PC } from "../data/products.js";

export function ceilingFit(ft) {
  if (ft >= 9)   return { level: "ok",    label: "Ideal",    note: "Full swing with any club." };
  if (ft >= 8.5) return { level: "ok",    label: "Good",     note: "Comfortable for most golfers." };
  if (ft >= 8)   return { level: "tight", label: "Workable", note: "OK for average height; tall golfers may clip driver." };
  return { level: "bad", label: "Too low", note: "Full driver swings not advised — consider short-game/iron focus." };
}
export const depthReq = (placement) => (placement === "behind" ? 16 : 12);
export function depthFit(ft, need) {
  if (ft >= need + 2) return { level: "ok",    label: "Ample" };
  if (ft >= need)     return { level: "tight", label: "Tight but OK" };
  return { level: "bad", label: "Too short" };
}
export function widthFit(ft, hand) {
  if (hand === "both") return ft >= 12 ? { level: "ok", label: "Both R&L" } : (ft >= 10 ? { level: "tight", label: "Both = tight" } : { level: "bad", label: "Too narrow for both" });
  if (ft >= 10)  return { level: "ok",    label: "Comfortable" };
  if (ft >= 8.5) return { level: "tight", label: "Single golfer" };
  return { level: "bad", label: "Very tight" };
}
function pickScreen(width, budgetLeft) {
  const fits = SCREENS.filter((s) => s.minWidth <= width);
  let best = fits[0] || SCREENS[0];
  for (const s of fits) if (s.price <= budgetLeft && s.quality > best.quality) best = s;
  return best;
}
function pickMat(budgetLeft) {
  let best = MATS[0];
  for (const m of MATS) if (m.price <= budgetLeft && m.quality > best.quality) best = m;
  return best;
}
function pickSoftware(lm, input) {
  const compat = lm.software.filter((k) => SOFTWARE[k]);
  const has = (k) => compat.includes(k);
  const serious = input.use === "improve" || input.prio === "accuracy";
  if (has("gspro") && (serious || input.haspc)) return "gspro";
  if (has("native")) return "native";
  for (const k of ["e6", "awesome", "fsx"]) if (has(k) && SOFTWARE[k].platforms.includes(input.platform)) return k;
  if (input.platform === "windows" || input.haspc) for (const k of ["e6", "awesome", "fsx"]) if (has(k)) return k;
  return compat[0];
}
function score(lm, input) {
  if (input.prio === "accuracy" || input.use === "improve") {
    const cd = { none: 0, limited: 1, full: 3 }[lm.clubData];
    return lm.accuracy * 2 + cd;
  }
  return (lm.accuracy + ({ none: 0, limited: 0.5, full: 1 }[lm.clubData])) / (lm.price / 1000) * 3;
}

export function recommend(input) {
  const notes = []; const RESERVE = 1000;
  const cf = ceilingFit(input.ceiling);
  const rank = (list) => list.map((lm) => {
    let s = score(lm, input);
    if (input.depth < depthReq(lm.placement) + 2) s -= 0.75;
    return { lm, s };
  }).sort((a, b) => b.s - a.s).map((x) => x.lm);

  let cand = LMS.filter((lm) => {
    if (lm.placement === "overhead" && input.ceiling < 9.5) return false;
    if (input.ceiling < lm.minCeiling) return false;
    if (input.depth < depthReq(lm.placement)) return false;
    return true;
  });
  if (cand.length === 0) {
    cand = LMS.filter((lm) => lm.placement === "side");
    notes.push({ t: "Your room is very constrained (low ceiling / short depth) — showing the most space-friendly monitors; expect a shorter enclosure and a short-throw projector.", warn: true });
  }
  const poolByScore = rank(cand);
  const affordable = poolByScore.filter((lm) => lm.price <= input.budget - RESERVE);
  let lm = affordable.length ? affordable[0] : cand.slice().sort((a, b) => a.price - b.price)[0];

  let swKey = pickSoftware(lm, input);
  let needPC = swKey === "gspro" && !input.haspc;

  const restCost = () => lm.price + SOFTWARE[swKey].price + (needPC ? PC.price : 0);
  let screen = pickScreen(input.width, Math.max(0, input.budget - restCost()));
  let mat = pickMat(Math.max(0, input.budget - restCost() - screen.price));
  let needShort = depthFit(input.depth, depthReq(lm.placement)).level !== "ok" || input.ceiling < 8.5;
  let proj = needShort ? PROJ.short : PROJ.standard;
  const total = () => lm.price + SOFTWARE[swKey].price + screen.price + mat.price + proj.price + (needPC ? PC.price : 0);

  let guard = 0;
  while (total() > input.budget && guard++ < 14) {
    if (mat.quality > 1) { mat = MATS[mat.quality - 2]; continue; }
    if (proj === PROJ.short && !needShort) { proj = PROJ.standard; continue; }
    if (screen.quality > 1) {
      const lower = SCREENS.filter((s) => s.minWidth <= input.width && s.quality < screen.quality).sort((a, b) => b.quality - a.quality)[0];
      if (lower) { screen = lower; continue; }
    }
    const cheaper = poolByScore.filter((x) => x.price < lm.price);
    if (cheaper.length) {
      lm = cheaper[0]; swKey = pickSoftware(lm, input); needPC = swKey === "gspro" && !input.haspc;
      needShort = depthFit(input.depth, depthReq(lm.placement)).level !== "ok" || input.ceiling < 8.5;
      if (!needShort && proj === PROJ.short) proj = PROJ.standard;
      continue;
    }
    break;
  }

  const sw = SOFTWARE[swKey];
  const over = total() - input.budget;
  const df = depthFit(input.depth, depthReq(lm.placement));
  const wf = widthFit(input.width, input.hand);

  if (over > 0) notes.push({ t: "This is the closest complete build — about $" + over.toLocaleString() + " over budget. Raise the budget, accept a smaller screen, or step down a monitor tier. (Realistic full-sim builds start around $1,500.)", warn: true });
  if (needPC) notes.push({ t: input.platform === "windows"
      ? "GSPro needs a Windows PC — a sim-ready mini-PC is included; uncheck the box if you already own one."
      : "GSPro is Windows-only — a sim-ready Windows mini-PC is included. Prefer to stay on " + (input.platform === "mac" ? "Mac" : "iPad/Apple TV") + "? Switch to E6 Connect or the native app and drop the PC.", warn: false });
  if (!lm.affiliate) notes.push({ t: lm.name + " is sold dealer-direct — there's no online affiliate link; you'd buy through a certified dealer.", warn: false });
  if (cf.level === "bad") notes.push({ t: "At " + input.ceiling + " ft, full driver swings are risky. A photometric side monitor + shorter enclosure helps; many low-ceiling owners focus on irons and short game.", warn: true });
  if (wf.level === "bad") notes.push({ t: "Width (" + input.width + " ft) is tight" + (input.hand === "both" ? " for both right- and left-handed play." : " — workable for one golfer but with little clearance."), warn: true });
  if (df.level === "bad") notes.push({ t: "Room depth is short for this monitor — a side/photometric unit and short-throw projector are used to compensate.", warn: true });
  if (sw.model === "/yr") notes.push({ t: sw.name + " is a recurring subscription ($" + sw.price + "/yr) — factor it into ongoing cost.", warn: false });

  const alts = poolByScore.filter((x) => x !== lm).slice(0, 2);
  return { lm, sw, swKey, pc: needPC ? PC : null, screen, mat, proj, total: total(), over, cf, df, wf, notes, alts, depthNeed: depthReq(lm.placement) };
}
