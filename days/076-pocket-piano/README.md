# Day 076 · Pocket piano

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=76) · [Open the app](https://petezdj.github.io/single-page-pete/days/076-pocket-piano/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/076-pocket-piano/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Play the notes of a major scale. The build is complete when you can demonstrate this check in the browser. **Play the first and last keys. Their frequency readouts should differ by a factor of two.**

This lesson revisits Pete’s earlier *Keyboard Piano* prototype with a fresh implementation.

## Lesson overview

**Section 8 · Time, motion and sound.** Equal temperament changes frequency by a factor of two for every twelve semitones.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Pocket piano — desktop view](screenshots/desktop.webp)

![Pocket piano — phone layout](screenshots/mobile.webp)

![Pocket piano — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Play C and High C while highlighting their semitone offsets.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<div class="grid" id="board">
</div>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Equal temperament changes frequency by a factor of two for every twelve semitones.

```js
const $ = id => document.getElementById(id);
// Seven scale steps contain unequal semitone gaps. Mapping named notes to offsets preserves the major-scale pattern.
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
const steps = [0, 2, 4, 5, 7, 9, 11, 12];
["C", "D", "E", "F", "G", "A", "B", "High C"].forEach((name, i) => {
  const key = document.createElement("button");
  key.textContent = name;
  key.onclick = () => {
    const hz = 261.63 * 2 ** (steps[i] / 12);
    tone(hz, 0.35, "triangle");
    $("result").textContent = name + " · " + hz.toFixed(2) + " Hz";
  };
  $("board").append(key);
});

```

## Trace the result

Seven scale steps contain unequal semitone gaps. Mapping named notes to offsets preserves the major-scale pattern.

## Check your build

Play the first and last keys. Their frequency readouts should differ by a factor of two.

## Make it yours

Add an octave selector that scales all keys.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
