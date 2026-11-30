# Day 018 · Flip exhibit

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=18) · [Open the app](https://petezdj.github.io/single-page-pete/days/018-flip-exhibit/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/018-flip-exhibit/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Reveal the reverse side of a museum label. The build is complete when you can demonstrate this check in the browser. **Toggle Turn card twice and confirm both sides remain readable.**

## Lesson overview

**Section 2 · Drawing with CSS.** A checked input controls a rotation while backface-visibility hides the reverse face.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Flip exhibit — desktop view](screenshots/desktop.webp)

![Flip exhibit — phone layout](screenshots/mobile.webp)

![Flip exhibit — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Make the back face readable at 180 degrees before wiring the checkbox.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<input id="flip" type="checkbox"/>
<label for="flip">
 Turn card
</label>
<div class="flipcard">
 <b>
  Specimen 07
 </b>
 <span>
  Basalt · Volcanic rock
 </span>
</div>

```

### CSS walkthrough

A checked input controls a rotation while backface-visibility hides the reverse face.

```css
.flipcard {
  position: relative;
  min-height: 12rem;
  transform-style: preserve-3d;
  transition: transform 0.5s;
}
.flipcard > * {
  display: grid;
  place-items: center;
  position: absolute;
  inset: 0;
  background: #d0ded4;
  backface-visibility: hidden;
}
.flipcard span {
  transform: rotateY(180deg);
  background: #ffce84;
}
#flip:checked ~ .flipcard {
  transform: rotateY(180deg);
}
```

## Trace the result

The back is already rotated before the card turns. Two half-turns make its text face the reader again.

## Check your build

Toggle Turn card twice and confirm both sides remain readable.

## Make it yours

Add a different border treatment to each face.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
