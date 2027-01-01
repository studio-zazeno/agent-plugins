"use client";

import "./weniger.css";
import * as React from "react";
import { Rise, useOwn } from "./parts";

export interface PadValue {
  /** From left to right, 0 to 100. Never 50: the middle is a border between two quarters. */
  x: number;
  /** From the bottom to the top, 0 to 100. Never 50. */
  y: number;
}

export interface PadProps {
  /** What is placed: "Shared inbox". */
  label: string;
  /** What goes from left to right, and from the bottom to the top: "Effort", "Impact". */
  across: string;
  up: string;
  /** The names of the four quarters: top left, top right, bottom left, bottom right. */
  places: [string, string, string, string];
  value?: PadValue;
  defaultValue?: PadValue;
  onValueChange?: (value: PadValue) => void;
  /** What a screen reader hears: "25 of 100, Quick win". */
  format?: (value: number, place: string) => string;
  className?: string;
}

/** Two values that belong together, where the corner they land in has a name. */
export function Pad({ label, across, up, places, value, defaultValue = { x: 25, y: 75 }, onValueChange, format = (value, place) => `${value} of 100, ${place}`, className }: PadProps): React.ReactElement {
  const id = React.useId();
  const [now, setNow] = useOwn(value, defaultValue, onValueChange);
  const held = React.useRef(false);
  const first = React.useRef<HTMLInputElement>(null);
  const [drag, setDrag] = React.useState(false);
  const place = places[(now.y > 50 ? 0 : 2) + (now.x > 50 ? 1 : 0)];

  /** A key steps over the middle; a finger stays on the side it came from until it is past it. */
  const fit = (was: number, to: number, hand = false) => {
    const next = Math.round(Math.max(0, Math.min(100, to)) / 5) * 5;
    return next !== 50 ? next : was < 50 === !hand ? 55 : 45;
  };
  const move = (x: number, y: number, hand = false) => {
    const next = { x: x === now.x ? x : fit(now.x, x, hand), y: y === now.y ? y : fit(now.y, y, hand) };
    if (next.x !== now.x || next.y !== now.y) setNow(next);
  };
  const follow = (event: React.PointerEvent) => {
    const box = event.currentTarget.getBoundingClientRect();
    move(((event.clientX - box.x - 16) / (box.width - 32)) * 100, 100 - ((event.clientY - box.y - 16) / (box.height - 32)) * 100, true);
  };
  const letGo = () => {
    held.current = false;
    setDrag(false);
  };
  return (
    <div className={["weniger-pad", className].filter(Boolean).join(" ")} data-drag={drag ? "" : undefined} style={{ "--weniger-x": now.x / 100, "--weniger-y": now.y / 100 } as React.CSSProperties}>
      <div className="weniger-slider-head">
        <span id={id}>{label}</span>
        <output aria-live="off">
          <Rise style={{ display: "block" }}>{place}</Rise>
        </output>
      </div>
      <div
        className="weniger-pad-field"
        role="group"
        aria-labelledby={id}
        onPointerDown={(event) => {
          if (event.button) return;
          event.preventDefault();
          held.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          follow(event);
          first.current!.focus({ preventScroll: true });
        }}
        onPointerMove={(event) => {
          if (!held.current) return;
          setDrag(true);
          follow(event);
        }}
        onPointerUp={letGo}
        onPointerCancel={letGo}
        onKeyDown={(event) => {
          const by = event.shiftKey ? 25 : 5;
          const way = { ArrowLeft: [-by, 0], ArrowRight: [by, 0], ArrowDown: [0, -by], ArrowUp: [0, by] }[event.key];
          if (!way) return;
          event.preventDefault();
          move(now.x + way[0], now.y + way[1]);
        }}
      >
        <input ref={first} type="range" min={0} max={100} step={5} value={now.x} aria-label={across} aria-valuetext={format(now.x, place)} onChange={(event) => move(Number(event.target.value), now.y)} />
        <input type="range" min={0} max={100} step={5} value={now.y} aria-label={up} aria-orientation="vertical" aria-valuetext={format(now.y, place)} onChange={(event) => move(now.x, Number(event.target.value))} />
        <span className="weniger-pad-place" aria-hidden="true">
          <i />
          <b />
        </span>
      </div>
      <div className="weniger-pad-ways weniger-label" aria-hidden="true">
        <span>↑ {up}</span>
        <span>{across} →</span>
      </div>
    </div>
  );
}
