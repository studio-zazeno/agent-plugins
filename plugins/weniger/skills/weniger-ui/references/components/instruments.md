# Instruments

Part of Weniger UI. Read it with `controls.md` when a value is set by turning, reading a scale or pointing at a place, instead of by typing. Four kinds. An instrument earns its room only when the place of the value says something; otherwise a slider, a select or choice keys do the same in less space.

| Kind | For | Look |
|---|---|---|
| Dial | One from three to seven options that have an order. | A raised knob in a sunk well, a scale around it. |
| Ruler | One value on a scale that is read like a measure. | A sunk strip with lines, numbers and one needle. |
| Keypad | A short code, entered where there may be no keyboard. | Twelve round keys under a sunk window. |
| Pad | Two values at once, where the corner they land in has a name. | A sunk field with one raised puck. |

One instrument per view is a focus; three are a dashboard nobody reads.

## Dial

- A radio group underneath: every option is a stop of 44 px on the arc, and the arrow keys are those of the group.
- The knob is 152 px, raised, in a well of 168 px. The light comes from above and stays there: only the pointer turns, in the accent.
- The chosen name stands under the dial in `heading`. The first and the last name stand at the ends of the scale, so it is clear from what to what before anyone turns.
- Turn it, press a stop, or press the knob for the next one. Under a hand the pointer follows the hand; let go, it settles on the stop.
- The focus is on a stop, the ring goes around the knob.

```html
<fieldset class="wg-dial" id="tone">
  <legend>Tone</legend>
  <label><input type="radio" name="tone" value="calm"><span>Calm</span></label>
  <label><input type="radio" name="tone" value="neutral" checked><span>Neutral</span></label>
  <label><input type="radio" name="tone" value="firm"><span>Firm</span></label>
  <label><input type="radio" name="tone" value="strict"><span>Strict</span></label>
  <span class="wg-dial-well" aria-hidden="true"><i class="wg-dial-knob"></i><i class="wg-dial-pointer"></i><b></b><b></b></span>
</fieldset>
```

```css
.wg-dial{ --arc:240deg; position:relative; width:212px; height:calc(248px + var(--leading-heading)); margin:0 auto; padding:0; border:0; color:var(--color-fg) }
.wg-dial legend{ float:left; /* so the dial starts at its top */ width:100%; height:16px; padding:0; text-align:center; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-dial label{ --turn:calc(var(--n, 0) / var(--of, 1) * var(--arc) - var(--arc) / 2); --x:calc(sin(var(--turn)) * 99px); --y:calc(cos(var(--turn)) * -99px);
  position:absolute; left:calc(84px + var(--x)); top:calc(108px + var(--y)); width:44px; height:44px; cursor:pointer }
.wg-dial input{ position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:inherit }
.wg-dial label::before{ content:""; position:absolute; left:21px; top:17px; width:2px; height:10px; background:color-mix(in srgb, var(--color-mu) 85%, transparent); transform:rotate(var(--turn)); transition:background-color var(--duration-fade) }
.wg-dial label:has(:checked)::before{ background:var(--color-accent-ink) }
.wg-dial label > span{ position:absolute; left:calc(22px - var(--x)); top:calc(140px - var(--y)); transform:translate(-50%, 4px); opacity:0; white-space:nowrap; pointer-events:none;
  font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading); transition:transform var(--duration-fade) }
.wg-dial label:has(:checked) > span{ transform:translate(-50%, 0); opacity:1; transition:transform var(--duration-fade), opacity var(--duration-fade) }
.wg-dial-well{ position:absolute; left:22px; top:46px; width:168px; height:168px; border-radius:50%; background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-dial-knob, .wg-dial-pointer{ position:absolute; inset:8px; border-radius:50% }
.wg-dial-knob{ touch-action:none; cursor:grab; background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise), var(--shadow-ink) }
.wg-dial-knob::after{ content:""; position:absolute; inset:44px; border-radius:50%; background:linear-gradient(180deg,var(--color-rest-b),var(--color-raise-b)); box-shadow:var(--shadow-sunk) }
.wg-dial-knob:active{ cursor:grabbing }
.wg-dial-pointer{ pointer-events:none; transform:rotate(var(--hand, 0deg)); transition:transform var(--duration-travel) var(--ease-travel) }
.wg-dial[data-turned] .wg-dial-pointer{ transition:none }
.wg-dial-pointer::before{ content:""; position:absolute; left:calc(50% - 2px); top:12px; width:4px; height:20px; border-radius:calc(var(--radius-key) / 6); background:var(--color-accent) }
.wg-dial-well b{ position:absolute; top:148px; left:0; transform:translateX(-50%); white-space:nowrap; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-dial-well b:last-child{ left:100% }
.wg-dial:has(:focus-visible) .wg-dial-knob{ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-dial:disabled :is(label, .wg-dial-knob){ cursor:default }
.wg-dial:disabled{ color:var(--color-mu) }
.wg-dial:disabled .wg-dial-knob{ background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-dial:disabled .wg-dial-pointer::before, .wg-dial:disabled label:has(:checked)::before{ background:var(--color-mu) }
@media (forced-colors: active){
  .wg-dial-well, .wg-dial-knob{ border:1px solid CanvasText }
  .wg-dial label::before, .wg-dial-pointer::before{ forced-color-adjust:none; background:CanvasText }
}
```

