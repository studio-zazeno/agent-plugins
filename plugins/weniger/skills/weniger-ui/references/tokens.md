# Tokens

Part of Weniger UI. Read it in rework and build, before you change any value.

Every colour, text size, radius, space, shadow and motion value has a name, for light and dark. If the project has a `DESIGN.md` with values, start from those. Otherwise start from the block below: the same values as the `DESIGN.md` that comes with this skill.

- **From file to code.** A name in `DESIGN.md` gets the prefix of its group: `colors` → `--color-`, `typography` → `--text-` (size), `--leading-`, `--weight-` and `--font-`, `rounded` → `--radius-`, `spacing` → `--space-`, `motion` → `--duration-` and `--ease-`. Shadows are in the table under *Elevation & Depth* and keep their name.
- **The brand.** Keep the site's brand accent as `--color-accent` if it has one; otherwise use the starter's orange. If the project's `DESIGN.md` names an accent, that one wins. A new accent needs its own `--color-on-accent` (dark or white, whichever reaches 4.5:1) and `--color-accent-ink` (a deeper tone in light, a lighter one in dark). If the brand needs another ground colour, change the ground and the three levels together, so the steps between them stay the same.
- **One truth.** If the project has a `DESIGN.md` with values, change a value there and in the code in the same go, after the user agrees to the change in the file.
- **A name that is missing.** If the project's `DESIGN.md` lacks a value a component needs, such as `shadow-ink`, `spring`, `ok-fill` or a dark `on-ink`, choose one that fits that file, never Weniger's own, and name it in the report.
- **Older names.** A project built with an earlier Weniger has `--accent`, `--sh-raise`, `--r-key`, `--t-travel` or `--soft`. Keep the names it has and use them where the references say the new ones. Rename only when the user asks.

## Token starter

<!-- tokens: written from DESIGN.md -->
```css
:root{
  /* colour (light) */
  --color-ground-a:#E8E6DF; --color-ground-b:#DDDAD2;
  --color-rest-a:#F3F1EB; --color-rest-b:#EBE9E2;
  --color-raise-a:#FFFFFF; --color-raise-b:#F6F4EE;
  --color-sunk-a:#D9D6CE; --color-sunk-b:#E3E1DA;
  --color-fg:#161614;
  --color-mu:#5F5D56;
  --color-line:rgba(74,62,40,.14);
  --color-accent:#EE5A1B;
  --color-on-accent:#161614;
  --color-accent-ink:#B8400E;
  --color-ok:#4FA36A;
  --color-ok-fill:#4FA36A;
  --color-thumb-a:#FFFFFF; --color-thumb-b:#F6F4EE;
  --color-ink-a:#2A2A27; --color-ink-b:#141413;
  --color-on-ink:#F3F1EB;
  /* text */
  --text-label:12px; --leading-label:16px; --weight-label:500; --font-label:Inter, system-ui, sans-serif;
  --text-text:13px; --leading-text:18px; --weight-text:600; --font-text:Inter, system-ui, sans-serif;
  --text-reading:16px; --leading-reading:24px; --weight-reading:400; --font-reading:Inter, system-ui, sans-serif;
  --text-heading:15px; --leading-heading:20px; --weight-heading:600; --font-heading:Inter, system-ui, sans-serif;
  --text-number:32px; --leading-number:36px; --weight-number:600; --font-number:Inter, system-ui, sans-serif;
  /* radius */
  --radius-key:12px; --radius-card:16px; --radius-pill:22px; --radius-tile:26px;
  /* space */
  --space-1:4px; --space-2:8px; --space-3:12px; --space-4:16px; --space-6:24px; --space-8:32px; --space-12:48px; --space-16:64px;
  /* shadow, lit from above */
  --shadow-raise:inset 0 1px 0 #fff, 0 0 0 1px rgba(74,62,40,.07), 0 1px 2px rgba(74,62,40,.09), 0 5px 9px -5px rgba(74,62,40,.22);
  --shadow-sunk:inset 0 1px 2px rgba(60,50,30,.18), 0 1px 0 rgba(255,255,255,.7);
  --shadow-ink:inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(40,32,18,.55);
  /* motion */
  --duration-press:120ms;
  --duration-fade:200ms;
  --duration-travel:550ms; --ease-travel:cubic-bezier(.22,.8,.22,1);
  --duration-spring:800ms; --ease-spring:linear(0,0.006,0.025 2.8%,0.101 6.1%,0.539 18.9%,0.721 25.3%,0.849 31.5%,0.937 38.1%,0.968 41.8%,0.991 45.7%,1.006 50.1%,1.015 55%,1.017 63.9%,1.001 85.9%,1);
}
/* dark: use the switch the site already has */
.dark, [data-theme="dark"]{
  --color-ground-a:#141413; --color-ground-b:#0A0A09;
  --color-rest-a:#252523; --color-rest-b:#1C1C1A;
  --color-raise-a:#4A4944; --color-raise-b:#3A3935;
  --color-sunk-a:#0E0E0D; --color-sunk-b:#171716;
  --color-fg:#F3F1EB;
  --color-mu:#A6A39A;
  --color-line:rgba(255,255,255,.08);
  --color-accent-ink:#F47A40;
  --color-ok-fill:#3B7F52;
  --color-thumb-a:#F3F1EB; --color-thumb-b:#DDDAD2;
  --color-ink-a:#F3F1EB; --color-ink-b:#DDDAD2;
  --color-on-ink:#161614;
  --shadow-raise:inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1px rgba(0,0,0,.4), 0 1px 2px rgba(0,0,0,.35), 0 5px 9px -5px rgba(0,0,0,.7);
  --shadow-sunk:inset 0 1px 2px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.06);
  --shadow-ink:inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(0,0,0,.7);
}
```
<!-- /tokens -->

Text and icons on the accent use `--color-on-accent`: dark, not white. White on this orange is 3.4:1 and fails for normal text; dark is 5.3:1.

The accent as a fill, a lamp or a number from 24 px stays `--color-accent`. The focus ring and accent-coloured text smaller than that use `--color-accent-ink`, a deeper tone of the same orange that keeps 4.5:1 on a tile (light 4.6:1 or more, dark 5.6:1). On the light ground it stays under 4.5:1: use `--color-fg` for small text there.

If the site has no dark switch, follow the system: put the same dark values inside `@media (prefers-color-scheme: dark){ :root{ … } }`.

## Text styles

Four, no more (principle 10): label, text, heading and number. A style is its size, line height, weight and font together, never one of them alone. Numbers also take `font-feature-settings:'tnum'`. The title of a page takes `number` too: it is the largest style.

On controls and in tiles, use `text`. In running copy (an article, a description, help text of more than a line or two) the same style is set for reading: `reading`, lines no longer than about 70 characters.
