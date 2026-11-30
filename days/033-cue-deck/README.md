# Day 033 · Cue deck

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=33) · [Open the app](https://petezdj.github.io/single-page-pete/days/033-cue-deck/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/033-cue-deck/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Cycle through stage directions in a fixed order. The build is complete when you can demonstrate this check in the browser. **Advance four times and compare the final cue to the first.**

## Lesson overview

**Section 4 · Events and state.** The remainder operator wraps an index back to zero after the last cue.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Cue deck — desktop view](screenshots/desktop.webp)

![Cue deck — phone layout](screenshots/mobile.webp)

![Cue deck — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Write the four indices in a circle and trace the jump from three to zero.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Next cue
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

The remainder operator wraps an index back to zero after the last cue.

```js
const $ = id => document.getElementById(id);
// After the last cue the next index equals the array length. Taking the remainder maps that position back to zero.
const cues = [
  "House lights down",
  "Open the curtain",
  "Spotlight center",
  "Bring up music",
];
let index = 0;
function show() {
  $("result").textContent = cues[index];
}
$("go").onclick = () => {
  index = (index + 1) % cues.length;
  show();
};
show();

```

## Trace the result

After the last cue the next index equals the array length. Taking the remainder maps that position back to zero.

## Check your build

Advance four times and compare the final cue to the first.

## Make it yours

Add a Previous button that wraps from zero to the last cue.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
