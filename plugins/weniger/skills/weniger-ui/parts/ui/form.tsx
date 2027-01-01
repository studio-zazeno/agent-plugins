"use client";

import "./weniger.css";
import type * as React from "react";

/** One column of fields with the primary action at the end. After sending, the focus goes to the first field with an error. */
export function Form({ className, onSubmit, ...props }: React.ComponentProps<"form">): React.ReactElement {
  return (
    <form
      noValidate
      {...props}
      className={["weniger-form", className].filter(Boolean).join(" ")}
      onSubmit={(event) => {
        const form = event.currentTarget;
        onSubmit?.(event);
        // Once the errors are on the page.
        setTimeout(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      }}
    />
  );
}

/** Keys side by side. They wrap when they do not fit. */
export function Actions({ className, ...props }: React.ComponentProps<"div">): React.ReactElement {
  return <div {...props} className={["weniger-actions", className].filter(Boolean).join(" ")} />;
}
