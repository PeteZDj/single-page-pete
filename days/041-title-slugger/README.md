# Day 041 · Title slugger

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=41) · [Open the app](https://petezdj.github.io/single-page-pete/days/041-title-slugger/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/041-title-slugger/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Turn a headline into a URL-friendly slug. The build is complete when you can demonstrate this check in the browser. **Type Café at Dawn! and expect cafe-at-dawn.**

## Lesson overview

**Section 5 · Working with data.** Normalize accent marks, then replace each run of separators once.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Title slugger — desktop view](screenshots/desktop.webp)

![Title slugger — phone layout](screenshots/mobile.webp)

![Title slugger — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Show the input after normalization before replacing runs of punctuation.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Title
  <input id="title" type="text" value="Café at Dawn!"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Normalize accent marks, then replace each run of separators once.

```js
const $ = id => document.getElementById(id);
// The combining accent is removed after normalization. Reversing those operations can silently lose the letter in an accented word.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const title = $("title")
    .value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  $("result").textContent = slug || "Enter a title with Latin letters or digits.";
}

// The same calculation runs on first paint and after every edit.
$("title").addEventListener("input", update);
update();

```

## Trace the result

The combining accent is removed after normalization. Reversing those operations can silently lose the letter in an accented word.

## Check your build

Type Café at Dawn! and expect cafe-at-dawn.

## Make it yours

Add a preview of the slug length after conversion.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
