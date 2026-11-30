# Day 075 · Tuning fork

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=75) · [Open the app](https://petezdj.github.io/single-page-pete/days/075-tuning-fork/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/075-tuning-fork/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Generate a reference tone from a selected note. The build is complete when you can demonstrate this check in the browser. **Play A4 and then A5. Read 440 Hz and 880 Hz and hear the octave.**

## Lesson overview

**Section 8 · Time, motion and sound.** An oscillator’s frequency controls pitch while its gain envelope controls loudness.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Tuning fork — desktop view](screenshots/desktop.webp)

![Tuning fork — phone layout](screenshots/mobile.webp)

![Tuning fork — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Play the same frequency with a sine and a triangle oscillator.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Reference
 <select id="pitch">
  <option value="440">
   A4
  </option>
  <option value="880">
   A5
  </option>
  <option value="261.63">
   Middle C
  </option>
 </select>
</label>
<button id="go">
 Sound note
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

An oscillator’s frequency controls pitch while its gain envelope controls loudness.

```js
const $ = id => document.getElementById(id);
// Each oscillator is a one-shot sound source. Creating a new one for each note lets repeated clicks play cleanly.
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
$("go").onclick = () => {
  const frequency = Number($("pitch").value);
  tone(frequency, 0.75);
  $("result").textContent = frequency + " Hz";
};

```

## Trace the result

Each oscillator is a one-shot sound source. Creating a new one for each note lets repeated clicks play cleanly.

## Check your build

Play A4 and then A5. Read 440 Hz and 880 Hz and hear the octave.

## Make it yours

Add a third octave above A5 and predict its frequency.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
