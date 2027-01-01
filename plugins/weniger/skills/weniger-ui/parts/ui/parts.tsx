"use client";

import "./weniger.css";
import * as React from "react";

/* What several parts share: the small movements, the icons, and the frame of a field. */

/** Whether the visitor asked for less motion. */
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
/** A duration from the stylesheet, in milliseconds. */
export const ms = (name: string) => {
  const value = token(name);
  return (parseFloat(value) || 0) * (value.endsWith("ms") ? 1 : 1000);
};
export const travel = () => ({ duration: ms("--weniger-duration-travel"), easing: token("--weniger-ease-travel") || "ease" });
/** A new word comes in from just below its place. */
export const rise = (el: Element | null) => void el?.animate([{ transform: "translateY(7px)", opacity: 0, filter: "blur(2px)" }, { transform: "none", opacity: 1, filter: "blur(0)" }], travel());
/** One small push against a stop, and back. */
export const lean = (el: Element | null, to: string) => {
  if (!calm()) el?.animate([{ translate: "0" }, { translate: to, offset: 0.3 }, { translate: "0" }], { duration: 260, easing: "ease-out" });
};

/** Words that rise into place when they change. */
export function Rise({ children, still, ...props }: { children: string; still?: boolean } & Omit<React.ComponentProps<"span">, "children" | "ref">): React.ReactElement {
  const ref = React.useRef<HTMLSpanElement>(null);
  const was = React.useRef(children);
  React.useEffect(() => {
    if (was.current !== children && !still) rise(ref.current);
    was.current = children;
  }, [children, still]);
  return (
    <span ref={ref} {...props}>
      {children}
    </span>
  );
}

/** Read aloud when it changes, silent when the page opens. */
export function Said({ children }: { children: string }): React.ReactElement {
  const [first] = React.useState(children);
  const [changed, setChanged] = React.useState(false);
  if (!changed && children !== first) setChanged(true);
  return (
    <span className="weniger-hidden" role="status">
      {changed ? children : ""}
    </span>
  );
}

/** Minutes and seconds: 0:32. */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

const ICONS = {
  check: "M2.5 6.4 5 8.9l4.6-5.6",
  close: "M2.5 2.5l7 7M9.5 2.5l-7 7",
  down: "M2.5 4.5 6 8l3.5-3.5",
  before: "M7.5 2.5 4 6l3.5 3.5",
  after: "M4.5 2.5 8 6l-3.5 3.5",
  less: "M2.5 6h7",
  more: "M2.5 6h7M6 2.5v7",
  send: "M6 10V2M2.8 5.2 6 2l3.2 3.2",
  newest: "M6 2v8M2.8 6.8 6 10l3.2-3.2",
  busy: "M6 1.5A4.5 4.5 0 1 1 1.5 6",
  play: "M4 2.5v7L9.5 6z",
  pause: "M4 3v6M8 3v6",
  info: "M8 7.5V12M8 4v.01",
  calendar: "M2.5 4h11v9.5h-11zM2.5 7h11M5.5 2v2M10.5 2v2",
  back: "M13 8H3M7 4 3 8l4 4",
  restart: "M3 8a5 5 0 1 0 1.5-3.55M3 2.75v2.5h2.5",
  microphone: "M8 2a2 2 0 0 0-2 2v3.5a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2ZM3.75 7.5a4.25 4.25 0 0 0 8.5 0M8 11.75V14",
};
const LARGE = ["info", "calendar", "back", "restart", "microphone"];

export function Icon({ name, className }: { name: keyof typeof ICONS; className?: string }): React.ReactElement {
  const size = LARGE.includes(name) ? 16 : 12;
  return (
    <svg className={["weniger-icon", className].filter(Boolean).join(" ")} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <path d={ICONS[name]} fill={name === "play" ? "currentColor" : undefined} />
    </svg>
  );
}

export interface FrameProps {
  /** The question, above the field. */
  label: string;
  /** One line under the field: what is needed, before it goes wrong. */
  note?: string;
  /** Takes the place of the note, and says what to do. */
  error?: string;
  className?: string;
}

/** The label above, the well in the middle, and one line below. */
export function Frame({ id, label, note, error, status, live, group, still, className, children }: FrameProps & { id: string; status?: "ok" | "attention"; live?: boolean; group?: boolean; still?: boolean; children: React.ReactNode }): React.ReactElement {
  const says = error ?? note;
  return (
    <div className={["weniger-field", className].filter(Boolean).join(" ")}>
      {group ? (
        <span className="weniger-field-label" id={`${id}-label`}>
          {label}
        </span>
      ) : (
        <label className="weniger-field-label" htmlFor={id}>
          {label}
        </label>
      )}
      {children}
      {says !== undefined || live ? (
        <p className={status ? "weniger-field-note weniger-status" : "weniger-field-note"} data-status={status} id={`${id}-note`} role={live ? "status" : error ? "alert" : undefined}>
          <svg className="weniger-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5v3.5M8 11v.01" />
          </svg>
          <Rise still={still}>{says ?? ""}</Rise>
        </p>
      ) : null}
    </div>
  );
}

/** A value the app may hold itself (`value`) or leave to the part (`defaultValue`). */
export function useOwn<T>(value: T | undefined, first: T, onChange?: (value: T) => void): [T, (next: T) => void] {
  const [own, setOwn] = React.useState(first);
  return [
    value === undefined ? own : value,
    (next) => {
      setOwn(next);
      onChange?.(next);
    },
  ];
}
