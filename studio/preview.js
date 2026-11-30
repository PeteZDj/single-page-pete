// Edited HTML executes inside an opaque-origin iframe. Only the current frame can report results.
// Its storage is scoped to this project, including while it tests the persistence lessons.
function connectPreview(runId, initialStorage, initialScroll, reportActivity) {
  const send = (type, value) =>
    parent.postMessage({ channel: "spp-studio", runId, type, value }, "*");
  const data = new Map(Object.entries(initialStorage));
  if (reportActivity) {
    for (const name of ["pointerdown", "keydown", "wheel"]) {
      window.addEventListener(name, () => send("activity", true), {
        passive: true,
      });
    }
  }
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
  // Live edits rebuild the document. Keep the part the learner was inspecting in view.
  window.addEventListener("load", () => {
    if (initialScroll > 0) window.scrollTo(0, initialScroll);
    let pending = false;
    window.addEventListener(
      "scroll",
      () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          send("scroll", window.scrollY);
        });
      },
      { passive: true },
    );
  });
  window.addEventListener("message", (event) => {
    if (
      event.source !== parent ||
      event.data?.channel !== "spp-studio" ||
      event.data.action !== "show-project"
    )
      return;
    const project = document.querySelector(".lesson");
    if (project)
      window.scrollTo(
        0,
        window.scrollY + project.getBoundingClientRect().top - 12,
      );
  });
}

async function runChecks(check, runId) {
  const reports = [];
  const get = (selector) => document.querySelector(selector);
  const helpers = {
    get,
    all: (selector) => [...document.querySelectorAll(selector)],
    style: (selector) => getComputedStyle(get(selector)),
    equalColumns(selector, count) {
      const css = getComputedStyle(get(selector)),
        tracks = css.gridTemplateColumns.split(" ").map(parseFloat);
      return (
        css.display === "grid" &&
        tracks.length === count &&
        tracks.every((n) => n > 0 && Math.abs(n - tracks[0]) < 1)
      );
    },
    // Vary the containing block so a fixed width cannot pass a responsive-size check.
    fillsParent(selector) {
      const el = get(selector),
        parent = el.parentElement;
      return [280, 390].every((w) => {
        parent.style.width = w + "px";
        return Math.abs(parseFloat(getComputedStyle(el).width) - w) < 2;
      });
    },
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
    // Prefer a painted frame. A background tab can pause animation frames, so
    // flush layout after a short delay there and still let the checks finish.
    await new Promise((resolve) => {
      const timeout = setTimeout(resolve, 160);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          clearTimeout(timeout);
          resolve();
        }),
      );
    });
    // Chrome can dispatch load and animation frames before it sends the first
    // nonzero viewport into a newly attached, cross-origin sandbox.
    if (!innerWidth || !innerHeight) {
      await new Promise((resolve) => {
        function finish() {
          clearTimeout(timer);
          window.removeEventListener("resize", resized);
          resolve();
        }
        function resized() {
          if (innerWidth && innerHeight) finish();
        }
        const timer = setTimeout(finish, 1500);
        window.addEventListener("resize", resized);
        resized();
      });
    }
    document.documentElement.getBoundingClientRect();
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

export function buildDocument(
  source,
  runId,
  initialStorage,
  check,
  initialScroll = 0,
  reportActivity = false,
) {
  const policy =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'\">";
  const bridge = script(
    "(" +
      connectPreview.toString() +
      ")(" +
      runId +
      "," +
      JSON.stringify(initialStorage) +
      "," +
      JSON.stringify(initialScroll) +
      "," +
      JSON.stringify(reportActivity) +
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
