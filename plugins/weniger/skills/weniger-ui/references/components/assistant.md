# Assistant

Part of Weniger UI. Read it with `controls.md` when the work shows a chat, or an agent that does something for the user. It builds on `buttons.md`, `fields.md`, `accordion.md` and *Status* in `tables.md`: take their code too. Six parts.

| Part | For | Look |
|---|---|---|
| Conversation | What was asked and answered, and the field to ask in. | Text on a tile, a sunk field below it. |
| Steps | What the assistant does now, and what it did. | One line with a lamp that folds open. |
| Sources | Where a fact comes from. | The fact itself, underlined, and a list that folds open. |
| Approval | A go-ahead before something that cannot be undone. | What goes out, and two keys. |
| Change | A new text for an old one. | Both in one text, struck out and underlined. |
| Stopped or failed | Work that did not finish. | What is there stays, one line says why. |

An assistant is a part of the product, not a character: no face, no name with a sparkle, no colour of its own. Say what it does in the words of the product.

## Conversation

- **What the user said** stands right, on a flat surface without an edge or a shadow, because it cannot be pressed. **The answer** has no surface at all: it is text to read, in `reading`, at most 65 characters wide.
- Headings, lists and tables in an answer take the text styles of the page and the table from `tables.md`. What a model writes is text: never put it in the page as raw HTML.
- **An answer that comes in** fades in as it arrives, at the pace it arrives. No caret, no typing sound, no fake delay.
- **The place of the reader:** the log follows the answer while the user is at the bottom. Scrolling up lets go at once, and a key "Newest" appears in the row above the field, never floating over the text. Folding something open lets go too.
- **The field** is one sunk well with the key inside it. It grows with the text up to five lines, then scrolls. Enter sends, Shift and Enter starts a new line; it does nothing while an input method is composing.
- **One key, two jobs:** Send, and Stop while something runs, in the same place. Send is flat while there is nothing to send, and a dark key when there is: the accent stays free for an approval. Escape stops too.
- Typing goes on while the assistant works. Enter then keeps the text and gives the Stop key a small push.
- Up to three questions to start with, as keys above the field, each a whole question or task. They rest while something runs.
- Empty: one question in `text` and one line about what it can help with. No greeting.
- The log can be scrolled with the keyboard. A screen reader hears the answer once, when it is complete, from a hidden line with `role="status"`, not word by word.

```html
<div class="wg-talk">
  <div class="wg-talk-log" tabindex="0" role="region" aria-label="Conversation">
    <div class="wg-turns">
      <p class="wg-mine">Who has to pay?</p>
      <div class="wg-theirs" role="group" aria-label="Answer"><p class="wg-answer">Two clients are late, together €3,340.00.</p></div>
    </div>
  </div>
  <div class="wg-asks">
    <button type="button" class="wg-key">Remind Studio Vos</button>
    <button type="button" class="wg-key wg-newest" hidden><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2v8M2.8 6.8 6 10l3.2-3.2"/></svg>Newest</button>
  </div>
  <form class="wg-composer">
    <textarea rows="1" placeholder="Ask about your invoices" aria-label="Your question"></textarea>
    <button type="submit" class="wg-round wg-send" aria-label="Send" aria-disabled="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10V2M2.8 5.2 6 2l3.2 3.2"/></svg></button>
    <button type="button" class="wg-round wg-stop" aria-label="Stop" hidden><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="1.5" width="9" height="9" rx="1.5" fill="currentColor"/></svg></button>
  </form>
  <span class="wg-hidden" role="status"></span>
</div>
```

Give `.wg-talk` a height: the log takes what the rest leaves.

