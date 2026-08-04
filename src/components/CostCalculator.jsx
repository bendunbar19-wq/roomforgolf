import { useState } from "react";
import { recommend } from "../lib/engine.js";

const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();
const ROOM = { ceiling: 9, depth: 18, width: 12, use: "improve", prio: "accuracy", platform: "windows", hand: "single", haspc: false };
const PRESETS = [
  { key: "starter", label: "Starter", budget: 2000, note: "Get playing for the least money." },
  { key: "serious", label: "Serious", budget: 5000, note: "The home-improvement sweet spot." },
  { key: "premium", label: "Premium", budget: 12000, note: "Near-pro accuracy and a proper bay." },
];

export default function CostCalculator() {
  const [budget, setBudget] = useState(5000);
  const r = recommend({ ...ROOM, budget });
  const lines = [
    ["Launch monitor", r.lm.price, "◎"],
    ["Software", r.sw.price, "▤"],
    ["Screen / enclosure", r.screen.price, "▢"],
    ["Hitting mat", r.mat.price, "▬"],
    ["Projector", r.proj.price, "◐"],
    ...(r.pc ? [["Windows PC", r.pc.price, "▣"]] : []),
  ];
  const max = Math.max(...lines.map((l) => l[1]), 1);

  return (
    <div className="cfg-panel">
      <div className="seg" role="group" aria-label="Budget presets" style={{ marginBottom: "16px" }}>
        {PRESETS.map((p) => (
          <button key={p.key} type="button" aria-pressed={budget === p.budget} onClick={() => setBudget(p.budget)}>
            {p.label}<br /><span style={{ fontWeight: 400, fontSize: "11px" }}>{money(p.budget)}</span>
          </button>
        ))}
      </div>
      <div className="field">
        <label htmlFor="cc-budget">Or set your own budget <span className="val">{money(budget)}</span></label>
        <input id="cc-budget" type="range" min="1000" max="20000" step="250" value={budget} onChange={(e) => setBudget(parseFloat(e.target.value))} />
      </div>

      <div className="totline"><span className="lbl">A complete build at this budget</span><span className="amt mono">{money(r.total)}</span></div>
      {r.over > 0 && <p className="budgetnote">Note: a realistic complete build runs ~{money(r.over)} over this budget. The smallest sensible full setup is around $1,500.</p>}

      <div className="bd">
        {lines.map(([label, price, icon]) => (
          <div className="bd-row" key={label}>
            <div className="bd-label"><span aria-hidden="true">{icon}</span> {label}</div>
            <div className="bd-track"><i style={{ width: (price / max) * 100 + "%" }}></i></div>
            <div className="bd-price mono">{price ? money(price) : "incl."}</div>
          </div>
        ))}
      </div>

      <div className="notes" style={{ marginTop: "16px" }}>
        <div className="nt">The launch monitor is usually the biggest line — but the screen, mat, projector and (for GSPro) a PC add up fast. Budget for the <b>whole stack</b>, not just the monitor.</div>
        {r.sw.model === "/yr" && <div className="nt">{r.sw.name} adds a recurring ${r.sw.price}/yr software cost.</div>}
      </div>
      <p style={{ marginTop: "16px" }}><a className="btn" href="/configurator">Tailor this to your exact room →</a></p>
    </div>
  );
}
