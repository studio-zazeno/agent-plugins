"use client";

import "./weniger.css";
import * as React from "react";
import { Status } from "./status";

export interface Message {
  /** What happened, in the past: "Invoice sent". */
  text: string;
  /** At most one, such as "Undo". What it offers can also be reached elsewhere. */
  action?: { label: string; onAction: () => void };
}

const Say = React.createContext<((message: Message) => void) | null>(null);

/** `const say = useMessage(); say({ text: "Invoice sent" })`, anywhere below `MessageProvider`. */
export function useMessage(): (message: Message) => void {
  const say = React.useContext(Say);
  if (!say) throw new Error("useMessage needs a <MessageProvider> above it");
  return say;
}

/** Put it once around the app. It keeps one fixed place at the bottom; a new message takes the place of the old one.
    Leave 80 px free at the end of the page, and after "Undo" send the focus to what came back. */
export function MessageProvider({ children }: { children: React.ReactNode }): React.ReactElement {
  const [now, setNow] = React.useState<(Message & { id: number }) | null>(null);
  const [held, setHeld] = React.useState(false);
  const count = React.useRef(0);
  const say = React.useCallback((message: Message) => {
    setHeld(false);
    setNow({ ...message, id: ++count.current });
  }, []);
  React.useEffect(() => {
    if (!now || held) return;
    const timer = setTimeout(setNow, now.action ? 10000 : 6000, null);
    return () => clearTimeout(timer);
  }, [now, held]);
  return (
    <Say.Provider value={say}>
      {children}
      <div className="weniger-message-place" role="status">
        {now ? (
          <div key={now.id} className="weniger-message" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <Status status="ok">{now.text}</Status>
            {now.action ? (
              <button
                type="button"
                onClick={() => {
                  setNow(null);
                  now.action!.onAction();
                }}
              >
                {now.action.label}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </Say.Provider>
  );
}
