# Day 001 · Pete’s first page

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=1) · [Open the app](https://petezdj.github.io/single-page-pete/days/001-petes-first-page/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/001-petes-first-page/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Make a personal introduction with a heading, a paragraph and a link. The build is complete when you can demonstrate this check in the browser. **Click Meet the maker. The address ends in #maker and the browser moves to the introduction.**

## Lesson overview

**Section 1 · Your first pages.** An anchor beginning with # jumps to the element whose id matches its destination.

Start with any modern browser and a text editor. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Pete’s first page — desktop view](screenshots/desktop.webp)

![Pete’s first page — phone layout](screenshots/mobile.webp)

![Pete’s first page — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Build the introduction first, then put its id on the section you actually want to land on.
4. Place the drawing and layout rules inside a style element in the head.

### Project markup

```html
<p class="lead">
 A hundred days, one page at a time.
</p>
<a href="#maker">
 Meet the maker
</a>
<section id="maker">
 <h2>
  Hi, I’m Pete.
 </h2>
 <p>
  I build little things for the web. Today this corner of it is mine.
 </p>
</section>

```

### CSS walkthrough

An anchor beginning with # jumps to the element whose id matches its destination.

```css
#maker {
  margin-top: 45vh;
  border-top: 4px solid var(--ink);
}
```

## Trace the result

The link is usable before any color or spacing is applied. Its destination belongs to the section, so moving that section does not break the jump.

## Check your build

Click Meet the maker. The address ends in #maker and the browser moves to the introduction.

## Make it yours

Rename maker to hello. Which two attributes have to agree?

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
