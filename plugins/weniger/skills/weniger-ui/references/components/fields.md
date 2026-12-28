# Fields

Part of Weniger UI. Read it with `controls.md` when the work touches anything a user fills in or picks from. Seven kinds.

| Kind | For | Look |
|---|---|---|
| Text field | A word, a number, an address, a password. | A sunk well with the label above it. |
| Code | A short code from a mail, a phone or a device. | One sunk well per digit. |
| Text area | More than one line. | The same well, taller. |
| Select | One from a list of six or more; too long to look through is a combobox (`combobox.md`). | A raised key with a chevron: it opens. |
| Checkbox | Any number from a list, or one thing to agree to. | A small sunk box that takes a check. |
| Choice keys | One from two to five short options, all in sight. | Raised keys; the chosen one stays down. |
| Radio | One from two to five options that need a sentence. | A small sunk circle that takes a dot. |

Something that is on or off at once is a switch (`switches.md`), not a checkbox.

## Text field

- 44 px high (40 on a dense screen for a mouse), `--radius-key`, padding `--space-3` on the sides. Text in `reading`, because a phone zooms in on anything smaller than 16 px.
- The label sits above it, `--space-2` away, in `label`, and stays there. A placeholder is only an example of what to type, never the label.
- Help text sits under it in `label` and `--color-mu`. Say what is needed before it goes wrong.
- As wide as what goes in: a postcode is not as wide as an address. Set that on the `wg-field`; the well fills it.
- A unit or an icon sits inside the well, in `--color-mu` (`wg-affix`); a unit is in the label or the help text too, so it is read aloud. If it can be pressed (show the password, clear), it is a button of 44 px with an `aria-label`.
- Use the right `type`, `inputmode` and `autocomplete`; they save the user the typing.
- **Error:** the edge turns to `--color-fg`, 2 px, and the message takes the place of the help text, with an icon in `--color-accent-ink` in front. It says what to do: "Use 6 digits, this has 5", not "Invalid". It comes when the user leaves the field or sends the form, never while they type and never for a field they only passed through, and it goes as soon as the value is right; then the help text comes back. After sending, the focus goes to the first field with an error.
- **Help that counts down:** where something must have a length, the help text says what is still missing while the user types: "At least 12 characters", "7 more characters", "Long enough" with a green lamp. It is help, not an error: no icon, no edge. In a password field the same line says "Caps Lock is on" while it is.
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
.wg-field-label, .wg-field > label:not([class]), .wg-field-note{ font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-field-note{ display:flex; gap:var(--space-1); margin:0; color:var(--color-mu) }
.wg-icon{ fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round; flex:none }
.wg-input{ box-sizing:border-box; width:100%; height:44px; padding:0 var(--space-3);
  border:0; border-radius:var(--radius-key); color:var(--color-fg);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk);
  font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-field-note a{ color:var(--color-fg) }
.wg-affix{ position:relative }
.wg-affix > span{ position:absolute; left:var(--space-3); top:0; display:grid; align-items:center; height:44px; color:var(--color-mu);
  font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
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

```js
// The help text of a field that needs a length. rise() is in motion.md.
function countsDown(input, note, min){
  const text = note.querySelector('span');
  let caps = false;
  const show = () => {
    const left = min - [...input.value].length, done = left <= 0 && !caps, was = text.textContent;
    text.textContent = caps ? 'Caps Lock is on' : !input.value ? 'At least ' + min + ' characters' : left > 1 ? left + ' more characters' : left === 1 ? '1 more character' : 'Long enough';
    note.classList.toggle('wg-status', done);
    if (done) note.dataset.status = 'ok'; else delete note.dataset.status;
    if (text.textContent !== was && !(/^\d/.test(was) && /^\d/.test(text.textContent))) rise(text); // a number that counts only changes
  };
  input.addEventListener('input', show);
  for (const type of ['keydown', 'keyup']) input.addEventListener(type, e => { const on = input.type === 'password' && !!e.getModifierState?.('CapsLock'); if (on !== caps) { caps = on; show(); } });
  input.addEventListener('blur', () => { if (caps) { caps = false; show(); } });
}
```

`wg-status`, the lamp, is in `tables.md`.

## Code

- One real `<input>`, unseen over the wells: pasting, the phone's own suggestion (`autocomplete="one-time-code"`) and a screen reader work. Never one input per digit.
- The well that waits for a digit has the focus ring. The last digit sends the code: no extra button.
- **A wrong code** shakes once, 7 px and dying out within 0.4 s, clears itself and is ready for the next try, with the focus still in it. The words stay: "Not this code. Look on the back and try again". With reduced motion only the words and the clearing are left.
- **A right code** stays, with a green lamp and a word: "Paired".
- After too many tries, say how long to wait.

```html
<div class="wg-field">
  <label class="wg-field-label" for="pair">Pairing code</label>
  <div class="wg-code"><input id="pair" inputmode="numeric" autocomplete="one-time-code" maxlength="4" aria-describedby="pair-note"><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span></div>
  <p class="wg-field-note" id="pair-note" role="status">
    <svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 5v3.5M8 11v.01"/></svg>
    <span>Four digits, on the back of the device</span>
  </p>
</div>
```

```css
.wg-code{ position:relative; display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0, 48px); justify-content:start; gap:var(--space-2) }
.wg-code input{ position:absolute; inset:0; width:100%; height:100%; margin:0; padding:0; border:0; opacity:0; cursor:text; font-size:var(--text-reading) }
.wg-code span{ display:grid; place-items:center; height:56px; border-radius:var(--radius-key); color:var(--color-fg);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk);
  font-family:var(--font-number); font-size:var(--text-number); line-height:var(--leading-number); font-weight:var(--weight-number); font-variant-numeric:tabular-nums }
.wg-code input:focus ~ [data-next]{ outline:2px solid var(--color-accent-ink); outline-offset:2px }
@media (forced-colors: active){ .wg-code span{ border:1px solid CanvasText } }
```

```js
// check: gets the code and answers, now or later, with true or false. calm and rise() are in motion.md.
function codeField(input, check, { help, wrong, right }){
  const box = input.parentElement, wells = [...box.querySelectorAll('span')], note = document.getElementById(input.getAttribute('aria-describedby')), text = note.querySelector('span');
  const show = () => wells.forEach((w, i) => { w.textContent = input.value[i] || ''; w.toggleAttribute('data-next', i === Math.min(input.value.length, wells.length - 1)); });
  const say = words => { if (text.textContent !== words) { text.textContent = words; rise(text); } };
  const lamp = on => { note.classList.toggle('wg-status', on); if (on) note.dataset.status = 'ok'; else delete note.dataset.status; };
  input.addEventListener('input', async () => {
    input.value = input.value.replace(/\D/g, ''); show(); lamp(false);
    if (input.value) { input.removeAttribute('aria-invalid'); if (input.value.length < wells.length) say(help); }
    if (input.value.length < wells.length) return;
    input.readOnly = true;
    const good = await check(input.value);
    if (good) { lamp(true); say(right); return; } // it stays read-only: this is done
    input.setAttribute('aria-invalid', true); say(wrong);
    if (!calm.matches) await box.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: 'translateX(' + x + 'px)' })), { duration: 380, easing: 'ease-out' }).finished;
    await new Promise(r => setTimeout(r, 200)); // time to see what was typed
    input.value = ''; input.readOnly = false; show();
  });
  show();
}
```

## Select

Keep the real `<select>`: on a phone it opens the phone's own list. It is raised, because pressing it opens something.

```html
<div class="wg-field">
  <label class="wg-field-label" for="room">Room</label>
  <div class="wg-select">
    <select id="room"><option>Living room</option><option>Kitchen</option></select>
    <svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>
  </div>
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

- The box is 20 px, a small sunk well with a soft edge of `--color-mu` at 72 percent: 3:1 against the tile, and never a hard dark line. The whole row is the label and the hit area, 44 px high.
- Chosen, it fills with ink, without an edge, and shows a check or a dot. The shape says it; no accent, no green.
- Disabled, it has no well: flat, with the edge at 45 percent, so it still shows and is never taken for an empty box. Chosen and disabled, it keeps its check or dot in `--color-mu`.
- A radio stays round in every style, so it is never taken for a checkbox.
- A group is a `<fieldset class="wg-group">` with a `<legend>`. The rows stand under each other. An error of the group is a `wg-field-note` under the rows.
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
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--color-mu) 72%, transparent), var(--shadow-sunk) }
.wg-choice-bare{ justify-content:center; width:44px }
.wg-choice input[type="radio"]{ border-radius:50% }
.wg-choice input::before{ content:""; width:12px; height:12px; background:var(--color-on-ink); opacity:0;
  clip-path:polygon(14% 47%,0 61%,38% 96%,100% 22%,85% 9%,37% 68%); transition:opacity var(--duration-press) }
.wg-choice input[type="radio"]::before{ width:8px; height:8px; clip-path:circle(50%) }
.wg-choice input[type="checkbox"]:indeterminate::before{ clip-path:inset(5px 0) }
.wg-choice input:is(:checked, [type="checkbox"]:indeterminate){ background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)); box-shadow:none }
.wg-choice input:is(:checked, [type="checkbox"]:indeterminate)::before{ opacity:1 }
.wg-choice:has(input:disabled){ color:var(--color-mu); cursor:default }
.wg-choice input:is(:disabled, :disabled:checked, [type="checkbox"]:disabled:indeterminate){ cursor:default; background:none; box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--color-mu) 45%, transparent) }
.wg-choice input:disabled::before{ background:var(--color-mu) }
.wg-group{ margin:0; padding:0; border:0; min-width:0 }
.wg-group legend{ padding:0; font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
@media (forced-colors: active){ .wg-choice input{ appearance:auto } }
```

## Choice keys

- For two to five options of one to three words: "Now", "Tomorrow, 9:00". An option that needs a sentence of explanation stays a radio, six or more are a select.
- Secondary keys (`wg-key` from `buttons.md`), 44 px high, `--radius-key`, `--space-2` apart. If they do not fit on one line they wrap; the text is never cut.
- The chosen key stays down, the others stand up. One is always down, so set a safe default. Pressing the chosen key changes nothing.
- In code it is a real radio group: the browser gives the arrow keys, the form its value and a screen reader the count. The input lies unseen over its key.
- Disabled, a key rests; the chosen one stays down, in `--color-mu`.

```html
<fieldset class="wg-group">
  <legend>Send it</legend>
  <div class="wg-keys">
    <label class="wg-key"><input type="radio" name="send" value="now" checked><span>Now</span></label>
    <label class="wg-key"><input type="radio" name="send" value="tomorrow"><span>Tomorrow, 9:00</span></label>
  </div>
</fieldset>
```

```css
.wg-keys{ display:flex; flex-wrap:wrap; gap:var(--space-2); margin-top:var(--space-2) }
.wg-keys .wg-key{ border-radius:var(--radius-key) }
.wg-keys input{ position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:inherit }
.wg-keys .wg-key:has(:checked){ transform:translateY(1px) }
.wg-keys .wg-key:has(:checked)::before{ opacity:0 }
.wg-keys .wg-key:has(:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-keys .wg-key:has(:disabled){ cursor:default; transform:none; color:var(--color-mu) }
.wg-keys .wg-key:has(:disabled):not(:has(:checked)){ background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-keys .wg-key:has(:disabled)::before{ content:none }
@media (forced-colors: active){ .wg-keys .wg-key{ border:1px solid ButtonText } .wg-keys .wg-key:has(:checked){ border:3px solid Highlight } }
```

## A form

- One column (`wg-form`). Fields stand `--space-6` apart, groups `--space-12`.
- Mark what is optional, in words: "Phone (optional)". What is required needs no star.
- One primary action, at the end, under the fields and in line with their left edge.
- What the user typed stays, also after an error.

```css
.wg-form{ display:grid; align-content:start; gap:var(--space-6) }
.wg-form > button{ justify-self:start }
```

## Voice

*Small choice* from `sound-and-touch.md` for a digit of a code, a checkbox, a radio and a choice key, *Something that opens* for a select. A code that is right plays *Confirmed*, a wrong one *Refused*. Other typing makes no sound.

## Never

- A placeholder as the only label.
- An error shown by a red edge alone, or a message that only says something is wrong.
- A send button that stays disabled without saying what is missing.
- A text field that looks like a button, or a button that looks like a text field.
- A checkbox that acts at once: that is a switch.
- A shake without words, or more than one.
