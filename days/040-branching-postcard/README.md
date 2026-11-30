# Day 040 · Branching postcard

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=40) · [Open the app](https://petezdj.github.io/single-page-pete/days/040-branching-postcard/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/040-branching-postcard/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Tell a tiny story with choices that lead to different scenes. The build is complete when you can demonstrate this check in the browser. **Follow the river and the ridge on separate trips. You should reach two different endings.**

## Lesson overview

**Section 4 · Events and state.** A scene table associates each choice label with a destination id.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Branching postcard — desktop view](screenshots/desktop.webp)

![Branching postcard — phone layout](screenshots/mobile.webp)

![Branching postcard — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Follow a destination id from the choice table to the next scene.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<h2 id="scene">
</h2>
<div class="grid" id="board">
</div>

```

### JavaScript walkthrough

A scene table associates each choice label with a destination id.

```js
const $ = id => document.getElementById(id);
// The choice label is for the reader and the destination id is for the program. Two differently worded choices could lead to the same scene.
const scenes = {
  trail: [
    "Two paths leave the station.",
    [
      ["Follow the river", "river"],
      ["Climb the ridge", "ridge"],
    ],
  ],
  river: ["A ferry waits by the reeds.", [["Start again", "trail"]]],
  ridge: ["The whole valley glows below.", [["Start again", "trail"]]],
};
function visit(id) {
  const [story, choices] = scenes[id];
  $("scene").textContent = story;
  $("board").replaceChildren();
  for (const [label, destination] of choices) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => visit(destination);
    $("board").append(button);
  }
}
visit("trail");

```

## Trace the result

The choice label is for the reader and the destination id is for the program. Two differently worded choices could lead to the same scene.

## Check your build

Follow the river and the ridge on separate trips. You should reach two different endings.

## Make it yours

Add a third route with its own ending and return trip.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
