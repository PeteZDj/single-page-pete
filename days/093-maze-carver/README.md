# Day 093 · Maze carver

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=93) · [Open the app](https://petezdj.github.io/single-page-pete/days/093-maze-carver/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/093-maze-carver/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Generate a connected maze one carved passage at a time. The build is complete when you can demonstrate this check in the browser. **Finish the maze. Every room is reachable, and carving creates no loops.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Depth-first search retains a stack so a dead end can return to the last unfinished branch.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Maze carver — desktop view](screenshots/desktop.webp)

![Maze carver — phone layout](screenshots/mobile.webp)

![Maze carver — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Carve until a dead end appears, then show the stack returning to a fork.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Carve one
</button>
<button id="finish">
 Finish maze
</button>
<button id="reset">
 New maze
</button>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Depth-first search retains a stack so a dead end can return to the last unfinished branch.

```js
const $ = id => document.getElementById(id);
// A room is marked visited as soon as the passage is carved. Refusing to carve into visited rooms prevents cycles.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
const cols = 15,
  rows = 8,
  size = 40;
let cells, stack;
// Recreate the initial state together so restarting cannot carry stale values into the next attempt.
function reset() {
  cells = Array(cols * rows).fill(false);
  cells[0] = true;
  stack = [0];
  ctx.fillStyle = "#263746";
  ctx.fillRect(0, 0, 600, 320);
  carveRoom(0);
  report();
}
function carveRoom(i) {
  ctx.fillStyle = "#edcf89";
  ctx.fillRect((i % cols) * size + 5, Math.floor(i / cols) * size + 5, 30, 30);
}
// A step either discovers a new cell or backtracks from a dead end.
function step() {
  if (!stack.length) return;
  const pos = stack.at(-1),
    x = pos % cols,
    y = Math.floor(pos / cols);
  const choices = [
    [x + 1, y],
    [x - 1, y],
    [x, y + 1],
    [x, y - 1],
  ].filter(
    ([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows && !cells[b * cols + a],
  );
  if (!choices.length) {
    stack.pop();
    return;
  }
  const [a, b] = choices[Math.floor(Math.random() * choices.length)],
    next = b * cols + a;
  ctx.fillStyle = "#edcf89";
  ctx.fillRect(((x + a) * size) / 2 + 5, ((y + b) * size) / 2 + 5, 30, 30);
  carveRoom(next);
  cells[next] = true;
  stack.push(next);
}
// Derive the readout from the current state. Call this after any action that changes the values it describes.
function report() {
  $("result").textContent =
    cells.filter(Boolean).length + " / " + cells.length + " rooms carved";
}
$("go").onclick = () => {
  step();
  report();
};
$("finish").onclick = () => {
  while (stack.length) step();
  report();
};
$("reset").onclick = reset;
reset();

```

## Trace the result

A room is marked visited as soon as the passage is carved. Refusing to carve into visited rooms prevents cycles.

## Check your build

Finish the maze. Every room is reachable, and carving creates no loops.

## Make it yours

Use a seed so two learners can generate the same maze.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
