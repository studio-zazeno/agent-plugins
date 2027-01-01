import "./weniger.css";
import type * as React from "react";

export interface BadgeProps extends Omit<React.ComponentProps<"span">, "className"> {
  className?: string;
  /** `ok` and `attention` give it a dot. The words say the same, so nothing hangs on the colour. */
  variant?: "ok" | "attention" | null;
}

/** A fact read at a glance. Never a control: no hover, focus or press. */
export function Badge({ className, variant, ...props }: BadgeProps): React.ReactElement {
  return <span data-slot="weniger-badge" className={[variant && { ok: "weniger-badge-ok", attention: "weniger-badge-attention" }[variant], className].filter(Boolean).join(" ") || undefined} {...props} />;
}
