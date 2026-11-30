# Day 046 · Word census

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=46) · [Open the app](https://petezdj.github.io/single-page-pete/days/046-word-census/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/046-word-census/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Count repeated words in a passage. The build is complete when you can demonstrate this check in the browser. **Type Rain rain sun and expect rain × 2 and sun × 1.**

## Lesson overview

**Section 5 · Working with data.** A Map associates each normalized word with its running count.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Word census — desktop view](screenshots/desktop.webp)

![Word census — phone layout](screenshots/mobile.webp)

![Word census — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace the Map entry for rain before and after its second appearance.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Passage
  <textarea id="entry" rows="4">Rain rain sun</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A Map associates each normalized word with its running count.

```js
const $ = id => document.getElementById(id);
// The count starts at zero only the first time a word appears. Later visits read and increment the existing value.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const words =
    $("entry")
      .value.toLowerCase()
      .match(/[\p{L}\p{N}]+/gu) || [];
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);
  $("result").textContent = [...counts]
    .sort((a, b) => b[1] - a[1])
    .map(([word, n]) => word + " × " + n)
    .join("\n");
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
update();

```

## Trace the result

The count starts at zero only the first time a word appears. Later visits read and increment the existing value.

## Check your build

Type Rain rain sun and expect rain × 2 and sun × 1.

## Make it yours

Display only the three most frequent words.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
