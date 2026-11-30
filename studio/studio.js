import { exercises } from "./exercises.js";
import { buildDocument } from "./preview.js";

const byId = (id) => document.getElementById(id);
const day = Number(new URLSearchParams(location.search).get("day") || 1);
const draftKey = "spp-studio:draft:" + day;
const previewKey = "spp-studio:storage:" + day;
let editor,
  exercise,
  finished,
  starter,
  targetLine,
  activeFrame,
  runId = 0,
  timer;
let checking = false,
  errors = [],
  previewData = {},
  revision = 0,
  checkedRevision;
function read(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function showReports(rows) {
  byId("reports").replaceChildren(
    ...rows.map(({ label, passed }) => {
      const li = document.createElement("li");
      li.className = passed ? "pass" : "fail";
      li.textContent = (passed ? "Passed · " : "Check again · ") + label;
      return li;
    }),
  );
}
function clearResults(message) {
  byId("summary").textContent = message;
  byId("reports").replaceChildren();
  byId("next").hidden = true;
}
function stopCheck() {
  clearTimeout(timer);
  checking = false;
  byId("check").disabled = false;
}
function startFrame(test = false) {
  stopCheck();
  const id = ++runId;
  errors = [];
  checking = test;
  const frame = document.createElement("iframe");
  frame.title = test ? "Exercise check preview" : "Your running website";
  frame.setAttribute("sandbox", "allow-scripts allow-forms allow-downloads");
  activeFrame = frame;
  frame.srcdoc = buildDocument(
    editor.getValue(),
    id,
    test ? {} : previewData,
    test ? exercise.check : null,
  );
  frame.onload = () => {
    if (id === runId && !checking && !errors.length)
      byId("preview-state").textContent = "Up to date";
  };
  byId("screen").replaceChildren(frame);
  byId("preview-state").textContent = test ? "Checking…" : "Running…";
  if (test) {
    checkedRevision = revision;
    byId("check").disabled = true;
    clearResults("Running your exercise on a fresh page…");
    timer = setTimeout(() => {
      if (id !== runId || !checking) return;
      stopCheck();
      clearResults("The checks timed out. Check the script, then run again.");
      startFrame();
    }, 8000);
  }
}
window.addEventListener("message", (event) => {
  const message = event.data;
  if (
    event.source !== activeFrame?.contentWindow ||
    message?.channel !== "spp-studio" ||
    message.runId !== runId
  )
    return;
  if (
    message.type === "storage" &&
    !checking &&
    message.value &&
    typeof message.value === "object"
  ) {
    previewData = message.value;
    write(previewKey, JSON.stringify(previewData));
  }
  if (message.type === "error") {
    errors.push(String(message.value).slice(0, 400));
    byId("preview-state").textContent = "Script error";
    if (!checking) {
      clearResults("The preview reported a script error.");
      showReports([{ label: errors.at(-1), passed: false }]);
    }
  }
  if (message.type === "checks" && checking && Array.isArray(message.value)) {
    const rows = [
      ...message.value,
      ...errors.map((label) => ({ label, passed: false })),
    ];
    const passed = rows.filter((row) => row.passed).length;
    stopCheck();
    startFrame(); // Return a fresh interactive preview; synthetic test interaction never changes the draft's saved app state.
    if (checkedRevision !== revision) {
      clearResults("Code changed. Run checks again.");
      return;
    }
    showReports(rows);
    byId("summary").textContent =
      passed + " of " + rows.length + " checks passed.";
    byId("next").hidden = !rows.length || passed !== rows.length;
  }
});

async function fetchText(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error("Could not load " + path);
  return res.text();
}
function locate(focus = true) {
  editor.setCursor({ line: Math.min(targetLine, editor.lastLine()), ch: 0 });
  editor.scrollIntoView(editor.getCursor(), 90);
  if (focus) editor.focus();
}
function openReference() {
  byId("reference-code").textContent = finished;
  byId("reference").showModal();
  const before = document.createElement("span");
  const line = document.createElement("mark");
  const lines = finished.split("\n");
  before.textContent = lines.slice(0, targetLine).join("\n") + "\n";
  line.textContent = lines[targetLine] || "";
  byId("reference-code").replaceChildren(
    before,
    line,
    document.createTextNode("\n" + lines.slice(targetLine + 1).join("\n")),
  );
  line.scrollIntoView({ block: "center" });
}
async function init() {
  if (!Number.isInteger(day) || day < 1 || day > 100)
    throw new Error("Choose a day from 1 to 100 in the course library.");
  const lessons = JSON.parse(await fetchText("lessons.json"));
  const lesson = lessons[day - 1];
  exercise = exercises[day - 1];
  const folder = "../days/" + lesson.path + "/";
  finished = (await fetchText(folder + "index.html")).replace(/\r\n/g, "\n");
  const pattern = exercise.target.startsWith("REGEX:")
    ? new RegExp(exercise.target.slice(6))
    : exercise.target;
  const position =
    typeof pattern === "string"
      ? finished.indexOf(pattern)
      : finished.search(pattern);
  if (position < 0)
    throw new Error(
      "The exercise starter needs to be updated for this lesson.",
    );
  targetLine = finished.slice(0, position).split("\n").length - 1;
  starter = finished.replace(pattern, () => exercise.starter);
  const select = byId("day");
  lessons.forEach((entry, i) =>
    select.add(
      new Option(String(i + 1).padStart(3, "0") + " · " + entry.title, i + 1),
    ),
  );
  select.value = String(day);
  select.disabled = false;
  select.onchange = () => location.assign("?day=" + select.value);
  document.title = lesson.title + " · Single Page Pete studio";
  byId("title").textContent = lesson.title;
  byId("section").textContent =
    "Day " + String(day).padStart(3, "0") + " / " + lesson.section;
  for (const key of ["goal", "manual", "hint"])
    byId(key).textContent = lesson[key];
  byId("task").textContent = exercise.task;
  byId("goal-image").src = folder + "preview.webp";
  for (const step of lesson.steps) {
    const li = document.createElement("li");
    li.textContent = step;
    byId("steps").append(li);
  }
  for (const [id, href] of [
    ["notes", folder + "lesson.html"],
    ["demo", folder + "index.html"],
    ["tutorial", folder + "lesson.html"],
  ]) {
    byId(id).href = href;
    byId(id).hidden = false;
  }
  byId("next").href =
    day === 100 ? "../index.html#projects" : "?day=" + (day + 1);
  if (day === 100) byId("next").textContent = "Back to the course";
  byId("workspace").hidden = false;
  try {
    previewData = JSON.parse(read(previewKey)) || {};
  } catch {
    previewData = {};
  }
  const saved = read(draftKey);
  byId("source").value = saved ?? starter;
  editor = CodeMirror.fromTextArea(byId("source"), {
    mode: "text/html",
    lineNumbers: true,
    lineWrapping: true,
    matchBrackets: true,
    indentUnit: 2,
    screenReaderLabel: "Edit project HTML",
    extraKeys: {
      "Ctrl-Enter": () => startFrame(),
      "Cmd-Enter": () => startFrame(),
      Esc: () => byId("solution").focus(),
    },
  });
  byId("saved").textContent =
    saved === null ? "Starter code" : "Draft restored";
  editor.addLineClass(targetLine, "background", "exercise-line");
  locate(false);
  editor.on("change", () => {
    revision++;
    byId("saved").textContent = write(draftKey, editor.getValue())
      ? "Saved on this device"
      : "Session only";
    if (checking) {
      stopCheck();
      activeFrame.remove();
      activeFrame = null;
    }
    byId("preview-state").textContent = "Edits to run";
    clearResults("Run checks for this version.");
  });
  byId("run").onclick = () => startFrame();
  byId("check").onclick = () => startFrame(true);
  byId("locate").onclick = () => locate();
  byId("solution").onclick = openReference;
  byId("close-solution").onclick = () => byId("reference").close();
  byId("reset").onclick = () => {
    byId("confirm-reset").returnValue = "";
    byId("confirm-reset").showModal();
  };
  byId("confirm-reset").onclose = () => {
    if (byId("confirm-reset").returnValue !== "reset") return;
    editor.setValue(starter);
    locate(false);
    startFrame();
  };
  byId("download").onclick = () => {
    const url = URL.createObjectURL(
      new Blob([editor.getValue()], { type: "text/html" }),
    );
    const link = document.createElement("a");
    link.download = lesson.path + ".html";
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };
  startFrame();
}
init().catch((error) => {
  byId("workspace").hidden = true;
  byId("title").textContent = "Lesson could not open";
  byId("load-error").hidden = false;
  byId("load-error").textContent =
    location.protocol === "file:"
      ? "Open the published course or serve this folder with a local HTTP server."
      : error.message;
});
