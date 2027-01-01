"use client";

import "./weniger.css";
import * as React from "react";

export interface RulerProps {
  /** What is measured, shown above the scale. */
  label: string;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** The value in words: shown, and read aloud. For example `(days) => `${days} days``. */
  format?: (value: number) => string;
  /** A number stands at every so many. Left out, there are at most six. */
  every?: number;
  name?: string;
  disabled?: boolean;
  className?: string;
}

const NICE = [1, 2, 2.5, 5];
/** The smallest round distance that leaves at most `most` parts, in whole steps. */
const round = (length: number, step: number, most: number) => {
  for (let power = 10 ** Math.floor(Math.log10(step)); ; power *= 10)
    for (const nice of NICE) {
      const size = nice * power;
      if (length / size <= most && Number.isInteger(Number((size / step).toFixed(6)))) return size;
    }
};

/** One value on a scale you read like a measure. A real range input lies under the drawing, so the keys work as ever. */
export function Ruler({ label, value, defaultValue, onValueChange, min = 0, max = 100, step = 1, format = String, every, name, disabled, className }: RulerProps): React.ReactElement {
  const id = React.useId();
  const from = React.useRef<number | null>(null);
  const [drag, setDrag] = React.useState(false);
  const [own, setOwn] = React.useState(defaultValue ?? min);
  const now = value ?? own;
  const length = max - min;
  const number = every ?? round(length, step, 5);
  // A line for every step, or fewer when they would run together.
  const line = [1, 2, 5, 10].map((parts) => number / parts).filter((size) => length / size <= 50 && size >= step).at(-1) ?? number;
  const marks = Array.from({ length: Math.floor(length / number + 1e-9) + 1 }, (_, n) => Number((min + n * number).toFixed(6)));
  const end = () => {
    from.current = null;
    setDrag(false);
  };
  const vars = { "--weniger-at": (now - min) / length, "--weniger-steps": length / line, "--weniger-every": number / line } as React.CSSProperties;
  return (
    <div data-slot="weniger-slider" data-recipe="ruler" data-drag={drag ? "" : undefined} data-disabled={disabled ? "" : undefined} className={className} style={vars}>
      <div data-slot="weniger-slider-head">
        <label data-slot="weniger-slider-label" htmlFor={id}>
          {label}
        </label>
        <span data-slot="weniger-slider-value">{format(now)}</span>
      </div>
      <div data-slot="weniger-slider-rail">
        <input
          data-slot="weniger-slider-input"
          type="range"
          id={id}
          name={name}
          min={min}
          max={max}
          step={step}
          value={now}
          disabled={disabled}
          aria-valuetext={format(now)}
          onChange={(e) => {
            const next = Number(e.target.value);
            setOwn(next);
            onValueChange?.(next);
          }}
          onPointerDown={(e) => (from.current = e.clientX)}
          onPointerMove={(e) => from.current !== null && Math.abs(e.clientX - from.current) > 3 && setDrag(true)}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
        />
        <span data-slot="weniger-slider-track" aria-hidden="true" />
        <span data-slot="weniger-slider-thumb" aria-hidden="true" />
        <span data-slot="weniger-slider-scale" aria-hidden="true">
          {marks.map((mark) => (
            <span key={mark} data-now={mark === now ? "" : undefined} style={{ "--weniger-p": (mark - min) / length } as React.CSSProperties}>
              {mark}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
