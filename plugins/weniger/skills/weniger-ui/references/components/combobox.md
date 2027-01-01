# Combobox

Part of Weniger UI. Read it with `controls.md` and `fields.md` when the user picks one from a list too long to look through: clients, cities, countries. For six to about fifteen options a select is enough (`fields.md`): on a phone it opens the phone's own list.

- A text field (`wg-input`) with a chevron at the end of the well. The label, the help text and the error are those of the text field. The help text says what can be typed: "Type a name or a city".
- **Opening:** a press on the field or on the chevron opens the whole list and selects the text, and a pick selects it again, so typing always replaces it. The list lies against the field, 4 px below it and as wide, or above it when there is no room below. It shows six and a half rows, so you see that it goes on; the rest scrolls inside it.
- **Typing** narrows the list from the first letter. Names that start with the letters come first, then names with a later word that starts with them, then the note, then the rest. Accents and capitals make no difference.
- **A row** is 44 px: a check before the chosen one, the name in `text`, and at most one note on the right in `label` that tells two like names apart.
- **Keyboard:** the arrow keys move and go round, Enter picks, Escape closes and brings back what was chosen. The focus stays in the field; `aria-activedescendant` names the row.
- **Leaving** the field without picking brings back the last choice. The field never holds a word that is not in the list.
- **Nothing found:** say it with what was typed: "No client or city with “zzz”". If the user may add one, that is the next row, an action: "Add “zzz”".
- A `role="status"`, hidden from sight, says how many are left.

```html
<div class="wg-field">
  <label class="wg-field-label" for="client">Client</label>
  <div class="wg-combo">
    <input class="wg-input" id="client" role="combobox" aria-expanded="false" aria-controls="client-list" aria-autocomplete="list" aria-describedby="client-note" autocomplete="off" spellcheck="false">
    <button type="button" tabindex="-1" aria-label="Show all clients"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></button>
    <div class="wg-combo-list" popover="manual" role="listbox" id="client-list" aria-label="Clients"></div>
    <template><div role="option"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.4 5 8.9l4.6-5.6"/></svg><span></span><small></small></div></template>
    <span class="wg-hidden" role="status"></span>
  </div>
  <p class="wg-field-note" id="client-note"><span>Type a name or a city</span></p>
</div>
```

```css
.wg-combo{ position:relative }
.wg-combo .wg-input{ padding-right:var(--space-12); text-overflow:ellipsis }
.wg-combo > button{ position:absolute; right:0; top:0; display:grid; place-items:center; width:44px; height:44px; padding:0; border:0; background:none; color:var(--color-fg); cursor:pointer }
.wg-combo-list{ position:fixed; inset:auto; box-sizing:border-box; margin:0; padding:var(--space-1); border:0; max-height:290px; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--color-mu) transparent;
  color:var(--color-fg); border-radius:var(--radius-card); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:var(--shadow-raise); transition:opacity var(--duration-fade) }
@starting-style{ .wg-combo-list:popover-open{ opacity:0 } }
.wg-combo-list [role="option"]{ display:flex; align-items:center; gap:var(--space-2); min-height:44px; padding:0 var(--space-3); cursor:pointer;
  border-radius:max(0px, calc(var(--radius-card) - var(--space-1)));
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-combo-list small{ margin-left:auto; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-combo-list .wg-icon{ visibility:hidden }
.wg-combo-list [aria-selected="true"] .wg-icon{ visibility:visible }
.wg-combo-list [data-active]{ background:var(--color-sunk-b) }
.wg-combo-list p{ margin:0; padding:var(--space-3); color:var(--color-mu); overflow-wrap:anywhere; font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-hidden{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
@media (forced-colors: active){ .wg-combo-list{ border:1px solid CanvasText } .wg-combo-list [data-active]{ outline:2px solid Highlight; outline-offset:-2px } }
```