```css
.wg-talk{ display:flex; flex-direction:column; min-height:0; color:var(--color-fg) }
.wg-talk-log{ flex:1; min-height:0; overflow-y:auto; overscroll-behavior:contain; scrollbar-width:thin; scrollbar-color:var(--color-mu) transparent }
.wg-talk-log:focus-visible{ outline-offset:-2px }
.wg-turns{ display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-6); padding:var(--space-4) var(--space-1) var(--space-6) }
.wg-mine, .wg-answer{ margin:0; font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading); white-space:pre-wrap; overflow-wrap:anywhere }
.wg-mine{ justify-self:end; max-width:80%; padding:var(--space-3) var(--space-4); border-radius:var(--radius-card); background:var(--color-sunk-b) }
.wg-theirs{ display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-2) }
.wg-answer{ max-width:65ch }
.wg-answer > .wg-new{ animation:wg-new var(--duration-fade) backwards }
@keyframes wg-new{ from{ opacity:0 } }
.wg-asks{ display:flex; flex-wrap:wrap; gap:var(--space-2); padding:var(--space-4) 0 var(--space-3); border-top:1px solid var(--color-line) }
.wg-newest{ margin-left:auto }
.wg-newest[hidden], .wg-composer > [hidden]{ display:none }
.wg-composer{ display:flex; align-items:flex-end; gap:var(--space-2); padding:var(--space-1); border-radius:var(--radius-tile);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-composer:has(textarea:focus-visible){ outline:2px solid var(--color-accent-ink); outline-offset:2px }
.wg-composer textarea{ flex:1; min-width:0; box-sizing:border-box; field-sizing:content; align-self:center; min-height:40px; max-height:136px; margin:0; padding:var(--space-2) var(--space-2) var(--space-2) var(--space-4); border:0; outline:0; background:none; resize:none; color:var(--color-fg);
  scrollbar-width:thin; scrollbar-color:var(--color-mu) transparent; font-family:var(--font-reading); font-size:var(--text-reading); line-height:var(--leading-reading); font-weight:var(--weight-reading) }
.wg-composer textarea::placeholder{ color:var(--color-mu); opacity:1 }
.wg-composer .wg-dark-key{ flex:none; width:44px; padding:0; justify-content:center }
@media (prefers-reduced-motion: reduce){ .wg-answer > .wg-new{ animation:none } }
@media (forced-colors: active){ .wg-composer, .wg-mine{ border:1px solid CanvasText } }
```

`calm`, `rise` and the other small helpers are under *From a script* in `motion.md`.

```js
// The field with its one key. send(text) starts the work, stop() ends it; call busy(true) and busy(false) around it.
function composer(form, asks, { send, stop }){
  const area = form.querySelector('textarea'), [go, halt] = form.querySelectorAll('button');
  let running = false;
  const show = () => {
    const has = !!area.value.trim(), held = document.activeElement === halt;
    go.hidden = running; halt.hidden = !running; go.setAttribute('aria-disabled', !has);
    go.className = (has ? 'wg-dark-key' : 'wg-round') + ' wg-send';
    asks.forEach(k => k.setAttribute('aria-disabled', running));
    if (held && !running) area.focus({ preventScroll: true });
  };
  const submit = () => {
    const text = area.value.trim(); if (!text) return;
    if (running) { if (!calm.matches) halt.animate([{ translate: '0' }, { translate: '0 -4px', offset: .3 }, { translate: '0' }], { duration: 260, easing: 'ease-out' }); return; }
    area.value = ''; show(); send(text);
  };
  form.addEventListener('submit', e => { e.preventDefault(); submit(); });
  area.addEventListener('input', show);
  area.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); }
    if (e.key === 'Escape' && running) stop();
  });
  halt.addEventListener('click', stop);
  asks.forEach(k => k.addEventListener('click', () => { if (!running) send(k.textContent.trim()); }));
  show();
  return { busy(on){ running = on; show(); } };
}

// The log follows what comes in until the user scrolls up. Call down() when a question is sent.
function follow(log, newest){
  let on = true;
  const gap = () => log.scrollHeight - log.scrollTop - log.clientHeight;
  const seen = () => { if (gap() < 12) on = true; newest.hidden = on || gap() < 48; };
  const go = () => log.scrollTo({ top: log.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' });
  const letGo = () => { if (log.scrollHeight > log.clientHeight) on = false; };
  log.addEventListener('wheel', e => { if (e.deltaY < 0) letGo(); }, { passive: true });
  log.addEventListener('touchmove', letGo, { passive: true });
  log.addEventListener('keydown', ({ target, key }) => { if (target === log && ['ArrowUp', 'PageUp', 'Home'].includes(key)) letGo(); });
  log.addEventListener('pointerdown', ({ target }) => { if (target === log || target.closest('summary, .wg-ref')) letGo(); });
  log.addEventListener('scroll', seen);
  new ResizeObserver(() => on ? go() : seen()).observe(log.firstElementChild);
  const down = () => { on = true; newest.hidden = true; go(); };
  newest.addEventListener('click', () => { down(); log.focus({ preventScroll: true }); });
  return { down };
}

// Adds a piece of the answer as it arrives.
function add(answer, text){ const s = document.createElement('span'); s.className = 'wg-new'; s.textContent = text; answer.append(s); }
```

