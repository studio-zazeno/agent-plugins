"use client";

import "./weniger.css";
import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import * as React from "react";

type WithClassName<P> = Omit<P, "className"> & { className?: string };

/**
 * A small panel next to the button that opens it, for a few controls the visitor uses and closes again. Not modal:
 * the page stays usable. Closes on Escape, a press outside, a `PopoverClose`, and when focus leaves it.
 */
export function Popover(props: Omit<PopoverPrimitive.Root.Props, "modal">): React.ReactElement {
  return <PopoverPrimitive.Root {...props} />;
}

/** The button that opens it. Opens on a press or the keyboard, never on hover. */
export function PopoverTrigger(props: Omit<PopoverPrimitive.Trigger.Props, "openOnHover">): React.ReactElement {
  return <PopoverPrimitive.Trigger data-slot="weniger-popover-trigger" {...props} />;
}

/** Any button inside that closes it ("Done", "Show 12 results"). Focus goes back to the trigger. */
export function PopoverClose(props: PopoverPrimitive.Close.Props): React.ReactElement {
  return <PopoverPrimitive.Close data-slot="weniger-popover-close" {...props} />;
}

export type PopoverPopupProps = WithClassName<PopoverPrimitive.Popup.Props> &
  React.RefAttributes<HTMLDivElement> & {
    /** Which side of the trigger it opens on. Default below. It flips when there is no room. */
    side?: PopoverPrimitive.Positioner.Props["side"];
    /** How it lines up with the trigger. Default at its start. */
    align?: PopoverPrimitive.Positioner.Props["align"];
    /** The gap to the trigger, in pixels. */
    sideOffset?: PopoverPrimitive.Positioner.Props["sideOffset"];
    /**
     * What it does when there is no room. Default: flip to the other side when it fits there, and shift along the
     * trigger. A panel taller than the room on either side passes `{ side: "none" }`: it opens below anyway, and the
     * page, which is not locked, scrolls to it.
     */
    collisionAvoidance?: PopoverPrimitive.Positioner.Props["collisionAvoidance"];
  };

/**
 * The panel, in a portal, placed against its trigger. On open, focus stays on the trigger, which keeps its ring and
 * says it is expanded; Tab then goes to the panel's first control (pass `initialFocus` for a field when typing is the
 * whole task). On close, back to the trigger. Name it with a `PopoverTitle`, or with `aria-label` when it shows
 * no title.
 */
export function PopoverPopup({
  className,
  side = "bottom",
  align = "start",
  sideOffset,
  collisionAvoidance,
  initialFocus,
  ...props
}: PopoverPopupProps): React.ReactElement {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Positioner
        data-slot="weniger-popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
       
      >
        <PopoverPrimitive.Popup
          data-slot="weniger-popover-popup"
          initialFocus={initialFocus ?? false}
          className={className}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

/** The name of the panel, shown at its top. Without one, give `PopoverPopup` an `aria-label`. */
export function PopoverTitle({ className, ...props }: WithClassName<PopoverPrimitive.Title.Props>): React.ReactElement {
  return <PopoverPrimitive.Title data-slot="weniger-popover-title" className={className} {...props} />;
}

export function PopoverDescription({ className, ...props }: WithClassName<PopoverPrimitive.Description.Props>): React.ReactElement {
  return (
    <PopoverPrimitive.Description data-slot="weniger-popover-description" className={className} {...props} />
  );
}
