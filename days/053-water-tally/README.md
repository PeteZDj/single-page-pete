# Day 053 · Water tally

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=53) · [Open the app](https://petezdj.github.io/single-page-pete/days/053-water-tally/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/053-water-tally/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Record glasses against a daily goal. The build is complete when you can demonstrate this check in the browser. **Add two glasses, reload, then start a new tally. Expect two followed by zero.**

This lesson revisits Pete’s earlier *Water Tracker* prototype with a fresh implementation.

## Lesson overview

**Section 6 · Saving in the browser.** A progress element gives the stored count a visual denominator.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Water tally — desktop view](screenshots/desktop.webp)

![Water tally — phone layout](screenshots/mobile.webp)

![Water tally — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Raise the tally past eight. Compare the capped bar with the numeric total.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Add a glass
</button>
<button id="reset">
 Start new tally
</button>
<progress id="gauge" max="8">
</progress>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

A progress element gives the stored count a visual denominator.

```js
const $ = id => document.getElementById(id);
// The progress bar is bounded by its goal, while the number can grow past it. Both are derived from one tally.
const storageKey = "spp-water-tally";
let state = 0;
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Number.isInteger(saved) && saved >= 0) state = saved;
} catch {
  $("storageNote").textContent = "Starting with a fresh session.";
}
// Writes may fail when browser storage is unavailable. Keep the current in-memory session usable.
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    $("storageNote").textContent = "Changes last for this session only.";
  }
}

// Update the visible controls and readout from the current data after each change.
function render() {
  $("gauge").value = state;
  $("result").textContent = state + " glasses · goal 8";
}
$("go").onclick = () => {
  state++;
  save();
  render();
};
$("reset").onclick = () => {
  state = 0;
  save();
  render();
};
render();

```

## Trace the result

The progress bar is bounded by its goal, while the number can grow past it. Both are derived from one tally.

## Check your build

Add two glasses, reload, then start a new tally. Expect two followed by zero.

## Make it yours

Make the daily goal editable.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
