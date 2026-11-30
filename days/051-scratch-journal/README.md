# Day 051 · Scratch journal

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=51) · [Open the app](https://petezdj.github.io/single-page-pete/days/051-scratch-journal/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/051-scratch-journal/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Restore a draft after the browser closes. The build is complete when you can demonstrate this check in the browser. **Write a sentence and reload the page at the same address. The sentence should return.**

## Lesson overview

**Section 6 · Saving in the browser.** Save on input so the draft has no separate submit step.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Scratch journal — desktop view](screenshots/desktop.webp)

![Scratch journal — phone layout](screenshots/mobile.webp)

![Scratch journal — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Reload immediately after the last typed character and point out its return.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Today’s entry
 <textarea id="entry" rows="4"></textarea>
</label>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

Save on input so the draft has no separate submit step.

```js
const $ = id => document.getElementById(id);
// Saving the current string on each input event captures the final character even if the user reloads before leaving the field.
const storageKey = "spp-scratch-journal";
let state = "";
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (typeof saved === "string") state = saved;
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

$("entry").value = state;
$("entry").oninput = () => {
  state = $("entry").value;
  save();
};

```

## Trace the result

Saving the current string on each input event captures the final character even if the user reloads before leaving the field.

## Check your build

Write a sentence and reload the page at the same address. The sentence should return.

## Make it yours

Add a character count that survives refresh by recounting the restored draft.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
