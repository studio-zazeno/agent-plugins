# Weniger in Tailwind and shadcn/ui

The principles do not change per stack. Only where the tokens live does.

## Name clash first

shadcn/ui and Tailwind already have variables with names like Weniger's, and one means something else: shadcn's accent (`--accent`, or `--color-accent` in Tailwind) is a quiet hover surface, not the one signal colour. In a project with shadcn/ui or Tailwind, prefix every Weniger token with `w-` (`--w-color-accent`, `--w-color-raise-a`, `--w-shadow-raise`), so the two never meet. Do the same in any project that already has tokens with these names.

## React: the finished parts

In React 19 the controls of `references/components/` stand ready in `parts/` (`parts/README.md` says how to copy them). They work with and without Tailwind and shadcn/ui. Their own tokens start with `--weniger-`, so they need no `w-` prefix and clash with nothing. Where the project's `DESIGN.md` or its accent differs, point theirs at yours, only the ones that differ:

```css
:root{
  --weniger-color-accent: var(--w-color-accent);
  --weniger-color-on-accent: var(--w-color-on-accent);
  --weniger-color-accent-ink: var(--w-color-accent-ink);
}
```

What follows is for the components the project already has.

## shadcn/ui

Keep the components; point their variables at Weniger's tokens, in light and in dark.

```css
:root, .dark, [data-theme="dark"]{
  --background: var(--w-color-ground-a);   --foreground: var(--w-color-fg);
  --card: var(--w-color-rest-a);           --card-foreground: var(--w-color-fg);
  --popover: var(--w-color-raise-a);       --popover-foreground: var(--w-color-fg);
  --primary: var(--w-color-accent);        --primary-foreground: var(--w-color-on-accent);
  --secondary: var(--w-color-raise-a);     --secondary-foreground: var(--w-color-fg);
  --muted: var(--w-color-sunk-a);          --muted-foreground: var(--w-color-mu);
  --accent: var(--w-color-rest-b);         --accent-foreground: var(--w-color-fg);  /* shadcn's hover surface */
  --border: var(--w-color-line);           --input: var(--w-color-line);
  --ring: var(--w-color-accent-ink);
  --radius: var(--w-radius-key);
}
```

Then, in the component files themselves:

- **Card:** take the `shadow-sm` off; it lies flat in one tone, also when the whole card is a link.
- **Button:** replace the `shadow-xs` with the raised shadow, and give pressed and selected states the sunk background. A press moves the button down 1 px (`active:translate-y-px`).
- **Input, Select, Slider track, Switch track:** sunk background and the sunk shadow; the thumb is raised.
- **Radii:** shadcn sets one radius for everything. Weniger's radii are concentric (principle 7): set the tile, card and key radius per component, not one value for all.

## Tailwind v4

Map the tokens once in `@theme`, then use them as ordinary classes.

```css
@theme inline{
  --color-ground: var(--w-color-ground-a);
  --color-rest: var(--w-color-rest-a);
  --color-raise: var(--w-color-raise-a);
  --color-sunk: var(--w-color-sunk-a);
  --color-fg: var(--w-color-fg);
  --color-mu: var(--w-color-mu);
  --color-line: var(--w-color-line);
  --color-signal: var(--w-color-accent);
  --radius-tile: var(--w-radius-tile);
  --radius-card: var(--w-radius-card);
  --radius-key: var(--w-radius-key);
  --radius-pill: var(--w-radius-pill);
  --shadow-raise: var(--w-shadow-raise);
  --shadow-sunk: var(--w-shadow-sunk);
  --shadow-ink: var(--w-shadow-ink);
  --ease-travel: var(--w-ease-travel);
  --ease-spring: var(--w-ease-spring);
  --text-label: var(--w-text-label);   /* the same three lines for text, reading, heading and number */
  --text-label--line-height: var(--w-leading-label);
  --text-label--font-weight: var(--w-weight-label);
}
```

Now `bg-raise shadow-raise rounded-key` is a raised key, and `bg-sunk shadow-sunk` a well. The signal colour is called `signal`, not `accent`, so it never mixes with shadcn's.

- **One tone for a plane, two for a part (principle 15):** a tile or card is `bg-(--w-color-rest-a)`; a key is `bg-linear-to-b from-(--w-color-raise-a) to-(--w-color-raise-b)`. Put that in a component class instead of repeating it on every element.
- **Spacing:** Tailwind's scale already steps in 4 px (`p-1` is 4 px). Use 1, 2, 3, 4, 6, 8, 12, 16 only, which is the 4, 8, 12, 16, 24, 32, 48, 64 of principle 9.
- **No arbitrary values** (`p-[13px]`, `text-[#333]`): they are raw values with a different name (principle 13).

## Tailwind v3

The same mapping goes in `theme.extend` in the Tailwind config, with the values written as `var(--w-…)`.
