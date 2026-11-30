# Day 014 · City silhouette

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=14) · [Open the app](https://petezdj.github.io/single-page-pete/days/014-city-silhouette/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/014-city-silhouette/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a skyline from boxes aligned to a common baseline. The build is complete when you can demonstrate this check in the browser. **Give one tower a height of 90% and verify its base stays on the ground.**

## Lesson overview

**Section 2 · Drawing with CSS.** align-items:end puts different-height towers on the same ground line.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![City silhouette — desktop view](screenshots/desktop.webp)

![City silhouette — phone layout](screenshots/mobile.webp)

![City silhouette — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Set a fixed scene height so the towers have a reference for their percentage heights.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<div aria-label="city skyline" class="art city-skyline" role="img">
 <i>
 </i>
 <i>
 </i>
 <i>
 </i>
 <i>
 </i>
 <i>
 </i>
</div>

```

### CSS walkthrough

align-items:end puts different-height towers on the same ground line.

```css
.city-skyline {
  display: flex;
  align-items: end;
  gap: 4%;
  background: #f6b29c;
  padding: 0 8%;
}
.city-skyline i {
  flex: 1;
  height: 58%;
  background: repeating-linear-gradient(
    0deg,
    #344651 0 12px,
    #759493 12px 15px
  );
}
i:nth-child(even) {
  height: 78%;
}
i:nth-child(3) {
  height: 42%;
}
```

## Trace the result

The parent sets the ground level. Changing one tower’s height moves only its roof because the bases share end alignment.

## Check your build

Give one tower a height of 90% and verify its base stays on the ground.

## Make it yours

Create a sixth building shorter than its neighbors.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
