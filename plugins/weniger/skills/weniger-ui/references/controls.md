# Controls

Part of Weniger UI. Read it in rework and build as soon as the work touches anything a hand can press, flip, pick or drag. It holds what every control shares. Each family has its own file in `components/`, which builds on this one.

## A control is an object

Treat every control as a physical part: a key, a switch, a knob. It sits at one of the three levels (principle 5), and it moves the way that part would move.

| Part | Level | Tokens |
|---|---|---|
| Track, well, input field | sunk | `--color-sunk-a`, `--color-sunk-b`, `--shadow-sunk` |
| The tile or card the control sits on | resting | `--color-rest-a` |
| Key, thumb, knob, chip | raised | `--color-raise-a`, `--color-raise-b`, `--shadow-raise` |
| The one primary action, the one thing that matters | raised, in accent | `--color-accent`, `--color-on-accent` |
| A dark key: an action that must stand out where the accent is taken | raised, in ink | `--color-ink-a`, `--color-ink-b`, `--color-on-ink` |

A part with two tones in this table is a gradient of the two, top to bottom. A tile or card has one tone; what floats over the page, such as a menu or a dialog, runs from `--color-rest-a` to `--color-rest-b` (principle 15).

## Sizes

- Height: 36, 40 or 44 px. On phones the hit area is at least 44 px; a smaller visible part may sit inside a 44 px button.
- Radius: `--radius-pill` for a button on its own, `--radius-key` for a control in a form. A part inside a part follows principle 7: inner radius = outer radius minus the gap. A track with `--radius-pill` and a 4 px gap holds a thumb with `max(0px, calc(var(--radius-pill) - 4px))`.
- Spacing from `--space-1` to `--space-16`. Text in a field is `reading`, because a phone zooms in on anything under 16 px. Icons in controls are 12 to 20 px, all with the same stroke weight.

## States

Every state must read in greyscale (principle 3). Depth and position carry the state; colour only confirms it.

| State | What changes |
|---|---|
| Rest | The part sits at its level. |
| Hover (pointer only) | At most a hint: `filter: brightness(1.03)`. Never a new colour or a new shadow. |
| Pressed | The part moves 1 px down and its label moves with it, in `--duration-press` (principle 8). A key loses its raise: see *A pressed key* in `motion.md`. |
| Selected or on | The part takes a new position (a thumb on the other side, a key that stays down), and a lamp or a fill confirms it. |
| Focus (keyboard) | A ring, never colour alone: `:focus-visible{ outline:2px solid var(--color-accent-ink); outline-offset:2px }`. It shows for the keyboard only (a text field also shows it on a click), follows the radius, and sits on the surface around the control, where it needs 3:1 in light and dark. |
| Disabled | The part drops to the resting level, without its raise or its shadow, and the label turns `--color-mu`. On a tile, which rests too, a 1 px edge in `--color-line` keeps its shape. Never only lower opacity. |
| Error (a field) | The edge, an icon and a message that says what to do; see `components/fields.md`. Never colour alone. |
| Busy | The label says what is happening ("Sending"), and a small spinner replaces the icon. The width does not change. |

## Labels

A label names the function, in sentence case, beside or on the control (principle 2). A control without visible text has an `aria-label` that says the same thing. When a label changes with the state ("Send", "Sending", "Sent"), the new label rises in: from 7 px lower, transparent and slightly blurred, to its place in `--duration-travel` with `--ease-travel`.

## Good with nothing set

A recipe is finished as it stands: its class, its parts and your words are enough, alone and beside the others. Take the example, fill in the words and add nothing the work does not ask for. No size, colour, padding or state of your own; every choice left out is one that cannot go wrong.

A part you make yourself, for a family without a file, follows the same rule: first make it right with only a word in it, then add what this screen needs.

## Every control

- Is a real `<button>`, `<input>` or `<select>` underneath, so keyboard and screen readers work without extra code.
- A toggle has `aria-pressed`; something that opens has `aria-expanded`.
- Answers the hand within 0.1 s and can be interrupted (principle 20).
- Takes the voice for its kind from `sound-and-touch.md`, if the user wants sound.
