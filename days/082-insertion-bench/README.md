# Day 082 · Insertion bench

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=82) · [Open the app](https://petezdj.github.io/single-page-pete/days/082-insertion-bench/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/082-insertion-bench/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Watch numbers enter a growing sorted prefix. The build is complete when you can demonstrate this check in the browser. **Enter 4,2,3 and read [2 4 3] after the first insertion.**

## Lesson overview

**Section 9 · Algorithms you can see.** Shift larger neighbors right until the new value fits in the gap.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Insertion bench — desktop view](screenshots/desktop.webp)

![Insertion bench — phone layout](screenshots/mobile.webp)

![Insertion bench — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Move one value right on paper to make room for the incoming smaller value.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Comma-separated integers
  <input id="values" type="text" value="4,2,3,1"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Shift larger neighbors right until the new value fits in the gap.

```js
const $ = id => document.getElementById(id);
// Hold the incoming value aside before shifting larger neighbors. Writing it back too early can destroy an item you still need.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const raw = $("values").value.split(",");
  const data = raw.map(Number);
  if (raw.length > 24 || raw.some((v) => !v.trim()) || !data.every(Number.isInteger)) {
    $("result").textContent = "Use 1–24 integers.";
    return;
  }
  const trace = [data.join(" ")];
  for (let i = 1; i < data.length; i++) {
    const next = data[i];
    let j = i - 1;
    while (j >= 0 && data[j] > next) {
      data[j + 1] = data[j];
      j--;
    }
    data[j + 1] = next;
    trace.push(data.join(" "));
  }
  $("result").textContent = trace.join("\n");
}

// The same calculation runs on first paint and after every edit.
$("values").addEventListener("input", update);
update();

```

## Trace the result

Hold the incoming value aside before shifting larger neighbors. Writing it back too early can destroy an item you still need.

## Check your build

Enter 4,2,3 and read [2 4 3] after the first insertion.

## Make it yours

Count shifts separately from comparisons.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
