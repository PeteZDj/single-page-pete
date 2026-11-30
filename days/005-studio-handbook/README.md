# Day 005 · Studio handbook

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=5) · [Open the app](https://petezdj.github.io/single-page-pete/days/005-studio-handbook/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/005-studio-handbook/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Make a compact handbook with expandable answers. The build is complete when you can demonstrate this check in the browser. **Focus Equipment and press Enter twice. Its answer opens and closes.**

## Lesson overview

**Section 1 · Your first pages.** A summary supplies the keyboard-operable label for its details element.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Studio handbook — desktop view](screenshots/desktop.webp)

![Studio handbook — phone layout](screenshots/mobile.webp)

![Studio handbook — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Open Equipment with the mouse, then repeat the action with the keyboard.
4. Read the content in document order. Make the structure understandable before applying the page styling.

### Project markup

```html
<details open="">
 <summary>
  Arrival
 </summary>
 <p>
  Meet beside the mixing desk at 10.
 </p>
</details>
<details>
 <summary>
  Equipment
 </summary>
 <p>
  Bring closed-back headphones and a notebook.
 </p>
</details>
<details>
 <summary>
  Wrap
 </summary>
 <p>
  Label the take before packing up.
 </p>
</details>

```

## Trace the result

The browser already remembers which disclosure is open. Giving the summary a click listener would duplicate work the element handles for us.

## Check your build

Focus Equipment and press Enter twice. Its answer opens and closes.

## Make it yours

Add a fourth question and make Equipment the initially expanded answer.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