```js
function dial(el){
  const stops = [...el.querySelectorAll('input')], knob = el.querySelector('.wg-dial-knob'), ends = el.querySelectorAll('.wg-dial-well b');
  const names = stops.map(s => s.parentElement.textContent.trim()), last = stops.length - 1;
  el.style.setProperty('--of', last);
  stops.forEach((s, i) => s.parentElement.style.setProperty('--n', i));
  ends[0].textContent = names[0]; ends[1].textContent = names[last];
  const at = () => stops.findIndex(s => s.checked), hand = deg => el.style.setProperty('--hand', deg + 'deg');
  const rest = () => hand(at() / last * 240 - 120);
  const choose = i => { if (i !== at()) stops[i].click(); };
  let from = null;
  const letGo = () => { from = null; delete el.dataset.turned; rest(); };
  el.addEventListener('change', () => { if (!('turned' in el.dataset)) rest(); });
  knob.addEventListener('pointerdown', e => {
    if (e.button || el.disabled) return;
    e.preventDefault(); knob.setPointerCapture(e.pointerId); from = [e.clientX, e.clientY];
  });
  knob.addEventListener('pointermove', e => {
    if (!from || !('turned' in el.dataset) && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 4) return;
    const b = knob.getBoundingClientRect();
    const deg = Math.max(-120, Math.min(120, Math.atan2(e.clientX - b.x - b.width / 2, b.y + b.height / 2 - e.clientY) * 180 / Math.PI));
    el.dataset.turned = ''; hand(deg); choose(Math.round((deg + 120) / 240 * last));
  });
  knob.addEventListener('pointerup', () => {
    if (!from) return;
    if (!('turned' in el.dataset)) choose((at() + 1) % stops.length);
    letGo(); stops[at()].focus({ preventScroll: true });
  });
  knob.addEventListener('pointercancel', letGo);
  rest();
}
```

## Ruler

- A real `<input type="range">`, unseen over the whole strip. The strip is 60 px high, a line per step and a long one at every number.
- One needle, in `--color-accent-ink`, hangs from the top edge. The number it stands at turns `--color-fg`, and the value stands at the top right with its unit.
- Up to about 65 lines, and five to seven numbers. More steps than that is a slider or a field.
- The needle eases to its place after a press or a key, and follows the finger at once while dragging. It never overshoots: it lives in a scale.

```html
<div class="wg-ruler" id="days" style="--steps:30; --every:10">
  <div class="wg-slider-head"><label for="days-in">Remind after</label><output for="days-in">7 days</output></div>
  <div class="wg-ruler-strip">
    <input type="range" id="days-in" min="0" max="30" step="1" value="7">
    <span class="wg-ruler-lines" aria-hidden="true"></span><span class="wg-ruler-needle" aria-hidden="true"></span>
  </div>
</div>
```

