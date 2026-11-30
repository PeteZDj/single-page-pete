// Lesson view collapses surrounding setup in the same document that runs in the preview.
export function attachEditorTools(
  editor,
  locateLine,
  starterLines,
  read,
  write,
) {
  const get = (id) => document.getElementById(id);
  let folds = [];
  function fullFile() {
    for (const fold of folds) fold.clear();
    folds = [];
    get("context").textContent = "Lesson view";
  }
  function fold(from, to, text) {
    if (to <= from) return;
    const label = document.createElement("span");
    label.className = "folded";
    label.textContent = "···  " + text;
    label.title = "Show the full file";
    label.onclick = fullFile;
    folds.push(
      editor.markText(
        { line: from, ch: 0 },
        { line: to, ch: editor.getLine(to).length },
        { replacedWith: label },
      ),
    );
  }
  function focusEdit(focus = true) {
    fullFile();
    const line = locateLine();
    editor.operation(() => {
      fold(0, line - 6, "Earlier code");
      fold(line + starterLines + 7, editor.lastLine(), "Rest of file");
      editor.setCursor(line, 0);
    });
    if (folds.length) get("context").textContent = "Show full file";
    editor.scrollIntoView(editor.getCursor(), 60);
    if (focus) editor.focus();
  }
  get("context").onclick = () => {
    if (folds.length) fullFile();
    else focusEdit();
  };
  const sizes = [14, 16, 18];
  let size = Number(read("spp-editor:size"));
  if (!sizes.includes(size)) size = 14;
  function fontSize() {
    document.body.style.setProperty("--editor-size", size + "px");
    get("font").querySelector("span:last-child").textContent = size + " px";
    editor.refresh();
  }
  fontSize();
  get("font").onclick = () => {
    size = sizes[(sizes.indexOf(size) + 1) % sizes.length];
    write("spp-editor:size", String(size));
    fontSize();
  };
  editor.on("cursorActivity", () => {
    const pos = editor.getCursor();
    get("cursor").textContent =
      "Ln " + (pos.line + 1) + ", Col " + (pos.ch + 1);
  });
  function expand(on) {
    document.body.classList.toggle("wide-editor", on);
    get("expand").setAttribute("aria-pressed", String(on));
    const title = on ? "Restore workspace" : "Expand editor";
    get("expand").setAttribute("aria-label", title);
    get("expand").title = title;
    editor.refresh();
    editor.scrollIntoView(editor.getCursor(), 36);
  }
  get("expand").onclick = () =>
    expand(!document.body.classList.contains("wide-editor"));
  function findBox(on) {
    get("find-bar").hidden = !on;
    get("search-toggle").setAttribute("aria-expanded", String(on));
    if (on) {
      get("query").focus();
      get("query").select();
    } else editor.focus();
    editor.refresh();
  }
  get("search-toggle").onclick = () => findBox(get("find-bar").hidden);
  get("find-close").onclick = () => findBox(false);
  get("find-bar").onsubmit = (event) => {
    event.preventDefault();
    const query = get("query").value.toLowerCase();
    if (!query) return;
    fullFile();
    const text = editor.getValue().toLowerCase();
    let index = text.indexOf(
      query,
      editor.indexFromPos(editor.getCursor("to")),
    );
    if (index < 0) index = text.indexOf(query);
    get("find-count").textContent =
      index < 0
        ? "No matches"
        : "Line " + (editor.posFromIndex(index).line + 1);
    if (index >= 0)
      editor.setSelection(
        editor.posFromIndex(index),
        editor.posFromIndex(index + query.length),
      );
  };
  function escape() {
    if (!get("find-bar").hidden) findBox(false);
    else if (document.body.classList.contains("wide-editor")) {
      expand(false);
      get("expand").focus();
    } else get("solution").focus();
  }
  get("query").onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      findBox(false);
    }
  };
  editor.addKeyMap({
    "Ctrl-F": () => findBox(true),
    "Cmd-F": () => findBox(true),
    Esc: escape,
  });
  const device = get("device");
  device.onclick = () => {
    const phone = get("screen").classList.toggle("phone");
    device.setAttribute("aria-pressed", String(phone));
    device.title = phone ? "Switch to full preview" : "Switch to phone preview";
    device.setAttribute("aria-label", device.title);
    device.querySelector(".icon").textContent = phone
      ? "desktop_windows"
      : "smartphone";
  };
  return {
    focusEdit,
    fullFile,
    restoreWorkspace: () => {
      if (document.body.classList.contains("wide-editor")) expand(false);
    },
  };
}
