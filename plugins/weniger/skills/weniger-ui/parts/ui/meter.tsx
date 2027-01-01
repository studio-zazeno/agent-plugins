import "./weniger.css";
import * as React from "react";

export interface MeterProps {
  label: string;
  /** How many of the twelve lamps are lit. The last three are the accent: there it gets too much. */
  level: number;
  /** The level in words: "−12 dB". Shown, and read aloud when someone asks for it. */
  children: string;
  /** What little and much mean: "Quiet", "Too loud". */
  low: string;
  high: string;
  className?: string;
}

/** A level that changes by itself, on twelve lamps. */
export function Meter({ label, level, children, low, high, className }: MeterProps): React.ReactElement {
  const id = React.useId();
  const lit = Math.max(0, Math.min(12, Math.round(level)));
  return (
    <div className={["weniger-meter", className].filter(Boolean).join(" ")}>
      <div className="weniger-slider-head">
        <span id={id}>{label}</span>
        <output aria-live="off">{children}</output>
      </div>
      <div className="weniger-meter-lamps" role="meter" aria-labelledby={id} aria-valuemin={0} aria-valuemax={12} aria-valuenow={lit} aria-valuetext={children}>
        {[...Array(12).keys()].map((i) => (
          <i key={i} data-lit={i < lit ? "" : undefined} />
        ))}
      </div>
      <div className="weniger-meter-ends weniger-label" aria-hidden="true">
        <span>{low}</span>
        <span>{high}</span>
      </div>
    </div>
  );
}
