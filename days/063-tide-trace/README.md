# Day 063 · Tide trace

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=63) · [Open the app](https://petezdj.github.io/single-page-pete/days/063-tide-trace/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/063-tide-trace/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Plot a sine wave from sampled points. The build is complete when you can demonstrate this check in the browser. **Set amplitude to zero and the curve becomes a horizontal line.**

## Lesson overview

**Section 7 · Drawing with canvas.** The angle grows with x while amplitude controls the vertical excursion.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Tide trace — desktop view](screenshots/desktop.webp)

![Tide trace — phone layout](screenshots/mobile.webp)

![Tide trace — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Find three points where the sine crosses the center line.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Amplitude
 <input id="amp" max="125" min="0" step="1" type="range" value="65"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

The angle grows with x while amplitude controls the vertical excursion.

```js
const $ = id => document.getElementById(id);
// The midpoint stays at 160 pixels for every x. Amplitude changes the distance from that center.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const amp = Number($("amp").value);
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#277e85";
  ctx.beginPath();
  for (let x = 0; x <= 600; x++) {
    const y = 160 + amp * Math.sin(x / 40);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  $("result").textContent = "Peak to trough · " + 2 * amp + " px";
}
$("amp").oninput = draw;
draw();

```

## Trace the result

The midpoint stays at 160 pixels for every x. Amplitude changes the distance from that center.

## Check your build

Set amplitude to zero and the curve becomes a horizontal line.

## Make it yours

Add a frequency slider that fits more cycles into the same width.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
