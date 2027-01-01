# Figures

Part of Weniger UI. Read it when the work shows a number over time, a place in a row of steps, who is there, one thought at a time, or the time of day. Five kinds. A figure answers one question at a glance; the answer is also there in words.

| Kind | For | Look |
|---|---|---|
| Trend | How one number moved. | A thin line with one point, and the value above it. |
| Stages | Where something is in three to seven steps. | A ring that fills, with the step in the middle. |
| People | Who takes part. | Round initials that overlap a little. |
| Pager | One of a few short texts at a time. | A flat tile that is one button, with an arrow. |
| Clock | What time it is somewhere. | A dark face with two hands, the time beside it. |

## Trend

- One line, 1.75 px, in `--color-fg`: the same weight as an icon. No fill under it, no grid, no axes. If people need to read values off an axis or compare lines, it is a chart and not this.
- One point in the accent stands at the moment that is read, on a hairline from top to bottom. It starts at the last one.
- Move over it with a finger, the mouse or the arrow keys: a real range input lies over the line. The value, the moment and the difference since the start change with it, in words.
- The line fills its height from the lowest to the highest value. Say it when that makes a small change look large: the difference in words keeps it honest.

```html
<div class="wg-trend" id="score">
  <div class="wg-slider-head"><label for="score-in">Score of clients</label><output for="score-in">8.4</output></div>
  <div class="wg-trend-line"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline/></svg><b aria-hidden="true"></b><input type="range" id="score-in" step="1"></div>
  <div class="wg-meter-ends wg-label"><span>Week 12</span><span>+1.6 since the start</span></div>
</div>
```

```css
.wg-trend{ display:grid; gap:var(--space-2); width:100%; color:var(--color-fg); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text); font-variant-numeric:tabular-nums }
.wg-trend-line{ position:relative; height:64px; container-type:size; border-radius:var(--radius-key) }
.wg-trend-line svg{ position:absolute; inset:8px 0; width:100%; height:48px; overflow:visible }
.wg-trend-line polyline{ fill:none; stroke:var(--color-fg); stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round; vector-effect:non-scaling-stroke }
.wg-trend-line b{ position:absolute; left:0; top:0; width:1px; height:100%; background:color-mix(in srgb, var(--color-mu) 45%, transparent); translate:calc(var(--x, 1) * 100cqw); transition:translate var(--duration-travel) var(--ease-travel) }
.wg-trend-line b::before{ content:""; position:absolute; left:-5px; top:3px; width:10px; height:10px; border-radius:50%; background:var(--color-accent); box-shadow:0 0 0 3px var(--color-rest-a); translate:0 calc(var(--y, 0) * 48px); transition:translate var(--duration-travel) var(--ease-travel) }
.wg-trend-line:has(:active) b, .wg-trend-line:has(:active) b::before{ transition:none }
.wg-trend-line input{ appearance:none; position:absolute; left:-12px; top:0; width:calc(100% + 24px); height:100%; margin:0; opacity:0; cursor:ew-resize; touch-action:pan-y }
.wg-trend-line input::-webkit-slider-thumb{ appearance:none; width:24px; height:64px }
.wg-trend-line input::-moz-range-thumb{ width:24px; height:64px; border:0 }
.wg-trend-line:has(:focus-visible) b::before{ outline:2px solid var(--color-accent-ink); outline-offset:3px }
@media (forced-colors: active){ .wg-trend-line b, .wg-trend-line b::before{ forced-color-adjust:none; background:Highlight } }
```

```js
// values: the numbers; moment: names the place, such as 'Week 3'; say: turns a value into words
function trend(el, values, moment, say){
  const input = el.querySelector('input'), out = el.querySelector('output'), [when, since] = el.querySelectorAll('.wg-meter-ends span');
  const low = Math.min(...values), high = Math.max(...values), last = values.length - 1, y = v => high === low ? .5 : (high - v) / (high - low);
  el.querySelector('polyline').setAttribute('points', values.map((v, i) => i / last * 100 + ',' + y(v) * 100).join(' '));
  const show = () => {
    const i = +input.value, d = values[i] - values[0], size = say(Math.abs(d));
    el.style.setProperty('--x', i / last); el.style.setProperty('--y', y(values[i]));
    out.textContent = say(values[i]); when.textContent = moment(i);
    since.textContent = i ? (size === say(0) ? '' : d > 0 ? '+' : '−') + size + ' since the start' : 'The start';
    input.setAttribute('aria-valuetext', when.textContent + ', ' + out.textContent + ', ' + since.textContent);
  };
  input.min = 0; input.max = last; input.value = last;
  input.addEventListener('input', show); show();
}

trend(document.querySelector('#score'), [6.8, 7, 6.9, 7.3, 7.2, 7.6, 7.5, 7.9, 8.1, 8, 8.3, 8.4], i => 'Week ' + (i + 1), v => v.toFixed(1));
```

