# Numbers

Part of Weniger UI. Read it with `controls.md` when the work asks for an amount that is set by hand. Two kinds. The scripts use `travel()`, `rise()` and `lean()` from *From a script* in `motion.md`.

| Kind | For | Look |
|---|---|---|
| Slider | An amount where about right is good enough, or a few set steps. | A thin sunk track with a raised thumb; the value stands at the top right. |
| Stepper | A small whole number, up to about twenty. | A round key on each side of a large number. |

A number the user knows exactly, such as a price, is a text field (`fields.md`). If a slider also has to be exact, put that field beside it and keep the two equal.

## Slider

- A real `<input type="range">`, unseen on top of the drawn parts: the arrow keys, Home and End and a screen reader work without extra code. The hit area is 44 px high.
- The value has one fixed place, on the line of the label, in tabular figures. It never floats above the thumb: there the finger covers it. Say what it means too: "30%, €372".
- The track is 6 px, sunk; the part up to the thumb is filled with the accent. The thumb is 24 px, raised, with a dot of 6 px. Its centre runs from one end of the track to the other.
- While dragging the thumb follows the finger at once. After a press on the track or a key it travels there, without overshoot.
- **Set steps:** a line and a word per step under the track, at equal distances, the chosen one in `--color-fg`. Up to about five; the value above says it in full. Give the input `aria-valuetext`, so "14 days" is read aloud and not "1".
- Disabled, the fill goes and the thumb rests, flat with a 1 px edge.

```html
<div class="wg-slider" id="term">
  <div class="wg-slider-head"><label for="term-in">Payment term</label><output for="term-in">14 days</output></div>
  <div class="wg-slider-rail">
    <input type="range" id="term-in" min="0" max="3" step="1" value="1">
    <span class="wg-slider-track" aria-hidden="true"></span><span class="wg-slider-thumb" aria-hidden="true"></span>
  </div>
  <div class="wg-slider-scale" aria-hidden="true"><span>7</span><span>14</span><span>30</span><span>60</span></div>
</div>
```

```css
.wg-slider{ display:grid; width:100%; color:var(--color-fg); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-slider-head{ display:flex; align-items:baseline; justify-content:space-between; gap:var(--space-4) }
.wg-slider-head > :first-child{ font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-slider-head output{ font-variant-numeric:tabular-nums }
.wg-slider-rail{ position:relative; height:44px; container-type:inline-size }
.wg-slider-rail input{ appearance:none; position:absolute; z-index:1; left:-12px; top:0; width:calc(100% + 24px); height:44px; margin:0; opacity:0; cursor:pointer; touch-action:pan-y }
.wg-slider-rail input::-webkit-slider-thumb{ appearance:none; width:24px; height:44px }
.wg-slider-rail input::-moz-range-thumb{ width:24px; height:44px; border:0 }
.wg-slider-track, .wg-slider-track::after{ position:absolute; left:0; right:0; height:6px; border-radius:calc(var(--radius-key) / 4) }
.wg-slider-track{ top:19px; background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-slider-track::after{ content:""; top:0; background:var(--color-accent); clip-path:inset(0 calc(100% - var(--at, 0) * 100%) 0 0); transition:clip-path var(--duration-travel) var(--ease-travel) }
.wg-slider-thumb{ position:absolute; top:10px; left:-12px; display:grid; place-items:center; width:24px; height:24px; border-radius:var(--radius-key);
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise);
  translate:calc(var(--at, 0) * 100cqw); transition:translate var(--duration-travel) var(--ease-travel), scale var(--duration-press) }
.wg-slider-thumb::before{ content:""; width:6px; height:6px; border-radius:50%; background:var(--color-fg) }
.wg-slider-rail input:active ~ .wg-slider-thumb{ scale:.92 }
.wg-slider-rail input:focus-visible ~ .wg-slider-thumb{ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-slider[data-drag] .wg-slider-thumb{ transition-duration:0s }
.wg-slider[data-drag] .wg-slider-track::after{ transition-duration:0s }
.wg-slider:has(input:disabled){ color:var(--color-mu) }
.wg-slider input:disabled{ cursor:default }
.wg-slider input:disabled ~ .wg-slider-track::after{ content:none }
.wg-slider input:disabled ~ .wg-slider-thumb{ scale:none; background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)); box-shadow:inset 0 0 0 1px var(--color-line) }
.wg-slider input:disabled ~ .wg-slider-thumb::before{ background:var(--color-mu) }
.wg-slider-scale{ position:relative; height:28px; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-slider-scale span{ position:absolute; top:12px; left:calc(var(--p, 0) * 100%); transform:translateX(-50%); white-space:nowrap }
.wg-slider-scale span::before{ content:""; position:absolute; top:-12px; left:50%; width:1px; height:8px; background:var(--color-mu) }
.wg-slider-scale span:first-child{ transform:none }
.wg-slider-scale span:first-child::before{ left:0 }
.wg-slider-scale span:last-child{ transform:translateX(-100%) }
.wg-slider-scale span:last-child::before{ left:auto; right:0 }
.wg-slider-scale [data-now]{ color:var(--color-fg) }
@media (forced-colors: active){ .wg-slider-track, .wg-slider-thumb{ border:1px solid CanvasText } .wg-slider-track::after{ background:Highlight } }
```

