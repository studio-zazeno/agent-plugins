---
name: weniger-ui
description: Reworks a site, app or screen in the style of Dieter Rams, with warm greys, controls you can feel, one accent and nothing placed by accident. Use when the user asks to rework this UI, make it look like a Dieter Rams product, wants a tighter, calmer or more tactile design instead of a flat or generic one, asks for Weniger, or wants an interface audited or reduced. Four modes (rework, build, audit, reduce), all from 24 principles for purpose, depth, measure, colour, motion and honesty.
license: "© 2026 studio zazeno. CC BY-ND 4.0: use it, also at work, and share it unchanged, with credit to studio zazeno and a link to Weniger. Both addresses are in the README. The React parts in parts/ are MIT."
metadata:
  version: "0.12"
---

# Weniger UI (v0.12)

Weniger gives a site the look of a Dieter Rams product: warm greys, controls you can feel, one accent, and nothing placed by accident. The name is half of his motto, "Weniger, aber besser": less, but better. The approach is honest, quiet and thorough down to the last detail. Nothing is on screen without a reason, and every pixel is decided.

The skill changes the interface. It does not change what the site says or how it is organised.

Naming: say "inspired by Dieter Rams". Never use the Braun name or logo in a product name, and never claim affiliation.

This file routes the work. The principles below hold in every mode. The details live in `references/`, next to this file, and you read a reference only when the table says so.

The look has one file: `DESIGN.md`, with every value and what it is for. The project's own `DESIGN.md` leads; without one, the template next to this file is the style. Where the project's file describes another look than the principles do, the look in the file wins. What serves the user stays: purpose, readable state, contrast, focus, reduced motion and honesty.

## Pick the mode

Read the request and pick one mode. A mode is a word the user may say, not a command. If the request fits none, take **rework** for an existing site and **build** for something new.

| Mode | The user says, for example | What changes |
|---|---|---|
| **rework** | "Rework this site with Weniger." | The interface of an existing site. |
| **build** | "Build this with Weniger." | A new component, screen or site. |
| **audit** | "Audit this page with Weniger." "How Rams is this?" | Nothing. You score and report. |
| **reduce** | "What can go?" "Make this weniger." | Only what is removed or merged, after the user agrees. |

## What to read

Read every file in *Always* before you start. Read a file in *When needed* the moment the work reaches it.

| Mode | Always | When needed |
|---|---|---|
| rework | `references/tokens.md`, `references/review.md` | `references/examples.md` before your first rework; `references/stacks.md` before you write the tokens, when the project uses Tailwind or shadcn/ui; `references/controls.md` once the work touches a control, and with it the file for that family in `references/components/`; `parts/README.md` as well when the project is in React 19: the same controls as finished code; `references/motion.md` once anything moves or presses; `references/sound-and-touch.md` when the user wants a tick or a sound; `references/layout.md` for a board or tile grid |
| build | `references/tokens.md`, `references/review.md` | the same as rework, without the example; `references/layout.md` for the base of a new page |
| audit | `references/review.md` | the file in `references/components/` for each family on the page: its *Never* list is a checklist |
| reduce | none | `references/tokens.md` when merging leaves two values that should become one token |

The families in `references/components/`:

| File | Holds |
|---|---|
| `cards.md` | card, and a card that is one link |
| `buttons.md` | primary, dark key, secondary, round key, a key that copies, signal |
| `switches.md` | toggle row, two-position switch, chips |
| `fields.md` | text field, code, text area, select, checkbox, radio, choice keys, the form around them |
| `combobox.md` | one from a long list, by typing |
| `numbers.md` | slider, stepper |
| `tables.md` | table, list, status, and the empty, loading and failed states |
| `navigation.md` | link in text, menu, tabs |
| `accordion.md` | rows that fold open |
| `overlays.md` | dialog, drawer, menu that opens, message, undo in the same place, hint |
| `pickers.md` | date field, calendar, upload |
| `instruments.md` | dial, ruler, keypad, pad: a value set by its place |
| `sound.md` | player, listener, meter, timer |
| `figures.md` | trend, stages, people, pager, clock |
| `assistant.md` | chat, steps, sources, approval, change, stopped or failed: for an assistant or agent |

