# Dialogs, drawers, menus and messages

Part of Weniger UI. Read it with `controls.md` when the work shows something on top of the page, or takes something away. Five kinds.

| Kind | For | Look |
|---|---|---|
| Dialog | One question or a short task that has to be finished first. | A resting tile in the middle, the page veiled behind it. |
| Drawer | A longer task that belongs to one thing on the page. | A resting tile along the side, from below on a phone. |
| Menu that opens | A few actions that belong to one thing. | A small resting tile against its key. |
| Message | What just happened, and a way back. | One dark line at the bottom of the page. |
| Hint | One or two lines about a word or a key, for who wants it. | A small dark card above its key. |

First ask if it has to lie on top. A form fits on the page, a detail in the row that opens, an explanation in the text beside the control. What lies on top is never a fourth depth level: it is the resting tile again, with an edge.

## Dialog

- A real `<dialog>`, opened with `showModal()`: the focus stays in it, Escape closes it, and the focus returns to the key that opened it.
- It has a title (`heading`) that names the question, the text in `reading`, and at most two actions. The name of the action is on the key: "Delete invoice", not "Yes".
- As wide as a column of text, 440 px. If it is higher than the window, its content scrolls, not the page.
- Actions stand at the bottom right, the one that goes on last. On a phone they stand under each other over the full width, the one that goes on first.
- **Something that cannot be undone:** say what goes, by name, and what stays. The key that does it is a dark key, not the accent, and "Cancel" has the focus first. If it can be undone, do not ask: do it and show a message with "Undo".
- One dialog at a time, and never one the user did not ask for.
- It comes in with a fade and 8 px of travel, and leaves with the fade alone.

```html
<dialog class="wg-dialog" aria-labelledby="del-title">
  <h2 id="del-title">Delete invoice 0142?</h2>
  <p>Studio Vos no longer sees it. The payments you noted stay.</p>
  <form method="dialog" class="wg-dialog-actions">
    <button class="wg-key" value="cancel" autofocus>Cancel</button>
    <button class="wg-dark-key" value="delete">Delete invoice</button>
  </form>
</dialog>
```

```css
.wg-dialog{ box-sizing:border-box; width:min(440px, calc(100% - var(--space-8))); max-height:calc(100% - var(--space-8)); overflow:auto;
  padding:var(--space-6); border:0; border-radius:var(--radius-tile); color:var(--color-fg);
  background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:var(--shadow-raise);
  opacity:0; transition:opacity var(--duration-fade), transform var(--duration-travel) var(--ease-travel), overlay var(--duration-fade) allow-discrete, display var(--duration-fade) allow-discrete }
.wg-dialog[open]{ opacity:1; transform:none }
@starting-style{ .wg-dialog[open]{ opacity:0; transform:translateY(8px) } }
.wg-dialog::backdrop{ background:color-mix(in srgb, var(--color-ground-b) 80%, transparent) }
.wg-dialog h2{ margin:0; font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading) }
.wg-dialog p{ margin:var(--space-2) 0 0; font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-dialog-actions{ display:flex; justify-content:flex-end; gap:var(--space-2); margin-top:var(--space-6) }
@media (max-width: 480px){ .wg-dialog-actions{ flex-direction:column-reverse } .wg-dialog-actions button{ justify-content:center } }
```

The keys are in `buttons.md`.

## Drawer

- For looking into one thing from a list, with a few fields, while the place on the page is kept. A single question is a dialog; a task of several steps is a page.
- A real `<dialog>` with `showModal()`, like the dialog: the focus stays in it and returns to the key that opened it.
- It stands along the right side, 400 px wide, 8 px from the edges of the window. On a phone it comes from below, as high as its content, and leaves at least 48 px of the page in sight.
- Three parts: a title in `heading` that names the thing, the content, which scrolls by itself, and a foot with the keys, which stays. In the foot "Close" and at most one action, a dark key.
- "Close" is a word in the foot, so there is no cross in the corner too. Escape and a press on the page beside it do the same.
- **What was typed stays** when it closes, and is there when the same thing opens again. Say so under the field.
- The focus goes to the title first, so a phone does not open its keyboard before the user has seen anything.
- It travels in from its side and back, without overshoot; the page behind it is veiled a little less than behind a dialog.

