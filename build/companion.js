import { read, save } from "./state.js";
export const people = {
  milo: { name: "Milo", src: new URL("assets/milo.svg", import.meta.url).href },
  amara: {
    name: "Amara",
    src: new URL("assets/amara.svg", import.meta.url).href,
  },
  loop: {
    name: "Loop",
    src: new URL("../studio/assets/loop.png", import.meta.url).href,
  },
};
export function companion(advice, actions = []) {
  let selected = read("companion", "milo");
  if (!people[selected]) selected = "milo";
  const root = document.createElement("aside");
  root.className = "companion";
  root.setAttribute("aria-label", "Floating course coach");
  root.innerHTML =
    '<section class="companion-pop" hidden><header><strong></strong><button class="close-coach" aria-label="Close coach">×</button></header><p aria-live="polite"></p><fieldset><legend>Choose your coach</legend></fieldset></section><button class="coach-orb" aria-expanded="false"><img alt=""></button>';
  const tip = document.createElement("div");
  tip.className = "coach-tip";
  tip.hidden = true;
  const words = document.createElement("span"),
    dismiss = document.createElement("button");
  words.setAttribute("role", "status");
  dismiss.textContent = "×";
  dismiss.setAttribute("aria-label", "Dismiss advice");
  dismiss.onclick = () => {
    tip.hidden = true;
  };
  tip.append(words, dismiss);
  root.prepend(tip);
  let tipTimer;
  document.body.append(root);
  const pop = root.querySelector("section"),
    orb = root.querySelector(".coach-orb"),
    speech = root.querySelector("p");
  const portrait = new Image();
  portrait.alt = "";
  portrait.className = "coach-portrait";
  pop.querySelector("header").prepend(portrait);
  const actionsBox = document.createElement("div");
  actionsBox.className = "coach-actions";
  pop.querySelector("fieldset").before(actionsBox);
  const actionButtons = actions.map((action) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = action.label;
    button.onclick = () => action.run();
    actionsBox.append(button);
    return button;
  });
  function updateActions() {
    actions.forEach((action, i) => {
      actionButtons[i].hidden = action.available && !action.available();
    });
  }
  function render() {
    const p = people[selected];
    portrait.src = orb.querySelector("img").src = p.src;
    orb.setAttribute("aria-label", "Talk to " + p.name);
    root.querySelector("strong").textContent = p.name + " · Your coach";
    root
      .querySelectorAll("fieldset button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.key === selected)),
      );
  }
  function open(on = true) {
    tip.hidden = true;
    pop.hidden = !on;
    orb.setAttribute("aria-expanded", String(on));
    if (on) {
      speech.textContent = advice();
      updateActions();
    }
  }
  for (const [key, p] of Object.entries(people)) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.key = key;
    const img = new Image();
    img.src = p.src;
    img.alt = "";
    b.append(img, document.createTextNode(p.name));
    b.onclick = () => {
      selected = key;
      save("companion", key);
      render();
      window.dispatchEvent(new Event("coach-change"));
    };
    root.querySelector("fieldset").append(b);
  }
  orb.onclick = () => open(pop.hidden);
  root.querySelector(".close-coach").onclick = () => {
    open(false);
    orb.focus();
  };
  root.onkeydown = (e) => {
    if (e.key === "Escape") {
      open(false);
      orb.focus();
    }
  };
  render();
  return {
    open,
    speak(text) {
      speech.textContent = text;
      updateActions();
      if (!pop.hidden) return;
      words.textContent = text;
      tip.hidden = false;
      clearTimeout(tipTimer);
      tipTimer = setTimeout(() => {
        tip.hidden = true;
      }, 8500);
      orb.classList.remove("nudge");
      void orb.offsetWidth;
      orb.classList.add("nudge");
    },
    refresh() {
      tip.hidden = true;
      if (!pop.hidden) {
        speech.textContent = advice();
        updateActions();
      }
    },
  };
}
