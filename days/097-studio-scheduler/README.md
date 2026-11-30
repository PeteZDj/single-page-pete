# Day 097 · Studio scheduler

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=97) · [Open the app](https://petezdj.github.io/single-page-pete/days/097-studio-scheduler/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/097-studio-scheduler/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a running order and detect overlapping bookings. The build is complete when you can demonstrate this check in the browser. **Book 10:00–11:00, then 10:30–11:30. The second conflicts. Change its start to 11:00 and try again.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Two half-open intervals overlap if each starts before the other ends. Touching endpoints are allowed.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Studio scheduler — desktop view](screenshots/desktop.webp)

![Studio scheduler — phone layout](screenshots/mobile.webp)

![Studio scheduler — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Book two adjacent sessions before demonstrating a true overlap.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Session
 <input id="name" type="text" value="Rehearsal"/>
</label>
<label>
 From
 <input id="start" type="time" value="10:00"/>
</label>
<label>
 Until
 <input id="end" type="time" value="11:00"/>
</label>
<button id="go">
 Book session
</button>
<output aria-live="polite" id="result">
</output>
<ol id="schedule">
</ol>

```

### JavaScript walkthrough

Two half-open intervals overlap if each starts before the other ends. Touching endpoints are allowed.

```js
const $ = id => document.getElementById(id);
// A booking ending at eleven leaves eleven free for the next session. Strict comparisons enforce that boundary.
const slots = [];
$("go").onclick = () => {
  const name = $("name").value.trim(),
    start = $("start").value,
    end = $("end").value;
  if (!name || !start || !end || end <= start) {
    $("result").textContent = "Choose a name and a later end time.";
    return;
  }
  const clash = slots.find((s) => start < s.end && s.start < end);
  if (clash) {
    $("result").textContent = "Overlaps " + clash.name;
    return;
  }
  slots.push({ name, start, end });
  slots.sort((a, b) => a.start.localeCompare(b.start));
  $("schedule").replaceChildren(
    ...slots.map((s) => {
      const li = document.createElement("li");
      li.textContent = s.start + "–" + s.end + " · " + s.name;
      return li;
    }),
  );
  $("result").textContent = "Booked " + name;
};

```

## Trace the result

A booking ending at eleven leaves eleven free for the next session. Strict comparisons enforce that boundary.

## Check your build

Book 10:00–11:00, then 10:30–11:30. The second conflicts. Change its start to 11:00 and try again.

## Make it yours

Add a delete action that immediately frees the slot.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
