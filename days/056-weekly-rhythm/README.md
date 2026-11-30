# Day 056 · Weekly rhythm

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=56) · [Open the app](https://petezdj.github.io/single-page-pete/days/056-weekly-rhythm/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/056-weekly-rhythm/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Keep a seven-day practice strip. The build is complete when you can demonstrate this check in the browser. **Toggle Monday and Friday and reload. Both should remain pressed.**

This lesson revisits Pete’s earlier *Weekly Habit* prototype with a fresh implementation.

## Lesson overview

**Section 6 · Saving in the browser.** Array indices let each button address one stable day.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Weekly rhythm — desktop view](screenshots/desktop.webp)

![Weekly rhythm — phone layout](screenshots/mobile.webp)

![Weekly rhythm — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Toggle two nonadjacent days and inspect their array positions.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

Array indices let each button address one stable day.

```js
const $ = id => document.getElementById(id);
// Monday and Friday occupy different slots. A click changes one slot and writes the entire updated week.
const storageKey = "spp-weekly-rhythm";
let state = Array(7).fill(false);
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (
    Array.isArray(saved) &&
    saved.length === 7 &&
    saved.every((v) => typeof v === "boolean")
  )
    state = saved;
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
  $("board").replaceChildren();
  ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((day, i) => {
    const button = document.createElement("button");
    button.textContent = day;
    button.setAttribute("aria-pressed", String(state[i]));
    button.onclick = () => {
      state[i] = !state[i];
      save();
      render();
      $("board").children[i].focus();
    };
    $("board").append(button);
  });
  $("result").textContent = state.filter(Boolean).length + " practice days";
}
render();

```

## Trace the result

Monday and Friday occupy different slots. A click changes one slot and writes the entire updated week.

## Check your build

Toggle Monday and Friday and reload. Both should remain pressed.

## Make it yours

Compute the longest consecutive run of checked days.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