## Stages

- A ring of 124 px, 6 px thick: a sunk track that fills with the accent, from the top. In the middle the step in `number` and how many there are; under it the name of the step.
- It is a status first: the words "Step 3 of 5, Ideas" are there for a screen reader. Only if the user can move it does a key stand under it, and that key names the next step: "Go to Prototype".
- The ring eases to its new place and never passes it. The number rolls in from below, or from above on the way back.
- After the last step the key says what comes then, such as "Start again".

```html
<div class="wg-stages" id="stages">
  <div class="wg-stages-ring">
    <svg width="124" height="124" viewBox="0 0 124 124" aria-hidden="true"><circle cx="62" cy="62" r="58"/><circle cx="62" cy="62" r="58" pathLength="1"/></svg>
    <span aria-hidden="true"><b>3</b> of 5</span>
  </div>
  <span class="wg-text" aria-hidden="true">Ideas</span>
  <span class="wg-hidden" role="status">Step 3 of 5, Ideas</span>
  <button type="button" class="wg-key">Go to Prototype</button>
</div>
```

```css
.wg-stages{ display:grid; justify-items:center; gap:var(--space-3); color:var(--color-fg) }
.wg-stages-ring{ position:relative; width:124px; height:124px }
.wg-stages-ring svg{ display:block; transform:rotate(-90deg) }
.wg-stages-ring circle{ fill:none; stroke:var(--color-sunk-a); stroke-width:6 }
.wg-stages-ring circle + circle{ stroke:var(--color-accent); stroke-linecap:round; stroke-dasharray:1; stroke-dashoffset:calc(1 - var(--at, 0)); transition:stroke-dashoffset var(--duration-travel) var(--ease-travel) }
.wg-stages-ring > span{ position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; overflow:hidden; border-radius:50%; color:var(--color-mu); font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
.wg-stages-ring b{ color:var(--color-fg); font-family:var(--font-number); font-size:var(--text-number); line-height:var(--leading-number); font-weight:var(--weight-number); font-variant-numeric:tabular-nums }
@media (forced-colors: active){ .wg-stages-ring circle{ stroke:GrayText } .wg-stages-ring circle + circle{ stroke:Highlight } }
```

```js
// names: the steps in order; again: what the key says after the last one. travel() and rise() are in motion.md.
function stages(el, names, at, again){
  const n = el.querySelector('b'), name = el.querySelector('.wg-text'), said = el.querySelector('[role="status"]'), key = el.querySelector('button');
  const show = () => {
    el.style.setProperty('--at', (at + 1) / names.length);
    n.textContent = at + 1; name.textContent = names[at];
    if (key) key.textContent = at + 1 < names.length ? 'Go to ' + names[at + 1] : again;
  };
  key?.addEventListener('click', () => {
    const way = at + 1 < names.length ? 1 : -1;
    at = way > 0 ? at + 1 : 0; show();
    n.animate([{ transform: 'translateY(' + 24 * way + 'px)', opacity: 0 }, { transform: 'none', opacity: 1 }], travel()); rise(name);
    said.textContent = 'Step ' + (at + 1) + ' of ' + names.length + ', ' + names[at];
  });
  show();
}
```

## People

- Rounds of 36 px that overlap a little, each with a 3 px edge in the colour of the tile, so they stay apart. Two letters in `label`, or a photo of the same size.
- The one who looks is dark ink, so "you" is found at once. Nobody has a colour of their own: that says nothing.
- At most five; more become one round that says how many: "+4".
- It is a list. Every round holds the full name for a screen reader, and as the `title`. A line beside or under it says who they are together: "Design, 6 people".
- They lie flat and cannot be pressed. What opens a person is the name, as a link in the text.

