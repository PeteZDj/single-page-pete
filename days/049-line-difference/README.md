# Day 049 · Line difference

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=49) · [Open the app](https://petezdj.github.io/single-page-pete/days/049-line-difference/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/049-line-difference/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Compare two sets of credits line by line. The build is complete when you can demonstrate this check in the browser. **Change Jo to Jay in the second field. Look for one added name and one removed name.**

## Lesson overview

**Section 5 · Working with data.** Set membership makes additions and removals easy to classify.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Line difference — desktop view](screenshots/desktop.webp)

![Line difference — phone layout](screenshots/mobile.webp)

![Line difference — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Show the names shared by both credit lists before isolating the changed names.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Original credits
  <textarea id="entry" rows="4">Ali
Jo</textarea>
 </label>
 <label>
  New credits
  <textarea id="newer">Ali
Jay</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Set membership makes additions and removals easy to classify.

```js
const $ = id => document.getElementById(id);
// This comparison ignores order and repeated credits. Membership in each set is exactly what decides the change.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const names = (id) =>
    new Set(
      $(id)
        .value.split(/\n/)
        .map((s) => s.trim())
        .filter(Boolean),
    );
  const before = names("entry");
  const after = names("newer");
  const added = [...after].filter((name) => !before.has(name));
  const removed = [...before].filter((name) => !after.has(name));
  $("result").textContent =
    "Added · " +
    (added.join(", ") || "none") +
    "\nRemoved · " +
    (removed.join(", ") || "none");
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
$("newer").addEventListener("input", update);
update();

```

## Trace the result

This comparison ignores order and repeated credits. Membership in each set is exactly what decides the change.

## Check your build

Change Jo to Jay in the second field. Look for one added name and one removed name.

## Make it yours

Add a third output for unchanged names.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
