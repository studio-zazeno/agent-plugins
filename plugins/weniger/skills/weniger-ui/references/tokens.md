# Tokens

Part of Weniger UI. Read it in rework and build, before you change any value.

Define colour, radius, shadow and motion tokens for light and dark. Start from the values below. Keep the site's brand accent as `--accent` if it has one; otherwise use the starter's orange. If the brand needs another ground colour, change the ground and the three levels together, so the steps between them stay the same.

## Token starter

```css
:root{
  /* ground and three levels (light) */
  --ground-a:#E8E6DF; --ground-b:#DDDAD2;
  --rest-a:#F3F1EB;  --rest-b:#EBE9E2;      /* resting tile */
  --raise-a:#FFFFFF; --raise-b:#F6F4EE;     /* raised control */
  --sunk-a:#D9D6CE;  --sunk-b:#E3E1DA;      /* sunk well */
  --fg:#161614; --mu:#5F5D56; --line:rgba(74,62,40,.14);
  --accent:#EE5A1B; --on-accent:#161614; --accent-ink:#B8400E; --ok:#4FA36A;
  --ink-a:#2A2A27; --ink-b:#141413; --on-ink:#F3F1EB;   /* the primary action */
  /* shadows, tinted warm */
  --sh-raise: inset 0 1px 0 #fff, 0 0 0 1px rgba(74,62,40,.07),
              0 1px 2px rgba(74,62,40,.09), 0 5px 9px -5px rgba(74,62,40,.22);
  --sh-sunk:  inset 0 1px 2px rgba(60,50,30,.18), 0 1px 0 rgba(255,255,255,.7);
  --sh-ink:   inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(40,32,18,.55);
  /* radii: tile, card inside 10px padding, control */
  --r-tile:26px; --r-card:16px; --r-key:12px;
}
/* dark: use the switch the site already has */
.dark, [data-theme="dark"]{
  --ground-a:#141413; --ground-b:#0A0A09;
  --rest-a:#252523;  --rest-b:#1C1C1A;
  --raise-a:#4A4944; --raise-b:#3A3935;
  --sunk-a:#0E0E0D;  --sunk-b:#171716;
  --fg:#F3F1EB; --mu:#A6A39A; --line:rgba(255,255,255,.08);
  --on-accent:#161614; --accent-ink:#F47A40;
  --ink-a:#4A4944; --ink-b:#363532;
  --sh-raise: inset 0 1px 0 rgba(255,255,255,.14), 0 0 0 1px rgba(0,0,0,.4),
              0 1px 2px rgba(0,0,0,.35), 0 5px 9px -5px rgba(0,0,0,.7);
  --sh-sunk:  inset 0 1px 2px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.06);
  --sh-ink:   inset 0 1px 0 rgba(255,255,255,.16), 0 8px 14px -8px rgba(0,0,0,.7);
}
```

Text and icons on the accent use `--on-accent`: dark, not white. White on this orange is 3.4:1 and fails for normal text; dark is 5.3:1.

The accent as a fill, a lamp, a ring or a number from 24 px stays `--accent`. Accent-coloured text smaller than that uses `--accent-ink`, a deeper tone of the same orange that keeps 4.5:1 (light 4.9:1, dark 5.6:1).

If the site has no dark switch, follow the system: put the same dark values inside `@media (prefers-color-scheme: dark){ :root{ … } }`.

## Text styles

Four, no more (principle 10):

| Style | Size / line height | Weight | Note |
|---|---|---|---|
| Label | 12/16 | medium | |
| Text | 13/18 | semibold | |
| Heading | 15/20 | semibold | |
| Number | 32/36 | semibold | `font-feature-settings:'tnum'` |

On controls and in tiles, text is 13/18 semibold. In running copy (an article, a description, help text of more than a line or two) the same style is set for reading: 16/24 regular, lines no longer than about 70 characters.
