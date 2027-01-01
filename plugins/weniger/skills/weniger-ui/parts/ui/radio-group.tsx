"use client";

import "./weniger.css";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import * as React from "react";

const ClearContext = React.createContext<((value: string) => boolean) | null>(null);

export interface RadioGroupProps
  extends Omit<RadioGroupPrimitive.Props<string | null>, "className" | "value" | "defaultValue" | "onValueChange"> {
  className?: string;
  /** The chosen value, or `null` for none. Controlled only: the forms keep their own state. */
  value: string | null;
  onValueChange: (value: string | null) => void;
  /** A press (or Space) on the chosen one chooses nothing again. For an answer that may stay empty. */
  clearable?: boolean;
}

/**
 * One answer of a few, in a form. Tab lands on the chosen one (or the first), the arrow keys move and choose, Tab
 * leaves. `clearable` lets a press on the chosen one empty the group; say so in the group's hint.
 * Base UI sets the roles, `aria-checked` and `aria-required`, and keeps a hidden input for the form.
 */
export function RadioGroup({
  className,
  value,
  onValueChange,
  clearable = false,
  ...props
}: RadioGroupProps): React.ReactElement {
  const clear = React.useCallback(
    (item: string) => {
      if (!clearable || item !== value) return false;
      onValueChange(null);
      return true;
    },
    [clearable, value, onValueChange],
  );
  return (
    <ClearContext.Provider value={clear}>
      <RadioGroupPrimitive<string | null>
        data-slot="weniger-radio-group"
        className={className}
        value={value}
        onValueChange={(next) => onValueChange(next)}
        {...props}
      />
    </ClearContext.Provider>
  );
}

export interface RadioProps extends Omit<RadioPrimitive.Root.Props<string>, "className" | "value"> {
  className?: string;
  value: string;
}

/** One choice in a RadioGroup, shown as a button with its label inside. */
export function Radio({ className, value, onClick, ...props }: RadioProps): React.ReactElement {
  const clear = React.useContext(ClearContext);
  return (
    <RadioPrimitive.Root
      data-slot="weniger-radio"
      value={value}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && clear?.(value)) event.preventDefault();
      }}
      {...props}
    />
  );
}
