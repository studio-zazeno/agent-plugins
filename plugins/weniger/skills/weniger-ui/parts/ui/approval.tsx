"use client";

import "./weniger.css";
import * as React from "react";
import { Outcome } from "./outcome";

type Line = string | ((time: string) => string);

export interface ApprovalProps {
  /** For a screen reader: "Reminder, waits for your answer". */
  label: string;
  /** Exactly what happens: to whom, with the full address, and about what. */
  facts: { name: string; value: React.ReactNode }[];
  /** The full text that goes out, as a field, so it can be changed here. */
  children?: React.ReactNode;
  /** Names what it does: "Send reminder". `done` says what happened: `(time) => `Sent to Studio Vos at ${time}``. */
  yes: { label: string; going: string; done: Line; failed: string };
  /** `back` names the way back to the question, where there is one. */
  no: { label: string; done: Line; back?: string };
  /** Does it. It counts as done when the promise is, and as failed when the promise fails. */
  onYes: () => Promise<unknown>;
  onNo?: () => void;
  /** It deletes something, or the accent is taken: the key is dark. */
  dark?: boolean;
  waits?: string;
  locale?: string;
  className?: string;
}

/** A go-ahead, only before something that cannot be undone or that leaves the product. */
export function Approval({ label, facts, children, yes, no, onYes, onNo, dark, waits = "Waits for you", locale = "en-GB", className }: ApprovalProps): React.ReactElement {
  const refuse = React.useRef<HTMLButtonElement>(null);
  const [state, setState] = React.useState<"waits" | "going" | "failed" | "yes" | "no">("waits");
  const [time, setTime] = React.useState("");
  const settle = (to: "yes" | "no") => {
    setTime(new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }));
    setState(to);
  };
  const line = (text: Line) => (typeof text === "string" ? text : text(time));
  const done = state === "yes" || state === "no";
  const going = state === "going";
  return (
    <>
      <div className={["weniger-ask", className].filter(Boolean).join(" ")} role="group" aria-label={label} style={done ? { display: "none" } : undefined}>
        <span className="weniger-status" data-status="attention" role="status">
          {going ? yes.going : state === "failed" ? yes.failed : waits}
        </span>
        <dl className="weniger-ask-to">
          {facts.map((fact) => (
            <React.Fragment key={fact.name}>
              <dt>{fact.name}</dt>
              <dd>{fact.value}</dd>
            </React.Fragment>
          ))}
        </dl>
        {children}
        <div className="weniger-ask-keys">
          <button
            ref={refuse}
            type="button"
            className="weniger-key"
            aria-disabled={going}
            onClick={() => {
              if (going) return;
              settle("no");
              onNo?.();
            }}
          >
            {no.label}
          </button>
          <button
            type="button"
            className={dark ? "weniger-dark-key" : "weniger-primary"}
            aria-disabled={going}
            onClick={async () => {
              if (going) return;
              setState("going");
              try {
                await onYes();
                settle("yes");
              } catch {
                setState("failed");
              }
            }}
          >
            {yes.label}
          </button>
        </div>
      </div>
      {done ? (
        <Outcome
          takesFocus
          status={state === "yes" ? "ok" : undefined}
          action={
            state === "no" && no.back
              ? {
                  label: no.back,
                  onAction: () => {
                    setState("waits");
                    requestAnimationFrame(() => refuse.current?.focus({ preventScroll: true }));
                  },
                }
              : undefined
          }
        >
          {line(state === "yes" ? yes.done : no.done)}
        </Outcome>
      ) : null}
    </>
  );
}
