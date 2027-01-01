import "./weniger.css";
import type * as React from "react";

export interface BreadcrumbProps {
  /** Its name for a screen reader, in the language of the page: "You are here". */
  label: string;
  /** From the top of the site down. The last one is the page itself: it has no link. */
  items: { label: string; href?: string }[];
  className?: string;
}

/** Where this page lies, and the way back up. Only from the third level of a site; above that the menu says it. */
export function Breadcrumb({ label, items, className }: BreadcrumbProps): React.ReactElement {
  return (
    <nav data-slot="weniger-breadcrumb" aria-label={label} className={className}>
      <ol data-slot="weniger-breadcrumb-list">
        {items.map((item, i) => (
          <li data-slot="weniger-breadcrumb-item" key={item.label}>
            {i < items.length - 1 ? (
              <a data-slot="weniger-breadcrumb-link" href={item.href}>
                {item.label}
              </a>
            ) : (
              <span data-slot="weniger-breadcrumb-page" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
