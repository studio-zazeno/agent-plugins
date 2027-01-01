"use client";

import "./weniger.css";
import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import type * as React from "react";

export interface SwitchProps extends Omit<SwitchPrimitive.Root.Props, "className" | "children" | "render" | "nativeButton"> {
  className?: string;
  /** The label: the name of the setting, never its state. A press on it flips the switch. */
  children: React.ReactNode;
}

/**
 * A setting that is on or off and takes effect at once. The label comes first, then the switch; both are one target
 * in a `<label>`. Space and Enter flip it. Base UI keeps a hidden native input, so a form still gets the value.
 */
export function Switch({ className, children, ...props }: SwitchProps): React.ReactElement {
  return (
    <label data-slot="weniger-switch-label" className={className}>
      <span data-slot="weniger-switch-text">
        {children}
      </span>
      <SwitchPrimitive.Root data-slot="weniger-switch" {...props}>
        <SwitchPrimitive.Thumb data-slot="weniger-switch-thumb" />
      </SwitchPrimitive.Root>
    </label>
  );
}
