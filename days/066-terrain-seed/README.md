# Day 066 · Terrain seed

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=66) · [Open the app](https://petezdj.github.io/single-page-pete/days/066-terrain-seed/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/066-terrain-seed/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Generate a repeatable landscape from a seed. The build is complete when you can demonstrate this check in the browser. **Move from seed 17 to 18, then back to 17. The first ridge returns.**

## Lesson overview

**Section 7 · Drawing with canvas.** A deterministic number generator yields the same ridge for the same starting state.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Terrain seed — desktop view](screenshots/desktop.webp)

![Terrain seed — phone layout](screenshots/mobile.webp)

![Terrain seed — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace the first random value from a fixed seed on two redraws.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Seed
 <input id="seed" max="100" min="1" step="1" type="range" value="17"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A deterministic number generator yields the same ridge for the same starting state.

```js
const $ = id => document.getElementById(id);
// Reset the generator from the slider on every redraw. Keeping it between redraws would make the same seed produce different pictures.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let seed = Number($("seed").value);
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (const [base, color] of [
    [135, "#799c99"],
    [210, "#456b68"],
    [290, "#264954"],
  ]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 320);
    for (let x = 0; x <= 600; x += 20) ctx.lineTo(x, base - random() * 65);
    ctx.lineTo(600, 320);
    ctx.fill();
  }
  $("result").textContent = "Landscape " + $("seed").value;
}
$("seed").oninput = draw;
draw();

```

## Trace the result

Reset the generator from the slider on every redraw. Keeping it between redraws would make the same seed produce different pictures.

## Check your build

Move from seed 17 to 18, then back to 17. The first ridge returns.

## Make it yours

Add a fourth ridge that remains repeatable.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
