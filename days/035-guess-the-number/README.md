# Day 035 · Guess the number

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=35) · [Open the app](https://petezdj.github.io/single-page-pete/days/035-guess-the-number/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/035-guess-the-number/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Give high or low feedback until the player finds a hidden integer. The build is complete when you can demonstrate this check in the browser. **Try 1 and 20. Use the hints until you find the secret, then start another round.**

This lesson revisits Pete’s earlier *Guess the Number* prototype with a fresh implementation.

## Lesson overview

**Section 4 · Events and state.** Each valid guess narrows a search interval while the secret stays fixed.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Guess the number — desktop view](screenshots/desktop.webp)

![Guess the number — phone layout](screenshots/mobile.webp)

![Guess the number — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Play a round by always choosing the middle of the remaining interval.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<form id="game">
 <label>
  Guess from 1 to 20
  <input id="guess" min="1" step="1" type="number" value="10"/>
 </label>
 <button>
  Check guess
 </button>
</form>
<button id="reset">
 New round
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Each valid guess narrows a search interval while the secret stays fixed.

```js
const $ = id => document.getElementById(id);
// Generating the secret on every guess would invalidate the clues. Only a new round should choose a new number.
let secret;
let solved;
function start() {
  secret = 1 + Math.floor(Math.random() * 20);
  solved = false;
  $("result").textContent = "Pick a number from 1 to 20.";
}
$("game").onsubmit = (event) => {
  event.preventDefault();
  if (solved) return;
  const n = $("guess").valueAsNumber;
  if (!Number.isInteger(n) || n < 1 || n > 20) return;
  solved = n === secret;
  $("result").textContent = solved
    ? "Found it!"
    : n < secret
      ? "Go higher."
      : "Go lower.";
};
$("reset").onclick = start;
start();

```

## Trace the result

Generating the secret on every guess would invalidate the clues. Only a new round should choose a new number.

## Check your build

Try 1 and 20. Use the hints until you find the secret, then start another round.

## Make it yours

Count valid guesses and clear the count on New round.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