```css
.wg-ruler{ display:grid; gap:var(--space-2); width:100%; color:var(--color-fg); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-ruler-strip{ position:relative; height:60px; border-radius:var(--radius-key); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-ruler-strip input{ appearance:none; position:absolute; z-index:1; left:8px; top:0; width:calc(100% - 16px); height:100%; margin:0; opacity:0; cursor:ew-resize; touch-action:pan-y }
.wg-ruler-strip input::-webkit-slider-thumb{ appearance:none; width:24px; height:60px }
.wg-ruler-strip input::-moz-range-thumb{ width:24px; height:60px; border:0 }
.wg-ruler-lines, .wg-ruler-needle{ position:absolute; top:0; left:20px; right:20px; pointer-events:none }
.wg-ruler-lines{ height:100%; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label); font-variant-numeric:tabular-nums }
.wg-ruler-lines::before, .wg-ruler-lines::after{ content:""; position:absolute; top:0; left:0; right:-1px; height:8px; --gap:calc((100% - 1px) / var(--steps));
  background:repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px var(--gap)); opacity:.45 }
.wg-ruler-lines::after{ --gap:calc((100% - 1px) / var(--steps) * var(--every)); height:16px; opacity:.85 }
.wg-ruler-lines b{ position:absolute; bottom:8px; left:calc(var(--p, 0) * 100%); transform:translateX(-50%); font-weight:inherit; transition:color var(--duration-fade) }
.wg-ruler-lines [data-now]{ color:var(--color-fg) }
.wg-ruler-needle{ height:28px; container-type:inline-size }
.wg-ruler-needle::before{ content:""; position:absolute; left:-1px; top:0; width:2px; height:100%; background:var(--color-accent-ink); translate:calc(var(--at, 0) * 100cqw); transition:translate var(--duration-travel) var(--ease-travel) }
.wg-ruler[data-drag] .wg-ruler-needle::before{ transition-duration:0s }
.wg-ruler-strip:has(:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-ruler:has(:disabled){ color:var(--color-mu) }
.wg-ruler input:disabled{ cursor:default }
.wg-ruler-strip:has(:disabled){ background:none; box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-ruler input:disabled ~ .wg-ruler-needle::before{ background:var(--color-mu) }
@media (forced-colors: active){
  .wg-ruler-strip{ border:1px solid CanvasText }
  .wg-ruler-lines::before, .wg-ruler-lines::after, .wg-ruler-needle::before{ forced-color-adjust:none }
  .wg-ruler-needle::before{ background:Highlight }
}
```

`wg-slider-head` is in `numbers.md`.

```js
// say: turns the number into words, with its unit
function ruler(el, say){
  const input = el.querySelector('input'), out = el.querySelector('output'), lines = el.querySelector('.wg-ruler-lines'), css = getComputedStyle(el);
  const min = +input.min, max = +input.max, steps = +css.getPropertyValue('--steps'), every = +css.getPropertyValue('--every');
  for (let i = 0; i <= steps; i += every) {
    const b = document.createElement('b');
    b.textContent = min + i * (max - min) / steps; b.style.setProperty('--p', i / steps); lines.append(b);
  }
  const show = () => {
    el.style.setProperty('--at', (input.value - min) / (max - min));
    out.textContent = say(+input.value); input.setAttribute('aria-valuetext', out.textContent);
    for (const b of lines.children) b.toggleAttribute('data-now', b.textContent === input.value);
  };
  let from = null;
  input.addEventListener('pointerdown', e => { from = e.clientX; });
  input.addEventListener('pointermove', e => { if (from !== null && Math.abs(e.clientX - from) > 3) el.dataset.drag = ''; });
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { from = null; delete el.dataset.drag; });
  input.addEventListener('input', show); show();
}

ruler(document.querySelector('#days'), v => v === 1 ? '1 day' : v + ' days');
```

## Keypad

- For a door, a till or a shared screen. On a page where people type, use the code field in `fields.md`: it takes the code from the phone.
- Twelve keys of 56 px with 8 px between them: the digits raised, "Clear" and "Take back" flat, because they undo.
- A sunk window above shows a dot per digit, never the digit. A status under the label, on a line of its own so no key ever moves, says the state in a word: "Locked", "Not this code", "Open".
- With the focus anywhere on the keypad, the digits, Backspace and Escape of a real keyboard work too.
- The last digit sends the code. **Wrong:** the window shakes once, 7 px and dying out, the word says so, and the dots go. The next digit does not wait for that. **Right:** a green lamp and the word; the keys rest.
- **No answer:** it says so in the same place, and the dots go. Nobody has to guess if the code was wrong.
- After too many tries, say how long to wait. The code itself is checked on the server, never in the page.

