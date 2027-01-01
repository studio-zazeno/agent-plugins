"use client";

import "./weniger.css";
import * as React from "react";
import { calm, Icon, Rise, Said } from "./parts";

const WORDS = {
  locked: "Locked",
  wrong: "Not this code",
  failed: "No answer",
  open: "Open",
  clear: "Clear",
  back: "Take back the last digit",
  typed: (count: number, all: number) => `${count} of ${all} digits`,
};

export interface KeypadProps {
  /** What it opens: "Door code". */
  label: string;
  /** How many digits. */
  length?: number;
  /** Asks your server. Answer `true` or `false`, or fail when there is no answer; the code is never checked in the page. */
  check: (code: string) => boolean | Promise<boolean>;
  words?: Partial<typeof WORDS>;
  className?: string;
}

/** A short code, entered where there may be no keyboard: a door, a till, a shared screen. */
export function Keypad({ label, length = 4, check, words, className }: KeypadProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const id = React.useId();
  const box = React.useRef<HTMLDivElement>(null);
  const code = React.useRef("");
  const busy = React.useRef(false);
  /** Ends the moment in which a wrong code still stands there. */
  const settle = React.useRef<(() => void) | null>(null);
  React.useEffect(() => () => settle.current?.(), []);
  const [count, setCount] = React.useState(0);
  const [state, setState] = React.useState<"locked" | "wrong" | "failed" | "open">("locked");
  const [says, setSays] = React.useState("");
  const [down, setDown] = React.useState("");

  const press = async (key: string) => {
    if (busy.current) return;
    settle.current?.();
    code.current = key === "clear" ? "" : key === "back" ? code.current.slice(0, -1) : code.current + key;
    setCount(code.current.length);
    setSays(say.typed(code.current.length, length));
    if (code.current) setState("locked");
    if (code.current.length < length) return;
    busy.current = true;
    let next: "wrong" | "failed" | "open";
    try {
      next = (await check(code.current)) ? "open" : "wrong";
    } catch {
      next = "failed";
    }
    setSays(say[next]);
    setState(next);
    if (next === "open") return; // It stays as it is: this is done.
    // The dots stay for a moment, but who types on starts again at once.
    code.current = "";
    busy.current = false;
    const shake = next === "wrong" && !calm() ? box.current?.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: "ease-out" }) : undefined;
    const wait = setTimeout(() => settle.current?.(), shake ? 580 : 200);
    settle.current = () => {
      clearTimeout(wait);
      shake?.cancel();
      settle.current = null;
      setCount(0);
    };
  };
  const key = (name: string, words?: string, sign?: React.ReactNode) => (
    <button key={name} type="button" data-key={words ? name : undefined} data-down={down === name ? "" : undefined} aria-label={words} aria-disabled={state === "open" || undefined} onClick={() => void press(name)}>
      {sign ?? name}
    </button>
  );
  return (
    <div
      className={["weniger-keypad", className].filter(Boolean).join(" ")}
      role="group"
      aria-labelledby={id}
      onKeyDown={(event) => {
        const name = { Backspace: "back", Escape: "clear" }[event.key] ?? (/^[0-9]$/.test(event.key) ? event.key : "");
        // Nothing to clear: then Escape is the page's.
        if (!name || event.ctrlKey || event.metaKey || event.altKey || (name === "clear" && !code.current)) return;
        event.preventDefault();
        setDown(name);
        setTimeout(() => setDown((now) => (now === name ? "" : now)), 120);
        void press(name);
      }}
    >
      <div className="weniger-keypad-head">
        <span className="weniger-field-label" id={id}>
          {label}
        </span>
        <span className="weniger-label weniger-status" data-status={state === "open" ? "ok" : state === "wrong" || state === "failed" ? "attention" : undefined}>
          <Rise>{say[state]}</Rise>
        </span>
      </div>
      <div className="weniger-keypad-window" aria-hidden="true" ref={box}>
        {[...Array(length).keys()].map((i) => (
          <i key={i} data-in={i < count ? "" : undefined} />
        ))}
      </div>
      <div className="weniger-keypad-keys">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => key(digit))}
        {key("clear", say.clear, "C")}
        {key("0")}
        {key("back", say.back, <Icon name="back" />)}
      </div>
      <Said>{says}</Said>
    </div>
  );
}
