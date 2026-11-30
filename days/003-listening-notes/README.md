# Day 003 · Listening notes

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=3) · [Open the app](https://petezdj.github.io/single-page-pete/days/003-listening-notes/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/003-listening-notes/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Lay out a short record review with a pull quote. The build is complete when you can demonstrate this check in the browser. **Read the quote and its caption together, then locate the listening notes.**

## Lesson overview

**Section 1 · Your first pages.** A blockquote groups quoted words while figcaption identifies their context.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Listening notes — desktop view](screenshots/desktop.webp)

![Listening notes — phone layout](screenshots/mobile.webp)

![Listening notes — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Read the quote aloud once, then show where the attribution sits in the markup.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<article>
 <h2>
  Night Bus Sessions
 </h2>
 <p>
  Field notes from an imaginary late set.
 </p>
 <figure>
  <blockquote>
   Leave room between the kicks.
  </blockquote>
  <figcaption>
   From the drummer’s rehearsal notes
  </figcaption>
 </figure>
 <h3>
  Listen for
 </h3>
 <p>
  Brushes on the snare underneath the second chorus.
 </p>
</article>

```

### CSS walkthrough

A blockquote groups quoted words while figcaption identifies their context.

```css
blockquote {
  margin: 0;
  font:
    italic 2rem Georgia,
    serif;
}
figure {
  border-left: 0.4rem solid var(--accent);
  padding-left: 1rem;
}
```

## Trace the result

The sentence and its attribution form one figure. Moving the caption outside that figure would lose their relationship.

## Check your build

Read the quote and its caption together, then locate the listening notes.

## Make it yours

Add a second listening note without making it part of the quotation.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
