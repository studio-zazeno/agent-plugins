"use client";

import "./weniger.css";
import { Field as FieldPrimitive } from "@base-ui/react/field";
import * as React from "react";

/** The values of a form, by field name. */
export type FieldValues = Record<string, unknown>;

/** Errors by field name: one message, or a list of which the first is shown. */
export type FieldErrors = Record<string, string | string[] | undefined>;

/**
 * The form's own check, handed down by <Form>: every value in, the errors by field name out (null when all is well).
 * Each field shows only its own. Outside a <Form> there is none, and a field checks only what its `validate` says.
 */
export const FieldCheckContext = React.createContext<((values: FieldValues) => FieldErrors | null | undefined) | null>(null);

const RequiredContext = React.createContext(false);

const first = (message: string | string[] | undefined) => (Array.isArray(message) ? message[0] : message) || null;

export interface FieldProps extends Omit<FieldPrimitive.Root.Props, "className" | "name"> {
  className?: string;
  /** The name the value is sent under, and the key of its error. */
  name: string;
  /** Marks the label and sets `aria-required` on the control. Whether an empty value is an error is the check's to say. */
  required?: boolean;
}

/**
 * One question in a form: a label, a control, an optional hint and the error. The label and the hint and error are
 * tied to the control. The error shows on sending, never while typing a first answer, and goes as soon as it is right.
 */
export function Field({ className, name, required = false, validate, children, ...props }: FieldProps): React.ReactElement {
  const check = React.useContext(FieldCheckContext);
  const root = React.useRef<HTMLDivElement | null>(null);

  // `aria-required` instead of the native `required`: the form's own check decides and says it in the site's words,
  // so the browser's bubble never shows. Set here, so a control from anywhere (input, textarea, select) gets it.
  React.useEffect(() => {
    const control = root.current?.querySelector("input:not([type='hidden']), textarea, select");
    if (!control) return;
    if (required) control.setAttribute("aria-required", "true");
    else control.removeAttribute("aria-required");
  });

  return (
    <RequiredContext.Provider value={required}>
      <FieldPrimitive.Root
        ref={root}
        name={name}
        data-slot="weniger-field"
        data-required={required || undefined}
        className={className}
        validate={validate ?? (check ? (_value, values) => first(check(values)?.[name]) : undefined)}
        {...props}
      >
        {children}
      </FieldPrimitive.Root>
    </RequiredContext.Provider>
  );
}

export interface FieldLabelProps extends Omit<FieldPrimitive.Label.Props, "className"> {
  className?: string;
  /** A mark after the label of a required field. None by default: say "(optional)" at the others. Hidden from screen readers: `aria-required` says it. */
  requiredMark?: React.ReactNode;
}

/** The visible label. A placeholder is never the label. */
export function FieldLabel({ className, requiredMark = null, children, ...props }: FieldLabelProps): React.ReactElement {
  const required = React.useContext(RequiredContext);
  return (
    <FieldPrimitive.Label data-slot="weniger-field-label" className={className} {...props}>
      {children}
      {required && requiredMark ? (
        <span aria-hidden="true" data-slot="weniger-field-required">
          {" "}
          {requiredMark}
        </span>
      ) : null}
    </FieldPrimitive.Label>
  );
}

export type FieldControlProps = Omit<FieldPrimitive.Control.Props, "className"> & { className?: string };

/**
 * The control, for what is not an <Input>: a longer text, with `render={<textarea />}`. An <Input> inside a
 * <Field> is already its control.
 */
export function FieldControl({ className, ...props }: FieldControlProps): React.ReactElement {
  return <FieldPrimitive.Control data-slot="weniger-input" className={className} {...props} />;
}

export type FieldDescriptionProps = Omit<FieldPrimitive.Description.Props, "className"> & { className?: string };

/** A hint under the control: read after the label, before the error. */
export function FieldDescription({ className, ...props }: FieldDescriptionProps): React.ReactElement {
  return <FieldPrimitive.Description data-slot="weniger-field-description" className={className} {...props} />;
}

export type FieldErrorProps = Omit<FieldPrimitive.Error.Props, "className"> & { className?: string };

/** The error under the control. Said aloud when it appears. */
export function FieldError({ className, ...props }: FieldErrorProps): React.ReactElement {
  return <FieldPrimitive.Error data-slot="weniger-field-error" role="alert" className={className} {...props} />;
}
