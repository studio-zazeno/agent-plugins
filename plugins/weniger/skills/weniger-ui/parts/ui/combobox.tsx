"use client";

import "./weniger.css";
import * as React from "react";
import { Frame, Icon, useOwn, type FrameProps } from "./parts";

export interface ComboboxOption {
  value: string;
  label: string;
  /** At most one note, on the right, that tells two like names apart. It can be searched too. */
  note?: string;
}

export interface ComboboxProps extends FrameProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** What the list says when nothing is found. */
  none?: (typed: string) => string;
  /** Read aloud while the list gets shorter. */
  found?: (count: number) => string;
  /** The name of the key that opens the whole list. */
  showAll?: string;
  name?: string;
  disabled?: boolean;
}

// Accents and capitals make no difference.
const { compare } = new Intl.Collator(undefined, { sensitivity: "base" });
const starts = (text: string, typed: string) => compare(text.slice(0, typed.length), typed) === 0;
const rank = ({ label, note = "" }: ComboboxOption, typed: string) => {
  if (starts(label, typed)) return 0;
  const inside = Array.from(label, (_, i) => i).filter((i) => starts(label.slice(i), typed));
  return inside.some((i) => label.charAt(i - 1) === " ") ? 1 : starts(note, typed) ? 2 : inside.length ? 3 : 9;
};

/** One from a list too long to look through. The field never holds a word that is not in the list. */
export function Combobox({ label, note, error, className, options, value, defaultValue, onValueChange, none = (typed) => `Nothing found with “${typed}”`, found = (count) => `${count} found`, showAll = "Show all", name, disabled }: ComboboxProps): React.ReactElement {
  const id = React.useId();
  const input = React.useRef<HTMLInputElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const [chosen, setChosen] = useOwn(value, defaultValue ?? "", onValueChange);
  const [open, setOpen] = React.useState(false);
  /** What was typed since the list opened, or null when nothing was. */
  const [typed, setTyped] = React.useState<string | null>(null);
  const [at, setAt] = React.useState(-1);
  const shown = options.find((option) => option.value === chosen)?.label ?? "";
  const search = (typed ?? "").trim().normalize();
  const rows = search ? [0, 1, 2, 3].flatMap((place) => options.filter((option) => rank(option, search) === place)) : options;

  // The browser does not place a popover, so this does: against the field, above it when there is no room below.
  React.useLayoutEffect(() => {
    const el = list.current!;
    if (!open) return;
    if (!el.matches(":popover-open")) el.showPopover();
    const place = () => {
      const field = input.current!.getBoundingClientRect();
      const high = el.offsetHeight;
      el.style.width = `${field.width}px`;
      el.style.left = `${field.left}px`;
      el.style.top = `${high <= innerHeight - field.bottom - 12 || field.top < high + 12 ? field.bottom + 4 : field.top - 4 - high}px`;
    };
    place();
    addEventListener("scroll", place, true);
    addEventListener("resize", place);
    return () => {
      removeEventListener("scroll", place, true);
      removeEventListener("resize", place);
    };
  }, [open, rows.length]);
  React.useLayoutEffect(() => {
    if (!open && list.current?.matches(":popover-open")) list.current.hidePopover();
  }, [open]);
  React.useEffect(() => {
    if (open && at >= 0) list.current?.querySelector("[data-active]")?.scrollIntoView({ block: "nearest" });
  }, [open, at]);

  const all = () => {
    input.current?.focus();
    input.current?.select();
    setTyped(null);
    setAt(options.findIndex((option) => option.value === chosen));
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setAt(-1);
  };
  const back = React.useRef(false);
  React.useEffect(() => {
    if (!back.current) return;
    back.current = false;
    input.current?.select();
  });
  const take = (option: ComboboxOption) => {
    setChosen(option.value);
    back.current = true;
    close();
  };
  return (
    <Frame id={id} label={label} note={note} error={error} className={className}>
      <div className="weniger-combo">
        <input
          ref={input}
          className="weniger-input"
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && at >= 0 ? `${id}-${at}` : undefined}
          aria-describedby={note !== undefined || error ? `${id}-note` : undefined}
          aria-invalid={error ? true : undefined}
          autoComplete="off"
          spellCheck={false}
          disabled={disabled}
          value={open && typed !== null ? typed : shown}
          // A press on selected text would undo the selection the click makes.
          onPointerDown={() => !open && input.current?.setSelectionRange(0, 0)}
          onClick={() => !open && all()}
          onChange={(event) => {
            const text = event.target.value;
            setTyped(text);
            setAt(text.trim() ? 0 : -1);
            setOpen(true);
          }}
          onBlur={close}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!open) all();
              else if (rows.length) setAt(event.key === "ArrowDown" ? (at + 1) % rows.length : at < 1 ? rows.length - 1 : at - 1);
            } else if (event.key === "Enter" && open) {
              event.preventDefault();
              if (rows[at]) take(rows[at]);
            } else if (event.key === "Escape" && open) {
              event.preventDefault();
              event.stopPropagation();
              back.current = true;
              close();
            }
          }}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={showAll}
          disabled={disabled}
          onPointerDown={(event) => {
            event.preventDefault();
            if (open) close();
            else all();
          }}
          // A screen reader presses without a pointer.
          onClick={(event) => !event.detail && !open && all()}
        >
          <Icon name="down" />
        </button>
        <div ref={list} className="weniger-combo-list" popover="manual" role="listbox" id={`${id}-list`} aria-label={label} onPointerDown={(event) => event.preventDefault()}>
          {open
            ? rows.map((option, i) => (
                <div key={option.value} role="option" id={`${id}-${i}`} aria-selected={option.value === chosen} data-active={i === at ? "" : undefined} onPointerMove={(event) => event.pointerType === "mouse" && i !== at && setAt(i)} onClick={() => take(option)}>
                  <Icon name="check" />
                  <span>{option.label}</span>
                  {option.note ? <small>{option.note}</small> : null}
                </div>
              ))
            : null}
          {open && !rows.length ? <p>{none(search)}</p> : null}
        </div>
        <span className="weniger-hidden" role="status">
          {open ? (rows.length ? found(rows.length) : none(search)) : ""}
        </span>
        {name ? <input type="hidden" name={name} value={chosen} /> : null}
      </div>
    </Frame>
  );
}
