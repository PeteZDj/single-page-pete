import { challenges } from "./catalog.js";
import { challengeProgress } from "./submissions.js";

export function mountLibrary(lessons) {
  const get = (id) => document.getElementById(id);
  const sections = {
    projects: get("path-view"),
    challenges: get("challenges"),
    websites: get("websites"),
  };
  const nav = [...document.querySelectorAll(".side-nav nav a")];
  for (const challenge of challenges) {
    const lesson = lessons[challenge.day - 1],
      url = "days/" + lesson.path + "/index.html";
    const site = document.createElement("a");
    site.className = "website-card";
    site.href = url;
    const image = document.createElement("img");
    image.src = "days/" + lesson.path + "/preview.png";
    image.alt = "";
    image.loading = "lazy";
    const title = document.createElement("strong");
    title.textContent = lesson.title;
    const action = document.createElement("span");
    action.textContent = "Open website ↗";
    site.append(image, title, action);
    get("website-list").append(site);
    const li = document.createElement("li"),
      link = document.createElement("a");
    link.href = url;
    link.textContent = lesson.title;
    li.append(link);
    get("website-shortcuts").append(li);
  }
  function update() {
    const progress = challengeProgress();
    let solved = 0;
    const rows = challenges.map((c) => {
      const accepted = progress.solved.has(c.day);
      if (accepted) solved++;
      const li = document.createElement("li"),
        link = document.createElement("a");
      link.href = "challenges/?day=" + c.day;
      const number = document.createElement("span");
      number.className = "challenge-number";
      number.textContent = String(c.day).padStart(3, "0");
      const text = document.createElement("span"),
        title = document.createElement("strong"),
        meta = document.createElement("small");
      title.textContent = c.title;
      meta.textContent = c.level + " · " + lessons[c.day - 1].title;
      text.append(title, meta);
      const status = document.createElement("span");
      status.className = "challenge-status" + (accepted ? " solved" : "");
      status.textContent = accepted
        ? "Solved ✓"
        : progress.attempted.has(c.day)
          ? "Try again →"
          : "Solve →";
      link.append(number, text, status);
      li.append(link);
      return li;
    });
    get("challenge-list").replaceChildren(...rows);
    get("solved-count").textContent = solved + " of " + rows.length + " solved";
  }
  function route() {
    const hash = location.hash.slice(1);
    const current = Object.hasOwn(sections, hash) ? hash : "projects";
    for (const [name, section] of Object.entries(sections))
      section.hidden = name !== current;
    for (const a of nav) {
      const active = a.hash === "#" + current;
      a.classList.toggle("selected", active);
      if (active) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    get("website-shortcuts").hidden = current !== "websites";
    document.title =
      {
        projects: "Learning path",
        challenges: "Challenges",
        websites: "Websites",
      }[current] + " · Single Page Pete";
    if (hash !== "path-list") window.scrollTo(0, 0);
  }
  window.addEventListener("pageshow", update);
  window.addEventListener("storage", update);
  window.addEventListener("hashchange", route);
  update();
  route();
}
