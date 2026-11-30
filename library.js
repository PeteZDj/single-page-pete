import { progress, solved } from "./studio/progress.js";

// The course map and the library read the same achievements on this device.
function showProgress() {
  const { count, next, xp, streak } = progress();
  const summary = document.getElementById("course-progress");
  const resume = document.getElementById("continue");
  summary.hidden = xp === 0;
  summary.textContent =
    count + "/100 lessons complete · " + xp + " XP · " + streak + "-day streak";
  if (count && location.protocol !== "file:") {
    resume.href = next ? "studio/?day=" + next : "#projects";
    resume.textContent = next
      ? "Continue with day " + next
      : "Revisit a lesson";
  }
  for (const card of document.querySelectorAll(".card[data-day]")) {
    const finished = solved(Number(card.dataset.day));
    const link = card.querySelector("footer a");
    link.textContent = finished ? "Practice again ✓" : "Open editor";
    card.classList.toggle("complete", finished);
  }
}
showProgress();
window.addEventListener("pageshow", showProgress);
window.addEventListener("storage", (e) => {
  if (!e.key || e.key.startsWith("spp-progress:")) showProgress();
});
