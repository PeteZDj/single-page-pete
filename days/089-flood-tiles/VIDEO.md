# Recording script · Flood tiles

Day 089 of *Single Page Pete* · Algorithms you can see

**Recording setup.** Open the finished app and a fresh `index.html` side by side. Zoom the editor so viewers can read the code. Use the [walkthrough](README.md) for the exact source. The times below are editing targets. Pause during typing and cut repetitive markup.

| Time | Picture and action | Spoken track |
| --- | --- | --- |
| 0:00–0:25 | Show the finished app. Demonstrate the result before opening the editor. | “Today we’re building Flood tiles. Here’s the brief. Fill a connected patch on a small mosaic.” |
| 0:25–1:00 | Highlight the lesson area. Switch to the empty file and add the main heading. | “Rows share a flat array. Check x and y bounds before flattening them or a fill can wrap across an edge.” |
| 1:00–3:00 | Build the project markup from the walkthrough. Refresh once before styling it. | “Paint the selected cell before queuing its neighbors so it cannot re-enter the queue.” |
| 3:00–8:00 | Zoom into the JavaScript section. Type the part responsible for the behavior, then switch back to the browser. | “Flood fill visits only touching tiles of the original color, keeping diagonal islands separate. Let’s test that prediction in the preview.” |
| 8:00–10:00 | Perform the acceptance check slowly. Leave the result on screen while explaining it. | “Try this with me. Choose coral, click a blue patch, and verify disconnected blue regions stay blue. What in our source explains that result?” |
| 10:00–11:30 | Put the extension on screen and give viewers a moment to predict the outcome. | “Here’s your version to build. Add an optional diagonal-connectivity mode. Pause here, make your change, and run the original check once more.” |

## Instructor notes

- **Teaching move.** Paint the selected cell before queuing its neighbors so it cannot re-enter the queue.
- **Pause point.** Ask the viewer to describe the consequence of the next edit in plain English before you refresh.
- **Evidence for the edit.** Capture the working desktop state, the phone layout and a close-up of the project area. Use the stills below the [tutorial](README.md#screenshots) for pickups.
- **Chapter cut.** Use the first demo as a short YouTube cold open. For the course version, leave room after the extension for an independent attempt.
