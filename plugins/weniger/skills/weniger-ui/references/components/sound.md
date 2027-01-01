# Sound and time

Part of Weniger UI. Read it with `controls.md` when the work plays, hears, measures or counts something. Four kinds.

| Kind | For | Look |
|---|---|---|
| Player | One short piece of sound, such as a voice note. | A round key, the shape of the sound as bars, the time. |
| Listener | The microphone, for as long as the user wants. | A flat tile that is one button, with a grille that fills as it hears you. |
| Meter | A level that changes by itself. | A row of twelve lamps. |
| Timer | Time that counts down to something. | A large number with one key. |

Nothing here starts by itself: no sound, no microphone, no clock the user did not ask for.

## Player

- The key is a round key: a triangle, and two bars while it plays. Its name changes with it, "Play" or "Pause", with whose sound it is.
- The bars are the sound's own peaks, 24 to 40 of them, so a silence looks like a silence. What has been played is in `--color-fg`, so it also shows in greyscale, the rest in `--color-mu` at 72 percent.
- The bars are also the way to another moment: a real range input lies unseen over them, 44 px high. An arrow key goes a second on or back.
- The time counts up in tabular figures. Before the first press it shows how long the whole is.
- Starting one player stops the other. If the sound does not load, the key rests and the line under the name says so.

```html
<div class="wg-player" id="note" style="--of:32">
  <audio src="note.mp3" preload="metadata"></audio>
  <button type="button" class="wg-round" aria-label="Play the note of Eva Vos"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M4 2.5v7L9.5 6z"/></svg></button>
  <div class="wg-player-text"><span class="wg-text">Eva Vos</span><span class="wg-label">Voice note, yesterday</span></div>
  <span class="wg-label wg-player-time">0:32</span>
  <div class="wg-player-bars"><input type="range" min="0" max="32" step="0.1" value="0" aria-label="Place in the note"></div>
</div>
```

```css
.wg-player{ display:grid; grid-template-columns:auto minmax(0, 1fr) auto; align-items:center; gap:var(--space-2) var(--space-3); width:100%; color:var(--color-fg) }
.wg-player audio{ display:none }
.wg-player-text{ display:flex; flex-direction:column; min-width:0 }
.wg-player-text > *{ overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
.wg-player-time{ font-variant-numeric:tabular-nums }
.wg-player-bars{ position:relative; grid-column:1 / -1; display:flex; align-items:center; justify-content:space-between; height:44px; border-radius:var(--radius-key) }
.wg-player-bars input{ appearance:none; position:absolute; z-index:1; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:pointer; touch-action:pan-y }
.wg-player-bars i{ flex:none; width:3px; height:calc(4px + var(--h, 0) * 36px); border-radius:calc(var(--radius-key) / 8); background:color-mix(in srgb, var(--color-mu) 72%, transparent); transition:background-color var(--duration-fade) }
.wg-player-bars [data-played]{ background:var(--color-fg) }
.wg-player-bars:has(:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
@media (forced-colors: active){ .wg-player-bars i{ forced-color-adjust:none; background:GrayText } .wg-player-bars [data-played]{ background:Highlight } }
```

```js
// peaks: the loudness along the sound, 24 to 40 numbers from 0 to 1. names: { play, pause, place, failed }
function player(el, peaks, names){
  const sound = el.querySelector('audio'), key = el.querySelector('button'), shape = key.querySelector('path'), time = el.querySelector('.wg-player-time'), input = el.querySelector('input'), box = input.parentElement;
  const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const bars = peaks.map(p => { const i = document.createElement('i'); i.style.setProperty('--h', p); box.append(i); return i; });
  const show = () => {
    const all = sound.duration || +input.max, now = sound.currentTime;
    input.value = now; time.textContent = clock(now || all);
    input.setAttribute('aria-valuetext', clock(now) + ' of ' + clock(all));
    bars.forEach((b, i) => b.toggleAttribute('data-played', now > 0 && i / bars.length <= now / all));
  };
  const go = to => { sound.currentTime = Math.max(0, Math.min(input.max - .1, to)); show(); }; // just before the end, so by hand it never ends
  const state = () => {
    key.setAttribute('aria-label', sound.paused ? names.play : names.pause);
    shape.setAttribute('d', sound.paused ? 'M4 2.5v7L9.5 6z' : 'M4 3v6M8 3v6');
    if (!sound.paused) for (const other of document.querySelectorAll('.wg-player audio')) if (other !== sound) other.pause();
  };
  const failed = () => { key.setAttribute('aria-disabled', true); input.disabled = true; el.querySelector('.wg-player-text .wg-label').textContent = names.failed; };
  key.addEventListener('click', () => { if (key.getAttribute('aria-disabled')) return; if (sound.paused) sound.play().catch(e => e.name === 'NotSupportedError' && failed()); else sound.pause(); });
  input.addEventListener('input', () => go(+input.value));
  input.addEventListener('keydown', e => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (by) { e.preventDefault(); go(sound.currentTime + by); }
  });
  for (const type of ['play', 'pause']) sound.addEventListener(type, state);
  sound.addEventListener('timeupdate', show);
  sound.addEventListener('loadedmetadata', () => { input.max = sound.duration; show(); });
  sound.addEventListener('ended', () => { sound.currentTime = 0; show(); });
  sound.addEventListener('error', failed);
  show();
}
```

