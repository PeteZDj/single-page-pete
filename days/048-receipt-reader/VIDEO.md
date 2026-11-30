# Recording script · Receipt reader

Day 048 of *Single Page Pete* · Working with data

**Recording setup.** Open the finished app and a fresh `index.html` side by side. Zoom the editor so viewers can read the code. Use the [walkthrough](README.md) for the exact source. The times below are editing targets. Pause during typing and cut repetitive markup.

| Time | Picture and action | Spoken track |
| --- | --- | --- |
| 0:00–0:25 | Show the finished app. Demonstrate the result before opening the editor. | “Today we’re building Receipt reader. Here’s the brief. Parse a two-column receipt and total its line amounts.” |
| 0:25–1:00 | Highlight the lesson area. Switch to the empty file and add the main heading. | “An empty string converts to numeric zero. Check for a missing price explicitly before accepting the amount.” |
| 1:00–2:30 | Build the project markup from the walkthrough. Refresh once before styling it. | “Highlight the row number when an amount is missing.” |
| 2:30–4:30 | Zoom into the JavaScript section. Type the part responsible for the behavior, then switch back to the browser. | “Split rows before fields so a malformed row can be reported by number. Let’s test that prediction in the preview.” |
| 4:30–5:30 | Perform the acceptance check slowly. Leave the result on screen while explaining it. | “Try this with me. Enter Tea,50 and Rice,120 on separate lines. Expect KSh 170.00. Omit a price to locate the bad row. What in our source explains that result?” |
| 5:30–6:15 | Put the extension on screen and give viewers a moment to predict the outcome. | “Here’s your version to build. Display the number of successfully parsed lines next to the total. Pause here, make your change, and run the original check once more.” |

## Instructor notes

- **Teaching move.** Highlight the row number when an amount is missing.
- **Pause point.** Ask the viewer to describe the consequence of the next edit in plain English before you refresh.
- **Evidence for the edit.** Capture the working desktop state, the phone layout and a close-up of the project area. Use the stills below the [tutorial](README.md#screenshots) for pickups.
- **Chapter cut.** Use the first demo as a short YouTube cold open. For the course version, leave room after the extension for an independent attempt.
