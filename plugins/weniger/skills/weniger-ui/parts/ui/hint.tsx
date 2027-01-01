"use client";

import "./weniger.css";
import * as React from "react";
import { Icon } from "./parts";

export interface HintProps {
  /** The name of the key: "About VAT". */
  label: string;
  /** Two lines of text at most. Something to press belongs in a dialog. */
  children: string;
  className?: string;
}

/** One or two lines about a word, behind a small key. It opens on a press, never when the pointer passes. */
export function Hint({ label, children, className }: HintProps): React.ReactElement {
  const id = React.useId();
  const all = React.useRef<HTMLSpanElement>(null);
  const key = React.useRef<HTMLButtonElement>(null);
  const card = React.useRef<HTMLSpanElement>(null);
  const [open, setOpen] = React.useState(false);
  const [place, setPlace] = React.useState({ shift: 0, under: false });

  React.useEffect(() => {
    if (!open) return;
    const beside = (event: PointerEvent) => void (all.current?.contains(event.target as Node) || setOpen(false));
    document.addEventListener("pointerdown", beside);
    return () => document.removeEventListener("pointerdown", beside);
  }, [open]);

  // A closed card has no size and takes no room, so it is measured once it is there and before anyone sees it.
  React.useLayoutEffect(() => {
    if (!open) return;
    const box = key.current!.getBoundingClientRect();
    const half = card.current!.offsetWidth / 2;
    const middle = box.x + box.width / 2;
    const wide = document.documentElement.clientWidth;
    setPlace({ shift: Math.max(8 - middle + half, Math.min(0, wide - 8 - middle - half)), under: box.y < card.current!.offsetHeight + 16 });
  }, [open, children]);

  return (
    <span className={["weniger-hint", className].filter(Boolean).join(" ")} ref={all} data-open={open ? "" : undefined} data-under={place.under ? "" : undefined} style={{ "--weniger-shift": `${place.shift}px` } as React.CSSProperties}>
      <button
        type="button"
        className="weniger-round"
        ref={key}
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || !open) return;
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }}
      >
        <Icon name="info" />
      </button>
      <span className="weniger-hint-card" id={id} ref={card}>
        {children}
      </span>
      <span className="weniger-hidden" role="status">
        {open ? children : ""}
      </span>
    </span>
  );
}
