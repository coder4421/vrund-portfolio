"use client";

import { useState, type ReactNode } from "react";

export function ReadingMode({ children, technicalDetails }: { children: ReactNode; technicalDetails: ReactNode }) {
  const [deep, setDeep] = useState(false);
  return <div data-deep={deep}>
    <fieldset className="ethics-options ethics-reading">
      <legend>Reading mode</legend>
      <label><input type="radio" name="reading-mode" checked={!deep} onChange={() => setDeep(false)} /> General Audience</label>
      <label><input type="radio" name="reading-mode" checked={deep} onChange={() => setDeep(true)} /> Technical Deep Dive</label>
    </fieldset>
    {technicalDetails}
    {children}
  </div>;
}

const patients = [
  { id: "A", cost: 9000, need: 30, context: "Stable conditions with frequent visits" },
  { id: "B", cost: 2400, need: 90, context: "Uncontrolled conditions with gaps in follow-up" },
  { id: "C", cost: 5600, need: 65, context: "Ongoing symptoms under regular observation" },
];
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function BiasSimulator() {
  const [target, setTarget] = useState<"cost" | "need">("cost");
  const ranked = [...patients].sort((a, b) => b[target] - a[target]);
  return <div className="ethics-simulator">
    <fieldset className="ethics-options">
      <legend>Rank patients by</legend>
      <label><input type="radio" name="prediction-target" checked={target === "cost"} onChange={() => setTarget("cost")} /> Healthcare spending</label>
      <label><input type="radio" name="prediction-target" checked={target === "need"} onChange={() => setTarget("need")} /> Clinical medical needs</label>
    </fieldset>
    <ol className="ethics-queue" role="list" aria-label="Patient ranking, highest priority first">
      {ranked.map(({ id, cost, need, context }, index) => <li key={id}>
        <span className="queue-rank" aria-hidden="true">{index + 1}</span>
        <div><strong>Patient {id}</strong><p>{context}</p></div>
        <div><strong>{target === "cost" ? dollars.format(cost) : `${need}/100`}</strong><p>{target === "cost" ? "Expected spend" : "Need score"}</p></div>
      </li>)}
    </ol>
    <p className="ethics-result" role="status" aria-atomic="true">Patient {ranked[0].id} is first for outreach. {target === "cost"
      ? "Patient A has the highest expected bill. Patient B is third despite having the most serious unmet needs."
      : "Patient B has the highest need score. Ranking by clinical need moves Patient B from third to first."}</p>
  </div>;
}
