# Fields

Part of Weniger UI. Read it with `controls.md` when the work touches anything a user fills in or picks from. Five kinds.

| Kind | For | Look |
|---|---|---|
| Text field | A word, a number, an address, a password. | A sunk well with the label above it. |
| Text area | More than one line. | The same well, taller. |
| Select | One from a list of six or more. | A raised key with a chevron: it opens. |
| Checkbox | Any number from a list, or one thing to agree to. | A small sunk box that takes a check. |
| Radio | One from two to five, all in sight. | A small sunk circle that takes a dot. |

Something that is on or off at once is a switch (`switches.md`), not a checkbox.

## Text field

- 44 px high (40 on a dense screen for a mouse), `--radius-key`, padding `--space-3` on the sides. Text in `reading`, because a phone zooms in on anything smaller than 16 px.
- The label sits above it, `--space-2` away, in `label`, and stays there. A placeholder is only an example of what to type, never the label.
- Help text sits under it in `label` and `--color-mu`. Say what is needed before it goes wrong.
- As wide as what goes in: a postcode is not as wide as an address. Set that on the `wg-field`; the well fills it.
- A unit or an icon sits inside the well, in `--color-mu` (`wg-affix`); a unit is in the label or the help text too, so it is read aloud. If it can be pressed (show the password, clear), it is a button of 44 px with an `aria-label`.
- Use the right `type`, `inputmode` and `autocomplete`; they save the user the typing.
- **Error:** the edge turns to `--color-fg`, 2 px, and the message takes the place of the help text, with an icon in `--color-accent-ink` in front. It says what to do: "Use 6 digits, this has 5", not "Invalid". It comes when the user leaves the field or sends the form, never while they type and never for a field they only passed through, and it goes as soon as the value is right; then the help text comes back. After sending, the focus goes to the first field with an error.
- **Disabled:** the resting surface with a 1 px edge in `--color-line`, text in `--color-mu`. Say near it why, if that is not clear. A value to read and copy is `readonly`, or plain text.

```html
<div class="wg-field">
  <label class="wg-field-label" for="code">Pairing code</label>
  <input class="wg-input" id="code" inputmode="numeric" aria-describedby="code-note" aria-invalid="true">
  <p class="wg-field-note" id="code-note">
    <svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5M8 11v.01"/></svg>
    <span>Use 6 digits, this has 5</span>
  </p>
</div>

<div class="wg-field">
  <label class="wg-field-label" for="amount">Amount in euros</label>
  <div class="wg-affix"><span aria-hidden="true">€</span><input class="wg-input" id="amount" inputmode="decimal"></div>
</div>
```

The text of a note goes in one `<span>`, so a link in it stays in its sentence.

```css
.wg-field{ display:grid; align-content:start; gap:var(--space-2) }
.wg-field-label, .wg-field-note{ font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-field-note{ display:flex; gap:var(--space-1); margin:0; color:var(--color-mu) }
.wg-icon{ fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round; flex:none }
.wg-input{ box-sizing:border-box; width:100%; height:44px; padding:0 var(--space-3);
  border:0; border-radius:var(--radius-key); color:var(--color-fg);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk);
  font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-field-note a{ color:var(--color-fg) }
.wg-affix{ position:relative }
.wg-affix > span{ position:absolute; left:var(--space-3); top:0; display:grid; align-items:center; height:44px; color:var(--color-mu);
  font-family:var(--font-reading); font-size:var(--text-reading) }
.wg-affix .wg-input{ padding-left:var(--space-8) }
.wg-input::placeholder{ color:var(--color-mu); opacity:1 }
textarea.wg-input{ height:auto; min-height:88px; padding:var(--space-2) var(--space-3); resize:vertical }
.wg-input[aria-invalid="true"], .wg-select select[aria-invalid="true"]{ box-shadow:inset 0 0 0 2px var(--color-fg) }
.wg-field:has([aria-invalid="true"]) .wg-field-note{ color:var(--color-fg) }
.wg-field-note .wg-icon{ display:none }
.wg-field:has([aria-invalid="true"]) .wg-field-note .wg-icon{ display:block; color:var(--color-accent-ink) }
.wg-input:disabled, .wg-select select:disabled{ cursor:default; color:var(--color-mu); opacity:1; -webkit-text-fill-color:currentColor;
  background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
```

