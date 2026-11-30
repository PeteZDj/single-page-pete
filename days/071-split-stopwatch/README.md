# Day 071 · Split stopwatch

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=71) · [Open the app](https://petezdj.github.io/single-page-pete/days/071-split-stopwatch/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/071-split-stopwatch/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Measure elapsed time and record lap marks. The build is complete when you can demonstrate this check in the browser. **Start the watch, take two splits and stop. The saved split times should stay fixed.**

## Lesson overview

**Section 8 · Time, motion and sound.** Derive elapsed time from a monotonic clock so delayed callbacks do not accumulate timing error.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Split stopwatch — desktop view](screenshots/desktop.webp)

![Split stopwatch — phone layout](screenshots/mobile.webp)

![Split stopwatch — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Compare the saved elapsed time with the fresh clock delta while the watch runs.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Start / stop
</button>
<button id="lap">
 Split
</button>
<output aria-live="polite" id="result">
</output>
<ol id="splits">
</ol>

```

### JavaScript walkthrough

Derive elapsed time from a monotonic clock so delayed callbacks do not accumulate timing error.

```js
const $ = id => document.getElementById(id);
// Stopping adds the current running interval to previously accumulated time. Starting again sets a fresh origin for the next interval.
let started = null;
let elapsed = 0;
let timer;
const time = () => elapsed + (started === null ? 0 : performance.now() - started);
// Update the visible controls and readout from the current data after each change.
function render() {
  $("result").textContent = (time() / 1000).toFixed(2) + " s";
}
$("go").onclick = () => {
  if (started === null) {
    started = performance.now();
    timer = setInterval(render, 40);
  } else {
    elapsed = time();
    started = null;
    clearInterval(timer);
  }
  render();
};
$("lap").onclick = () => {
  if (started === null) return;
  const li = document.createElement("li");
  li.textContent = (time() / 1000).toFixed(2) + " s";
  $("splits").append(li);
};
render();

```

## Trace the result

Stopping adds the current running interval to previously accumulated time. Starting again sets a fresh origin for the next interval.

## Check your build

Start the watch, take two splits and stop. The saved split times should stay fixed.

## Make it yours

Show the time between successive splits.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
