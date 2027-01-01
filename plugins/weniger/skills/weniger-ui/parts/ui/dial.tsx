"use client";

import "./weniger.css";
import * as React from "react";
import { ChoiceGroup, type ChoiceProps } from "./keys";

const EDGE = 120; // The scale runs from -120 to 120 degrees.

/**
 * One from three to seven options that have an order, such as calm to firm. It takes the same props as Keys.
 * Turn the knob, press it for the next stop, press a mark, or use the arrow keys: underneath it is a radio group.
 */
export function Dial(props: ChoiceProps): React.ReactElement {
  const drawn = React.useRef<HTMLSpanElement>(null);
  const from = React.useRef<{ x: number; y: number; turned: boolean; finger: number; hand: number } | null>(null);
  const { options, disabled } = props;

  const stops = () => [...(drawn.current?.parentElement?.querySelectorAll<HTMLElement>('[role="radio"]') ?? [])];
  const chosen = () => stops().findIndex((stop) => stop.getAttribute("aria-checked") === "true");
  const choose = (n: number) => n !== chosen() && stops()[n]?.click();
  /** Where the finger is around the knob, in degrees; 0 is at the top. */
  const angle = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientX - box.x - box.width / 2, box.y + box.height / 2 - e.clientY) * 180) / Math.PI;
  };
  const letGo = () => {
    from.current = null;
    delete drawn.current?.dataset.turned;
    drawn.current?.style.removeProperty("--weniger-hand");
  };

  return (
    <ChoiceGroup {...props} recipe="dial">
      <span data-own="dial" ref={drawn} data-disabled={disabled ? "" : undefined} aria-hidden="true">
        <span
          className="knob"
          onPointerDown={(e) => {
            if (disabled || e.button) return;
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            from.current = { x: e.clientX, y: e.clientY, turned: false, finger: angle(e), hand: -EDGE + (chosen() * 2 * EDGE) / (options.length - 1) };
          }}
          onPointerMove={(e) => {
            const start = from.current;
            if (!start || (!start.turned && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 4)) return;
            start.turned = true;
            // How far the finger went round is what counts, not where it is: grabbing the knob moves nothing, and at the
            // end of the scale it stops.
            const finger = angle(e);
            const went = ((finger - start.finger + 540) % 360) - 180;
            const hand = Math.max(-EDGE, Math.min(EDGE, start.hand + went));
            Object.assign(start, { finger, hand });
            if (drawn.current) {
              drawn.current.dataset.turned = "";
              drawn.current.style.setProperty("--weniger-hand", `${hand}deg`);
            }
            choose(Math.round(((hand + EDGE) / (2 * EDGE)) * (options.length - 1)));
          }}
          onPointerUp={() => {
            if (!from.current) return;
            const next = from.current.turned ? chosen() : (chosen() + 1) % options.length;
            choose(next);
            letGo();
            // The arrow keys go on from here, as after a press on a mark.
            stops()[next]?.focus({ preventScroll: true });
          }}
          onPointerCancel={letGo}
        />
        <span className="cap" />
        <span className="pointer" />
        <span className="end" data-name={options[0]?.label} />
        <span className="end" data-name={options.at(-1)?.label} />
      </span>
    </ChoiceGroup>
  );
}