## Listener

- The whole tile is one button with `aria-pressed`, and it stays flat (principle 5). The round lamp in it is the raised part: it goes down when pressed, and stays down in the accent while it listens. Pressed, it asks the browser for the microphone; pressed again, it stops. It also stops when the page is hidden.
- A line under the title always says what is true now: "Off", "Allow the microphone in your browser", "Listening", "Your browser does not allow it", "No microphone found".
- The grille has ten columns of six holes, low sounds left and high sounds right. A hole that hears something fills at once and whole with `--color-fg`, the two loudest rows with the accent. Off, every hole is empty: nothing pretends to listen.
- Say what happens with the sound: "Nothing is stored", or where it goes. Never leave it open.
- The levels are for the eye only; a screen reader hears the line change, not the holes.

```html
<button type="button" class="wg-listen" id="mic" aria-pressed="false">
  <span class="wg-listen-text"><span class="wg-text">Say it</span><span class="wg-label"><span>Off. Nothing is stored</span></span></span>
  <span class="wg-listen-lamp" aria-hidden="true"><svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2a2 2 0 0 0-2 2v3.5a2 2 0 0 0 4 0V4a2 2 0 0 0-2-2ZM3.75 7.5a4.25 4.25 0 0 0 8.5 0M8 11.75V14"/></svg></span>
  <span class="wg-listen-grille" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
</button>
<span class="wg-hidden" role="status" id="mic-said"></span>
```

```css
.wg-listen{ display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:var(--space-4); width:100%; padding:var(--space-4); border:0; border-radius:var(--radius-tile); cursor:pointer; text-align:left;
  color:var(--color-fg); background:var(--color-rest-a) }
.wg-listen .wg-label{ color:color-mix(in srgb, var(--color-fg) 60%, var(--color-mu)) }
.wg-listen-text{ display:flex; flex-direction:column; min-height:52px }
.wg-listen-text .wg-label > span{ display:block }
.wg-listen-lamp{ display:grid; place-items:center; width:44px; height:44px; border-radius:var(--radius-pill); background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:transform var(--duration-press), box-shadow var(--duration-press), color var(--duration-fade) }
.wg-listen:active .wg-listen-lamp{ transform:translateY(1px); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-listen[aria-pressed="true"] .wg-listen-lamp{ color:var(--color-on-accent); background:var(--color-accent); box-shadow:var(--shadow-sunk); transform:translateY(1px) }
.wg-listen-grille{ grid-column:1 / -1; display:grid; grid-template-columns:repeat(10, 12px); justify-content:space-between; width:100%; max-width:232px; margin:0 auto }
.wg-listen-grille i{ --hole:12px; --row:20px; position:relative; height:112px; background:radial-gradient(circle at 50% 7px, var(--color-sunk-b) 4.5px, transparent 5px) 0 0 / var(--hole) var(--row), radial-gradient(circle at 50% 6px, var(--color-sunk-a) 5.5px, transparent 6px) 0 0 / var(--hole) var(--row) }
.wg-listen-grille i::before{ content:""; position:absolute; inset:0; clip-path:inset(calc(112px - var(--l, 0) * var(--row)) 0 0);
  background:linear-gradient(var(--color-accent) 36px, var(--color-fg) 36px); -webkit-mask:radial-gradient(circle at 50% 6px, #000 5.5px, transparent 6px) 0 0 / var(--hole) var(--row); mask:radial-gradient(circle at 50% 6px, #000 5.5px, transparent 6px) 0 0 / var(--hole) var(--row) }
@media (forced-colors: active){ .wg-listen{ border:1px solid ButtonText } .wg-listen[aria-pressed="true"]{ outline:2px solid Highlight } .wg-listen-grille i{ forced-color-adjust:none } }
```

