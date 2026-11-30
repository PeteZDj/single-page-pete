# Day 009 · Print ticket

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=9) · [Open the app](https://petezdj.github.io/single-page-pete/days/009-print-ticket/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/009-print-ticket/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Design a gig ticket with a separate print treatment. The build is complete when you can demonstrate this check in the browser. **Open print preview. Only the ticket and its identifying details should print.**

## Lesson overview

**Section 1 · Your first pages.** A print media query can hide navigation and keep the ticket legible on paper.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Print ticket — desktop view](screenshots/desktop.webp)

![Print ticket — phone layout](screenshots/mobile.webp)

![Print ticket — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Show the screen ticket beside print preview. Point out which selector removes the header.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<article class="ticket">
 <small>
  ADMIT ONE
 </small>
 <h2>
  Basement Jazz
 </h2>
 <p>
  Friday · 19:30 · Studio B
 </p>
 <strong>
  Seat B12
 </strong>
</article>

```

### CSS walkthrough

A print media query can hide navigation and keep the ticket legible on paper.

```css
.ticket {
  background: #f2cd77;
  color: #261d17;
  padding: 2rem;
  border: 2px dashed;
}
@media print {
  body {
    background: white;
  }
  body > nav,
  main > header {
    display: none;
  }
  main {
    box-shadow: none;
    border: 0;
  }
}
```

## Trace the result

Print preview renders the same HTML using a different set of rules. That lets one ticket serve a screen and a sheet of paper.

## Check your build

Open print preview. Only the ticket and its identifying details should print.

## Make it yours

Give the printed ticket a signing line that only appears on paper.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
