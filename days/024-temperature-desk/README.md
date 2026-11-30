# Day 024 · Temperature desk

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=24) · [Open the app](https://petezdj.github.io/single-page-pete/days/024-temperature-desk/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/024-temperature-desk/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Show the Fahrenheit equivalent of a Celsius reading. The build is complete when you can demonstrate this check in the browser. **Compare 0°C and 100°C. Expect 32°F and 212°F.**

## Lesson overview

**Section 3 · Inputs and live previews.** Multiplication and an offset place a Celsius reading on the Fahrenheit scale.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Temperature desk — desktop view](screenshots/desktop.webp)

![Temperature desk — phone layout](screenshots/mobile.webp)

![Temperature desk — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Use freezing water as the first reference point and boiling water as the second.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Degrees Celsius
  <input id="c" min="-273.15" step="any" type="number" value="20"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Multiplication and an offset place a Celsius reading on the Fahrenheit scale.

```js
const $ = id => document.getElementById(id);
// The offset explains why multiplying alone fails. Zero Celsius still sits thirty-two degrees above zero Fahrenheit.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const c = $("c").valueAsNumber;
  $("result").textContent = Number.isFinite(c)
    ? ((c * 9) / 5 + 32).toFixed(1) + " °F"
    : "Enter a temperature.";
}

// The same calculation runs on first paint and after every edit.
$("c").addEventListener("input", update);
update();

```

## Trace the result

The offset explains why multiplying alone fails. Zero Celsius still sits thirty-two degrees above zero Fahrenheit.

## Check your build

Compare 0°C and 100°C. Expect 32°F and 212°F.

## Make it yours

Add a Kelvin readout alongside Fahrenheit.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
