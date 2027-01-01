# Buttons

Part of Weniger UI. Read it with `controls.md` when the work touches a button. Five kinds, each for one job. The shapes and effects below follow the project's `DESIGN.md`: in a flat style a round key takes that radius, and a highlight or shadow goes.

| Kind | For | Look |
|---|---|---|
| Primary | The one action that matters in this view (principle 4). | A pill in the accent, 44 high. |
| Dark key | An action that must stand out in a tile or panel whose view already has its primary. | The same pill in ink. |
| Secondary | Every other action. | A pill or key, raised, in the light surface. |
| Round key | One step: plus, minus, next, close. | A 44 px circle, raised, an icon only. |
| Signal | A single action that starts something, shown as the focus of a tile. | A round accent button set in a sunk well. |

The accent marks one action per view (principle 14): the primary or a signal. If a view has both, the signal is in ink.

## Primary

- 44 px high, `--radius-pill`. Padding `--space-4` on the side of the label and `--space-3` on the side of the icon, with `--space-2` between them. The icon sits in an 18 px box.
- Accent surface, a touch lighter at the top, with a 1 px highlight on top and one soft shadow below. Label and icon in `--color-on-accent`: dark on the starter's orange, not white (see `tokens.md`).
- An action that takes time shows it on the button itself (*A key that works for a while*). A lamp that confirms it sits beside the button, never in it (principle 3). Each new label rises in (see *Labels* in `controls.md`). The button keeps its width.

## Dark key

The primary's shape and behaviour, in ink: `--color-ink-a` to `--color-ink-b`, label in `--color-on-ink`, shadow `--shadow-ink`. In dark the ink is light with a dark label, so the key never looks like an ordinary one. Use it where the accent already marks something else in the view, such as a send button inside a tile on a page whose primary action is elsewhere.

```html
<button class="wg-primary" type="button">Send invoice</button>
<button class="wg-dark-key" type="button">
  <svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M6 10V2M2.8 5.2 6 2l3.2 3.2"/>
  </svg>
  <span>Send</span>
</button>
```

```css
.wg-primary, .wg-dark-key{
  border:0; cursor:pointer;
  height:44px; padding:0 var(--space-4); border-radius:var(--radius-pill);
  display:inline-flex; align-items:center; justify-content:center; gap:var(--space-2);
  background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b));
  color:var(--color-on-ink);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text);
  box-shadow:var(--shadow-ink);
  transition:transform var(--duration-press), box-shadow var(--duration-press), filter var(--duration-fade);
}
.wg-primary{ color:var(--color-on-accent); background:linear-gradient(180deg,color-mix(in srgb, var(--color-accent) 90%, var(--color-raise-a)),var(--color-accent)) }
:is(.wg-primary, .wg-dark-key):has(> :where(.wg-icon:first-child)){ padding-left:var(--space-3) }
@media (hover:hover){ :is(.wg-primary, .wg-dark-key):hover{ filter:brightness(1.03) } }
:is(.wg-primary, .wg-dark-key):active{ transform:translateY(1px); box-shadow:var(--shadow-sunk) }
.wg-icon{ fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round }
```

The primary is the same key in the accent, and stands on its own class. Both look right with only a word in them; an icon in front brings its own padding. Disabled, they rest like every key: the rule is under *Round key*.

Keys side by side stand in a row, which keeps them apart and lets them wrap:

```css
.wg-actions{ display:flex; flex-wrap:wrap; gap:var(--space-2) }
```

## Secondary

- 40 or 44 px high. `--radius-pill` on its own, `--radius-key` when it is joined to a field. Beside a primary it takes the same shape as the primary.
- Raised: `--color-raise-a` to `--color-raise-b` with `--shadow-raise`, label in `--color-fg`.
- Pressed it sinks: the raised surface fades out and the sunk surface shows (*A pressed key* in `motion.md`). It stays down while something it opened is open.
- The code is under *Round key*: the two share it.

## Round key

- 44 px wide and high (40 where space is tight), `--radius-pill`, raised, with a 12 px icon centred.
- No visible text, so an `aria-label` that names the step: "More variants", not "Plus".
- In pairs (minus and plus), the value between them is a number in tabular figures that rolls to its new value (principle 19).

```html
<button type="button" class="wg-key">Cancel</button>
<button type="button" class="wg-round" aria-label="Close"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"/></svg></button>
```

