import { buildDocument } from "../studio/preview.js";
import { exercises } from "../studio/exercises.js";

// Templates are inert while we inspect the learner's markup. Shells need an
// explicit closing tag because the assembler inserts later steps just before it.
function fragment(html) {
  const template = document.createElement("template");
  template.innerHTML = html;
  return template.content;
}
const shells = {
  html: "html",
  head: "head",
  body: "body",
  main: "main",
  header: "header",
  style: "style",
  script: "script",
  lesson: "div",
  gallery: "div",
  meters: "div",
};
function elementIssue(want, node) {
  const tag = want.localName;
  if (node?.localName !== tag) return "Add a <" + tag + "> element here.";
  for (const attr of want.attributes) {
    const name = attr.name,
      value = attr.value;
    let ok;
    if (name === "class")
      ok = [...want.classList].every((c) => node.classList.contains(c));
    else if (name === "style")
      ok = [...want.style].every(
        (k) =>
          want.style.getPropertyValue(k).trim() ===
          node.style.getPropertyValue(k).trim(),
      );
    else if (name === "aria-label") ok = !!node.getAttribute(name)?.trim();
    else if (name === "required") ok = node.hasAttribute(name);
    else if (tag === "input" && name === "type") ok = node.type === value;
    else if (tag === "input" && node.type === "color" && name === "value")
      ok = node.value === value.toLowerCase();
    else ok = node.getAttribute(name) === value;
    if (!ok)
      return name === "aria-label"
        ? "Give <" + tag + "> a descriptive aria-label."
        : "Check " +
            name +
            " on <" +
            tag +
            ">. This step needs " +
            attr.name +
            '="' +
            value +
            '".';
  }
  if (
    !want.children.length &&
    want.textContent.trim() &&
    !node.textContent.trim()
  )
    return "Write some text inside <" + tag + ">.";
  if (tag === "label" && !node.textContent.trim())
    return "Add visible text to the label so the control has a name.";
  let cursor = 0;
  for (const child of want.children) {
    const remaining = [...node.children].slice(cursor);
    const next = remaining.find((el) => el.localName === child.localName);
    if (!next) return "Inside <" + tag + ">, add <" + child.localName + ">.";
    const problem = elementIssue(child, next);
    if (problem) return problem;
    cursor = [...node.children].indexOf(next) + 1;
  }
  return "";
}
const requiredEndTags = new Set(
  "title h1 h2 a section label figure output canvas button div form progress".split(
    " ",
  ),
);
export function markupIssue(step, src) {
  const raw = src.trim();
  if (step.id === "doctype")
    return /^<!doctype\s+html\s*>$/i.test(raw)
      ? ""
      : "Write <!doctype html>, including the closing >.";
  const shell = shells[step.id];
  if (shell) {
    const match = new RegExp(
      "^<" +
        shell +
        "(?=[\\s>])((?:[^>\"']|\"[^\"]*\"|'[^']*')*)>\\s*</" +
        shell +
        "\\s*>$",
      "i",
    ).exec(raw);
    if (!match)
      return (
        "This step needs an empty <" +
        shell +
        "> with its closing </" +
        shell +
        ">. Later steps fill it in."
      );
    const attributes = fragment("<i" + match[1] + "></i>").firstElementChild;
    if (shell === "html" && attributes.lang.toLowerCase() !== "en")
      return 'Set lang="en" on the opening <html> tag.';
    if (shell === "div") {
      const cls = { lesson: "lesson", gallery: "studies", meters: "channels" }[
        step.id
      ];
      if (!attributes.classList.contains(cls))
        return 'Set class="' + cls + '" on the opening <div>.';
    }
    return "";
  }
  const model = fragment(step.example),
    learner = fragment(raw);
  // These elements always require an end tag. A browser otherwise repairs the
  // fragment and makes unfinished code look correct in the isolated preview.
  const stack = [];
  for (const token of raw.matchAll(
    /<!--[\s\S]*?(?:-->|$)|<(\/?)([a-z][\w:-]*)\b(?:[^<>"']|"[^"]*"|'[^']*')*>/gi,
  )) {
    const tag = token[2]?.toLowerCase();
    if (!requiredEndTags.has(tag)) continue;
    if (stack.at(-1) === "title" && !(tag === "title" && token[1])) continue;
    if (!token[1]) stack.push(tag);
    else if (stack.at(-1) === tag) stack.pop();
    else
      return (
        "Check the closing </" + tag + "> and the order of the nested tags."
      );
  }
  if (stack.length)
    return "Close <" + stack.at(-1) + "> with </" + stack.at(-1) + ">.";
  // Both wrapping a control in a label and linking a separate label with "for"
  // provide the same accessible name. Normalize only this detached comparison.
  for (const label of learner.querySelectorAll("label[for]")) {
    const target = learner.getElementById(label.htmlFor);
    if (
      target &&
      !label.contains(target) &&
      target.matches("input,select,textarea")
    )
      label.append(target);
  }
  if (
    [...learner.childNodes].some(
      (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim(),
    )
  )
    return "Put the text inside the requested element.";
  if (model.children.length !== learner.children.length)
    return (
      "This edit should contain " +
      [...model.children]
        .map((el) => "<" + el.localName + ">")
        .join(" followed by ") +
      "."
    );
  for (const [i, el] of [...model.children].entries()) {
    const issue = elementIssue(el, learner.children[i]);
    if (issue) return issue;
  }
  if (step.place === "meters") {
    const name = model.querySelector("figcaption").textContent.trim();
    if (
      learner.querySelector("figcaption").textContent.trim().toLowerCase() !==
      name.toLowerCase()
    )
      return "Name this channel " + name + " in its caption.";
  }
  return "";
}
export function structure(step, src) {
  return markupIssue(step, src) === "";
}
let job = 0;
export async function runTest(source, step, day, final) {
  // Only instructor-authored expressions become test functions. Learner code
  // executes in the opaque preview frame with the same restrictions as the studio.
  if (step.test) {
    const cases = [
      { test: step.test, label: "Current step" },
      ...(step.cases || []),
    ];
    for (const scenario of cases) {
      const code =
        "const {get,all,style,result,tap,enter,assert,wait,equalColumns,fillsParent}=tools;assert(" +
        JSON.stringify(scenario.label) +
        ",Boolean(" +
        scenario.test +
        "));";
      const test = Object.getPrototypeOf(async function () {}).constructor(
        "tools",
        code,
      );
      const result = await execute(source, test, scenario.storage);
      if (!result.ok) return result;
    }
    if (!final) return { ok: true, error: "" };
  }
  return execute(source, exercises[day - 1].check);
}
export function execute(source, test, storage = {}) {
  const frame = document.createElement("iframe");
  frame.className = "test-frame";
  frame.title = "Checking your code";
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.setAttribute("sandbox", "allow-scripts allow-forms");
  const id = ++job;
  return new Promise((resolve) => {
    let error = "";
    const end = (value) => {
      clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
      resolve(value);
    };
    function receive(event) {
      const m = event.data;
      if (
        event.source !== frame.contentWindow ||
        m?.channel !== "spp-studio" ||
        m.runId !== id
      )
        return;
      if (m.type === "error") error = String(m.value);
      if (m.type === "checks") {
        const fail = m.value.find((row) => !row.passed);
        end({
          ok: !error && !fail && m.value.length > 0,
          error: error || fail?.label || "",
        });
      }
    }
    window.addEventListener("message", receive);
    const timer = setTimeout(
      () =>
        end({
          ok: false,
          error: "The check timed out. Run it again after reviewing the code.",
        }),
      6000,
    );
    // Establish the host's viewport before navigating to the learner's document.
    document.body.append(frame);
    frame.getBoundingClientRect();
    frame.srcdoc = buildDocument(source, id, storage, test);
  });
}
