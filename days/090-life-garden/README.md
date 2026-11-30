# Day 090 · Life garden

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=90) · [Open the app](https://petezdj.github.io/single-page-pete/days/090-life-garden/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/090-life-garden/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Step through generations of Conway’s cellular automaton. The build is complete when you can demonstrate this check in the browser. **Step the starting blinker twice. It should return to its original orientation.**

This lesson revisits Pete’s earlier *Conway’s Game of Life* prototype with a fresh implementation.

## Lesson overview

**Section 9 · Algorithms you can see.** Read from the old grid for an entire generation before replacing it with the new one.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Life garden — desktop view](screenshots/desktop.webp)

![Life garden — phone layout](screenshots/mobile.webp)

![Life garden — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Pause on the vertical blinker before committing the next generation.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Next generation
</button>
<button id="reset">
 Seed blinker
</button>
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#board {
  grid-template-columns: repeat(9, 1fr);
  gap: 2px;
  max-width: 28rem;
}
#board button {
  min-height: 0;
  aspect-ratio: 1;
  padding: 0;
}
```

### JavaScript walkthrough

Read from the old grid for an entire generation before replacing it with the new one.

```js
const $ = id => document.getElementById(id);
// Updating cells in place lets later cells see the future. Building a whole new generation keeps their neighbor counts simultaneous.
let cells, generation;
// Recreate the initial state together so restarting cannot carry stale values into the next attempt.
function reset() {
  cells = Array(81).fill(false);
  [39, 40, 41].forEach((i) => (cells[i] = true));
  generation = 0;
  render();
}
// Update the visible controls and readout from the current data after each change.
function render() {
  $("board").replaceChildren(
    ...cells.map((alive, i) => {
      const b = document.createElement("button");
      b.setAttribute("aria-label", "Cell " + (i + 1));
      b.setAttribute("aria-pressed", alive);
      b.onclick = () => {
        cells[i] = !cells[i];
        render();
      };
      return b;
    }),
  );
  $("result").textContent =
    "Generation " + generation + " · " + cells.filter(Boolean).length + " living";
}
$("go").onclick = () => {
  cells = cells.map((alive, i) => {
    let count = 0;
    const x = i % 9,
      y = Math.floor(i / 9);
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx,
          ny = y + dy;
        if ((dx || dy) && nx >= 0 && nx < 9 && ny >= 0 && ny < 9 && cells[ny * 9 + nx])
          count++;
      }
    return count === 3 || (alive && count === 2);
  });
  generation++;
  render();
};
$("reset").onclick = reset;
reset();

```

## Trace the result

Updating cells in place lets later cells see the future. Building a whole new generation keeps their neighbor counts simultaneous.

## Check your build

Step the starting blinker twice. It should return to its original orientation.

## Make it yours

Seed a two-by-two block and explain why it stays still.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
