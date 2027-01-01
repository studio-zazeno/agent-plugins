"use client";

import "./weniger.css";
import * as React from "react";
import { Radio, RadioGroup } from "./radio-group";

export interface Choice {
  value: string;
  label: string;
}

export interface ChoiceProps {
  /** The question, shown above the choices. */
  label: string;
  /** One line under the choices. It may say what the chosen one does. */
  note?: React.ReactNode;
  options: Choice[];
  value?: string;
  /** Without `value` and `defaultValue` the first option is chosen: one always is. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The name the value is sent under in a form. */
  name?: string;
  disabled?: boolean;
  className?: string;
}

/** What Keys and Dial share: the label, the note, and one choice that is always made. */
export function ChoiceGroup({ label, note, options, value, defaultValue, onValueChange, name, disabled, className, recipe, children }: ChoiceProps & { recipe?: string; children?: React.ReactNode }): React.ReactElement {
  const id = React.useId();
  const [own, setOwn] = React.useState(defaultValue ?? options[0]?.value ?? null);
  const chosen = value ?? own;
  return (
    <div data-slot="weniger-choice" className={className}>
      <span data-slot="weniger-choice-label" id={`${id}-label`}>
        {label}
      </span>
      <RadioGroup
        data-recipe={recipe}
        name={name}
        disabled={disabled}
        aria-labelledby={`${id}-label`}
        aria-describedby={note ? `${id}-note` : undefined}
        value={chosen}
        onValueChange={(next) => {
          if (next === null) return;
          setOwn(next);
          onValueChange?.(next);
        }}
      >
        {options.map((option) => (
          <Radio key={option.value} value={option.value}>
            <span data-slot="weniger-radio-text">{option.label}</span>
          </Radio>
        ))}
        {children}
      </RadioGroup>
      {note ? (
        <p data-slot="weniger-choice-note" id={`${id}-note`}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

/** One from two to five short options, all in sight. The chosen key stays down. */
export function Keys(props: ChoiceProps): React.ReactElement {
  return <ChoiceGroup {...props} />;
}
