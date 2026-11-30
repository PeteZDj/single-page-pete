# Day 091 · Memory grid

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=91) · [Open the app](https://petezdj.github.io/single-page-pete/days/091-memory-grid/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/091-memory-grid/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a matching game with shuffled pairs and a replayable round. The build is complete when you can demonstrate this check in the browser. **Reveal a mismatch and click a third tile immediately. Only the original pair should turn back over.**

This lesson revisits Pete’s earlier *Memory Grid* prototype with a fresh implementation.

## Lesson overview

**Section 10 · Arcade and studio capstones.** Lock input during a mismatch delay so a third click cannot overwrite the pending pair.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Memory grid — desktop view](screenshots/desktop.webp)

![Memory grid — phone layout](screenshots/mobile.webp)

![Memory grid — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Deliberately click a third tile while a mismatch is visible, then restart during the delay.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="reset">
 New deal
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
#board button {
  font-size: 2rem;
}
```

### JavaScript walkthrough

Lock input during a mismatch delay so a third click cannot overwrite the pending pair.

```js
const $ = id => document.getElementById(id);
// Two open indices belong to one attempt. Keep them locked until the pair is either matched or hidden.
const faces = ["☀", "☂", "♫", "★", "☕", "♜"];
let deck, opened, matched, timeout;
// Cancel the outstanding mismatch timeout before replacing a deck. An old callback must never hide new cards.
function deal() {
  clearTimeout(timeout);
  deck = [...faces, ...faces];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  opened = [];
  matched = new Set();
  render();
}
function reveal(i) {
  if (opened.length === 2 || opened.includes(i) || matched.has(i)) return;
  opened.push(i);
  render();
  if (opened.length < 2) return;
  const [a, b] = opened;
  if (deck[a] === deck[b]) {
    matched.add(a);
    matched.add(b);
    opened = [];
    render();
  } else
    timeout = setTimeout(() => {
      opened = [];
      render();
    }, 850);
}
// Update the visible controls and readout from the current data after each change.
function render() {
  $("board").replaceChildren(
    ...deck.map((face, i) => {
      const b = document.createElement("button");
      const visible = matched.has(i) || opened.includes(i);
      b.textContent = visible ? face : "?";
      b.setAttribute(
        "aria-label",
        "Tile " + (i + 1) + " " + (visible ? face : "hidden"),
      );
      b.disabled = matched.has(i);
      b.onclick = () => reveal(i);
      return b;
    }),
  );
  $("result").textContent =
    matched.size === deck.length ? "All pairs found" : matched.size / 2 + " of 6 pairs";
}
$("reset").onclick = deal;
deal();

```

## Trace the result

Two open indices belong to one attempt. Keep them locked until the pair is either matched or hidden.

## Check your build

Reveal a mismatch and click a third tile immediately. Only the original pair should turn back over.

## Make it yours

Count attempts only after two different tiles have been opened.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
