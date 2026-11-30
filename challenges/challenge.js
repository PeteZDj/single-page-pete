import { challenges } from "./catalog.js";
import { companion } from "../build/companion.js";
import { historyFor, recordSubmission } from "./submissions.js";
import { exercises } from "../studio/exercises.js";
import { buildDocument } from "../studio/preview.js";
import { makeStarter } from "../studio/starter.js";
import { execute } from "../build/checks.js";
import { read, save } from "../build/state.js";
import {
  editorEssentials,
  editorCompletion,
} from "../studio/editor-essentials.js";

const get = (id) => document.getElementById(id);
async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(
      "The challenge files could not be loaded. Refresh to try again.",
    );
  return response.text();
}
async function openChallenge() {
  const day = Number(new URLSearchParams(location.search).get("day") || 1);
  const challenge = challenges.find((c) => c.day === day);
  if (!challenge)
    throw new Error(
      "There is no challenge for this day. Choose one from Challenges.",
    );
  const lessons = JSON.parse(await fetchText("../studio/lessons.json")),
    lesson = lessons[day - 1];
  const url = "../days/" + lesson.path + "/index.html";
  const finished = (await fetchText(url)).replace(/\r\n/g, "\n"),
    exercise = exercises[day - 1];
  const starter = makeStarter(finished, exercise),
    draftKey = "challenge:draft:" + day;
  get("title").textContent = challenge.title;
  document.title = challenge.title + " · Single Page Pete";
  get("meta").textContent =
    "CHALLENGE " + String(day).padStart(3, "0") + " / " + challenge.level;
  get("demo").href = url;
  get("demo").hidden = false;
  get("prompt").textContent = challenge.brief;
  get("example").textContent = challenge.example;
  for (const rule of challenge.rules) {
    const li = document.createElement("li");
    li.textContent = rule;
    get("requirements").append(li);
  }
  get("workspace").hidden = false;
  get("loading").hidden = true;
  const draft = read(draftKey);
  get("source").value = draft ?? starter.code;
  const editor = CodeMirror.fromTextArea(get("source"), {
    mode: "htmlmixed",
    lineNumbers: true,
    matchBrackets: true,
    lineWrapping: true,
    indentUnit: 2,
    tabSize: 2,
    screenReaderLabel: "Challenge source code",
    extraKeys: { Esc: () => get("run").focus() },
  });
  editorEssentials(editor, get("format"), get("saved"));
  editorCompletion(
    editor,
    get("autocomplete"),
    read("autocomplete", false),
    (v) => save("autocomplete", v),
  );
  get("saved").textContent = draft === null ? "Starter code" : "Draft restored";
  function locate(focus = false) {
    // The line before the exercise anchor usually survives the learner's edit.
    const before = starter.code.split("\n")[starter.line - 1]?.trim(),
      lines = editor.getValue().split("\n");
    const line =
      lines[starter.line - 1]?.trim() === before
        ? starter.line
        : Math.max(0, lines.findIndex((s) => s.trim() === before) + 1);
    editor.setCursor(line, 0);
    const y = editor.charCoords({ line, ch: 0 }, "local").top;
    editor.scrollTo(
      null,
      Math.max(0, y - editor.getScrollInfo().clientHeight / 3),
    );
    if (focus) editor.focus();
  }
  requestAnimationFrame(() => locate());
  get("locate").onclick = () => locate(true);
  let pane = "brief",
    revision = 0,
    previewVersion = -1,
    timer;
  function preview() {
    if (previewVersion === revision) return;
    get("preview").querySelector("iframe").srcdoc = buildDocument(
      editor.getValue(),
      revision,
      {},
      null,
    );
    previewVersion = revision;
  }
  function showPane(name) {
    pane = name;
    for (const tab of document.querySelectorAll("[data-pane]")) {
      const selected = tab.dataset.pane === name;
      get(tab.dataset.pane).hidden = !selected;
      tab.setAttribute("aria-pressed", selected);
    }
    if (name === "preview") preview();
    if (name === "history") showHistory();
  }
  for (const tab of document.querySelectorAll("[data-pane]"))
    tab.onclick = () => showPane(tab.dataset.pane);
  function showHistory() {
    const records = historyFor(day);
    get("attempts").replaceChildren(
      ...records.map((record) => {
        const details = document.createElement("details"),
          summary = document.createElement("summary"),
          code = document.createElement("pre");
        summary.textContent =
          (record.accepted ? "Accepted" : "Needs work") +
          " · " +
          new Date(record.time).toLocaleString();
        code.textContent = record.source;
        const report = document.createElement("ul");
        for (const row of record.rows) {
          const li = document.createElement("li");
          li.textContent = (row.ok ? "Passed · " : "Failed · ") + row.label;
          report.append(li);
        }
        details.append(summary, report, code);
        return details;
      }),
    );
    if (!records.length)
      get("attempts").textContent = "Your first submission will appear here.";
  }
  editor.on("change", () => {
    revision++;
    get("saved").textContent = save(draftKey, editor.getValue())
      ? "Draft saved"
      : "Draft in this session";
    get("results").replaceChildren();
    get("verdict").textContent = "Code changed. Run tests again.";
    clearTimeout(timer);
    if (pane === "preview") timer = setTimeout(preview, 250);
  });
  async function check(submit) {
    if (get("run").disabled) return;
    const version = revision,
      source = editor.getValue();
    get("run").disabled = get("submit").disabled = true;
    get("results").replaceChildren();
    showPane("tests");
    get("verdict").textContent = "Running three checks…";
    // Each requirement receives a fresh sandbox so clicks and writes in one test cannot affect the next.
    const makeTest = Object.getPrototypeOf(async function () {}).constructor;
    const tests = [
      exercise.check,
      ...challenge.probes.map((probe) =>
        makeTest(
          "tools",
          "tools.assert('Review this requirement', await (" +
            probe.toString() +
            ")(tools));",
        ),
      ),
    ];
    const rows = [];
    try {
      for (const [i, test] of tests.entries()) {
        const { ok, error } = await execute(source, test);
        if (version !== revision) return;
        const label = challenge.rules[i];
        rows.push({ label, ok });
        const li = document.createElement("li");
        li.className = ok ? "passed" : "failed";
        li.textContent = (ok ? "Passed · " : "Failed · ") + label;
        if (!ok && error && error !== "Review this requirement") {
          const reason = document.createElement("small");
          reason.textContent = error;
          li.append(reason);
        }
        get("results").append(li);
      }
      const count = rows.filter((row) => row.ok).length,
        outcome = count + " of " + rows.length + " passed.";
      if (submit) {
        const { durable, xp } = recordSubmission(day, source, rows);
        get("verdict").textContent =
          (count === rows.length ? "Accepted! " : "Needs work. ") +
          outcome +
          (xp ? " +" + xp + " XP." : "") +
          (durable
            ? " Submission saved."
            : " Submission is available for this session.");
      } else
        get("verdict").textContent =
          outcome +
          (count === rows.length
            ? " Ready to submit."
            : " Review the failed requirements and try again.");
    } catch (error) {
      get("verdict").textContent = "Couldn’t finish testing. " + error.message;
    } finally {
      get("run").disabled = get("submit").disabled = false;
    }
  }
  const coach = companion(() => {
    const failed = get("results").querySelector(".failed");
    return failed ? failed.textContent + " " + lesson.hint : lesson.hint;
  }, [
    {
      label: "Find the edit in my code",
      run: () => {
        coach.open(false);
        locate(true);
      },
    },
    {
      label: "Test my current code",
      run: () => {
        coach.open(false);
        check(false);
      },
    },
  ]);
  get("run").onclick = () => check(false);
  get("submit").onclick = () => check(true);
}
openChallenge().catch((error) => {
  get("loading").hidden = false;
  get("loading").textContent = error.message;
});
