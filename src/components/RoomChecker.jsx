import { useState } from "react";
import { LMS } from "../data/products.js";
import { ceilingFit, depthFit, widthFit, depthReq } from "../lib/engine.js";

const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();

export default function RoomChecker() {
  const [s, setS] = useState({ ceiling: 9, depth: 16, width: 12 });
  const set = (k, v) => setS((p) => ({ ...p, [k]: v }));

  const cf = ceilingFit(s.ceiling);
  const fits = LMS.filter((lm) => {
    if (lm.placement === "overhead" && s.ceiling < 9.5) return false;
    if (s.ceiling < lm.minCeiling) return false;
    if (s.depth < depthReq(lm.placement)) return false;
    return true;
  });
  const excluded = LMS.filter((lm) => !fits.includes(lm));
  // width fit is placement-independent for this quick check
  const wf = widthFit(s.width, "single");

  const Field = ({ id, label, value, min, max, step }) => (
    <div className="field">
      <label htmlFor={id}>{label} <span className="val">{value} ft</span></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(id, parseFloat(e.target.value))} />
    </div>
  );

  return (
    <div className="cfg-layout">
      <form className="cfg-panel" aria-label="Room dimensions" onSubmit={(e) => e.preventDefault()}>
        <h2 style={{ fontSize: "14px", textTransform: "uppercase", letterSpacing: ".04em", color: "var(--ink-3)", margin: "0 0 16px" }}>Your room</h2>
        <Field id="ceiling" label="Ceiling height" value={s.ceiling} min={7.5} max={12} step={0.5} />
        <Field id="depth" label="Room depth (length)" value={s.depth} min={10} max={30} step={1} />
        <Field id="width" label="Room width" value={s.width} min={8} max={20} step={0.5} />
      </form>
      <div>
        <div className="fitbar">
          <div className={`fit ${cf.level}`}><div className="k">Ceiling</div><div className="v">{cf.label}</div><div className="n">{cf.note}</div></div>
          <div className={`fit ${depthFit(s.depth, 16).level}`}><div className="k">Depth for radar</div><div className="v">{depthFit(s.depth, 16).label}</div><div className="n">Radar units (Garmin, Mevo+) need ≥16 ft</div></div>
          <div className={`fit ${depthFit(s.depth, 12).level}`}><div className="k">Depth for photometric</div><div className="v">{depthFit(s.depth, 12).label}</div><div className="n">Side units (SkyTrak, Launch Pro) need ≥12 ft</div></div>
          <div className={`fit ${wf.level}`}><div className="k">Width</div><div className="v">{wf.label}</div><div className="n">≥12 ft supports both-handed play</div></div>
        </div>
        <div className="cfg-panel">
          <h3 style={{ margin: "0 0 10px" }}>{fits.length} of {LMS.length} monitors fit this room</h3>
          {fits.map((lm) => (
            <div className="altrow" key={lm.id}>
              <div><a className="an" href={`/launch-monitors/${lm.id}`}>{lm.name}</a> <span className="ad">· {lm.placement}-placed · {lm.clubData} data</span></div>
              <div className="ap">{money(lm.price)}</div>
            </div>
          ))}
          {excluded.length > 0 && (
            <p style={{ fontSize: "13px", color: "var(--ink-3)", marginTop: "12px" }}>
              Won't fit as-is: {excluded.map((l) => l.name).join(", ")} (ceiling or depth).
            </p>
          )}
          {cf.level === "bad" && <div className="notes"><div className="nt warn">At {s.ceiling} ft, full driver swings are risky — consider an iron/short-game focus or a lie-flat overhead unit in a taller spot.</div></div>}
          <p style={{ marginTop: "16px" }}><a className="btn" href="/configurator">Now build a full setup that fits →</a></p>
        </div>
      </div>
    </div>
  );
}