```html
<div class="wg-keypad" id="door" role="group" aria-labelledby="door-label">
  <div class="wg-keypad-head"><span class="wg-field-label" id="door-label">Door code</span><span class="wg-label wg-status"><span>Locked</span></span></div>
  <div class="wg-keypad-window" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="wg-keypad-keys">
    <button type="button">1</button><button type="button">2</button><button type="button">3</button>
    <button type="button">4</button><button type="button">5</button><button type="button">6</button>
    <button type="button">7</button><button type="button">8</button><button type="button">9</button>
    <button type="button" data-key="clear" aria-label="Clear">C</button><button type="button">0</button>
    <button type="button" data-key="back" aria-label="Take back the last digit"><svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4"/></svg></button>
  </div>
  <span class="wg-hidden" role="status"></span>
</div>
```

```css
.wg-keypad{ display:grid; gap:var(--space-3); width:184px; color:var(--color-fg) }
.wg-keypad-head{ display:grid; gap:var(--space-1); overflow-wrap:anywhere }
.wg-keypad-head [data-status="ok"]{ color:var(--color-fg) }
.wg-keypad-window{ display:flex; align-items:center; justify-content:center; gap:var(--space-4); height:44px; border-radius:var(--radius-key); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-keypad-window i{ box-sizing:border-box; width:12px; height:12px; border:1px solid color-mix(in srgb, var(--color-mu) 72%, transparent); border-radius:50% }
.wg-keypad-window i::before{ content:""; display:block; width:12px; height:12px; margin:-1px; border-radius:50%; background:var(--color-fg); scale:0; transition:scale var(--duration-press) }
.wg-keypad-window [data-in]::before{ scale:1; transition:scale var(--duration-spring) var(--ease-spring) }
.wg-keypad-keys{ display:grid; grid-template-columns:repeat(3, 56px); justify-content:center; gap:var(--space-2) }
.wg-keypad-keys button{ position:relative; isolation:isolate; display:grid; place-items:center; width:56px; height:56px; padding:0; border:0; border-radius:50%; cursor:pointer; touch-action:manipulation; user-select:none; -webkit-user-select:none;
  color:var(--color-fg); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk);
  font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading); font-variant-numeric:tabular-nums; transition:transform var(--duration-press) }
.wg-keypad-keys button::before{ content:""; position:absolute; z-index:-1; inset:0; border-radius:inherit; background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:opacity var(--duration-press) }
.wg-keypad-keys button:is(:active, [data-down])::before{ opacity:0 }
.wg-keypad-keys button:is(:active, [data-down]){ transform:translateY(1px) }
.wg-keypad-keys button[data-key]{ color:var(--color-mu); background:none; box-shadow:none }
.wg-keypad-keys button[data-key]::before{ background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk); opacity:0 }
.wg-keypad-keys button[data-key]:is(:active, [data-down])::before{ opacity:1 }
.wg-keypad-keys button[aria-disabled="true"]{ cursor:default; transform:none; color:var(--color-mu); background:none; box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-keypad-keys button[aria-disabled="true"]::before{ content:none }
@media (forced-colors: active){ .wg-keypad-window{ border:1px solid CanvasText } .wg-keypad-window i::before{ forced-color-adjust:none; background:CanvasText } .wg-keypad-keys button{ border:1px solid ButtonText } .wg-keypad-keys button[aria-disabled="true"]{ border-color:GrayText; color:GrayText } }
```

