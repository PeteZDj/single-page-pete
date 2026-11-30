# Day 028 · Frame counter

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=28) · [Open the app](https://petezdj.github.io/single-page-pete/days/028-frame-counter/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/028-frame-counter/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Convert a shot length into a frame count. The build is complete when you can demonstrate this check in the browser. **Try 2.5 seconds at 24 fps and expect 60 frames.**

## Lesson overview

**Section 3 · Inputs and live previews.** A frame rate is a multiplier measured in frames per second.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Frame counter — desktop view](screenshots/desktop.webp)

![Frame counter — phone layout](screenshots/mobile.webp)

![Frame counter — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw a two-second timeline and split each second into 24 frames.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Shot length in seconds
  <input id="seconds" min="0" step="any" type="number" value="2.5"/>
 </label>
 <label>
  Frames per second
  <input id="fps" min="1" step="1" type="number" value="24"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A frame rate is a multiplier measured in frames per second.

```js
const $ = id => document.getElementById(id);
// A fractional shot length can still yield a whole frame count. Rounding happens after multiplication to keep that precision.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const seconds = $("seconds").valueAsNumber;
  const fps = $("fps").valueAsNumber;
  $("result").textContent =
    seconds >= 0 && fps > 0
      ? Math.round(seconds * fps) + " frames"
      : "Enter a duration and a positive rate.";
}

// The same calculation runs on first paint and after every edit.
$("seconds").addEventListener("input", update);
$("fps").addEventListener("input", update);
update();

```

## Trace the result

A fractional shot length can still yield a whole frame count. Rounding happens after multiplication to keep that precision.

## Check your build

Try 2.5 seconds at 24 fps and expect 60 frames.

## Make it yours

Add a 30 fps preset and predict its effect on the same shot.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