```js
// say: turns the number of the input into words
function slider(el, say){
  const { style } = el, input = el.querySelector('input'), out = el.querySelector('output'), steps = [...el.querySelectorAll('.wg-slider-scale span')];
  const min = +input.min || 0, max = +(input.max || 100);
  const show = () => {
    style.setProperty('--at', (input.value - min) / (max - min));
    out.textContent = say(+input.value);
    input.setAttribute('aria-valuetext', out.textContent);
    steps.forEach((s, i) => s.toggleAttribute('data-now', i === (input.value - min) / (input.step || 1)));
  };
  steps.forEach(({ style }, i) => style.setProperty('--p', i / (steps.length - 1)));
  let from = null;
  input.addEventListener('pointerdown', e => { from = e.clientX; });
  input.addEventListener('pointermove', e => { if (from !== null && Math.abs(e.clientX - from) > 3) el.dataset.drag = ''; });
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { from = null; delete el.dataset.drag; });
  input.addEventListener('input', show);
  show();
}

const days = [7, 14, 30, 60];
slider(document.querySelector('#term'), v => days[v] + ' days');
```

## Stepper

- Two round keys (`wg-round` from `buttons.md`) with the number between them in `number`. Each key has an `aria-label` that says what one press does: "One seat more".
- The new number comes in from the side it goes to: from below when it rises, from above when it falls. The frame keeps its width.
- Holding a key counts on after 0.4 s, until it is let go or the end is reached.
- **At the end** the key rests, with `aria-disabled` and not `disabled`, so it can still answer. A press on it gives the number one small push, 6 px and back, and the note under it says why: "8 seats is the most on this plan".
- The note under it is always there, so nothing moves when it changes. Until the end is reached it says what the number means: "€30 a month".
- A `role="status"`, hidden from sight, reads the new number with that note.

```html
<div class="wg-field">
  <span class="wg-field-label" id="seats-label">Seats</span>
  <div class="wg-stepper" id="seats" role="group" aria-labelledby="seats-label">
    <button type="button" class="wg-round" aria-label="One seat less"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7"/></svg></button>
    <span class="wg-stepper-value"><span>5</span></span>
    <button type="button" class="wg-round" aria-label="One seat more"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6h7M6 2.5v7"/></svg></button>
    <input type="hidden" name="seats" value="5">
    <span class="wg-hidden" role="status"></span>
  </div>
  <p class="wg-field-note"><span>€30 a month</span></p>
</div>
```

```css
.wg-stepper{ display:flex; align-items:center; gap:var(--space-2) }
.wg-stepper-value{ display:grid; place-items:center; overflow:hidden; min-width:72px; height:44px; color:var(--color-fg);
  font-family:var(--font-number); font-size:var(--text-number); line-height:var(--leading-number); font-weight:var(--weight-number); font-variant-numeric:tabular-nums }
.wg-stepper-value > *{ grid-area:1 / 1 }
.wg-hidden{ position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap }
```

```js
// note: the text under it for a number; least and most: what it says at each end
function stepper(el, { min, max, note, least, most }){
  const box = el.querySelector('.wg-stepper-value'), [less, more] = el.querySelectorAll('button');
  const field = el.querySelector('input'), said = el.querySelector('[role="status"]'), under = el.parentElement.querySelector('.wg-field-note span');
  let n = +field.value, wait, repeat, held = false;
  const ends = () => { less.setAttribute('aria-disabled', n === min); more.setAttribute('aria-disabled', n === max); };
  const step = d => {
    if (n + d < min || n + d > max) {
      lean(box.lastElementChild, d * 6);
      const why = d > 0 ? most : least;
      if (under.textContent !== why) { under.textContent = why; rise(under); }
      said.textContent = why;
      return false;
    }
    field.value = n += d; ends();
    const old = box.lastElementChild, next = old.cloneNode();
    next.textContent = n;
    for (const c of [...box.children]) if (c !== old) c.remove();
    box.append(next);
    old.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(' + -24 * d + 'px)', opacity: 0 }], { ...travel(), fill: 'forwards' }).onfinish = () => old.remove();
    next.animate([{ transform: 'translateY(' + 24 * d + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], travel());
    under.textContent = note(n);
    said.textContent = n + ', ' + note(n);
    field.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  };
  const stop = () => { clearTimeout(wait); clearInterval(repeat); };
  [[less, -1], [more, 1]].forEach(([key, d]) => {
    key.addEventListener('pointerdown', e => {
      if (e.button) return;
      stop(); held = false;
      wait = setTimeout(() => { held = true; repeat = setInterval(() => { if (!step(d)) stop(); }, 140); }, 400);
    });
    for (const end of ['pointerup', 'pointerleave', 'pointercancel']) key.addEventListener(end, stop);
    key.addEventListener('contextmenu', e => { if (held) e.preventDefault(); });
    key.addEventListener('click', e => { if (held && e.detail) { held = false; return; } step(d); });
  });
  ends();
}

stepper(document.querySelector('#seats'), { min: 1, max: 8, note: n => '€' + n * 6 + ' a month', least: 'One seat is yours', most: '8 seats is the most on this plan' });
```

## Voice

*A step while dragging* from `sound-and-touch.md` for a slider, *Ordinary key* for a stepper, *Refused* at its end.

## Never

- A value that floats above the thumb.
- A slider for a number that has to be exact, without a field beside it.
- A stepper for a number of more than about twenty.
- A key at its end that does nothing and does not say why.
