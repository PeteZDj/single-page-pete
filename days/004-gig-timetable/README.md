# Day 004 · Gig timetable

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=4) · [Open the app](https://petezdj.github.io/single-page-pete/days/004-gig-timetable/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/004-gig-timetable/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Give a small concert a readable running order. The build is complete when you can demonstrate this check in the browser. **Find the 19:30 set in the table and read its room.**

## Lesson overview

**Section 1 · Your first pages.** Headers with scope connect each time and room to its column.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Gig timetable — desktop view](screenshots/desktop.webp)

![Gig timetable — phone layout](screenshots/mobile.webp)

![Gig timetable — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Read it in order before adding layout rules.
3. Read one row from left to right while highlighting its column headings.
4. Read the content in document order. Make the structure understandable before applying the page styling.

### Project markup

```html
<table>
 <caption>
  Friday sessions
 </caption>
 <thead>
  <tr>
   <th scope="col">
    Doors
   </th>
   <th scope="col">
    Set
   </th>
   <th scope="col">
    Room
   </th>
  </tr>
 </thead>
 <tbody>
  <tr>
   <td>
    18:00
   </td>
   <td>
    Soundcheck
   </td>
   <td>
    Studio
   </td>
  </tr>
  <tr>
   <td>
    19:30
   </td>
   <td>
    Night Keys
   </td>
   <td>
    Courtyard
   </td>
  </tr>
 </tbody>
</table>

```

## Trace the result

Read across the 19:30 row. Time, performance and room answer different questions, so each needs its own cell.

## Check your build

Find the 19:30 set in the table and read its room.

## Make it yours

Add a third set in the Studio at 20:15.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
