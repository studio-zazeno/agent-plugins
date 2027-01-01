# Dates and files

Part of Weniger UI. Read it with `controls.md` and `fields.md` when the work asks for a date or a file. Three kinds.

| Kind | For | Look |
|---|---|---|
| Date field | A date the user knows: due on, born on. | A text field. |
| Calendar | A date to choose by weekday, by what is free, or a period. | A month of flat days on a tile; the chosen day is filled. |
| Upload | Files from the user's own device. | A key in a sunk well, with the files as a list under it. |

## Date field

- Use `<input type="date">` with the look of the text field (`wg-input`): the phone opens its own picker, and typing keeps working. Set `color-scheme` with the theme, so the picker follows it.
- A date from long ago, such as a birthday, is three short fields (day, month, year) in one `<fieldset>`: nobody wants to scroll back forty years.
- Show dates in one way across the product, with the month in words where there is room: "12 May 2026". Inside the field the browser sets the order; this holds for every date you write.
- Offer the usual answers as keys beside it: "Today", "In 14 days".

```css
input[type="date"].wg-input{ appearance:none; min-width:0; font-variant-numeric:tabular-nums }
```

## Calendar

- A `<table>` with the month as its name, the days of the week as heads, and a `<button>` in each cell. Days are 44 by 44 px. Where the frame is narrower than 332 px, the days get narrower with it, never lower. The week starts where the user's country starts it.
- **Today** has a line under its number, in the accent: it is now. **The chosen day** is filled with the colour of the text: dark in light, light in dark. **A period** is filled at both ends, with the sunk tone between them. **A day that cannot be chosen** is `--color-mu` with a line through it. All four can be told apart in greyscale.
- Days of the month before and after are left out. The tile keeps room for six weeks, so nothing jumps between months.
- Round keys (`buttons.md`) for the month before and after, each with an `aria-label`, and the name of the month between them in `heading`, in a `role="status"`.
- One day is in the tab order. The arrow keys move by day and week, Page Up and Page Down by month, Home and End to the ends of the week.
- The date field stays beside it: the calendar helps, it is never the only way. The field's own calendar sign then goes, so there is one.
- **Opening:** it stands on the page when choosing a date is the task. Otherwise a round key beside the field opens it as a `popover` with `role="dialog"` and the name of the field, placed by `opens()` from `overlays.md`. The focus goes to the chosen day, else to today. A choice closes it and gives the focus back to the key.
- **A period:** the first press is one end, the second the other, whichever comes first in time. A line above the days says what is asked: "Choose the first day", then "Choose the last day". The labels say it too: ", from", ", in the period", ", to".
- **Seen before it is chosen:** after the first press, the day under the pointer or the focus shows the period it would make: the days between in the sunk tone, that day with an edge and not yet filled, and the line above the days says "12 May to 20 May, 9 days". The second press fills it. Escape takes the first day back. On a touch screen there is no pointer, so there the line says it after the second press.

```html
<div class="wg-cal">
  <div class="wg-cal-head">
    <button type="button" class="wg-round" aria-label="Month before"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5"/></svg></button>
    <span role="status">May 2026</span>
    <button type="button" class="wg-round" aria-label="Month after" aria-disabled="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg></button>
  </div>
  <div class="wg-cal-days">
  <table aria-label="May 2026">
    <thead><tr><th scope="col" abbr="Monday">Mo</th><th scope="col" abbr="Tuesday">Tu</th><th scope="col" abbr="Wednesday">We</th><th scope="col" abbr="Thursday">Th</th><th scope="col" abbr="Friday">Fr</th><th scope="col" abbr="Saturday">Sa</th><th scope="col" abbr="Sunday">Su</th></tr></thead>
    <tbody><tr>
      <td><button type="button" tabindex="-1" aria-label="Monday 11 May 2026" aria-current="date">11</button></td>
      <td><button type="button" aria-label="Tuesday 12 May 2026, from" aria-pressed="true">12</button></td>
      <td class="wg-cal-between"><button type="button" tabindex="-1" aria-label="Wednesday 13 May 2026, in the period">13</button></td>
      <td><button type="button" tabindex="-1" aria-label="Thursday 14 May 2026, to" aria-pressed="true">14</button></td>
      <td><button type="button" tabindex="-1" aria-label="Friday 15 May 2026">15</button></td>
      <td><button type="button" tabindex="-1" aria-label="Saturday 16 May 2026, not available" aria-disabled="true">16</button></td>
      <td><button type="button" tabindex="-1" aria-label="Sunday 17 May 2026, not available" aria-disabled="true">17</button></td>
    </tr></tbody>
  </table>
  </div>
</div>
```

