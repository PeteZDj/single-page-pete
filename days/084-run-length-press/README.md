# Day 084 · Run-length press

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=84) · [Open the app](https://petezdj.github.io/single-page-pete/days/084-run-length-press/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/084-run-length-press/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Compress a sequence of repeated symbols into counted runs. The build is complete when you can demonstrate this check in the browser. **Type AAABBBAA and expect 3×A 3×B 2×A. The final A run stays separate.**

## Lesson overview

**Section 9 · Algorithms you can see.** A run continues only while the next symbol matches the current one.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Run-length press — desktop view](screenshots/desktop.webp)

![Run-length press — phone layout](screenshots/mobile.webp)

![Run-length press — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace the last A in the sample to explain why it starts a new run.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Symbol sequence
  <input id="symbols" type="text" value="AAABBBAA"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A run continues only while the next symbol matches the current one.

```js
const $ = id => document.getElementById(id);
// Only the final run can absorb the next symbol. An older run with the same symbol must stay separate.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const runs = [];
  for (const symbol of $("symbols").value) {
    const last = runs.at(-1);
    if (last && last.symbol === symbol) last.count++;
    else runs.push({ symbol, count: 1 });
  }
  $("result").textContent = runs.map((run) => run.count + "×" + run.symbol).join("  ");
}

// The same calculation runs on first paint and after every edit.
$("symbols").addEventListener("input", update);
update();

```

## Trace the result

Only the final run can absorb the next symbol. An older run with the same symbol must stay separate.

## Check your build

Type AAABBBAA and expect 3×A 3×B 2×A. The final A run stays separate.

## Make it yours

Decode the counted runs back into the original symbols.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