## Steps

- One line says what happens now, in plain words with a verb: "Comparing them with payments". The orange lamp says it is live. On the right stand the seconds, counted for real. That line takes the place of dots, a shimmer and "Thinking".
- When it is done the lamp turns green and the line says what was done: "Checked 24 invoices", with the total time.
- Folded open, every step has its own line and what it found: "3 open". A step that is done has a green lamp.
- Show what it did, not what it thought. Names of tools and models stay out of it, unless the user is the one who builds them.
- Work of less than a second needs no steps.
- A closed line never hides a failure: see *Stopped or failed*.

```html
<details class="wg-fold wg-steps">
  <summary><span class="wg-status"><span></span></span><span class="wg-fold-now"></span><span class="wg-fold-key" aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></span></summary>
  <ol></ol>
</details>
```

```css
.wg-fold:is(.wg-steps, .wg-sources) summary{ min-height:44px }
.wg-steps ol, .wg-sources ul{ list-style:none; margin:0; padding:0 0 var(--space-2) }
.wg-steps .wg-fold-now, .wg-steps li > :last-child{ font-variant-numeric:tabular-nums; white-space:nowrap }
.wg-steps li{ display:flex; align-items:center; justify-content:space-between; gap:var(--space-4); min-height:36px; color:var(--color-mu);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-steps li + li{ border-top:1px solid var(--color-line) }
.wg-steps li > :last-child, .wg-sources small{ font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label) }
```

```js
// const s = steps(el); s.start('Comparing them with payments'); s.found('3 open'); s.end('ok', 'Checked 24 invoices')
// End with 'ok' when it worked, 'attention' when it failed, and nothing when the user stopped it.
function steps(el){
  const lamp = el.querySelector('.wg-status'), text = lamp.firstElementChild, time = el.querySelector('.wg-fold-now'), list = el.querySelector('ol');
  const begin = new Date(), secs = t => Math.floor((new Date() - t) / 1000) + ' s', light = (x, s) => s ? x.dataset.status = s : x.removeAttribute('data-status');
  const say = t => { if (text.textContent !== t) { text.textContent = t; rise(text); } };
  let row, clock;
  const close = (status, out) => { clearInterval(clock); if (!row) return; light(row.firstChild, status); row.lastChild.textContent = out; row = null; };
  return {
    start(name){
      close('ok', ''); row = document.createElement('li'); row.append(document.createElement('span'), document.createElement('span'));
      row.firstChild.className = 'wg-status'; row.firstChild.textContent = name; list.append(row); light(row.firstChild, 'attention'); light(lamp, 'attention'); say(name);
      const now = new Date(), here = row, tick = () => { here.lastChild.textContent = time.textContent = secs(now); }; tick(); clock = setInterval(tick, 1000);
    },
    found(what){ close('ok', what); },
    end(status, line){ close(status, status === 'attention' ? 'Failed' : status ? '' : 'Stopped'); light(lamp, status); say(line); time.textContent = secs(begin); }
  };
}
```

## Sources

- The fact in the sentence is the source: an invoice number, a date, a title. It is underlined and can be pressed. No raised numbers, and no card that floats up.
- Below the answer one row, "From 3 invoices", folds open to the list. Pressing a fact opens it and marks its row; pressing again closes it.
- A row holds what the assistant read there: the name, the fact, the value. If the source has a page, the row is a link.
- An answer without a source says so in words. Never show a source that was not read.

```html
<p class="wg-answer">Studio Vos is 16 days late with <button type="button" class="wg-ref" data-source="0142" aria-expanded="false" aria-label="0142, show the source">0142</button>.</p>
<details class="wg-fold wg-sources">
  <summary><span>From 1 invoice</span><span class="wg-fold-now">Read today</span><span class="wg-fold-key" aria-hidden="true"><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></span></summary>
  <ul><li data-source="0142"><span>0142</span><span>Studio Vos<small>Due 12 May, 16 days late</small></span><span>€1,240.00</span></li></ul>
</details>
```