```html
<dialog class="wg-drawer" id="invoice" aria-labelledby="invoice-title">
  <div class="wg-drawer-head"><h2 id="invoice-title" tabindex="-1" autofocus>Invoice 0142</h2></div>
  <div class="wg-drawer-body">
    <div class="wg-field"><label class="wg-field-label" for="note">Note to the client (optional)</label><textarea class="wg-input" id="note" rows="4"></textarea><p class="wg-field-note"><span>What you type stays when you close this</span></p></div>
  </div>
  <div class="wg-drawer-foot"><button type="button" class="wg-key" data-close>Close</button><button type="button" class="wg-dark-key">Send reminder</button></div>
</dialog>
```

```css
.wg-drawer{ box-sizing:border-box; position:fixed; inset:var(--space-2) var(--space-2) var(--space-2) auto; width:min(400px, calc(100% - var(--space-4))); height:auto; max-width:none; max-height:none; margin:0; padding:0; border:0;
  overflow:hidden; border-radius:var(--radius-tile); color:var(--color-fg); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:var(--shadow-raise);
  transform:translateX(calc(100% + var(--space-4)));
  transition:transform var(--duration-travel) var(--ease-travel), overlay var(--duration-travel) allow-discrete, display var(--duration-travel) allow-discrete }
.wg-drawer[open]{ display:flex; flex-direction:column; transform:none }
@starting-style{ .wg-drawer[open]{ transform:translateX(calc(100% + var(--space-4))) } }
.wg-drawer::backdrop{ background:color-mix(in srgb, var(--color-ground-b) 60%, transparent); opacity:0; transition:opacity var(--duration-fade), overlay var(--duration-travel) allow-discrete, display var(--duration-travel) allow-discrete }
.wg-drawer[open]::backdrop{ opacity:1 }
@starting-style{ .wg-drawer[open]::backdrop{ opacity:0 } }
.wg-drawer-head{ padding:var(--space-6) var(--space-6) var(--space-3) }
.wg-drawer-head h2{ margin:0; outline:0; font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading) }
.wg-drawer-body{ flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; padding:var(--space-2) var(--space-6) var(--space-6) }
.wg-drawer-foot{ display:flex; justify-content:flex-end; gap:var(--space-2); padding:var(--space-4) var(--space-6); border-top:1px solid var(--color-line) }
@media (max-width: 600px){
  .wg-drawer{ inset:auto var(--space-2) var(--space-2); width:auto; max-height:calc(100% - var(--space-12)); transform:translateY(calc(100% + var(--space-4))) }
  @starting-style{ .wg-drawer[open]{ transform:translateY(calc(100% + var(--space-4))) } }
  .wg-drawer-foot > *{ flex:1; justify-content:center }
}
```

```js
function drawer(key, panel){
  key.setAttribute('aria-haspopup', 'dialog');
  key.setAttribute('aria-expanded', false);
  key.addEventListener('click', () => {
    panel.showModal(); key.setAttribute('aria-expanded', true);
    panel.addEventListener('close', () => key.setAttribute('aria-expanded', false), { once: true });
  });
}

// Once per panel. A press on the page beside it closes it; a drag that only ends there, such as selecting text, does not.
function drawerCloses(panel){
  const beside = ({ target, clientX, clientY }) => { const r = panel.getBoundingClientRect(); return target === panel && (clientX < r.left || clientX > r.right || clientY < r.y || clientY > r.bottom); };
  let began = false;
  panel.addEventListener('pointerdown', e => { began = beside(e); });
  panel.addEventListener('click', e => { if (e.target.closest('[data-close]') || (began && beside(e))) panel.close(); });
}
```

## Menu that opens

- The key has `aria-haspopup="menu"` and `aria-expanded`, and stays down while the menu is open.
- The menu opens against its key, 4 px below it, in line with the side where there is room, and above it when there is none below.
- Two to seven actions, 44 px each, in `text`. A verb first: "Send again". An action that is not possible now is `--color-mu` with `aria-disabled`, and stays in its place.
- What cannot be undone comes last, after a hairline.
- `role="menu"` with `role="menuitem"`. The arrow keys move and go round, Home and End jump, a letter goes to the item that starts with it. Tab, Escape and a press outside close it. If nothing else took the focus, it returns to the key.
- An action closes the menu first and puts the focus on the key, so a dialog that follows can give it back.
- A choice between values is a select (`fields.md`), not a menu.
- It uses the `popover` attribute, so no frame around it, such as a table, cuts it off. The browser does not place it: the script below does.

