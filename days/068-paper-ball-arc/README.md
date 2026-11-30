# Day 068 · Paper ball arc

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=68) · [Open the app](https://petezdj.github.io/single-page-pete/days/068-paper-ball-arc/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/068-paper-ball-arc/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Plot a ball’s flight at several launch angles in a simplified sport simulation. The build is complete when you can demonstrate this check in the browser. **Compare 30 and 60 degrees. The landing distance should be almost identical.**

This lesson revisits Pete’s earlier *Projectile Motion Simulator* prototype with a fresh implementation.

## Lesson overview

**Section 7 · Drawing with canvas.** Separate horizontal velocity from vertical acceleration and stop drawing at the floor.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Paper ball arc — desktop view](screenshots/desktop.webp)

![Paper ball arc — phone layout](screenshots/mobile.webp)

![Paper ball arc — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Freeze the angle at 45 degrees and mark the apex and landing position.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Throw angle
 <input id="angle" max="75" min="15" step="1" type="range" value="45"/>
</label>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Separate horizontal velocity from vertical acceleration and stop drawing at the floor.

```js
const $ = id => document.getElementById(id);
// Screen y grows downward. Subtracting the height above the floor makes the ball rise on screen.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  // Clear the previous picture before drawing the next parameter value.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const angle = (Number($("angle").value) * Math.PI) / 180;
  const speed = 70;
  const gravity = 9.81;
  ctx.fillStyle = "#cb6354";
  const flight = (2 * speed * Math.sin(angle)) / gravity;
  for (let t = 0; t <= flight; t += 0.18) {
    const x = 24 + speed * Math.cos(angle) * t;
    const y = 299 - (speed * Math.sin(angle) * t - (gravity * t * t) / 2);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  $("result").textContent =
    "Range · " + (speed * Math.cos(angle) * flight).toFixed(1) + " units";
}
$("angle").oninput = draw;
draw();

```

## Trace the result

Screen y grows downward. Subtracting the height above the floor makes the ball rise on screen.

## Check your build

Compare 30 and 60 degrees. The landing distance should be almost identical.

## Make it yours

Draw a floor line where the landing height is zero.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
