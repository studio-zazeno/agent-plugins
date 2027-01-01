"use client";

import "./weniger.css";
import type * as React from "react";

export interface SkipLinkProps extends Omit<React.ComponentProps<"a">, "className" | "href"> {
  className?: string;
  /** The page's own content: `#` and the id of its wrapper, usually `<main id="main">`. */
  href?: `#${string}`;
  /** Where it goes, in the language of the page ("Skip to content", "Naar de inhoud"). There is no default, so a
   *  page never gets a skip link in another language. */
  children: React.ReactNode;
}

/**
 * The first stop for a keyboard: jumps past the header and menu to the content. Following it moves focus to the
 * target (with tabindex -1 when it has none) and scrolls there, without adding the hash to the URL.
 */
export function SkipLink({ className, href = "#main", children, onClick, ...props }: SkipLinkProps): React.ReactElement {
  return (
    <a
      data-slot="weniger-skip-link"
      href={href}
      className={className}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      }}
      {...props}
    >
      {children}
    </a>
  );
}
