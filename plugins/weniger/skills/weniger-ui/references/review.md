# Review

Part of Weniger UI. Read it in rework and build before you show anything, and in audit as the method itself.

The project's `DESIGN.md` says how the product looks; this file says how the work is judged. Without a `DESIGN.md` in the project, the template that comes with this skill is the style.

- **The style comes from `DESIGN.md`.** Where it describes another look than the examples below (flat surfaces, another accent, square corners), score against what it says, not against Weniger's own look. Depth then asks: can you tell what can be pressed, in the way the file describes, and does a press show? Colour asks: are the surfaces what the file describes? A gradient between two equal tones is flat.
- **What is not there does not count.** A page without entrances or springs loses nothing on motion. A gap or contradiction in `DESIGN.md` itself is a finding about the file, not a lower score.
- **The logo is exempt.** It stays as it is, also where it breaks a rule here.
- **An older `DESIGN.md` from Weniger** holds hard checks, a quality bar and the user's own picks, and no values. Read it as it is: where it is stricter than this file or adds picks, the project's own text counts. Never overwrite it, and never drop a pick.

## Who scores

An agent that checks its own work tends to approve it.

- **Rework and build:** have it scored by a fresh reviewer that did not see the build, where you can call one in. Give it `DESIGN.md`, this file and the address of the built page, nothing else: not your notes, not your reasoning, not what you hoped to achieve. If you cannot, do a separate pass after the build, with only those three in front of you, and say in the report that the review was not independent.
- **Audit:** you built nothing, so you score it yourself.

## Hard checks

If the project has its own design check, such as a lint or a script that measures the pages, that may have covered part of this. Its setup alone proves nothing, so look for a result. Skip raw colours and fixed sizes only when it passed on the code as it is now. Skip contrast and accessibility only when it measured these pages and passed, in light and dark, after the last change. No result, a failed one or an older one: run the check yourself. Say in the report which checks you took from there and did not run yourself. The five criteria always stay. Without such a check, run them all.

Run these before scoring. In rework and build, fix a failed hard check before anyone scores. In audit, report it as a finding.

- No raw colour values (`#hex`, `rgb()`, `hsl()`) outside the token block.
- Spacing, text sizes, radii, shadows and durations come from the names in `DESIGN.md`. Without values there: spacing from 4, 8, 12, 16, 24, 32, 48, 64.
- No `vw` units inside a component.
- A `prefers-reduced-motion` rule wherever there is motion.
- Every control shows a visible focus ring when reached with the keyboard.
- Text contrast at least 4.5:1, or 3:1 for text from 24 px (19 px bold), in light and dark. Text on the accent included.
- No serious or critical accessibility issues, in light and dark.

## The five criteria

One per group of principles; the honesty group (21 to 24) is scored with purpose.

### 1. Purpose (principles 1–4 and 21–24)
Every element has a job, labels name functions, state reads in greyscale, one primary action per view.
- **5**: Nothing could be removed. In greyscale every state is still clear. One action leads each view.
- **3**: Mostly clean, but a decorative element, a vague label or two competing actions remain.
- **1**: Filler icons or ornament, marketing words on controls, state shown by colour alone.

### 2. Depth (principles 5–8)
Three levels (sunk, resting, raised), light from above, concentric radii, pressed means lower.
- **5**: Every control looks raised, and a card that is one link or button stays flat, with an arrow or a lamp that answers; pressed controls sink and their label moves 1 px. Inner radii match the outer radius minus the padding.
- **3**: The levels read, but a shadow is uniform, a radius is off, or a press only changes colour.
- **1**: One blur under everything, or you cannot tell what can be pressed.

### 3. Measure (principles 9–12)
Spacing from the scale, four text styles, content never moves its frame, one stroke weight.
- **5**: Nothing overflows or reflows at any of the three widths; numbers are tabular; strokes are equal.
- **3**: Aligned overall, but one fifth text style, a number that jitters, or a cramped card at one width.
- **1**: Text clipped mid-line, cards cut off, mixed strokes, sizes that look guessed.

### 4. Colour (principles 13–16)
Tokens only, one accent as a signal, one tone for a plane and two for a part, dark designed rather than inverted.
- **5**: The accent marks only the primary action, what is live now or what needs the user, and green what is on or done. A screen with such a state shows it. Tiles, cards and tables have one even tone; keys, wells and menus have two close ones. Dark mode has its own depth.
- **3**: The accent shows up in places that are not signals, or dark mode looks partly inverted.
- **1**: Several accents, pure black shadows, pure white cards on grey, decorative gradients or glow.

### 5. Motion (principles 17–20)
Springs travel, easing stays in its frame, own rhythm per part, nothing jumps, motion answers the hand.
- **5**: Thumbs in tracks ease without overshoot; free parts spring; entrances are staggered; feedback starts within 100 ms and can be interrupted; reduced motion is respected.
- **3**: Mostly right, but something moves on the same beat as another, or one value jumps.
- **1**: Bounce in a track, everything animating at once, motion that ignores the hand.

Always a fail, unless `DESIGN.md` asks for it by name: one uniform drop shadow under everything; purple-to-blue gradients, glassmorphism or glow as decoration; a bounce on a control in a track; more than one accent in a view; text clipped mid-line, or a card cut off behind a fade.

## How

- In a browser, at 390, 768 and 1280 px, light and dark.
- Score each criterion from 1 to 5, each with evidence: the element and what was seen. Look for the weakest point first.
- **No evidence, no score.** Whatever could not be seen (no browser, no dark mode, a state that never showed), name as not checked; never fill it in from the code or from memory.

## Pass

A 4 or higher on every criterion. In rework and build: below that, fix and score again. After three rounds, stop and hand the last scores to the user; the call is theirs. In audit there is no pass or fail to fix: the scores and the changes in order of impact are the result. They judge the style only; they never say whether something can go live.
