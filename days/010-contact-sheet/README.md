# Day 010 · Contact sheet

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=10) · [Open the app](https://petezdj.github.io/single-page-pete/days/010-contact-sheet/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/010-contact-sheet/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Compose a single-page portfolio out of captioned color studies. The build is complete when you can demonstrate this check in the browser. **Resize the page and confirm that each composition stays square.**

## Lesson overview

**Section 1 · Your first pages.** An aspect ratio keeps each study the same shape while its grid track changes width.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Contact sheet — desktop view](screenshots/desktop.webp)

![Contact sheet — phone layout](screenshots/mobile.webp)

![Contact sheet — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Give the first study an aspect ratio before adding its color bands.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div class="studies">
 <figure>
  <div class="study s0">
  </div>
  <figcaption>
   Heat
  </figcaption>
 </figure>
 <figure>
  <div class="study s1">
  </div>
  <figcaption>
   Dusk
  </figcaption>
 </figure>
 <figure>
  <div class="study s2">
  </div>
  <figcaption>
   Tide
  </figcaption>
 </figure>
</div>

```

### CSS walkthrough

An aspect ratio keeps each study the same shape while its grid track changes width.

```css
.studies {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: 1rem;
}
figure {
  margin: 0;
}
.study {
  aspect-ratio: 1;
  background: conic-gradient(
    from 45deg,
    #fc9761 25%,
    #f4c25a 0 50%,
    #d64537 0 75%,
    #713247 0
  );
}
.s1 {
  filter: hue-rotate(240deg);
}
.s2 {
  filter: hue-rotate(125deg);
}
```

## Trace the result

Each tile computes its height from its width. Narrowing the grid changes the dimensions while the ratio stays fixed.

## Check your build

Resize the page and confirm that each composition stays square.

## Make it yours

Design a fourth square using a different starting angle.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
