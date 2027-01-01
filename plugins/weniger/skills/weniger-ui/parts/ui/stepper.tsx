"use client";

import "./weniger.css";
import * as React from "react";
import { Frame, Icon, lean, Said, travel, useOwn } from "./parts";

export interface StepperProps {
  label: string;
  /** The names of the two keys, by what one press does: "One seat less", "One seat more". */
  less: string;
  more: string;
  min?: number;
  max: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** What the number means: "€30 a month". */
  note: (value: number) => string;
  /** Why it stops at each end: "One seat is yours", "8 seats is the most on this plan". */
  least: string;
  most: string;
  name?: string;
  className?: string;
}

/** A small whole number, up to about twenty. Holding a key counts on. */
export function Stepper({ label, less, more, min = 0, max, value, defaultValue, onValueChange, note, least, most, name, className }: StepperProps): React.ReactElement {
  const id = React.useId();
  const [now, setNow] = useOwn(value, defaultValue ?? min, onValueChange);
  const [stopped, setStopped] = React.useState<"" | "least" | "most">("");
  const box = React.useRef<HTMLSpanElement>(null);
  const was = React.useRef(now);
  const timers = React.useRef<{ wait?: ReturnType<typeof setTimeout>; repeat?: ReturnType<typeof setInterval>; held: boolean }>({ held: false });

  // The new number comes in from the side it goes to, the old one leaves on the other.
  React.useLayoutEffect(() => {
    if (was.current === now) return;
    const way = now > was.current ? 1 : -1;
    const next = box.current!.lastElementChild!;
    const old = next.cloneNode() as HTMLElement;
    old.textContent = String(was.current);
    old.setAttribute("aria-hidden", "true");
    was.current = now;
    for (const left of [...box.current!.children]) if (left !== next) left.remove();
    next.before(old);
    old.animate([{ transform: "none", opacity: 1 }, { transform: `translateY(${-24 * way}px)`, opacity: 0 }], { ...travel(), fill: "forwards" }).onfinish = () => old.remove();
    next.animate([{ transform: `translateY(${24 * way}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], travel());
  }, [now]);

  const step = (way: 1 | -1) => {
    if (now + way < min || now + way > max) {
      stop();
      lean(box.current!.lastElementChild, `${way * 6}px`);
      setStopped(way > 0 ? "most" : "least");
      return;
    }
    setStopped("");
    setNow(now + way);
  };
  const latest = React.useRef(step);
  React.useEffect(() => void (latest.current = step));
  const stop = () => {
    clearTimeout(timers.current.wait);
    clearInterval(timers.current.repeat);
  };
  React.useEffect(() => stop, []);

  const says = stopped === "most" ? most : stopped === "least" ? least : note(now);
  const key = (way: 1 | -1, words: string, end: boolean) => (
    <button
      type="button"
      className="weniger-round"
      aria-label={words}
      aria-disabled={end}
      onPointerDown={(event) => {
        if (event.button) return;
        stop();
        timers.current.held = false;
        timers.current.wait = setTimeout(() => {
          timers.current.held = true;
          timers.current.repeat = setInterval(() => latest.current(way), 140);
        }, 400);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(event) => timers.current.held && event.preventDefault()}
      onClick={(event) => {
        if (timers.current.held && event.detail) return void (timers.current.held = false);
        step(way);
      }}
    >
      <Icon name={way > 0 ? "more" : "less"} />
    </button>
  );
  return (
    <Frame id={id} label={label} group note={says} className={className}>
      <div className="weniger-stepper" role="group" aria-labelledby={`${id}-label`}>
        {key(-1, less, now <= min)}
        <span className="weniger-stepper-value" ref={box}>
          <span>{now}</span>
        </span>
        {key(1, more, now >= max)}
        {name ? <input type="hidden" name={name} value={now} /> : null}
        <Said>{stopped ? says : `${now}, ${says}`}</Said>
      </div>
    </Frame>
  );
}
