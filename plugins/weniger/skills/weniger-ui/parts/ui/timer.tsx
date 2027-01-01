"use client";

import "./weniger.css";
import * as React from "react";
import { clock, Icon, Rise, Said } from "./parts";

const WORDS = { start: "Start", pause: "Pause", left: "Time left", paused: "Paused", over: "Time is up" };

export interface TimerProps {
  /** How long, in seconds. */
  seconds: number;
  /** What it is for: "Focus". */
  label: string;
  /** The name of the key that puts it back: "Back to 25 minutes". */
  back: string;
  /** The time is up. A sound here, only if the user turned that on. */
  onEnd?: () => void;
  words?: Partial<typeof WORDS>;
  className?: string;
}

/** Time that counts down. It counts against the clock, so it is still right after the page was in the background. */
export function Timer({ seconds, label, back, onEnd, words, className }: TimerProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const [left, setLeft] = React.useState(seconds * 1000);
  const [end, setEnd] = React.useState<number | null>(null);
  const [says, setSays] = React.useState("");
  const ended = React.useRef(onEnd);
  React.useEffect(() => void (ended.current = onEnd));
  const time = (ms: number) => clock(Math.ceil(ms / 1000));
  const over = say.over;

  // Another length starts again from the top.
  const [was, setWas] = React.useState(seconds);
  if (was !== seconds) {
    setWas(seconds);
    setLeft(seconds * 1000);
    setEnd(null);
  }

  React.useEffect(() => {
    if (end === null) return;
    const tick = () => {
      const rest = Math.max(0, end - Date.now());
      setLeft(rest);
      if (rest) return;
      setEnd(null);
      setSays(over);
      ended.current?.();
    };
    const beat = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(beat);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [end, over]);

  const runs = end !== null;
  const press = () => {
    if (runs) {
      const rest = Math.max(1, end - Date.now());
      setLeft(rest);
      setEnd(null);
      setSays(`${say.paused}, ${time(rest)}`);
      return;
    }
    const from = left || seconds * 1000;
    setLeft(from);
    setEnd(Date.now() + from);
    setSays(`${label}, ${time(from)}`);
  };
  return (
    <div className={["weniger-timer", className].filter(Boolean).join(" ")}>
      <span className="weniger-label weniger-status" data-status={runs ? "attention" : undefined}>
        <Rise>{!left ? say.over : runs || left === seconds * 1000 ? label : say.paused}</Rise>
      </span>
      <div className="weniger-timer-row">
        <span className="weniger-timer-time" role="timer" aria-label={say.left}>
          {time(left)}
        </span>
        <button
          type="button"
          className="weniger-round weniger-timer-back"
          aria-label={back}
          onClick={() => {
            setEnd(null);
            setLeft(seconds * 1000);
            setSays(`${label}, ${time(seconds * 1000)}`);
          }}
        >
          <Icon name="restart" />
        </button>
        <button type="button" className="weniger-round" aria-label={runs ? say.pause : say.start} onClick={press}>
          <Icon name={runs ? "pause" : "play"} />
        </button>
      </div>
      <Said>{says}</Said>
    </div>
  );
}
