"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type ReadingModeState = { deep: boolean; setDeep: (deep: boolean) => void; minutes: number };
const ReadingModeContext = createContext<ReadingModeState | null>(null);

export function ReadingMode({ children }: { children: ReactNode }) {
  const [deep, setDeep] = useState(false);
  const [minutes, setMinutes] = useState(6);
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const article = content.current?.querySelector("article");
    if (!article) return;
    const copy = article.cloneNode(true) as HTMLElement;
    copy.querySelectorAll(".ethics-reading, .ethics-byline, .ethics-nav, .ethics-other").forEach(element => element.remove());
    if (!deep) copy.querySelectorAll(".ethics-technical").forEach(element => element.remove());
    const words = copy.textContent?.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
    setMinutes(Math.max(1, Math.ceil(words / 220)));
  }, [deep]);
  return <ReadingModeContext.Provider value={{ deep, setDeep, minutes }}><div ref={content} data-deep={deep}>{children}</div></ReadingModeContext.Provider>;
}

export function ReadingModeControl() {
  const { deep, setDeep } = useContext(ReadingModeContext)!;
  return <fieldset className="ethics-options ethics-reading">
    <legend>Reading mode</legend>
    <label><input type="radio" name="reading-mode" checked={!deep} onChange={() => setDeep(false)} /> General Audience</label>
    <label><input type="radio" name="reading-mode" checked={deep} onChange={() => setDeep(true)} /> Technical Deep Dive</label>
  </fieldset>;
}

export function ReadingTime() {
  const { deep, minutes } = useContext(ReadingModeContext)!;
  return <span>Approx. {minutes} min read · {deep ? "Technical Deep Dive" : "General Audience"}</span>;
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