```css
.wg-key, .wg-round{ position:relative; isolation:isolate; flex:none; display:inline-flex; align-items:center; justify-content:center; gap:var(--space-2); height:44px; border:0; border-radius:var(--radius-pill); cursor:pointer;
  color:var(--color-fg); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text); transition:transform var(--duration-press) }
.wg-key{ padding:0 var(--space-4) }
.wg-round{ width:44px; padding:0 }
.wg-key::before, .wg-round::before{ content:""; position:absolute; z-index:-1; inset:0; border-radius:inherit;
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:opacity var(--duration-press) }
:is(.wg-key, .wg-round):is(:active, [aria-expanded="true"])::before{ opacity:0 }
:is(.wg-key, .wg-round):active{ transform:translateY(1px) }
:is(.wg-primary, .wg-dark-key, .wg-key, .wg-round):is(:disabled, [aria-disabled="true"]){ cursor:default; transform:none; filter:none; color:var(--color-mu); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
:is(.wg-key, .wg-round):is(:disabled, [aria-disabled="true"])::before{ content:none }
```

## A key that copies

- The key says "Copy". The check and "Copied" come only when the text really is on the clipboard, and go after 3 seconds.
- Both labels lie in the same place, so the key keeps its width.
- If the browser refuses, the key stays as it is, the text itself is selected, and a line under it says so: "Your browser did not allow it. The text is selected: copy it yourself".
- The text stands beside it in a field that is `readonly`, so it can also be copied by hand.

```html
<div class="wg-field">
  <label class="wg-field-label" for="ref">Payment reference</label>
  <div class="wg-copy-row">
    <input class="wg-input" id="ref" readonly value="0142 8830 2617" aria-describedby="ref-note">
    <button type="button" class="wg-key wg-copy"><span>Copy</span><span aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4 5 8.9l4.6-5.6"/></svg>Copied</span></button>
  </div>
  <p class="wg-field-note" id="ref-note" role="status"><span>Goes with the payment, so it finds its invoice</span></p>
</div>
```

```css
.wg-copy-row{ display:flex; flex-wrap:wrap; gap:var(--space-2) }
.wg-copy-row .wg-input{ flex:1 1 160px; min-width:0; text-overflow:ellipsis }
.wg-copy{ border-radius:var(--radius-key) }
:is(.wg-copy, .wg-works){ display:inline-grid }
:is(.wg-copy, .wg-works) > span{ grid-area:1 / 1; display:inline-flex; align-items:center; justify-content:center; gap:var(--space-2) }
:is(.wg-copy, .wg-works) > [aria-hidden="true"]{ visibility:hidden }
```

```js
// rise() is in motion.md
function copies(key, field, note){
  const [ask, done] = key.children, text = note.querySelector('span'), help = text.textContent;
  let timer;
  const show = (copied, words) => {
    if ((done.getAttribute('aria-hidden') !== 'true') !== copied) { ask.setAttribute('aria-hidden', copied); done.setAttribute('aria-hidden', !copied); rise(copied ? done : ask); }
    if (text.textContent !== words) { text.textContent = words; rise(text); }
  };
  key.addEventListener('click', async () => {
    clearTimeout(timer);
    try { await navigator.clipboard.writeText(field.value); show(true, 'On your clipboard'); timer = setTimeout(show, 3000, false, help); }
    catch { show(false, 'Your browser did not allow it. The text is selected: copy it yourself'); field.focus(); field.setSelectionRange(0, field.value.length); }
  });
}
```

## A key that works for a while

- Any key whose action takes time: "Send", then "Sending" with a spinner, then "Sent" with a check, and after 3 seconds "Send" again. The words lie in the same place, so the key keeps its width.
- While it works a second press does nothing. It does not look disabled: it is busy.
- **When it fails** the first word comes back and a line beside the key, with a lamp in the accent (*Status* in `tables.md`), says what helps: "Not sent. Check your connection and try again".

```html
<button type="button" class="wg-primary wg-works" id="send"><span>Send invoice</span><span aria-hidden="true"><svg class="wg-icon wg-spinner" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5A4.5 4.5 0 1 1 1.5 6"/></svg>Sending</span><span aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4 5 8.9l4.6-5.6"/></svg>Sent</span></button>
<p class="wg-field-note" role="status"><span></span></p>
```

