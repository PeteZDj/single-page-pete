# Day 092 · Lights out studio

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=92) · [Open the app](https://petezdj.github.io/single-page-pete/days/092-lights-out-studio/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/092-lights-out-studio/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Generate a solvable light-switch puzzle. The build is complete when you can demonstrate this check in the browser. **Tap the same tile twice. Its neighborhood should return to its earlier state.**

This lesson revisits Pete’s earlier *Lights Out* prototype with a fresh implementation.

## Lesson overview

**Section 10 · Arcade and studio capstones.** Scramble by applying legal moves to a solved board. Replaying the same moves reverses them.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Lights out studio — desktop view](screenshots/desktop.webp)

![Lights out studio — phone layout](screenshots/mobile.webp)

![Lights out studio — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Turn on a corner tile and count how many neighbors actually change.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 New puzzle
</button>
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#board {
  grid-template-columns: repeat(4, 1fr);
}
```

### JavaScript walkthrough

Scramble by applying legal moves to a solved board. Replaying the same moves reverses them.

```js
const $ = id => document.getElementById(id);
// Every legal switch undoes itself when pressed twice. Scrambling from all-off using legal moves guarantees a route back.
let lamps, moves;
function toggle(i) {
  const x = i % 4,
    y = Math.floor(i / 4);
  for (const [a, b] of [
    [x, y],
    [x - 1, y],
    [x + 1, y],
    [x, y - 1],
    [x, y + 1],
  ]) {
    if (a >= 0 && a < 4 && b >= 0 && b < 4) lamps[b * 4 + a] = !lamps[b * 4 + a];
  }
}
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  $("board").replaceChildren(
    ...lamps.map((on, i) => {
      const b = document.createElement("button");
      b.textContent = on ? "On" : "Off";
      b.setAttribute("aria-pressed", on);
      b.setAttribute("aria-label", "Light " + (i + 1));
      b.onclick = () => {
        toggle(i);
        moves++;
        draw();
      };
      return b;
    }),
  );
  $("result").textContent = lamps.some(Boolean)
    ? moves + " moves"
    : "All dark in " + moves + " moves";
}
function newPuzzle() {
  lamps = Array(16).fill(false);
  moves = 0;
  for (let i = 0; i < 5; i++) toggle(Math.floor(Math.random() * 16));
  if (!lamps.some(Boolean)) toggle(0);
  draw();
}
$("go").onclick = newPuzzle;
newPuzzle();

```

## Trace the result

Every legal switch undoes itself when pressed twice. Scrambling from all-off using legal moves guarantees a route back.

## Check your build

Tap the same tile twice. Its neighborhood should return to its earlier state.

## Make it yours

Add a replay button that restores the exact starting scramble.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
