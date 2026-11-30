# Day 072 · Pocket Pomodoro

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=72) · [Open the app](https://petezdj.github.io/single-page-pete/days/072-pocket-pomodoro/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/072-pocket-pomodoro/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Run a focus interval that can pause and resume. The build is complete when you can demonstrate this check in the browser. **Start a one-minute session, pause it, wait, then resume. The paused seconds should remain.**

This lesson revisits Pete’s earlier *Mini Pomodoro* prototype with a fresh implementation.

## Lesson overview

**Section 8 · Time, motion and sound.** Store the deadline when running and the remaining duration when paused.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Pocket Pomodoro — desktop view](screenshots/desktop.webp)

![Pocket Pomodoro — phone layout](screenshots/mobile.webp)

![Pocket Pomodoro — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Pause midway through a minute and explain which variable freezes.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Session minutes
 <input id="minutes" max="25" min="1" step="1" type="range" value="1"/>
</label>
<button id="go">
 Start / pause
</button>
<button id="reset">
 Reset
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Store the deadline when running and the remaining duration when paused.

```js
const $ = id => document.getElementById(id);
// The interval asks for a repaint. The deadline supplies the time, so one late callback does not add time to the session.
let deadline = null;
let remaining = 60000;
// Advance from the last clock reading. Rendering may run at different intervals on different devices.
function tick() {
  if (deadline !== null) remaining = Math.max(0, deadline - Date.now());
  if (!remaining) deadline = null;
  const s = Math.ceil(remaining / 1000);
  $("result").textContent = s
    ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0")
    : "Session complete";
}
// Recreate the initial state together so restarting cannot carry stale values into the next attempt.
function reset() {
  deadline = null;
  remaining = Number($("minutes").value) * 60000;
  tick();
}
$("minutes").oninput = reset;
$("reset").onclick = reset;
$("go").onclick = () => {
  if (deadline !== null) {
    tick();
    deadline = null;
  } else {
    if (!remaining) reset();
    deadline = Date.now() + remaining;
  }
  tick();
};
setInterval(tick, 200);
tick();

```

## Trace the result

The interval asks for a repaint. The deadline supplies the time, so one late callback does not add time to the session.

## Check your build

Start a one-minute session, pause it, wait, then resume. The paused seconds should remain.

## Make it yours

Add a five-minute break preset using the same reset path.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
