"use client";

import "./weniger.css";
import * as React from "react";
import { Rise, travel, useOwn } from "./parts";

const WORDS = {
  of: (all: number) => `of ${all}`,
  step: (at: number, all: number, name: string) => `Step ${at} of ${all}, ${name}`,
  next: (name: string) => `Go to ${name}`,
  again: "Start again",
};

export interface StagesProps {
  /** The names of three to seven steps, in order. */
  steps: string[];
  /** Where it is, from 1. */
  value?: number;
  defaultValue?: number;
  /** Give this only if the user can move it: then a key to the next step stands under it. */
  onValueChange?: (value: number) => void;
  words?: Partial<typeof WORDS>;
  className?: string;
}

/** Where something is in a few steps: a ring that fills. */
export function Stages({ steps, value, defaultValue = 1, onValueChange, words, className }: StagesProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const all = steps.length;
  const [now, setNow] = useOwn(value, defaultValue, onValueChange);
  const number = React.useRef<HTMLElement>(null);
  const was = React.useRef(now);
  React.useLayoutEffect(() => {
    if (was.current === now) return;
    number.current!.animate([{ transform: `translateY(${now > was.current ? 24 : -24}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], travel());
    was.current = now;
  }, [now]);
  return (
    <div className={["weniger-stages", className].filter(Boolean).join(" ")}>
      <div className="weniger-stages-ring" style={{ "--weniger-at": now / all } as React.CSSProperties}>
        <svg width="124" height="124" viewBox="0 0 124 124" aria-hidden="true">
          <circle cx="62" cy="62" r="58" />
          <circle cx="62" cy="62" r="58" pathLength="1" />
        </svg>
        <span aria-hidden="true">
          <b ref={number}>{now}</b> {say.of(all)}
        </span>
      </div>
      <span className="weniger-text" aria-hidden="true">
        <Rise style={{ display: "block" }}>{steps[now - 1]}</Rise>
      </span>
      <span className="weniger-hidden" role="status">
        {say.step(now, all, steps[now - 1])}
      </span>
      {onValueChange ? (
        <button type="button" className="weniger-key" onClick={() => setNow(now < all ? now + 1 : 1)}>
          {now < all ? say.next(steps[now]) : say.again}
        </button>
      ) : null}
    </div>
  );
}
