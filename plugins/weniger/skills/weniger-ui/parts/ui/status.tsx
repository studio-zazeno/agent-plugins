import "./weniger.css";
import type * as React from "react";

export interface StatusProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** `ok` is done or on, `attention` is live now or needs someone. Without one it waits: an open ring. */
  status?: "ok" | "attention";
  /** The word says it; the lamp only helps the eye. */
  children: React.ReactNode;
}

/** A word with a small lamp in front of it. */
export function Status({ status, className, ...props }: StatusProps): React.ReactElement {
  return <span {...props} className={["weniger-status", className].filter(Boolean).join(" ")} data-status={status} />;
}
