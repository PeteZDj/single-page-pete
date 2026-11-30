# Day 089 · Flood tiles

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=89) · [Open the app](https://petezdj.github.io/single-page-pete/days/089-flood-tiles/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/089-flood-tiles/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Fill a connected patch on a small mosaic. The build is complete when you can demonstrate this check in the browser. **Choose coral, click a blue patch, and verify disconnected blue regions stay blue.**

## Lesson overview

**Section 9 · Algorithms you can see.** Flood fill visits only touching tiles of the original color, keeping diagonal islands separate.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Flood tiles — desktop view](screenshots/desktop.webp)

![Flood tiles — phone layout](screenshots/mobile.webp)

![Flood tiles — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Paint the selected cell before queuing its neighbors so it cannot re-enter the queue.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Paint
 <select id="paint">
  <option value="0">
   Blue
  </option>
  <option value="1">
   Gold
  </option>
  <option value="2">
   Coral
  </option>
 </select>
</label>
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#board {
  grid-template-columns: repeat(5, 1fr);
  gap: 0.25rem;
}
#board button {
  min-height: 2.5rem;
  color: #172d38;
}
```

### JavaScript walkthrough

Flood fill visits only touching tiles of the original color, keeping diagonal islands separate.

```js
const $ = id => document.getElementById(id);
// Rows share a flat array. Check x and y bounds before flattening them or a fill can wrap across an edge.
const colors = ["#88b7cc", "#e8c262", "#e89782"];
const tiles = [
  0, 0, 1, 0, 0, 0, 1, 1, 0, 2, 1, 1, 2, 2, 2, 0, 2, 2, 0, 1, 0, 0, 1, 1, 1,
];
// Expand from the clicked tile through its connected neighbors. Recolor when queued to avoid revisiting a tile.
function fill(start, ink) {
  const original = tiles[start];
  if (original === ink) return;
  const queue = [start];
  tiles[start] = ink;
  for (let i = 0; i < queue.length; i++) {
    const pos = queue[i],
      x = pos % 5,
      y = Math.floor(pos / 5);
    for (const [nx, ny] of [
      [x - 1, y],
      [x + 1, y],
      [x, y - 1],
      [x, y + 1],
    ]) {
      const next = ny * 5 + nx;
      if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5 && tiles[next] === original) {
        tiles[next] = ink;
        queue.push(next);
      }
    }
  }
  $("result").textContent = queue.length + " tiles painted";
  draw();
}
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  $("board").replaceChildren(
    ...tiles.map((ink, i) => {
      const b = document.createElement("button");
      b.style.background = colors[ink];
      b.textContent = String(ink + 1);
      b.setAttribute(
        "aria-label",
        "Tile " + (i + 1) + ", " + ["blue", "gold", "coral"][ink],
      );
      b.onclick = () => fill(i, Number($("paint").value));
      return b;
    }),
  );
}
draw();

```

## Trace the result

Rows share a flat array. Check x and y bounds before flattening them or a fill can wrap across an edge.

## Check your build

Choose coral, click a blue patch, and verify disconnected blue regions stay blue.

## Make it yours

Add an optional diagonal-connectivity mode.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