```css
.wg-field-note[role="status"]{ min-height:var(--leading-label) }
.wg-spinner{ animation:wg-turn 1s linear infinite }
@keyframes wg-turn{ to{ rotate:360deg } }
@media (prefers-reduced-motion: reduce){ .wg-spinner{ animation:none } }
```

```js
// task: does the work and gives a promise; failed: the words when it goes wrong; note: the line beside the key. rise() is in motion.md
function works(key, task, { note, failed }){
  const [ask, busy, done] = key.children, text = note.querySelector('span');
  let now = ask;
  const lamp = on => { note.classList.toggle('wg-status', on); if (on) note.dataset.status = 'attention'; else delete note.dataset.status; };
  const show = el => { now.setAttribute('aria-hidden', true); el.removeAttribute('aria-hidden'); now = el; rise(el); };
  key.addEventListener('click', async () => {
    if (now !== ask || key.getAttribute('aria-disabled') === 'true') return;
    lamp(false); text.textContent = ''; show(busy);
    try { await task(); show(done); setTimeout(show, 3000, ask); }
    catch { show(ask); lamp(true); text.textContent = failed; rise(text); }
  });
}
```

## Signal

- A sunk well of 80 px, with the button 8 px inside it (64 px). The button is the accent, top to bottom, with a 1 px highlight and a thin dark edge below. The icon is in `--color-on-accent`.
- On a view that already has its primary, such as a start key beside a form, it is the same button in ink: `wg-signal wg-signal-ink`.
- When pressed it sinks to 0.92 of its size and springs back, and a ring in the accent spreads once into the well.
- A short label below it (`wg-label` from `switches.md`) says what happens or what just happened. The button has the same words in its `aria-label`.

```html
<div class="wg-signal-stand">
  <button type="button" class="wg-signal" aria-label="Start the timer"><svg class="wg-icon" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l8.5-5.5z"/></svg></button>
  <span class="wg-label" aria-hidden="true">Start the timer</span>
</div>
```

```css
.wg-signal-stand{ display:grid; justify-items:center; gap:var(--space-2) }
.wg-signal{ position:relative; isolation:isolate; flex:none; display:grid; place-items:center; width:80px; height:80px; padding:0; border:0; border-radius:50%; cursor:pointer;
  color:var(--color-on-accent); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-signal::before, .wg-signal::after{ content:""; position:absolute; z-index:-1; inset:8px; border-radius:50% }
.wg-signal::before{ background:linear-gradient(180deg,color-mix(in srgb, var(--color-accent) 90%, var(--color-raise-a)),var(--color-accent));
  box-shadow:inset 0 -1px 0 color-mix(in srgb, var(--color-on-accent) 30%, transparent), var(--shadow-ink) }
.wg-signal::before, .wg-signal > .wg-icon{ transition:scale var(--duration-spring) var(--ease-spring) }
.wg-signal::after{ box-sizing:border-box; border:2px solid var(--color-accent); opacity:0; scale:1.25; transition:scale var(--duration-travel) var(--ease-travel), opacity var(--duration-travel) }
.wg-signal:active::before, .wg-signal:active > .wg-icon{ scale:.92; transition:scale var(--duration-press) }
.wg-signal:active::after{ opacity:1; scale:1; transition:none }
.wg-signal-ink{ color:var(--color-on-ink) }
.wg-signal-ink::before{ background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)); box-shadow:var(--shadow-ink) }
.wg-signal-ink::after{ border-color:var(--color-mu) }
.wg-signal:is(:disabled, [aria-disabled="true"]){ cursor:default; color:var(--color-mu) }
.wg-signal:is(:disabled, [aria-disabled="true"])::before{ scale:none; background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-signal:is(:disabled, [aria-disabled="true"])::after{ content:none }
```

## Voice

From the table in `sound-and-touch.md`: primary action for primary, dark key and signal; ordinary key for secondary and round keys. A busy button that finishes plays *Confirmed*; one that fails plays *Refused*.

## Never

- Two primary buttons, or a primary next to a signal in the accent.
- White text on the starter's orange: it fails contrast. On another accent, take dark or white, whichever reaches 4.5:1.
- A press that only changes colour.
- A round key without an `aria-label`.
- A spinner without a label that says what is happening, or a button that changes width while it works.
- The accent on a secondary button "for emphasis".
- "Copied" before it is.
