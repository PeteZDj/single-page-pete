# Recording script · Run-length press

Day 084 of *Single Page Pete* · Algorithms you can see

**Recording setup.** Open the finished app and a fresh `index.html` side by side. Zoom the editor so viewers can read the code. Use the [walkthrough](README.md) for the exact source. The times below are editing targets. Pause during typing and cut repetitive markup.

| Time | Picture and action | Spoken track |
| --- | --- | --- |
| 0:00–0:25 | Show the finished app. Demonstrate the result before opening the editor. | “Today we’re building Run-length press. Here’s the brief. Compress a sequence of repeated symbols into counted runs.” |
| 0:25–1:00 | Highlight the lesson area. Switch to the empty file and add the main heading. | “Only the final run can absorb the next symbol. An older run with the same symbol must stay separate.” |
| 1:00–3:00 | Build the project markup from the walkthrough. Refresh once before styling it. | “Trace the last A in the sample to explain why it starts a new run.” |
| 3:00–8:00 | Zoom into the JavaScript section. Type the part responsible for the behavior, then switch back to the browser. | “A run continues only while the next symbol matches the current one. Let’s test that prediction in the preview.” |
| 8:00–10:00 | Perform the acceptance check slowly. Leave the result on screen while explaining it. | “Try this with me. Type AAABBBAA and expect 3×A 3×B 2×A. The final A run stays separate. What in our source explains that result?” |
| 10:00–11:30 | Put the extension on screen and give viewers a moment to predict the outcome. | “Here’s your version to build. Decode the counted runs back into the original symbols. Pause here, make your change, and run the original check once more.” |

## Instructor notes

- **Teaching move.** Trace the last A in the sample to explain why it starts a new run.
- **Pause point.** Ask the viewer to describe the consequence of the next edit in plain English before you refresh.
- **Evidence for the edit.** Capture the working desktop state, the phone layout and a close-up of the project area. Use the stills below the [tutorial](README.md#screenshots) for pickups.
- **Chapter cut.** Use the first demo as a short YouTube cold open. For the course version, leave room after the extension for an independent attempt.
