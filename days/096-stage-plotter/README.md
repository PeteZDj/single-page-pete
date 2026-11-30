# Day 096 · Stage plotter

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=96) · [Open the app](https://petezdj.github.io/single-page-pete/days/096-stage-plotter/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/096-stage-plotter/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Place labeled performers on a stage and read back the layout as text. The build is complete when you can demonstrate this check in the browser. **Place a vocalist near the center. Resize the page and compare the marker with its percentage coordinates.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Store relative coordinates so the stage plan scales to different screen widths.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Stage plotter — desktop view](screenshots/desktop.webp)

![Stage plotter — phone layout](screenshots/mobile.webp)

![Stage plotter — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Place two performers at different percentages, then narrow the stage.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Performer
 <input id="name" type="text" value="Vocal"/>
</label>
<button aria-label="Place performer on stage. Keyboard places at center." id="stage">
</button>
<button id="undo">
 Undo placement
</button>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#stage {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 2;
  background: repeating-linear-gradient(
    90deg,
    #284644 0 9.6%,
    #3c5c56 9.6% 10%
  );
  overflow: hidden;
}
#stage span {
  position: absolute;
  transform: translate(-50%, -50%);
  background: #fff0c3;
  color: #233;
  padding: 0.2rem 0.5rem;
  border-radius: 0.3rem;
}
```

### JavaScript walkthrough

Store relative coordinates so the stage plan scales to different screen widths.

```js
const $ = id => document.getElementById(id);
// Coordinates stored as percentages retain their place when the stage changes width. Pixel coordinates would drift.
const placements = [];
// Update the visible controls and readout from the current data after each change.
function render() {
  $("stage").replaceChildren();
  for (const p of placements) {
    const marker = document.createElement("span");
    marker.textContent = p.name;
    marker.style.left = p.x + "%";
    marker.style.top = p.y + "%";
    $("stage").append(marker);
  }
  $("result").textContent = placements
    .map((p) => p.name + " · " + p.x + "%, " + p.y + "%")
    .join("\n");
}
$("stage").onclick = (e) => {
  const name = $("name").value.trim();
  if (!name) return;
  const r = $("stage").getBoundingClientRect();
  const x = e.detail ? Math.round((100 * (e.clientX - r.left)) / r.width) : 50;
  const y = e.detail ? Math.round((100 * (e.clientY - r.top)) / r.height) : 50;
  placements.push({ name, x, y });
  render();
};
$("undo").onclick = () => {
  placements.pop();
  render();
};

```

## Trace the result

Coordinates stored as percentages retain their place when the stage changes width. Pixel coordinates would drift.

## Check your build

Place a vocalist near the center. Resize the page and compare the marker with its percentage coordinates.

## Make it yours

Add a copy-plan button for the coordinate list.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