```js
// check: gets the code and answers, now or later, with true or false. calm and rise() are in motion.md.
function keypad(el, check, { rest, wrong, right, failed }){
  const box = el.querySelector('.wg-keypad-window'), dots = [...box.children], keys = [...el.querySelectorAll('button')];
  const lamp = el.querySelector('.wg-status'), word = lamp.firstElementChild, said = el.querySelector('[role="status"]');
  let code = '', busy = false, settle = null;
  const show = () => dots.forEach((d, i) => d.toggleAttribute('data-in', i < code.length));
  const say = (text, status = '') => {
    if (word.textContent !== text) { word.textContent = text; rise(word); }
    if (status) lamp.dataset.status = status; else delete lamp.dataset.status;
  };
  const press = async key => {
    if (busy) return;
    settle?.();
    if (key === 'clear') code = ''; else if (key === 'back') code = code.slice(0, -1); else code += key;
    show(); said.textContent = code.length + ' of ' + dots.length + ' digits';
    if (code.length < dots.length) { if (code) say(rest); return; }
    busy = true;
    const good = await Promise.resolve(code).then(check).catch(() => null), no = good === null ? failed : wrong;
    said.textContent = good ? right : no;
    if (good) { say(right, 'ok'); keys.forEach(k => k.setAttribute('aria-disabled', true)); return; } // it stays busy: this is done
    say(no, 'attention');
    code = ''; busy = false; // the dots stay for a moment, but who types on starts again at once
    const shake = good !== null && !calm.matches && box.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: 'translateX(' + x + 'px)' })), { duration: 380, easing: 'ease-out' });
    const wait = setTimeout(() => settle(), shake ? 580 : 200);
    settle = () => { clearTimeout(wait); if (shake) shake.cancel(); settle = null; show(); };
  };
  const of = k => k.dataset.key || k.textContent;
  keys.forEach(k => k.addEventListener('click', () => press(of(k))));
  el.addEventListener('keydown', e => {
    const key = { Backspace: 'back', Escape: 'clear' }[e.key] || (/^[0-9]$/.test(e.key) ? e.key : '');
    if (!key || e.ctrlKey || e.metaKey || e.altKey || key === 'clear' && !code) return; // nothing to clear: Escape is the page's
    e.preventDefault();
    const k = keys.find(k => of(k) === key);
    k.dataset.down = ''; setTimeout(() => delete k.dataset.down, 120);
    press(key);
  });
}
```

`wg-status` is in `tables.md`, `wg-hidden` in `numbers.md`, `wg-label` in `switches.md`.

## Pad

- For two values that belong together, such as effort and impact, where each quarter has a name. Two values that only stand beside each other are two sliders.
- Two real range inputs underneath, one per direction, each with its own label. With either in focus, left and right move across and up and down move up; Shift takes a step of 25.
- The name of the quarter stands at the top right and rises in when it changes. The two directions are named under the pad, with an arrow.
- The middle lines are borders, not places: the puck keeps clear of them and steps over, so it always lies in a quarter.
- The puck is 24 px, raised, with a dot of 6 px in the accent. Under a finger it follows at once.

```html
<div class="wg-pad" id="idea">
  <div class="wg-slider-head"><span id="idea-label">Shared inbox</span><output>Quick win</output></div>
  <div class="wg-pad-field" role="group" aria-labelledby="idea-label">
    <input type="range" min="0" max="100" step="5" value="25" aria-label="Effort">
    <input type="range" min="0" max="100" step="5" value="75" aria-label="Impact">
    <span class="wg-pad-place" aria-hidden="true"><i></i><b></b></span>
  </div>
  <div class="wg-pad-ways wg-label" aria-hidden="true"><span>↑ Impact</span><span>Effort →</span></div>
</div>
```

