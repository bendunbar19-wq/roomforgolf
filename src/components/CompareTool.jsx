import { useState } from "react";
import { LMS } from "../data/products.js";
import { depthReq } from "../lib/engine.js";

const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();
const MAX = 4;

const ROWS = [
  ["Price", (lm) => money(lm.price), true],
  ["Tier", (lm) => lm.tier],
  ["Technology", (lm) => lm.tech],
  ["Placement", (lm) => lm.placement],
  ["Min. ceiling", (lm) => `${lm.minCeiling} ft`, true],
  ["Room depth needed", (lm) => `≥ ${depthReq(lm.placement)} ft`, true],
  ["Club data", (lm) => lm.clubData],
  ["Accuracy", (lm) => `${lm.accuracy}/5`],
  ["Software", (lm) => `${lm.software.length} options`],
  ["Buy path", (lm) => (lm.affiliate ? "Online retailers" : "Dealer-direct")],
];

export default function CompareTool() {
  const [sel, setSel] = useState(["skytrak", "mevo", "launchpro"]);
  const toggle = (id) =>
    setSel((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < MAX ? [...prev, id] : prev
    );
  const chosen = sel.map((id) => LMS.find((l) => l.id === id)).filter(Boolean);

  return (
    <div>
      <div className="msel" role="group" aria-label="Choose up to four launch monitors">
        {LMS.map((lm) => {
          const on = sel.includes(lm.id);
          const disabled = !on && sel.length >= MAX;
          return (
            <button key={lm.id} type="button" aria-pressed={on} disabled={disabled}
              className={`mchip ${on ? "on" : ""}`} onClick={() => toggle(lm.id)}>
              {lm.name} <span className="mprice">{money(lm.price)}</span>
            </button>
          );
        })}
      </div>
      <p className="msel-hint">Pick up to {MAX}. {sel.length}/{MAX} selected.</p>

      {chosen.length === 0 ? (
        <p>Select at least one launch monitor to compare.</p>
      ) : (
        <div className="tablescroll">
          <table className="spectable cmp">
            <thead>
              <tr>
                <th>Spec</th>
                {chosen.map((lm) => <th key={lm.id}>{lm.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, fn, mono]) => (
                <tr key={label}>
                  <th>{label}</th>
                  {chosen.map((lm) => <td key={lm.id} className={mono ? "mono" : ""}>{fn(lm)}</td>)}
                </tr>
              ))}
              <tr>
                <th>Full review</th>
                {chosen.map((lm) => <td key={lm.id}><a href={`/launch-monitors/${lm.id}`}>Read →</a></td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}
      <p style={{ fontSize: "13px", color: "var(--ink-3)", marginTop: "14px" }}>
        Not sure which fits your room? <a href="/configurator">Let the configurator pick →</a>
      </p>
    </div>
  );
}
