# Day 058 · Palette archive

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=58) · [Open the app](https://petezdj.github.io/single-page-pete/days/058-palette-archive/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/058-palette-archive/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Save a collection of distinct paint swatches. The build is complete when you can demonstrate this check in the browser. **Save the same ink twice. Reload and verify the archive shows a single swatch.**

## Lesson overview

**Section 6 · Saving in the browser.** Reject duplicate hex strings before appending a new color.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Palette archive — desktop view](screenshots/desktop.webp)

![Palette archive — phone layout](screenshots/mobile.webp)

![Palette archive — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Collect the same ink twice and highlight the membership check.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 New ink
 <input id="ink" type="color" value="#317568"/>
</label>
<button id="go">
 Collect ink
</button>
<div class="grid" id="board">
</div>
<small id="storageNote" role="status">
</small>

```

### Project styling

```css
.chip {
  border-top: 3rem solid;
  background: #fff;
  padding: 0.5rem;
}
```

### JavaScript walkthrough

Reject duplicate hex strings before appending a new color.

```js
const $ = id => document.getElementById(id);
// The hexadecimal string is both a swatch identity and its paint value. A second save of the same string can be ignored.
const storageKey = "spp-palette-archive";
let state = [];
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved) && saved.every((v) => /^#[0-9a-f]{6}$/i.test(v)))
    state = saved;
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

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  $("board").replaceChildren(
    ...state.map((color) => {
      const tile = document.createElement("div");
      tile.className = "chip";
      tile.style.borderTopColor = color;
      tile.textContent = color;
      return tile;
    }),
  );
}
$("go").onclick = () => {
  const ink = $("ink").value;
  if (!state.includes(ink)) state.push(ink);
  save();
  draw();
};
draw();

```

## Trace the result

The hexadecimal string is both a swatch identity and its paint value. A second save of the same string can be ignored.

## Check your build

Save the same ink twice. Reload and verify the archive shows a single swatch.

## Make it yours

Add a remove action for each saved color.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
