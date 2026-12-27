# Motion

Part of Weniger UI. Read it in rework and build once anything on the page moves or can be pressed. It puts principles 8 and 17 to 20 into code.

## Motion starter

The durations and curves are in `tokens.md`: `press` for a press, `fade` for a colour or opacity change, `travel` inside a frame, `spring` for a part that moves freely.

```css
.thumb-in-track{ transition: transform var(--duration-travel) var(--ease-travel); }
.free-part{ transition: transform var(--duration-spring) var(--ease-spring); }
.fade{ transition: opacity var(--duration-fade) ease; }
.press:active{ transform: translateY(1px); transition-duration:var(--duration-press); }
@media (prefers-reduced-motion: reduce){
  :root{ --duration-travel:.01ms; --duration-spring:.01ms; --duration-fade:120ms; }
  *,*::before,*::after{ animation-iteration-count:1!important; scroll-behavior:auto!important; }
  .spinner{ animation:none!important; }
}
```

With reduced motion, nothing travels and nothing loops, but a fade stays, shortened: the change is still seen, without the movement. Durations go to .01 ms rather than zero, so scripts that wait for a transition to end still hear it.

## A pressed key

Give the control the sunk background, and put the raised surface on a `::before` (`z-index:-1`, with `isolation:isolate` on the control, so it stays behind the label) that fades out when pressed. That way the change animates, and depth (not colour) carries the state.