While the second day is not chosen yet, the days between are `<td class="wg-cal-maybe">` and the day under the pointer is a `<button data-maybe-end>`.

```css
.wg-cal{ box-sizing:border-box; width:100%; max-width:332px; padding:var(--space-3); color:var(--color-fg); border-radius:var(--radius-tile); background:var(--color-rest-a) }
.wg-cal[popover]{ position:fixed; inset:auto; margin:0; border:0; max-width:min(332px, calc(100% - var(--space-4))); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:var(--shadow-raise) }
.wg-cal-head{ display:flex; align-items:center; justify-content:space-between; margin-bottom:var(--space-2);
  font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading) }
.wg-cal-days{ min-height:288px }
.wg-cal table{ width:100%; table-layout:fixed; border-collapse:collapse }
.wg-input:has(+ .wg-round)::-webkit-calendar-picker-indicator{ display:none }
.wg-cal th{ height:24px; padding:0; text-align:center; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-cal td{ padding:0 }
.wg-cal td button{ position:relative; display:grid; place-items:center; width:100%; height:44px; padding:0; border:0; background:none; cursor:pointer; color:var(--color-fg);
  border-radius:var(--radius-key); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text); font-variant-numeric:tabular-nums }
.wg-cal [aria-current="date"]::after{ content:""; position:absolute; bottom:8px; width:16px; height:2px; background:var(--color-accent-ink) }
.wg-cal [aria-current="date"][aria-pressed="true"]::after{ background:currentColor }
.wg-cal [aria-pressed="true"]{ color:var(--color-rest-b); background:var(--color-fg) }
.wg-cal-between, .wg-cal-maybe{ background:var(--color-sunk-b) }
.wg-cal [data-maybe-end]{ box-shadow:inset 0 0 0 2px var(--color-fg) }
.wg-cal [aria-disabled="true"]{ color:var(--color-mu); text-decoration:line-through; cursor:default }
.wg-cal td button:active:not([aria-disabled="true"]){ transform:translateY(1px) }
```

## Upload

- A real `<input type="file">`, hidden from sight inside a `<label>` that looks like a secondary key and names the thing: "Choose a receipt". Dragging a file into the well is an extra, never the only way.
- Under the key, before anything goes wrong: which kinds, how large, how many.
- While a file hangs above the well, its edge turns to `--color-fg` and the text says "Let go to add". That is the only change.
- Each file becomes a row in a list: its name (cut in the middle, so the ending stays), its size, and a round key to take it away, with an `aria-label` that names the file.
- **Under way:** a bar in the accent in the row with the part that is done, and the figure beside it in words: "2.1 of 4 MB". Without a known size, say "Uploading".
- **Done:** the bar goes and the words say so, with a green lamp (*Status* in `tables.md`): "4 MB, uploaded".
- **Failed:** the row stays, with a lamp in the accent, and says why and what helps, "Larger than 10 MB. Choose a smaller file", with "Try again" only when trying again can work. The other files go on.
- A `role="status"` that is always on the page says it once per file when it is done or has failed, not at every step of the bar.
- What is uploaded stays when the rest of the form has an error.

