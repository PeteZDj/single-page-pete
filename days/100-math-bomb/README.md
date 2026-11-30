# Day 100 · Math Bomb

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=100) · [Open the app](https://petezdj.github.io/single-page-pete/days/100-math-bomb/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/100-math-bomb/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Save the skyline by answering falling arithmetic problems before they land. The build is complete when you can demonstrate this check in the browser. **Start, answer a falling sum and check the score. Let three targets land to end the round. Restart and verify score and shields reset.**

This lesson revisits Pete’s earlier *Math Bomb* prototype with a fresh implementation.

## Lesson overview

**Section 10 · Arcade and studio capstones.** Keep input, simulation and rendering separate. A correct answer removes one matching target while an expired target costs one shield.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Math Bomb — desktop view](screenshots/desktop.webp)

![Math Bomb — phone layout](screenshots/mobile.webp)

![Math Bomb — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Catch a sum, let one land, then restart mid-round. Trace each result to a different state transition.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<button id="go">
 Start / restart
</button>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<form id="answerForm">
 <label>
  Answer a falling sum
  <input id="answer" inputmode="numeric" required="" step="1" type="number" value=""/>
 </label>
 <button>
  Catch
 </button>
</form>
<output aria-live="polite" id="result">
</output>
<p aria-live="polite" id="questions">
</p>

```

### Project styling

```css
canvas {
  background: #182b43;
}
#questions {
  font-family: monospace;
}
```

### JavaScript walkthrough

Keep input, simulation and rendering separate. A correct answer removes one matching target while an expired target costs one shield.

```js
const $ = id => document.getElementById(id);
// The falling card stores both its label and its numeric answer. Remove exactly one matching card per correct submission, even if two sums have the same total.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
let targets = [],
  score = 0,
  shields = 3,
  running = false,
  last = 0,
  spawnIn = 0,
  frame;
// Choose the operands once. Keep their text and numeric result paired for the lifetime of the target.
function spawn() {
  const a = 1 + Math.floor(Math.random() * 9),
    b = 1 + Math.floor(Math.random() * 9);
  targets.push({
    label: a + " + " + b,
    answer: a + b,
    x: 56 + Math.random() * 488,
    y: 24,
  });
}
// Derive the readout from the current state. Call this after any action that changes the values it describes.
function report() {
  $("result").textContent =
    (running ? "In play" : shields ? "Ready" : "Round over") +
    " · Score " +
    score +
    " · Shields " +
    shields;
  $("questions").textContent = targets.length
    ? "Falling sums · " + targets.map((t) => t.label).join(" / ")
    : "Sky clear";
}
// Paint the current model onto the canvas. Clearing or repainting the background erases the previous frame.
function paint() {
  ctx.fillStyle = "#192e47";
  ctx.fillRect(0, 0, 600, 320);
  for (let i = 0; i < 38; i++) {
    ctx.fillStyle = "#99bcca";
    ctx.fillRect((i * 83) % 600, (i * 47) % 244, 2, 2);
  }
  for (let i = 0; i < 17; i++) {
    const h = 20 + ((i * 23) % 55);
    ctx.fillStyle = i % 2 ? "#386073" : "#477682";
    ctx.fillRect(i * 36, 320 - h, 32, h);
    ctx.fillStyle = "#f2ca7b";
    ctx.fillRect(i * 36 + 9, 327 - h, 4, 5);
  }
  ctx.textAlign = "center";
  ctx.font = "bold 19px sans-serif";
  for (const t of targets) {
    ctx.fillStyle = "#ffcd80";
    ctx.fillRect(t.x - 33, t.y - 14, 66, 28);
    ctx.fillStyle = "#1e3546";
    ctx.fillText(t.label, t.x, t.y + 6);
  }
}
// Advance from the last clock reading. Rendering may run at different intervals on different devices.
function tick(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  spawnIn -= dt;
  if (spawnIn <= 0) {
    spawn();
    spawnIn = Math.max(1.35, 3 - score * 0.06);
    report();
  }
  for (const t of targets) t.y += (25 + Math.min(score, 30)) * dt;
  const safe = targets.filter((t) => t.y < 254);
  if (safe.length !== targets.length) {
    shields = Math.max(0, shields - (targets.length - safe.length));
    targets = safe;
    running = shields > 0;
    report();
  }
  paint();
  if (running) frame = requestAnimationFrame(tick);
}
$("answerForm").onsubmit = (e) => {
  e.preventDefault();
  if (!running) return;
  const input = $("answer");
  const hit = targets.findIndex((t) => t.answer === input.valueAsNumber);
  if (hit >= 0) {
    targets.splice(hit, 1);
    score++;
    report();
    paint();
  } else
    $("result").textContent =
      "Try another sum · Score " + score + " · Shields " + shields;
  input.value = "";
  input.focus();
};
$("go").onclick = () => {
  cancelAnimationFrame(frame);
  targets = [];
  score = 0;
  shields = 3;
  spawnIn = 0;
  running = true;
  last = performance.now();
  $("answer").value = "";
  $("answer").focus();
  report();
  frame = requestAnimationFrame(tick);
};
paint();
report();

```

## Trace the result

The falling card stores both its label and its numeric answer. Remove exactly one matching card per correct submission, even if two sums have the same total.

## Check your build

Start, answer a falling sum and check the score. Let three targets land to end the round. Restart and verify score and shields reset.

## Make it yours

Add a practice mode that slows the fall while preserving the scoring rules.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