```css
.wg-ref{ position:relative; padding:0; border:0; background:none; color:inherit; font:inherit; font-variant-numeric:tabular-nums; cursor:pointer; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px }
.wg-ref::after{ content:""; position:absolute; inset:-10px -4px }
.wg-ref[aria-expanded="true"]{ text-decoration-thickness:3px }
.wg-sources::details-content{ overflow-clip-margin:var(--space-3) }
.wg-sources li{ display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:0 var(--space-3); min-height:56px; padding:var(--space-2) var(--space-3); border-radius:var(--radius-key); transition:background-color var(--duration-fade);
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text); font-variant-numeric:tabular-nums }
.wg-sources li[data-on]{ background:var(--color-sunk-b) }
.wg-sources small{ display:block; color:var(--color-mu) }
@media (forced-colors: active){ .wg-sources li[data-on]{ outline:2px solid Highlight } }
```

```js
function sources(answer, fold){
  const refs = [...answer.querySelectorAll('.wg-ref')], rows = [...fold.querySelectorAll('li')];
  let on = null;
  const mark = id => { on = id; refs.forEach(r => r.setAttribute('aria-expanded', r.dataset.source === id)); rows.forEach(r => r.toggleAttribute('data-on', r.dataset.source === id)); };
  refs.forEach(r => r.addEventListener('click', () => {
    const id = r.dataset.source, same = on === id; mark(same ? null : id); fold.toggleAttribute('open', !same);
    if (!same) setTimeout(() => rows.find(x => x.dataset.source === id)?.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' }), ms('--duration-travel'));
  }));
  fold.addEventListener('toggle', () => { if (!fold.hasAttribute('open')) mark(null); });
}
```

## Approval

- Only before something that cannot be undone or that leaves the product: a mail, a payment, a deletion. What can be undone, the assistant does, and says so with an "Undo" (`overlays.md`). Asking for everything teaches people to press yes.
- It shows exactly what happens: to whom, with the full email address and not only the name, about what, and the full text that goes out. That text is a field, so it can be changed here.
- The orange lamp and "Waits for you". Nothing is chosen beforehand and no clock runs.
- Two keys that name what they do: "Send reminder" and "Don't send". The key that goes on is the primary, if the view has no other: it is the one thing that waits. If it deletes something, or the accent is taken, it is a dark key, as in a dialog.
- No "Always allow" beside it. That is a setting, and it belongs with the settings.
- After the choice the block becomes one line that says what happened, with the time: "Sent to Studio Vos at 14:02", or "Not sent. Studio Vos got nothing". The focus goes to that line. Say "sent" only when it was.

```html
<div class="wg-ask" role="group" aria-label="Reminder, waits for your answer">
  <span class="wg-status" data-status="attention">Waits for you</span>
  <dl class="wg-ask-to"><dt>Mail to</dt><dd>Studio Vos, the full email address</dd><dt>About</dt><dd>Invoice 0142, €1,240.00</dd></dl>
  <div class="wg-field"><label class="wg-field-label" for="mail">Text</label><textarea class="wg-input" id="mail">Hi Eva, invoice 0142 was due on 12 May. Could you have a look?</textarea></div>
  <div class="wg-ask-keys"><button type="button" class="wg-key">Don’t send</button><button type="button" class="wg-primary">Send reminder</button></div>
</div>
```

```css
.wg-theirs > .wg-ask{ margin-top:var(--space-4) }
.wg-ask{ display:grid; grid-template-columns:minmax(0,1fr); gap:var(--space-4); color:var(--color-fg) }
.wg-ask > .wg-status, .wg-ask-to, .wg-line{ font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-ask-to{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:var(--space-1) var(--space-4); margin:0 }
.wg-ask-to dt{ color:var(--color-mu) }
.wg-ask-to dd{ margin:0; overflow-wrap:anywhere }
.wg-ask textarea.wg-input{ field-sizing:content; padding:var(--space-3); resize:none }
.wg-ask-keys{ display:flex; flex-wrap:wrap; justify-content:flex-end; gap:var(--space-2) }
.wg-line{ display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:var(--space-2) var(--space-4); min-height:44px; color:var(--color-fg) }
.wg-line:focus{ outline:0 }
```

