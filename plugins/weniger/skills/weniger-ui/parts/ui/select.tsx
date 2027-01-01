"use client";

import "./weniger.css";
import * as React from "react";
import { Frame, Icon, type FrameProps } from "./parts";

export interface SelectProps extends Omit<React.ComponentProps<"select">, "id" | "className" | "multiple" | "size">, FrameProps {
  /** `<option>` and `<optgroup>`, as ever. */
  children: React.ReactNode;
}

/** One from six or more. The real `<select>`, so a phone opens its own list. */
export function Select({ label, note, error, className, children, ...props }: SelectProps): React.ReactElement {
  const id = React.useId();
  return (
    <Frame id={id} label={label} note={note} error={error} className={className}>
      <div className="weniger-select">
        <select {...props} id={id} aria-invalid={error ? true : undefined} aria-describedby={note !== undefined || error ? `${id}-note` : undefined}>
          {children}
        </select>
        <Icon name="down" />
      </div>
    </Frame>
  );
}
