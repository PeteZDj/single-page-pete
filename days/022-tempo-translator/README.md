# Day 022 · Tempo translator

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=22) · [Open the app](https://petezdj.github.io/single-page-pete/days/022-tempo-translator/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/022-tempo-translator/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Convert beats per minute into milliseconds per beat. The build is complete when you can demonstrate this check in the browser. **Set 120 BPM and read 500 ms per beat.**

## Lesson overview

**Section 3 · Inputs and live previews.** One minute contains 60,000 milliseconds, so division converts tempo into the time between beats.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Tempo translator — desktop view](screenshots/desktop.webp)

![Tempo translator — phone layout](screenshots/mobile.webp)

![Tempo translator — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Write 60,000 on screen and divide it by the BPM before moving the slider.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Tempo
  <input id="tempo" max="220" min="40" step="1" type="range" value="100"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

One minute contains 60,000 milliseconds, so division converts tempo into the time between beats.

```js
const $ = id => document.getElementById(id);
// At sixty beats per minute there is exactly one second between beats. Doubling the tempo must halve that interval.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const bpm = Number($("tempo").value);
  $("result").textContent = bpm + " BPM · " + Math.round(60000 / bpm) + " ms per beat";
}

// The same calculation runs on first paint and after every edit.
$("tempo").addEventListener("input", update);
update();

```

## Trace the result

At sixty beats per minute there is exactly one second between beats. Doubling the tempo must halve that interval.

## Check your build

Set 120 BPM and read 500 ms per beat.

## Make it yours

Display the duration of a four-beat bar as well.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
