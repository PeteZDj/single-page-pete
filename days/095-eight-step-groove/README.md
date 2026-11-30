# Day 095 · Eight-step groove

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=95) · [Open the app](https://petezdj.github.io/single-page-pete/days/095-eight-step-groove/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/095-eight-step-groove/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Build a two-voice sequencer with a programmable loop. The build is complete when you can demonstrate this check in the browser. **Enable low beats on 1 and 5 and high beats on 3 and 7. Start and listen for the alternating loop.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Separate the step pattern from the playhead so editing a sound does not interrupt playback.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Eight-step groove — desktop view](screenshots/desktop.webp)

![Eight-step groove — phone layout](screenshots/mobile.webp)

![Eight-step groove — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Mute the low row by clearing its beats while the high row keeps playing.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Tempo
 <input id="bpm" max="180" min="60" step="1" type="range" value="100"/>
</label>
<button id="go">
 Play / stop
</button>
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### Project styling

```css
#board {
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: 0.2rem;
}
#board button {
  padding: 0.3rem;
  font-size: 0.85rem;
}
.playing {
  outline: 3px solid #e88032;
}
```

### JavaScript walkthrough

Separate the step pattern from the playhead so editing a sound does not interrupt playback.

```js
const $ = id => document.getElementById(id);
// The playhead advances even when both tracks are silent. Silence occupies a step in the pattern too.
let audio;
// Route the oscillator through a gain node so its volume can fade before the oscillator stops.
function tone(frequency, duration = 0.18, shape = "sine") {
  // Create audio only after a user gesture, then fade each note to silence.
  audio ??= new AudioContext();
  void audio.resume();
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  osc.type = shape;
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration);
}
const tracks = [
  [1, 0, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 0, 0, 0, 1, 0],
];
let timer = null,
  step = 0;
tracks.forEach((row, r) =>
  row.forEach((on, c) => {
    const b = document.createElement("button");
    b.textContent = (r ? "H" : "L") + (c + 1);
    b.setAttribute("aria-pressed", Boolean(on));
    b.onclick = () => {
      row[c] = 1 - row[c];
      b.setAttribute("aria-pressed", Boolean(row[c]));
    };
    $("board").append(b);
  }),
);
// Schedule sound and display updates for the same beat so the visual and audible cues agree.
function pulse() {
  tracks.forEach((row, r) => {
    if (row[step]) tone(r ? 560 : 100, 0.12, "triangle");
  });
  [...$("board").children].forEach((b, i) =>
    b.classList.toggle("playing", i % 8 === step),
  );
  $("result").textContent = "Step " + (step + 1);
  step = (step + 1) % 8;
  timer = setTimeout(pulse, 30000 / Number($("bpm").value));
}
$("go").onclick = () => {
  if (timer === null) {
    tone(100, 0.02);
    step = 0;
    pulse();
  } else {
    clearTimeout(timer);
    timer = null;
    $("result").textContent = "Stopped";
  }
};

```

## Trace the result

The playhead advances even when both tracks are silent. Silence occupies a step in the pattern too.

## Check your build

Enable low beats on 1 and 5 and high beats on 3 and 7. Start and listen for the alternating loop.

## Make it yours

Add a third sound row without changing the step clock.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
