# Recording script · Undo pad

Day 038 of *Single Page Pete* · Events and state

**Recording setup.** Open the finished app and a fresh `index.html` side by side. Zoom the editor so viewers can read the code. Use the [walkthrough](README.md) for the exact source. The times below are editing targets. Pause during typing and cut repetitive markup.

| Time | Picture and action | Spoken track |
| --- | --- | --- |
| 0:00–0:25 | Show the finished app. Demonstrate the result before opening the editor. | “Today we’re building Undo pad. Here’s the brief. Give a text editor a stack of named checkpoints.” |
| 0:25–1:00 | Highlight the lesson area. Switch to the empty file and add the main heading. | “Two checkpoints can contain identical text. They are still separate saves because the stack tracks actions in order.” |
| 1:00–2:30 | Build the project markup from the walkthrough. Refresh once before styling it. | “Capture two checkpoints with different text and label the top of the stack.” |
| 2:30–4:30 | Zoom into the JavaScript section. Type the part responsible for the behavior, then switch back to the browser. | “Popping the last saved value reverses checkpoint order. Let’s test that prediction in the preview.” |
| 4:30–5:30 | Perform the acceptance check slowly. Leave the result on screen while explaining it. | “Try this with me. Save A, save B, type C and restore twice. Expect B then A. What in our source explains that result?” |
| 5:30–6:15 | Put the extension on screen and give viewers a moment to predict the outcome. | “Here’s your version to build. Disable Restore last while the stack is empty. Pause here, make your change, and run the original check once more.” |

## Instructor notes

- **Teaching move.** Capture two checkpoints with different text and label the top of the stack.
- **Pause point.** Ask the viewer to describe the consequence of the next edit in plain English before you refresh.
- **Evidence for the edit.** Capture the working desktop state, the phone layout and a close-up of the project area. Use the stills below the [tutorial](README.md#screenshots) for pickups.
- **Chapter cut.** Use the first demo as a short YouTube cold open. For the course version, leave room after the extension for an independent attempt.
