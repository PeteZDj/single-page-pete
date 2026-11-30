# Day 021 · Greeting booth

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=21) · [Open the app](https://petezdj.github.io/single-page-pete/days/021-greeting-booth/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/021-greeting-booth/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Connect a text field to a live greeting. The build is complete when you can demonstrate this check in the browser. **Type Pete and expect Hello, Pete! Clear the field to see the fallback.**

## Lesson overview

**Section 3 · Inputs and live previews.** Input events fire as you type and textContent safely displays the typed words.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Greeting booth — desktop view](screenshots/desktop.webp)

![Greeting booth — phone layout](screenshots/mobile.webp)

![Greeting booth — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Trace a single keystroke from the field through trim to the output.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Your name
  <input id="name" type="text" value=""/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Input events fire as you type and textContent safely displays the typed words.

```js
const $ = id => document.getElementById(id);
// A field containing spaces has visible width but no name after trimming. That is when the greeting chooses its fallback.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const name = $("name").value.trim() || "friend";
  $("result").textContent = "Hello, " + name + "!";
}

// The same calculation runs on first paint and after every edit.
$("name").addEventListener("input", update);
update();

```

## Trace the result

A field containing spaces has visible width but no name after trimming. That is when the greeting chooses its fallback.

## Check your build

Type Pete and expect Hello, Pete! Clear the field to see the fallback.

## Make it yours

Give an empty name a greeting of your own.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
