"use client";

import "./weniger.css";
import * as React from "react";
import { Icon, useOwn } from "./parts";

/* A date is a text, "2026-05-12", as an <input type="date"> gives it: no hours, so no time zone can move it. */

const DAY = 864e5;
const at = (date: string) => Date.parse(`${date}T00:00:00Z`);
const text = (time: number) => new Date(time).toISOString().slice(0, 10);
const move = (date: string, days: number) => text(at(date) + days * DAY);
/** The same day in another month, or the last day when that month is shorter. */
const moveMonth = (date: string, months: number) => {
  const [y, m, d] = date.split("-").map(Number);
  const last = new Date(Date.UTC(y, m + months, 0)).getUTCDate();
  return text(Date.UTC(y, m - 1 + months, Math.min(d, last)));
};
export const today = () => {
  const now = new Date();
  return text(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};

export interface CalendarWords {
  before: string;
  after: string;
  first: string;
  last: string;
  from: string;
  between: string;
  to: string;
  none: string;
  period: (from: string, to: string, days: number) => string;
}

const WORDS: CalendarWords = {
  before: "Month before",
  after: "Month after",
  first: "Choose the first day",
  last: "Choose the last day",
  from: "from",
  between: "in the period",
  to: "to",
  none: "not available",
  period: (from, to, days) => `${from} to ${to}, ${days} ${days === 1 ? "day" : "days"}`,
};

interface Shared {
  min?: string;
  max?: string;
  /** Days between `min` and `max` that cannot be chosen. */
  available?: (date: string) => boolean;
  /** For the names of the months and days, and the day the week starts on. */
  locale?: string;
  words?: Partial<CalendarWords>;
  className?: string;
}

export interface CalendarProps extends Shared {
  value?: string;
  defaultValue?: string;
  onValueChange?: (date: string) => void;
}

export interface PeriodProps extends Shared {
  value?: [string, string] | null;
  defaultValue?: [string, string] | null;
  onValueChange?: (period: [string, string] | null) => void;
}

/** One day, by weekday or by what is free. */
export function Calendar({ value, defaultValue = "", onValueChange, ...shared }: CalendarProps): React.ReactElement {
  const [now, setNow] = useOwn(value, defaultValue, onValueChange);
  return <Month {...shared} ends={now ? [now, now] : null} onPick={setNow} />;
}

/** A first and a last day. The first press is one end, the second the other, whichever comes first in time. */
export function PeriodCalendar({ value, defaultValue = null, onValueChange, ...shared }: PeriodProps): React.ReactElement {
  const [now, setNow] = useOwn<[string, string] | null>(value, defaultValue, onValueChange);
  const [first, setFirst] = React.useState<string | null>(null);
  return (
    <Month
      {...shared}
      period
      first={first}
      ends={first ? [first, first] : now}
      onPick={(date) => {
        if (!first) return setFirst(date);
        setFirst(null);
        setNow(first < date ? [first, date] : [date, first]);
      }}
      onEscape={first ? () => setFirst(null) : undefined}
    />
  );
}

export function Month({ ends, period, first, onPick, onEscape, focusOnOpen, min, max, available, locale = "en-GB", words, className }: Shared & { ends: [string, string] | null; period?: boolean; first?: string | null; onPick: (date: string) => void; onEscape?: () => void; focusOnOpen?: boolean }): React.ReactElement {
  const say = { ...WORDS, ...words };
  const table = React.useRef<HTMLTableElement>(null);
  const [now] = React.useState(today);
  const fit = (date: string) => (min && date < min ? min : max && date > max ? max : date);
  // The day in the tab order, and with it the month that shows.
  const [day, setDay] = React.useState(() => fit(ends?.[0] ?? now));
  const [over, setOver] = React.useState<string | null>(null);
  const follow = React.useRef(focusOnOpen ?? false);
  const chosen = ends?.[0];
  // A date that comes from outside, such as from the field beside it, brings its month along.
  const [known, setKnown] = React.useState(chosen);
  if (chosen !== known) {
    setKnown(chosen);
    if (chosen) setDay(chosen);
  }
  React.useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    table.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus({ preventScroll: true });
  }, [day]);

  const write = (options: Intl.DateTimeFormatOptions) => {
    const format = new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });
    return (date: string) => format.format(at(date));
  };
  const full = write({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const short = write({ day: "numeric", month: "long" });
  const title = write({ month: "long", year: "numeric" })(day);
  const [longDay, shortDay] = [write({ weekday: "long" }), write({ weekday: "short" })];
  const starts = weekStart(locale);
  const month = `${day.slice(0, 7)}-01`;
  const lead = (new Date(at(month)).getUTCDay() - starts + 7) % 7;
  const length = Math.round((at(moveMonth(month, 1)) - at(month)) / DAY);
  const cells = Array.from({ length: Math.ceil((lead + length) / 7) * 7 }, (_, i) => (i < lead || i >= lead + length ? null : move(month, i - lead)));
  const week = Array.from({ length: 7 }, (_, i) => move("2026-02-01", starts + i)); // a Sunday
  const free = (date: string) => (!min || date >= min) && (!max || date <= max) && (available?.(date) ?? true);
  const before = !min || moveMonth(month, -1).slice(0, 7) >= min.slice(0, 7);
  const after = !max || moveMonth(month, 1).slice(0, 7) <= max.slice(0, 7);

  // Seen before it is chosen: the period the day under the pointer or the focus would make.
  const maybe = first && over ? (first < over ? [first, over] : [over, first]) : null;
  const span = (from: string, to: string) => say.period(short(from), short(to), Math.round((at(to) - at(from)) / DAY) + 1);
  const line = maybe ? span(maybe[0], maybe[1]) : first ? say.last : ends ? span(...ends) : say.first;

  const go = (date: string) => {
    follow.current = true;
    if (fit(date) === day) follow.current = false;
    setDay(fit(date));
    if (first) setOver(fit(date));
  };
  const keys = (event: React.KeyboardEvent) => {
    const place = (new Date(at(day)).getUTCDay() - starts + 7) % 7;
    const to = {
      ArrowLeft: () => move(day, -1),
      ArrowRight: () => move(day, 1),
      ArrowUp: () => move(day, -7),
      ArrowDown: () => move(day, 7),
      Home: () => move(day, -place),
      End: () => move(day, 6 - place),
      PageUp: () => moveMonth(day, -1),
      PageDown: () => moveMonth(day, 1),
    }[event.key];
    if (to) {
      event.preventDefault();
      go(to());
    } else if (event.key === "Escape" && onEscape) {
      event.preventDefault();
      event.stopPropagation();
      setOver(null);
      onEscape();
    }
  };
  const label = (date: string) => {
    const place = !period || !ends ? "" : date === ends[0] ? say.from : first ? "" : date === ends[1] ? say.to : date > ends[0] && date < ends[1] ? say.between : "";
    return [full(date), place, free(date) ? "" : say.none].filter(Boolean).join(", ");
  };
  const turn = (way: 1 | -1, words: string, can: boolean) => (
    <button type="button" className="weniger-round" aria-label={words} aria-disabled={!can} onClick={() => can && setDay(fit(moveMonth(day, way)))}>
      <Icon name={way < 0 ? "before" : "after"} />
    </button>
  );
  return (
    <div className={["weniger-cal", className].filter(Boolean).join(" ")}>
      {period ? (
        <p className="weniger-cal-line" role="status">
          {line}
        </p>
      ) : null}
      <div className="weniger-cal-head">
        {turn(-1, say.before, before)}
        <span role="status">{title}</span>
        {turn(1, say.after, after)}
      </div>
      <div className="weniger-cal-days">
        <table ref={table} aria-label={title} onKeyDown={keys} onPointerLeave={() => setOver(null)}>
          <thead>
            <tr>
              {week.map((date) => (
                <th key={date} scope="col" abbr={longDay(date)}>
                  {shortDay(date).slice(0, 2)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: cells.length / 7 }, (_, r) => (
              <tr key={r}>
                {cells.slice(r * 7, r * 7 + 7).map((date, i) => {
                  if (!date) return <td key={i} />;
                  const end = ends !== null && (date === ends[0] || date === ends[1]);
                  const inside = ends !== null && !first && date > ends[0] && date < ends[1];
                  const might = maybe !== null && date > maybe[0] && date < maybe[1];
                  return (
                    <td key={i} className={inside ? "weniger-cal-between" : might ? "weniger-cal-maybe" : undefined}>
                      <button
                        type="button"
                        tabIndex={date === day ? 0 : -1}
                        aria-label={label(date)}
                        aria-current={date === now ? "date" : undefined}
                        aria-pressed={end || undefined}
                        aria-disabled={free(date) ? undefined : true}
                        data-maybe-end={maybe !== null && date === over && date !== first ? "" : undefined}
                        onPointerEnter={(event) => event.pointerType === "mouse" && first && free(date) && setOver(date)}
                        onClick={() => {
                          setDay(date);
                          if (!free(date)) return;
                          setOver(null);
                          onPick(date);
                        }}
                      >
                        {Number(date.slice(8))}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 0 is Sunday. Where the browser does not know, the week starts on Monday. */
function weekStart(locale: string): number {
  const place = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
  return ((place.getWeekInfo?.() ?? place.weekInfo)?.firstDay ?? 1) % 7;
}
