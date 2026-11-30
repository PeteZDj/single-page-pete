import { milestone, milestones } from "./path.js";
import { makeSteps, assemble } from "./curriculum.js";
import { read, save, score, credit, finish, finished } from "./state.js";
import { companion } from "./companion.js";
import { runTest, structure, markupIssue } from "./checks.js";
import { fileView } from "./file-view.js";
import { buildDocument } from "../studio/preview.js";
import {
  editorEssentials,
  editorCompletion,
} from "../studio/editor-essentials.js";

const $ = (id) => document.getElementById(id);
const day = Number(new URLSearchParams(location.search).get("day") || 1);
async function load() {
  const project = milestone(day);
  if (!project)
    throw Error(
      "This day is outside the guided path. Choose a build from the learning path.",
    );
  async function fetchFile(path, format) {
    const response = await fetch(path);
    if (!response.ok) throw Error("Could not load the lesson files.");
    return response[format]();
  }
  const lessons = await fetchFile("../studio/lessons.json", "json"),
    folder = "../days/" + lessons[day - 1].path + "/";
  const source = await fetchFile(folder + "index.html", "text"),
    steps = makeSteps(project, source.replace(/\r/g, ""));
  const drafts = {},
    accepted = {};
  const key = (id) => "day:" + day + ":" + id;
  for (const s of steps) {
    const rec = read(key(s.id), {});
    drafts[s.id] = rec?.code || "";
    accepted[s.id] = rec?.proof || "";
    if (accepted[s.id] && !s.test && !structure(s, drafts[s.id]))
      accepted[s.id] = "";
  }
  // Bind a pass to the exact preceding code. Changing a prerequisite reopens its dependent steps.
  function proof(i) {
    let a = 2166136261,
      b = 5381;
    for (const s of steps.slice(0, i + 1))
      for (const c of JSON.stringify([s.id, drafts[s.id]])) {
        a = Math.imul(a ^ c.charCodeAt(0), 16777619);
        b = Math.imul(b, 33) ^ c.charCodeAt(0);
      }
    return (a >>> 0).toString(36) + "." + (b >>> 0).toString(36);
  }
  function frontier() {
    const i = steps.findIndex((s, n) => accepted[s.id] !== proof(n));
    return i < 0 ? steps.length : i;
  }
  let index = Math.min(frontier(), steps.length - 1),
    loading = false,
    version = 0,
    previewId = 0,
    previewFrame,
    typingTimer,
    idleTimer,
    waiting = false,
    checkJob = 0,
    view = "preview",
    doneView = false;
  const step = () => steps[index],
    assembleNow = () => assemble(steps, drafts, index);
  const fullFile = fileView(steps, drafts);
  function advice() {
    if (doneView)
      return (
        "You built " +
        project.title +
        ". Open the full file to revisit any step."
      );
    const s = step();
    if (index < frontier())
      return (
        "You’ve completed “" +
        s.title +
        "”. Find its lines in your file or continue to the next step."
      );
    if (!drafts[s.id].trim()) return s.task + " " + s.hint;
    if ($("feedback").classList.contains("incorrect"))
      return $("feedback").textContent;
    if (!s.test) {
      const issue = markupIssue(s, drafts[s.id]);
      if (issue) return issue + " " + s.hint;
    }
    return s.hint + " Choose Check my code to try your edit.";
  }
  function spotlight(mode) {
    coach.open(false);
    if (doneView) go(steps.length - 1);
    setView("file");
    fullFile.show(mode, index);
    $("file").focus({ preventScroll: true });
    if (matchMedia("(max-width: 720px)").matches)
      $("file-view").scrollIntoView({ block: "center" });
  }
  const coach = companion(advice, [
    { label: "Find my code in the file", run: () => spotlight("draft") },
    { label: "Compare with the worked file", run: () => spotlight("worked") },
    {
      label: "Check my code",
      available: () => !doneView && index >= frontier(),
      run: () => check(),
    },
  ]);
  const editor = CodeMirror.fromTextArea($("source"), {
    mode: "htmlmixed",
    lineNumbers: true,
    lineWrapping: true,
    matchBrackets: true,
    indentUnit: 2,
    tabSize: 2,
    screenReaderLabel: "Code for this step",
    extraKeys: {
      "Ctrl-Enter": () => check(),
      "Cmd-Enter": () => check(),
      Esc: () => $("check").focus(),
    },
  });
  editorCompletion(
    editor,
    $("autocomplete"),
    read("autocomplete", false),
    (value) => save("autocomplete", value),
  );
  editorEssentials(editor, $("format"), $("save-state"));
  $("project-title").textContent = project.title;
  document.title = project.title + " · Guided build";
  $("day-label").textContent =
    "DAY " + String(day).padStart(3, "0") + " / " + project.skill;
  $("project-goal").textContent = project.goal;
  $("goal-image").src = folder + "preview.png";
  $("demo-link").href = folder + "index.html";
  function stats() {
    const p = score();
    $("xp").textContent = p.xp + " XP";
    $("streak").textContent = p.streak + (p.streak === 1 ? " day" : " days");
    const n = frontier();
    $("meter").max = steps.length;
    $("meter").value = n;
    $("meter-label").textContent = n + " / " + steps.length + " steps";
  }
  function setView(name) {
    view = name;
    document.querySelector(".mini-browser").hidden = name !== "preview";
    for (const n of ["preview", "file", "goal"])
      $(n === "file" ? "file-view" : n).hidden = n !== name;
    document
      .querySelectorAll(".view-tabs button")
      .forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.view === name)),
      );
    if (name === "file") fullFile.draw(index, true);
  }
  document
    .querySelectorAll(".view-tabs button")
    .forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  function renderPreview() {
    clearTimeout(typingTimer);
    const html = assembleNow();
    if (view === "file") fullFile.draw(index);
    const frame = document.createElement("iframe");
    frame.title = "Your website";
    frame.setAttribute("sandbox", "allow-scripts allow-forms allow-downloads");
    previewFrame = frame;
    const run = ++previewId;
    frame.srcdoc = buildDocument(
      html,
      run,
      read(key("preview-storage"), {}),
      null,
      0,
      true,
    );
    $("frame").replaceChildren(frame);
    // Metadata-only stages leave the real document blank until body content is visible.
    $("empty-view").hidden =
      index >= steps.findIndex((s) => s.id === "heading") &&
      !!(drafts.heading || "").trim();
    const recognized = structure(steps[0], drafts.doctype || "");
    $("preview-message").textContent = recognized
      ? "HTML document recognized"
      : "Blank page";
    $("preview-detail").textContent = recognized
      ? index === 0
        ? "The doctype selects standards mode. Next, add the root element."
        : "Your document structure is taking shape. The first heading will appear here."
      : "Your first heading will appear here.";
    $("doctype-next").hidden = !(index === 0 && recognized && frontier() > 0);
    const match = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(html);
    $("preview-title").textContent = match ? match[1] : "index.html";
  }
  window.addEventListener("message", (e) => {
    const m = e.data;
    if (
      e.source !== previewFrame?.contentWindow ||
      m?.channel !== "spp-studio" ||
      m.runId !== previewId
    )
      return;
    if (m.type === "storage") save(key("preview-storage"), m.value);
    if (m.type === "activity") armIdle();
    if (m.type === "error")
      $("preview-title").textContent =
        "Script error · " + String(m.value).slice(0, 80);
  });
  let idleLine = null;
  function armIdle() {
    clearTimeout(idleTimer);
    if (idleLine) {
      editor.removeLineClass(idleLine, "background", "idle-line");
      idleLine = null;
    }
    $("work").classList.remove("needs-hint");
    if (
      doneView ||
      document.hidden ||
      waiting ||
      frontier() > index ||
      document.querySelector("dialog[open]")
    )
      return;
    idleTimer = setTimeout(() => {
      if (
        document.hidden ||
        doneView ||
        waiting ||
        frontier() > index ||
        document.querySelector("dialog[open]")
      )
        return;
      $("work").classList.add("needs-hint");
      $("hint").open = true;
      idleLine = editor.addLineClass(
        editor.getCursor().line,
        "background",
        "idle-line",
      );
      coach.speak(step().hint);
    }, 20000);
  }
  for (const name of ["pointerdown", "keydown", "input", "wheel"])
    document.addEventListener(name, armIdle, { passive: true });
  document.addEventListener("visibilitychange", armIdle);
  document
    .querySelectorAll("dialog")
    .forEach((d) => d.addEventListener("close", armIdle));
  function setFeedback(text, kind = "") {
    $("feedback").textContent = text;
    $("feedback").className = kind;
  }
  function buttons() {
    const ok = index < frontier();
    $("next").hidden = !ok;
    $("next").textContent =
      index === steps.length - 1 ? "Finish build →" : "Next step →";
    $("check").hidden = ok;
    $("check").disabled = waiting;
    $("back-step").disabled = index === 0;
  }
  function recognizeDoctype() {
    if (
      step().id === "doctype" &&
      index === frontier() &&
      structure(step(), drafts.doctype)
    )
      check();
  }
  function go(i) {
    doneView = false;
    $("finish").hidden = true;
    $("split").hidden = false;
    index = i;
    version++;
    checkJob++;
    waiting = false;
    loading = true;
    const s = step(),
      lang =
        s.lang ||
        (s.place === "script"
          ? "javascript"
          : s.place === "style"
            ? "css"
            : "htmlmixed");
    editor.setOption("mode", lang);
    editor.setValue(drafts[s.id]);
    editor.clearHistory();
    editor.setCursor(
      editor.lastLine(),
      editor.getLine(editor.lastLine()).length,
    );
    loading = false;
    $("step-title").textContent = s.title;
    $("task").textContent = s.task;
    $("hint-text").textContent = s.hint;
    $("hint").open = false;
    $("step-number").textContent =
      "STEP " + String(i + 1).padStart(2, "0") + " / " + steps.length;
    $("step-value").textContent = index < frontier() ? "✓ Checked" : "+5 XP";
    $("filename").textContent =
      lang === "css"
        ? "CSS · index.html"
        : lang === "javascript"
          ? "JavaScript · index.html"
          : "HTML · index.html";
    $("placement").textContent =
      s.within ||
      (s.place === "document"
        ? "At the top level of index.html"
        : "Inside " +
          ({
            lesson: '<div class="lesson">',
            gallery: '<div class="studies">',
            meters: '<div class="channels">',
          }[s.place] || "<" + s.place + ">"));
    $("save-state").textContent = drafts[s.id] ? "Draft restored" : "New step";
    setFeedback("");
    buttons();
    stats();
    recognizeDoctype();
    renderPreview();
    if (view === "file") fullFile.draw(index, true);
    coach.refresh();
    armIdle();
    requestAnimationFrame(() => editor.refresh());
  }
  editor.on("change", () => {
    if (loading) return;
    version++;
    checkJob++;
    waiting = false;
    drafts[step().id] = editor.getValue();
    $("save-state").textContent = save(key(step().id), {
      code: editor.getValue(),
      proof: accepted[step().id],
    })
      ? "Saved"
      : "Session only";
    setFeedback("");
    buttons();
    stats();
    $("step-value").textContent = index < frontier() ? "✓ Checked" : "+5 XP";
    clearTimeout(typingTimer);
    typingTimer = setTimeout(renderPreview, 250);
    recognizeDoctype();
    armIdle();
  });
  editor.on("cursorActivity", () => {
    const c = editor.getCursor();
    $("position").textContent = "Ln " + (c.line + 1) + ", Col " + (c.ch + 1);
  });
  async function check() {
    if (waiting || doneView || index < frontier()) return;
    clearTimeout(idleTimer);
    const s = step(),
      v = version,
      id = ++checkJob;
    if (!drafts[s.id].trim()) {
      setFeedback("Write the code for this step first.", "incorrect");
      coach.speak(step().hint);
      armIdle();
      return;
    }
    waiting = true;
    buttons();
    setFeedback("Checking your code…");
    let ok = true,
      why = "";
    try {
      if (!s.test) {
        why = markupIssue(s, drafts[s.id]);
        ok = !why;
      }
      if (ok && (s.test || index === steps.length - 1))
        ({ ok, error: why } = await runTest(
          assembleNow(),
          s,
          day,
          index === steps.length - 1,
        ));
    } catch (e) {
      ok = false;
      why = e.message;
    }
    if (id !== checkJob || v !== version) return;
    waiting = false;
    if (ok) {
      accepted[s.id] = proof(index);
      save(key(s.id), { code: drafts[s.id], proof: accepted[s.id] });
      const points = credit("step:" + day + ":" + s.id, 5);
      if (index === steps.length - 1) finish(day);
      const msg =
        s.id === "doctype"
          ? "Doctype recognized. " +
            (points ? "+5 XP. " : "") +
            "Continue to the html element."
          : points
            ? "Step complete · +5 XP"
            : "Step complete · already earned";
      setFeedback(msg, "correct");
      $("step-value").textContent = "✓ Checked";
      coach.speak(msg);
      stats();
    } else {
      const msg =
        (why && why !== "Current step"
          ? why.replace(/[.!?]$/, "") + ". "
          : "") + s.hint;
      setFeedback(msg, "incorrect");
      coach.speak(msg);
      armIdle();
    }
    buttons();
  }
  $("check").onclick = check;
  $("doctype-next").onclick = () => {
    if (index === 0 && frontier() > 0) go(1);
  };
  $("next").onclick = () =>
    index < steps.length - 1 ? go(index + 1) : celebrate();
  $("back-step").onclick = () => go(index - 1);
  $("run").onclick = () => {
    setView("preview");
    renderPreview();
  };
  $("example").onclick = () => {
    $("sample-note").textContent = step().hint;
    $("sample-code").textContent = step().example;
    $("sample").showModal();
  };
  $("outline-open").onclick = () => {
    const unlocked = frontier();
    $("step-list").replaceChildren(
      ...steps.map((s, i) => {
        const li = document.createElement("li"),
          b = document.createElement("button");
        b.disabled = i > unlocked;
        b.textContent = s.title + (i < unlocked ? "  ✓" : "");
        if (i === index) b.setAttribute("aria-current", "step");
        b.onclick = () => {
          $("outline").close();
          go(i);
        };
        li.append(b);
        return li;
      }),
    );
    $("outline").showModal();
  };
  function download() {
    const blob = new Blob([assemble(steps, drafts)], { type: "text/html" }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = lessons[day - 1].path + ".html";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  $("download").onclick = $("export").onclick = download;
  function celebrate() {
    clearTimeout(idleTimer);
    doneView = true;
    $("split").hidden = true;
    $("finish").hidden = false;
    $("finish-title").textContent = project.title + " is yours.";
    $("finish-message").textContent =
      steps.length +
      " coding steps complete. Your working website is ready to run as a single HTML file.";
    const next = milestones[milestones.indexOf(project) + 1];
    $("continue").href = next ? "?day=" + next.day : "../#projects";
    $("continue").textContent = next
      ? "Build " + next.title + " →"
      : "Back to the learning path →";
    coach.refresh();
    stats();
  }
  $("review").onclick = () => go(steps.length - 1);
  const divider = $("divider");
  function resize(value) {
    const n = Math.max(32, Math.min(68, value));
    $("split").style.setProperty("--split", n + "%");
    divider.setAttribute("aria-valuenow", String(Math.round(n)));
    editor.refresh();
    return n;
  }
  let dragging = false;
  resize(Number(read("split", 50)) || 50);
  divider.onpointerdown = (e) => {
    dragging = true;
    divider.setPointerCapture(e.pointerId);
  };
  divider.onpointermove = (e) => {
    if (dragging) {
      const r = $("split").getBoundingClientRect();
      resize((100 * (e.clientX - r.left)) / r.width);
    }
  };
  divider.onlostpointercapture = () => {
    dragging = false;
    save("split", Number(divider.getAttribute("aria-valuenow")));
  };
  divider.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      save(
        "split",
        resize(
          e.key === "Home"
            ? 32
            : e.key === "End"
              ? 68
              : Number(divider.getAttribute("aria-valuenow")) +
                (e.key === "ArrowLeft" ? -2 : 2),
        ),
      );
    }
  };
  go(index);
  if (new URLSearchParams(location.search).get("view") === "file")
    setView("file");
  else if (frontier() === steps.length && finished(day)) celebrate();
  window.addEventListener("storage", stats);
}
load().catch((e) => {
  $("project-title").textContent = "Build could not open";
  $("error").textContent = e.message;
  $("error").hidden = false;
});