```js
// words: { off, asking, on, denied, none }. rise() is in motion.md.
function listener(el, said, words){
  const line = el.querySelector('.wg-label span'), holes = [...el.querySelectorAll('i')];
  let live = null, asked = 0;
  const say = text => { if (line.textContent === text) return; line.textContent = said.textContent = text; rise(line); };
  const stop = text => {
    asked++; el.setAttribute('aria-pressed', false); say(text);
    if (live) { cancelAnimationFrame(live.frame); live.stream.getTracks().forEach(t => t.stop()); live.sound.close(); live = null; }
    holes.forEach(h => h.style.removeProperty('--l'));
  };
  const start = async () => {
    const mine = ++asked;
    if (!navigator.mediaDevices) return say(words.none);
    el.setAttribute('aria-pressed', true); say(words.asking);
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { if (mine === asked) stop(e.name === 'NotFoundError' ? words.none : words.denied); return; }
    if (mine !== asked) return stream.getTracks().forEach(t => t.stop()); // turned off while it asked
    const sound = new AudioContext(), ear = sound.createAnalyser();
    ear.fftSize = 1024; ear.smoothingTimeConstant = .55; sound.createMediaStreamSource(stream).connect(ear); sound.resume();
    const heard = new Uint8Array(ear.frequencyBinCount), hz = sound.sampleRate / ear.fftSize;
    const edge = [...Array(11).keys()].map(i => Math.max(1, Math.round(120 * (5000 / 120) ** (i / 10) / hz))); // 120 Hz to 5 kHz, spaced as the ear hears it
    live = { stream, sound, frame: 0 }; say(words.on);
    let last = 0;
    const look = now => {
      live.frame = requestAnimationFrame(look);
      if (now - last < 60) return;
      last = now; ear.getByteFrequencyData(heard);
      holes.forEach((h, i) => { const band = heard.subarray(edge[i], Math.max(edge[i] + 1, edge[i + 1])); h.style.setProperty('--l', Math.max(0, Math.min(6, Math.round((band.reduce((a, b) => a + b, 0) / band.length - 70) / 22)))); });
    };
    live.frame = requestAnimationFrame(look);
    stream.getTracks().forEach(t => t.addEventListener('ended', () => stop(words.off)));
  };
  el.addEventListener('click', () => el.getAttribute('aria-pressed') === 'true' ? stop(words.off) : start());
  document.addEventListener('visibilitychange', () => { if (document.hidden && el.getAttribute('aria-pressed') === 'true') stop(words.off); });
}
```

## Meter

- Twelve lamps, 36 px high. Lit ones are `--color-fg`, the last three the accent: that is where it gets too much. Empty ones stay visible as holes, so the scale can be read.
- `role="meter"` with `aria-valuetext` in words. It is not a live region: a level that changes ten times a second is not news.
- The value stands at the top right, and a word at each end of the scale says what little and much mean.
- A lamp comes on at once and goes off in `--duration-fade`, as a real one does.
- Progress towards an end is not a meter: that is the bar in `pickers.md`, or the ring in `figures.md`.

```html
<div class="wg-meter" id="level">
  <div class="wg-slider-head"><span id="level-label">Voice note</span><output aria-live="off">−12 dB</output></div>
  <div class="wg-meter-lamps" role="meter" aria-labelledby="level-label" aria-valuemin="0" aria-valuemax="12" aria-valuenow="6"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="wg-meter-ends wg-label" aria-hidden="true"><span>Quiet</span><span>Too loud</span></div>
</div>
```

```css
.wg-meter{ display:grid; gap:var(--space-2); width:100%; color:var(--color-fg); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-meter-lamps{ display:grid; grid-template-columns:repeat(12, minmax(0, 1fr)); gap:var(--space-1); height:36px }
.wg-meter-lamps i{ position:relative; border-radius:calc(var(--radius-key) / 4); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-meter-lamps i::before{ content:""; position:absolute; inset:0; border-radius:inherit; background:var(--color-fg); opacity:0; transition:opacity var(--duration-fade) }
.wg-meter-lamps i:nth-child(n + 10)::before{ background:var(--color-accent) }
.wg-meter-lamps [data-lit]::before{ opacity:1; transition:none }
.wg-meter-ends{ display:flex; justify-content:space-between; gap:var(--space-4) }
@media (forced-colors: active){ .wg-meter-lamps i{ border:1px solid CanvasText } .wg-meter-lamps i::before{ forced-color-adjust:none; background:Highlight } }
```

