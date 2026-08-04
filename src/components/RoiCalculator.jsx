import { useState } from "react";

const money = (n) => "$" + Math.round(Number(n) || 0).toLocaleString();

export default function RoiCalculator() {
  const [rounds, setRounds] = useState(2);      // greens-fee rounds / month
  const [fee, setFee] = useState(60);           // $ per round
  const [rangeVisits, setRangeVisits] = useState(4);
  const [rangeCost, setRangeCost] = useState(20);
  const [simUpfront, setSimUpfront] = useState(5000);
  const [softwareYr, setSoftwareYr] = useState(250);

  const monthlyNow = rounds * fee + rangeVisits * rangeCost;
  const years = 5;
  const simMonthly = simUpfront / (years * 12) + softwareYr / 12; // amortized over 5 yrs
  const monthlySaving = monthlyNow - simMonthly;
  const breakevenMonths = monthlyNow > 0 ? Math.max(0, simUpfront / monthlyNow) : Infinity;
  const fiveYrNow = monthlyNow * 12 * years;
  const fiveYrSim = simUpfront + softwareYr * years;
  const fiveYrNet = fiveYrNow - fiveYrSim;

  const Field = ({ id, label, value, set, min, max, step, prefix }) => (
    <div className="field">
      <label htmlFor={id}>{label} <span className="val">{prefix || ""}{value}</span></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(parseFloat(e.target.value))} />
    </div>
  );

  return (
    <div className="cfg-panel">
      <div className="roi-grid">
        <div>
          <h3 style={{ margin: "0 0 10px", fontSize: "16px" }}>How you golf now</h3>
          <Field id="rounds" label="Rounds / month" value={rounds} set={setRounds} min={0} max={12} step={1} />
          <Field id="fee" label="Avg green fee" value={fee} set={setFee} min={20} max={200} step={5} prefix="$" />
          <Field id="rv" label="Range visits / month" value={rangeVisits} set={setRangeVisits} min={0} max={20} step={1} />
          <Field id="rc" label="Cost per range visit" value={rangeCost} set={setRangeCost} min={0} max={60} step={5} prefix="$" />
        </div>
        <div>
          <h3 style={{ margin: "0 0 10px", fontSize: "16px" }}>Your sim</h3>
          <Field id="up" label="Sim upfront cost" value={simUpfront} set={setSimUpfront} min={1000} max={20000} step={250} prefix="$" />
          <Field id="sw" label="Software / year" value={softwareYr} set={setSoftwareYr} min={0} max={600} step={50} prefix="$" />
        </div>
      </div>

      <div className="roi-results">
        <div className="roi-stat">
          <div className="roi-k">You spend now</div>
          <div className="roi-v mono">{money(monthlyNow)}<span>/mo</span></div>
        </div>
        <div className="roi-stat">
          <div className="roi-k">Break-even</div>
          <div className="roi-v mono">{isFinite(breakevenMonths) ? Math.round(breakevenMonths) : "—"}<span>{isFinite(breakevenMonths) ? " months" : ""}</span></div>
        </div>
        <div className={`roi-stat ${fiveYrNet >= 0 ? "good" : "bad"}`}>
          <div className="roi-k">5-year net</div>
          <div className="roi-v mono">{fiveYrNet >= 0 ? "" : "−"}{money(Math.abs(fiveYrNet))}</div>
        </div>
      </div>

      <div className="notes" style={{ marginTop: "6px" }}>
        <div className="nt">{fiveYrNet >= 0
          ? `At your pace, a sim pays for itself in about ${Math.round(breakevenMonths)} months and saves roughly ${money(fiveYrNet)} over 5 years — before counting convenience and extra reps.`
          : `At your current pace the sim costs about ${money(Math.abs(fiveYrNet))} more than your current golf over 5 years. It may still be worth it for convenience and practice volume — but the numbers say you're a light user.`}</div>
        <div className="nt">Illustrative only — it ignores resale value, electricity, and the rounds you'll still play outdoors.</div>
      </div>
    </div>
  );
}