```js
// What is left after a choice: one line, with a way back where there is one. status: 'ok' or nothing.
function settle(block, status, text, key, back){
  const line = document.createElement('div'), said = document.createElement('span');
  line.className = 'wg-line'; line.tabIndex = -1; said.className = 'wg-status'; said.textContent = text; if (status) said.dataset.status = status; line.append(said);
  if (key) { const b = document.createElement('button'); b.type = 'button'; b.className = 'wg-key'; b.textContent = key; b.addEventListener('click', () => { line.replaceWith(block); block.querySelector('button').focus({ preventScroll: true }); back?.(); }); line.append(b); }
  block.replaceWith(line); line.focus({ preventScroll: true }); rise(said); return line;
}
```

## Change

- Old and new stand in one text: what goes is struck out and quiet, what comes is heavier with a line under it. No red and green: green means done here, and it would be colour alone.
- Three choice keys above it (`fields.md`): "Changes", "Old", "New". The key stays down at what you look at, and the text keeps its place.
- "Keep old" and "Use new text". Using it can be undone, so it happens at once, and the line that is left has "Undo".
- If a change alters more than the wording, such as a term or an amount, the answer says so in a sentence above it.

```html
<div class="wg-ask wg-change">
  <fieldset class="wg-group"><legend class="wg-hidden">Show</legend><div class="wg-keys">
    <label class="wg-key"><input type="radio" name="show" checked>Changes</label><label class="wg-key"><input type="radio" name="show">Old</label><label class="wg-key"><input type="radio" name="show">New</label></div></fieldset>
  <div class="wg-change-text"><p>You <del>must pay</del> <ins>can pay</ins> within <del>14</del> <ins>30</ins> days.</p><p aria-hidden="true">You must pay within 14 days.</p><p aria-hidden="true">You can pay within 30 days.</p></div>
  <div class="wg-ask-keys"><button type="button" class="wg-key">Keep old</button><button type="button" class="wg-dark-key">Use new text</button></div>
</div>
```

```css
.wg-change .wg-keys{ margin:0 }
.wg-change-text{ display:grid; font-family:var(--font-reading); font-size:var(--text-reading); line-height:calc(var(--leading-reading) + 4px); font-weight:var(--weight-reading) }
.wg-change-text > p{ grid-area:1 / 1; margin:0; transition:opacity var(--duration-fade) }
.wg-change-text > [aria-hidden="true"]{ opacity:0; visibility:hidden }
.wg-change del{ color:var(--color-mu); text-decoration-thickness:1px }
.wg-change ins{ text-decoration:none; font-weight:var(--weight-text); border-bottom:2px solid var(--color-fg) }
```

```js
function change(el){
  const texts = [...el.querySelectorAll('.wg-change-text > p')];
  el.querySelectorAll('.wg-keys input').forEach((key, i) => key.addEventListener('change', () => texts.forEach((t, k) => t.setAttribute('aria-hidden', k !== i))));
}
```

## Stopped or failed

- **Stopped by the user:** what was written stays, and a line under it says "You stopped it here", with "Go on". The lamp is an open ring: nothing is wrong. The line of the steps then says how far it came, "Read 24 invoices", so nothing is said twice. A new question takes the place of going on.
- **Failed:** the steps say which one, with the orange lamp: "The bank did not answer". The answer then says three things: what did work, that nothing changed (or what did), and what to do now. One key, "Try again".
- Do not try again without end behind the scenes, and do not apologise at length.
- An assistant that does not know says so, and says where the answer can be found.

```html
<div class="wg-line"><span class="wg-status">You stopped it here</span><button type="button" class="wg-key">Go on</button></div>
```

## Voice

From `sound-and-touch.md`: *Primary action* for Send, *Ordinary key* for Stop, *Something that opens* for the steps and the sources, *Confirmed* when something was sent. Text that comes in is silent.

## Never

- Bouncing dots, a shimmer, a glowing orb or a gradient that means "AI".
- "Thinking" as the only thing the user gets to see.
- Sending, paying or deleting without an approval, or an approval that leaves out part of what goes.
- A log that pulls the reader down, or a page that jumps while text comes in.
- A count of tokens or context for someone who only wants an answer. If the conversation gets too long, say what to do.
- A made-up step, second or source.