```html
<ul class="wg-people" aria-label="Who works on this">
  <li title="Eva Vos"><span aria-hidden="true">EV</span><span class="wg-hidden">Eva Vos</span></li>
  <li title="Tom Bakker"><span aria-hidden="true">TB</span><span class="wg-hidden">Tom Bakker</span></li>
  <li title="Ana Lima, you" data-you><span aria-hidden="true">AL</span><span class="wg-hidden">Ana Lima, you</span></li>
  <li><span aria-hidden="true">+4</span><span class="wg-hidden">and 4 others</span></li>
</ul>
```

```css
.wg-people{ display:flex; margin:-3px; padding:0; list-style:none }
.wg-people li{ position:relative; display:grid; place-items:center; flex:none; box-sizing:border-box; width:42px; height:42px; border:3px solid var(--color-rest-a); border-radius:50%; color:var(--color-fg); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)) padding-box;
  font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-text) }
.wg-people li + li{ margin-left:-8px }
.wg-people [data-you]{ color:var(--color-on-ink); background:linear-gradient(180deg,var(--color-ink-a),var(--color-ink-b)) padding-box }
.wg-people img{ display:block; width:100%; height:100%; border-radius:50%; object-fit:cover }
@media (forced-colors: active){ .wg-people li{ border-width:1px } .wg-people [data-you]{ border-width:3px } }
```

## Pager

- For two to six short texts of which one at a time is enough: a tip, a quote, a principle. Anything the user must have read stands on the page.
- The whole tile is one button, and it stays flat: it does not rise, light up or sink (principle 5). "Tip 2 of 4" at the top, the text in `reading` with the weight of `heading`, an arrow at the top right. Only the arrow answers: darker under the pointer, 2 px to the right while pressed.
- The tile is as high as the longest text, so nothing under it moves. The next text rises in.
- After the last comes the first. It never turns by itself.
- The text is a live region, so a press is heard.

```html
<button type="button" class="wg-pager" id="tips">
  <span class="wg-pager-head"><span class="wg-label">Tip <b>1</b> of 3</span><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg></span>
  <span class="wg-pager-texts"><span>Send the invoice on the day the work is done.</span><span>One date is clearer than “within 14 days”.</span><span>Ask for a deposit from new clients.</span></span>
</button>
```

```css
.wg-pager{ display:flex; flex-direction:column; justify-content:space-between; gap:var(--space-4); width:100%; min-height:120px; padding:var(--space-4); border:0; border-radius:var(--radius-tile); cursor:pointer; text-align:left;
  color:var(--color-fg); background:var(--color-rest-a) }
.wg-pager-head{ display:flex; align-items:center; justify-content:space-between; min-height:28px }
.wg-pager-head > .wg-icon{ color:var(--color-mu); transition:translate var(--duration-press), color var(--duration-fade) }
@media (hover:hover){ .wg-pager:hover .wg-pager-head > .wg-icon{ color:var(--color-fg) } }
.wg-pager:active .wg-pager-head > .wg-icon{ translate:2px 0; color:var(--color-fg) }
.wg-pager .wg-label{ color:color-mix(in srgb, var(--color-fg) 60%, var(--color-mu)) }
.wg-pager-head b{ font-weight:inherit; font-variant-numeric:tabular-nums }
.wg-pager-texts{ display:grid; font-family:var(--font-heading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-heading); text-wrap:pretty }
.wg-pager-texts > *{ grid-area:1 / 1; align-self:end; visibility:hidden }
.wg-pager-texts > [data-now]{ visibility:visible }
@media (forced-colors: active){ .wg-pager{ border:1px solid ButtonText } }
```

```js
function pager(el){
  const texts = [...el.querySelector('.wg-pager-texts').children], n = el.querySelector('.wg-pager-head b'), said = document.createElement('span');
  let at = 0;
  said.className = 'wg-hidden'; said.setAttribute('role', 'status'); el.after(said);
  texts[0].dataset.now = '';
  el.addEventListener('click', () => {
    delete texts[at].dataset.now; at = (at + 1) % texts.length; texts[at].dataset.now = '';
    n.textContent = at + 1; said.textContent = texts[at].textContent; rise(texts[at]); // rise() is in motion.md
  });
}
```

