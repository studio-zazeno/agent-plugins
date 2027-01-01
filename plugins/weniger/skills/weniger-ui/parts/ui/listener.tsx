"use client";

import "./weniger.css";
import * as React from "react";
import { Icon, Rise, Said } from "./parts";

const WORDS = {
  asking: "Allow the microphone in your browser",
  denied: "Your browser does not allow it",
  none: "No microphone found",
};

export interface ListenerProps {
  /** What the user does: "Say it". */
  title: string;
  /** The line while it is off and while it is on. Say in both what happens with the sound: "Off. Nothing is stored". */
  off: string;
  on: string;
  /** Gets the sound while it listens, to record or to send, and `null` when it stops. */
  onStream?: (stream: MediaStream | null) => void;
  words?: Partial<typeof WORDS>;
  className?: string;
}

const COLUMNS = [...Array(10).keys()];

/** The microphone, for as long as the user wants. It also stops when the page is hidden. */
export function Listener({ title, off, on, onStream, words, className }: ListenerProps): React.ReactElement {
  const say = { off, on, ...WORDS, ...words };
  const grille = React.useRef<HTMLSpanElement>(null);
  const live = React.useRef<{ stream: MediaStream; sound: AudioContext; frame: number } | null>(null);
  const asked = React.useRef(0);
  const [state, setState] = React.useState<"off" | "asking" | "on" | "denied" | "none">("off");
  const pressed = state === "asking" || state === "on";
  const told = React.useRef(onStream);
  React.useEffect(() => void (told.current = onStream));

  const stop = React.useCallback((to: "off" | "denied" | "none") => {
    asked.current++;
    setState(to);
    if (!live.current) return;
    cancelAnimationFrame(live.current.frame);
    live.current.stream.getTracks().forEach((track) => track.stop());
    void live.current.sound.close();
    live.current = null;
    for (const column of grille.current?.children ?? []) (column as HTMLElement).style.removeProperty("--weniger-l");
    told.current?.(null);
  }, []);

  const start = async () => {
    const mine = ++asked.current;
    if (!navigator.mediaDevices) return setState("none");
    setState("asking");
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      if (mine === asked.current) stop((error as Error).name === "NotFoundError" ? "none" : "denied");
      return;
    }
    // Turned off, or gone from the page, while the browser asked.
    if (mine !== asked.current) return stream.getTracks().forEach((track) => track.stop());
    const sound = new AudioContext();
    const ear = sound.createAnalyser();
    ear.fftSize = 1024;
    ear.smoothingTimeConstant = 0.55;
    sound.createMediaStreamSource(stream).connect(ear);
    void sound.resume();
    const heard = new Uint8Array(ear.frequencyBinCount);
    const width = sound.sampleRate / ear.fftSize;
    // From 120 Hz to 5 kHz, spaced as the ear hears it.
    const edge = [...Array(11).keys()].map((i) => Math.max(1, Math.round((120 * (5000 / 120) ** (i / 10)) / width)));
    const now = (live.current = { stream, sound, frame: 0 });
    let last = 0;
    const look = (time: number) => {
      now.frame = requestAnimationFrame(look);
      if (time - last < 60) return;
      last = time;
      ear.getByteFrequencyData(heard);
      COLUMNS.forEach((i) => {
        const band = heard.subarray(edge[i], Math.max(edge[i] + 1, edge[i + 1]));
        const loud = band.reduce((sum, one) => sum + one, 0) / band.length;
        (grille.current?.children[i] as HTMLElement | undefined)?.style.setProperty("--weniger-l", String(Math.max(0, Math.min(6, Math.round((loud - 70) / 22)))));
      });
    };
    now.frame = requestAnimationFrame(look);
    stream.getTracks().forEach((track) => track.addEventListener("ended", () => live.current === now && stop("off")));
    setState("on");
    told.current?.(stream);
  };

  React.useEffect(() => {
    if (!pressed) return;
    const hidden = () => document.hidden && stop("off");
    document.addEventListener("visibilitychange", hidden);
    return () => document.removeEventListener("visibilitychange", hidden);
  }, [pressed, stop]);
  React.useEffect(() => () => stop("off"), [stop]);

  return (
    <>
      <button type="button" className={["weniger-listen", className].filter(Boolean).join(" ")} aria-pressed={pressed} onClick={() => (pressed ? stop("off") : void start())}>
        <span className="weniger-listen-text">
          <span className="weniger-text">{title}</span>
          <span className="weniger-label">
            <Rise>{say[state]}</Rise>
          </span>
        </span>
        <span className="weniger-listen-lamp" aria-hidden="true">
          <Icon name="microphone" />
        </span>
        <span className="weniger-listen-grille" aria-hidden="true" ref={grille}>
          {COLUMNS.map((i) => (
            <i key={i} />
          ))}
        </span>
      </button>
      <Said>{say[state]}</Said>
    </>
  );
}
