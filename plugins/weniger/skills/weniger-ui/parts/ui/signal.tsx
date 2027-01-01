import "./weniger.css";
import type * as React from "react";

export interface SignalProps extends Omit<React.ComponentProps<"button">, "aria-label"> {
  /** What a press does, or what just happened. It stands below the key and is its name. */
  label: string;
  /** Where the accent is taken, such as beside a primary button. */
  ink?: boolean;
  /** One icon of 20 px. */
  children: React.ReactNode;
}

/** One action that starts something, as the focus of a tile. */
export function Signal({ label, ink, className, children, ...props }: SignalProps): React.ReactElement {
  return (
    <div className={["weniger-signal-stand", className].filter(Boolean).join(" ")}>
      <button type="button" {...props} className={ink ? "weniger-signal weniger-signal-ink" : "weniger-signal"} aria-label={label}>
        {children}
      </button>
      <span className="weniger-label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
