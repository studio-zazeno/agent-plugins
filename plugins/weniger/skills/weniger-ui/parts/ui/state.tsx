"use client";

import "./weniger.css";
import * as React from "react";
import { Status } from "./status";

export interface StateProps {
  /** Something went wrong: a lamp in front of the title. */
  failed?: boolean;
  /** "No invoices yet", or "The invoices did not load". */
  title: string;
  /** What will be here, or what helps. */
  children?: React.ReactNode;
  /** The one action that fills it, or "Try again". */
  action?: React.ReactNode;
  className?: string;
}

/** What stands in the place of the rows when there are none. It keeps the tile and its size. */
export function State({ failed, title, children, action, className }: StateProps): React.ReactElement {
  return (
    <div className={["weniger-state", className].filter(Boolean).join(" ")} role={failed ? "alert" : undefined}>
      <div className="weniger-state-text">
        {failed ? <Status status="attention">{title}</Status> : <span>{title}</span>}
        {children ? <p>{children}</p> : null}
      </div>
      {action}
    </div>
  );
}

export interface LoadingProps {
  /** What is loading: "Loading your invoices". */
  children: string;
  rows?: number;
  className?: string;
}

/** Bars in the place of the text. Nothing shows in the first third of a second. */
export function Loading({ children, rows = 3, className }: LoadingProps): React.ReactElement {
  const late = useLate();
  return (
    <div className={["weniger-loading", className].filter(Boolean).join(" ")} aria-busy="true">
      <span className="weniger-field-note" role="status">
        {late ? children : ""}
      </span>
      {Array.from({ length: rows }, (_, i) => (
        <span key={i} className="weniger-loading-row" aria-hidden="true">
          {late ? <span className="weniger-bar" style={{ width: `${[62, 48, 56, 40][i % 4]}%` }} /> : null}
        </span>
      ))}
    </div>
  );
}

/** True after a third of a second. */
export function useLate(): boolean {
  const [late, setLate] = React.useState(false);
  React.useEffect(() => {
    const timer = setTimeout(setLate, 300, true);
    return () => clearTimeout(timer);
  }, []);
  return late;
}
