# The parts of Weniger, in React

Eight parts that only Weniger has, and the 53 of the base. Every recipe as working code, tested with keyboard, touch and screen reader, light and dark. Take these in a React app instead of building the recipe again. In anything else, use the HTML and CSS of the recipes.

You need React 19. Tailwind 4 and shadcn/ui may be there and do not have to be: every name in here starts with `weniger`, so nothing touches your own buttons and fields.

## Put them in an app

1. Copy `ui/weniger.css` and the files of the parts you need, with the files they need (last column), to `components/ui/weniger/`. Keep the names: they import each other.
2. Install what their first lines import: `@base-ui/react` and `lucide-react` for the parts with a mark (*), nothing for the others.
3. Give the page its ground: `<body className="weniger-page">`, and `<div className="weniger-tile">` for a tile. Both are optional.
4. Load the typeface Inter. Without it the system's own is used.

Do not change the files for one screen. A Tailwind class in `className` wins from the look, and a value changes for every part at once (below).

```tsx
import { Keys } from "@/components/ui/weniger/keys";

<Keys
  label="Tone"
  options={[
    { value: "calm", label: "Calm" },
    { value: "neutral", label: "Neutral" },
    { value: "firm", label: "Firm" },
  ]}
  defaultValue="neutral"
  onValueChange={(tone) => console.log(tone)}
/>
```

What a part takes stands at the top of its file, with a line for every prop. Which part to choose stands in the recipes: `references/components/`.

## The base, or its own

Start with what is only in Weniger: that is what makes a screen look like it. Use one of them where it fits what the screen is about, not for decoration. For everything else there is the base. A part that only another style has does not exist here: take the ordinary part of the base in its place.

## Only in Weniger

What makes it this style. Another style does not have these.

| File | For | Also copy |
|---|---|---|
| `dial` * | One from three to seven options that have an order, on a knob you turn. The same props as Keys. | `keys`, `radio-group` |
| `ruler` | One value on a scale you read like a measure. |  |
| `signal` | The one big round button on a screen. |  |
| `listener` | The microphone, for as long as the user wants. | `parts` |
| `meter` | A level that changes by itself, on twelve lamps. |  |
| `keypad` | A short code, entered where there may be no keyboard. | `parts` |
| `pad` | Two values at once, where the corner they land in has a name. | `parts` |
| `clock` | What time it is somewhere else. |  |

## The base

The ordinary parts. They have the same names and props in every style.

