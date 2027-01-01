"use client";

import "./weniger.css";
import * as React from "react";
import { Outcome } from "./outcome";

export interface ChangeProps {
  before: string;
  after: string;
  /** Uses the new text, at once. */
  onUse: () => void;
  onKeep?: () => void;
  /** Takes the choice back, whichever it was. */
  onUndo?: () => void;
  words?: Partial<typeof WORDS>;
  className?: string;
}

const WORDS = { show: "Show", changes: "Changes", old: "Old", new: "New", keep: "Keep old", use: "Use new text", kept: "Old text kept", used: "New text in use", undo: "Undo" };

/** What the two texts share, what went and what came, word by word. */
function compare(before: string, after: string): { kind: "same" | "gone" | "new"; text: string }[] {
  const [a, b] = [before, after].map((text) => text.match(/\s+|[^\s]+/g) ?? []);
  const long = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) long[i][j] = a[i] === b[j] ? long[i + 1][j + 1] + 1 : Math.max(long[i + 1][j], long[i][j + 1]);
  const out: { kind: "same" | "gone" | "new"; text: string }[] = [];
  let [i, j, gone, come] = [0, 0, "", ""];
  const flush = () => {
    if (gone) out.push({ kind: "gone", text: gone });
    if (gone.trim() && come.trim() && !/\s$/.test(gone)) out.push({ kind: "same", text: " " });
    if (come) out.push({ kind: "new", text: come });
    gone = come = "";
  };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      // A space between two changed words belongs to the change, so "must pay" is one stroke.
      if (/^\s/.test(a[i]) && (gone || come) && i + 1 < a.length && j + 1 < b.length && a[i + 1] !== b[j + 1]) {
        if (gone) gone += a[i];
        if (come) come += b[j];
      } else {
        flush();
        out.push({ kind: "same", text: a[i] });
      }
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && long[i + 1][j] >= long[i][j + 1])) gone += a[i++];
    else come += b[j++];
  }
  flush();
  return out;
}

/** A new text for an old one, both in one text: what goes is struck out, what comes has a line under it. */
export function Change({ before, after, onUse, onKeep, onUndo, words, className }: ChangeProps): React.ReactElement {
  const say = { ...WORDS, ...words };
  const id = React.useId();
  const keys = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState(0);
  const [done, setDone] = React.useState<"used" | "kept" | null>(null);
  const parts = React.useMemo(() => compare(before, after), [before, after]);
  const texts = [
    parts.map(({ kind, text }, i) => (kind === "gone" ? <del key={i}>{text}</del> : kind === "new" ? <ins key={i}>{text}</ins> : text)),
    before,
    after,
  ];
  if (done)
    return (
      <Outcome
        takesFocus
        className={className}
        status={done === "used" ? "ok" : undefined}
        action={{
          label: say.undo,
          onAction: () => {
            setDone(null);
            onUndo?.();
            requestAnimationFrame(() => keys.current?.querySelector("button")?.focus({ preventScroll: true }));
          },
        }}
      >
        {say[done]}
      </Outcome>
    );
  return (
    <div className={["weniger-ask weniger-change", className].filter(Boolean).join(" ")}>
      <fieldset className="weniger-group">
        <legend className="weniger-hidden">{say.show}</legend>
        <div className="weniger-keys">
          {[say.changes, say.old, say.new].map((word, i) => (
            <label key={i} className="weniger-key">
              <input type="radio" name={id} checked={view === i} onChange={() => setView(i)} />
              {word}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="weniger-change-text">
        {texts.map((text, i) => (
          <p key={i} aria-hidden={view !== i}>
            {text}
          </p>
        ))}
      </div>
      <div className="weniger-ask-keys" ref={keys}>
        <button
          type="button"
          className="weniger-key"
          onClick={() => {
            setDone("kept");
            onKeep?.();
          }}
        >
          {say.keep}
        </button>
        <button
          type="button"
          className="weniger-dark-key"
          onClick={() => {
            setDone("used");
            onUse();
          }}
        >
          {say.use}
        </button>
      </div>
    </div>
  );
}
