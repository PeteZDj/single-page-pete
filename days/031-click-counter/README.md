# Day 031 · Click counter

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=31) · [Open the app](https://petezdj.github.io/single-page-pete/days/031-click-counter/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/031-click-counter/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Keep a score between button presses. The build is complete when you can demonstrate this check in the browser. **Press Count three times, then Reset. Expect three followed by zero.**

## Lesson overview

**Section 4 · Events and state.** A variable declared outside the listener survives between events.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Click counter — desktop view](screenshots/desktop.webp)

![Click counter — phone layout](screenshots/mobile.webp)

![Click counter — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Put the count outside both listeners and point to the two calls to render.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Count
</button>
<button id="reset">
 Reset
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A variable declared outside the listener survives between events.

```js
const $ = id => document.getElementById(id);
// Both buttons update the same number. Rendering from that number keeps the display consistent after a reset.
let score = 0;
// Update the visible controls and readout from the current data after each change.
function render() {
  $("result").textContent = "Count · " + score;
}
$("go").onclick = () => {
  score += 1;
  render();
};
$("reset").onclick = () => {
  score = 0;
  render();
};
render();

```

## Trace the result

Both buttons update the same number. Rendering from that number keeps the display consistent after a reset.

## Check your build

Press Count three times, then Reset. Expect three followed by zero.

## Make it yours

Add a decrement button and decide whether zero is a lower bound.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
