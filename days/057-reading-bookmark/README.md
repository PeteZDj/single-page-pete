# Day 057 · Reading bookmark

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=57) · [Open the app](https://petezdj.github.io/single-page-pete/days/057-reading-bookmark/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/057-reading-bookmark/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Remember a position in a short serial. The build is complete when you can demonstrate this check in the browser. **Move to passage two and reload. Return to passage one and check that Back is disabled.**

## Lesson overview

**Section 6 · Saving in the browser.** Bound navigation to the first and last index so restored pages stay valid.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Reading bookmark — desktop view](screenshots/desktop.webp)

![Reading bookmark — phone layout](screenshots/mobile.webp)

![Reading bookmark — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Try advancing past the final passage while watching the button's disabled state.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<article class="lead" id="passage">
</article>
<button id="back">
 Back
</button>
<button id="go">
 Forward
</button>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

Bound navigation to the first and last index so restored pages stay valid.

```js
const $ = id => document.getElementById(id);
// Clamp navigation using the button state at each boundary. Loading passage four should immediately disable Forward.
const storageKey = "spp-reading-bookmark";
let state = 0;
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Number.isInteger(saved) && saved >= 0 && saved < 4) state = saved;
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

const pages = [
  "The shutters opened before sunrise.",
  "A blue envelope lay on the step.",
  "Inside was a map of the station.",
  "At noon, the first train arrived.",
];
function show() {
  $("passage").textContent = pages[state];
  $("result").textContent = "Passage " + (state + 1) + " of 4";
  $("back").disabled = state === 0;
  $("go").disabled = state === pages.length - 1;
}
$("back").onclick = () => {
  state--;
  save();
  show();
};
$("go").onclick = () => {
  state++;
  save();
  show();
};
show();

```

## Trace the result

Clamp navigation using the button state at each boundary. Loading passage four should immediately disable Forward.

## Check your build

Move to passage two and reload. Return to passage one and check that Back is disabled.

## Make it yours

Add a jump-to-first control and save its result.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
