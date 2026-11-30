# Day 006 · Call sheet

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=6) · [Open the app](https://petezdj.github.io/single-page-pete/days/006-call-sheet/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/006-call-sheet/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Group a film crew’s morning into scannable label and value pairs. The build is complete when you can demonstrate this check in the browser. **Find the meeting point and the time without reading the whole sheet.**

## Lesson overview

**Section 1 · Your first pages.** A description list pairs each term with its explanation or value.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Call sheet — desktop view](screenshots/desktop.webp)

![Call sheet — phone layout](screenshots/mobile.webp)

![Call sheet — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Make a term for Crew call and put the time in its following dd element.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<h2>
 Scene 04 · Exterior
</h2>
<dl>
 <dt>
  Crew call
 </dt>
 <dd>
  06:15
 </dd>
 <dt>
  Meeting point
 </dt>
 <dd>
  East gate
 </dd>
 <dt>
  First shot
 </dt>
 <dd>
  Sunrise wide
 </dd>
</dl>

```

### CSS walkthrough

A description list pairs each term with its explanation or value.

```css
dt {
  font-weight: 750;
}
dd {
  margin: 0.2rem 0 1.5rem;
}
```

## Trace the result

Crew call names a piece of information. The following time supplies its value. A heading for every term would make this tiny document noisy to navigate.

## Check your build

Find the meeting point and the time without reading the whole sheet.

## Make it yours

Add a wardrobe call with a time of its own.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
