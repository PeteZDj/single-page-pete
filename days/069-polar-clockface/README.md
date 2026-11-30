# Day 069 · Polar clockface

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=69) · [Open the app](https://petezdj.github.io/single-page-pete/days/069-polar-clockface/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/069-polar-clockface/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Place labels and ticks around a dial. The build is complete when you can demonstrate this check in the browser. **Set six divisions. The third numbered mark should sit opposite the last one.**

## Lesson overview

**Section 7 · Drawing with canvas.** Subtract a quarter-turn so angular zero points to twelve o’clock.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Polar clockface — desktop view](screenshots/desktop.webp)

![Polar clockface — phone layout](screenshots/mobile.webp)

![Polar clockface — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Place the twelve-o’clock label first and show the quarter-turn offset.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Divisions
 <input id="ticks" max="24" min="4" step="1" type="range" value="12"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Subtract a quarter-turn so angular zero points to twelve o’clock.

```js
const $ = id => document.getElementById(id);
// Sine and cosine place points on a unit circle. Multiplying them by different radii gives a tick an inner and an outer endpoint.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const ticks = Number($("ticks").value);
  ctx.font = "18px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 1; i <= ticks; i++) {
    const angle = (i / ticks) * 2 * Math.PI - Math.PI / 2;
    const dx = Math.cos(angle),
      dy = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(300 + dx * 120, 160 + dy * 120);
    ctx.lineTo(300 + dx * 138, 160 + dy * 138);
    ctx.stroke();
    ctx.fillText(String(i), 300 + dx * 98, 160 + dy * 98);
  }
  $("result").textContent = (360 / ticks).toFixed(1) + " degrees between ticks";
}
$("ticks").oninput = draw;
draw();

```

## Trace the result

Sine and cosine place points on a unit circle. Multiplying them by different radii gives a tick an inner and an outer endpoint.

## Check your build

Set six divisions. The third numbered mark should sit opposite the last one.

## Make it yours

Give each third tick a different color.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
