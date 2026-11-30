# Day 087 · Transit finder

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=87) · [Open the app](https://petezdj.github.io/single-page-pete/days/087-transit-finder/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/087-transit-finder/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Find a shortest route across a tiny rail network. The build is complete when you can demonstrate this check in the browser. **Travel from Gate to Port. Expect three stations via Mill.**

## Lesson overview

**Section 9 · Algorithms you can see.** Breadth-first search explores every route of the current length before moving farther away.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Transit finder — desktop view](screenshots/desktop.webp)

![Transit finder — phone layout](screenshots/mobile.webp)

![Transit finder — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Draw each station at its distance from Gate before reconstructing the route.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<p>
 Gate connects to Mill and Park. Mill connects to Port. Park connects to Hill, which also reaches Port.
</p>
<label>
 Depart
 <select id="from">
 </select>
</label>
<label>
 Arrive
 <select id="to">
 </select>
</label>
<button id="go">
 Find route
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Breadth-first search explores every route of the current length before moving farther away.

```js
const $ = id => document.getElementById(id);
// Mark a station when it enters the queue. Waiting until it leaves can enqueue the same destination repeatedly.
const network = {
  Gate: ["Mill", "Park"],
  Mill: ["Gate", "Port"],
  Park: ["Gate", "Hill"],
  Hill: ["Park", "Port"],
  Port: ["Hill", "Mill"],
};
for (const stop of Object.keys(network)) {
  $("from").add(new Option(stop));
  $("to").add(new Option(stop));
}
$("to").value = "Port";
$("go").onclick = () => {
  const queue = [[$("from").value]];
  const seen = new Set(queue[0]);
  for (let i = 0; i < queue.length; i++) {
    const path = queue[i],
      stop = path.at(-1);
    if (stop === $("to").value) {
      $("result").textContent = path.join(" → ");
      return;
    }
    for (const next of network[stop]) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push([...path, next]);
      }
    }
  }
};

```

## Trace the result

Mark a station when it enters the queue. Waiting until it leaves can enqueue the same destination repeatedly.

## Check your build

Travel from Gate to Port. Expect three stations via Mill.

## Make it yours

Add a new station connected only to Hill.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
