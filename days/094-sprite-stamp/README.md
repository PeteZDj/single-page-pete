# Day 094 · Sprite stamp

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=94) · [Open the app](https://petezdj.github.io/single-page-pete/days/094-sprite-stamp/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/094-sprite-stamp/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Paint a low-resolution sprite and download it as a PNG. The build is complete when you can demonstrate this check in the browser. **Paint two adjacent cells, erase one, then export. The downloaded image should be 16 by 16 pixels.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Snap pointer positions to logical cells and scale the preview with nearest-neighbor rendering.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Sprite stamp — desktop view](screenshots/desktop.webp)

![Sprite stamp — phone layout](screenshots/mobile.webp)

![Sprite stamp — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Compare the displayed square with the exported file’s actual pixel dimensions.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Ink
 <input id="ink" type="color" value="#22685d"/>
</label>
<label>
 <input id="erase" type="checkbox"/>
 Eraser
</label>
<button id="go">
 Download PNG
</button>
<canvas aria-label="Sprite drawing surface" height="16" id="canvas" width="16">
</canvas>

```

### Project styling

```css
canvas {
  width: min(100%, 24rem);
  image-rendering: pixelated;
  touch-action: none;
  background-color: #fff;
  background-image: conic-gradient(
    #eee 25%,
    transparent 0 50%,
    #eee 0 75%,
    transparent 0
  );
  background-size: 12.5% 12.5%;
}
```

### JavaScript walkthrough

Snap pointer positions to logical cells and scale the preview with nearest-neighbor rendering.

```js
const $ = id => document.getElementById(id);
// The saved PNG uses the canvas buffer dimensions. Its large on-screen preview adds no extra pixels to the export.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
// Paint the current model onto the canvas. Clearing or repainting the background erases the previous frame.
function paint(e) {
  const rect = canvas.getBoundingClientRect();
  const x = Math.floor((16 * (e.clientX - rect.left)) / rect.width),
    y = Math.floor((16 * (e.clientY - rect.top)) / rect.height);
  if ($("erase").checked) ctx.clearRect(x, y, 1, 1);
  else {
    ctx.fillStyle = $("ink").value;
    ctx.fillRect(x, y, 1, 1);
  }
}
canvas.onpointerdown = (e) => {
  canvas.setPointerCapture(e.pointerId);
  paint(e);
};
canvas.onpointermove = (e) => {
  if (canvas.hasPointerCapture(e.pointerId)) paint(e);
};
$("go").onclick = () => {
  const link = document.createElement("a");
  link.download = "sprite.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

```

## Trace the result

The saved PNG uses the canvas buffer dimensions. Its large on-screen preview adds no extra pixels to the export.

## Check your build

Paint two adjacent cells, erase one, then export. The downloaded image should be 16 by 16 pixels.

## Make it yours

Add a second brush size that still snaps to whole pixels.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
