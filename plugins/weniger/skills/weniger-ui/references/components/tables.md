# Tables and lists

Part of Weniger UI. Read it with `controls.md` when the work shows more than a few things of the same kind. Two kinds, and three states they share.

| Kind | For | Look |
|---|---|---|
| Table | Things people compare by column: invoices, users, readings. | Rows on a resting tile, hairlines between them, numbers on the right. |
| List | Things people go through one by one. | One line or two per row, the one value that matters on the right. |

If nobody compares the columns, make it a list.

## Table

- A real `<table>` with a `<caption>` (it may be hidden from sight) and `<th scope="col">`.
- A title above it is a heading in the same frame; it lines up with the first column.
- It lies on a tile: `rest`, `--radius-tile`, no shadow. Hairlines in `--color-line` between the rows only: no lines between columns, no stripes, no box around a cell.
- Column heads in `label` and `--color-mu`, in sentence case. Cells in `text`; the name of the row in `--color-fg`, the rest may be `--color-mu`.
- Rows at least 44 px. The first and the last cell keep the padding of the tile, so the text lines up with what is above it.
- **Numbers** sit on the right, with their head, in tabular figures and with the same number of decimals. The unit goes in the head when it is the same for every row. Text and dates sit on the left.
- **A row that opens** has a real link on its name; if it opens nothing, the name is plain text. The rest of the row may follow that link, but it does not light up when the pointer passes (principle 23).
- **Sorting** is a button in the head, with `aria-sort` on the `<th>`. The arrow shows only on the column that sorts, beside the word so no head moves: up for ascending, down for descending.
- **Choosing rows:** a checkbox (`fields.md`) in the first column. A chosen row takes the sunk tone; the check carries the state. Above the table lies one row of 44 px that is always there, so nothing jumps: the count on the left ("2 chosen"), the action as a secondary key on the right, disabled while nothing is chosen. After the action the focus stays on that row.
- **Actions per row:** one, as a secondary key or a text link. More go in a menu (`overlays.md`).
- **Narrow:** leave out the columns that matter least (`wg-minor`), by the width of the container, and show them where the row opens. On a phone about four columns fit; if there are more, show the same rows as a list. If all of them matter, the table scrolls inside its own frame, which has a name and takes the focus (`tabindex="0"`) only while it scrolls. The page itself never scrolls sideways.

```html
<div class="wg-table-frame" role="region" aria-label="Invoices">
  <table class="wg-table">
    <caption class="wg-hidden">Invoices, newest first</caption>
    <thead><tr>
      <th class="wg-pick"><label class="wg-choice wg-choice-bare"><input type="checkbox" aria-label="Choose all"></label></th>
      <th scope="col">Client</th>
      <th scope="col" class="wg-minor">Number</th>
      <th scope="col" aria-sort="descending"><button type="button" class="wg-sort">Due <svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></button></th>
      <th scope="col">Status</th>
      <th scope="col" class="wg-num">Amount</th>
    </tr></thead>
    <tbody><tr>
      <td class="wg-pick"><label class="wg-choice wg-choice-bare"><input type="checkbox" aria-label="Choose Studio Vos"></label></td>
      <th scope="row"><a class="wg-row-link" href="#">Studio Vos</a></th>
      <td class="wg-minor">0142</td>
      <td>12 May</td>
      <td><span class="wg-status" data-status="attention">Overdue</span></td>
      <td class="wg-num">€1,240.00</td>
    </tr></tbody>
  </table>
</div>
```

```css
.wg-table-frame{ box-sizing:border-box; width:100%; container-type:inline-size; overflow-x:auto; border-radius:var(--radius-tile);
  background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); padding:var(--space-3) 0 }
.wg-table-frame > :is(h2, h3){ margin:0; padding:var(--space-3) var(--space-6) var(--space-1) }
.wg-table{ width:100%; border-collapse:collapse; text-align:left;
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-table th, .wg-table td{ height:44px; padding:0 var(--space-3); font-weight:inherit; white-space:nowrap }
.wg-table tr > :first-child{ padding-left:var(--space-6) }
.wg-table tr > :last-child{ padding-right:var(--space-6) }
.wg-table tr > .wg-pick{ width:44px; padding:0 0 0 var(--space-3) }
.wg-table thead th{ color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-table tbody tr{ border-top:1px solid var(--color-line) }
.wg-table td{ color:var(--color-mu) }
.wg-table .wg-num{ text-align:right; font-variant-numeric:tabular-nums }
.wg-table td.wg-num{ color:var(--color-fg) }
.wg-table tbody tr:has(.wg-pick input:checked){ background:var(--color-sunk-a) }
.wg-row-link{ display:inline-flex; align-items:center; min-height:44px; color:var(--color-fg); text-decoration:none }
.wg-row-link:hover{ text-decoration:underline; text-underline-offset:4px }
.wg-sort{ position:relative; min-width:44px; min-height:44px; padding:0; text-align:inherit; border:0; background:none; color:inherit; font:inherit; cursor:pointer }
.wg-sort .wg-icon{ position:absolute; top:16px; margin-left:var(--space-1); opacity:0 }
.wg-num .wg-sort .wg-icon{ right:100%; margin:0 var(--space-1) 0 0 }
[aria-sort] .wg-sort .wg-icon{ opacity:1 }
[aria-sort="ascending"] .wg-sort .wg-icon{ transform:rotate(180deg) }
.wg-icon{ fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round }
.wg-hidden{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
@container (max-width: 480px){
  .wg-minor{ display:none }
  .wg-table-frame > :is(h2, h3){ padding-left:var(--space-4); padding-right:var(--space-4) }
  .wg-table th, .wg-table td{ padding:0 var(--space-2) }
  .wg-table th[scope="row"]{ white-space:normal }
  .wg-table tr > :first-child{ padding-left:var(--space-4) }
  .wg-table tr > .wg-pick{ padding:0 }
  .wg-table tr > :last-child{ padding-right:var(--space-4) }
}
```

