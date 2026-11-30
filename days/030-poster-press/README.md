# Day 030 · Poster press

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=30) · [Open the app](https://petezdj.github.io/single-page-pete/days/030-poster-press/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/030-poster-press/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Compose a live poster using editable type and ink. The build is complete when you can demonstrate this check in the browser. **Enter Night Shift and choose a new ink. Both changes appear on the poster.**

## Lesson overview

**Section 3 · Inputs and live previews.** The preview combines a text update with one CSS color assignment.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Poster press — desktop view](screenshots/desktop.webp)

![Poster press — phone layout](screenshots/mobile.webp)

![Poster press — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Write the headline with textContent, then apply the ink through style.color.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Headline
  <input id="headline" type="text" value="Open Studio"/>
 </label>
 <label>
  Ink
  <input id="ink" type="color" value="#613957"/>
 </label>
</div>
<div id="poster">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#poster {
  font:
    bold clamp(2.6rem, 9vw, 6rem) / 1 Georgia,
    serif;
  background: repeating-linear-gradient(
    45deg,
    #f1cd77 0 20px,
    #f5d993 20px 40px
  );
  padding: 2rem;
  overflow-wrap: anywhere;
}
```

### JavaScript walkthrough

The preview combines a text update with one CSS color assignment.

```js
const $ = id => document.getElementById(id);
// Treat the headline as text. A viewer typing angle brackets should see those characters in the poster.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  $("poster").textContent = $("headline").value || "Untitled";
  $("poster").style.color = $("ink").value;
  $("result").textContent = "Ink " + $("ink").value;
}

// The same calculation runs on first paint and after every edit.
$("headline").addEventListener("input", update);
$("ink").addEventListener("input", update);
update();

```

## Trace the result

Treat the headline as text. A viewer typing angle brackets should see those characters in the poster.

## Check your build

Enter Night Shift and choose a new ink. Both changes appear on the poster.

## Make it yours

Add a second line in a smaller size that updates independently.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
