"use client";

import "./weniger.css";
import * as React from "react";
import { useOwn } from "./parts";

export interface SliderProps {
  label: string;
  /** Set steps, up to about five: a short word for each under the track. The value is then the place in this list. */
  steps?: string[];
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** The value in words, with what it means: `(v) => `${v}%, €${v * 12}``. Shown, and read aloud. */
  format?: (value: number) => string;
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** An amount where about right is good enough, or a few set steps. */
export function Slider({ label, steps, value, defaultValue, onValueChange, min = 0, max = steps ? steps.length - 1 : 100, step = 1, format = steps ? (v) => steps[v] : String, name, disabled, className }: SliderProps): React.ReactElement {
  const id = React.useId();
  const [now, setNow] = useOwn(value, defaultValue ?? min, onValueChange);
  const from = React.useRef<number | null>(null);
  const [drag, setDrag] = React.useState(false);
  const end = () => {
    from.current = null;
    setDrag(false);
  };
  return (
    <div className={["weniger-slider", className].filter(Boolean).join(" ")} data-drag={drag ? "" : undefined} style={{ "--weniger-at": (now - min) / (max - min) } as React.CSSProperties}>
      <div className="weniger-slider-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} aria-live="off">
          {format(now)}
        </output>
      </div>
      <div className="weniger-slider-rail">
        <input
          type="range"
          id={id}
          name={name}
          min={min}
          max={max}
          step={step}
          value={now}
          disabled={disabled}
          aria-valuetext={format(now)}
          onChange={(event) => setNow(Number(event.target.value))}
          onPointerDown={(event) => void (from.current = event.clientX)}
          onPointerMove={(event) => from.current !== null && Math.abs(event.clientX - from.current) > 3 && setDrag(true)}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
        />
        <span className="weniger-slider-track" aria-hidden="true" />
        <span className="weniger-slider-thumb" aria-hidden="true" />
      </div>
      {steps ? (
        <div className="weniger-slider-scale" aria-hidden="true">
          {steps.map((word, i) => (
            <span key={word} data-now={i === now ? "" : undefined} style={{ "--weniger-p": i / (steps.length - 1) } as React.CSSProperties}>
              {word}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
