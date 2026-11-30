# Day 029 · Panorama crop

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=29) · [Open the app](https://petezdj.github.io/single-page-pete/days/029-panorama-crop/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/029-panorama-crop/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Preview how an aspect ratio changes a landscape frame. The build is complete when you can demonstrate this check in the browser. **Switch from 16 by 9 to 1 by 1 and look for a square landscape.**

## Lesson overview

**Section 3 · Inputs and live previews.** The CSS aspect-ratio property takes width divided by height.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Panorama crop — desktop view](screenshots/desktop.webp)

![Panorama crop — phone layout](screenshots/mobile.webp)

![Panorama crop — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Keep the landscape fills on the element whose aspect ratio changes.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Width units
  <input id="w" max="21" min="1" step="1" type="range" value="16"/>
 </label>
 <label>
  Height units
  <input id="h" max="12" min="1" step="1" type="range" value="9"/>
 </label>
</div>
<div id="frame">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#frame {
  width: min(100%, 18rem);
  max-width: 100%;
  background:
    linear-gradient(150deg, transparent 48%, #51786d 48% 69%, #284d49 69%),
    #e8bb8c;
}
```

### JavaScript walkthrough

The CSS aspect-ratio property takes width divided by height.

```js
const $ = id => document.getElementById(id);
// A ratio describes a shape without choosing a pixel size. The frame can shrink for a phone and still preserve the composition.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const w = $("w").value;
  const h = $("h").value;
  $("frame").style.aspectRatio = w + " / " + h;
  $("result").textContent = w + " ∶ " + h;
}

// The same calculation runs on first paint and after every edit.
$("w").addEventListener("input", update);
$("h").addEventListener("input", update);
update();

```

## Trace the result

A ratio describes a shape without choosing a pixel size. The frame can shrink for a phone and still preserve the composition.

## Check your build

Switch from 16 by 9 to 1 by 1 and look for a square landscape.

## Make it yours

Add a Square preset that sets both controls.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
