# Day 011 · Paper sunrise

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=11) · [Open the app](https://petezdj.github.io/single-page-pete/days/011-paper-sunrise/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/011-paper-sunrise/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Draw a horizon using layered CSS backgrounds. The build is complete when you can demonstrate this check in the browser. **Change the sun’s vertical position from 48% to 25% and watch it rise.**

## Lesson overview

**Section 2 · Drawing with CSS.** The first background layer is painted closest to the viewer.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Paper sunrise — desktop view](screenshots/desktop.webp)

![Paper sunrise — phone layout](screenshots/mobile.webp)

![Paper sunrise — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Paint the flat sky, then the sun, then the ground that covers the bottom of the disc.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="paper sunrise" class="art paper-sunrise" role="img">
</div>

```

### CSS walkthrough

The first background layer is painted closest to the viewer.

```css
.paper-sunrise {
  background:
    linear-gradient(transparent 62%, #375b58 62%),
    radial-gradient(circle at 50% 48%, #ffe0a1 0 16%, transparent 16.5%),
    #ef9b70;
}
```

## Trace the result

The landscape has three paint layers. If the ground goes underneath the sun, the entire disc shows and the sunset illusion disappears.

## Check your build

Change the sun’s vertical position from 48% to 25% and watch it rise.

## Make it yours

Lower the horizon so more of the sun is visible.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
