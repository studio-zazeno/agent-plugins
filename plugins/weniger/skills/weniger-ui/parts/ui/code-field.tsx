"use client";

import "./weniger.css";
import * as React from "react";
import { calm, Frame } from "./parts";

export interface CodeFieldProps {
  label: string;
  /** How many digits. */
  length?: number;
  /** Where the code is: "Four digits, on the back of the device". */
  help: string;
  /** What to do when it is not the code: "Not this code. Look on the back and try again". */
  wrong: string;
  /** One word when it is: "Paired". */
  right: string;
  /** Gets the code once the last digit is in, and says whether it is right. */
  check: (code: string) => boolean | Promise<boolean>;
  name?: string;
  className?: string;
}

/** A short code. One real input lies over the wells, so pasting and the phone's own suggestion work. */
export function CodeField({ label, length = 6, help, wrong, right, check, name, className }: CodeFieldProps): React.ReactElement {
  const id = React.useId();
  const box = React.useRef<HTMLDivElement>(null);
  const alive = React.useRef(true);
  const [code, setCode] = React.useState("");
  const [now, setNow] = React.useState<"" | "busy" | "wrong" | "right">("");
  React.useEffect(() => {
    alive.current = true;
    return () => void (alive.current = false);
  }, []);
  const type = async (text: string) => {
    if (now === "busy" || now === "right" || (now === "wrong" && code.length === length)) return;
    const next = text.replace(/\D/g, "").slice(0, length);
    setCode(next);
    if (next.length < length) return void (next && setNow(""));
    setNow("busy");
    const good = await Promise.resolve(check(next)).catch(() => false);
    if (!alive.current) return;
    if (good) return setNow("right");
    setNow("wrong");
    if (!calm()) await box.current?.animate([0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: "ease-out" }).finished.catch(() => {});
    // Time to see what was typed.
    await new Promise((done) => setTimeout(done, 200));
    if (alive.current) setCode("");
  };
  return (
    <Frame id={id} label={label} className={className} live status={now === "right" ? "ok" : undefined} note={now === "right" ? right : now === "wrong" ? wrong : help}>
      <div className="weniger-code" ref={box}>
        <input id={id} name={name} inputMode="numeric" autoComplete="one-time-code" value={code} readOnly={now === "busy" || now === "right" || (now === "wrong" && code.length === length)} aria-invalid={now === "wrong" ? true : undefined} aria-describedby={`${id}-note`} onChange={(event) => type(event.target.value)} />
        {Array.from({ length }, (_, i) => (
          <span key={i} aria-hidden="true" data-next={now !== "right" && i === Math.min(code.length, length - 1) ? "" : undefined}>
            {code[i]}
          </span>
        ))}
      </div>
    </Frame>
  );
}
