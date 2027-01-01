"use client";

import "./weniger.css";
import * as React from "react";
import { useOwn } from "./parts";

export interface ChipsProps {
  /** What is chosen: "Show". */
  label: string;
  /** Up to about eight, one or two words each. */
  options: { value: string; label: string; disabled?: boolean }[];
  value?: string[];
  defaultValue?: string[];
  /** Gets the ones that are on, in the order of `options`. */
  onValueChange?: (value: string[]) => void;
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** A few options that can be on together, such as a filter. They act at once. */
export function Chips({ label, options, value, defaultValue = [], onValueChange, name, disabled, className }: ChipsProps): React.ReactElement {
  const [on, setOn] = useOwn(value, defaultValue, onValueChange);
  return (
    <fieldset className={["weniger-chips", className].filter(Boolean).join(" ")} disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="checkbox"
            name={name}
            value={option.value}
            checked={on.includes(option.value)}
            disabled={option.disabled}
            onChange={(event) => setOn(options.map((o) => o.value).filter((v) => (v === option.value ? event.target.checked : on.includes(v))))}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
