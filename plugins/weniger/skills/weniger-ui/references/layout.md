# Layout

Part of Weniger UI. Read it in build for the base of a page, and in rework when the interface is a board or a grid of tiles.

## The base of a page

```css
:root{ color-scheme:light }
.dark, [data-theme="dark"]{ color-scheme:dark }
body{ margin:0; min-height:100vh; color:var(--color-fg); background:linear-gradient(180deg,var(--color-ground-a),var(--color-ground-b));
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
:focus-visible{ outline:2px solid var(--color-accent-ink); outline-offset:2px }
h1, h2, h3{ margin:0; font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading) }
h1{ font-family:var(--font-number); font-size:var(--text-number); line-height:var(--leading-number); font-weight:var(--weight-number) }
.wg-tile{ padding:var(--space-6); border-radius:var(--radius-tile); background:linear-gradient(180deg,var(--color-rest-a),var(--color-rest-b)) }
.wg-tile > p{ margin:0 }
.wg-tile > :is(h1, h2, h3) + *{ margin-top:var(--space-2) }
.wg-tile > p + *{ margin-top:var(--space-4) }
::view-transition-old(root), ::view-transition-new(root){ animation-duration:var(--duration-fade) }
```

A change of theme cross-fades (principle 19): make it inside `document.startViewTransition()`, and at once where the browser does not have it. The title of a page is in `number`, a heading in `heading`.

## Responsive bento pattern

One grid, 70 px rows, 12 px gap. Make the board a container and switch columns with container queries: 12 columns from 1360 px, 6 from 700 px, 2 below. Place every tile explicitly per layout with CSS variables, so nothing reflows by accident. Keep the same row span across layouts.

Inside a tile, the radii stay concentric (principle 7): with the starter's 26 px tile and 10 px padding, a card inside is 16 px.
