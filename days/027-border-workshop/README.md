# Day 027 · Border workshop

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=27) · [Open the app](https://petezdj.github.io/single-page-pete/days/027-border-workshop/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/027-border-workshop/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Sculpt an asymmetric tile with paired corner radii. The build is complete when you can demonstrate this check in the browser. **Set the first pair to 50 and the second to zero. Two opposite corners round off.**

## Lesson overview

**Section 3 · Inputs and live previews.** Four border-radius values start at top left and proceed clockwise.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Border workshop — desktop view](screenshots/desktop.webp)

![Border workshop — phone layout](screenshots/mobile.webp)

![Border workshop — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Read the corner sequence clockwise while outlining the tile with the cursor.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  First pair
  <input id="a" max="50" min="0" step="1" type="range" value="40"/>
 </label>
 <label>
  Second pair
  <input id="b" max="50" min="0" step="1" type="range" value="8"/>
 </label>
</div>
<div class="art" id="tile">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#tile {
  width: min(15rem, 95%);
  aspect-ratio: 1;
  background: #f29771;
}
```

### JavaScript walkthrough

Four border-radius values start at top left and proceed clockwise.

```js
const $ = id => document.getElementById(id);
// Opposite corners share a slider because the same value appears twice in the four-part radius.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const a = $("a").value + "%";
  const b = $("b").value + "%";
  const radius = [a, b, a, b].join(" ");
  $("tile").style.borderRadius = radius;
  $("result").textContent = "border-radius: " + radius;
}

// The same calculation runs on first paint and after every edit.
$("a").addEventListener("input", update);
$("b").addEventListener("input", update);
update();

```

## Trace the result

Opposite corners share a slider because the same value appears twice in the four-part radius.

## Check your build

Set the first pair to 50 and the second to zero. Two opposite corners round off.

## Make it yours

Make all four corners independently adjustable.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
