# Day 015 · Paper peaks

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=15) · [Open the app](https://petezdj.github.io/single-page-pete/days/015-paper-peaks/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/015-paper-peaks/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Cut a mountain landscape from three colored planes. The build is complete when you can demonstrate this check in the browser. **Move the first summit from 30% to 50% and compare the ridgeline.**

## Lesson overview

**Section 2 · Drawing with CSS.** Polygon coordinates are percentages of the painted box.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Paper peaks — desktop view](screenshots/desktop.webp)

![Paper peaks — phone layout](screenshots/mobile.webp)

![Paper peaks — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Sketch the polygon vertices on paper in the same order as the CSS points.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="paper peaks" class="art paper-peaks" role="img">
</div>

```

### CSS walkthrough

Polygon coordinates are percentages of the painted box.

```css
.paper-peaks {
  position: relative;
  background: #cce5e2;
}
.paper-peaks::before,
.paper-peaks::after {
  content: "";
  position: absolute;
  inset: 0;
  background: #527a87;
  clip-path: polygon(0 90%, 30% 12%, 65% 100%, 100% 30%, 100% 100%, 0 100%);
}
.paper-peaks::after {
  background: #244d54;
  clip-path: polygon(0 100%, 65% 42%, 100% 90%, 100% 100%);
}
```

## Trace the result

The polygon joins its points in written order. One out-of-order corner can create a fold across the silhouette.

## Check your build

Move the first summit from 30% to 50% and compare the ridgeline.

## Make it yours

Add a second summit without making the polygon cross itself.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
