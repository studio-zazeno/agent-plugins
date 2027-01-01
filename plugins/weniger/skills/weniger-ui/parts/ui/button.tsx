"use client";

import "./weniger.css";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type * as React from "react";

export type ButtonVariant = "primary" | "secondary" | "strong";

/** For what is not a button but looks like one, such as a link: `<a className={buttonVariants({ variant: "primary" })}>`. */
export const buttonVariants = ({ variant = "secondary", size, className }: { variant?: ButtonVariant; size?: "icon"; className?: string } = {}) =>
  [`weniger-button-${variant}`, size && `weniger-button-${size}`, className].filter(Boolean).join(" ");

export interface ButtonProps extends useRender.ComponentProps<"button"> {
  /** `primary` once per view; `strong` where the accent is taken, such as in a dialog. */
  variant?: ButtonVariant;
  /** A round key for one icon. Give it an `aria-label`. */
  size?: "icon";
}

const isBusy = (value: unknown) => value === true || value === "true";

/**
 * An action on this page. A native <button type="button"> unless told otherwise.
 * Busy: set `aria-disabled` while it waits. It keeps focus, and a press (or Enter in its form) does nothing.
 */
export function Button({ className, variant, size, render, onClick, ...props }: ButtonProps): React.ReactElement {
  const busy = isBusy(props["aria-disabled"]);
  const own = {
    "data-slot": "weniger-button",
    type: render ? undefined : ("button" as const),
    className: buttonVariants({ variant, size, className: typeof className === "string" ? className : undefined }),
    // While busy the click is cancelled, so a submit button does not send its form a second time.
    onClick: busy ? (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault() : onClick,
  };

  return useRender({
    defaultTagName: "button",
    props: mergeProps<"button">(own, props),
    render,
  });
}
