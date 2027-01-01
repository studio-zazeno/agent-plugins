"use client";

import "./weniger.css";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { Check, Minus } from "lucide-react";
import type * as React from "react";

type CheckboxBaseProps = Omit<CheckboxPrimitive.Root.Props, "className" | "children"> & {
  className?: string;
  /** The tick. Hidden from screen readers, which read the state from the checkbox. */
  indicator?: React.ReactNode;
  /** The mark for "partly", on a box that ticks a whole set (`indeterminate`). Hidden from screen readers too. */
  indeterminateIndicator?: React.ReactNode;
};

/**
 * With `children`: the label next to the box; a press on it ticks the box. Without: only in a list where each row
 * already shows what it is, with an `aria-label` that names the row ("Select Notion").
 */
export type CheckboxProps = CheckboxBaseProps &
  ({ children: React.ReactNode } | { children?: never; "aria-label": string });

/**
 * One choice that is on or off, with its label. The box and the label are one target in a `<label>`; Space ticks it.
 * Never ticked at the start when ticking means consent. Base UI keeps a hidden native input, so the form sends it.
 */
export function Checkbox({
  className,
  children,
  indicator = <Check />,
  indeterminateIndicator = <Minus />,
  ...props
}: CheckboxProps): React.ReactElement {
  const box = (
    <CheckboxPrimitive.Root data-slot="weniger-checkbox" className={children == null ? className : undefined} {...props}>
      <CheckboxPrimitive.Indicator data-slot="weniger-checkbox-indicator">
        <span aria-hidden="true">{props.indeterminate ? indeterminateIndicator : indicator}</span>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
  if (children == null) return box;
  return (
    <label data-slot="weniger-checkbox-label" className={className}>
      {box}
      <span data-slot="weniger-checkbox-text">
        {children}
      </span>
    </label>
  );
}
