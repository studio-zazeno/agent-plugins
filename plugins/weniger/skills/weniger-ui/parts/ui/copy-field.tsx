"use client";

import "./weniger.css";
import * as React from "react";
import { Frame, Icon, rise, type FrameProps } from "./parts";

export interface CopyFieldProps extends Omit<FrameProps, "error"> {
  value: string;
  copy?: string;
  copied?: string;
  /** Under the field once it is on the clipboard. */
  done?: string;
  /** Under the field when the browser refuses. The text is selected then. */
  refused?: string;
}

/** Text to copy, in a field, with the key beside it. "Copied" shows only when it really is on the clipboard. */
export function CopyField({ value, note = "", copy = "Copy", copied = "Copied", done = "On your clipboard", refused = "Your browser did not allow it. The text is selected: copy it yourself", ...frame }: CopyFieldProps): React.ReactElement {
  const id = React.useId();
  const input = React.useRef<HTMLInputElement>(null);
  const key = React.useRef<HTMLButtonElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [now, setNow] = React.useState<"" | "done" | "refused">("");
  const was = React.useRef(false);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (was.current !== (now === "done")) rise(key.current!.children[now === "done" ? 1 : 0]);
    was.current = now === "done";
  }, [now]);
  const press = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setNow("done");
      timer.current = setTimeout(setNow, 3000, "");
    } catch {
      setNow("refused");
      input.current?.focus();
      input.current?.select();
    }
  };
  return (
    <Frame {...frame} id={id} live note={now === "done" ? done : now === "refused" ? refused : note}>
      <div className="weniger-copy-row">
        <input ref={input} className="weniger-input" id={id} readOnly value={value} aria-describedby={`${id}-note`} />
        <button ref={key} type="button" className="weniger-key weniger-copy" onClick={press}>
          <span aria-hidden={now === "done"}>{copy}</span>
          <span aria-hidden={now !== "done"}>
            <Icon name="check" />
            {copied}
          </span>
        </button>
      </div>
    </Frame>
  );
}
