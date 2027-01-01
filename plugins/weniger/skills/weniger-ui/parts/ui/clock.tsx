"use client";

import "./weniger.css";
import * as React from "react";

export interface ClockProps {
  /** As in "Europe/Lisbon". */
  zone: string;
  /** The place, or the day: "Lisbon". */
  label: string;
  className?: string;
}

const listen = (changed: () => void) => {
  const beat = setInterval(changed, 1000);
  return () => clearInterval(beat);
};

/** What time it is somewhere else: a dark face, and the time beside it. */
export function Clock({ zone, label, className }: ClockProps): React.ReactElement {
  const parts = React.useMemo(() => new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" }), [zone]);
  // A server does not know when the page is read, so there the time is left open.
  const now = React.useSyncExternalStore(listen, () => parts.format(new Date()), () => "");
  const [hour, minute] = now ? now.split(":").map(Number) : [0, 0];
  return (
    <div className={["weniger-clock", className].filter(Boolean).join(" ")}>
      <span className="weniger-clock-face" aria-hidden="true" style={{ "--weniger-hour": `${(hour % 12) * 30 + minute / 2}deg`, "--weniger-minute": `${minute * 6}deg` } as React.CSSProperties}>
        {[...Array(12).keys()].map((n) => (
          <i key={n} className="tick" data-long={n % 3 === 0 ? "" : undefined} style={{ "--weniger-n": n } as React.CSSProperties} />
        ))}
        <i className="hour" />
        <i className="minute" />
      </span>
      <span className="weniger-clock-text">
        <time className="weniger-text" dateTime={now || undefined}>
          {now || "\u00a0"}
        </time>
        <span className="weniger-label">{label}</span>
      </span>
    </div>
  );
}