| File | For | Also copy |
|---|---|---|
| `button` * | Primary, dark and ordinary keys that go down when you press them, and a round one for an icon. |  |
| `field` * | A question with its label, a well to type in, a hint and an error that says what to do. | `input` |
| `checkbox` * | A small well that takes a check, with its label. |  |
| `switch` * | A setting that is on or off at once. The thumb travels, the green only confirms. |  |
| `keys` * | One from two to five short options. The chosen key stays down. | `radio-group` |
| `tabs` * | Two to five views in the same place, on a sunk track. |  |
| `menu` * | A short list of actions that opens under its key. |  |
| `dialog` * | A window over the page for one short task. | `button` |
| `busy-button` | A key that works for a while: Send, Sending, Sent. | `parts` |
| `copy-field` | A line to copy, with a key that says it did. | `parts` |
| `two-way` | A choice between two named states, such as light and dark. | `parts` |
| `affix` | A unit in front of an input, inside its well. |  |
| `counted-field` | A field that needs a length, such as a new password, and counts down to it. | `parts` |
| `code-field` | A code from a mail or an app, one well per digit. | `parts` |
| `select` | One from six or more, in the device's own list. | `parts` |
| `radio-list` | One from two to five options that need a sentence. | `parts` |
| `form` | One column of fields. After sending, the focus goes to the first error. |  |
| `combobox` | One from a list too long to look through. | `parts` |
| `slider` | An amount where about right is good enough, or a few set steps. | `parts` |
| `stepper` | A small whole number, with a key on both sides. | `parts` |
| `table` | Things people compare by column: sort, choose rows, open one. | `parts`, `state`, `status` |
| `list` | Things people go through one by one, also with an action that can be undone on the same key. | `parts` |
| `status` | A word with a small lamp. |  |
| `state` | What stands in the place of rows: empty, failed or loading. | `status` |
| `link` | A link in a sentence. |  |
| `nav` | The pages of a site. Where they do not fit, one key opens them. | `parts` |
| `accordion` | A row that folds open. | `parts` |
| `drawer` | A longer task that belongs to one thing on the page. |  |
| `message` | One line at the bottom that says what happened. | `status` |
| `calendar` | One day, or a first and a last one. | `parts` |
| `date-field` | A date you type, with a calendar beside it if you want. | `calendar`, `parts` |
| `upload` | Files from the visitor's own device, with their progress. | `parts` |
| `conversation` | What was asked and answered, and the field to ask in. | `parts` |
| `steps` | What an assistant does now, and what it did. | `parts` |
| `sources` | Where a fact in an answer comes from. | `parts` |
| `approval` | A go-ahead before something that cannot be undone. | `outcome`, `parts` |
| `change` | A new text for an old one, word by word. | `outcome`, `parts` |
| `outcome` | The line that is left when something is done, stopped or failed. | `parts` |
| `chips` | A few options that can be on together, such as a filter. | `parts` |
| `hint` | One or two lines about a word, behind a small key. | `parts` |
| `player` | One short piece of sound, such as a voice note. | `parts` |
| `timer` | Time that counts down, and stays right in the background. | `parts` |
| `trend` | How one number moved: a thin line with one point. |  |
| `stages` | Where something is in three to seven steps, on a ring that fills. | `parts` |
| `people` | Who takes part: round initials or photos. |  |
| `pager` | One of a few short texts at a time. | `parts` |
| `badge` | A fact about something, in a word or two. Never a control. |  |
| `card` | A plane for one thing, or one link as a whole. |  |
| `popover` * | A few controls beside the button that opens them, while the page stays in reach. |  |
| `breadcrumb` | Where a page lies, and the way back up. |  |
| `pagination` | The pages of a long list. |  |
| `progress` | How far a task is that ends. |  |
| `skip-link` | The first stop for a keyboard: past the menu, to the content. |  |

## An assistant

`Conversation` holds the log and the field, and your app holds the turns:

```tsx
<Conversation busy={busy} onSend={send} onStop={stop} placeholder="Ask about your invoices" said={done ? answer : undefined}>
  <Mine>Who has to pay?</Mine>
  <Answer>
    <Steps state={busy ? "busy" : "ok"} steps={[{ name: "Reading your invoices", found: "24 invoices" }]}>
      {busy ? "Reading your invoices" : "Checked 24 invoices"}
    </Steps>
    <AnswerText>{answer}</AnswerText>
  </Answer>
</Conversation>
```

`AnswerText` takes the whole text so far each time; what is new fades in. Give `Conversation` a height.

## Make it yours

Change a value in your own CSS and every part follows:

```css
:root {
  --weniger-color-accent: #2f6fed;     /* the primary action, the pointer of the dial */
  --weniger-color-on-accent: #ffffff;  /* the words on it */
  --weniger-color-accent-ink: #1f55c4; /* the focus ring, the needle of the ruler */
  --weniger-radius-pill: 12px;
}
```

Or take another accent for everything at once: `<html data-hue="green">`, or `blue` or `yellow`. Without it the accent is orange.

All values stand together in `weniger.css`. Dark follows `class="dark"` or `data-theme="dark"` on `<html>`.

## Licence

These parts are MIT, © 2026 studio zazeno: use them, change them, sell what you make with them. Built on [Base UI](https://base-ui.com) (MIT). The rest of the skill has its own licence.

Weniger is inspired by the work of Dieter Rams. It is not affiliated with or endorsed by Dieter Rams or Braun.
