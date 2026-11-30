# Day 002 · The chai card

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=2) · [Open the app](https://petezdj.github.io/single-page-pete/days/002-the-chai-card/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/002-the-chai-card/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Publish a recipe someone can follow at the stove. The build is complete when you can demonstrate this check in the browser. **Count three numbered steps and check that the ingredients use bullets.**

## Lesson overview

**Section 1 · Your first pages.** An ordered list carries sequence even when a browser reads the page aloud.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![The chai card — desktop view](screenshots/desktop.webp)

![The chai card — phone layout](screenshots/mobile.webp)

![The chai card — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Write the ingredients as a shopping list before numbering the method.
4. Read the content in document order. Make the structure understandable before applying the page styling.

### Project markup

```html
<h2>
 Ginger chai for two
</h2>
<ul>
 <li>
  1 cup water
 </li>
 <li>
  1 cup milk
 </li>
 <li>
  2 teaspoons black tea
 </li>
 <li>
  A slice of ginger
 </li>
</ul>
<h2>
 Method
</h2>
<ol>
 <li>
  Simmer ginger in water for two minutes.
 </li>
 <li>
  Add milk and tea. Bring back to a simmer.
 </li>
 <li>
  Strain into two cups.
 </li>
</ol>

```

## Trace the result

A reader can reorder the ingredients on a shopping trip. Reordering the method changes the recipe, which is why the two lists use different elements.

## Check your build

Count three numbered steps and check that the ingredients use bullets.

## Make it yours

Double the recipe for four people. Which numbers describe quantities and which describe sequence?

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
