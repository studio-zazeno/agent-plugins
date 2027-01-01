---
version: alpha
name: Weniger
description: Warm greys, controls you can feel, one accent and nothing placed by accident. Inspired by Dieter Rams.
colors:
  ground-a: "#E8E6DF"
  ground-b: "#DDDAD2"
  rest-a: "#F3F1EB"
  rest-b: "#EBE9E2"
  raise-a: "#FFFFFF"
  raise-b: "#F6F4EE"
  sunk-a: "#D9D6CE"
  sunk-b: "#E3E1DA"
  fg: "#161614"
  mu: "#5F5D56"
  line: "rgba(74,62,40,.14)"
  accent: "#EE5A1B"
  on-accent: "#161614"
  accent-ink: "#B8400E"
  ok: "#4FA36A"
  ok-fill: "#4FA36A"
  thumb-a: "#FFFFFF"
  thumb-b: "#F6F4EE"
  ink-a: "#2A2A27"
  ink-b: "#141413"
  on-ink: "#F3F1EB"
  dark:
    ground-a: "#141413"
    ground-b: "#0A0A09"
    rest-a: "#252523"
    rest-b: "#1C1C1A"
    raise-a: "#4A4944"
    raise-b: "#3A3935"
    sunk-a: "#0E0E0D"
    sunk-b: "#171716"
    fg: "#F3F1EB"
    mu: "#A6A39A"
    line: "rgba(255,255,255,.08)"
    accent-ink: "#F47A40"
    ok-fill: "#3B7F52"
    thumb-a: "#F3F1EB"
    thumb-b: "#DDDAD2"
    ink-a: "#F3F1EB"
    ink-b: "#DDDAD2"
    on-ink: "#161614"
typography:
  label: { fontFamily: "Inter, system-ui, sans-serif", fontSize: 12px, lineHeight: 16px, fontWeight: 500 }
  text: { fontFamily: "Inter, system-ui, sans-serif", fontSize: 13px, lineHeight: 18px, fontWeight: 600 }
  reading: { fontFamily: "Inter, system-ui, sans-serif", fontSize: 16px, lineHeight: 24px, fontWeight: 400 }
  heading: { fontFamily: "Inter, system-ui, sans-serif", fontSize: 15px, lineHeight: 20px, fontWeight: 600 }
  number: { fontFamily: "Inter, system-ui, sans-serif", fontSize: 32px, lineHeight: 36px, fontWeight: 600 }
rounded:
  key: 12px
  card: 16px
  pill: 22px
  tile: 26px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  6: 24px
  8: 32px
  12: 48px
  16: 64px
motion:
  press: { duration: 120ms }
  fade: { duration: 200ms }
  travel: { duration: 550ms, timingFunction: "cubic-bezier(.22,.8,.22,1)" }
  spring: { duration: 800ms, timingFunction: "linear(0,0.006,0.025 2.8%,0.101 6.1%,0.539 18.9%,0.721 25.3%,0.849 31.5%,0.937 38.1%,0.968 41.8%,0.991 45.7%,1.006 50.1%,1.015 55%,1.017 63.9%,1.001 85.9%,1)" }
---
# DESIGN.md

How this product looks and answers. Everything a builder needs is in this file: the values above, what they are for below. Change a value here and it changes everywhere.

## Overview

Quiet, warm and thorough. Every element has a job, and one action leads each view. A control looks like a part you can press; what cannot be pressed looks flat.

## Colors

- **Surfaces:** `ground` is the page, `rest` a tile, `raise` what you can press or move, `sunk` a field or a track. A tile, card, list or table is one even tone, `rest-a`. The page, what you press, what is sunk and what floats (a menu, a dialog, in `rest`) run from their `-a` tone at the top to their `-b` tone at the bottom, a few percent apart.
- **Text** is `fg`; `mu` is for what may be read second. `line` divides rows.
- **`accent`** is a signal. As a surface it marks the primary action, once per view. Small, as a lamp, a line or a bar, it marks what is live now or needs the user. Text on it is `on-accent`; accent-coloured text under 24 px is `accent-ink`.
- **`ok`** confirms that something is on or done, as a lamp or a fill. Position, shape or a word says it first. `ok-fill` is the same green as the track of a switch, deeper in dark; `thumb` is the part that lies on it.
- **`ink`** is a second strong button, where the accent is already taken. Text on it is `on-ink`. It is the tone furthest from the page: black in light, light in dark.
- **Dark** has its own values: raised parts get lighter, sunk parts darker, and `ink` turns light.

## Typography

Four styles: `label`, `text`, `heading`, `number` (tabular figures, and the title of a page). `reading` is `text` set for running copy, in lines up to about 70 characters. Size and weight carry the order, never capitals or colour.

## Layout

Spacing comes from the scale and nothing in between. Controls are 36, 40 or 44 px high, and at least 44 px to touch on a phone. Text may wrap or end in an ellipsis; it never leaves its frame.

## Elevation & Depth

Three levels, lit from above: sunk, resting, raised.

| Shadow | Light | Dark |
|---|---|---|
| `shadow-raise` | `inset 0 1px 0 #fff, 0 0 0 1px rgba(74,62,40,.07), 0 1px 2px rgba(74,62,40,.09), 0 5px 9px -5px rgba(74,62,40,.22)` | `inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1px rgba(0,0,0,.4), 0 1px 2px rgba(0,0,0,.35), 0 5px 9px -5px rgba(0,0,0,.7)` |
| `shadow-sunk` | `inset 0 1px 2px rgba(60,50,30,.18), 0 1px 0 rgba(255,255,255,.7)` | `inset 0 1px 2px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.06)` |
| `shadow-ink` | `inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(40,32,18,.55)` | `inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(0,0,0,.7)` |

## Shapes

A radius follows the one around it: inner radius = outer radius minus the space between. `tile` holds `card` at 10 px, `key` is a control in a form, `pill` a button on its own.

## Motion

A part in a track eases with `travel` and never overshoots; a part that moves freely takes `spring`. A press takes `press`, a colour or opacity change `fade`. Numbers and lists move to their new place; nothing jumps. With reduced motion only the fade stays.

## Components

- **Primary button:** `accent` with `on-accent`, `pill`, 44 px high, `text`. One per view.
- **Ink button:** the same shape in `ink` with `on-ink` and `shadow-ink`.
- **Other buttons:** `raise` with `shadow-raise` and `fg`. Pressed, they take `sunk` and move down 1 px.
- **Field:** `sunk` with `shadow-sunk`, `key`, label above it in `label`.
- **Switch:** a `sunk` track with a `raise` thumb. The thumb moves; on, `ok-fill` fills the track and the thumb takes `thumb`.
- **Lamp:** a dot of 8 px beside a word: `ok` for on or done, `accent` for what needs the user, an open ring in `mu` for off or waiting.
- **Tile and card:** `rest-a` in one tone, `tile` or `card`, padding from the scale. No shadow, also when the whole of it is one link or one button: then only its arrow or lamp answers.
- **Focus:** a 2 px ring in `accent-ink`, 2 px outside the control.
- **Empty, loading, error and disabled** are designed too. Disabled drops to `rest` and `mu`, never only to a lower opacity.

## Do's and Don'ts

- Do keep state readable in greyscale.
- Do keep text at 4.5:1, or 3:1 from 24 px, in light and dark.
- Don't use one soft shadow under everything, gradients as decoration, or glow.
- Don't imitate a material: no metal, wood or leather.
- Don't use a second accent or a second typeface.

---

This template comes with Weniger by studio zazeno. Unlike the skill, it is dedicated to the public domain (CC0 1.0): change it, keep it in your repository, no credit needed.
