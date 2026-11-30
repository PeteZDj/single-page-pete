// Edited HTML executes inside an opaque-origin iframe. Only the current frame can report results.
// Its storage is scoped to this project, including while it tests the persistence lessons.
function connectPreview(runId, initialStorage) {
  const send = (type, value) =>
    parent.postMessage({ channel: "spp-studio", runId, type, value }, "*");
  const data = new Map(Object.entries(initialStorage));
  function persist() {
    send("storage", Object.fromEntries(data));
  }
  Object.defineProperty(window, "localStorage", {
    value: {
      get length() {
        return data.size;
      },
      key(index) {
        return [...data.keys()][index] ?? null;
      },
      getItem(key) {
        return data.get(String(key)) ?? null;
      },
      setItem(key, value) {
        data.set(String(key), String(value));
        persist();
      },
      removeItem(key) {
        data.delete(String(key));
        persist();
      },
      clear() {
        data.clear();
        persist();
      },
    },
  });
  window.addEventListener("error", (event) =>
    send("error", event.message || "Script error"),
  );
  window.addEventListener("unhandledrejection", (event) =>
    send("error", String(event.reason)),
  );
  // The host supplies the course links. Show the app itself inside the small preview.
  document.addEventListener("DOMContentLoaded", () => {
    const courseNav = document.querySelector('nav[aria-label="Course"]');
    if (courseNav?.querySelector('a[href="../../index.html"]'))
      courseNav.style.display = "none";
  });
}

async function runChecks(check, runId) {
  const reports = [];
  const get = (selector) => document.querySelector(selector);
  const helpers = {
    get,
    all: (selector) => [...document.querySelectorAll(selector)],
    style: (selector) => getComputedStyle(get(selector)),
    result: () => get("#result")?.textContent.trim() || "",
    tap: (selector) => get(selector).click(),
    enter(selector, value, event = "input") {
      const element = get(selector);
      element.value = value;
      element.dispatchEvent(new Event(event, { bubbles: true }));
    },
    wait: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    assert: (label, passed) => reports.push({ label, passed: Boolean(passed) }),
  };
  try {
    // Geometry tests need an actual layout after the newly inserted iframe's load event.
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    await check(helpers);
  } catch (error) {
    reports.push({
      label: "Could not finish the check. " + error.message,
      passed: false,
    });
  }
  parent.postMessage(
    { channel: "spp-studio", runId, type: "checks", value: reports },
    "*",
  );
}

function script(body) {
  return "<script>" + body.replace(/<\/script/gi, "<\\/script") + "</script>";
}

export function buildDocument(source, runId, initialStorage, check) {
  const policy =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'\">";
  const bridge = script(
    "(" +
      connectPreview.toString() +
      ")(" +
      runId +
      "," +
      JSON.stringify(initialStorage) +
      ")",
  );
  const before = source.match(/<head(?:\s[^>]*)?>/i);
  let html = before
    ? source.slice(0, before.index + before[0].length) +
      policy +
      bridge +
      source.slice(before.index + before[0].length)
    : source.replace(/^\s*<!doctype[^>]*>/i, "");
  if (!before) html = "<!doctype html>" + policy + bridge + html;
  if (check)
    html += script(
      'window.addEventListener("load", () => (' +
        runChecks.toString() +
        ")(" +
        check.toString() +
        "," +
        runId +
        "));",
    );
  return html;
}
