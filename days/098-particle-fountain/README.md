# Day 098 · Particle fountain

[Practice in the editor](https://petezdj.github.io/single-page-pete/studio/?day=98) · [Open the app](https://petezdj.github.io/single-page-pete/days/098-particle-fountain/) · [Read the illustrated lesson](https://petezdj.github.io/single-page-pete/days/098-particle-fountain/lesson.html) · [Recording script](VIDEO.md) · [Course index](../../README.md)

## Project brief

Animate a live particle system with emission, gravity and cleanup. The build is complete when you can demonstrate this check in the browser. **Start the fountain, raise the emission rate and look for a denser stream. Pause to freeze it.**

## Lesson overview

**Section 10 · Arcade and studio capstones.** Update positions using elapsed seconds and discard particles when their lifetime ends.

Work through the previous lesson or use its finished source as a reference. The complete working example is in [index.html](index.html). It includes the markup, styling and any interaction code in one file.

## Screenshots

![Particle fountain — desktop view](screenshots/desktop.webp)

![Particle fountain — phone layout](screenshots/mobile.webp)

![Particle fountain — project detail](screenshots/detail.webp)

## Build it

1. Create a new file called `index.html`. Add a doctype, an HTML element with language set to English, a head with a title and viewport meta tag, and a body with a main heading. Save and open it in the browser.
2. Build the project area inside the main element. Use the markup below as your starting point. Keep the IDs consistent wherever a control and its handler refer to each other.
3. Freeze the fountain and trace a single particle’s age, velocity and position.
4. Put the behavior in a script immediately before the closing body tag. Define the element lookup helper from the finished source, then implement the logic shown below.

### Project markup

```html
<label>
 Particles per second
 <input id="rate" max="100" min="6" step="1" type="range" value="42"/>
</label>
<button id="go">
 Start / pause
</button>
<canvas aria-label="Project drawing" height="320" id="canvas" width="600">
</canvas>
<output aria-live="polite" id="result">
</output>

```

### JavaScript walkthrough

Update positions using elapsed seconds and discard particles when their lifetime ends.

```js
const $ = id => document.getElementById(id);
// A fractional emission credit carries into the next frame. Dropping it would make a low emission rate depend heavily on frame rate.
const canvas = $("canvas");
const ctx = canvas.getContext("2d");
let particles = [],
  last = 0,
  credit = 0,
  running = false,
  frame;
// Rebuild the visible result from its data so all parts of the display describe the same state.
function draw(now) {
  const dt = Math.min((now - last) / 1000, 0.04);
  last = now;
  credit += dt * Number($("rate").value);
  while (credit >= 1) {
    particles.push({
      x: 300,
      y: 305,
      vx: (Math.random() - 0.5) * 180,
      vy: -230 - Math.random() * 150,
      age: 0,
    });
    credit--;
  }
  ctx.fillStyle = "#1f3046";
  ctx.fillRect(0, 0, 600, 320);
  for (const p of particles) {
    p.age += dt;
    p.vy += 220 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    ctx.fillStyle = p.age < 1 ? "#ffce7c" : "#79c9c2";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  particles = particles.filter((p) => p.y < 325 && p.age < 5);
  $("result").textContent = particles.length + " particles";
  frame = requestAnimationFrame(draw);
}
$("go").onclick = () => {
  running = !running;
  if (running) {
    last = performance.now();
    frame = requestAnimationFrame(draw);
  } else cancelAnimationFrame(frame);
};

```

## Trace the result

A fractional emission credit carries into the next frame. Dropping it would make a low emission rate depend heavily on frame rate.

## Check your build

Start the fountain, raise the emission rate and look for a denser stream. Pause to freeze it.

## Make it yours

Use particle age to fade its color before removal.

**AI practice.** Ask an assistant for a hint on that change. Predict its visible effect, edit the smallest relevant block, and rerun the original check before keeping the change.
