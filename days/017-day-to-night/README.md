# Day 017 · Day to night

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=17) · [Open the app](https://petezdj.github.io/single-page-pete/days/017-day-to-night/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/017-day-to-night/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Switch a landscape from daylight to dusk with a checkbox. The build is complete when you can demonstrate this check in the browser. **Toggle Dusk by keyboard and compare the sky and sun.**

This lesson revisits Pete’s earlier *Day and Night* prototype with a fresh implementation.

## Lesson overview

**Section 2 · Drawing with CSS.** The checked pseudo-class can style a later sibling without JavaScript.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Day to night — desktop view](screenshots/desktop.webp)

![Day to night — phone layout](screenshots/mobile.webp)

![Day to night — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Place the checkbox before the landscape so the sibling selector can reach it.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<input id="dusk" type="checkbox"/>
<label for="dusk">
 Dusk
</label>
<div aria-label="daylight" class="art daylight" role="img">
</div>

```

### CSS walkthrough

The checked pseudo-class can style a later sibling without JavaScript.

```css
.daylight {
  background:
    radial-gradient(circle at 70% 27%, #ffcc5c 0 9%, transparent 9.5%),
    linear-gradient(#a6dcf4 70%, #457465 70%);
}
#dusk:checked ~ .daylight {
  background:
    radial-gradient(circle at 30% 25%, #ffeac7 0 6%, transparent 6.5%),
    linear-gradient(#282c56 70%, #233f42 70%);
}
```

## Trace the result

The sky is a later sibling of the checkbox. Wrapping either element in an extra container can stop the selector from matching.

## Check your build

Toggle Dusk by keyboard and compare the sky and sun.

## Make it yours

Give dusk a lower moon while keeping the daylight sun fixed.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