**In React 19, take the finished parts.** `parts/` holds every recipe as a working React file, with its keys, focus, states and light and dark. They come in two groups: eight that only Weniger has, such as the dial and the ruler, and the base, the ordinary ones. Use one of the eight where it fits what the screen is about, never as decoration; take the base for the rest. Copy the files the work needs, as `parts/README.md` says, and do not write a control again that is there. The recipe still says when to use which control, and its *Never* list still holds. A project that already has its own components keeps their behaviour: restyle those with the recipe, and take a part only for what is missing.

A family without a file follows `controls.md` and the principles. If a reference is missing, say so in the report and go on with the principles in this file.

## How to work

### Rework (the usual case)

1. Take stock. Read the styles and the shared components before touching anything. List the pages, the components in use, and the current colours, type sizes, radii, shadows and motion. Note the brand accent and typeface if the site has them. Look for a `DESIGN.md` in the project: if there is one, it is the style you build in; read it as it is, change nothing in it without the user's agreement, and never overwrite it, also when it is an older one from Weniger with a quality bar and no values (`references/review.md` says how to read that one). If there is none, offer to add the template that comes with this skill (`DESIGN.md`, next to this file); add it only when the user agrees.
2. Tokens first: the values from the project's `DESIGN.md`, or else the starter in `references/tokens.md`. With the starter, keep the site's brand accent as `--color-accent` if it has one; otherwise use the starter's orange. If you added the template, change the same values there.
3. Rework the shared layer: base styles, buttons, fields, cards, navigation. Most of the site changes here.
4. Go through the pages one by one and rework what the shared layer did not reach.
5. Have it scored by someone who did not build it (`references/review.md`). Fix what scores below 4 and have it scored again, at most three rounds, before you show anything.
6. Report back (see *Report*).

On a large site, do steps 1 to 3 and one page, show that, and ask before going through the rest.

### Build

Start at step 2 of rework: tokens, then the component or screen (the finished parts in React 19, elsewhere the recipes as they stand, with your words in them; set only what the work asks for), then the review and the report. If the user's brand needs another accent, ground colour or typeface, change the tokens, and with the user's agreement the same values in the project's `DESIGN.md`. The principles stay.

### Audit

Change nothing. An audit judges the style only: it does not say whether something can go live. Score the interface the way `references/review.md` describes, on the pages the user names (or the home page and one inner page if they name none). You built nothing, so you may score it yourself.

Then list at most five changes, in order of impact. For each: the element, the principle it breaks (by number), and the change in one line. End with what is already good, in one line, so the user knows what to keep.

### Reduce

Remove, never add. Go through the interface with five questions, each tied to its principles:

1. Can this element go? An element without a job, an ornamental icon, a divider that empty space already makes, a library or image the page works without. (1, 12, 24)
2. Do two actions compete? Keep one primary action per view and step the others back. (4)
3. Is there a fifth text style, a fourth depth level or a second accent? Fold it into what exists. (5, 10, 14)
4. Do two tokens, radii or shadows differ by so little that nobody would see it? Make them one. (9, 13)
5. Does something move without answering the hand? Let it stand still. (20)

Show the list first: what goes or merges, where, and why, grouped by page. Change nothing until the user agrees, and then only what they agreed to. Copy, content and images are never on the list: if a piece of text seems to have no job, name it as a question for the user instead.

### In every mode

Leave alone, unless the user asks otherwise: copy, content, images, the logo, page structure, navigation items, routes, links and behaviour. If a principle cannot be met without changing one of these, say so in the report and do not change it.

## The 24 principles

### Purpose: every element earns its place

1. **Every element has a job.** If you cannot say what it does, remove it. No decoration, no filler icons, no ornamental gradients.
2. **A label names the function.** Short, in sentence case, set beside the control it belongs to. No capitals for emphasis, no marketing words on controls.
3. **State shows without colour.** Position, depth or a lamp says on or off; colour only confirms it. Selected, pressed, disabled and focused must each be distinguishable in greyscale. A colour keeps one meaning across the product: green is on or done, the accent is the signal. A lamp sits beside its key, never in it.
4. **One primary action per view.** Everything else steps back a level. If two things look equally important, decide.

### Depth: the eye knows what can be pressed

5. **Three levels only: sunk, resting, raised.** Sunk holds input and tracks. Resting is the surface. Raised is what you can press or move. A card that is one link or one button as a whole stays resting: only what is in it, its arrow or its lamp, answers. A fourth level makes the eye stop believing any of them.
6. **Light comes from above.** A 1 px highlight on the top edge and two shadows below (one tight, one soft and offset down). Never a single grey blur on all sides.
7. **Radii are concentric.** Inner radius = outer radius minus the padding between them. A 26 px tile with 10 px padding holds a 16 px card.
8. **Pressed means lower.** A pressed or selected control sinks a level and its label moves 1 px with it. It never only changes colour. A key that switches something on stays down while it is on; a key that springs back did one thing, once.

