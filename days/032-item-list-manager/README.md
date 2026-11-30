# Day 032 · Item list manager

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=32) · [Open the app](https://petezdj.github.io/single-page-pete/days/032-item-list-manager/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/032-item-list-manager/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Turn typed drafts into a list using a real form. The build is complete when you can demonstrate this check in the browser. **Add Tea and Milk, then submit spaces. Expect exactly two entries and a cleared field.**

## Lesson overview

**Section 4 · Events and state.** Submitting the form covers both Enter and the button. Each successful submission creates one list element.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Item list manager — desktop view](screenshots/desktop.webp)

![Item list manager — phone layout](screenshots/mobile.webp)

![Item list manager — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Submit once with the button and once with Enter to show why the handler belongs on the form.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<form id="form">
 <label>
  Item
  <input id="draft" type="text" value=""/>
 </label>
 <button>
  Add item
 </button>
</form>
<ul id="items">
</ul>

```

### JavaScript walkthrough

Submitting the form covers both Enter and the button. Each successful submission creates one list element.

```js
const $ = id => document.getElementById(id);
// The cleared field and the displayed row have separate lifetimes. Copy the text to the row before clearing the field.
$("form").onsubmit = (event) => {
  event.preventDefault();
  const draft = $("draft");
  const item = draft.value.trim();
  if (!item) return;
  const row = document.createElement("li");
  row.textContent = item;
  $("items").append(row);
  draft.value = "";
  draft.focus();
};

```

## Trace the result

The cleared field and the displayed row have separate lifetimes. Copy the text to the row before clearing the field.

## Check your build

Add Tea and Milk, then submit spaces. Expect exactly two entries and a cleared field.

## Make it yours

Add a live item count below the list.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
