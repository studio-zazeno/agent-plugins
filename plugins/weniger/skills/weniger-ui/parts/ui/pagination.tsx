"use client";

import "./weniger.css";
import type * as React from "react";

export interface PaginationProps {
  /** Its name for a screen reader: "Pages with invoices". */
  label: string;
  /** The page you are on, from 1. */
  page: number;
  pages: number;
  onPageChange?: (page: number) => void;
  /** The address of a page. With it every number is a link; without it, a button. */
  href?: (page: number) => string;
  previous?: string;
  next?: string;
  /** What a screen reader hears for a number, and what stands there where the numbers do not fit. */
  name?: (page: number) => string;
  place?: (page: number, pages: number) => string;
  className?: string;
}

/** The numbers that show: the first, the last, and those around the page. Always as many, so nothing moves under the finger. */
const shown = (page: number, pages: number): (number | null)[] => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, null, pages];
  if (page >= pages - 3) return [1, null, pages - 4, pages - 3, pages - 2, pages - 1, pages];
  return [1, null, page - 1, page, page + 1, null, pages];
};

const Arrow = ({ back }: { back?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"} />
  </svg>
);

/** The pages of a long list. A number per page, and the one before and after. */
export function Pagination({ label, page, pages, onPageChange, href, previous = "Previous page", next = "Next page", name = (n) => `Page ${n}`, place = (n, of) => `Page ${n} of ${of}`, className }: PaginationProps): React.ReactElement {
  const key = (to: number, rest: React.ComponentProps<"button"> & React.ComponentProps<"a">) => {
    const off = to < 1 || to > pages;
    const go = (event: React.MouseEvent) => {
      if (off) return event.preventDefault();
      if (to !== page) onPageChange?.(to);
    };
    return href && !off ? <a data-slot="weniger-pagination-key" href={href(to)} onClick={go} {...rest} /> : <button type="button" data-slot="weniger-pagination-key" aria-disabled={off || undefined} onClick={go} {...rest} />;
  };
  return (
    <nav data-slot="weniger-pagination" aria-label={label} className={className}>
      {key(page - 1, { "aria-label": previous, children: <Arrow back /> })}
      <ul data-slot="weniger-pagination-list">
        {shown(page, pages).map((n, i) =>
          n ? (
            <li key={n} data-slot="weniger-pagination-item">
              {key(n, { "aria-label": name(n), "aria-current": n === page ? "page" : undefined, children: n })}
            </li>
          ) : (
            <li key={`gap ${i}`} data-slot="weniger-pagination-gap" aria-hidden="true">
              …
            </li>
          ),
        )}
      </ul>
      <span data-slot="weniger-pagination-place" aria-hidden="true">
        {place(page, pages)}
      </span>
      {key(page + 1, { "aria-label": next, children: <Arrow /> })}
    </nav>
  );
}
