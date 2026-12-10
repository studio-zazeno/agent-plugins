# Buttons

Part of Weniger UI. Read it with `controls.md` when the work touches a button. Four kinds, each for one job.

| Kind | For | Look |
|---|---|---|
| Primary | The one action that matters in this view (principle 4). | A pill in the accent, 44 high. |
| Dark key | An action that must stand out in a tile or panel whose view already has its primary. | The same pill in ink. |
| Secondary | Every other action. | A pill or key, raised, in the light surface. |
| Round key | One step: plus, minus, next, close. | A 44 px circle, raised, an icon only. |
| Signal | A single action that starts something, shown as the focus of a tile. | A round accent button set in a sunk well. |

The accent marks one action per view (principle 14): the primary or a signal, never both side by side.

## Primary

- 44 px high, radius 22. Padding 20 px on the side of the label and 14 px on the side of the icon, with 8 px between them. The icon sits in an 18 px box.
- Accent surface, top to bottom, with a 1 px highlight on top and one soft shadow below. Label and icon in `--on-accent`: dark, not white (see `tokens.md`).
- An action that takes time shows it on the button itself: "Send", then "Sending" with a spinner in place of the icon, then "Sent" with a small green lamp and a check. Each new label rises in (see *Labels* in `controls.md`). The button keeps its width.

## Dark key

The primary's shape and behaviour, in ink: `--ink-a` to `--ink-b`, label in `--on-ink`, shadow `--sh-ink`. Use it where the accent already marks something else in the view, such as a send button inside a tile on a page whose primary action is elsewhere.

```html
<button class="wg-dark-key" type="button">
  <svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M6 10V2M2.8 5.2 6 2l3.2 3.2"/>
  </svg>
  <span>Send</span>
</button>
```

```css
.wg-dark-key{
  height:44px; padding:0 20px 0 14px; border-radius:22px;
  display:inline-flex; align-items:center; gap:8px;
  background:linear-gradient(180deg,var(--ink-a),var(--ink-b));
  color:var(--on-ink); font-size:13px; line-height:18px; font-weight:600;
  box-shadow:var(--sh-ink);
  transition:transform .16s var(--soft), filter .2s var(--soft);
}
.wg-dark-key:hover{ filter:brightness(1.03) }
.wg-dark-key:active{ transform:translateY(1px); transition-duration:.1s }
.wg-icon{ fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round }
```

For the primary, swap the background for the accent and the colour for `--on-accent`.

## Secondary

- 40 or 44 px high. A pill (radius half the height) on its own, radius 12 when it sits in a form.
- Raised: `--raise-a` to `--raise-b` with `--sh-raise`, label in `--fg`.
- Pressed it sinks: the raised surface fades out and the sunk surface shows (*A pressed key* in `motion.md`).

## Round key

- 44 px circle (40 where space is tight), raised, with a 12 px icon centred.
- No visible text, so an `aria-label` that names the step: "More variants", not "Plus".
- In pairs (minus and plus), the value between them is a number in tabular figures that rolls to its new value (principle 19).

## Signal

- A sunk well of 80 px, with the button 8 px inside it (64 px). The button is the accent, top to bottom, with a 1 px highlight and a thin dark edge below. The icon is in `--on-accent`.
- When pressed it sinks to 0.92 of its size and springs back, and a ring in the accent spreads once into the well.
- A short label below it says what happens or what just happened.

## Voice

From the table in `sound-and-touch.md`: primary action for primary, dark key and signal; ordinary key for secondary and round keys. A busy button that finishes plays *Confirmed*; one that fails plays *Refused*.

## Never

- Two primary buttons, or a primary next to a signal.
- White text on the accent: it fails contrast.
- A press that only changes colour.
- A round key without an `aria-label`.
- A spinner without a label that says what is happening, or a button that changes width while it works.
- The accent on a secondary button "for emphasis".
