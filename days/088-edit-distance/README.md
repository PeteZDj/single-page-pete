# Day 088 · Edit distance

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=88) · [Open the app](https://petezdj.github.io/single-page-pete/days/088-edit-distance/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/088-edit-distance/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Measure the fewest edits between two short words. The build is complete when you can demonstrate this check in the browser. **Compare kit and sit for one edit, then kitten and sitting for three.**

## Lesson overview

**Section 9 · Algorithms you can see.** Each table cell chooses the cheapest insertion, deletion or substitution from its neighbors.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Edit distance — desktop view](screenshots/desktop.webp)

![Edit distance — phone layout](screenshots/mobile.webp)

![Edit distance — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Build the boundary row for an empty source word before processing the first letter.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Source
  <input id="a" maxlength="40" type="text" value="kitten"/>
 </label>
 <label>
  Destination
  <input id="b" maxlength="40" type="text" value="sitting"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Each table cell chooses the cheapest insertion, deletion or substitution from its neighbors.

```js
const $ = id => document.getElementById(id);
// The diagonal cell represents changing one letter or keeping a matching pair. An exact match adds zero cost.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const a = [...$("a").value],
    b = [...$("b").value];
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(
        prev[j] + 1,
        row[j - 1] + 1,
        prev[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
    }
    prev = row;
  }
  $("result").textContent = prev[b.length] + " edits";
}

// The same calculation runs on first paint and after every edit.
$("a").addEventListener("input", update);
$("b").addEventListener("input", update);
update();

```

## Trace the result

The diagonal cell represents changing one letter or keeping a matching pair. An exact match adds zero cost.

## Check your build

Compare kit and sit for one edit, then kitten and sitting for three.

## Make it yours

Add the maximum string length to the display.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
