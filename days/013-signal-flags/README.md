# Day 013 · Signal flags

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=13) · [Open the app](https://petezdj.github.io/single-page-pete/days/013-signal-flags/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/013-signal-flags/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Draw a signal flag with diagonal color stops. The build is complete when you can demonstrate this check in the browser. **Change the angle to 90deg. The diagonal bands become vertical.**

## Lesson overview

**Section 2 · Drawing with CSS.** Two stops at the same location produce a hard edge.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Signal flags — desktop view](screenshots/desktop.webp)

![Signal flags — phone layout](screenshots/mobile.webp)

![Signal flags — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Keep both sides of each stripe boundary at exactly the same percentage.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="signal flag" class="art signal-flag" role="img">
</div>

```

### CSS walkthrough

Two stops at the same location produce a hard edge.

```css
.signal-flag {
  background: linear-gradient(
    135deg,
    #215372 0 33.33%,
    #faf0ca 33.33% 66.66%,
    #cf4c36 66.66%
  );
  border-left: 9px solid #363d43;
}
```

## Trace the result

The abrupt boundary comes from adjacent colors meeting at one stop. Separate the stops and a blurred transition appears.

## Check your build

Change the angle to 90deg. The diagonal bands become vertical.

## Make it yours

Add a narrow fourth stripe with a hard edge.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
