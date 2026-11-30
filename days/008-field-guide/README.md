# Day 008 · Field guide

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=8) · [Open the app](https://petezdj.github.io/single-page-pete/days/008-field-guide/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/008-field-guide/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Arrange three habitats in a responsive card grid. The build is complete when you can demonstrate this check in the browser. **Shrink the page until the cards stack into one column.**

## Lesson overview

**Section 1 · Your first pages.** auto-fit creates as many tracks as fit and minmax gives each card a readable minimum.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Field guide — desktop view](screenshots/desktop.webp)

![Field guide — phone layout](screenshots/mobile.webp)

![Field guide — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Start with one habitat, duplicate the article, then turn the parent into a grid.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div class="habitats">
 <article>
  <h2>
   Reeds
  </h2>
  <p>
   Watch for a flash of orange near the water.
  </p>
 </article>
 <article>
  <h2>
   Canopy
  </h2>
  <p>
   Listen before looking up.
  </p>
 </article>
 <article>
  <h2>
   Grassland
  </h2>
  <p>
   Scan the distant fence posts.
  </p>
 </article>
</div>

```

### CSS walkthrough

auto-fit creates as many tracks as fit and minmax gives each card a readable minimum.

```css
.habitats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1rem;
}
.habitats article {
  padding: 1rem;
  background: #daead4;
  border-top: 6px solid #317350;
}
```

## Trace the result

Three cards can share a row only when each has room for its minimum width and the gaps. That threshold is why the layout changes without a device-specific breakpoint.

## Check your build

Shrink the page until the cards stack into one column.

## Make it yours

Increase the minimum card width and predict when the grid will wrap.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
