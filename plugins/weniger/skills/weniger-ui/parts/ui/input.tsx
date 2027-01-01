"use client";

import "./weniger.css";
import { Input as InputPrimitive } from "@base-ui/react/input";
import type * as React from "react";

export type InputProps = Omit<InputPrimitive.Props & React.RefAttributes<HTMLInputElement>, "className"> & {
  className?: string;
};

/** One line of text. Always with a visible label; an error goes in `aria-invalid` and `aria-describedby`. */
export function Input({ className, ...props }: InputProps): React.ReactElement {
  return <InputPrimitive data-slot="weniger-input" className={className} {...props} />;
}
