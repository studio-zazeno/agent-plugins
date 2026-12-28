# Accordion

Part of Weniger UI. Read it with `controls.md` when the work folds parts of a page away. It is for things most people do not need every time: settings with a good default, questions and answers. What everyone needs stays in sight, and one single part to fold is one row, in the same look.

- A real `<details>` with a `<summary>`: the keyboard, a screen reader and the search of the browser work without extra code.
- The rows lie on a tile (`wg-tile` in `layout.md`) with hairlines between them, 64 px high. The whole row can be pressed.
- **The key:** a small round key of 32 px on the right, with a chevron. It shows that the row can be pressed. It stays down while the row is open (principle 8), and the chevron turns.
- **What is set:** a closed row says on the right, in `label`, what it holds now: "After 7 days", "None". Often the user then does not have to open it. It fades while the row is open. Leave it out where there is nothing to say.
- Opening one leaves the others as they are: a page that closes something by itself moves what the user is reading.
- The height travels, without overshoot, where the browser can do that. Elsewhere the row opens at once.
- Do not fold away an error. A row with one opens and says it.

```html
<div class="wg-tile">
<details class="wg-fold" open>
  <summary><span>Reminders</span><span class="wg-fold-now">After 7 days</span><span class="wg-fold-key" aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></span></summary>
  <div class="wg-fold-body"><p>A client who has not paid gets one friendly mail, seven days after the due date.</p></div>
</details>
<details class="wg-fold">
  <summary><span>Late fee</span><span class="wg-fold-now">None</span><span class="wg-fold-key" aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></span></summary>
  <div class="wg-fold-body"><p>You add no fee. If you set one, it shows on the invoice before the client pays.</p></div>
</details>
</div>
```

```css
.wg-fold{ interpolate-size:allow-keywords; color:var(--color-fg) }
.wg-fold + .wg-fold{ border-top:1px solid var(--color-line) }
.wg-fold summary{ display:flex; align-items:center; gap:var(--space-3); min-height:64px; cursor:pointer; list-style:none; border-radius:var(--radius-key);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-fold summary::-webkit-details-marker{ display:none }
.wg-fold-now{ margin-left:auto; text-align:right; color:var(--color-mu); transition:opacity var(--duration-fade);
  font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-fold[open] .wg-fold-now{ opacity:0 }
.wg-fold-key{ position:relative; isolation:isolate; flex:none; display:grid; place-items:center; width:32px; height:32px; margin-left:auto; border-radius:var(--radius-pill);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-fold-now + .wg-fold-key{ margin-left:0 }
.wg-fold-key::before{ content:""; position:absolute; z-index:-1; inset:0; border-radius:inherit;
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:opacity var(--duration-press) }
.wg-fold:is([open], :has(summary:active)) .wg-fold-key::before{ opacity:0 }
.wg-fold-key .wg-icon{ transition:transform var(--duration-travel) var(--ease-travel) }
.wg-fold[open] .wg-fold-key .wg-icon{ transform:translateY(1px) rotate(180deg) }
.wg-fold::details-content{ block-size:0; overflow:clip; opacity:0; transition:block-size var(--duration-travel) var(--ease-travel), opacity var(--duration-fade), content-visibility var(--duration-travel) allow-discrete }
.wg-fold[open]::details-content{ block-size:auto; opacity:1 }
.wg-fold-body{ padding:0 var(--space-12) var(--space-6) 0; font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-fold-body p{ margin:0; max-width:70ch }
```

The content is cut off at its frame while it opens, so a control in it with a focus ring or a shadow needs 4 px of space on each side.

## Voice

*Something that opens* from `sound-and-touch.md`.

## Never

- A row that can be pressed and does not show it.
- Rows that close by themselves.
- The price, the terms or a warning in a closed row.
- An accordion in an accordion.
