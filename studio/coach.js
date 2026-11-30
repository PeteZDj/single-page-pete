import { complete, progress, reward, solved } from "./progress.js";
import { enablePractice } from "./practice.js";

export function createCoach(lessons, day, exercise) {
  const get = (id) => document.getElementById(id);
  const lesson = lessons[day - 1];
  const units = new Map();
  lessons.forEach((entry, index) => {
    if (!units.has(entry.section)) units.set(entry.section, []);
    units.get(entry.section).push(index + 1);
  });
  const unit = units.get(lesson.section);
  const map = get("map");
  const message = get("coach-speech");
  const hint = get("ask");
  let showingHint = false;
  function say(title, text) {
    get("coach-title").textContent = title;
    message.textContent = text;
    message.hidden = !text;
  }
  function hintState(open) {
    showingHint = open;
    hint.setAttribute("aria-expanded", String(open));
    hint.lastChild.textContent = open ? " Hide hint" : " Ask for a hint";
  }
  hint.onclick = () => {
    hintState(!showingHint);
    if (showingHint) say("Here’s a clue.", lesson.hint);
    else say("Your turn.", "");
  };
  function drawMap() {
    const list = get("map-units");
    list.replaceChildren();
    for (const [name, numbers] of units) {
      const group = document.createElement("details");
      group.open = name === lesson.section;
      const header = document.createElement("summary");
      header.textContent =
        name + " · " + numbers.filter(solved).length + "/" + numbers.length;
      const links = document.createElement("ol");
      for (const n of numbers) {
        const link = document.createElement("a");
        link.href = "?day=" + n;
        link.textContent =
          String(n).padStart(2, "0") +
          " · " +
          lessons[n - 1].title +
          (solved(n) ? " ✓" : "");
        if (solved(n)) link.className = "finished";
        if (n === day) link.setAttribute("aria-current", "page");
        const li = document.createElement("li");
        li.append(link);
        links.append(li);
      }
      group.append(header, links);
      list.append(group);
    }
  }
  function render() {
    const p = progress();
    get("xp").textContent = p.xp + " XP";
    get("streak").textContent = p.streak + (p.streak === 1 ? " day" : " days");
    get("map-stats").textContent =
      p.count +
      " of 100 lessons complete · " +
      p.xp +
      " XP · " +
      p.streak +
      "-day streak";
    get("unit-count").textContent =
      "Unit progress · " + unit.filter(solved).length + "/" + unit.length;
    get("segments").replaceChildren(
      ...unit.map((n) => {
        const segment = document.createElement("i");
        segment.className = solved(n) ? "done" : n === day ? "here" : "";
        return segment;
      }),
    );
    get("reward").lastChild.textContent = solved(day)
      ? " Earned"
      : " " + reward + " XP";
    if (map.open) drawMap();
  }
  for (const id of ["open-map", "path"]) {
    get(id).disabled = false;
    get(id).onclick = () => {
      drawMap();
      map.showModal();
    };
  }
  get("crumb").textContent = "Day " + String(day).padStart(2, "0");
  enablePractice(
    [...units.keys()].indexOf(lesson.section) + 1,
    lesson.section,
    render,
  );
  if (solved(day))
    say(
      "Welcome back.",
      "You’ve earned this lesson’s XP. Solve it again for today’s practice.",
    );
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key.startsWith("spp-progress:")) render();
  });
  render();
  return {
    result(rows) {
      hintState(false);
      const problem = rows.find((row) => !row.passed);
      if (!rows.length || problem) {
        say(
          "Let’s try that again.",
          problem
            ? "Check this part: " +
                problem.label +
                ". Use Find the edit or ask me for a hint."
            : exercise.task,
        );
        return;
      }
      const first = complete(day);
      render();
      say(
        first ? "You did it!" : "Practice complete.",
        first
          ? "+" +
              reward +
              " XP. " +
              (unit.every(solved)
                ? "You finished this entire unit!"
                : "Your learning path now shows this lesson as complete.")
          : "Your solution passes again. Today’s practice is recorded.",
      );
      document.body.classList.add("completed", "celebrate");
      setTimeout(() => document.body.classList.remove("celebrate"), 1250);
    },
  };
}