```html
<button type="button" class="wg-key" popovertarget="m1" aria-haspopup="menu" aria-expanded="false">Actions</button>
<div class="wg-pop-menu" popover role="menu" id="m1" aria-label="Actions">
  <button type="button" role="menuitem" tabindex="-1">Send again</button>
  <button type="button" role="menuitem" tabindex="-1">Copy link</button>
  <hr>
  <button type="button" role="menuitem" tabindex="-1">Delete invoice</button>
</div>
```

```css
.wg-pop-menu{ position:fixed; inset:auto; margin:0; border:0; color:var(--color-fg); box-sizing:border-box; min-width:200px; padding:var(--space-1);
  border-radius:var(--radius-card); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:var(--shadow-raise);
  transition:opacity var(--duration-fade) }
@starting-style{ .wg-pop-menu:popover-open{ opacity:0 } }
.wg-pop-menu [role="menuitem"]{ display:flex; align-items:center; width:100%; min-height:44px; padding:0 var(--space-3); border:0; background:none; cursor:pointer; text-align:left;
  border-radius:max(0px, calc(var(--radius-card) - var(--space-1))); color:var(--color-fg);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-pop-menu [role="menuitem"]:is(:hover, :focus){ background:var(--color-sunk-b) }
.wg-pop-menu [role="menuitem"]:focus-visible{ outline-offset:-2px }
.wg-pop-menu [aria-disabled="true"]{ color:var(--color-mu); cursor:default }
.wg-pop-menu hr{ height:1px; margin:var(--space-1) var(--space-3); border:0; background:var(--color-line) }
```

```js
// Places what opens against its key, keeps aria-expanded right and gives the focus back.
// first: the part that gets the focus when it opens.
function opens(key, pop, first){
  const { style } = pop;
  const place = () => {
    const k = key.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, W = document.documentElement.clientWidth, H = innerHeight;
    const x = k.left + w <= W - 8 ? k.left : k.right - w;
    const y = k.bottom + 4 + h <= H - 8 ? k.bottom + 4 : k.y - 4 - h;
    style.setProperty('left', Math.max(8, Math.min(x, W - w - 8)) + 'px');
    style.setProperty('top', Math.max(8, Math.min(y, H - h - 8)) + 'px');
  };
  pop.addEventListener('toggle', e => {
    const open = e.newState === 'open';
    key.setAttribute('aria-expanded', open);
    const on = open ? addEventListener : removeEventListener;
    on('scroll', place, true); on('resize', place);
    if (open) { place(); first()?.focus({ preventScroll: true }); }
    else if (document.activeElement === document.body) key.focus();
  });
}

function menu(key, pop){
  const items = [...pop.querySelectorAll('[role="menuitem"]')];
  opens(key, pop, () => items[0]);
  key.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); pop.showPopover(); } });
  pop.addEventListener('keydown', e => {
    const i = items.indexOf(document.activeElement), n = items.length;
    let to = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (e.key === 'Tab') { pop.hidePopover(); key.focus(); return; }
    if (to === undefined && e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey) {
      const step = items.findIndex((_, s) => items[(i + 1 + s) % n].textContent.trim().toLowerCase().startsWith(e.key.toLowerCase()));
      if (step >= 0) to = (i + 1 + step) % n;
    }
    if (to !== undefined) { e.preventDefault(); items[to].focus(); }
  });
  pop.addEventListener('click', e => {
    const item = e.target.closest('[role="menuitem"]');
    if (item && item.getAttribute('aria-disabled') !== 'true') { pop.hidePopover(); key.focus(); }
  });
}
```

## Message

- One line that says what happened, in the past: "Invoice sent". With one action at most: "Undo". A green lamp in front of it (*Status* in `tables.md`) confirms it.
- It has one fixed place, at the bottom of the page. Leave 80 px free at the end of the page, so every control can scroll clear of it. A new message takes the place of the old one.
- It stays at least 6 seconds, 10 with an action, and longer while the pointer or the focus is on it. Whatever it offers can also be reached elsewhere.
- `role="status"` on a frame that is always on the page; only the text comes and goes.
- What went wrong with one thing is said at that thing (`fields.md`, `tables.md`), not in a message that goes away.

```html
<div class="wg-message-place" role="status">
  <div class="wg-message"><span class="wg-status" data-status="ok">Invoice sent</span><button type="button">Undo</button></div>
</div>
```

