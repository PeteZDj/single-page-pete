# Day 038 · Undo pad

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=38) · [Open the app](https://petezdj.github.io/single-page-pete/days/038-undo-pad/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/038-undo-pad/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Give a text editor a stack of named checkpoints. The build is complete when you can demonstrate this check in the browser. **Save A, save B, type C and restore twice. Expect B then A.**

## Lesson overview

**Section 4 · Events and state.** Popping the last saved value reverses checkpoint order.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Undo pad — desktop view](screenshots/desktop.webp)

![Undo pad — phone layout](screenshots/mobile.webp)

![Undo pad — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Capture two checkpoints with different text and label the top of the stack.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Draft
 <textarea id="entry" rows="4"></textarea>
</label>
<button id="go">
 Save checkpoint
</button>
<button id="undo">
 Restore last
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Popping the last saved value reverses checkpoint order.

```js
const $ = id => document.getElementById(id);
// Two checkpoints can contain identical text. They are still separate saves because the stack tracks actions in order.
const history = [];
function status() {
  $("result").textContent = history.length + " checkpoints";
}
$("go").onclick = () => {
  history.push($("entry").value);
  status();
};
$("undo").onclick = () => {
  if (history.length) $("entry").value = history.pop();
  status();
};
status();

```

## Trace the result

Two checkpoints can contain identical text. They are still separate saves because the stack tracks actions in order.

## Check your build

Save A, save B, type C and restore twice. Expect B then A.

## Make it yours

Disable Restore last while the stack is empty.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
