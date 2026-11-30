# Day 099 · Brick rehearsal

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=99) · [Open the app](https://petezdj.github.io/single-page-pete/days/099-brick-rehearsal/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/099-brick-rehearsal/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Clear a wall of bricks using a paddle and a moving ball. The build is complete when you can demonstrate this check in the browser. **Start a round and steer with the pointer or arrow keys. Clearing a brick raises the score. Restart restores the wall.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Resolve each brick hit once, then remove that brick from later collision checks.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Brick rehearsal — desktop view](screenshots/desktop.webp)

![Brick rehearsal — phone layout](screenshots/mobile.webp)

![Brick rehearsal — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Track one ball from its velocity update through a brick hit to the score.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Start / restart
</button>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
canvas {
  touch-action: none;
}
```

### JavaScript walkthrough

Resolve each brick hit once, then remove that brick from later collision checks.

```js
const $ = id => document.getElementById(id);
// A removed brick remains absent when the next frame checks collisions. Reset builds a new wall for a new round.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
let x, y, vx, vy, paddle, bricks, frame, last, active;
const keys = new Set();
canvas.tabIndex = 0;
canvas.onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    keys.add(e.key);
  }
};
canvas.onkeyup = (e) => keys.delete(e.key);
canvas.onblur = () => keys.clear();
canvas.onpointermove = (e) => {
  const r = canvas.getBoundingClientRect();
  paddle = Math.max(45, Math.min(555, ((e.clientX - r.left) * 600) / r.width));
};
// Recreate the initial state together so restarting cannot carry stale values into the next attempt.
function reset() {
  cancelAnimationFrame(frame);
  x = 300;
  y = 220;
  vx = 145;
  vy = -190;
  paddle = 300;
  bricks = Array.from({ length: 24 }, (_, i) => ({
    x: 8 + (i % 8) * 74,
    y: 22 + Math.floor(i / 8) * 24,
    alive: true,
  }));
  paint();
}
// Paint the current model onto the canvas. Clearing or repainting the background erases the previous frame.
function paint() {
  ctx.fillStyle = "#243348";
  ctx.fillRect(0, 0, 600, 320);
  ctx.fillStyle = "#f2a579";
  bricks.filter((b) => b.alive).forEach((b) => ctx.fillRect(b.x, b.y, 68, 16));
  ctx.fillStyle = "#8addc6";
  ctx.fillRect(paddle - 45, 293, 90, 9);
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
}
// Advance from the last clock reading. Rendering may run at different intervals on different devices.
function tick(now) {
  const dt = Math.min(0.025, (now - last) / 1000);
  last = now;
  paddle = Math.min(
    555,
    Math.max(
      45,
      paddle +
        (Number(keys.has("ArrowRight")) - Number(keys.has("ArrowLeft"))) * 380 * dt,
    ),
  );
  x += vx * dt;
  y += vy * dt;
  if ((x < 6 && vx < 0) || (x > 594 && vx > 0)) vx = -vx;
  if (y < 6 && vy < 0) vy = -vy;
  if (vy > 0 && y >= 287 && y < 300 && Math.abs(x - paddle) < 48) vy = -Math.abs(vy);
  const hit = bricks.find(
    (b) => b.alive && x >= b.x - 5 && x <= b.x + 73 && y >= b.y - 5 && y <= b.y + 21,
  );
  if (hit) {
    hit.alive = false;
    vy = -vy;
  }
  const count = bricks.filter((b) => !b.alive).length;
  paint();
  if (y > 328 || count === 24) {
    $("result").textContent =
      (count === 24 ? "Wall cleared" : "Round over") + " · " + count + " bricks";
    return;
  }
  $("result").textContent = count + " bricks";
  frame = requestAnimationFrame(tick);
}
$("go").onclick = () => {
  reset();
  canvas.focus();
  last = performance.now();
  frame = requestAnimationFrame(tick);
};
reset();

```

## Trace the result

A removed brick remains absent when the next frame checks collisions. Reset builds a new wall for a new round.

## Check your build

Start a round and steer with the pointer or arrow keys. Clearing a brick raises the score. Restart restores the wall.

## Make it yours

Add three lives while preserving the remaining bricks between serves.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