```css
.wg-message-place{ position:fixed; z-index:2; left:var(--space-4); right:var(--space-4); bottom:var(--space-4); display:flex; justify-content:center; pointer-events:none }
.wg-message{ display:flex; align-items:center; gap:var(--space-4); min-height:44px; padding:0 var(--space-4); pointer-events:auto;
  border-radius:var(--radius-pill); color:var(--color-on-ink); background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)); box-shadow:var(--shadow-ink);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text); transition:opacity var(--duration-fade) }
@starting-style{ .wg-message{ opacity:0 } }
.wg-message .wg-status[data-status]{ color:inherit }
.wg-message button{ min-width:44px; min-height:44px; padding:0; border:0; background:none; color:inherit; font:inherit; cursor:pointer; text-decoration:underline; text-underline-offset:4px }
.wg-message button:focus-visible{ outline-color:currentColor }
```

## Undo in the same place

What takes a row away can offer the way back on the key that did it. The eye is already there, and no message has to cross the page. Use it for a row in a list. When the thing leaves the view at once, "Undo" stands in the message.

- It happens at once. The row stays 10 seconds where it is: the name in `--color-mu`, the note says "Archived", and the same key now reads "Undo". The key keeps its width.
- A line of 2 px under the word, in the accent, runs out in that time. With reduced motion it stands still. It is never the only sign: the word says it.
- After that the row closes and the rows below move up. If the focus was in it, it goes to the key in the next row, or the one before it.
- Once the row is gone the thing can still be reached elsewhere, such as in the archive. Something that is gone for good asks first, with a dialog.

```html
<ul class="wg-list">
  <li><span class="wg-list-text"><span>Studio Vos</span><span class="wg-list-note">Paid 3 May</span></span><button type="button" class="wg-key wg-undo" aria-label="Archive Studio Vos"><span>Archive</span></button></li>
</ul>
<span class="wg-hidden" role="status" id="archived"></span>
```

```css
.wg-undo{ min-width:88px }
.wg-undo::after{ content:""; position:absolute; left:calc(50% - 16px); bottom:6px; width:32px; height:2px; background:var(--color-accent); transform-origin:0 50%; opacity:0 }
.wg-undo[data-undo]::after{ opacity:1 }
.wg-list li{ overflow:clip; overflow-clip-margin:12px }
.wg-list li:has([data-undo]) .wg-list-text{ color:var(--color-mu) }
```

```js
// does: runs when the key is pressed; back: runs on "Undo"; said: the status that is read aloud; empty: runs when the last row has gone
function undoable(key, { name, does, back, said, empty, time = 10000 }){
  const row = key.closest('li'), word = key.querySelector('span'), note = row.querySelector('.wg-list-note'), was = note.textContent;
  let timer = null, line = null, gone = false;
  const show = (undo, text) => {
    key.toggleAttribute('data-undo', undo);
    word.textContent = undo ? 'Undo' : 'Archive'; rise(word);
    note.textContent = undo ? 'Archived' : was; rise(note);
    key.setAttribute('aria-label', (undo ? 'Undo, archive ' : 'Archive ') + name);
    said.textContent = text;
  };
  const leave = () => {
    gone = true;
    const had = row.contains(document.activeElement), next = row.nextElementSibling || row.previousElementSibling;
    if (had) next?.querySelector('button').focus({ preventScroll: true });
    row.animate([{ height: row.offsetHeight + 'px', minHeight: 0, opacity: 1 }, { height: 0, minHeight: 0, opacity: 0 }], { ...travel(), fill: 'forwards' }).onfinish = () => { row.remove(); if (!next) empty?.(had); };
  };
  key.addEventListener('click', () => {
    if (gone) return;
    if (timer) { clearTimeout(timer); timer = null; line?.cancel(); back(); show(false, name + ' is back'); return; }
    does(); show(true, name + ' archived');
    if (!calm.matches) line = key.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: time, fill: 'forwards', pseudoElement: '::after' });
    timer = setTimeout(leave, time);
  });
}
```

`rise()`, `travel()` and `calm` are in *From a script* in `motion.md`, the list and `wg-hidden` in `tables.md`.

## Where the focus goes

- After a row or a file is deleted: to the same key in the next row, or the one before it. If none is left, to the title of the list.
- After "Undo": to what came back.
- After a dialog that changed nothing: to the key that opened it.

