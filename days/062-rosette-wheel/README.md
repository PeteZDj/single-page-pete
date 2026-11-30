# Day 062 · Rosette wheel

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=62) · [Open the app](https://petezdj.github.io/single-page-pete/days/062-rosette-wheel/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/062-rosette-wheel/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a rosette by rotating an ellipse. The build is complete when you can demonstrate this check in the browser. **Select six petals and identify six equally spaced tips.**

## Lesson overview

**Section 7 · Drawing with canvas.** Dividing one full turn by the petal count gives equal angular spacing.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Rosette wheel — desktop view](screenshots/desktop.webp)

![Rosette wheel — phone layout](screenshots/mobile.webp)

![Rosette wheel — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw one ellipse before translating and rotating the next one.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Petals
 <input id="n" max="20" min="3" step="1" type="range" value="9"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Dividing one full turn by the petal count gives equal angular spacing.

```js
const $ = id => document.getElementById(id);
// Restore the drawing context after every petal. Otherwise each petal would inherit the last one’s transforms.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const n = Number($("n").value);
  ctx.strokeStyle = "#ac4e41";
  for (let i = 0; i < n; i++) {
    ctx.save();
    ctx.translate(300, 160);
    ctx.rotate((i * 2 * Math.PI) / n);
    ctx.beginPath();
    ctx.ellipse(63, 0, 70, 24, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  $("result").textContent = n + " petals";
}
$("n").oninput = draw;
draw();

```

## Trace the result

Restore the drawing context after every petal. Otherwise each petal would inherit the last one’s transforms.

## Check your build

Select six petals and identify six equally spaced tips.

## Make it yours

Change petal width while keeping each rotation angle fixed.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