```css
.wg-pad{ display:grid; gap:var(--space-2); width:100%; color:var(--color-fg); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-pad-field{ position:relative; height:176px; border-radius:var(--radius-key); overflow:hidden; cursor:crosshair; touch-action:none; user-select:none; -webkit-user-select:none; background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-pad-field input{ position:absolute; left:0; bottom:0; width:1px; height:1px; margin:0; opacity:0; pointer-events:none }
.wg-pad-field::before{ content:""; position:absolute; inset:0; background:linear-gradient(var(--color-line),var(--color-line)) 50% 0 / 1px 100% no-repeat, linear-gradient(var(--color-line),var(--color-line)) 0 50% / 100% 1px no-repeat }
.wg-pad-place{ position:absolute; inset:16px; container-type:size; pointer-events:none }
.wg-pad-place i{ position:absolute; inset:-12.5%; background:radial-gradient(circle, color-mix(in srgb, var(--color-mu) 60%, transparent) 1.25px, transparent 1.75px) 0 0 / 20% 20% }
.wg-pad-place b{ position:absolute; left:-12px; top:-12px; display:grid; place-items:center; width:24px; height:24px; border-radius:var(--radius-key); background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise);
  translate:calc(var(--x, .5) * 100cqw) calc((1 - var(--y, .5)) * 100cqh); transition:translate var(--duration-travel) var(--ease-travel) }
.wg-pad-place b::before{ content:""; width:6px; height:6px; border-radius:50%; background:var(--color-accent) }
.wg-pad[data-drag] .wg-pad-place b{ transition-duration:0s }
.wg-pad-field:has(:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-pad-ways{ display:flex; justify-content:space-between; gap:var(--space-4) }
@media (forced-colors: active){ .wg-pad-field, .wg-pad-place b{ border:1px solid CanvasText } .wg-pad-field::before{ forced-color-adjust:none; --color-line:CanvasText } .wg-pad-place b::before{ forced-color-adjust:none; background:Highlight } }
```

```js
// names: the four quarters, [top left, top right, bottom left, bottom right]. rise() is in motion.md.
function pad(el, names){
  const field = el.querySelector('.wg-pad-field'), [across, up] = el.querySelectorAll('input'), out = el.querySelector('output');
  const name = () => names[(up.value > 50 ? 0 : 2) + (across.value > 50 ? 1 : 0)];
  const show = () => {
    el.style.setProperty('--x', across.value / 100); el.style.setProperty('--y', up.value / 100);
    if (out.textContent !== name()) { out.textContent = name(); rise(out); }
    for (const i of [across, up]) i.setAttribute('aria-valuetext', i.value + ' of 100, ' + name());
  };
  // the middle is a border: a key steps over it, a finger stays on the side it came from until it is past it
  const at = new Map([across, up].map(i => [i, +i.value]));
  const put = (input, v, hand) => {
    v = Math.max(0, Math.min(100, v));
    if (Math.abs(v - 50) < 5) v = (at.get(input) < 50) === !hand ? 55 : 45;
    input.value = v; at.set(input, +input.value);
  };
  const tell = () => { show(); el.dispatchEvent(new Event('change', { bubbles: true })); };
  const follow = e => { const b = field.getBoundingClientRect(); put(across, (e.clientX - b.x - 16) / (b.width - 32) * 100, true); put(up, 100 - (e.clientY - b.y - 16) / (b.height - 32) * 100, true); show(); };
  let held = false;
  field.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); held = true; field.setPointerCapture(e.pointerId); follow(e); across.focus({ preventScroll: true }); });
  field.addEventListener('pointermove', e => { if (held) { el.dataset.drag = ''; follow(e); } });
  for (const end of ['pointerup', 'pointercancel']) field.addEventListener(end, () => { if (held) { held = false; delete el.dataset.drag; tell(); } });
  field.addEventListener('keydown', e => {
    const d = e.shiftKey ? 25 : 5, way = { ArrowLeft: [across, -d], ArrowRight: [across, d], ArrowDown: [up, -d], ArrowUp: [up, d] }[e.key];
    if (way) { e.preventDefault(); put(way[0], at.get(way[0]) + way[1]); tell(); }
  });
  for (const i of [across, up]) i.addEventListener('input', () => { put(i, +i.value); tell(); }); // Home, End, and a screen reader's own steps
  show();
}

pad(document.querySelector('#idea'), ['Quick win', 'Big project', 'In between', 'Leave it']);
```

## Voice

From `sound-and-touch.md`: *A position* for the dial and the ruler, *A step while dragging* while the ruler is dragged, *Small choice* for a digit, *Confirmed* and *Refused* for the code. The pad gives one tick when it crosses into another quarter.

## Never

- A dial for options without an order, or for two options.
- A dial that can only be turned: every stop is there to press, and the arrow keys work.
- Light that turns with the knob.
- A needle or a puck that bounces past its place.
- A keypad where people have a keyboard, or one that shows the digits.
- A pad without names for its quarters.
