# Day 042 · Alphabet shelf

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=42) · [Open the app](https://petezdj.github.io/single-page-pete/days/042-alphabet-shelf/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/042-alphabet-shelf/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Sort a list of titles for a reading shelf. The build is complete when you can demonstrate this check in the browser. **Enter Book 10 and Book 2 on separate lines. Book 2 should come first.**

## Lesson overview

**Section 5 · Working with data.** A locale-aware comparison understands numeric substrings inside titles.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Alphabet shelf — desktop view](screenshots/desktop.webp)

![Alphabet shelf — phone layout](screenshots/mobile.webp)

![Alphabet shelf — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Compare ordinary string order with numeric-aware order using Book 2 and Book 10.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  One title per line
  <textarea id="entry" rows="4">Book 10
Book 2
Aster</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A locale-aware comparison understands numeric substrings inside titles.

```js
const $ = id => document.getElementById(id);
// Without numeric comparison, character one in ten can sort before character two. Test with a pair that exposes the difference.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const titles = $("entry")
    .value.split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean);
  titles.sort((a, b) =>
    a.localeCompare(b, "en", { numeric: true, sensitivity: "base" }),
  );
  $("result").textContent = titles.join("\n") || "Shelf empty";
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
update();

```

## Trace the result

Without numeric comparison, character one in ten can sort before character two. Test with a pair that exposes the difference.

## Check your build

Enter Book 10 and Book 2 on separate lines. Book 2 should come first.

## Make it yours

Add a descending order checkbox.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
