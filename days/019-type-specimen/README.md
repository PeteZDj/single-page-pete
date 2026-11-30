# Day 019 · Type specimen

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=19) · [Open the app](https://petezdj.github.io/single-page-pete/days/019-type-specimen/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/019-type-specimen/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a responsive type specimen that scales within readable limits. The build is complete when you can demonstrate this check in the browser. **Narrow and widen the window. The headline scales between its limits.**

## Lesson overview

**Section 2 · Drawing with CSS.** clamp sets the smallest size, preferred fluid size and largest size in that order.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Type specimen — desktop view](screenshots/desktop.webp)

![Type specimen — phone layout](screenshots/mobile.webp)

![Type specimen — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Type a very short word and a long one while resizing the viewport.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<p aria-label="Specimen text" class="specimen" contenteditable="true" role="textbox">
 Nairobi
 <br/>
 after dark.
</p>
<p>
 Edit the specimen above to try another phrase.
</p>

```

### CSS walkthrough

clamp sets the smallest size, preferred fluid size and largest size in that order.

```css
.specimen {
  font:
    850 clamp(2.4rem, 9vw, 6rem) / 0.94 Georgia,
    serif;
  letter-spacing: -0.06em;
  color: #633146;
  overflow-wrap: anywhere;
}
```

## Trace the result

The middle value tracks the viewport. Once either boundary wins, resizing the window stops changing the headline.

## Check your build

Narrow and widen the window. The headline scales between its limits.

## Make it yours

Adjust only the fluid part of clamp to make the type grow more slowly.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
