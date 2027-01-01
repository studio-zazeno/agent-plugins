import "./weniger.css";
import type * as React from "react";

/** A link in a sentence. The words say where it goes, also when read alone. For a router: `<Link className={linkClass}>`. */
export const linkClass = "weniger-link";

export function TextLink({ className, ...props }: React.ComponentProps<"a">): React.ReactElement {
  return <a {...props} className={[linkClass, className].filter(Boolean).join(" ")} />;
}
