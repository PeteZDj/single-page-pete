# Day 080 · Rhythm lane

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=80) · [Open the app](https://petezdj.github.io/single-page-pete/days/080-rhythm-lane/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/080-rhythm-lane/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Judge a tap against a repeating beat target. The build is complete when you can demonstrate this check in the browser. **Start, tap on the moving pulse, then deliberately tap halfway between beats. Compare errors.**

## Lesson overview

**Section 8 · Time, motion and sound.** Measure distance to the nearest beat by rounding the elapsed beat count.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Rhythm lane — desktop view](screenshots/desktop.webp)

![Rhythm lane — phone layout](screenshots/mobile.webp)

![Rhythm lane — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Tap near the start and end of a cycle to explain signed error.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Start / restart
</button>
<button id="tap">
 Tap
</button>
<progress id="phase" max="600">
</progress>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Measure distance to the nearest beat by rounding the elapsed beat count.

```js
const $ = id => document.getElementById(id);
// A tap just before the wrap belongs to the next beat. Rounding to the nearest beat avoids calling that tap almost a full period late.
let start = null,
  frame;
const period = 600;
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw(now) {
  $("phase").value = (now - start) % period;
  frame = requestAnimationFrame(draw);
}
$("go").onclick = () => {
  cancelAnimationFrame(frame);
  start = performance.now();
  frame = requestAnimationFrame(draw);
  $("result").textContent = "Tap when the bar wraps.";
};
$("tap").onclick = () => {
  if (start === null) return;
  const elapsed = performance.now() - start;
  const offset = elapsed - Math.round(elapsed / period) * period;
  $("result").textContent =
    Math.round(Math.abs(offset)) + " ms " + (offset < 0 ? "early" : "late");
};

```

## Trace the result

A tap just before the wrap belongs to the next beat. Rounding to the nearest beat avoids calling that tap almost a full period late.

## Check your build

Start, tap on the moving pulse, then deliberately tap halfway between beats. Compare errors.

## Make it yours

Add a hit window around the nearest beat.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
