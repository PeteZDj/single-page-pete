# Day 023 · Bill splitter

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=23) · [Open the app](https://petezdj.github.io/single-page-pete/days/023-bill-splitter/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/023-bill-splitter/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Calculate each guest’s share of a bill. The build is complete when you can demonstrate this check in the browser. **Enter 900 and 3 to get 300.00 each. Try zero guests to trigger the validation.**

## Lesson overview

**Section 3 · Inputs and live previews.** A divisor must be positive and the guest count must be a whole number.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Bill splitter — desktop view](screenshots/desktop.webp)

![Bill splitter — phone layout](screenshots/mobile.webp)

![Bill splitter — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Work the 900 divided by 3 example by hand before validating guest count.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Bill in KSh
  <input id="bill" min="0" step="any" type="number" value="900"/>
 </label>
 <label>
  Guests
  <input id="guests" min="1" step="1" type="number" value="3"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A divisor must be positive and the guest count must be a whole number.

```js
const $ = id => document.getElementById(id);
// Zero is a valid bill but an impossible divisor. Those two controls therefore need different validation rules.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const bill = $("bill").valueAsNumber;
  const guests = $("guests").valueAsNumber;
  const valid = bill >= 0 && Number.isInteger(guests) && guests > 0;
  $("result").textContent = valid
    ? "KSh " + (bill / guests).toFixed(2) + " each"
    : "Enter a bill and a positive whole guest count.";
}

// The same calculation runs on first paint and after every edit.
$("bill").addEventListener("input", update);
$("guests").addEventListener("input", update);
update();

```

## Trace the result

Zero is a valid bill but an impossible divisor. Those two controls therefore need different validation rules.

## Check your build

Enter 900 and 3 to get 300.00 each. Try zero guests to trigger the validation.

## Make it yours

Show a helpful message when a fractional guest count is supplied.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
