# Day 016 · Orbit study

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=16) · [Open the app](https://petezdj.github.io/single-page-pete/days/016-orbit-study/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/016-orbit-study/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Make a moon orbit around a planet. The build is complete when you can demonstrate this check in the browser. **Watch one orbit and enable reduced motion to freeze the scene.**

## Lesson overview

**Section 2 · Drawing with CSS.** Rotating a wrapper around its center carries an off-center child along a circular path.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Orbit study — desktop view](screenshots/desktop.webp)

![Orbit study — phone layout](screenshots/mobile.webp)

![Orbit study — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Rotate just the orbit wrapper. Leave the planet attached to the background.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="orbit study" class="art orbit-study" role="img">
 <i>
 </i>
</div>

```

### CSS walkthrough

Rotating a wrapper around its center carries an off-center child along a circular path.

```css
.orbit-study {
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle, #ee936b 0 12%, transparent 12.5%), #232a46;
}
.orbit-study i {
  width: 9rem;
  aspect-ratio: 1;
  border: 1px solid #adc6cf;
  border-radius: 50%;
  animation: turn 6s linear infinite;
}
.orbit-study i::before {
  content: "";
  display: block;
  width: 1rem;
  height: 1rem;
  margin: 0.85rem;
  background: #fff5ce;
  border-radius: 50%;
}
@keyframes turn {
  to {
    transform: rotate(1turn);
  }
}
```

## Trace the result

Rotating a circle alone is invisible. The little moon makes the changing orientation observable.

## Check your build

Watch one orbit and enable reduced motion to freeze the scene.

## Make it yours

Double the orbital period and test the reduced-motion setting.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
