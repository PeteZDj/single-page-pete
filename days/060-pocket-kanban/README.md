# Day 060 · Pocket kanban

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=60) · [Open the app](https://petezdj.github.io/single-page-pete/days/060-pocket-kanban/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/060-pocket-kanban/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Move named tasks through three saved workflow stages. The build is complete when you can demonstrate this check in the browser. **Add Record intro, advance it twice, then reload. Find it in Done.**

## Lesson overview

**Section 6 · Saving in the browser.** A task record keeps its title together with the index of its current stage.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Pocket kanban — desktop view](screenshots/desktop.webp)

![Pocket kanban — phone layout](screenshots/mobile.webp)

![Pocket kanban — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Follow one task record as its stage changes twice without changing its title.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Task
 <input id="task" type="text" value=""/>
</label>
<button id="go">
 Add task
</button>
<div class="grid" id="board">
</div>
<small id="storageNote" role="status">
</small>

```

### JavaScript walkthrough

A task record keeps its title together with the index of its current stage.

```js
const $ = id => document.getElementById(id);
// Moving a task changes only its stage. Keeping the same record preserves its name as the board is redrawn.
const storageKey = "spp-pocket-kanban";
let state = [];
// Only restore records that still match this lesson’s data shape.
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (
    Array.isArray(saved) &&
    saved.every((t) => t && typeof t.name === "string" && [0, 1, 2].includes(t.stage))
  )
    state = saved;
} catch {
  $("storageNote").textContent = "Starting with a fresh session.";
}
// Writes may fail when browser storage is unavailable. Keep the current in-memory session usable.
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    $("storageNote").textContent = "Changes last for this session only.";
  }
}

const stages = ["To do", "Doing", "Done"];
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw() {
  $("board").replaceChildren();
  stages.forEach((stage, i) => {
    const column = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = stage;
    column.append(title);
    state
      .filter((task) => task.stage === i)
      .forEach((task) => {
        const row = document.createElement("p");
        row.textContent = task.name + " ";
        if (i < 2) {
          const next = document.createElement("button");
          next.textContent = "Move to " + stages[i + 1];
          next.onclick = () => {
            task.stage++;
            save();
            draw();
          };
          row.append(next);
        }
        column.append(row);
      });
    $("board").append(column);
  });
}
$("go").onclick = () => {
  const name = $("task").value.trim();
  if (!name) return;
  state.push({ name, stage: 0 });
  $("task").value = "";
  save();
  draw();
};
draw();

```

## Trace the result

Moving a task changes only its stage. Keeping the same record preserves its name as the board is redrawn.

## Check your build

Add Record intro, advance it twice, then reload. Find it in Done.

## Make it yours

Add a move-back action for Doing and Done.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
