# Day 044 · Sound library

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=44) · [Open the app](https://petezdj.github.io/single-page-pete/days/044-sound-library/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/044-sound-library/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Filter sample names by a partial search term. The build is complete when you can demonstrate this check in the browser. **Search kick and find two samples. Search xyz and see a clear empty state.**

## Lesson overview

**Section 5 · Working with data.** Case-fold both the query and each candidate before matching.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Sound library — desktop view](screenshots/desktop.webp)

![Sound library — phone layout](screenshots/mobile.webp)

![Sound library — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Type a query one character at a time and watch the matching names disappear.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="controls">
 <label>
  Find a sample
  <input id="query" type="text" value=""/>
 </label>
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Case-fold both the query and each candidate before matching.

```js
const $ = id => document.getElementById(id);
// Compare lowercase copies while displaying the original name. Searching does not need to change what a sample is called.
// Read fresh input values whenever the user edits a control. The first call also sets up the initial preview.
function update() {
  const samples = ["Deep kick", "Brush snare", "Kick rim", "Glass bell", "Closed hat"];
  const query = $("query").value.trim().toLowerCase();
  const matches = samples.filter((name) => name.toLowerCase().includes(query));
  $("result").textContent = matches.join("\n") || "No matching samples.";
}

// The same calculation runs on first paint and after every edit.
$("query").addEventListener("input", update);
update();

```

## Trace the result

Compare lowercase copies while displaying the original name. Searching does not need to change what a sample is called.

## Check your build

Search kick and find two samples. Search xyz and see a clear empty state.

## Make it yours

Show a count beside the search results.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
