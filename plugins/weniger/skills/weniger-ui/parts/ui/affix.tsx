import "./weniger.css";
import type * as React from "react";

/** A unit in front of an `<Input>`, inside its well: `<Affix unit="€"><Input inputMode="decimal" /></Affix>`. Say the unit in the label or the note too: this one is not read aloud. */
export function Affix({ unit, children, className }: { unit: React.ReactNode; children: React.ReactNode; className?: string }): React.ReactElement {
  return (
    <div className={["weniger-affix", className].filter(Boolean).join(" ")}>
      <span aria-hidden="true">{unit}</span>
      {children}
    </div>
  );
}
