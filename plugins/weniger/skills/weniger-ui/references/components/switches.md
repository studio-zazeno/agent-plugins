# Switches

Part of Weniger UI. Read it with `controls.md` when the work touches an on/off setting or a choice between two positions. Two kinds.

| Kind | For | Look |
|---|---|---|
| Toggle row | A setting that is on or off. | A row with a label and a small switch on the right; the whole row is the button. |
| Two-position switch | A choice between two named states, such as light and dark. | A sunk track with a raised thumb and an icon on each side. |

## Toggle row

- The row is one `<button>` with `aria-pressed`. On the left the label (text style) with a short note under it (label style); on the right the switch. The whole row is the hit area, so the small switch never has to be.
- The switch: a sunk track of 40 × 24 px, radius 12, with a raised thumb of 20 px, 2 px inside it (radius 10: concentric).
- **On:** the thumb travels to the right, and a green fill fades into the track (0.35 s). The position says on; the green only confirms it (principle 3).
- **Moving:** the thumb eases with `--soft` in 0.25 s and never overshoots, because it lives in a track (principle 17).
- **Pressing:** while the finger is down, the thumb stretches to 1.25 × its width, from the side it is on. It shows that it is about to move.
- Rows in a group are divided by hairlines (`--line`), never by empty space alone (principle 12).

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
.wg-toggle{ display:flex; align-items:center; justify-content:space-between; gap:8px;
  width:100%; min-height:44px; text-align:left }
.wg-toggle-text{ display:flex; flex-direction:column }
.wg-switch{ position:relative; flex:none; width:40px; height:24px; border-radius:12px;
  background:linear-gradient(180deg,var(--sunk-a),var(--sunk-b)); box-shadow:var(--sh-sunk) }
.wg-switch::before{ content:""; position:absolute; inset:0; border-radius:inherit;
  background:var(--ok); opacity:0; transition:opacity .35s var(--soft) }
.wg-thumb{ position:absolute; top:2px; left:2px; width:20px; height:20px; border-radius:10px;
  background:linear-gradient(180deg,var(--raise-a),var(--raise-b)); box-shadow:var(--sh-raise);
  transform-origin:0 50%; transition:transform .25s var(--soft) }
.wg-toggle[aria-pressed="true"] .wg-switch::before{ opacity:1 }
.wg-toggle[aria-pressed="true"] .wg-thumb{ transform:translateX(16px); transform-origin:100% 50% }
.wg-toggle:active .wg-thumb{ transform:scaleX(1.25) }
.wg-toggle[aria-pressed="true"]:active .wg-thumb{ transform:translateX(16px) scaleX(1.25) }
```

## Two-position switch

- One `<button>` with `aria-pressed` and an `aria-label` that names both states ("Light or dark page").
- A sunk track of 88 × 44 px, radius 22. A raised thumb of 40 × 36 px, 4 px inside it (radius 18: concentric).
- An icon of 16 px on each side, centred in its half. The icon under the thumb is in `--fg`, the other in `--mu`; the icons may turn a little as the thumb passes them.
- The thumb travels in 0.25 s with `--soft`, no overshoot.
- A label next to the switch names the setting, and a note under it names the current state ("View", "Dark"). The note changes with the state and rises in.

## Voice

*Switch on / off* from `sound-and-touch.md`: the pitch rises when it turns on and falls when it turns off.

## Never

- A thumb that bounces past the end of its track.
- On and off shown only by the colour of the track.
- The label inside the track ("ON", "OFF").
- A switch that saves only after a separate button: a switch acts at once. If the change needs confirming, it is not a switch but a button.
- A hit area the size of the small switch alone.
