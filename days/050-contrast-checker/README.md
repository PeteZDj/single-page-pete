# Day 050 · Contrast checker

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=50) · [Open the app](https://petezdj.github.io/single-page-pete/days/050-contrast-checker/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/050-contrast-checker/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Measure the contrast ratio between two inks. The build is complete when you can demonstrate this check in the browser. **Select black and white. Expect 21.00 to 1. Identical colors should give 1.00.**

## Lesson overview

**Section 5 · Working with data.** Linearizing sRGB channels before weighting them gives relative luminance.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Contrast checker — desktop view](screenshots/desktop.webp)

![Contrast checker — phone layout](screenshots/mobile.webp)

![Contrast checker — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace one channel of mid-gray through the nonlinear branch of the formula.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Text
  <input id="front" type="color" value="#151f2a"/>
 </label>
 <label>
  Paper
  <input id="back" type="color" value="#fff6de"/>
 </label>
</div>
<p class="sample" id="sample">
 Can you read this line?
</p>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Linearizing sRGB channels before weighting them gives relative luminance.

```js
const $ = id => document.getElementById(id);
// The lightest luminance belongs in the numerator. Adding the small offset keeps the dark extreme finite.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  function luminance(hex) {
    const linear = hex
      .slice(1)
      .match(/../g)
      .map((pair) => {
        const v = parseInt(pair, 16) / 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }
  const front = $("front").value;
  const back = $("back").value;
  const levels = [luminance(front), luminance(back)].sort((a, b) => b - a);
  $("sample").style.color = front;
  $("sample").style.background = back;
  $("result").textContent =
    ((levels[0] + 0.05) / (levels[1] + 0.05)).toFixed(2) + " to 1";
}

// The same calculation runs on first paint and after every edit.
$("front").addEventListener("input", update);
$("back").addEventListener("input", update);
update();

```

## Trace the result

The lightest luminance belongs in the numerator. Adding the small offset keeps the dark extreme finite.

## Check your build

Select black and white. Expect 21.00 to 1. Identical colors should give 1.00.

## Make it yours

Show whether the result meets a chosen 4.5 to 1 target.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
