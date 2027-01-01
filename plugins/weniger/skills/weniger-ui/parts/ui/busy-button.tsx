"use client";

import "./weniger.css";
import * as React from "react";
import { Icon, Rise, rise } from "./parts";

const LOOK = { primary: "weniger-primary", strong: "weniger-dark-key", secondary: "weniger-key" };
export type Phase = "ask" | "busy" | "done";

export interface WorkingKeyProps extends Omit<React.ComponentProps<"button">, "children" | "className"> {
  variant?: keyof typeof LOOK;
  phase: Phase;
  children: string;
  busy: string;
  done?: string;
}

/** The key on its own, for when the app keeps the phase itself. The words lie in one place, so its width never changes. */
export function WorkingKey({ variant = "primary", phase, children, busy, done, onClick, ...props }: WorkingKeyProps): React.ReactElement {
  const words = React.useRef<Partial<Record<Phase, HTMLSpanElement | null>>>({});
  const was = React.useRef(phase);
  React.useEffect(() => {
    if (was.current !== phase) rise(words.current[phase] ?? null);
    was.current = phase;
  }, [phase]);
  const word = (name: Phase, content: React.ReactNode) => (
    <span ref={(el) => void (words.current[name] = el)} aria-hidden={phase !== name}>
      {content}
    </span>
  );
  return (
    <button type="button" {...props} className={`${LOOK[variant]} weniger-works`} onClick={phase === "ask" ? onClick : (event) => event.preventDefault()}>
      {word("ask", children)}
      {word("busy", <><Icon name="busy" className="weniger-spinner" />{busy}</>)}
      {done === undefined ? null : word("done", <><Icon name="check" />{done}</>)}
    </button>
  );
}

export interface BusyButtonProps extends Omit<WorkingKeyProps, "phase" | "onClick"> {
  /** Does the work. The key is busy until the promise ends; when it fails, `failed` shows under the key. */
  action: () => Promise<unknown>;
  /** What helps when it goes wrong: "Not sent. Check your connection and try again". */
  failed: string;
}

/** An action that takes time: "Send", "Sending", "Sent", and after three seconds "Send" again. */
export function BusyButton({ action, failed, ...props }: BusyButtonProps): React.ReactElement {
  const [phase, setPhase] = React.useState<Phase>("ask");
  const [wrong, setWrong] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="weniger-busy">
      <WorkingKey
        {...props}
        phase={phase}
        onClick={async () => {
          setWrong(false);
          setPhase("busy");
          try {
            await action();
            setPhase(props.done === undefined ? "ask" : "done");
            timer.current = setTimeout(setPhase, 3000, "ask");
          } catch {
            setPhase("ask");
            setWrong(true);
          }
        }}
      />
      <p className={wrong ? "weniger-field-note weniger-status" : "weniger-field-note"} data-status={wrong ? "attention" : undefined} role="status">
        <Rise>{wrong ? failed : ""}</Rise>
      </p>
    </div>
  );
}