## Status

A status is a word with a small lamp in front of it. The word says it; the lamp helps the eye find it in a long column. It is not a pill: a pill looks like something to press.

| The status | Lamp |
|---|---|
| Done, paid, on | filled, `--color-ok` |
| Live now, such as a timer that runs; or needs someone: overdue, failed | filled, `--color-accent`, and the word in `--color-fg` |
| Waiting, draft, off | an open ring in `--color-mu` |

Nothing else in the row takes the accent: ten overdue rows are ten lamps, not ten orange rows. The same lamp serves outside a table, in a message or beside a file. If `DESIGN.md` names a colour for errors or warnings, use that for the lamp.

```css
.wg-status{ display:inline-flex; align-items:center; gap:var(--space-2) }
.wg-status::before{ content:""; flex:none; box-sizing:border-box; width:8px; height:8px; border-radius:50%; border:2px solid var(--color-mu) }
.wg-status[data-status="ok"]::before{ border:0; background:var(--color-ok) }
.wg-status[data-status="attention"]{ color:var(--color-fg) }
.wg-status[data-status="attention"]::before{ border:0; background:var(--color-accent) }
```

## List

- A real `<ul>`. A row is 44 px with one line, 64 px with two: the name in `text`, a note under it in `label` and `--color-mu`.
- On the right, one value or one control, never both.
- Hairlines between the rows, as in the table. The first row has none above it.
- If the row opens something, the whole row is one link or button, with a chevron on the right.

```html
<ul class="wg-list">
  <li><span class="wg-list-text"><span>Studio Vos</span><span class="wg-list-note">Due 12 May</span></span><span class="wg-num">€1,240.00</span></li>
</ul>
```

```css
.wg-list{ list-style:none; margin:0; padding:var(--space-3) var(--space-6); border-radius:var(--radius-tile);
  background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b));
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-list li{ display:flex; align-items:center; justify-content:space-between; gap:var(--space-4); min-height:64px }
.wg-list li + li{ border-top:1px solid var(--color-line) }
.wg-list-text{ display:grid; min-width:0 }
.wg-list-note{ color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-list .wg-num{ font-variant-numeric:tabular-nums }
```

## Empty, loading, failed

All three keep the tile and its size, so nothing jumps when the rows come (principle 19).

- **Empty:** say what will be here and give the one action that fills it: "No invoices yet", "Send your first one", a button. If that action is already in sight on the page, name it in words and leave the button out. No drawing. Nothing found is another state: name the search and offer to clear it.
- **Loading:** under a third of a second, show nothing. After that, bars in `sunk` in the place of the text, 12 px high, in the rows that will come, and one line that says what is loading. The bars stand still; no light runs across them. Put `aria-busy="true"` on the frame and the line in a `role="status"`. Give the columns fixed widths (`table-layout:fixed`), so they stay where they are.
- **Failed:** say what did not work and offer "Try again" as a secondary key: in the row above the table when older rows stay in sight, in the middle of the tile when there are none.

```css
.wg-bar{ display:block; height:12px; border-radius:calc(var(--radius-key) / 2); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)) }
.wg-state{ display:grid; justify-items:center; align-content:center; gap:var(--space-4); min-height:176px; padding:var(--space-6); text-align:center }
```

## Voice

*Ordinary key* from `sound-and-touch.md` for sorting, *Small choice* for choosing a row. Rows that arrive make no sound.

## Never

- Stripes, lines between columns, or a card per row.
- Numbers on the left, or in figures of different widths.
- A row that lights up under the pointer.
- A status told by colour alone, or a coloured pill that looks like a button.
- A table that pushes the page wider than the screen.
- "No data".
