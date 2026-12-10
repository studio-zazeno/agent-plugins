# Motion

Part of Weniger UI. Read it in rework and build once anything on the page moves or can be pressed. It puts principles 8 and 17 to 20 into code.

## Motion starter

```css
:root{
  --t-travel:.55s; --t-spring:.8s; --t-fade:.2s;
  --soft: cubic-bezier(.22,.8,.22,1);            /* inside a frame */
  --spring: linear(0,0.006,0.025 2.8%,0.101 6.1%,0.539 18.9%,0.721 25.3%,
            0.849 31.5%,0.937 38.1%,0.968 41.8%,0.991 45.7%,1.006 50.1%,
            1.015 55%,1.017 63.9%,1.001 85.9%,1);  /* free travel */
}
.thumb-in-track{ transition: transform var(--t-travel) var(--soft); }
.free-part{ transition: transform var(--t-spring) var(--spring); }
.fade{ transition: opacity var(--t-fade) ease; }
.press:active{ transform: translateY(1px); transition-duration:.12s; }
@media (prefers-reduced-motion: reduce){
  :root{ --t-travel:.01ms; --t-spring:.01ms; --t-fade:.12s; }
  *,*::before,*::after{ animation-iteration-count:1!important; scroll-behavior:auto!important; }
}
```

With reduced motion, nothing travels and nothing loops, but a fade stays, shortened: the change is still seen, without the movement. Durations go to .01 ms rather than zero, so scripts that wait for a transition to end still hear it.

## A pressed key

Give the control the sunk background, and put the raised surface on a `::before` that fades out when pressed. That way the change animates, and depth (not colour) carries the state.

