// Apply display-only marks. The editor's document, clipboard and exported HTML stay plain text.
const voidTags = new Set(
  "area base br col embed hr img input link meta param source track wbr".split(
    " ",
  ),
);
const pair = { "(": ")", "[": "]", "{": "}" };
function paint(editor, oldMarks, from, to) {
  const marks = [],
    stack = [],
    tags = [];
  let tag;
  editor.operation(() => {
    for (const mark of oldMarks) mark.clear();
    // Track nesting from the start, but only decorate the lines near the viewport.
    const mark = (line, start, end, options) => {
      if (line >= from)
        marks.push(
          editor.markText({ line, ch: start }, { line, ch: end }, options),
        );
    };
    const bracket = (line, start, end, depth) =>
      mark(line, start, end, { className: "spp-pair-" + (depth % 4) });
    editor.eachLine(editor.firstLine(), to, (handle) => {
      const line = editor.getLineNumber(handle);
      for (const token of editor.getLineTokens(line)) {
        const type = token.type || "",
          value = token.string;
        if (/comment/.test(type)) continue;
        if (/\btag\b/.test(type)) {
          if (/^<\/?$/.test(value)) {
            const closing = value === "</";
            tag = {
              closing,
              name: "",
              depth: Math.max(0, tags.length - (closing ? 1 : 0)),
            };
            bracket(line, token.start, token.end, tag.depth);
          } else if (tag && /^\/?>$/.test(value)) {
            bracket(line, token.start, token.end, tag.depth);
            if (tag.closing) {
              const i = tags.lastIndexOf(tag.name);
              if (i >= 0) tags.length = i;
            } else if (value === ">" && tag.name && !voidTags.has(tag.name))
              tags.push(tag.name);
            tag = null;
          } else if (tag && !tag.name && /^[\w:-]+$/.test(value))
            tag.name = value.toLowerCase();
          continue;
        }
        const literals = value.matchAll(
          /#(?:[a-f\d]{8}|[a-f\d]{6}|[a-f\d]{4}|[a-f\d]{3})(?![\w-])/gi,
        );
        if (/atom|string|number/.test(type))
          for (const literal of literals) {
            const start = token.start + literal.index;
            mark(line, start, start + literal[0].length, {
              className: "spp-color-literal",
              css: "--literal:" + literal[0],
            });
          }
        if (/string|regexp|meta|attribute/.test(type)) continue;
        for (let k = 0; k < value.length; k++) {
          const ch = value[k],
            start = token.start + k;
          if (pair[ch]) {
            bracket(line, start, start + 1, stack.length);
            stack.push(pair[ch]);
          } else if (ch === stack.at(-1)) {
            stack.pop();
            bracket(line, start, start + 1, stack.length);
          }
        }
      }
    });
  });
  return marks;
}

let formatter;
export function editorCompletion(editor, toggle, initial, persist) {
  function configure() {
    editor.setOption("autoCloseBrackets", toggle.checked);
    editor.setOption("autoCloseTags", toggle.checked);
    if (!toggle.checked) editor.closeHint();
  }
  toggle.checked = initial;
  configure();
  toggle.onchange = () => {
    configure();
    persist(toggle.checked);
  };
  function suggest() {
    if (!toggle.checked || editor.state.completionActive) return;
    const mode = editor.getModeAt(editor.getCursor()).name;
    const hint =
      CodeMirror.hint[mode === "xml" || mode === "htmlmixed" ? "html" : mode];
    if (hint) editor.showHint({ hint, completeSingle: false });
  }
  editor.addKeyMap({ "Ctrl-Space": suggest, "Cmd-Space": suggest });
  editor.on("inputRead", (_, change) => {
    if (change.origin === "+input" && /[\w<.:\-]$/.test(change.text.join("")))
      suggest();
  });
}
async function loadFormatter() {
  if (!formatter)
    formatter = Promise.all([
      import("./vendor/prettier/standalone.js"),
      import("./vendor/prettier/plugins/html.js"),
      import("./vendor/prettier/plugins/babel.js"),
      import("./vendor/prettier/plugins/estree.js"),
      import("./vendor/prettier/plugins/postcss.js"),
    ]).catch((error) => {
      formatter = null;
      throw error;
    });
  return formatter;
}

export function editorEssentials(editor, button, status) {
  let marks = [],
    timer,
    revision = 0,
    paintedFrom = 0,
    paintedTo = 0;
  function schedulePaint() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const { from, to } = editor.getViewport();
      paintedFrom = Math.max(editor.firstLine(), from - 12);
      paintedTo = Math.min(editor.lastLine() + 1, to + 12);
      marks = paint(editor, marks, paintedFrom, paintedTo);
    }, 95);
  }
  function schedule() {
    revision++;
    schedulePaint();
  }
  editor.on("viewportChange", (_, from, to) => {
    if (from < paintedFrom || to > paintedTo) schedulePaint();
  });
  editor.on("changes", schedule);
  editor.on("optionChange", (_, name) => {
    if (name === "mode") schedule();
  });
  schedule();
  async function format() {
    const source = editor.getValue();
    if (!source.trim()) {
      status.textContent = "Type some code to format.";
      return;
    }
    const mode = editor.getOption("mode"),
      parser =
        mode === "javascript" ? "babel" : mode === "css" ? "css" : "html";
    const cursorOffset = editor.indexFromPos(editor.getCursor()),
      startRevision = revision;
    try {
      const [prettier, ...plugins] = await loadFormatter();
      const options = { parser, plugins, tabWidth: 2 };
      let result;
      try {
        result = await prettier.formatWithCursor(source, {
          ...options,
          cursorOffset,
        });
      } catch (error) {
        // Some embedded CSS/JS boundaries produce multiple cursor markers in Prettier.
        // Formatting still works without the marker; retain the nearest character offset.
        if (!/cursor/i.test(error.message)) throw error;
        const formatted = await prettier.format(source, options);
        result = {
          formatted,
          cursorOffset: Math.min(cursorOffset, formatted.length),
        };
      }
      if (revision !== startRevision) return;
      if (result.formatted !== source) {
        const end = editor.posFromIndex(source.length);
        editor.operation(() => {
          editor.replaceRange(
            result.formatted,
            { line: 0, ch: 0 },
            end,
            "format",
          );
          editor.setCursor(
            editor.posFromIndex(Math.max(0, result.cursorOffset)),
          );
        });
      }
      status.textContent = "Formatted with Prettier";
    } catch (error) {
      if (revision === startRevision)
        status.textContent =
          "Couldn’t format this code. " +
          String(error.message).split("\n")[0].slice(0, 150);
    }
  }
  button.onclick = format;
  editor.addKeyMap({ "Shift-Alt-F": format });
}
