"use client";

import "./weniger.css";
import * as React from "react";

export interface ProgressProps {
  /** What is being done: "New website". */
  label: string;
  /** How far it is, from 0 to 1. Leave it out while nobody knows. */
  at?: number;
  /** The same in words, shown and read aloud: "5 of 8 steps". */
  children: string;
  className?: string;
}

/** How far a task is that ends. For a level that goes up and down, or an amount out of a total, use a meter. */
export function Progress({ label, at, children, className }: ProgressProps): React.ReactElement {
  const id = React.useId();
  const now = at === undefined ? undefined : Math.max(0, Math.min(1, at));
  return (
    <div data-slot="weniger-progress" className={className} data-unknown={now === undefined ? "" : undefined} style={{ "--weniger-at": now ?? 0 } as React.CSSProperties}>
      <div data-slot="weniger-progress-head">
        <span data-slot="weniger-progress-label" id={id}>
          {label}
        </span>
        <span data-slot="weniger-progress-value">{children}</span>
      </div>
      <div data-slot="weniger-progress-track" role="progressbar" aria-labelledby={id} aria-valuemin={0} aria-valuemax={100} aria-valuenow={now === undefined ? undefined : Math.round(now * 100)} aria-valuetext={children} />
    </div>
  );
}