## Hint

- First try the words themselves: a better label needs no hint. Never hide in a hint what someone needs to go on.
- It hangs on a round key with an "i", beside the word it explains. A press opens it and a press closes it; so do Escape, a press beside it and moving on with the keyboard. A pointer that only passes gets nothing.
- Two lines at most, in `label`, dark ink, 240 px at its widest. Text only: something to press belongs in a dialog.
- It stands 8 px above its key, or under it where there is no room, and stays 8 px from the edge of the window. The small point stays at the key.
- It comes with a fade and 4 px of travel, and goes with the fade. While it is open its key stays down.

```html
<span class="wg-hint" id="vat">
  <button type="button" class="wg-round" aria-label="About VAT" aria-expanded="false" aria-controls="vat-hint"><svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 7.5V12M8 4v.01"/></svg></button>
  <span class="wg-hint-card" id="vat-hint">Clients outside the EU pay no VAT. We leave it out for them.</span>
  <span class="wg-hidden" role="status"></span>
</span>
```

```css
.wg-hint{ position:relative; display:inline-flex }
.wg-hint-card{ display:none; position:absolute; z-index:5; left:calc(50% + var(--shift, 0px)); bottom:calc(100% + var(--space-2)); box-sizing:border-box; width:max-content; max-width:min(240px, calc(100vw - var(--space-4))); padding:var(--space-2) var(--space-3); border-radius:var(--radius-key); text-align:center; text-wrap:balance; white-space:normal;
  color:var(--color-on-ink); background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)); box-shadow:var(--shadow-ink); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label);
  transform:translate(-50%, 4px); opacity:0; transition:opacity var(--duration-fade), transform var(--duration-travel) var(--ease-travel), display var(--duration-fade) allow-discrete }
.wg-hint[data-open] .wg-hint-card{ display:block; transform:translate(-50%, 0); opacity:1 }
@starting-style{ .wg-hint[data-open] .wg-hint-card{ transform:translate(-50%, 4px); opacity:0 } }
.wg-hint-card::after{ content:""; position:absolute; z-index:-1; left:calc(50% - var(--shift, 0px) - 5px); bottom:-3px; width:10px; height:10px; background:var(--color-ink-b); transform:rotate(45deg) }
.wg-hint[data-under] .wg-hint-card{ top:calc(100% + var(--space-2)); bottom:auto }
.wg-hint[data-under] .wg-hint-card::after{ bottom:auto; top:-3px; background:var(--color-ink-a) }
@media (forced-colors: active){ .wg-hint-card{ border:1px solid CanvasText } .wg-hint-card::after{ content:none } }
```

```js
function hint(el){
  const key = el.querySelector('button'), card = el.querySelector('.wg-hint-card'), said = el.querySelector('[role="status"]');
  const isOpen = () => 'open' in el.dataset;
  const close = () => { delete el.dataset.open; key.setAttribute('aria-expanded', false); said.textContent = ''; };
  const open = () => {
    el.dataset.open = ''; // first, so the card has a size
    const k = key.getBoundingClientRect(), half = card.offsetWidth / 2, middle = k.x + k.width / 2, wide = document.documentElement.clientWidth;
    el.style.setProperty('--shift', Math.max(8 - middle + half, Math.min(0, wide - 8 - middle - half)) + 'px');
    el.toggleAttribute('data-under', k.y < card.offsetHeight + 16);
    key.setAttribute('aria-expanded', true); said.textContent = card.textContent;
  };
  key.addEventListener('click', () => isOpen() ? close() : open());
  key.addEventListener('blur', close);
  document.addEventListener('pointerdown', e => { if (isOpen() && !el.contains(e.target)) close(); });
  key.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); e.preventDefault(); close(); } });
}
```

## Voice

*Something that opens* from `sound-and-touch.md` for a dialog, a drawer, a menu and a hint, *Ordinary key* for "Undo" on a key, *Confirmed* for a message that something worked.

## Never

- A tip that floats up when the pointer passes. Put the words where they are needed, behind a key that opens them (*Hint*), or in an `aria-label` when the sign is known to everyone.
- A dialog on top of a dialog, or one that opens by itself.
- "Are you sure?" with "Yes" and "No".
- Blur or glass behind it.
- A cross as the only way out.
- A drawer over a drawer, or one with a grip that cannot be dragged.
- An "Undo" that runs out for something that cannot be reached any other way.
