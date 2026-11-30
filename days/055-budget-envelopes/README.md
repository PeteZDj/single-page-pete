# Day 055 · Budget envelopes

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=55) · [Open the app](https://petezdj.github.io/single-page-pete/days/055-budget-envelopes/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/055-budget-envelopes/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Assign spending to categories and keep a running total. The build is complete when you can demonstrate this check in the browser. **Add 1.10 and 2.20 to Food. Reload and check for 3.30.**

This lesson revisits Pete’s earlier *Budget* prototype with a fresh implementation.

## Lesson overview

**Section 6 · Saving in the browser.** Store amounts as integer cents to keep additions exact.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Budget envelopes — desktop view](screenshots/desktop.webp)

![Budget envelopes — phone layout](screenshots/mobile.webp)

![Budget envelopes — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Add two small decimal amounts and inspect the stored integer total.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Envelope
 <select id="category">
  <option>
   Food
  </option>
  <option>
   Travel
  </option>
 </select>
</label>
<label>
 Amount
 <input id="amount" min="0.01" step="0.01" type="number" value="1.1"/>
</label>
<button id="go">
 Record expense
</button>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

Store amounts as integer cents to keep additions exact.

```js
const $ = id => document.getElementById(id);
// The stored value is cents. Convert to display units only when drawing the readout.
const storageKey = "spp-budget-envelopes";
let state = { Food: 0, Travel: 0 };
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (
    saved &&
    ["Food", "Travel"].every(
      (key) => Number.isSafeInteger(saved[key]) && saved[key] >= 0,
    )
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
  $("result").textContent = Object.entries(state)
    .map(([name, cents]) => name + " · " + (cents / 100).toFixed(2))
    .join("\n");
}
$("go").onclick = () => {
  if (!$("amount").reportValidity()) return;
  const cents = Math.round($("amount").valueAsNumber * 100);
  if (!Number.isSafeInteger(cents) || cents <= 0) return;
  state[$("category").value] += cents;
  save();
  render();
};
render();

```

## Trace the result

The stored value is cents. Convert to display units only when drawing the readout.

## Check your build

Add 1.10 and 2.20 to Food. Reload and check for 3.30.

## Make it yours

Add a transport subcategory while preserving earlier records.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
