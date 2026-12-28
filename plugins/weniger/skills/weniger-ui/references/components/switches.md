# Switches

Part of Weniger UI. Read it with `controls.md` when the work touches an on/off setting or a choice between two positions. Two kinds.

| Kind | For | Look |
|---|---|---|
| Toggle row | A setting that is on or off. | A row with a label and a small switch on the right; the whole row is the button. |
| Two-position switch | A choice between two named states, such as light and dark. | A sunk track with a raised thumb and an icon on each side. |

## Toggle row

- The row is one `<button>` with `aria-pressed`. If the site already has a correct `role="switch"` with `aria-checked`, keep that. On the left the label (text style) with a short note under it (label style), which makes the row 64 px high; on the right the switch. The whole row is the hit area, so the small switch never has to be.
- The switch: a sunk track of 40 × 24 px, `--radius-key`, with a raised thumb of 20 px, 2 px inside it (2 px less radius: concentric).
- **On:** the thumb travels to the right, and a green fill fades into the track (`--duration-fade`). In dark the green is deeper and the thumb turns light with it, so it stands clear of the green; off, it stays as quiet as the other raised parts. The position says on; the green only confirms it (principle 3).
- **Moving:** the thumb eases with `--ease-travel` in `--duration-travel` and never overshoots, because it lives in a track (principle 17).
- **Pressing:** while the finger is down, the thumb stretches to 1.25 × its width, from the side it is on. It shows that it is about to move. The transform origin stays the same in every state: one that flips makes the thumb jump on release. With reduced motion the stretch goes.
- Rows in a group are divided by hairlines (`--color-line`), never by empty space alone (principle 12).

```html
<button class="wg-toggle" type="button" aria-pressed="false">
  <span class="wg-toggle-text">
    <span class="wg-text">Inclusive</span>
    <span class="wg-label">Check the edge cases</span>
  </span>
  <span class="wg-switch" aria-hidden="true"><span class="wg-thumb"></span></span>
</button>
```

```css
.wg-toggle{ border:0; padding:0; background:none; color:inherit; cursor:pointer;
  display:flex; align-items:center; justify-content:space-between; gap:var(--space-2);
  width:100%; min-height:44px; text-align:left;
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-toggle:has(.wg-label){ min-height:64px }
.wg-toggle + .wg-toggle{ border-top:1px solid var(--color-line) }
.wg-toggle-text{ display:flex; flex-direction:column }
.wg-text{ font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-label{ font-family:var(--font-label); font-size:var(--text-label); line-height:var(--leading-label); font-weight:var(--weight-label); color:var(--color-mu) }
.wg-switch{ position:relative; flex:none; width:40px; height:24px; border-radius:var(--radius-key);
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-switch::before{ content:""; position:absolute; inset:0; border-radius:inherit;
  background:var(--color-ok-fill, var(--color-ok)); box-shadow:var(--shadow-sunk); opacity:0; transition:opacity var(--duration-fade) }
.wg-thumb{ position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:max(0px, calc(var(--radius-key) - 2px));
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise);
  transform:translateX(0) scaleX(1); transform-origin:0 50%; transition:transform var(--duration-travel) var(--ease-travel) }
.wg-thumb::before{ content:""; position:absolute; inset:0; border-radius:inherit;
  background:linear-gradient(180deg,var(--color-thumb-a, var(--color-raise-a)),var(--color-thumb-b, var(--color-raise-b))); opacity:0; transition:opacity var(--duration-fade) }
.wg-toggle[aria-pressed="true"] :is(.wg-switch, .wg-thumb)::before{ opacity:1 }
.wg-toggle[aria-pressed="true"] .wg-thumb{ transform:translateX(16px) scaleX(1) }
@media (prefers-reduced-motion: no-preference){
  .wg-toggle:active .wg-thumb{ transform:translateX(0) scaleX(1.25) }
  .wg-toggle[aria-pressed="true"]:active .wg-thumb{ transform:translateX(11px) scaleX(1.25) }
}
```

In a style that draws its levels with a line instead of a shadow, keep that line free: with a 2 px line, a 16 px thumb 4 px inside the track.

## Two-position switch

- One `<button>` with `aria-pressed` and an `aria-label` that starts with the visible label and names both states ("View: light or dark page"); link the note with the current state through `aria-describedby`.
- A sunk track of 88 × 44 px, `--radius-pill`. A raised thumb of 40 × 36 px, 4 px inside it (4 px less radius: concentric).
- An icon of 16 px on each side, centred on the place where the thumb rests. The icon under the thumb is in `--color-fg`, the other in `--color-mu`; the icons may turn a little as the thumb passes them.
- The thumb travels in `--duration-travel` with `--ease-travel`, no overshoot.
- A label next to the switch names the setting, and a note under it names the current state ("View", "Dark"). The note changes with the state and rises in.

```html
<button type="button" class="wg-two" aria-pressed="false" aria-label="View: light or dark page" aria-describedby="view-note">
  <svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.75"/><path d="M8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.4 3.4l.7.7M11.9 11.9l.7.7M3.4 12.6l.7-.7M11.9 4.1l.7-.7"/></svg>
  <svg class="wg-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.5A6 6 0 0 1 6.5 2.5a6 6 0 1 0 7 7Z"/></svg>
</button>
```

```css
.wg-two{ position:relative; isolation:isolate; flex:none; width:88px; height:44px; padding:0; border:0; border-radius:var(--radius-pill); cursor:pointer;
  background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-two::before{ content:""; position:absolute; z-index:-1; top:4px; left:4px; width:40px; height:36px; border-radius:max(0px, calc(var(--radius-pill) - 4px));
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:transform var(--duration-travel) var(--ease-travel) }
.wg-two[aria-pressed="true"]::before{ transform:translateX(40px) }
.wg-two .wg-icon{ position:absolute; top:14px; left:16px; color:var(--color-fg); transition:color var(--duration-fade) }
.wg-two .wg-icon + .wg-icon{ left:56px; color:var(--color-mu) }
.wg-two[aria-pressed="true"] .wg-icon{ color:var(--color-mu) }
.wg-two[aria-pressed="true"] .wg-icon + .wg-icon{ color:var(--color-fg) }
```

## Voice

*Switch on / off* from `sound-and-touch.md`: the pitch rises when it turns on and falls when it turns off.

## Never

- A thumb that bounces past the end of its track.
- On and off shown only by the colour of the track.
- The label inside the track ("ON", "OFF").
- A switch that saves only after a separate button: a switch acts at once. If the change needs confirming, it is not a switch but a button.
- A hit area the size of the small switch alone.
