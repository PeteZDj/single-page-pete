# Day 043 · Tag press

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=43) · [Open the app](https://petezdj.github.io/single-page-pete/days/043-tag-press/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/043-tag-press/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Clean a messy comma-separated tag list. The build is complete when you can demonstrate this check in the browser. **Type Art, art, CSS and expect two tags.**

## Lesson overview

**Section 5 · Working with data.** A Set keeps the first occurrence after normalization.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Tag press — desktop view](screenshots/desktop.webp)

![Tag press — phone layout](screenshots/mobile.webp)

![Tag press — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Point at the first Art before normalizing the duplicate art.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Tags
  <textarea id="entry" rows="4">Art, art, CSS</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A Set keeps the first occurrence after normalization.

```js
const $ = id => document.getElementById(id);
// Removing duplicates before lowercasing would keep both spellings of Art. Clean the data first.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const tags = $("entry")
    .value.split(",")
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
  $("result").textContent = [...new Set(tags)].map((tag) => "#" + tag).join(" ");
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
update();

```

## Trace the result

Removing duplicates before lowercasing would keep both spellings of Art. Clean the data first.

## Check your build

Type Art, art, CSS and expect two tags.

## Make it yours

Sort the unique tags alphabetically after removing duplicates.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