```js
// options: [name, note] per row; chosen: a name or ''; none: the text when nothing is found; pick: called with the name
function combobox(el, options, { chosen = '', none, pick }){
  const input = el.querySelector('input'), arrow = el.querySelector('button'), list = el.querySelector('[role="listbox"]'), said = el.querySelector('[role="status"]');
  const { style } = list;
  const blank = el.querySelector('template').content.firstElementChild;
  let rows = [], at = -1;
  const { compare } = new Intl.Collator(undefined, { sensitivity: 'base' }); // accents and capitals make no difference
  const starts = (text, q) => compare(text.slice(0, q.length), q) === 0;
  const rank = ([name, note = ''], q) => {
    if (starts(name, q)) return 0;
    const inside = Array.from(name, (_, i) => i).filter(i => starts(name.slice(i), q));
    return inside.some(i => name.charAt(i - 1) === ' ') ? 1 : starts(note, q) ? 2 : inside.length ? 3 : 9;
  };
  const matching = text => {
    const q = text.trim().normalize();
    return q ? [0, 1, 2, 3].flatMap(place => options.filter(o => rank(o, q) === place)) : options;
  };
  const optionId = i => list.getAttribute('id') + '-' + i;
  const isOpen = () => list.matches(':popover-open');
  const place = () => {
    const f = input.getBoundingClientRect(), h = list.offsetHeight, below = innerHeight - f.bottom - 12;
    const y = h <= below || f.y < h + 12 ? f.bottom + 4 : f.y - 4 - h;
    style.setProperty('width', f.width + 'px');
    style.setProperty('left', f.left + 'px');
    style.setProperty('top', y + 'px');
  };
  const mark = i => {
    at = i;
    [...list.querySelectorAll('[role="option"]')].forEach((row, k) => { row.toggleAttribute('data-active', k === i); if (k === i) row.scrollIntoView({ block: 'nearest' }); });
    if (i < 0) input.removeAttribute('aria-activedescendant'); else input.setAttribute('aria-activedescendant', optionId(i));
  };
  const draw = text => {
    rows = matching(text);
    list.replaceChildren(...Array.from(rows, ([name, note = ''], i) => {
      const row = blank.cloneNode(true);
      row.setAttribute('id', optionId(i));
      row.setAttribute('aria-selected', name === chosen);
      row.children[1].textContent = name;
      row.children[2].textContent = note;
      return row;
    }));
    if (!rows.length) { const p = document.createElement('p'); p.textContent = none(text.trim()); list.append(p); }
    said.textContent = rows.length ? rows.length + ' found' : none(text.trim());
  };
  const open = text => {
    draw(text);
    if (!isOpen()) { list.showPopover(); input.setAttribute('aria-expanded', true); addEventListener('scroll', place, true); addEventListener('resize', place); }
    place();
    mark(text.trim() ? (rows.length ? 0 : -1) : rows.findIndex(([name]) => name === chosen));
  };
  const close = () => {
    if (!isOpen()) return;
    list.hidePopover(); input.setAttribute('aria-expanded', false); mark(-1);
    removeEventListener('scroll', place, true); removeEventListener('resize', place);
  };
  const selectAll = () => input.setSelectionRange(0, input.value.length);
  const take = i => { const [name] = rows[i]; chosen = input.value = name; close(); selectAll(); pick?.(chosen); };
  const all = () => { input.focus(); selectAll(); open(''); };
  input.value = chosen;
  input.addEventListener('pointerdown', () => { if (!isOpen()) input.setSelectionRange(0, 0); }); // a press on selected text would undo the selection the click makes
  input.addEventListener('click', () => { if (!isOpen()) all(); });
  input.addEventListener('input', () => open(input.value));
  input.addEventListener('blur', () => { close(); input.value = chosen; });
  input.addEventListener('keydown', e => {
    const n = rows.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!isOpen()) open(''); else if (n) mark(e.key === 'ArrowDown' ? (at + 1) % n : at < 1 ? n - 1 : at - 1); }
    else if (e.key === 'Enter' && isOpen()) { e.preventDefault(); if (at >= 0) take(at); }
    else if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(); input.value = chosen; selectAll(); }
  });
  arrow.addEventListener('pointerdown', e => { e.preventDefault(); if (isOpen()) close(); else all(); });
  arrow.addEventListener('click', e => { if (!e.detail && !isOpen()) all(); }); // a screen reader presses without a pointer
  list.addEventListener('pointerdown', e => e.preventDefault()); // the focus stays in the field
  list.addEventListener('pointermove', e => { const row = e.target.closest('[role="option"]'), i = row ? [...list.children].indexOf(row) : -1; if (row && i !== at && e.pointerType === 'mouse') mark(i); });
  list.addEventListener('click', e => { const row = e.target.closest('[role="option"]'); if (row) take([...list.children].indexOf(row)); });
}

combobox(document.querySelector('.wg-combo'), [
  ['Studio Maas', 'Maastricht'],
  ['Studio Vos', 'Amsterdam'],
  ['Zeil en Mast', 'Lelystad']
], { chosen: 'Studio Vos', none: text => 'No client or city with “' + text + '”' });
```

## Voice

*Something that opens* from `sound-and-touch.md` for the list, *Small choice* for a pick. Typing makes no sound.

## Never

- A combobox for five options: those are choice keys.
- A field that keeps a word that is not in the list, without saying so.
- An empty list without a word.
- A list that covers the field it belongs to.
