# Day 085 · Bracket inspector

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=85) · [Open the app](https://petezdj.github.io/single-page-pete/days/085-bracket-inspector/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/085-bracket-inspector/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Check whether nested delimiters match. The build is complete when you can demonstrate this check in the browser. **Compare ([]) with ([)]. Only the first should balance.**

## Lesson overview

**Section 9 · Algorithms you can see.** A stack requires the most recently opened delimiter to close first.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Bracket inspector — desktop view](screenshots/desktop.webp)

![Bracket inspector — phone layout](screenshots/mobile.webp)

![Bracket inspector — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Place each opening delimiter on a paper stack and pop it at a closing match.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Expression
  <input id="expression" type="text" value="([])"/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A stack requires the most recently opened delimiter to close first.

```js
const $ = id => document.getElementById(id);
// A closing square bracket has to match the top of the stack. Counting opening and closing brackets alone misses incorrect nesting.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const [i, c] of [...$("expression").value].entries()) {
    if ("([{".includes(c)) stack.push(c);
    else if (Object.hasOwn(pairs, c) && stack.pop() !== pairs[c]) {
      $("result").textContent = "Mismatch at position " + (i + 1);
      return;
    }
  }
  $("result").textContent = stack.length
    ? "Still open · " + stack.join(" ")
    : "Balanced";
}

// The same calculation runs on first paint and after every edit.
$("expression").addEventListener("input", update);
update();

```

## Trace the result

A closing square bracket has to match the top of the stack. Counting opening and closing brackets alone misses incorrect nesting.

## Check your build

Compare ([]) with ([)]. Only the first should balance.

## Make it yours

Report the position of the oldest still-open delimiter.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
