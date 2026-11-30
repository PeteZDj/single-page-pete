# Day 070 · Ink pad

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=70) · [Open the app](https://petezdj.github.io/single-page-pete/days/070-ink-pad/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/070-ink-pad/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Draw on a canvas with a mouse, pen or touch. The build is complete when you can demonstrate this check in the browser. **Draw near each corner on a narrow screen, then clear the page.**

## Lesson overview

**Section 7 · Drawing with canvas.** Scale pointer coordinates from the displayed rectangle into the drawing buffer.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Ink pad — desktop view](screenshots/desktop.webp)

![Ink pad — phone layout](screenshots/mobile.webp)

![Ink pad — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw near the far right at two window widths to expose coordinate scaling.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Pen ink
 <input id="ink" type="color" value="#234a5c"/>
</label>
<button id="go">
 Clear ink
</button>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>

```

### Project styling

```css
canvas {
  touch-action: none;
}
```

### JavaScript walkthrough

Scale pointer coordinates from the displayed rectangle into the drawing buffer.

```js
const $ = id => document.getElementById(id);
// The browser reports viewport coordinates. Subtract the canvas position before applying its scale factor.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
// Viewport coordinates and canvas pixels can differ when the drawing is resized with CSS.
function point(event) {
  const rect = canvas.getBoundingClientRect();
  return [
    ((event.clientX - rect.left) * canvas.width) / rect.width,
    ((event.clientY - rect.top) * canvas.height) / rect.height,
  ];
}
canvas.onpointerdown = (event) => {
  canvas.setPointerCapture(event.pointerId);
  ctx.beginPath();
  ctx.moveTo(...point(event));
};
canvas.onpointermove = (event) => {
  if (!canvas.hasPointerCapture(event.pointerId)) return;
  ctx.strokeStyle = $("ink").value;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineTo(...point(event));
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(...point(event));
};
$("go").onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);

```

## Trace the result

The browser reports viewport coordinates. Subtract the canvas position before applying its scale factor.

## Check your build

Draw near each corner on a narrow screen, then clear the page.

## Make it yours

Add a width slider and keep the chosen width while drawing.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
