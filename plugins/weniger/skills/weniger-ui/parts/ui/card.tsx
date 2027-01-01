import "./weniger.css";
import type * as React from "react";

type DivProps = Omit<React.ComponentProps<"div">, "className"> & { className?: string };

/**
 * A surface for one thing. A card that is a link is the link itself: give the link `data-slot="weniger-card"` and point its
 * `aria-labelledby` at the title, so its name is the title alone.
 */
export function Card({ className, ...props }: DivProps): React.ReactElement {
  return <div data-slot="weniger-card" className={className} {...props} />;
}

export function CardPanel({ className, ...props }: DivProps): React.ReactElement {
  return <div data-slot="weniger-card-panel" className={className} {...props} />;
}
