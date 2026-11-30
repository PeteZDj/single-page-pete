# Day 047 · Morse desk

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=47) · [Open the app](https://petezdj.github.io/single-page-pete/days/047-morse-desk/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/047-morse-desk/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Encode a radio message using a lookup table. The build is complete when you can demonstrate this check in the browser. **Type SOS NOW and check that SOS reads ... --- ... and a slash separates the words.**

This lesson revisits Pete’s earlier *Morse Code Learning Tool* prototype with a fresh implementation.

## Lesson overview

**Section 5 · Working with data.** A dictionary maps each letter to a symbol sequence. Word gaps need their own separator.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Morse desk — desktop view](screenshots/desktop.webp)

![Morse desk — phone layout](screenshots/mobile.webp)

![Morse desk — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Encode S and O individually before joining them into SOS.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Message (A–Z)
  <input id="message" type="text" value="SOS NOW"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A dictionary maps each letter to a symbol sequence. Word gaps need their own separator.

```js
const $ = id => document.getElementById(id);
// Joining letters and joining words happen at different levels. Keep the slash between words so the boundaries remain legible.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const codes =
    ".- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --..".split(
      " ",
    );
  const words = $("message").value.trim().toUpperCase().split(/\s+/);
  $("result").textContent = words
    .map((word) => [...word].map((c) => codes[c.charCodeAt(0) - 65] || "?").join(" "))
    .join(" / ");
}

// The same calculation runs on first paint and after every edit.
$("message").addEventListener("input", update);
update();

```

## Trace the result

Joining letters and joining words happen at different levels. Keep the slash between words so the boundaries remain legible.

## Check your build

Type SOS NOW and check that SOS reads ... --- ... and a slash separates the words.

## Make it yours

Extend the lookup table to digits and test SOS 2.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
