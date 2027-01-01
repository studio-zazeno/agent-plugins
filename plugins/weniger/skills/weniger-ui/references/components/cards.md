# Cards

Part of Weniger UI. Read it when the work has a card or a tile, and above all when a whole card leads somewhere.

- A card holds one thing. It lies on the page in one even tone, `--color-rest-a`, without a shadow, an edge or a gradient (principle 15).
- A few cards beside each other are equally high. What belongs at the bottom, such as a status, gets `wg-card-end` and then stands on one line in all of them.
- **A card that is one link stays flat.** It does not rise, light up or sink, and it holds no button. An arrow beside the title says that it leads somewhere, and only the arrow answers: darker under the pointer, 2 px to the right while pressed (principles 5 and 23).
- Then the whole card is one `<a>`, with the title first and at most one short line under it, because a screen reader reads all of it as the name. No other link or control inside it.
- A card with more than one thing to do is not a link: it has its keys inside, raised as always.

```html
<a class="wg-card" href="#">
  <span class="wg-card-head"><span class="wg-card-title">Studio Vos</span><svg class="wg-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg></span>
  <span class="wg-card-note">Three invoices, one open</span>
</a>
```

```css
.wg-card{ box-sizing:border-box; display:flex; flex-direction:column; gap:var(--space-1); min-width:0; height:100%; padding:var(--space-4); border-radius:var(--radius-card); color:var(--color-fg); background:var(--color-rest-a); text-decoration:none }
.wg-card-head{ display:flex; align-items:center; justify-content:space-between; gap:var(--space-3) }
.wg-card-title{ min-width:0; font-family:var(--font-heading); font-size:var(--text-heading); line-height:var(--leading-heading); font-weight:var(--weight-heading) }
.wg-card-note{ color:var(--color-mu); font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-label) }
.wg-card > .wg-card-end{ margin-top:auto; padding-top:var(--space-3) }
.wg-card .wg-icon{ flex:none; fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round; color:var(--color-mu); transition:translate var(--duration-press), color var(--duration-fade) }
@media (hover:hover){ a.wg-card:hover .wg-icon{ color:var(--color-fg) } }
a.wg-card:active .wg-icon{ translate:2px 0; color:var(--color-fg) }
@media (forced-colors: active){ .wg-card{ border:1px solid CanvasText } }
```

## Never

- A card that rises, lights up or gets a shadow when the pointer passes.
- A button in a card that is already one link.
- A gradient across a card.
