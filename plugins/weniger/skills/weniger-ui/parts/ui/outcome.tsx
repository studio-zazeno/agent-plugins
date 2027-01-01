"use client";

import "./weniger.css";
import * as React from "react";
import { rise } from "./parts";

export interface OutcomeProps {
  /** What happened: "Sent to Studio Vos at 14:02", "You stopped it here". */
  children: React.ReactNode;
  /** Green when it worked, orange when it failed, an open ring when nothing is wrong. */
  status?: "ok" | "attention";
  /** One way back or on: "Undo", "Go on", "Try again". */
  action?: { label: string; onAction: () => void };
  /** It takes the place of what was pressed, so it takes the focus too. */
  takesFocus?: boolean;
  className?: string;
}

/** The one line that is left when something is done, stopped or failed. */
export function Outcome({ children, status, action, takesFocus, className }: OutcomeProps): React.ReactElement {
  const line = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!takesFocus) return;
    line.current!.focus({ preventScroll: true });
    rise(line.current!.firstElementChild);
  }, [takesFocus]);
  return (
    <div ref={line} className={["weniger-line", className].filter(Boolean).join(" ")} tabIndex={takesFocus ? -1 : undefined}>
      <span className="weniger-status" data-status={status}>
        {children}
      </span>
      {action ? (
        <button type="button" className="weniger-key" onClick={action.onAction}>
          {action.label}
        </button>
      ) : null}
    </div>
  );
}
