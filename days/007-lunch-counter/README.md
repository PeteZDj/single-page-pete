# Day 007 · Lunch counter

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=7) · [Open the app](https://petezdj.github.io/single-page-pete/days/007-lunch-counter/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/007-lunch-counter/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a menu with two columns that collapse gracefully. The build is complete when you can demonstrate this check in the browser. **Narrow the browser and verify every price stays beside its dish.**

## Lesson overview

**Section 1 · Your first pages.** Flexbox can push the price to the far edge while the dish name wraps.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Lunch counter — desktop view](screenshots/desktop.webp)

![Lunch counter — phone layout](screenshots/mobile.webp)

![Lunch counter — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Push the prices right only after all three dishes read correctly without styling.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<h2>
 Today’s specials
</h2>
<ul class="menu">
 <li>
  <span>
   Ginger pumpkin soup
  </span>
  <b>
   350
  </b>
 </li>
 <li>
  <span>
   Grilled vegetable wrap
  </span>
  <b>
   480
  </b>
 </li>
 <li>
  <span>
   Lime soda
  </span>
  <b>
   150
  </b>
 </li>
</ul>
<small>
 Prices in KSh
</small>

```

### CSS walkthrough

Flexbox can push the price to the far edge while the dish name wraps.

```css
.menu {
  padding: 0;
}
.menu li {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px dashed;
  padding: 1rem 0;
}
```

## Trace the result

A long dish name needs somewhere to wrap. Keeping the price in a separate flex child gives the two pieces independent widths.

## Check your build

Narrow the browser and verify every price stays beside its dish.

## Make it yours

Add a long dish name and keep its price aligned on a narrow phone.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
