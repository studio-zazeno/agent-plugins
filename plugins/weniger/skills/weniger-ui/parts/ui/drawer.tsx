"use client";

import "./weniger.css";
import * as React from "react";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Names the thing: "Invoice 0142". */
  title: string;
  children: React.ReactNode;
  close?: string;
  /** At most one action, beside "Close". */
  action?: { label: string; onAction: () => void };
  className?: string;
}

/** A longer task that belongs to one thing on the page. What was typed in it stays when it closes. */
export function Drawer({ open, onOpenChange, title, children, close = "Close", action, className }: DrawerProps): React.ReactElement {
  const id = React.useId();
  const panel = React.useRef<HTMLDialogElement>(null);
  const began = React.useRef(false);
  React.useEffect(() => {
    const el = panel.current!;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  const beside = (event: React.MouseEvent) => {
    const box = panel.current!.getBoundingClientRect();
    return event.target === panel.current && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  };
  return (
    <dialog
      ref={panel}
      className={["weniger-drawer", className].filter(Boolean).join(" ")}
      aria-labelledby={id}
      onClose={(event) => event.target === panel.current && onOpenChange(false)}
      // A press on the page beside it closes it. A drag that only ends there, such as selecting text, does not.
      onPointerDown={(event) => void (began.current = beside(event))}
      onClick={(event) => began.current && beside(event) && onOpenChange(false)}
    >
      <div className="weniger-drawer-head">
        {/* The title first, so a phone does not open its keyboard at once. */}
        <h2 id={id} tabIndex={-1} ref={(el) => void el?.setAttribute("autofocus", "")}>
          {title}
        </h2>
      </div>
      <div className="weniger-drawer-body">{children}</div>
      <div className="weniger-drawer-foot">
        <button type="button" className="weniger-key" onClick={() => onOpenChange(false)}>
          {close}
        </button>
        {action ? (
          <button type="button" className="weniger-dark-key" onClick={action.onAction}>
            {action.label}
          </button>
        ) : null}
      </div>
    </dialog>
  );
}
