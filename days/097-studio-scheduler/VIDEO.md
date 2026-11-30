# Recording script · Studio scheduler

Day 097 of *Single Page Pete* · Arcade and studio capstones

**Recording setup.** Open the finished app and a fresh `index.html` side by side. Zoom the editor so viewers can read the code. Use the [walkthrough](README.md) for the exact source. The times below are editing targets. Pause during typing and cut repetitive markup.

| Time | Picture and action | Spoken track |
| --- | --- | --- |
| 0:00–0:25 | Show the finished app. Demonstrate the result before opening the editor. | “Today we’re building Studio scheduler. Here’s the brief. Build a running order and detect overlapping bookings.” |
| 0:25–1:00 | Highlight the lesson area. Switch to the empty file and add the main heading. | “A booking ending at eleven leaves eleven free for the next session. Strict comparisons enforce that boundary.” |
| 1:00–3:00 | Build the project markup from the walkthrough. Refresh once before styling it. | “Book two adjacent sessions before demonstrating a true overlap.” |
| 3:00–8:00 | Zoom into the JavaScript section. Type the part responsible for the behavior, then switch back to the browser. | “Two half-open intervals overlap if each starts before the other ends. Touching endpoints are allowed. Let’s test that prediction in the preview.” |
| 8:00–10:00 | Perform the acceptance check slowly. Leave the result on screen while explaining it. | “Try this with me. Book 10:00–11:00, then 10:30–11:30. The second conflicts. Change its start to 11:00 and try again. What in our source explains that result?” |
| 10:00–11:30 | Put the extension on screen and give viewers a moment to predict the outcome. | “Here’s your version to build. Add a delete action that immediately frees the slot. Pause here, make your change, and run the original check once more.” |

## Instructor notes

- **Teaching move.** Book two adjacent sessions before demonstrating a true overlap.
- **Pause point.** Ask the viewer to describe the consequence of the next edit in plain English before you refresh.
- **Evidence for the edit.** Capture the working desktop state, the phone layout and a close-up of the project area. Use the stills below the [tutorial](README.md#screenshots) for pickups.
- **Chapter cut.** Use the first demo as a short YouTube cold open. For the course version, leave room after the extension for an independent attempt.
