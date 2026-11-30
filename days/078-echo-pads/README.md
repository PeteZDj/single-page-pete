# Day 078 · Echo pads

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=78) · [Open the app](https://petezdj.github.io/single-page-pete/days/078-echo-pads/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/078-echo-pads/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Capture a sequence of drum taps and play it back with the original spacing. The build is complete when you can demonstrate this check in the browser. **Tap Low, wait, then tap High twice quickly. Replay and listen for the same spacing.**

This lesson revisits Pete’s earlier *Interactive Drum Pad with Recording* prototype with a fresh implementation.

## Lesson overview

**Section 8 · Time, motion and sound.** Store offsets relative to the first tap so playback can start at any time.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Echo pads — desktop view](screenshots/desktop.webp)

![Echo pads — phone layout](screenshots/mobile.webp)

![Echo pads — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Capture a long gap and a short gap and point to their respective offsets.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="low">
 Low
</button>
<button id="high">
 High
</button>
<button id="play">
 Replay
</button>
<button id="reset">
 New take
</button>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Store offsets relative to the first tap so playback can start at any time.

```js
const $ = id => document.getElementById(id);
// Recording uses the first tap as time zero. On replay those relative offsets reproduce the rhythm without the original wall-clock time.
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
let take = [];
let start;
const pending = [];
function stopPlayback() {
  pending.forEach(clearTimeout);
  pending.length = 0;
}
for (const [id, hz] of [
  ["low", 100],
  ["high", 350],
]) {
  $(id).onclick = () => {
    stopPlayback();
    if (!take.length) start = performance.now();
    take.push({ offset: performance.now() - start, hz });
    tone(hz, 0.14, "triangle");
    $("result").textContent = take.length + " hits";
  };
}
$("play").onclick = () => {
  stopPlayback();
  take.forEach((hit) =>
    pending.push(setTimeout(() => tone(hit.hz, 0.14, "triangle"), hit.offset)),
  );
};
$("reset").onclick = () => {
  stopPlayback();
  take = [];
  $("result").textContent = "Fresh take";
};

```

## Trace the result

Recording uses the first tap as time zero. On replay those relative offsets reproduce the rhythm without the original wall-clock time.

## Check your build

Tap Low, wait, then tap High twice quickly. Replay and listen for the same spacing.

## Make it yours

Add a half-speed replay by scaling the offsets.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
