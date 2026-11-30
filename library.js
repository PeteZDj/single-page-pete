import { milestones } from "./build/path.js";
import { mountLibrary } from "./challenges/library.js";
import { score, finished, stepCount, read, save } from "./build/state.js";
import { daily, checkedIn } from "./build/daily.js";
import { companion, people } from "./build/companion.js";
const get = (id) => document.getElementById(id);
const guide = companion(() =>
  checkedIn()
    ? "Open a build and check one step at a time. Your code and earned steps are saved on this browser."
    : "Try today’s three review questions, or open a build to start writing code.",
);
const startDaily = daily(get("daily"), refresh);
get("daily-start").onclick = get("daily-nav").onclick = startDaily;
get("hero-coach").onclick =
  get("choose").onclick =
  get("coach-nav").onclick =
    () => guide.open();
const thumb = get("thumb-style");
let previous = "website";
try {
  previous = localStorage.getItem("spp-thumbnail-view") || previous;
} catch {}
thumb.value = read("thumbnail", previous) === "art" ? "art" : "website";
thumb.onchange = () => {
  save("thumbnail", thumb.value);
  refresh();
};
const lessons = await (await fetch("studio/lessons.json")).json();
mountLibrary(lessons);
function refresh() {
  const { xp, streak } = score(),
    done = milestones.filter((m) => finished(m.day)).length;
  get("xp").textContent = xp;
  get("streak").textContent = streak;
  get("completion").textContent = done + " of 11 builds complete";
  get("path-meter").value = done;
  const next = milestones.find((m) => !finished(m.day));
  get("resume").href = next ? "build/?day=" + next.day : "#path-list";
  get("resume").textContent = next
    ? (stepCount(next.day)
        ? "Resume day "
        : next.day === 1
          ? "Start day "
          : "Build day ") +
      next.day +
      " →"
    : "Revisit your builds →";
  get("daily-start").textContent = checkedIn()
    ? "Practice again · checked in"
    : "Start check-in · 10 XP";
  const p = people[read("companion", "milo")] || people.milo;
  get("rail-avatar").src = p.src;
  get("hero-avatar").src = p.src;
  get("hero-coach").setAttribute(
    "aria-label",
    "Open " + p.name + "’s coaching panel",
  );
  get("rail-name").textContent = p.name + " · Your coach";
  get("path-list").replaceChildren(
    ...milestones.map((m, i) => {
      const li = document.createElement("li"),
        link = document.createElement("a");
      link.href = "build/?day=" + m.day;
      const active = m === next,
        done = finished(m.day),
        n = stepCount(m.day);
      li.className = done ? "done" : active ? "current" : "";
      link.innerHTML =
        '<span class="path-node"><i class="icon" aria-hidden="true">' +
        (done ? "check" : active ? "play_arrow" : "code") +
        '</i></span><span class="path-copy"><small class="overline">DAY ' +
        String(m.day).padStart(3, "0") +
        " · " +
        m.skill +
        "</small><strong>" +
        m.title +
        "</strong><span>" +
        m.goal +
        "</span><b>" +
        (done
          ? "Revisit build"
          : n
            ? "Resume · " + n + " steps earned"
            : "Start build") +
        ' →</b></span><img alt="" loading="lazy">';
      link.querySelector("img").src =
        "days/" +
        lessons[m.day - 1].path +
        (thumb.value === "art" ? "/cover.png" : "/preview.png");
      li.append(link);
      return li;
    }),
  );
}
refresh();
window.addEventListener("pageshow", refresh);
window.addEventListener("storage", refresh);
window.addEventListener("coach-change", refresh);
