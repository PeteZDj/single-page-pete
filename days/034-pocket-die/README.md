# Day 034 · Pocket die

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=34) · [Open the app](https://petezdj.github.io/single-page-pete/days/034-pocket-die/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/034-pocket-die/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Roll a six-sided die and keep its last five results. The build is complete when you can demonstrate this check in the browser. **Roll six times. Only five values remain, each between one and six.**

## Lesson overview

**Section 4 · Events and state.** Math.random gives a fraction below one. Scaling and flooring produce six equally sized intervals.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Pocket die — desktop view](screenshots/desktop.webp)

![Pocket die — phone layout](screenshots/mobile.webp)

![Pocket die — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. List the six intervals between zero and one before converting the fraction to a face.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Roll die
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Math.random gives a fraction below one. Scaling and flooring produce six equally sized intervals.

```js
const $ = id => document.getElementById(id);
// Putting the new roll at the front lets the length limit discard the oldest value at the end.
const rolls = [];
$("go").onclick = () => {
  const face = 1 + Math.floor(Math.random() * 6);
  rolls.unshift(face);
  rolls.length = Math.min(rolls.length, 5);
  $("result").textContent = rolls.join(" · ");
};

```

## Trace the result

Putting the new roll at the front lets the length limit discard the oldest value at the end.

## Check your build

Roll six times. Only five values remain, each between one and six.

## Make it yours

Add a second die and show the total of each roll.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
