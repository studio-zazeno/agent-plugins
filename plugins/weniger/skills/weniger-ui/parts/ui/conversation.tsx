"use client";

import "./weniger.css";
import * as React from "react";
import { calm, Icon, lean } from "./parts";

export interface ConversationProps {
  /** Its name for a screen reader. */
  label?: string;
  /** The turns: `Mine` and `Answer`, under each other. */
  children?: React.ReactNode;
  /** Shown while there are no turns: one question, and one line about what it can help with. */
  empty?: { question: string; line: string };
  /** The last answer, once it is complete. A screen reader hears it then, once. */
  said?: string;
  /** Something runs: Send is Stop now. */
  busy?: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
  /** Up to three whole questions to start with. */
  asks?: string[];
  /** Above the field, in the field: "Ask about your invoices". */
  placeholder: string;
  words?: { question?: string; send?: string; stop?: string; newest?: string };
  className?: string;
}

/** What was asked and answered, and the field to ask in. Give it a height: the log takes what the rest leaves. */
export function Conversation({ label = "Conversation", children, empty, said, busy = false, onSend, onStop, asks = [], placeholder, words, className }: ConversationProps): React.ReactElement {
  const say = { question: "Your question", send: "Send", stop: "Stop", newest: "Newest", ...words };
  const log = React.useRef<HTMLDivElement>(null);
  const area = React.useRef<HTMLTextAreaElement>(null);
  const halt = React.useRef<HTMLButtonElement>(null);
  const follows = React.useRef(true);
  const [away, setAway] = React.useState(false);
  const [text, setText] = React.useState("");
  const has = text.trim() !== "";

  const go = () => log.current!.scrollTo({ top: log.current!.scrollHeight, behavior: calm() ? "auto" : "smooth" });
  const down = () => {
    follows.current = true;
    setAway(false);
    go();
  };
  // It follows the answer until the reader scrolls up. Then it stays where the reader is.
  React.useEffect(() => {
    const el = log.current!;
    const gap = () => el.scrollHeight - el.scrollTop - el.clientHeight;
    let last = el.scrollTop;
    let left = -Infinity;
    const seen = () => {
      // Near the end counts only on the way down: a slow scroll up starts there too. And not in the moment after you took
      // over: the last bit of its own smooth scroll still arrives then.
      if (gap() < 12 && el.scrollTop >= last && performance.now() - left > 250) follows.current = true;
      last = el.scrollTop;
      setAway(!follows.current && gap() >= 48);
    };
    const letGo = () => {
      if (el.scrollHeight <= el.clientHeight) return;
      follows.current = false;
      left = performance.now();
    };
    const wheel = (event: WheelEvent) => event.deltaY < 0 && letGo();
    const key = (event: KeyboardEvent) => event.target === el && ["ArrowUp", "PageUp", "Home"].includes(event.key) && letGo();
    const press = (event: PointerEvent) => (event.target === el || (event.target as Element).closest("summary, [aria-expanded]")) && letGo();
    el.addEventListener("wheel", wheel, { passive: true });
    el.addEventListener("touchmove", letGo, { passive: true });
    el.addEventListener("keydown", key);
    el.addEventListener("pointerdown", press);
    el.addEventListener("scroll", seen);
    const watch = new ResizeObserver(() => (follows.current ? go() : seen()));
    watch.observe(el.firstElementChild!);
    return () => {
      watch.disconnect();
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("touchmove", letGo);
      el.removeEventListener("keydown", key);
      el.removeEventListener("pointerdown", press);
      el.removeEventListener("scroll", seen);
    };
  }, []);

  // Stop goes away under the focus when the work is done.
  const held = React.useRef(false);
  React.useLayoutEffect(() => {
    if (!busy && held.current) area.current?.focus({ preventScroll: true });
    held.current = false;
  }, [busy]);

  const send = (what: string) => {
    onSend(what);
    down();
  };
  const submit = () => {
    if (!has) return;
    if (busy) return lean(halt.current, "0 -4px");
    setText("");
    send(text.trim());
  };
  return (
    <div className={["weniger-talk", className].filter(Boolean).join(" ")}>
      <div className="weniger-talk-log" ref={log} tabIndex={0} role="region" aria-label={label}>
        <div className="weniger-turns">{React.Children.toArray(children).length || !empty ? (
            children
          ) : (
            <div className="weniger-talk-empty">
              <span className="weniger-text">{empty.question}</span>
              <p className="weniger-answer">{empty.line}</p>
            </div>
          )}</div>
      </div>
      <div className="weniger-asks">
        {asks.map((ask) => (
          <button key={ask} type="button" className="weniger-key" aria-disabled={busy} onClick={() => !busy && send(ask)}>
            {ask}
          </button>
        ))}
        <button
          type="button"
          className="weniger-key weniger-newest"
          hidden={!away}
          onClick={() => {
            down();
            log.current!.focus({ preventScroll: true });
          }}
        >
          <Icon name="newest" />
          {say.newest}
        </button>
      </div>
      <form
        className="weniger-composer"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <textarea
          ref={area}
          rows={1}
          placeholder={placeholder}
          aria-label={say.question}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
            if (event.key === "Escape" && busy) onStop();
          }}
        />
        <button type="submit" className={has ? "weniger-dark-key weniger-send" : "weniger-round weniger-send"} aria-label={say.send} aria-disabled={!has} hidden={busy}>
          <Icon name="send" />
        </button>
        <button ref={halt} type="button" className="weniger-round weniger-stop" aria-label={say.stop} hidden={!busy} onFocus={() => void (held.current = true)} onBlur={() => void (held.current = false)} onClick={onStop}>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <rect x="1.5" y="1.5" width="9" height="9" rx="1.5" fill="currentColor" />
          </svg>
        </button>
      </form>
      <span className="weniger-hidden" role="status">
        {said}
      </span>
    </div>
  );
}

/** What the visitor said. */
export function Mine({ children }: { children: string }): React.ReactElement {
  return <p className="weniger-mine">{children}</p>;
}

/** One answer: `Steps`, `AnswerText`, `Sources`, `Approval`, `Change` or `Outcome` under each other. */
export function Answer({ label = "Answer", children }: { label?: string; children: React.ReactNode }): React.ReactElement {
  return (
    <div className="weniger-theirs" role="group" aria-label={label}>
      {children}
    </div>
  );
}

/** The words of an answer. Give it a text that grows, and what is new fades in. It is never put on the page as HTML. */
export function AnswerText({ children }: { children: React.ReactNode }): React.ReactElement {
  return <p className="weniger-answer">{typeof children === "string" ? <Growing>{children}</Growing> : children}</p>;
}

function Growing({ children: text }: { children: string }) {
  const [ends, setEnds] = React.useState([text.length]);
  const [was, setWas] = React.useState(text);
  if (text !== was) {
    setWas(text);
    setEnds(text.startsWith(was) ? [...ends, text.length] : [text.length]);
  }
  return ends.map((end, i) => (
    <span key={i} className={i ? "weniger-new" : undefined}>
      {text.slice(i ? ends[i - 1] : 0, end)}
    </span>
  ));
}
