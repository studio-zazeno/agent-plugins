"use client";

import "./weniger.css";
import * as React from "react";
import { Icon } from "./parts";

export interface NavItem {
  href: string;
  label: string;
  /** `page` on the page itself, `true` on a page below it. */
  current?: "page" | true;
}

export interface NavProps {
  /** Its name for a screen reader: "Main". */
  label: string;
  items: NavItem[];
  /** The key that opens the list where the items do not fit on two lines. */
  menu?: string;
  /** For a router: `(props) => <Link {...props} />`. */
  link?: (props: { href: string; children: string; "aria-current"?: "page" | true }) => React.ReactElement;
  className?: string;
}

/** Between the pages of a site. The current page has a line under it. */
export function Nav({ label, items, menu = "Menu", link = (props) => <a {...props} />, className }: NavProps): React.ReactElement {
  const id = React.useId();
  const nav = React.useRef<HTMLElement>(null);
  const key = React.useRef<HTMLButtonElement>(null);
  const [narrow, setNarrow] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const el = nav.current!;
    const list = el.querySelector("ul")!;
    let width = -1;
    const look = () => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      // Measured as a row, whatever it is now: two lines of 44 px fit, a third is a menu.
      const [was, hidden] = [el.dataset.narrow, list.hidden];
      delete el.dataset.narrow;
      list.hidden = false;
      const over = list.offsetHeight > 88;
      if (was !== undefined) el.dataset.narrow = was;
      list.hidden = hidden;
      setNarrow(over);
      if (!over) setOpen(false);
    };
    const watch = new ResizeObserver(look);
    watch.observe(el);
    return () => watch.disconnect();
  }, [items.length]);
  return (
    <nav
      ref={nav}
      className={["weniger-menu", className].filter(Boolean).join(" ")}
      aria-label={label}
      data-narrow={narrow ? "" : undefined}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        key.current?.focus();
      }}
    >
      {narrow ? (
        <button ref={key} type="button" className="weniger-key" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {menu}
          <Icon name={open ? "close" : "down"} />
        </button>
      ) : null}
      <ul id={id} hidden={narrow && !open}>
        {items.map((item) => (
          <li key={item.href}>{link({ href: item.href, children: item.label, "aria-current": item.current })}</li>
        ))}
      </ul>
    </nav>
  );
}
