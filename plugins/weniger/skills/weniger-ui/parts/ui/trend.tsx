"use client";

import "./weniger.css";
import * as React from "react";

export interface TrendProps {
  label: string;
  /** From old to new, two or more. */
  values: number[];
  /** Names a moment by its place: `(i) => `Week ${i + 1}``. */
  moment: (index: number) => string;
  /** A value in words: `(v) => v.toFixed(1)`. */
  format?: (value: number) => string;
  words?: { since?: (difference: string) => string; first?: string };
  className?: string;
}

/** How one number moved: a thin line, and the value of the moment you point at. */
export function Trend({ label, values, moment, format = String, words, className }: TrendProps): React.ReactElement {
  const say = { since: (difference: string) => `${difference} since the start`, first: "The start", ...words };
  const id = React.useId();
  const last = values.length - 1;
  const [chosen, setChosen] = React.useState<number | null>(null);
  // Until someone points, it stays at the newest, also when one is added.
  const at = Math.min(chosen ?? last, last);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const y = (value: number) => (high === low ? 0.5 : (high - value) / (high - low));
  const by = values[at] - values[0];
  const size = format(Math.abs(by));
  const since = at ? say.since(`${size === format(0) ? "" : by > 0 ? "+" : "−"}${size}`) : say.first;
  return (
    <div className={["weniger-trend", className].filter(Boolean).join(" ")}>
      <div className="weniger-slider-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} aria-live="off">
          {format(values[at])}
        </output>
      </div>
      <div className="weniger-trend-line" style={{ "--weniger-x": last ? at / last : 1, "--weniger-y": y(values[at]) } as React.CSSProperties}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={values.map((value, i) => `${(i / (last || 1)) * 100},${y(value) * 100}`).join(" ")} />
        </svg>
        <b aria-hidden="true" />
        <input type="range" id={id} min={0} max={last} step={1} value={at} aria-valuetext={`${moment(at)}, ${format(values[at])}, ${since}`} onChange={(event) => setChosen(Number(event.target.value) === last ? null : Number(event.target.value))} />
      </div>
      <div className="weniger-meter-ends weniger-label" aria-hidden="true">
        <span>{moment(at)}</span>
        <span>{since}</span>
      </div>
    </div>
  );
}
