"use client";

import "./weniger.css";
import * as React from "react";
import { Icon, Rise } from "./parts";

export interface StepsProps {
  state: "busy" | "ok" | "failed" | "stopped";
  /** What happens now, with a verb: "Comparing them with payments". Afterwards what was done: "Checked 24 invoices". */
  children: string;
  /** In order. The last one is the one that runs. `found` is what it found: "3 open". */
  steps: { name: string; found?: string }[];
  /** How long all of it took, for an answer from before. While it runs the part counts itself. */
  seconds?: number;
  words?: { failed?: string; stopped?: string; seconds?: (n: number) => string };
  className?: string;
}

const LAMP = { busy: "attention", ok: "ok", failed: "attention", stopped: undefined } as const;

/** What the assistant does now, and what it did. One line with a lamp, that folds open. */
export function Steps({ state, children, steps, seconds, words, className }: StepsProps): React.ReactElement {
  const say = { failed: "Failed", stopped: "Stopped", seconds: (n: number) => `${n} s`, ...words };
  const busy = state === "busy";
  const [now, setNow] = React.useState(0);
  const began = React.useRef(0);
  const [step, setStep] = React.useState(0);
  const [total, setTotal] = React.useState<number>();
  React.useEffect(() => {
    if (!busy) return;
    const start = performance.now();
    began.current ||= start;
    const tick = () => {
      setNow(performance.now());
    };
    setStep(start);
    tick();
    const clock = setInterval(tick, 1000);
    return () => {
      clearInterval(clock);
      setTotal(Math.floor((performance.now() - began.current) / 1000));
    };
  }, [busy, steps.length]);
  const spent = say.seconds(Math.max(0, Math.floor((now - step + 50) / 1000)));
  const all = seconds ?? total;
  return (
    <details className={["weniger-fold weniger-steps", className].filter(Boolean).join(" ")}>
      <summary>
        <span className="weniger-status" data-status={LAMP[state]}>
          <Rise>{children}</Rise>
        </span>
        <span className="weniger-fold-now">{busy ? spent : all === undefined ? "" : say.seconds(all)}</span>
        <span className="weniger-fold-key" aria-hidden="true">
          <Icon name="down" />
        </span>
      </summary>
      <ol>
        {steps.map(({ name, found }, i) => {
          const last = i === steps.length - 1;
          return (
            <li key={i}>
              <span className="weniger-status" data-status={last ? LAMP[state] : "ok"}>
                {name}
              </span>
              <span>{last && busy ? spent : (found ?? (last && state === "failed" ? say.failed : last && state === "stopped" ? say.stopped : ""))}</span>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
