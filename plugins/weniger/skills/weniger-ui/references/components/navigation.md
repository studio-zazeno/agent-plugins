# Links and navigation

Part of Weniger UI. Read it with `controls.md` when the work touches a menu, tabs or links. The items, their words and where they lead stay as they are; this is only how they look. Three kinds.

| Kind | For | Look |
|---|---|---|
| Link in text | To another page, from within a sentence. | The text itself, underlined. |
| Menu | Between the pages of the site. | Plain words in a row; the current page has a line under it. |
| Tabs | Between two to five views in the same place. | A sunk track; the chosen tab is raised. |

A link goes somewhere, a button does something. Choose the element by that, then the look.

## Link in text

- `--color-fg` with an underline in the same colour, 1 px, 4 px below the letters. No accent: that is for the signal.
- With the pointer on it the line becomes 2 px. Nothing else changes.
- The words say where it goes, also when read alone: "See the invoice", not "Click here".
- A link on its own, outside a sentence, is 44 px high.
- A link that leaves the site needs no icon. A link that downloads names the kind and size of the file.

```css
.wg-link{ color:inherit; text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px }
@media (hover:hover){ .wg-link:hover{ text-decoration-thickness:2px } }
```

## Menu

- A `<nav>` with a name and a list. Items in `text`, `--space-6` apart, each at least 44 px high.
- The current page has `aria-current="page"` (on a page below it, `aria-current="true"`), `--color-fg` and a line of 2 px under the word. The others are `--color-mu`. The line says it, the tone only helps.
- It lies flat on the ground: no bar with a shadow, no blur behind it. If it stays in sight while the page scrolls, it gets the ground's own colour and one hairline below.
- At most one action in it, as a secondary key; as the primary only when the page has no other.
- **Narrow:** if the items fit on two lines, let them wrap. Otherwise one key named "Menu", with `aria-expanded`, that opens the list in place, one item per row of 44 px. Escape closes it and the focus returns to the key.

```html
<nav class="wg-menu" aria-label="Main">
  <ul>
    <li><a href="#" aria-current="page">Invoices</a></li>
    <li><a href="#">Clients</a></li>
  </ul>
</nav>
```

```css
.wg-menu ul{ display:flex; flex-wrap:wrap; gap:0 var(--space-6); list-style:none; margin:0; padding:0 }
.wg-menu a{ position:relative; display:flex; align-items:center; min-height:44px; color:var(--color-mu); text-decoration:none;
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-menu a::after{ content:""; position:absolute; left:0; right:0; bottom:8px; height:2px; background:currentColor; opacity:0 }
.wg-menu a[aria-current]{ color:var(--color-fg) }
.wg-menu a[aria-current]::after{ opacity:1 }
@media (hover:hover){ .wg-menu a:hover{ color:var(--color-fg) } }
```

## Tabs

- A sunk track, 44 px high, `--radius-pill`, with the tabs 4 px inside it. The chosen tab is raised, `--color-fg`; the others lie in the track, `--color-mu`.
- `role="tablist"`, `role="tab"` with `aria-selected`, and `role="tabpanel"`. The arrow keys move between the tabs, and only the chosen one is in the tab order. Tabs that filter one and the same table all point at one panel, which takes its name from the chosen tab.
- The tabs share the width equally, so none moves when another is chosen.
- If they do not fit, they are not tabs: use a select (`fields.md`) or a list.
- The same look serves a view that changes at once between two to five values, such as day, week, month. That is a radio group in code, with its label beside it: `role="radiogroup"`, with `role="radio"` and `aria-checked` on each part. A choice in a form takes choice keys instead (`fields.md`).

```html
<div class="wg-tabs" role="tablist" aria-label="Invoices">
  <button type="button" role="tab" id="tab-open" aria-selected="true" aria-controls="panel-open">Open</button>
  <button type="button" role="tab" id="tab-paid" aria-selected="false" aria-controls="panel-paid" tabindex="-1">Paid</button>
</div>
```

```css
.wg-tabs{ display:inline-grid; grid-auto-flow:column; grid-auto-columns:1fr; box-sizing:border-box; height:44px; padding:var(--space-1);
  border-radius:var(--radius-pill); background:linear-gradient(180deg,var(--color-sunk-a),var(--color-sunk-b)); box-shadow:var(--shadow-sunk) }
.wg-tabs button{ position:relative; isolation:isolate; height:100%; padding:0 var(--space-4); border:0; background:none; color:var(--color-mu); cursor:pointer;
  border-radius:max(0px, calc(var(--radius-pill) - var(--space-1)));
  font-family:var(--font-text); font-size:var(--text-text); line-height:var(--leading-text); font-weight:var(--weight-text) }
.wg-tabs button::after{ content:""; position:absolute; inset:calc(var(--space-1) * -1) 0 }
.wg-tabs button::before{ content:""; position:absolute; inset:0; z-index:-1; border-radius:inherit; opacity:0;
  background:linear-gradient(180deg,var(--color-raise-a),var(--color-raise-b)); box-shadow:var(--shadow-raise); transition:opacity var(--duration-fade) }
.wg-tabs button:is([aria-selected="true"], [aria-checked="true"]){ color:var(--color-fg) }
.wg-tabs button:is([aria-selected="true"], [aria-checked="true"])::before{ opacity:1 }
.wg-tabs button:active{ transform:translateY(1px) }
```

## Voice

*A position* from `sound-and-touch.md` for tabs, *Something that opens* for the menu key. A link makes no sound: the page changes.

## Never

- The accent on every link.
- The current page shown by colour alone.
- A link without an underline in the middle of a sentence.
- A menu key where the items would have fitted.
- Tabs that lead to another page, or a menu that only changes a part of this one.
