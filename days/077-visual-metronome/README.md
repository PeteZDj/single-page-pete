# Day 077 · Visual metronome

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=77) · [Open the app](https://petezdj.github.io/single-page-pete/days/077-visual-metronome/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/077-visual-metronome/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Show and sound four beats at the chosen tempo. The build is complete when you can demonstrate this check in the browser. **Start at 60 BPM and count four pulses. Stop and check that the beat stays still.**

## Lesson overview

**Section 8 · Time, motion and sound.** A single running interval must be cleared before starting a replacement tempo.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Visual metronome — desktop view](screenshots/desktop.webp)

![Visual metronome — phone layout](screenshots/mobile.webp)

![Visual metronome — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Count aloud over the high first beat and the three lower beats.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Tempo in BPM
 <input id="bpm" max="180" min="40" step="1" type="range" value="80"/>
</label>
<button id="go">
 Start / stop
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

A single running interval must be cleared before starting a replacement tempo.

```js
const $ = id => document.getElementById(id);
// An accented first beat makes the measure audible. The other three beats can share one lower pitch.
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
let timer = null;
let beat = 0;
// Schedule sound and display updates for the same beat so the visual and audible cues agree.
function pulse() {
  beat = (beat % 4) + 1;
  tone(beat === 1 ? 660 : 440, 0.08);
  $("result").textContent = "Beat " + beat + " · " + $("bpm").value + " BPM";
}
function start() {
  clearInterval(timer);
  beat = 0;
  pulse();
  timer = setInterval(pulse, 60000 / Number($("bpm").value));
}
$("go").onclick = () => {
  if (timer === null) start();
  else {
    clearInterval(timer);
    timer = null;
    $("result").textContent = "Stopped";
  }
};
$("bpm").oninput = () => {
  if (timer !== null) start();
  else $("result").textContent = $("bpm").value + " BPM";
};

```

## Trace the result

An accented first beat makes the measure audible. The other three beats can share one lower pitch.

## Check your build

Start at 60 BPM and count four pulses. Stop and check that the beat stays still.

## Make it yours

Add a three-beat measure option.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
