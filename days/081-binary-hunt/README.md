# Day 081 · Binary hunt

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=81) · [Open the app](https://petezdj.github.io/single-page-pete/days/081-binary-hunt/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/081-binary-hunt/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Trace a search through a sorted shelf. The build is complete when you can demonstrate this check in the browser. **Search for 22 and count the probes. Try 17 and read the missing result.**

## Lesson overview

**Section 9 · Algorithms you can see.** Each comparison discards the half of the interval that cannot contain the target.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Binary hunt — desktop view](screenshots/desktop.webp)

![Binary hunt — phone layout](screenshots/mobile.webp)

![Binary hunt — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Cross out the discarded half of the shelf after the first midpoint comparison.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Target
 <input id="target" min="0" step="any" type="number" value="22"/>
</label>
<button id="go">
 Trace search
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Each comparison discards the half of the interval that cannot contain the target.

```js
const $ = id => document.getElementById(id);
// The search relies on sorted input. Dropping half the shelf would be unsafe if a smaller value could hide on the right.
const shelf = [2, 4, 7, 11, 14, 19, 22, 26, 30, 34, 38, 41, 45, 51, 60];
$("go").onclick = () => {
  const target = $("target").valueAsNumber;
  let low = 0,
    high = shelf.length - 1;
  const probes = [];
  let found = false;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    probes.push(shelf[mid]);
    if (shelf[mid] === target) {
      found = true;
      break;
    }
    if (shelf[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  $("result").textContent =
    "Shelf · " +
    shelf.join(" ") +
    "\nProbes · " +
    probes.join(" → ") +
    "\n" +
    (found ? "Found" : "Missing");
};

```

## Trace the result

The search relies on sorted input. Dropping half the shelf would be unsafe if a smaller value could hide on the right.

## Check your build

Search for 22 and count the probes. Try 17 and read the missing result.

## Make it yours

Return the index of a found value alongside the probes.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
