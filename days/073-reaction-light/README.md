# Day 073 · Reaction light

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=73) · [Open the app](https://petezdj.github.io/single-page-pete/days/073-reaction-light/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/073-reaction-light/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Measure the delay between a signal and a click. The build is complete when you can demonstrate this check in the browser. **Click twice immediately for a false start. Restart and wait for green before clicking.**

## Lesson overview

**Section 8 · Time, motion and sound.** A waiting state lets the same button distinguish a false start from a valid response.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Reaction light — desktop view](screenshots/desktop.webp)

![Reaction light — phone layout](screenshots/mobile.webp)

![Reaction light — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Force a false start and trace how its timeout gets cancelled.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Begin
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A waiting state lets the same button distinguish a false start from a valid response.

```js
const $ = id => document.getElementById(id);
// Cancelling the pending signal on a false start prevents a green light from appearing during the next attempt.
let phase = "idle";
let timer, signal;
$("go").onclick = () => {
  if (phase === "idle") {
    phase = "waiting";
    $("go").textContent = "Wait…";
    $("result").textContent = "";
    timer = setTimeout(
      () => {
        phase = "ready";
        signal = performance.now();
        $("go").textContent = "Green · tap now";
      },
      1000 + Math.random() * 2000,
    );
    return;
  }
  clearTimeout(timer);
  $("result").textContent =
    phase === "waiting"
      ? "False start"
      : Math.round(performance.now() - signal) + " ms";
  phase = "idle";
  $("go").textContent = "Try again";
};

```

## Trace the result

Cancelling the pending signal on a false start prevents a green light from appearing during the next attempt.

## Check your build

Click twice immediately for a false start. Restart and wait for green before clicking.

## Make it yours

Track the best valid result in the current session.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
