import { buildDocument } from "../studio/preview.js";
import { exercises } from "../studio/exercises.js";

// Validate structure in inert template fragments. The shell checks use explicit
// tags because HTML parsers silently supply a missing head or body.
function elementsMatch(want, node) {
  if (!node || want.localName !== node.localName) return false;
  for (const attr of want.attributes) {
    if (attr.name === "class") {
      if (![...want.classList].every((c) => node.classList.contains(c)))
        return false;
    } else if (attr.name === "style") {
      if (
        [...want.style].some(
          (k) =>
            want.style.getPropertyValue(k).trim() !==
            node.style.getPropertyValue(k).trim(),
        )
      )
        return false;
    } else if (attr.name === "aria-label") {
      if (!node.getAttribute(attr.name)?.trim()) return false;
    } else if (node.getAttribute(attr.name) !== attr.value) return false;
  }
  if (
    !want.children.length &&
    want.textContent.trim() &&
    !node.textContent.trim()
  )
    return false;
  let cursor = 0;
  for (const child of want.children) {
    while (
      cursor < node.children.length &&
      !elementsMatch(child, node.children[cursor])
    )
      cursor++;
    if (cursor === node.children.length) return false;
    cursor++;
  }
  return true;
}
export function structure(step, src) {
  const raw = src.trim();
  if (step.id === "doctype") return /^<!doctype\s+html\s*>$/i.test(raw);
  if (
    ["html", "head", "body", "main", "style", "script", "lesson"].includes(
      step.id,
    )
  ) {
    const tag = step.id === "lesson" ? "div" : step.id;
    const match = new RegExp(
      "^<" + tag + "\\b([^>]*)>\\s*</" + tag + "\\s*>$",
      "i",
    ).exec(raw);
    if (!match) return false;
    if (tag === "html")
      return /\blang\s*=\s*(?:"en"|'en'|en(?=\s|$))/i.test(match[1]);
    if (tag === "div") {
      const t = document.createElement("template");
      t.innerHTML = raw;
      return t.content.firstElementChild.classList.contains("lesson");
    }
    return true;
  }
  function fragment(code) {
    const t = document.createElement("template");
    t.innerHTML = code;
    return t.content;
  }
  const model = fragment(step.example),
    learner = fragment(raw);
  if (
    !model.children.length ||
    model.children.length !== learner.children.length
  )
    return false;
  return [...model.children].every((el, i) =>
    elementsMatch(el, learner.children[i]),
  );
}
let job = 0;
export async function runTest(source, step, day, final) {
  // Only instructor-authored expressions become test functions. Learner code
  // executes in the opaque preview frame with the same restrictions as the studio.
  if (step.test) {
    const code =
      'const {get,all,style,result,tap,enter,assert,wait}=tools;assert("Current step",Boolean(' +
      step.test +
      "));";
    const test = Object.getPrototypeOf(async function () {}).constructor(
      "tools",
      code,
    );
    const result = await execute(source, test);
    if (!result.ok || !final) return result;
  }
  return execute(source, exercises[day - 1].check);
}
export function execute(source, test) {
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
    frame.srcdoc = buildDocument(source, id, {}, test);
    document.body.append(frame);
  });
}
