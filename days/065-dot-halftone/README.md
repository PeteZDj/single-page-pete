# Day 065 · Dot halftone

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=65) · [Open the app](https://petezdj.github.io/single-page-pete/days/065-dot-halftone/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/065-dot-halftone/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Translate a brightness ramp into printed dot sizes. The build is complete when you can demonstrate this check in the browser. **Push the maximum radius down and watch the dark end of the field open up.**

## Lesson overview

**Section 7 · Drawing with canvas.** Dot area grows with the square of its radius, so use a square root for proportional coverage.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Dot halftone — desktop view](screenshots/desktop.webp)

![Dot halftone — phone layout](screenshots/mobile.webp)

![Dot halftone — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Compare dot diameters at the dark end and midpoint of the ramp.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Maximum radius
 <input id="radius" max="10" min="2" step="1" type="range" value="9"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Dot area grows with the square of its radius, so use a square root for proportional coverage.

```js
const $ = id => document.getElementById(id);
// Brightness represents covered area. Taking a square root converts an area proportion into the radius used by the canvas.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const radius = Number($("radius").value);
  ctx.fillStyle = "#263c49";
  for (let y = 10; y < 320; y += 20) {
    for (let x = 10; x < 600; x += 20) {
      ctx.beginPath();
      ctx.arc(x, y, radius * Math.sqrt(x / 600), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  $("result").textContent = "Largest radius · " + radius + " px";
}
$("radius").oninput = draw;
draw();

```

## Trace the result

Brightness represents covered area. Taking a square root converts an area proportion into the radius used by the canvas.

## Check your build

Push the maximum radius down and watch the dark end of the field open up.

## Make it yours

Reverse the brightness ramp without moving the grid.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