### Measure: nothing looks placed by accident

9. **Everything sits on a 4 px grid.** Spacing comes from 4, 8, 12, 16, 24, 32, 48, 64. Controls are 36, 40 or 44 high; touch targets at least 44 on phones.
10. **Four text styles, no more.** Label, text, heading, number. Size and weight carry the hierarchy; capitals and colour do not. Text that people read at length is set for reading, not for a control.
11. **Content never moves its frame.** Numbers are tabular. Text may wrap or truncate with an ellipsis. Nothing overflows its card or pushes a neighbour. Size against the page or container, never the browser window.
12. **One stroke weight.** The same weight for every icon and line. Hairlines divide rows; empty space alone does not.

### Colour: the one thing that matters stands out

13. **Tokens, never raw values.** Every colour has a name and one place where it changes.
14. **One accent, used as a signal.** As a surface it marks the primary action, once per view. Small, as a lamp, a line or a bar, it marks what is live now or needs the user. If everything is orange, nothing is; if nothing is, the screen has no signal.
15. **A plane has one tone, a part has two.** A tile, a card, a list or a table lies on the page in one even tone. What you press, what is sunk and what floats over the page run through two tones a few percent apart, top to bottom; so does the ground under it all. Shadows are tinted warm instead of pure black. Everything stays matte: no texture, no gloss, no band of light.
16. **Dark is designed, not inverted.** In the dark, raised parts get lighter, sunk parts get darker, and shadows give way to edges and highlights.

### Motion: it feels handled, not animated

17. **Springs travel, easing stays in.** Use a spring where a part moves freely. Use plain easing, with no overshoot, wherever it must stay inside a frame (a thumb in a track, a needle in a scale).
18. **Every part keeps its own rhythm.** Stagger entrances and loops. Nothing on the page changes on the same beat.
19. **Nothing jumps.** Numbers roll, lists shift to their new place, a reset eases back, a theme cross-fades.
20. **Motion answers the hand.** Feedback starts within a tenth of a second, can always be interrupted, and respects `prefers-reduced-motion`. A touch may also answer with one short tick, felt on a phone or heard as a sound: only in reply to the hand, never as the only signal, and with a way to turn it off.

### Honesty: it is what it looks like

21. **It looks like what it does.** A control looks pressable, and what cannot be pressed looks flat. A card that is one link says so with its arrow. No imitated material, no made-up state, no made-up urgency.
22. **Every state is designed.** Empty, loading, error, disabled and focus get the same care as the state everyone sees first.
23. **The interface steps back.** It makes room for what the user came for. A pointer that only passes may be answered by the control under it, never by a surface that lights up or moves.
24. **Nothing it can do without.** No library or image the interface works without, and one typeface at most. A light page is part of the design.

## Never

- One uniform drop shadow under everything.
- Purple-to-blue gradients, glassmorphism, or glow as decoration.
- A bounce on a control that lives in a track.
- Pure black shadows or pure white cards on pure grey.
- More than one accent colour in the same view.
- Viewport units (`vw`) for sizes inside a component; use container units.
- Generic class names (`.t`, `.card`, `.on`) in anything that will be embedded next to other code. Prefix them.
- Text clipped mid-line, or a card cut off behind a fade.
- Brushed metal, wood, leather or any other imitated material.
- A control that looks on while it is off, or pressable while it does nothing.
- A library or image the interface can do without, or a second typeface.

## Report

When you hand work back, say in a few lines:

- **Rework and build:** what you reworked, and what you left alone on purpose; the review (the five scores with their evidence, who scored, how many rounds, anything not checked or taken from the project's own checks); which principles, if any, you could not meet and why; the tokens the user should change to make it their own.
- **Audit:** the five scores with their evidence, anything not checked or taken from the project's own checks, the changes in order of impact, and what to keep.
- **Reduce:** what went or merged, what the user kept off the list, and any text you left as a question.

End your first report with this line, and leave it off after that: "Did Weniger get something wrong? Tell us: our email address is in its README". The user decides whether to write: never send anything yourself.
