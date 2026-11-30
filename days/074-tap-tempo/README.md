# Day 074 · Tap tempo

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=74) · [Open the app](https://petezdj.github.io/single-page-pete/days/074-tap-tempo/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/074-tap-tempo/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Estimate tempo from a short sequence of taps. The build is complete when you can demonstrate this check in the browser. **Tap four times about one second apart. Expect roughly 60 BPM.**

## Lesson overview

**Section 8 · Time, motion and sound.** N taps contain N minus one intervals, so divide the span by the interval count.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Tap tempo — desktop view](screenshots/desktop.webp)

![Tap tempo — phone layout](screenshots/mobile.webp)

![Tap tempo — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Tap four times slowly and draw the three intervals between them.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Tap beat
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

N taps contain N minus one intervals, so divide the span by the interval count.

```js
const $ = id => document.getElementById(id);
// The first tap marks an origin. A tempo estimate becomes possible only after a second tap supplies an interval.
let taps = [];
$("go").onclick = () => {
  const now = performance.now();
  if (taps.length && now - taps.at(-1) > 3000) taps = [];
  taps.push(now);
  taps = taps.slice(-8);
  if (taps.length < 2) {
    $("result").textContent = "Tap again";
    return;
  }
  const interval = (now - taps[0]) / (taps.length - 1);
  $("result").textContent = Math.round(60000 / interval) + " BPM";
};

```

## Trace the result

The first tap marks an origin. A tempo estimate becomes possible only after a second tap supplies an interval.

## Check your build

Tap four times about one second apart. Expect roughly 60 BPM.

## Make it yours

Display how many intervals contribute to the estimate.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