```js
// say: turns the level, 0 to 12, into words. Returns the function that sets it.
function meter(el, say){
  const box = el.querySelector('[role="meter"]'), out = el.querySelector('output');
  return level => {
    [...box.children].forEach((lamp, i) => lamp.toggleAttribute('data-lit', i < level));
    out.textContent = say(level); box.setAttribute('aria-valuenow', level); box.setAttribute('aria-valuetext', say(level));
  };
}

meter(document.querySelector('#level'), n => n ? ((n - 10) * 3 + ' dB').replace('-', '−') : 'Silent')(6);
```

## Timer

- The time left in `number`, tabular, so nothing shifts while it runs. A status above it says what it does: "Focus", "Paused", "Time is up", with the lamp in the accent only while it runs.
- One round key starts and pauses; its name says which. A second, flat key puts it back to the beginning.
- It counts against the clock, not by adding seconds, so it is still right after the page was in the background.
- `role="timer"` stays silent while it counts. A screen reader hears the start, the pause and the end.
- At the end it stays at 0:00 and says so. A sound only if the user turned that on.

```html
<div class="wg-timer" id="focus">
  <span class="wg-label wg-status"><span>Focus</span></span>
  <div class="wg-timer-row">
    <span class="wg-timer-time" role="timer" aria-label="Time left">25:00</span>
    <button type="button" class="wg-round wg-timer-back" aria-label="Back to 25 minutes"><svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.55M3 2.75v2.5h2.5"/></svg></button>
    <button type="button" class="wg-round" aria-label="Start"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M4 2.5v7L9.5 6z"/></svg></button>
  </div>
  <span class="wg-hidden" role="status"></span>
</div>
```

```css
.wg-timer{ display:grid; gap:var(--space-2); width:100%; color:var(--color-fg) }
.wg-timer-row{ display:flex; align-items:center; gap:var(--space-2) }
.wg-timer-time{ flex:1; font-family:var(--font-number); font-size:var(--text-number); line-height:var(--leading-number); font-weight:var(--weight-number); font-variant-numeric:tabular-nums }
.wg-timer .wg-timer-back{ color:var(--color-mu); background:none; box-shadow:none }
.wg-timer .wg-timer-back::before{ background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk); opacity:0 }
.wg-timer .wg-timer-back:active::before{ opacity:1 }
```

```js
// seconds: how long; words: { rest, runs, paused, over }. rise() is in motion.md.
function timer(el, seconds, words, done){
  const out = el.querySelector('[role="timer"]'), lamp = el.querySelector('.wg-status'), word = lamp.firstElementChild, said = el.querySelector('[role="status"]');
  const [back, key] = el.querySelectorAll('button'), shape = key.querySelector('path');
  let left = seconds * 1000, end = 0, beat;
  const clock = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const show = () => { out.textContent = clock(left); };
  const say = (text, live) => {
    if (word.textContent !== text) { word.textContent = text; rise(word); }
    if (live) lamp.dataset.status = 'attention'; else delete lamp.dataset.status;
    key.setAttribute('aria-label', live ? 'Pause' : 'Start'); shape.setAttribute('d', live ? 'M4 3v6M8 3v6' : 'M4 2.5v7L9.5 6z');
    said.textContent = text + ', ' + clock(left);
  };
  const tick = () => {
    left = Math.max(0, end - Date.now()); show();
    if (!left) { clearInterval(beat); end = 0; say(words.over); done?.(); }
  };
  key.addEventListener('click', () => {
    if (end) { tick(); if (!end) return; clearInterval(beat); end = 0; return say(words.paused); }
    if (!left) left = seconds * 1000;
    end = Date.now() + left; beat = setInterval(tick, 250); show(); say(words.runs, true);
  });
  back.addEventListener('click', () => { clearInterval(beat); end = 0; left = seconds * 1000; show(); say(words.rest); });
  document.addEventListener('visibilitychange', () => { if (end && !document.hidden) tick(); });
}
```

`wg-status` is in `tables.md`, `wg-hidden` and `wg-slider-head` in `numbers.md`, `wg-text` and `wg-label` in `switches.md`.

## Voice

*Ordinary key* from `sound-and-touch.md` for the timer. The player and the listener stay silent themselves: a tick over someone's voice, or into an open microphone, is noise.

## Never

- Sound or a microphone that starts without a press.
- Bars that dance while nothing plays, or a grille that moves when it hears nothing.
- A listener that does not say what happens with the sound.
- A timer that is read aloud every second, or one that pushes the user to hurry.
- A meter for progress.
