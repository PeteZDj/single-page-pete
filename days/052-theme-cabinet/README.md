# Day 052 · Theme cabinet

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=52) · [Open the app](https://petezdj.github.io/single-page-pete/days/052-theme-cabinet/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/052-theme-cabinet/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Remember a reader’s preferred palette. The build is complete when you can demonstrate this check in the browser. **Choose Night and reload. The page should still use the night palette.**

## Lesson overview

**Section 6 · Saving in the browser.** A stored theme name selects a limited set of trusted CSS rules.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Theme cabinet — desktop view](screenshots/desktop.webp)

![Theme cabinet — phone layout](screenshots/mobile.webp)

![Theme cabinet — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Inspect the theme name before applying it to the body attribute.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Palette
 <select id="theme">
  <option>
   Day
  </option>
  <option>
   Night
  </option>
  <option>
   Peach
  </option>
 </select>
</label>
<p class="lead">
 The studio is open.
</p>
<small id="storageNote" role="status">
</small>

```

### Project styling

```css
body[data-theme="Night"] {
  --paper: #253345;
  --ink: #f5ead2;
  background: #17202c;
}
body[data-theme="Peach"] {
  --paper: #f6c4a7;
  --ink: #45302b;
  background: #f2aa91;
}
```

### JavaScript walkthrough

A stored theme name selects a limited set of trusted CSS rules.

```js
const $ = id => document.getElementById(id);
// Restore a known theme name. A palette removed in a later version can safely fall back to Day.
const storageKey = "spp-theme-cabinet";
let state = "Day";
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (["Day", "Night", "Peach"].includes(saved)) state = saved;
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

function apply() {
  document.body.dataset.theme = state;
  $("theme").value = state;
}
$("theme").onchange = () => {
  state = $("theme").value;
  save();
  apply();
};
apply();

```

## Trace the result

Restore a known theme name. A palette removed in a later version can safely fall back to Day.

## Check your build

Choose Night and reload. The page should still use the night palette.

## Make it yours

Add a fourth palette and include it in the restore allowlist.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
