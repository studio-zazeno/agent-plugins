"use client";

import "./weniger.css";
import * as React from "react";
import { Rise, useOwn } from "./parts";

export interface TwoWayOption {
  value: string;
  label: string;
  /** An icon of 16 px. */
  icon: React.ReactNode;
}

export interface TwoWayProps {
  /** What is set: "View". */
  label: string;
  options: [TwoWayOption, TwoWayOption];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

/** A choice between two named states, such as light and dark. */
export function TwoWay({ label, options, value, defaultValue, onValueChange, disabled, className }: TwoWayProps): React.ReactElement {
  const id = React.useId();
  const [now, setNow] = useOwn(value, defaultValue ?? options[0].value, onValueChange);
  const at = now === options[1].value ? 1 : 0;
  return (
    <div className={["weniger-two-row", className].filter(Boolean).join(" ")}>
      <span className="weniger-toggle-text">
        <span className="weniger-text">{label}</span>
        <Rise className="weniger-label" id={id}>
          {options[at].label}
        </Rise>
      </span>
      <button type="button" className="weniger-two" disabled={disabled} aria-pressed={at === 1} aria-label={`${label}: ${options[0].label} or ${options[1].label}`} aria-describedby={id} onClick={() => setNow(options[1 - at].value)}>
        {options.map((option) => (
          <span key={option.value} className="weniger-icon" aria-hidden="true">
            {option.icon}
          </span>
        ))}
      </button>
    </div>
  );
}
