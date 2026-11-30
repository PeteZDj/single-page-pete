# Day 025 · Reading clock

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=25) · [Open the app](https://petezdj.github.io/single-page-pete/days/025-reading-clock/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/025-reading-clock/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Estimate the time needed to read a passage. The build is complete when you can demonstrate this check in the browser. **At 200 words a minute, a ten-word sentence takes three seconds.**

## Lesson overview

**Section 3 · Inputs and live previews.** Trim first so an empty string counts as zero words when splitting on whitespace.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Reading clock — desktop view](screenshots/desktop.webp)

![Reading clock — phone layout](screenshots/mobile.webp)

![Reading clock — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Check the empty passage before counting spaces between words.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Passage
  <textarea id="entry" rows="4">A short story starts with a single line of ink.</textarea>
 </label>
 <label>
  Words per minute
  <input id="pace" max="400" min="100" step="10" type="range" value="200"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Trim first so an empty string counts as zero words when splitting on whitespace.

```js
const $ = id => document.getElementById(id);
// An empty passage must bypass splitting entirely. Otherwise an empty token could be mistaken for a word.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const passage = $("entry").value.trim();
  const words = passage ? passage.split(/\s+/).length : 0;
  const pace = Number($("pace").value);
  $("result").textContent =
    words + " words · " + Math.ceil((words * 60) / pace) + " s at " + pace + " wpm";
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
$("pace").addEventListener("input", update);
update();

```

## Trace the result

An empty passage must bypass splitting entirely. Otherwise an empty token could be mistaken for a word.

## Check your build

At 200 words a minute, a ten-word sentence takes three seconds.

## Make it yours

Add a minutes-and-seconds display for longer passages.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
