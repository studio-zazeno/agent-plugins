"use client";

import "./weniger.css";
import * as React from "react";
import { Icon } from "./parts";

export interface UploadWords {
  drop: string;
  going: string;
  part: (done: string, size: string) => string;
  uploaded: (size: string) => string;
  tooLarge: (most: string) => string;
  wrongKind: string;
  failed: string;
  again: string;
  remove: (name: string) => string;
}

const WORDS: UploadWords = {
  drop: "Let go to add",
  going: "Uploading",
  part: (done, size) => `${done} of ${size}`,
  uploaded: (size) => `${size}, uploaded`,
  tooLarge: (most) => `Larger than ${most}. Choose a smaller file`,
  wrongKind: "Not a kind of file you can use here. Choose another",
  failed: "Not uploaded. Check your connection",
  again: "Try again",
  remove: (name) => `Remove ${name}`,
};

export interface UploadProps {
  /** Names the thing: "Choose receipts". */
  label: string;
  /** Which kinds, how large, how many: "Or drop them here. PDF or JPG, up to 10 MB each." */
  rules: string;
  /** As in `<input accept>`: ".pdf,image/jpeg". */
  accept?: string;
  /** In bytes. */
  maxSize?: number;
  multiple?: boolean;
  /** Uploads one file. Call `progress` with the bytes that are done, if you know them. Fails when the promise does. */
  send: (file: File, progress: (done: number) => void, signal: AbortSignal) => Promise<unknown>;
  /** The files that are uploaded now. */
  onFilesChange?: (files: File[]) => void;
  words?: Partial<UploadWords>;
  className?: string;
}

interface Item {
  id: number;
  file: File;
  state: "going" | "done" | "refused" | "failed";
  why?: string;
  done?: number;
  stop?: AbortController;
}

