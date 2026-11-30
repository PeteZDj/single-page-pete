# Day 036 · Flashcard pocket

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=36) · [Open the app](https://petezdj.github.io/single-page-pete/days/036-flashcard-pocket/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/036-flashcard-pocket/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Reveal and advance through HTML vocabulary cards. The build is complete when you can demonstrate this check in the browser. **Reveal the answer and advance. The next card should show its question.**

## Lesson overview

**Section 4 · Events and state.** A card index and a separate revealed flag describe two different kinds of state.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Flashcard pocket — desktop view](screenshots/desktop.webp)

![Flashcard pocket — phone layout](screenshots/mobile.webp)

![Flashcard pocket — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Flip the first card, then advance while it is showing its answer.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Flip
</button>
<button id="next">
 Next
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A card index and a separate revealed flag describe two different kinds of state.

```js
const $ = id => document.getElementById(id);
// The next card always starts on its question. Resetting the revealed flag avoids leaking the previous side into the new card.
const cards = [
  ["What wraps a paragraph?", "<p>"],
  ["What labels a table?", "<caption>"],
  ["What links two pages?", "<a>"],
];
let index = 0;
let revealed = false;
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  $("result").textContent = cards[index][Number(revealed)];
}
$("go").onclick = () => {
  revealed = !revealed;
  draw();
};
$("next").onclick = () => {
  index = (index + 1) % cards.length;
  revealed = false;
  draw();
};
draw();

```

## Trace the result

The next card always starts on its question. Resetting the revealed flag avoids leaking the previous side into the new card.

## Check your build

Reveal the answer and advance. The next card should show its question.

## Make it yours

Add a third side with an example and cycle through all three.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
