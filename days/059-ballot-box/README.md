# Day 059 · Ballot box

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=59) · [Open the app](https://petezdj.github.io/single-page-pete/days/059-ballot-box/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/059-ballot-box/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Count votes and show each option’s share. The build is complete when you can demonstrate this check in the browser. **Vote twice for Keys and once for Bass. Look for 67% and 33% after reloading.**

## Lesson overview

**Section 6 · Saving in the browser.** Derive percentages from stored counts whenever the vote total changes.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Ballot box — desktop view](screenshots/desktop.webp)

![Ballot box — phone layout](screenshots/mobile.webp)

![Ballot box — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Run a three-vote election and explain why rounded shares can lose precision.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="keys">
 Vote Keys
</button>
<button id="bass">
 Vote Bass
</button>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

Derive percentages from stored counts whenever the vote total changes.

```js
const $ = id => document.getElementById(id);
// The empty ballot has a total of zero. Handle it before division so the first screen displays a sensible share.
const storageKey = "spp-ballot-box";
let state = [0, 0];
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (
    Array.isArray(saved) &&
    saved.length === 2 &&
    saved.every((n) => Number.isInteger(n) && n >= 0)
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
  const total = state[0] + state[1];
  $("result").textContent = ["Keys", "Bass"]
    .map(
      (name, i) =>
        name +
        " · " +
        state[i] +
        " votes · " +
        (total ? Math.round((100 * state[i]) / total) : 0) +
        "%",
    )
    .join("\n");
}
["keys", "bass"].forEach((id, i) => {
  $(id).onclick = () => {
    state[i]++;
    save();
    render();
  };
});
render();

```

## Trace the result

The empty ballot has a total of zero. Handle it before division so the first screen displays a sensible share.

## Check your build

Vote twice for Keys and once for Bass. Look for 67% and 33% after reloading.

## Make it yours

Show the raw total vote count above the shares.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