const size = (bytes: number) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${Number((bytes / 1e6).toFixed(1))} MB`);
const fits = (file: File, accept?: string) =>
  !accept ||
  accept.split(",").some((kind) => {
    const want = kind.trim().toLowerCase();
    return want.startsWith(".") ? file.name.toLowerCase().endsWith(want) : want.endsWith("/*") ? file.type.startsWith(want.slice(0, -1)) : file.type === want;
  });

/** Files from the visitor's own device. A key in a well, with the files as a list under it. */
export function Upload({ label, rules, accept, maxSize, multiple, send, onFilesChange, words, className }: UploadProps): React.ReactElement {
  const id = React.useId();
  const say = { ...WORDS, ...words };
  const input = React.useRef<HTMLInputElement>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const count = React.useRef(0);
  const [items, setItems] = React.useState<Item[]>([]);
  const [over, setOver] = React.useState(false);
  const [said, setSaid] = React.useState("");
  const change = (which: number, to: Partial<Item>) => setItems((all) => all.map((item) => (item.id === which ? { ...item, ...to } : item)));

  const ready = items.filter((item) => item.state === "done").map((item) => item.file);
  const tell = React.useRef(onFilesChange);
  React.useEffect(() => void (tell.current = onFilesChange));
  const which = items.filter((item) => item.state === "done").map((item) => item.id).join();
  const first = React.useRef(true);
  React.useEffect(() => {
    if (!first.current) tell.current?.(ready);
    first.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per change of what is done
  }, [which]);
  // What still runs stops when the part leaves the page.
  const running = React.useRef(new Set<AbortController>());
  React.useEffect(() => {
    const all = running.current;
    return () => all.forEach((stop) => stop.abort());
  }, []);

  const start = async (item: Item) => {
    const stop = new AbortController();
    running.current.add(stop);
    change(item.id, { state: "going", done: undefined, why: undefined, stop });
    try {
      await send(item.file, (done) => change(item.id, { done }), stop.signal);
      if (stop.signal.aborted) return;
      change(item.id, { state: "done" });
      setSaid(`${item.file.name}: ${say.uploaded(size(item.file.size))}`);
    } catch {
      if (stop.signal.aborted) return;
      change(item.id, { state: "failed", why: say.failed });
      setSaid(`${item.file.name}: ${say.failed}`);
    } finally {
      running.current.delete(stop);
    }
  };
  const add = (files: FileList | null) => {
    const fresh = [...(files ?? [])].slice(0, multiple ? undefined : 1).map((file): Item => {
      const why = !fits(file, accept) ? say.wrongKind : maxSize && file.size > maxSize ? say.tooLarge(size(maxSize)) : undefined;
      return { id: ++count.current, file, state: why ? "refused" : "going", why };
    });
    if (!fresh.length) return;
    if (!multiple) items.forEach((item) => item.stop?.abort());
    setItems((all) => (multiple ? [...all, ...fresh] : fresh));
    for (const item of fresh) {
      if (item.why) setSaid(`${item.file.name}: ${item.why}`);
      else void start(item);
    }
  };
  const remove = (item: Item) => {
    item.stop?.abort();
    const at = items.indexOf(item);
    const next = items[at + 1] ?? items[at - 1];
    setItems((all) => all.filter((other) => other.id !== item.id));
    // The focus goes to the next file, or back to the key.
    requestAnimationFrame(() => (next ? list.current?.querySelector<HTMLElement>(`[data-file="${next.id}"] > :last-child`) : input.current)?.focus({ preventScroll: true }));
  };
  const files = (event: React.DragEvent) => event.dataTransfer.types.includes("Files");
  return (
    <div className={className}>
      <div
        className="weniger-upload"
        data-over={over ? "" : undefined}
        onDragOver={(event) => {
          if (!files(event)) return;
          event.preventDefault();
          setOver(true);
        }}
        onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node | null) && setOver(false)}
        onDrop={(event) => {
          if (!files(event)) return;
          event.preventDefault();
          setOver(false);
          add(event.dataTransfer.files);
        }}
      >
        <label className="weniger-key">
          <input
            ref={input}
            type="file"
            className="weniger-hidden"
            multiple={multiple}
            accept={accept}
            aria-describedby={`${id}-note`}
            onChange={(event) => {
              add(event.target.files);
              // So the same file can be chosen again.
              event.target.value = "";
            }}
          />
          {label}
        </label>
        <p className="weniger-field-note" id={`${id}-note`}>
          <span>{over ? say.drop : rules}</span>
        </p>
      </div>
      <ul className="weniger-files" ref={list} hidden={!items.length}>
        {items.map((item) => {
          const { name } = item.file;
          const total = size(item.file.size);
          const wrong = item.state === "refused" || item.state === "failed";
          return (
            <li key={item.id} data-file={item.id}>
              <span className="weniger-file">
                {/* A long one is cut in the middle, so the ending stays. */}
                <span className="weniger-file-name">
                  <span>{name.length > 20 ? name.slice(0, -8) : name}</span>
                  {name.length > 20 ? <span>{name.slice(-8)}</span> : null}
                </span>
                <span className={item.state === "going" ? "weniger-file-note" : "weniger-file-note weniger-status"} data-status={wrong ? "attention" : item.state === "done" ? "ok" : undefined}>
                  {wrong ? item.why : item.state === "done" ? say.uploaded(total) : item.done === undefined ? say.going : say.part(size(item.done), total)}
                </span>
                {item.state === "going" ? <progress className="weniger-progress" aria-label={name} max={item.file.size} value={item.done} /> : null}
              </span>
              {item.state === "failed" ? (
                <button type="button" className="weniger-key" aria-label={`${say.again}: ${name}`} onClick={() => start(item)}>
                  {say.again}
                </button>
              ) : null}
              <button type="button" className="weniger-round" aria-label={say.remove(name)} onClick={() => remove(item)}>
                <Icon name="close" />
              </button>
            </li>
          );
        })}
      </ul>
      <span className="weniger-hidden" role="status">
        {said}
      </span>
    </div>
  );
}
