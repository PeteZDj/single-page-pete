# Day 039 · Seat picker

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=39) · [Open the app](https://petezdj.github.io/single-page-pete/days/039-seat-picker/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/039-seat-picker/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Toggle seats in a small theater booking preview. The build is complete when you can demonstrate this check in the browser. **Select A1 and A2, then deselect A1. Only A2 should remain.**

## Lesson overview

**Section 4 · Events and state.** A Set stores each selected seat only once. aria-pressed exposes its selection state.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Seat picker — desktop view](screenshots/desktop.webp)

![Seat picker — phone layout](screenshots/mobile.webp)

![Seat picker — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Read the pressed state on one seat and compare it with membership in the Set.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A Set stores each selected seat only once. aria-pressed exposes its selection state.

```js
const $ = id => document.getElementById(id);
// Membership, the visible highlight and the pressed attribute all describe one selection. Update them together during the same click.
const selected = new Set();
for (const seat of ["A1", "A2", "A3", "B1", "B2", "B3"]) {
  const button = document.createElement("button");
  button.textContent = seat;
  button.setAttribute("aria-pressed", "false");
  button.onclick = () => {
    if (selected.has(seat)) selected.delete(seat);
    else selected.add(seat);
    button.setAttribute("aria-pressed", String(selected.has(seat)));
    $("result").textContent = [...selected].sort().join(", ") || "No seats selected";
  };
  $("board").append(button);
}

```

## Trace the result

Membership, the visible highlight and the pressed attribute all describe one selection. Update them together during the same click.

## Check your build

Select A1 and A2, then deselect A1. Only A2 should remain.

## Make it yours

Limit selection to two seats and explain the rejection of a third.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
