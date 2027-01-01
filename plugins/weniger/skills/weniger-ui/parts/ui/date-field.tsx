"use client";

import "./weniger.css";
import * as React from "react";
import { Month, type CalendarWords } from "./calendar";
import { Frame, Icon, useOwn, type FrameProps } from "./parts";

export interface DateFieldProps extends FrameProps {
  /** "2026-05-12", or empty. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (date: string) => void;
  min?: string;
  max?: string;
  available?: (date: string) => boolean;
  /** The usual answers, as keys under the field: "Today", "In 14 days". */
  answers?: { label: string; date: string }[];
  /** The name of the key beside the field that opens the calendar. Without it there is only the field. */
  calendar?: string;
  locale?: string;
  words?: Partial<CalendarWords>;
  name?: string;
  disabled?: boolean;
}

/** A date. Typing always works; the calendar only helps. */
export function DateField({ label, note, error, className, value, defaultValue = "", onValueChange, min, max, available, answers, calendar, locale, words, name, disabled }: DateFieldProps): React.ReactElement {
  const id = React.useId();
  const key = React.useRef<HTMLButtonElement>(null);
  const pop = React.useRef<HTMLDivElement>(null);
  const [now, setNow] = useOwn(value, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  React.useLayoutEffect(() => {
    if (!open) return;
    const [el, from] = [pop.current!, key.current!];
    const place = () => {
      const box = from.getBoundingClientRect();
      const [w, h, W] = [el.offsetWidth, el.offsetHeight, document.documentElement.clientWidth];
      const x = box.left + w <= W - 8 ? box.left : box.right - w;
      const y = box.bottom + 4 + h <= innerHeight - 8 ? box.bottom + 4 : box.top - 4 - h;
      el.style.left = `${Math.max(8, Math.min(x, W - w - 8))}px`;
      el.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`;
    };
    place();
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    return () => {
      removeEventListener("scroll", place, true);
      removeEventListener("resize", place);
    };
  }, [open]);
  return (
    <Frame id={id} label={label} note={note} error={error} className={className}>
      <div className="weniger-date-row">
        <input type="date" className="weniger-input" id={id} name={name} value={now} min={min} max={max} disabled={disabled} aria-invalid={error ? true : undefined} aria-describedby={note !== undefined || error ? `${id}-note` : undefined} onChange={(event) => setNow(event.target.value)} />
        {calendar ? (
          <>
            <button ref={key} type="button" className="weniger-round" aria-label={calendar} aria-haspopup="dialog" aria-expanded={open} disabled={disabled} popoverTarget={`${id}-calendar`}>
              <Icon name="calendar" />
            </button>
            <div
              ref={pop}
              id={`${id}-calendar`}
              className="weniger-date-pop"
              popover="auto"
              role="dialog"
              aria-label={label}
              onToggle={(event) => {
                setOpen(event.newState === "open");
                if (event.newState !== "open" && document.activeElement === document.body) key.current?.focus();
              }}
            >
              {open ? (
                <Month
                  focusOnOpen
                  ends={now ? [now, now] : null}
                  min={min}
                  max={max}
                  available={available}
                  locale={locale}
                  words={words}
                  onPick={(date) => {
                    setNow(date);
                    pop.current?.hidePopover();
                    key.current?.focus();
                  }}
                />
              ) : null}
            </div>
          </>
        ) : null}
      </div>
      {answers ? (
        <div className="weniger-actions">
          {answers.map((answer) => (
            <button key={answer.label} type="button" className="weniger-key" disabled={disabled} onClick={() => setNow(answer.date)}>
              {answer.label}
            </button>
          ))}
        </div>
      ) : null}
    </Frame>
  );
}
