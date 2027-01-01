import "./weniger.css";
import type * as React from "react";
import { Icon } from "./parts";

export interface FoldProps extends Omit<React.ComponentProps<"details">, "title"> {
  title: React.ReactNode;
  /** What the closed row holds now: "After 7 days". It often saves the visitor from opening it. */
  now?: string;
}

/** One row that folds open. Put several under each other on a `weniger-tile`. Opening one leaves the others alone. */
export function Fold({ title, now, className, children, ...props }: FoldProps): React.ReactElement {
  return (
    <details {...props} className={["weniger-fold", className].filter(Boolean).join(" ")}>
      <summary>
        <span>{title}</span>
        {now ? <span className="weniger-fold-now">{now}</span> : null}
        <span className="weniger-fold-key" aria-hidden="true">
          <Icon name="down" />
        </span>
      </summary>
      <div className="weniger-fold-body">{children}</div>
    </details>
  );
}
