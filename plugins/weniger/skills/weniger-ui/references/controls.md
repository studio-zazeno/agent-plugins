# Controls

Part of Weniger UI. Read it in rework and build as soon as the work touches anything a hand can press, flip, pick or drag. It holds what every control shares. Each family has its own file in `components/`, which builds on this one.

## A control is an object

Treat every control as a physical part: a key, a switch, a knob. It sits at one of the three levels (principle 5), and it moves the way that part would move.

| Part | Level | Tokens |
|---|---|---|
| Track, well, input field | sunk | `--sunk-a`, `--sunk-b`, `--sh-sunk` |
| The tile or card the control sits on | resting | `--rest-a`, `--rest-b` |
| Key, thumb, knob, chip | raised | `--raise-a`, `--raise-b`, `--sh-raise` |
| The one primary action, the one thing that matters | raised, in accent | `--accent`, `--on-accent` |
| A dark key: an action that must stand out where the accent is taken | raised, in ink | `--ink-a`, `--ink-b`, `--on-ink` |

Every surface is a gradient of its two tones, top to bottom (principle 15).

## Sizes

- Height: 36, 40 or 44 px. On phones the hit area is at least 44 px; a smaller visible part may sit inside a 44 px button.
- Radius: a pill is half its height. A part inside a part follows principle 7: inner radius = outer radius minus the gap. A 44 px track with a 4 px gap holds a 36 px thumb with radius 18.
- Spacing on the 4 px grid. Icons in controls are 12 to 20 px, all with the same stroke weight.

## States

Every state must read in greyscale (principle 3). Depth and position carry the state; colour only confirms it.

| State | What changes |
|---|---|
| Rest | The part sits at its level. |
| Hover (pointer only) | At most a hint: `filter: brightness(1.03)`. Never a new colour or a new shadow. |
| Pressed | The part moves 1 px down and its label moves with it, in 0.1 s (principle 8). A key loses its raise: see *A pressed key* in `motion.md`. |
| Selected or on | The part takes a new position (a thumb on the other side, a key that stays down), and a lamp or a fill confirms it. |
| Focus (keyboard) | A ring, never colour alone: `:focus-visible{ outline:2px solid var(--accent); outline-offset:2px }`. It shows for the keyboard only, follows the radius, and sits on the surface around the control, where the accent keeps 3:1 in light and dark. |
| Disabled | The part drops to the resting level, without its raise or its shadow, and the label turns `--mu`. Never only lower opacity. |
| Busy | The label says what is happening ("Sending"), and a small spinner replaces the icon. The width does not change. |

## Labels

A label names the function, in sentence case, beside or on the control (principle 2). A control without visible text has an `aria-label` that says the same thing. When a label changes with the state ("Send", "Sending", "Sent"), the new label rises in: from 7 px lower, transparent and slightly blurred, to its place in 0.45 s with `--soft`.

## Every control

- Is a real `<button>`, `<input>` or `<select>` underneath, so keyboard and screen readers work without extra code.
- A toggle has `aria-pressed`; something that opens has `aria-expanded`.
- Answers the hand within 0.1 s and can be interrupted (principle 20).
- Takes the voice for its kind from `sound-and-touch.md`, if the user wants sound.
