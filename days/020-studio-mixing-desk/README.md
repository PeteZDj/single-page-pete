# Day 020 · Studio mixing desk

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=20) · [Open the app](https://petezdj.github.io/single-page-pete/days/020-studio-mixing-desk/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/020-studio-mixing-desk/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Make level meters with custom properties and repeated stripes. The build is complete when you can demonstrate this check in the browser. **Raise the bass level to 90% in the source and compare the three meters.**

## Lesson overview

**Section 2 · Drawing with CSS.** One CSS variable per channel controls its fill without duplicating the drawing rules.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Studio mixing desk — desktop view](screenshots/desktop.webp)

![Studio mixing desk — phone layout](screenshots/mobile.webp)

![Studio mixing desk — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Draw one complete meter before assigning separate fill values to the three channels.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div class="channels">
 <figure style="--level:45%">
  <div>
  </div>
  <figcaption>
   Bass
  </figcaption>
 </figure>
 <figure style="--level:70%">
  <div>
  </div>
  <figcaption>
   Keys
  </figcaption>
 </figure>
 <figure style="--level:58%">
  <div>
  </div>
  <figcaption>
   Drums
  </figcaption>
 </figure>
</div>

```

### CSS walkthrough

One CSS variable per channel controls its fill without duplicating the drawing rules.

```css
.channels {
  display: flex;
  gap: 1rem;
}
.channels figure {
  flex: 1;
  margin: 0;
}
.channels figure div {
  height: 12rem;
  background:
    repeating-linear-gradient(0deg, transparent 0 8px, #233640 8px 11px),
    linear-gradient(to top, #65d4a5 var(--level), #32464b var(--level));
}
```

## Trace the result

The stripe pattern is shared across the desk. The custom property changes only the boundary between lit and unlit segments.

## Check your build

Raise the bass level to 90% in the source and compare the three meters.

## Make it yours

Add a vocal channel with a level between keys and drums.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
