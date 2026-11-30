# Day 012 · Vinyl sleeve

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=12) · [Open the app](https://petezdj.github.io/single-page-pete/days/012-vinyl-sleeve/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/012-vinyl-sleeve/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Illustrate a record using repeating concentric grooves. The build is complete when you can demonstrate this check in the browser. **Double the groove spacing and count fewer visible rings.**

## Lesson overview

**Section 2 · Drawing with CSS.** A repeating radial gradient repeats its final stop distance outward from the center.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Vinyl sleeve — desktop view](screenshots/desktop.webp)

![Vinyl sleeve — phone layout](screenshots/mobile.webp)

![Vinyl sleeve — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Start with a disc, add grooves and finish with the paper label on top.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="vinyl record" class="art vinyl-record" role="img">
</div>

```

### CSS walkthrough

A repeating radial gradient repeats its final stop distance outward from the center.

```css
.vinyl-record {
  width: min(90%, 20rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(circle, #faf1dc 1%, #eb6846 1.5% 18%, transparent 18.5%),
    repeating-radial-gradient(circle, #18222c 0 3px, #3c4654 4px 5px);
}
```

## Trace the result

The label covers the inner grooves because its gradient comes first. Adjust its color stops to change the label without redrawing the record.

## Check your build

Double the groove spacing and count fewer visible rings.

## Make it yours

Make the paper label twice as wide without changing groove spacing.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
