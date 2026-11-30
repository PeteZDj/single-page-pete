# Day 083 · Merge studio

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=83) · [Open the app](https://petezdj.github.io/single-page-pete/days/083-merge-studio/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/083-merge-studio/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Split a sequence and show how sorted halves combine. The build is complete when you can demonstrate this check in the browser. **Try 8,3,6,1 and locate the two short merges that precede the final merge.**

This lesson revisits Pete’s earlier *Merge Sort Visualization* prototype with a fresh implementation.

## Lesson overview

**Section 9 · Algorithms you can see.** Merging compares the front values of two already-sorted halves.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Merge studio — desktop view](screenshots/desktop.webp)

![Merge studio — phone layout](screenshots/mobile.webp)

![Merge studio — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Highlight the front value of both sorted halves before copying the smaller one.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Values
  <input id="values" type="text" value="8,3,6,1"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Merging compares the front values of two already-sorted halves.

```js
const $ = id => document.getElementById(id);
// When the two candidates tie, taking the left one preserves their earlier ordering. Finish by draining the surviving half.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const tokens = $("values").value.split(",");
  const values = tokens.map(Number);
  if (
    values.length > 32 ||
    tokens.some((s) => !s.trim()) ||
    !values.every(Number.isFinite)
  ) {
    $("result").textContent = "Use 1–32 numbers.";
    return;
  }
  const log = [];
  // Each half is sorted before the merge compares its front candidate with the other half.
  function sort(group) {
    if (group.length < 2) return group;
    const mid = Math.floor(group.length / 2);
    const a = sort(group.slice(0, mid)),
      b = sort(group.slice(mid));
    const merged = [];
    let i = 0,
      j = 0;
    while (i < a.length || j < b.length) {
      if (j === b.length || (i < a.length && a[i] <= b[j])) merged.push(a[i++]);
      else merged.push(b[j++]);
    }
    log.push(a.join(" ") + " | " + b.join(" ") + " → " + merged.join(" "));
    return merged;
  }
  const sorted = sort(values);
  $("result").textContent = log.join("\n") + "\nSorted · " + sorted.join(" ");
}

// The same calculation runs on first paint and after every edit.
$("values").addEventListener("input", update);
update();

```

## Trace the result

When the two candidates tie, taking the left one preserves their earlier ordering. Finish by draining the surviving half.

## Check your build

Try 8,3,6,1 and locate the two short merges that precede the final merge.

## Make it yours

Count how often both halves still have a candidate.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
