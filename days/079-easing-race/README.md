# Day 079 · Easing race

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=79) · [Open the app](https://petezdj.github.io/single-page-pete/days/079-easing-race/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/079-easing-race/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Compare linear motion with a quadratic ease-out. The build is complete when you can demonstrate this check in the browser. **Start the race. The lower runner leads halfway through, yet both finish together.**

## Lesson overview

**Section 8 · Time, motion and sound.** Both runners share one clock but map its progress to distance differently.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Easing race — desktop view](screenshots/desktop.webp)

![Easing race — phone layout](screenshots/mobile.webp)

![Easing race — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Freeze a mental picture halfway through the race and calculate both progress values.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Run comparison
</button>
<div class="track">
 <i id="linear">
  L
 </i>
</div>
<div class="track">
 <i id="ease">
  E
 </i>
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
.track {
  margin: 1rem 0;
  height: 3rem;
  border-bottom: 2px solid;
  padding-right: 2rem;
}
.track i {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  background: #e99d70;
  border-radius: 50%;
  position: relative;
}
```

### JavaScript walkthrough

Both runners share one clock but map its progress to distance differently.

```js
const $ = id => document.getElementById(id);
// Ease-out advances farther early on, but its progress still ends at one. Both runners should arrive together.
let frame;
$("go").onclick = () => {
  cancelAnimationFrame(frame);
  const start = performance.now();
  // Rebuild the visible result from its data so all parts of the display describe the same state.
  function draw(now) {
    const t = Math.min(1, (now - start) / 2400);
    $("linear").style.left = 100 * t + "%";
    $("ease").style.left = 100 * (1 - (1 - t) ** 2) + "%";
    if (t < 1) frame = requestAnimationFrame(draw);
    else $("result").textContent = "Both finished in 2.4 s";
  }
  $("result").textContent = "Racing";
  frame = requestAnimationFrame(draw);
};

```

## Trace the result

Ease-out advances farther early on, but its progress still ends at one. Both runners should arrive together.

## Check your build

Start the race. The lower runner leads halfway through, yet both finish together.

## Make it yours

Add a third runner using quadratic ease-in.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
