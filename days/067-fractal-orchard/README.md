# Day 067 · Fractal orchard

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=67) · [Open the app](https://petezdj.github.io/single-page-pete/days/067-fractal-orchard/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/067-fractal-orchard/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Draw a tree by recursively splitting branches. The build is complete when you can demonstrate this check in the browser. **Compare depth 1 with depth 3. Count one segment versus seven.**

This lesson revisits Pete’s earlier *Growing Tree* prototype with a fresh implementation.

## Lesson overview

**Section 7 · Drawing with canvas.** Each recursive call shortens the branch and reduces the remaining depth until it reaches zero.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Fractal orchard — desktop view](screenshots/desktop.webp)

![Fractal orchard — phone layout](screenshots/mobile.webp)

![Fractal orchard — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw depth one before expanding to two children per branch.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Depth
 <input id="depth" max="9" min="1" step="1" type="range" value="6"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Each recursive call shortens the branch and reduces the remaining depth until it reaches zero.

```js
const $ = id => document.getElementById(id);
// The depth check must happen before growing either child. Every extra level can roughly double the amount of work.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // The stopping depth limits the number of branches and bounds the recursion.
  function branch(x, y, length, angle, depth) {
    if (depth === 0) return;
    const endX = x + length * Math.cos(angle);
    const endY = y + length * Math.sin(angle);
    ctx.lineWidth = depth;
    ctx.strokeStyle = depth > 2 ? "#654d39" : "#418253";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(endX, endY);
    ctx.stroke();
    branch(endX, endY, length * 0.71, angle - 0.47, depth - 1);
    branch(endX, endY, length * 0.71, angle + 0.47, depth - 1);
  }
  const depth = Number($("depth").value);
  branch(300, 310, 87, -Math.PI / 2, depth);
  $("result").textContent = 2 ** depth - 1 + " segments";
}
$("depth").oninput = draw;
draw();

```

## Trace the result

The depth check must happen before growing either child. Every extra level can roughly double the amount of work.

## Check your build

Compare depth 1 with depth 3. Count one segment versus seven.

## Make it yours

Make the left and right branch angles different.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
