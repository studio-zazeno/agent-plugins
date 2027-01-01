"use client";

import "./weniger.css";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import * as React from "react";

type WithClassName<P> = Omit<P, "className"> & { className?: string };

/** Views of one thing, one shown at a time. The list is one tab stop; the arrow keys, Home and End move and switch. */
export function Tabs({ className, ...props }: WithClassName<TabsPrimitive.Root.Props>): React.ReactElement {
  return <TabsPrimitive.Root data-slot="weniger-tabs" className={className} {...props} />;
}

/** The row of tabs, with the marker of the chosen one. Give it a name: `aria-label` or `aria-labelledby`. */
export function TabsList({
  className,
  children,
  activateOnFocus = true,
  ...props
}: WithClassName<TabsPrimitive.List.Props>): React.ReactElement {
  // Moving with the arrow keys switches the panel straight away: every panel is already in the page.
  return (
    <TabsPrimitive.List
      data-slot="weniger-tabs-list"
      activateOnFocus={activateOnFocus}
      className={className}
      {...props}
    >
      {children}
      <TabsPrimitive.Indicator data-slot="weniger-tabs-indicator" />
    </TabsPrimitive.List>
  );
}

/** One tab. It switches when the press ends on it, so sliding off before letting go changes nothing. */
export function TabsTab({ className, onMouseDown, onClick, ...props }: WithClassName<TabsPrimitive.Tab.Props>): React.ReactElement {
  return (
    <TabsPrimitive.Tab
      data-slot="weniger-tabs-tab"
      className={className}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        // The browser gives focus on the way down, and focus switches the panel (`activateOnFocus`). So it waits.
        event.preventDefault();
      }}
      onClick={(event) => {
        onClick?.(event);
        // The arrow keys go on from the pressed tab. No ring: that is for the keyboard.
        event.currentTarget.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
      }}
      {...props}
    />
  );
}

/** One panel. It stays in the page while hidden, so what was typed or scrolled in it is kept. */
export function TabsPanel({
  className,
  keepMounted = true,
  ...props
}: WithClassName<TabsPrimitive.Panel.Props>): React.ReactElement {
  return (
    <TabsPrimitive.Panel
      data-slot="weniger-tabs-panel"
      keepMounted={keepMounted}
      className={className}
      {...props}
    />
  );
}

/**
 * Around a `TabsList` that may be wider than the screen: the row scrolls sideways inside this box, never the page.
 * It marks the ends where more tabs wait (`data-overflow-start`, `data-overflow-end`), and
 * brings the chosen tab into view when the page opens.
 */
export function TabsScroll({ className, children }: { className?: string; children: React.ReactNode }): React.ReactElement {
  const ref = React.useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = React.useState({ start: false, end: false });
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chosen = el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
    if (chosen && el.scrollWidth > el.clientWidth) {
      const box = el.getBoundingClientRect();
      const tab = chosen.getBoundingClientRect();
      if (tab.left < box.left || tab.right > box.right) el.scrollLeft += tab.left - box.left - (box.width - tab.width) / 2;
    }
    const check = () => {
      const rest = el.scrollWidth - el.clientWidth;
      // scrollLeft is negative on a right-to-left page.
      const at = Math.abs(el.scrollLeft);
      setOverflow({ start: at > 1, end: rest - at > 1 });
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", check);
      observer.disconnect();
    };
  }, []);
  return (
    <div
      ref={ref}
      data-slot="weniger-tabs-scroll"
      data-overflow-start={overflow.start ? "" : undefined}
      data-overflow-end={overflow.end ? "" : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
