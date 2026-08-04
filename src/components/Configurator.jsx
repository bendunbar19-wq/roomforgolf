import { useState } from "react";
import { recommend, depthReq } from "../lib/engine.js";
import { RETAILERS } from "../data/products.js";

const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();
const ICON = { lm: "◎", sw: "▤", screen: "▢", mat: "▬", proj: "◐", pc: "▣" };

function Seg({ label, value, options, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <div className="seg" role="group" aria-label={label}>
        {options.map((o) => (
          <button type="button" key={o.v} aria-pressed={value === o.v} onClick={() => onChange(o.v)}>
            {o.t}
          </button>
        ))}
      </div>
    </div>
  );
}

function Diagram({ r, depth, width }) {
  const W = 600, H = 260, pad = 24, iw = W - pad * 2, ih = H - pad * 2;
  const ballX = pad + iw * 0.70, ballY = pad + ih * 0.5;
  const pl = r.lm.placement;
  let mx = ballX - 74, my = ballY, ml = "LM (behind)";
  if (pl === "side") { mx = ballX; my = ballY - 46; ml = "LM (side)"; }
  if (pl === "overhead") { mx = ballX; my = pad + 16; ml = "LM (overhead)"; }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Scaled top-down room layout">
      <rect x={pad} y={pad} width={iw} height={ih} rx="6" fill="var(--panel)" stroke="var(--line-2)" />
      <rect x={pad + iw - 10} y={pad} width="10" height={ih} fill="var(--accent)" />
      <text x={pad + iw - 16} y={pad + 14} fontSize="11" fill="var(--ink-3)" textAnchor="end">screen</text>
      <circle cx={ballX} cy={ballY} r="5" fill="var(--brass)" />
      <text x={ballX} y={ballY - 10} fontSize="10" fill="var(--ink-3)" textAnchor="middle">ball</text>
      <circle cx={ballX - 24} cy={ballY} r="7" fill="none" stroke="var(--ink-2)" strokeWidth="2" />
      <rect x={mx - 9} y={my - 6} width="18" height="12" rx="3" fill="var(--good)" />
      <text x={mx} y={my - 11} fontSize="10" fill="var(--good)" textAnchor="middle">{ml}</text>
      <text x={pad + iw / 2} y={H - 6} fontSize="11" fill="var(--ink-2)" textAnchor="middle" fontFamily="var(--font-mono)">
        depth {depth} ft (needs ≥ {r.depthNeed} ft)
      </text>
      <text x={pad - 8} y={pad + ih / 2} fontSize="11" fill="var(--ink-2)" textAnchor="middle" fontFamily="var(--font-mono)" transform={`rotate(-90 ${pad - 8} ${pad + ih / 2})`}>
        width {width} ft
      </text>
    </svg>
  );
}