```html
<div class="wg-upload">
  <label class="wg-key"><input type="file" class="wg-hidden" multiple aria-describedby="up-note">Choose receipts</label>
  <p class="wg-field-note" id="up-note"><span>Or drop them here. PDF or JPG, up to 10 MB each.</span></p>
</div>
<ul class="wg-files">
  <li>
    <span class="wg-file"><span class="wg-file-name"><span>receipt-</span><span>may.pdf</span></span><span class="wg-file-note">2.1 of 4 MB</span><progress class="wg-progress" max="4" value="2.1" aria-label="receipt-may.pdf"></progress></span>
    <button type="button" class="wg-round" aria-label="Remove receipt-may.pdf"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button>
  </li>
  <li>
    <span class="wg-file"><span class="wg-file-name"><span>hotel</span><span>.pdf</span></span><span class="wg-file-note wg-status" data-status="ok">1.3 MB, uploaded</span></span>
    <button type="button" class="wg-round" aria-label="Remove hotel.pdf"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button>
  </li>
  <li>
    <span class="wg-file"><span class="wg-file-name"><span>conference-badge-and-ti</span><span>cket.pdf</span></span><span class="wg-file-note wg-status" data-status="attention">Larger than 10 MB. Choose a smaller file</span></span>
    <button type="button" class="wg-round" aria-label="Remove conference-badge-and-ticket.pdf"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button>
  </li>
</ul>
```

The name is in two parts, so it is cut in the middle: the last eight characters are the second part. A name of up to 20 characters stays whole, in the first part. In a narrow place "Try again" goes to a line of its own.

```css
.wg-upload{ display:grid; justify-items:center; align-content:center; gap:var(--space-3); min-height:120px; padding:var(--space-4); border-radius:var(--radius-card); text-align:center;
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-upload[data-over]{ box-shadow:inset 0 0 0 2px var(--color-fg) }
.wg-upload .wg-key:has(:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-files{ container-type:inline-size; list-style:none; margin:0; padding:0 }
.wg-files li{ display:flex; align-items:center; gap:var(--space-4); min-height:64px }
@container (max-width: 360px){
  .wg-files li:has(> .wg-key){ flex-wrap:wrap; row-gap:0; padding-bottom:var(--space-3) }
  .wg-files li:has(> .wg-key) > .wg-file{ flex-basis:calc(100% - 44px - var(--space-4)) }
  .wg-files li > .wg-key{ order:1 }
}
.wg-files li + li{ border-top:1px solid var(--color-line) }
.wg-file{ flex:1; display:grid; grid-template-columns:minmax(0,1fr); min-width:0; padding:var(--space-2) 0; font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-file-name{ display:flex; white-space:pre }
.wg-file-name span:first-child{ overflow:hidden; text-overflow:ellipsis }
.wg-file-name span:last-child{ flex:none }
.wg-file-note[data-status="attention"]{ color:var(--color-fg) }
.wg-file-note{ color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label); font-variant-numeric:tabular-nums }
.wg-progress{ appearance:none; display:block; width:100%; height:4px; margin-top:var(--space-1); border:0; border-radius:var(--radius-key); overflow:hidden; background:var(--color-sunk-a) }
.wg-progress::-webkit-progress-bar{ background:var(--color-sunk-a) }
.wg-progress::-webkit-progress-value{ background:var(--color-accent) }
.wg-progress::-moz-progress-bar{ background:var(--color-accent) }
.wg-hidden{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
```

## Voice

*Small choice* from `sound-and-touch.md` for a day, *Confirmed* once when all files are in, *Refused* for a file that cannot be used.

## Never

- A calendar as the only way to give a date.
- A date like 05/06/2026, that reads as two different days.
- A drop area without a key.
- A bar that moves without saying what it is waiting for, or that stands at 100% while the work goes on.
- Rules for a file that only show after it was refused.
