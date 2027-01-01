"use client";

import "./weniger.css";
import * as React from "react";
import { useOwn } from "./parts";

export interface RadioListProps {
  /** The question. */
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** One from two to five options that need a sentence. Short ones are Keys. */
export function RadioList({ label, options, value, defaultValue, onValueChange, name, disabled, className }: RadioListProps): React.ReactElement {
  const id = React.useId();
  const [now, setNow] = useOwn(value, defaultValue ?? options[0]?.value, onValueChange);
  return (
    <fieldset className={["weniger-group", className].filter(Boolean).join(" ")} disabled={disabled}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option.value} className="weniger-choice">
          <input type="radio" name={name ?? id} value={option.value} checked={now === option.value} disabled={option.disabled} onChange={() => setNow(option.value)} /> <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
