# Day 054 · Packing board

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=54) · [Open the app](https://petezdj.github.io/single-page-pete/days/054-packing-board/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/054-packing-board/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Remember which pieces of kit are ready. The build is complete when you can demonstrate this check in the browser. **Check Camera, reload, then uncheck it. The other items keep their own states.**

## Lesson overview

**Section 6 · Saving in the browser.** A dictionary stores independent booleans for a fixed collection of labels.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Packing board — desktop view](screenshots/desktop.webp)

![Packing board — phone layout](screenshots/mobile.webp)

![Packing board — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Reload after ticking just one piece of kit and follow its name through restoration.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div id="kit">
</div>
<output aria-live="polite" id="result">
</output>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

A dictionary stores independent booleans for a fixed collection of labels.

```js
const $ = id => document.getElementById(id);
// Restore checkbox state before attaching the listener. Loading an earlier session should not count as a new user action.
const storageKey = "spp-packing-board";
let state = {};
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && typeof saved === "object" && !Array.isArray(saved)) state = saved;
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

const kit = ["Camera", "Tripod", "Cable", "Headphones"];
// Derive the readout from the current state. Call this after any action that changes the values it describes.
function report() {
  $("result").textContent = kit.filter((name) => state[name]).length + " / 4 packed";
}
for (const name of kit) {
  const label = document.createElement("label");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = Boolean(state[name]);
  box.onchange = () => {
    state[name] = box.checked;
    save();
    report();
  };
  label.append(box, name);
  $("kit").append(label);
}
report();

```

## Trace the result

Restore checkbox state before attaching the listener. Loading an earlier session should not count as a new user action.

## Check your build

Check Camera, reload, then uncheck it. The other items keep their own states.

## Make it yours

Show a separate list of the kit still missing.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