## Clock

- A round face of 88 px, dark in light and in dark, with twelve lines, the ones at 12, 3, 6 and 9 longer. An hour hand, a minute hand, and a small hub in the accent.
- No second hand: what moves without end needs a way to stop it, and nobody asked for seconds.
- The time stands beside it in figures, in a `<time>`, with the place or the day under it. The face is the picture of that and is hidden from a screen reader.
- Use it where the time says something: when a client in another country is awake, when a shop opens.

```html
<div class="wg-clock" id="lisbon" data-zone="Europe/Lisbon">
  <span class="wg-clock-face" aria-hidden="true"><i class="hour"></i><i class="minute"></i></span>
  <span class="wg-clock-text"><time class="wg-text">14:32</time><span class="wg-label">Lisbon</span></span>
</div>
```

```css
.wg-clock{ display:flex; align-items:center; gap:var(--space-4); color:var(--color-fg) }
.wg-clock-text{ display:flex; flex-direction:column; font-variant-numeric:tabular-nums }
.wg-clock-face{ --face-a:var(--color-ink-a); --face-b:var(--color-ink-b); --hand:var(--color-on-ink); position:relative; flex:none; width:88px; height:88px; border-radius:50%; background:linear-gradient(180deg,var(--face-a),var(--face-b)); box-shadow:var(--shadow-ink) }
:is(.dark, [data-theme="dark"]) .wg-clock-face{ --face-a:var(--color-sunk-a); --face-b:var(--color-ground-b); --hand:var(--color-fg); box-shadow:var(--shadow-sunk) }
.wg-clock-face .tick, .wg-clock-face .hour, .wg-clock-face .minute{ position:absolute; left:50%; bottom:50%; transform-origin:50% 100% }
.wg-clock-face .tick{ width:2px; height:39px; margin-left:-1px; background:linear-gradient(var(--hand) 4px, transparent 4px); opacity:.55; transform:rotate(calc(var(--n) * 30deg)) }
.wg-clock-face .tick[data-long]{ background:linear-gradient(var(--hand) 7px, transparent 7px); opacity:1 }
.wg-clock-face .hour{ width:3px; height:21px; margin-left:-1.5px; border-radius:calc(var(--radius-key) / 8); background:var(--hand); transform:rotate(var(--hour, 0deg)) }
.wg-clock-face .minute{ width:2px; height:32px; margin-left:-1px; border-radius:calc(var(--radius-key) / 8); background:var(--hand); transform:rotate(var(--minute, 0deg)) }
.wg-clock-face::after{ content:""; position:absolute; inset:41px; border-radius:50%; background:var(--color-accent) }
@media (forced-colors: active){ .wg-clock-face{ border:1px solid CanvasText; --hand:CanvasText } .wg-clock-face i{ forced-color-adjust:none } }
```

```js
function clock(el){
  const face = el.querySelector('.wg-clock-face'), time = el.querySelector('time');
  for (let n = 0; n < 12; n++) { const t = document.createElement('i'); t.className = 'tick'; t.style.setProperty('--n', n); t.toggleAttribute('data-long', n % 3 === 0); face.prepend(t); }
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: el.dataset.zone, hour: '2-digit', minute: '2-digit' });
  const tick = () => {
    const now = parts.format(new Date()), [h, m] = now.split(':').map(Number);
    time.textContent = time.dateTime = now;
    face.style.setProperty('--hour', h % 12 * 30 + m / 2 + 'deg'); face.style.setProperty('--minute', m * 6 + 'deg');
  };
  tick(); setInterval(tick, 1000);
}
```

`wg-slider-head` and `wg-hidden` are in `numbers.md`, `wg-meter-ends` in `sound.md`, `wg-text` and `wg-label` in `switches.md`.

## Never

- A line in more than one colour, a gradient under it, or an animation that draws it.
- A ring for something without steps, or a percentage nobody asked for.
- Colours that tell people apart.
- Texts that turn by themselves.
- A clock that shows the user their own time.
