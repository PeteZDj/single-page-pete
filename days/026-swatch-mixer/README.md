# Day 026 · Swatch mixer

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=26) · [Open the app](https://petezdj.github.io/single-page-pete/days/026-swatch-mixer/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/026-swatch-mixer/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Mix a color using red, green and blue channels. The build is complete when you can demonstrate this check in the browser. **Set red to 255 and both other channels to zero. The swatch turns red.**

## Lesson overview

**Section 3 · Inputs and live previews.** Each color channel contributes an independent intensity from 0 to 255.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Swatch mixer — desktop view](screenshots/desktop.webp)

![Swatch mixer — phone layout](screenshots/mobile.webp)

![Swatch mixer — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Move just the red slider. Show which component of the output changed.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Red
  <input id="red" max="255" min="0" step="1" type="range" value="201"/>
 </label>
 <label>
  Green
  <input id="green" max="255" min="0" step="1" type="range" value="80"/>
 </label>
 <label>
  Blue
  <input id="blue" max="255" min="0" step="1" type="range" value="55"/>
 </label>
</div>
<div class="art" id="swatch">
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Each color channel contributes an independent intensity from 0 to 255.

```js
const $ = id => document.getElementById(id);
// Only the selected channel changes when you move one slider. Keeping the other two values in the same array preserves their contribution.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const channels = ["red", "green", "blue"].map((id) => $(id).value);
  const color = "rgb(" + channels.join(", ") + ")";
  $("swatch").style.background = color;
  $("result").textContent = color;
}

// The same calculation runs on first paint and after every edit.
$("red").addEventListener("input", update);
$("green").addEventListener("input", update);
$("blue").addEventListener("input", update);
update();

```

## Trace the result

Only the selected channel changes when you move one slider. Keeping the other two values in the same array preserves their contribution.

## Check your build

Set red to 255 and both other channels to zero. The swatch turns red.

## Make it yours

Add a preset button that restores all three channels together.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
