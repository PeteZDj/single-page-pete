# Day 061 · Graph paper

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=61) · [Open the app](https://petezdj.github.io/single-page-pete/days/061-graph-paper/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/061-graph-paper/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Draw evenly spaced grid lines on a canvas. The build is complete when you can demonstrate this check in the browser. **Double the spacing from 20 to 40 and count half as many columns.**

## Lesson overview

**Section 7 · Drawing with canvas.** A loop advances by the cell width so increasing the step makes fewer lines.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Graph paper — desktop view](screenshots/desktop.webp)

![Graph paper — phone layout](screenshots/mobile.webp)

![Graph paper — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw only vertical lines, then add the horizontal pass with the same spacing.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Grid spacing
 <input id="gap" max="80" min="10" step="5" type="range" value="20"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A loop advances by the cell width so increasing the step makes fewer lines.

```js
const $ = id => document.getElementById(id);
// Starting a fresh path keeps today's grid independent of the previous one. Clearing pixels alone does not reset the path.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const gap = Number($("gap").value);
  ctx.strokeStyle = "#81a4a4";
  ctx.beginPath();
  for (let x = 0; x <= 600; x += gap) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
  }
  for (let y = 0; y <= 320; y += gap) {
    ctx.moveTo(0, y);
    ctx.lineTo(600, y);
  }
  ctx.stroke();
  $("result").textContent = gap + " pixels per square";
}
$("gap").oninput = draw;
draw();

```

## Trace the result

Starting a fresh path keeps today's grid independent of the previous one. Clearing pixels alone does not reset the path.

## Check your build

Double the spacing from 20 to 40 and count half as many columns.

## Make it yours

Use different horizontal and vertical steps.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
