# Day 037 · Setlist queue

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=37) · [Open the app](https://petezdj.github.io/single-page-pete/days/037-setlist-queue/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/037-setlist-queue/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Move tracks through a first-in, first-out queue. The build is complete when you can demonstrate this check in the browser. **Queue two titles and play each one. They should play in insertion order.**

## Lesson overview

**Section 4 · Events and state.** push adds to the tail and shift takes the oldest entry from the head.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Setlist queue — desktop view](screenshots/desktop.webp)

![Setlist queue — phone layout](screenshots/mobile.webp)

![Setlist queue — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw the queue with its oldest song at the left edge before playing it.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Track
 <input id="track" type="text" value=""/>
</label>
<button id="go">
 Queue
</button>
<button id="play">
 Play next
</button>
<output aria-live="polite" id="result">
</output>
<ol id="line">
</ol>

```

### JavaScript walkthrough

push adds to the tail and shift takes the oldest entry from the head.

```js
const $ = id => document.getElementById(id);
// Read the queue before removing the song. The label should identify the track just taken from the front.
const queue = [];
// Update the visible controls and readout from the current data after each change.
function render() {
  $("line").replaceChildren(
    ...queue.map((title) => {
      const li = document.createElement("li");
      li.textContent = title;
      return li;
    }),
  );
}
$("go").onclick = () => {
  const title = $("track").value.trim();
  if (!title) return;
  queue.push(title);
  $("track").value = "";
  render();
};
$("play").onclick = () => {
  $("result").textContent = queue.length ? "Playing " + queue.shift() : "Queue empty";
  render();
};

```

## Trace the result

Read the queue before removing the song. The label should identify the track just taken from the front.

## Check your build

Queue two titles and play each one. They should play in insertion order.

## Make it yours

Display the current queue length alongside the playing title.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
