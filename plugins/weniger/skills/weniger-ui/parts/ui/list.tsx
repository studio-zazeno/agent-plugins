"use client";

import "./weniger.css";
import * as React from "react";
import { calm, Icon, Rise, travel } from "./parts";

/** Things people go through one by one. Hairlines between the rows, one value or one control on the right. */
export function List({ className, ...props }: React.ComponentProps<"ul">): React.ReactElement {
  return <ul {...props} className={["weniger-list", className].filter(Boolean).join(" ")} />;
}

export interface ListItemProps {
  name: React.ReactNode;
  note?: string;
  /** Opens something: the whole row is one link then, with a chevron on the right. */
  href?: string;
  /** One value or one control, never both. */
  children?: React.ReactNode;
}

export function ListItem({ name, note, href, children }: ListItemProps): React.ReactElement {
  const text = (
    <span className="weniger-list-text">
      <span>{name}</span>
      {note ? <span className="weniger-list-note">{note}</span> : null}
    </span>
  );
  return (
    <li>
      {href ? (
        <a className="weniger-list-link" href={href}>
          {text}
          {children ? <span className="weniger-num">{children}</span> : null}
          <Icon name="after" />
        </a>
      ) : (
        <>
          {text}
          {children === undefined ? null : typeof children === "string" ? <span className="weniger-num">{children}</span> : children}
        </>
      )}
    </li>
  );
}

export interface UndoItemProps {
  name: string;
  note?: string;
  /** The word on the key: "Archive". */
  action: string;
  /** What the note says after it: "Archived". */
  done: string;
  undo?: string;
  /** Runs at once, when the key is pressed. */
  onDo: () => void;
  onUndo: () => void;
  /** Runs when the row has closed: take it out of your list here. */
  onGone: () => void;
  /** How long the way back is there, in milliseconds. */
  time?: number;
}

/** A row with an action that can be taken back, on the same key. After that the row closes. */
export function UndoItem({ name, note = "", action, done, undo = "Undo", onDo, onUndo, onGone, time = 10000 }: UndoItemProps): React.ReactElement {
  const row = React.useRef<HTMLLIElement>(null);
  const key = React.useRef<HTMLButtonElement>(null);
  const gone = React.useRef(onGone);
  const [away, setAway] = React.useState(false);
  const [said, setSaid] = React.useState("");
  React.useEffect(() => void (gone.current = onGone));
  React.useEffect(() => {
    if (!away) return;
    const line = calm() ? null : key.current!.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: time, fill: "forwards", pseudoElement: "::after" });
    let closing: Animation | undefined;
    const timer = setTimeout(() => {
      const el = row.current!;
      const next = (el.nextElementSibling ?? el.previousElementSibling)?.querySelector<HTMLElement>("button, a");
      if (el.contains(document.activeElement)) next?.focus({ preventScroll: true });
      closing = el.animate([{ height: `${el.offsetHeight}px`, minHeight: 0, opacity: 1 }, { height: 0, minHeight: 0, opacity: 0 }], { ...travel(), fill: "forwards" });
      closing.onfinish = () => gone.current();
    }, time);
    return () => {
      clearTimeout(timer);
      line?.cancel();
      if (closing) closing.onfinish = null;
      closing?.cancel();
    };
  }, [away, time]);
  return (
    <li ref={row}>
      <span className="weniger-list-text">
        <span>{name}</span>
        <Rise className="weniger-list-note">{away ? done : note}</Rise>
      </span>
      <button
        ref={key}
        type="button"
        className="weniger-key weniger-undo"
        data-undo={away ? "" : undefined}
        aria-label={away ? `${undo}: ${action} ${name}` : `${action} ${name}`}
        onClick={() => {
          setAway(!away);
          setSaid(`${name}: ${away ? undo : done}`);
          if (away) onUndo();
          else onDo();
        }}
      >
        <Rise>{away ? undo : action}</Rise>
      </button>
      <span className="weniger-hidden" role="status">
        {said}
      </span>
    </li>
  );
}
