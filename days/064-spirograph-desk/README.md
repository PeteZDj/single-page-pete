# Day 064 · Spirograph desk

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=64) · [Open the app](https://petezdj.github.io/single-page-pete/days/064-spirograph-desk/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/064-spirograph-desk/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Trace a closed looping curve with two coupled angles. The build is complete when you can demonstrate this check in the browser. **Set the inner frequency to 4 and compare it with 7.**

## Lesson overview

**Section 7 · Drawing with canvas.** Adding two rotating vectors creates the small loops inside the larger orbit.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Spirograph desk — desktop view](screenshots/desktop.webp)

![Spirograph desk — phone layout](screenshots/mobile.webp)

![Spirograph desk — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace the large circular motion first, then add the small rotating vector.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Inner frequency
 <input id="freq" max="10" min="2" step="1" type="range" value="4"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Adding two rotating vectors creates the small loops inside the larger orbit.

```js
const $ = id => document.getElementById(id);
// Use the same parameter for both rotating vectors. Their frequency relationship determines how many small loops fit in one cycle.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const k = Number($("freq").value);
  ctx.strokeStyle = "#754f91";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 1200; i++) {
    const t = (i * 2 * Math.PI) / 1200;
    const x = 300 + 96 * Math.cos(t) + 46 * Math.cos(k * t);
    const y = 160 + 96 * Math.sin(t) - 46 * Math.sin(k * t);
    if (!i) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  $("result").textContent = k + " inner turns per outer turn";
}
$("freq").oninput = draw;
draw();

```

## Trace the result

Use the same parameter for both rotating vectors. Their frequency relationship determines how many small loops fit in one cycle.

## Check your build

Set the inner frequency to 4 and compare it with 7.

## Make it yours

Vary the inner radius independently of frequency.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
