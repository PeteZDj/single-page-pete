import { assembleLines } from "./curriculum.js";

// Read-only projections of the learner's complete draft and the complete worked build.
export function fileView(steps, drafts) {
  const get = (id) => document.getElementById(id),
    file = get("file"),
    selector = get("file-source"),
    spotlight = get("spotlight");
  const reference = Object.fromEntries(steps.map((s) => [s.id, s.example]));
  let active = -1;
  function locate() {
    const line = file.querySelector("[data-current]");
    if (line)
      file.scrollTop +=
        line.getBoundingClientRect().top -
        file.getBoundingClientRect().top -
        file.clientHeight * 0.28;
  }
  function draw(index, center = false) {
    active = index;
    const step = steps[index],
      worked = selector.value === "worked";
    const lines = assembleLines(
      steps,
      worked ? reference : drafts,
      steps.length - 1,
      step.id,
    );
    file.replaceChildren(
      ...lines.map(({ text, owner }, i) => {
        const line = document.createElement("span");
        line.className = "file-line";
        line.dataset.number = i + 1;
        if (owner === step.id) {
          line.dataset.current = "";
          if (!worked && !drafts[owner]?.trim())
            line.classList.add("insert-here");
        }
        line.textContent = text + (i + 1 < lines.length ? "\n" : "");
        return line;
      }),
    );
    file.classList.toggle("lit", spotlight.checked);
    const first = file.querySelector("[data-current]")?.dataset.number;
    get("file-heading").textContent =
      "Step " + (index + 1) + " · " + step.title + (first ? " · Line " + first : "");
    if (center) locate();
  }
  selector.onchange = () => draw(active, true);
  spotlight.onchange = () => {
    file.classList.toggle("lit", spotlight.checked);
    if (spotlight.checked) locate();
  };
  get("locate-step").onclick = () => {
    spotlight.checked = true;
    file.classList.add("lit");
    locate();
  };
  return {
    draw,
    show(mode, index) {
      selector.value = mode;
      spotlight.checked = true;
      draw(index, true);
    },
  };
}
