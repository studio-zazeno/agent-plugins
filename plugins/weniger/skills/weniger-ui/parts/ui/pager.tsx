"use client";

import "./weniger.css";
import * as React from "react";
import { Icon, rise, Said } from "./parts";

export interface PagerProps {
  /** What they are: "Tip". */
  label: string;
  /** Two to six short texts. */
  texts: string[];
  /** The place: "Tip 1 of 3". */
  place?: (label: string, at: number, all: number) => string;
  className?: string;
}

/** One of a few short texts at a time. The whole tile is the key to the next one. */
export function Pager({ label, texts, place = (label, at, all) => `${label} ${at} of ${all}`, className }: PagerProps): React.ReactElement {
  const [at, setAt] = React.useState(0);
  const box = React.useRef<HTMLSpanElement>(null);
  const was = React.useRef(at);
  React.useLayoutEffect(() => {
    if (was.current !== at) rise(box.current!.children[at]);
    was.current = at;
  }, [at]);
  return (
    <>
      <button type="button" className={["weniger-pager", className].filter(Boolean).join(" ")} onClick={() => setAt((at + 1) % texts.length)}>
        <span className="weniger-pager-head">
          <span className="weniger-label">{place(label, at + 1, texts.length)}</span>
          <Icon name="after" />
        </span>
        <span className="weniger-pager-texts" ref={box}>
          {texts.map((text, i) => (
            <span key={i} data-now={i === at ? "" : undefined}>
              {text}
            </span>
          ))}
        </span>
      </button>
      <Said>{texts[at]}</Said>
    </>
  );
}