## Select

Keep the real `<select>`: on a phone it opens the phone's own list. It is raised, because pressing it opens something.

```html
<div class="wg-select">
  <select id="room"><option>Living room</option><option>Kitchen</option></select>
  <svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>
</div>
```

```css
.wg-select{ position:relative }
.wg-select select{ appearance:none; width:100%; height:44px; padding:0 var(--space-8) 0 var(--space-3);
  border:0; border-radius:var(--radius-key); color:var(--color-fg); cursor:pointer;
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise);
  font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-select option{ color:var(--color-fg); background:var(--color-raise-b) }
.wg-select .wg-icon{ position:absolute; right:var(--space-3); top:16px; pointer-events:none }
```

## Checkbox and radio

- The box is 20 px, sunk. The whole row is the label and the hit area, 44 px high.
- Chosen, it fills with ink and shows a check or a dot. The shape says it; no accent, no green.
- A radio stays round in every style, so it is never taken for a checkbox.
- A group has a `<fieldset>` with a `<legend>` in `label`. The rows stand under each other. An error of the group is a `wg-field-note` under the rows.
- A box that stands for a list of which some are chosen shows a dash (`indeterminate`).
- Without a visible text, as in a table row, the label is still 44 by 44 px (`wg-choice-bare`) and the box has an `aria-label`.

```html
<label class="wg-choice"><input type="checkbox" checked> <span>Send a reminder</span></label>
<label class="wg-choice"><input type="radio" name="when" checked> <span>On the due date</span></label>
```

```css
.wg-choice{ display:flex; align-items:center; gap:var(--space-3); min-height:44px; cursor:pointer;
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-choice input{ appearance:none; flex:none; display:grid; place-items:center; width:20px; height:20px; margin:0;
  border-radius:calc(var(--radius-key) / 2); cursor:pointer;
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:inset 0 0 0 1px var(--color-mu) }
.wg-choice-bare{ justify-content:center; width:44px }
.wg-choice input[type="radio"]{ border-radius:50% }
.wg-choice input::before{ content:""; width:12px; height:12px; background:var(--color-on-ink); opacity:0;
  clip-path:polygon(14% 47%,0 61%,38% 96%,100% 22%,85% 9%,37% 68%); transition:opacity var(--duration-press) }
.wg-choice input[type="radio"]::before{ width:8px; height:8px; clip-path:circle(50%) }
.wg-choice input[type="checkbox"]:indeterminate::before{ clip-path:inset(5px 0) }
.wg-choice input:is(:checked, [type="checkbox"]:indeterminate){ background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)); box-shadow:inset 0 0 0 1px var(--color-mu) }
.wg-choice input:is(:checked, [type="checkbox"]:indeterminate)::before{ opacity:1 }
.wg-choice:has(input:disabled){ color:var(--color-mu); cursor:default }
.wg-choice input:disabled{ cursor:default; background:none }
.wg-choice input:disabled::before{ background:var(--color-mu) }
.wg-group{ margin:0; padding:0; border:0; min-width:0 }
.wg-group legend{ padding:0; font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
@media (forced-colors: active){ .wg-choice input{ appearance:auto } }
```

## A form

- One column. Fields stand `--space-6` apart, groups `--space-12`.
- Mark what is optional, in words: "Phone (optional)". What is required needs no star.
- One primary action, at the end, under the fields and in line with their left edge.
- What the user typed stays, also after an error.

## Voice

*Small choice* from `sound-and-touch.md` for a checkbox and a radio, *Something that opens* for a select. Typing makes no sound.

## Never

- A placeholder as the only label.
- An error shown by a red edge alone, or a message that only says something is wrong.
- A send button that stays disabled without saying what is missing.
- A field that looks like a button, or a button that looks like a field.
- A checkbox that acts at once: that is a switch.
