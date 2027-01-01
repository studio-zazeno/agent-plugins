"use client";

import "./weniger.css";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";
import { Button } from "./button";

type WithClassName<P> = Omit<P, "className"> & { className?: string };

/**
 * A window over the page for one short task. Closes on Escape, the close button, the backdrop and the phone's back
 * gesture. Modal: focus stays inside, the page behind it does not scroll and is hidden from screen readers.
 */
export function Dialog(props: DialogPrimitive.Root.Props): React.ReactElement {
  return <DialogPrimitive.Root {...props} />;
}

export function DialogTrigger(props: DialogPrimitive.Trigger.Props): React.ReactElement {
  return <DialogPrimitive.Trigger data-slot="weniger-dialog-trigger" {...props} />;
}

export function DialogClose(props: DialogPrimitive.Close.Props): React.ReactElement {
  return <DialogPrimitive.Close data-slot="weniger-dialog-close" {...props} />;
}

export type DialogPopupProps = WithClassName<DialogPrimitive.Popup.Props> & React.RefAttributes<HTMLDivElement>;

/**
 * The dialog itself, with the backdrop behind it, in a portal at the end of the page. On open, focus goes to the
 * dialog itself, so its title is read first and no keyboard pops up (pass `initialFocus` for a field when typing is
 * the whole task); on close, back to the trigger (`finalFocus` when the trigger is gone).
 */
export function DialogPopup({ className, initialFocus, ref, ...props }: DialogPopupProps): React.ReactElement {
  const popup = React.useRef<HTMLDivElement | null>(null);
  const setRef = (node: HTMLDivElement | null) => {
    popup.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop data-slot="weniger-dialog-backdrop" />
      <DialogPrimitive.Viewport data-slot="weniger-dialog-viewport">
        <DialogPrimitive.Popup
          ref={setRef}
          data-slot="weniger-dialog-popup"
          initialFocus={initialFocus ?? popup}
          className={className}
          {...props}
        />
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  );
}

/**
 * Put the way out in words in the footer. Without a footer: `showCloseButton`, with `closeLabel` for a screen reader.
 */
export type DialogHeaderProps = React.ComponentProps<"div"> &
  ({ showCloseButton: true; closeLabel: string } | { showCloseButton?: false; closeLabel?: never });

/** The title row, with a close button at the end when `showCloseButton` is set. */
export function DialogHeader({
  className,
  children,
  showCloseButton = false,
  closeLabel,
  ...props
}: DialogHeaderProps): React.ReactElement {
  return (
    <div data-slot="weniger-dialog-header" className={className} {...props}>
      <div data-slot="weniger-dialog-header-text">
        {children}
      </div>
      {showCloseButton && (
        <DialogPrimitive.Close
          data-slot="weniger-dialog-close-button"
          aria-label={closeLabel}
          render={<Button variant="secondary" size="icon" />}
        >
          <X aria-hidden="true" />
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

/** The name of the dialog. Every dialog has one; when it is not shown, it is still there for a screen reader. */
export function DialogTitle({ className, ...props }: WithClassName<DialogPrimitive.Title.Props>): React.ReactElement {
  return <DialogPrimitive.Title data-slot="weniger-dialog-title" className={className} {...props} />;
}

export function DialogDescription({ className, ...props }: WithClassName<DialogPrimitive.Description.Props>): React.ReactElement {
  return (
    <DialogPrimitive.Description data-slot="weniger-dialog-description" className={className} {...props} />
  );
}

/** The content. It scrolls on its own when it is taller than the screen; header and footer stay in view. */
export function DialogPanel({ className, ...props }: React.ComponentProps<"div">): React.ReactElement {
  return <div data-slot="weniger-dialog-panel" className={className} {...props} />;
}

/** The actions. The main action is last in the order of the page. */
export function DialogFooter({ className, ...props }: React.ComponentProps<"div">): React.ReactElement {
  return <div data-slot="weniger-dialog-footer" className={className} {...props} />;
}
