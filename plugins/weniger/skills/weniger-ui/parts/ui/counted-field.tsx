"use client";

import "./weniger.css";
import * as React from "react";
import { Frame, type FrameProps } from "./parts";

export interface CountedFieldProps extends Omit<React.ComponentProps<"input">, "id" | "className" | "minLength">, Omit<FrameProps, "note"> {
  /** How many characters it takes at least. */
  min: number;
  /** The words for what is missing. */
  words?: { least: (min: number) => string; more: (left: number) => string; enough: string; caps: string };
}

const WORDS = { least: (min: number) => `At least ${min} characters`, more: (left: number) => (left === 1 ? "1 more character" : `${left} more characters`), enough: "Long enough", caps: "Caps Lock is on" };

/** A field that needs a length, such as a new password. The line under it counts down while you type. */
export function CountedField({ label, error, className, min, words = WORDS, onChange, onKeyDown, onKeyUp, onBlur, ...props }: CountedFieldProps): React.ReactElement {
  const id = React.useId();
  const [typed, setTyped] = React.useState([...String(props.value ?? props.defaultValue ?? "")].length);
  const [caps, setCaps] = React.useState(false);
  const left = min - typed;
  const look = (event: React.KeyboardEvent<HTMLInputElement>) => setCaps(props.type === "password" && event.getModifierState("CapsLock"));
  return (
    <Frame id={id} label={label} error={error} className={className} live still={!caps && left > 0 && typed > 0} status={!error && !caps && left <= 0 ? "ok" : undefined} note={caps ? words.caps : !typed ? words.least(min) : left > 0 ? words.more(left) : words.enough}>
      <input
        {...props}
        id={id}
        className="weniger-input"
        aria-describedby={`${id}-note`}
        aria-invalid={error ? true : undefined}
        onChange={(event) => {
          setTyped([...event.target.value].length);
          onChange?.(event);
        }}
        onKeyDown={(event) => (look(event), onKeyDown?.(event))}
        onKeyUp={(event) => (look(event), onKeyUp?.(event))}
        onBlur={(event) => (setCaps(false), onBlur?.(event))}
      />
    </Frame>
  );
}