export default function Configurator() {
  const [s, setS] = useState({ ceiling: 9, depth: 16, width: 12, budget: 5000, use: "improve", prio: "accuracy", platform: "windows", hand: "single", haspc: false });
  const set = (k, v) => setS((p) => ({ ...p, [k]: v }));
  const r = recommend(s);
  const pct = Math.min(100, (r.total / s.budget) * 100);

  const item = (icon, name, meta, price, extra) => (
    <div className="item">
      <div className="ic" aria-hidden="true">{icon}</div>
      <div><div className="nm">{name}</div><div className="meta">{meta}</div>{extra}</div>
      <div className="price">{price}</div>
    </div>
  );

  return (
    <div className="cfg-layout">
      <form className="cfg-panel cfg-controls" aria-label="Configurator inputs" onSubmit={(e) => e.preventDefault()}>
        <h2>Your space &amp; goals</h2>
        <div className="field">
          <label htmlFor="ceiling">Ceiling height <span className="val">{s.ceiling.toFixed(1)} ft</span></label>
          <input id="ceiling" type="range" min="7.5" max="12" step="0.5" value={s.ceiling} onChange={(e) => set("ceiling", parseFloat(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="depth">Room depth (length) <span className="val">{s.depth} ft</span></label>
          <input id="depth" type="range" min="10" max="30" step="1" value={s.depth} onChange={(e) => set("depth", parseFloat(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="width">Room width <span className="val">{s.width} ft</span></label>
          <input id="width" type="range" min="8" max="20" step="0.5" value={s.width} onChange={(e) => set("width", parseFloat(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="budget">Total budget <span className="val">{money(s.budget)}</span></label>
          <input id="budget" type="range" min="1000" max="20000" step="250" value={s.budget} onChange={(e) => set("budget", parseFloat(e.target.value))} />
        </div>
        <Seg label="Primary use" value={s.use} onChange={(v) => set("use", v)} options={[{ v: "casual", t: "Casual fun" }, { v: "improve", t: "Game improvement" }]} />
        <Seg label="What matters most" value={s.prio} onChange={(v) => set("prio", v)} options={[{ v: "accuracy", t: "Accuracy & club data" }, { v: "value", t: "Best value" }]} />
        <Seg label="Platform" value={s.platform} onChange={(v) => set("platform", v)} options={[{ v: "windows", t: "Windows" }, { v: "mac", t: "Mac" }, { v: "tablet", t: "iPad/Apple TV" }]} />
        <Seg label="Handedness" value={s.hand} onChange={(v) => set("hand", v)} options={[{ v: "single", t: "One golfer" }, { v: "both", t: "Both R & L" }]} />
        <label className="checkrow"><input type="checkbox" checked={s.haspc} onChange={(e) => set("haspc", e.target.checked)} /> I already own a Windows gaming PC</label>
      </form>

      <div>
        <div className="fitbar">
          <div className={`fit ${r.cf.level}`}><div className="k">Ceiling · {s.ceiling.toFixed(1)}ft</div><div className="v">{r.cf.label}</div><div className="n">{r.cf.note}</div></div>
          <div className={`fit ${r.df.level}`}><div className="k">Depth · {s.depth}ft</div><div className="v">{r.df.label}</div><div className="n">Needs ≥ {r.depthNeed} ft for this monitor</div></div>
          <div className={`fit ${r.wf.level}`}><div className="k">Width · {s.width}ft</div><div className="v">{r.wf.label}</div><div className="n"></div></div>
        </div>

        <div className="diagram">
          <div className="cap">Top-down room fit (scaled to your inputs)</div>
          <Diagram r={r} depth={s.depth} width={s.width} />
        </div>

        <div className="cfg-panel">
          <div className="totline"><span className="lbl">Recommended complete stack</span><span className="amt mono">{money(r.total)}</span></div>
          <div className={`budgetbar ${r.over > 0 ? "over" : ""}`}><i style={{ width: pct + "%" }}></i></div>
          <div className="budgetnote">{r.over > 0 ? `Budget ${money(s.budget)} · over by ${money(r.over)}` : `Budget ${money(s.budget)} · ${money(s.budget - r.total)} to spare`}</div>

          {item(ICON.lm, r.lm.name, `${r.lm.brand} · ${r.lm.tech} · ${r.lm.clubData} club data · ${r.lm.placement}-placed`, money(r.lm.price),
            r.lm.affiliate
              ? <div className="chips">{RETAILERS.map((x) => <span className="chip" key={x.name}><b>{x.name}</b> {x.rate}</span>)}</div>
              : <div className="chips"><span className="chip dealer">Dealer-direct · no affiliate link</span></div>)}
          {item(ICON.sw, r.sw.name, `${r.sw.note} · ${r.sw.price ? money(r.sw.price) + " " + r.sw.model : "included"}`, r.sw.price ? money(r.sw.price) : "incl.")}
          {item(ICON.screen, r.screen.name, `Sized to a ${s.width} ft wide room`, money(r.screen.price))}
          {item(ICON.mat, r.mat.name, "Landing + stance surface", money(r.mat.price))}
          {item(ICON.proj, r.proj.name, r.proj.id === "pshort" ? "Short-throw — fits tight depth / low ceilings" : "Standard-throw — needs room depth", money(r.proj.price))}
          {r.pc && item(ICON.pc, r.pc.name, "Required to run GSPro / PC sim software", money(r.pc.price))}

          <div className="notes">
            {r.notes.length
              ? r.notes.map((n, i) => <div className={`nt ${n.warn ? "warn" : ""}`} key={i}>{n.t}</div>)
              : <div className="nt">Clean fit — this build suits your room and goals with no compromises flagged.</div>}
          </div>

          {r.alts.length > 0 && (
            <div className="alts">
              <h3>Other monitors that fit your room</h3>
              {r.alts.map((a) => (
                <div className="altrow" key={a.id}>
                  <div><span className="an">{a.name}</span> <span className="ad">· {a.clubData} club data · acc {a.accuracy}/5{a.affiliate ? "" : " · dealer-direct"}</span></div>
                  <div className="ap">{money(a.price)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        <p style={{ fontSize: "12.5px", color: "var(--ink-3)", marginTop: "14px" }}>
          Prices &amp; compatibility are seed estimates — see our <a href="/methodology">methodology</a>. We may earn a commission on links, at no cost to you.
        </p>
      </div>
    </div>
  );
}
