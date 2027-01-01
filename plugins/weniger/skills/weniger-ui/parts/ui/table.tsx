"use client";

import "./weniger.css";
import * as React from "react";
import { Icon } from "./parts";
import { useLate } from "./state";

export interface TableColumn<Row> {
  id: string;
  /** In sentence case. The unit goes here when it is the same for every row. */
  head: string;
  cell: (row: Row) => React.ReactNode;
  /** Numbers stand on the right, in figures of one width. */
  number?: boolean;
  /** Goes first when there is little room. */
  minor?: boolean;
  /** Makes the head a key that sorts. From low to high. */
  sort?: (a: Row, b: Row) => number;
}

export interface TableProps<Row> {
  /** Its name. Shown above it unless `hideTitle`. */
  title: string;
  hideTitle?: boolean;
  /** The first column names the row. */
  columns: TableColumn<Row>[];
  rows: Row[];
  rowId: (row: Row) => string;
  /** Makes the name of a row a link. */
  href?: (row: Row) => string;
  defaultSort?: { id: string; down?: boolean };
  /** Rows can be chosen, for the one action above the table. */
  choose?: { name: (row: Row) => string; all?: string; count?: (count: number) => string; action: string; onAction: (rows: Row[]) => void };
  /** What is loading. The rows are bars then. */
  loading?: string;
  /** In the place of the rows: a `<State>` for empty or failed. */
  instead?: React.ReactNode;
  className?: string;
}

/** Things people compare by column. If nobody does, use a List. */
export function Table<Row>({ title, hideTitle, columns, rows, rowId, href, defaultSort, choose, loading, instead, className }: TableProps<Row>): React.ReactElement {
  const frame = React.useRef<HTMLDivElement>(null);
  const bar = React.useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = React.useState(false);
  const [by, setBy] = React.useState(defaultSort);
  const [chosen, setChosen] = React.useState<ReadonlySet<string>>(new Set());
  React.useEffect(() => {
    const el = frame.current!;
    const look = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    const watch = new ResizeObserver(look);
    watch.observe(el);
    watch.observe(el.lastElementChild!);
    return () => watch.disconnect();
  }, []);
  const order = columns.find((column) => column.id === by?.id)?.sort;
  const shown = order ? [...rows].sort((a, b) => order(a, b) * (by!.down ? -1 : 1)) : rows;
  const picked = rows.filter((row) => chosen.has(rowId(row)));
  const cls = (column: TableColumn<Row>) => [column.number && "weniger-num", column.minor && "weniger-minor"].filter(Boolean).join(" ") || undefined;
  const table = (
    <table className="weniger-table" aria-busy={loading !== undefined || undefined}>
      <caption className="weniger-hidden">{title}</caption>
      <thead>
        <tr>
          {choose ? (
            <td className="weniger-pick">
              <label className="weniger-choice weniger-choice-bare">
                <input
                  type="checkbox"
                  aria-label={choose.all ?? "Choose all"}
                  disabled={!rows.length}
                  checked={rows.length > 0 && picked.length === rows.length}
                  ref={(el) => void (el && (el.indeterminate = picked.length > 0 && picked.length < rows.length))}
                  onChange={() => setChosen(picked.length === rows.length ? new Set() : new Set(rows.map(rowId)))}
                />
              </label>
            </td>
          ) : null}
          {columns.map((column) => (
            <th key={column.id} scope="col" className={cls(column)} aria-sort={column.sort && by?.id === column.id ? (by.down ? "descending" : "ascending") : undefined}>
              {column.sort ? (
                <button type="button" className="weniger-sort" onClick={() => setBy({ id: column.id, down: by?.id === column.id && !by.down })}>
                  {column.head} <Icon name="down" />
                </button>
              ) : (
                column.head
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {loading === undefined
          ? shown.map((row) => {
              const id = rowId(row);
              return (
                <tr key={id}>
                  {choose ? (
                    <td className="weniger-pick">
                      <label className="weniger-choice weniger-choice-bare">
                        <input
                          type="checkbox"
                          aria-label={choose.name(row)}
                          checked={chosen.has(id)}
                          onChange={() => {
                            const next = new Set(chosen);
                            if (!next.delete(id)) next.add(id);
                            setChosen(next);
                          }}
                        />
                      </label>
                    </td>
                  ) : null}
                  {columns.map((column, i) =>
                    i ? (
                      <td key={column.id} className={cls(column)}>
                        {column.cell(row)}
                      </td>
                    ) : (
                      <th key={column.id} scope="row">
                        {href ? (
                          <a className="weniger-row-link" href={href(row)}>
                            {column.cell(row)}
                          </a>
                        ) : (
                          column.cell(row)
                        )}
                      </th>
                    ),
                  )}
                </tr>
              );
            })
          : [0, 1, 2].map((n) => (
              <tr key={n} aria-hidden="true">
                {choose ? <td className="weniger-pick" /> : null}
                {columns.map((column) => (
                  <td key={column.id} className={cls(column)}>
                    <Bar />
                  </td>
                ))}
              </tr>
            ))}
      </tbody>
    </table>
  );
  return (
    <div className={["weniger-table-box", className].filter(Boolean).join(" ")}>
      {choose ? (
        <div className="weniger-table-bar" ref={bar} tabIndex={-1}>
          <span role="status">{(choose.count ?? ((count: number) => `${count} chosen`))(picked.length)}</span>
          <button
            type="button"
            className="weniger-key"
            aria-disabled={!picked.length}
            onClick={() => {
              if (!picked.length) return;
              choose.onAction(picked);
              setChosen(new Set());
              bar.current?.focus({ preventScroll: true });
            }}
          >
            {choose.action}
          </button>
        </div>
      ) : null}
      <div className="weniger-table-frame" ref={frame} role="region" aria-label={title} tabIndex={scrolls ? 0 : undefined}>
        {hideTitle ? null : <h2>{title}</h2>}
        {instead ?? table}
      </div>
      <span className="weniger-hidden" role="status">
        {loading}
      </span>
    </div>
  );
}

function Bar() {
  return useLate() ? <span className="weniger-bar" /> : null;
}
