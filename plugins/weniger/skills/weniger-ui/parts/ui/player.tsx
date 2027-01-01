"use client";

import "./weniger.css";
import * as React from "react";
import { clock, Icon } from "./parts";

const WORDS = {
  play: (title: string) => `Play ${title}`,
  pause: (title: string) => `Pause ${title}`,
  place: (title: string) => `Place in ${title}`,
  at: (now: string, all: string) => `${now} of ${all}`,
  failed: "It did not load",
};

export interface PlayerProps {
  /** The address of the sound. */
  src: string;
  /** Whose it is, or what: "Eva Vos". */
  title: string;
  /** One line under the title: "Voice note, yesterday". */
  note: string;
  /** The loudness along the sound: 24 to 40 numbers from 0 to 1. */
  peaks: number[];
  /** In seconds. Shown until the sound itself is known. */
  duration: number;
  words?: Partial<typeof WORDS>;
  className?: string;
}

/** One short piece of sound, such as a voice note. Starting one stops the other. */
export function Player({ src, title, note, peaks, duration, words, className }: PlayerProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const sound = React.useRef<HTMLAudioElement>(null);
  const [plays, setPlays] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const [now, setNow] = React.useState(0);
  const [all, setAll] = React.useState(duration);

  const known = (el: HTMLAudioElement) => void (Number.isFinite(el.duration) && setAll(el.duration));
  // The sound may be known, or refused, before this part listens.
  React.useEffect(() => {
    const el = sound.current!;
    setFailed(el.error !== null);
    known(el);
  }, [src]);

  // Just before the end, so a sound that is moved there by hand has not ended.
  const go = (wish: number) => {
    const to = Math.max(0, Math.min(all - 0.1, wish));
    sound.current!.currentTime = to;
    setNow(to);
  };
  return (
    <div className={["weniger-player", className].filter(Boolean).join(" ")}>
      <audio
        ref={sound}
        src={src}
        preload="metadata"
        onPlay={() => {
          setPlays(true);
          for (const other of document.querySelectorAll<HTMLAudioElement>(".weniger-player audio")) if (other !== sound.current) other.pause();
        }}
        onPause={() => setPlays(false)}
        onTimeUpdate={(event) => setNow(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => known(event.currentTarget)}
        onDurationChange={(event) => known(event.currentTarget)}
        onEnded={(event) => {
          event.currentTarget.currentTime = 0;
          setNow(0);
        }}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        className="weniger-round"
        aria-label={plays ? say.pause(title) : say.play(title)}
        aria-disabled={failed || undefined}
        onClick={() => {
          if (failed) return;
          if (plays) return sound.current!.pause();
          // Paused before it began, or the browser wants another press: no failure.
          sound.current!.play().catch((error: Error) => error.name === "NotSupportedError" && setFailed(true));
        }}
      >
        <Icon name={plays ? "pause" : "play"} />
      </button>
      <div className="weniger-player-text">
        <span className="weniger-text">{title}</span>
        <span className="weniger-label" role="status">
          {failed ? say.failed : note}
        </span>
      </div>
      <span className="weniger-label weniger-player-time">{clock(now || all)}</span>
      <div className="weniger-player-bars">
        <input
          type="range"
          min={0}
          max={all}
          step={0.1}
          value={now}
          disabled={failed}
          aria-label={say.place(title)}
          aria-valuetext={say.at(clock(now), clock(all))}
          onChange={(event) => go(Number(event.target.value))}
          onKeyDown={(event) => {
            // The steps of the bars are for a finger; a key goes a second on or back.
            const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
            if (!by) return;
            event.preventDefault();
            go(now + by);
          }}
        />
        {peaks.map((peak, i) => (
          <i key={i} data-played={now > 0 && i / peaks.length <= now / all ? "" : undefined} style={{ "--weniger-h": peak } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
