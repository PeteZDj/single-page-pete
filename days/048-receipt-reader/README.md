# Day 048 · Receipt reader

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=48) · [Open the app](https://petezdj.github.io/single-page-pete/days/048-receipt-reader/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/048-receipt-reader/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Parse a two-column receipt and total its line amounts. The build is complete when you can demonstrate this check in the browser. **Enter Tea,50 and Rice,120 on separate lines. Expect KSh 170.00. Omit a price to locate the bad row.**

## Lesson overview

**Section 5 · Working with data.** Split rows before fields so a malformed row can be reported by number.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Receipt reader — desktop view](screenshots/desktop.webp)

![Receipt reader — phone layout](screenshots/mobile.webp)

![Receipt reader — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Highlight the row number when an amount is missing.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Item,amount per line
  <textarea id="entry" rows="4">Tea,50
Rice,120</textarea>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Split rows before fields so a malformed row can be reported by number.

```js
const $ = id => document.getElementById(id);
// An empty string converts to numeric zero. Check for a missing price explicitly before accepting the amount.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const lines = $("entry").value.trim().split(/\n/);
  let total = 0;
  for (const [index, line] of lines.entries()) {
    const fields = line.split(",").map((s) => s.trim());
    const amount = Number(fields[1]);
    if (
      fields.length !== 2 ||
      !fields[0] ||
      !fields[1] ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      $("result").textContent = "Check row " + (index + 1) + ". Use item,amount.";
      return;
    }
    total += amount;
  }
  $("result").textContent = "Total · KSh " + total.toFixed(2);
}

// The same calculation runs on first paint and after every edit.
$("entry").addEventListener("input", update);
update();

```

## Trace the result

An empty string converts to numeric zero. Check for a missing price explicitly before accepting the amount.

## Check your build

Enter Tea,50 and Rice,120 on separate lines. Expect KSh 170.00. Omit a price to locate the bad row.

## Make it yours

Display the number of successfully parsed lines next to the total.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
