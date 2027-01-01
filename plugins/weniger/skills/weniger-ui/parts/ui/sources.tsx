"use client";

import "./weniger.css";
import * as React from "react";
import { calm, Icon, ms } from "./parts";

const Shown = React.createContext<{ on: string | null; press: (id: string) => void; close: () => void } | null>(null);
const useShown = (part: string) => React.useContext(Shown) ?? fail(part);
const fail = (part: string): never => {
  throw new Error(`${part} needs a <Sourced> around it`);
};

/** Around an answer and its `Sources`, so a press on a fact finds its row. */
export function Sourced({ children }: { children: React.ReactNode }): React.ReactElement {
  const [on, setOn] = React.useState<string | null>(null);
  return <Shown.Provider value={{ on, press: (id) => setOn(on === id ? null : id), close: () => setOn(null) }}>{children}</Shown.Provider>;
}

/** A fact in the sentence that is its own source: `<SourceRef source="0142" label="0142, show the source">0142</SourceRef>`. */
export function SourceRef({ source, label, children }: { source: string; label: string; children: React.ReactNode }): React.ReactElement {
  const { on, press } = useShown("SourceRef");
  return (
    <button type="button" className="weniger-ref" aria-expanded={on === source} aria-label={label} onClick={() => press(source)}>
      {children}
    </button>
  );
}

export interface Source {
  id: string;
  /** Shown first, such as an invoice number, when it is not the title itself. */
  mark?: string;
  title: string;
  /** What the assistant read there: "Due 12 May, 16 days late". */
  note?: string;
  value?: string;
  /** The page of the source: the row is a link then. */
  href?: string;
}

/** Only what was really read. An answer without a source says so in words. */
export function Sources({ title, note, sources, className }: { title: string; note?: string; sources: Source[]; className?: string }): React.ReactElement {
  const { on, close } = useShown("Sources");
  const list = React.useRef<HTMLUListElement>(null);
  const [open, setOpen] = React.useState(false);
  const [was, setWas] = React.useState(on);
  if (on !== was) {
    setWas(on);
    if (on !== null) setOpen(true);
    else if (was !== null) setOpen(false);
  }
  React.useEffect(() => {
    if (on === null) return;
    const timer = setTimeout(() => list.current?.querySelector("[data-on]")?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), ms("--weniger-duration-travel"));
    return () => clearTimeout(timer);
  }, [on]);
  return (
    <details
      className={["weniger-fold weniger-sources", className].filter(Boolean).join(" ")}
      open={open}
      onToggle={(event) => {
        setOpen(event.currentTarget.open);
        if (!event.currentTarget.open) close();
      }}
    >
      <summary>
        <span>{title}</span>
        {note ? <span className="weniger-fold-now">{note}</span> : null}
        <span className="weniger-fold-key" aria-hidden="true">
          <Icon name="down" />
        </span>
      </summary>
      <ul ref={list}>
        {sources.map((source) => (
          <li key={source.id} data-on={on === source.id ? "" : undefined}>
            <span>{source.mark}</span>
            <span>
              {source.href ? (
                <a className="weniger-source-link" href={source.href}>
                  {source.title}
                </a>
              ) : (
                source.title
              )}
              {source.note ? <small>{source.note}</small> : null}
            </span>
            <span>{source.value}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}
