# Day 045 · Score bench

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=45) · [Open the app](https://petezdj.github.io/single-page-pete/days/045-score-bench/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/045-score-bench/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Summarize a series with its mean and range. The build is complete when you can demonstrate this check in the browser. **Enter 2,4,6 and expect a mean of 4 and a range of 4. Try a letter.**

## Lesson overview

**Section 5 · Working with data.** Validate every token before calculating aggregate statistics.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Score bench — desktop view](screenshots/desktop.webp)

![Score bench — phone layout](screenshots/mobile.webp)

![Score bench — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Compute the sum by hand, then point out why division happens after reduce.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Comma-separated scores
  <textarea id="entry" rows="4">2,4,6</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Validate every token before calculating aggregate statistics.

```js
const $ = id => document.getElementById(id);
// One invalid token can contaminate every statistic. Validate the whole list before reducing or taking its extrema.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const tokens = $("entry")
    .value.split(",")
    .map((s) => s.trim());
  const scores = tokens.map(Number);
  if (tokens.includes("") || !scores.every(Number.isFinite)) {
    $("result").textContent = "Enter a number in every position.";
    return;
  }
  const mean = scores.reduce((sum, n) => sum + n, 0) / scores.length;
  $("result").textContent =
    "Mean " +
    mean.toFixed(2) +
    " · Range " +
    (Math.max(...scores) - Math.min(...scores));
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
update();

```

## Trace the result

One invalid token can contaminate every statistic. Validate the whole list before reducing or taking its extrema.

## Check your build

Enter 2,4,6 and expect a mean of 4 and a range of 4. Try a letter.

## Make it yours

Display the minimum and maximum next to the range.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
