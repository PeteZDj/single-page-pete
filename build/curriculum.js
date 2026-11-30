import { scriptSteps } from "./scripts.js";

const part = (id, place, title, task, example, hint, test) => ({
  id,
  place,
  title,
  task,
  example,
  hint,
  test,
});
const widget = (id, title, task, code, hint) =>
  part(id, "lesson", title, task, code, hint);
const css = (id, title, task, code, hint, test) =>
  part(id, "style", title, task, code, hint, test);
const button = (id, label) => '<button id="' + id + '">' + label + "</button>";
const output = '<output id="result" aria-live="polite"></output>';
const tiles = (outer, labels, make) =>
  '<div class="' +
  outer +
  '">\n' +
  labels
    .map(
      (s, i) =>
        "  <figure" +
        (outer === "channels"
          ? ' style="--level: ' + [45, 70, 58][i] + '%"'
          : "") +
        ">\n    " +
        make(i) +
        "\n    <figcaption>" +
        s +
        "</figcaption>\n  </figure>",
    )
    .join("\n") +
  "\n</div>";
const canvas =
  '<canvas id="canvas" width="600" height="320" aria-label="Project drawing"></canvas>';
const ink =
  '<label>Pen ink <input id="ink" type="color" value="#234a5c"></label>';
const board = '<div id="board" class="grid"></div>';
const gridCss = css(
  "grid-columns",
  "Arrange the columns",
  "On .grid, set display to grid, add three equal columns and a gap.",
  ".grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }",
  "Use repeat(3, 1fr) so each stage gets the same share.",
  'equalColumns(".grid",3) && parseFloat(style(".grid").gap)>0',
);
const canvasCss = css(
  "surface",
  "Size the drawing surface",
  "Make the canvas responsive with width: 100%. Set touch-action: none so dragging draws on the surface.",
  "canvas { display: block; width: 100%; background: #edf1fb; touch-action: none; }",
  "The drawing buffer has its own pixel size. CSS controls its size on screen.",
  'style("canvas").touchAction==="none" && fillsParent("canvas")',
);
const markup = {
  1: [
    widget(
      "lead",
      "Write an introduction",
      "Write one sentence in a paragraph with class lead. Introduce the page in your own words.",
      '<p class="lead">A hundred days, one page at a time.</p>',
      "A paragraph opens with <p> and closes with </p>.",
    ),
    widget(
      "link",
      "Make a jump link",
      'Write a link with href="#maker" and a short label inviting the reader to meet you.',
      '<a href="#maker">Meet the maker</a>',
      "The # points to a location in this document.",
    ),
    widget(
      "maker",
      "Give the link a destination",
      "Create a section with id maker. Put a second-level heading and a short paragraph about yourself inside.",
      '<section id="maker">\n  <h2>Hi, I’m Pete.</h2>\n  <p>I build little things for the web.</p>\n</section>',
      "Match the id to the part after # in the link.",
    ),
    css(
      "divider",
      "Separate the introduction",
      "Give #maker a solid top border and some space above it.",
      "#maker { margin-top: 2rem; border-top: 4px solid #4654bd; }",
      "A border needs a width, a style and a color.",
      'style("#maker").borderTopStyle==="solid" && parseFloat(style("#maker").marginTop)>0',
    ),
  ],
  10: [
    widget(
      "gallery",
      "Caption three studies",
      "Build a .studies container with three figures. Inside each, add a .study swatch with class s0, s1 or s2 and a figcaption. Name your colors.",
      tiles(
        "studies",
        ["Heat", "Dusk", "Tide"],
        (i) => '<div class="study s' + i + '"></div>',
      ),
      "Each figure groups one swatch with its own caption.",
    ),
    css(
      "grid",
      "Build a responsive gallery",
      "Turn .studies into a responsive grid using auto-fit and minmax. Show one column at 120px wide and all three studies in a row at 800px.",
      ".studies { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr)); gap: 1rem; }\nfigure { margin: 0; }",
      "1fr gives extra room to each column.",
      '(()=>{const g=get(".studies");g.style.width="120px";const narrow=new Set(all(".studies figure").map(f=>f.offsetLeft)).size;g.style.width="800px";return style(".studies").display==="grid" && narrow===1 && new Set(all(".studies figure").map(f=>f.offsetLeft)).size===3;})()',
    ),
    css(
      "swatch",
      "Paint a square color wheel",
      "Use aspect-ratio: 1 and a conic-gradient on .study. Choose at least two colors.",
      ".study { aspect-ratio: 1; background: conic-gradient(from 45deg, coral 25%, gold 0 50%, tomato 0 75%, indigo 0); }",
      "A conic gradient sweeps around the center of a square.",
      'style(".study").backgroundImage.includes("conic-gradient") && Math.abs(get(".study").offsetWidth-get(".study").offsetHeight)<2',
    ),
    css(
      "hue",
      "Vary the palette",
      "Apply different hue-rotate filters to .s1 and .s2 so the three studies each have a palette.",
      ".s1 { filter: hue-rotate(240deg); }\n.s2 { filter: hue-rotate(125deg); }",
      "Keep one pattern and rotate only its colors.",
      'style(".s1").filter.includes("hue-rotate") && style(".s2").filter.includes("hue-rotate") && style(".s1").filter!==style(".s2").filter',
    ),
  ],
  20: [
    widget(
      "meters",
      "Set three channel levels",
      "Build Bass, Keys and Drums figures inside .channels. Give each an empty meter div, caption and inline --level of 45%, 70% and 58%.",
      tiles("channels", ["Bass", "Keys", "Drums"], () => "<div></div>"),
      "CSS custom properties begin with two hyphens.",
    ),
    css(
      "strip",
      "Arrange the mixer",
      "Make .channels a three-column grid. Keep the tracks equal.",
      ".channels { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }\nfigure { margin: 0; }",
      "Use one fractional track for each instrument.",
      'equalColumns(".channels",3)',
    ),
    css(
      "levels",
      "Light up each meter",
      "Give each .channels figure div a height of at least 100px. Layer repeating stripes over a vertical gradient that changes color at var(--level).",
      ".channels figure div {\n  height: 140px;\n  background: repeating-linear-gradient(to top, transparent 0 8px, #162638 8px 11px), linear-gradient(to top, #65e5bf var(--level), #26374d var(--level));\n}",
      "Start both gradients at the bottom. Each figure supplies a different fill stop.",
      'parseFloat(style(".channels figure div").height)>=100 && style(".channels figure div").backgroundImage.includes("repeating-linear-gradient") && style(".channels figure div").backgroundImage!==style(".channels figure:nth-child(2) div").backgroundImage',
    ),
  ],
  30: [
    widget(
      "headline",
      "Collect a headline",
      "Add a labeled text input with id headline and initial value Open Studio.",
      '<label>Headline <input id="headline" type="text" value="Open Studio"></label>',
      "A label can wrap the input so its text names the control.",
    ),
    widget(
      "ink",
      "Choose the print ink",
      "Add a labeled color input with id ink and starting value #613957.",
      '<label>Ink <input id="ink" type="color" value="#613957"></label>',
      'type="color" opens the browser’s color picker.',
    ),
    widget(
      "poster",
      "Make a printable area",
      "Add a div with id poster and an output with id result and aria-live='polite'.",
      '<div id="poster"></div>\n' + output,
      "The script updates both the artwork and its readout.",
    ),
    css(
      "type",
      "Set the poster type",
      "Use a font of at least 32px and a solid border on #poster.",
      "#poster { font: bold 48px Georgia; padding: 1rem; margin: 1rem 0; border: 3px solid; }",
      "A unit such as px belongs after the font size.",
      'parseFloat(style("#poster").fontSize)>=32 && style("#poster").borderTopStyle==="solid"',
    ),
  ],
  40: [
    widget(
      "scene",
      "Reserve a line for the story",
      "Add an empty h2 with id scene so the script can replace its text.",
      '<h2 id="scene"></h2>',
      "One heading will show whichever scene is active.",
    ),
    widget(
      "choices",
      "Create a home for choices",
      "Add a div with id board and class grid for the choice buttons.",
      board,
      "The story renderer puts buttons inside this board.",
    ),
    css(
      "choice-row",
      "Space the choices",
      "Use flex layout and a nonzero gap on #board.",
      "#board { display: flex; gap: 12px; flex-wrap: wrap; }",
      "Flex arranges sibling choices across a row.",
      'style("#board").display==="flex" && parseFloat(style("#board").gap)>0',
    ),
  ],
  50: [
    widget(
      "colors",
      "Choose text and paper",
      "Make two labeled color inputs. Give them ids front and back and starting values #151f2a and #fff6de.",
      '<label>Text <input id="front" type="color" value="#151f2a"></label>\n<label>Paper <input id="back" type="color" value="#fff6de"></label>',
      "Read the two colors independently when either input changes.",
    ),
    widget(
      "sample",
      "Add a contrast sample",
      "Put a test sentence in a paragraph with id sample; then add an output with id result and aria-live polite.",
      '<p id="sample">Can you read this line?</p>\n' + output,
      "The paragraph shows the combination visually. The output reports a number.",
    ),
    css(
      "sample-style",
      "Give the sample breathing room",
      "Give #sample padding of at least 12px and a rounded corner.",
      "#sample { padding: 1rem; border-radius: 8px; }",
      "Padding belongs inside the colored background.",
      'parseFloat(style("#sample").paddingTop)>=12 && parseFloat(style("#sample").borderRadius)>0',
    ),
  ],
  60: [
    widget(
      "input",
      "Collect a task",
      "Add a labeled text input with id task and a button with id go to add it.",
      '<label>Task <input id="task" type="text"></label>\n' +
        button("go", "Add task"),
      "Read the text field when the button is pressed.",
    ),
    widget(
      "board",
      "Reserve space for saved work",
      "Create a div with id board and class grid. Follow it with a small element with id storageNote and role status.",
      board + '\n<small id="storageNote" role="status"></small>',
      "The status line can explain when browser storage is unavailable.",
    ),
    gridCss,
  ],
  70: [
    widget(
      "tools",
      "Add drawing tools",
      "Make a labeled color input with id ink, initial value #234a5c and a Clear ink button with id go.",
      ink + "\n" + button("go", "Clear ink"),
      "Keep the drawing color and the clear command separate.",
    ),
    widget(
      "canvas",
      "Create the drawing buffer",
      "Make a canvas with id canvas, width 600, height 320 and an accessible label.",
      canvas,
      "HTML width and height set the number of drawing pixels.",
    ),
    canvasCss,
  ],
  80: [
    widget(
      "buttons",
      "Create rhythm controls",
      "Add a start button with id go and a tap button with id tap.",
      button("go", "Start / restart") + "\n" + button("tap", "Tap"),
      "Starting records a clock time; tapping measures a difference.",
    ),
    widget(
      "beat",
      "Display the beat phase",
      "Add a progress element with id phase and max 600, then an output with id result and aria-live set to polite.",
      '<progress id="phase" max="600"></progress>\n' + output,
      "The progress value represents milliseconds since the last beat.",
    ),
    css(
      "bar",
      "Make the beat visible",
      "Make #phase a block element at full width and at least 16px high.",
      "#phase { display: block; width: 100%; height: 24px; accent-color: #5c4fd1; }",
      "A wide progress bar makes a repeating cycle easier to see.",
      'style("#phase").display==="block" && parseFloat(style("#phase").height)>=16 && fillsParent("#phase")',
    ),
  ],
  90: [
    widget(
      "buttons",
      "Control generations",
      "Add a Next generation button with id go and a Seed blinker button with id reset.",
      button("go", "Next generation") + "\n" + button("reset", "Seed blinker"),
      "Reset recreates the first generation.",
    ),
    widget(
      "grid",
      "Reserve the garden",
      "Add a div with id board and class grid, then an output with id result and aria-live set to polite.",
      board + "\n" + output,
      "The script creates one button per cell.",
    ),
    css(
      "cells",
      "Lay out nine columns",
      "Make #board a grid with nine equal columns. Give each button a square shape and use a different background for its aria-pressed=true state.",
      "#board { display: grid; grid-template-columns: repeat(9, 1fr); gap: 2px; }\n#board button { aspect-ratio: 1; padding: 0; }\n#board [aria-pressed=true] { background: #43b59a; }",
      "repeat(9, 1fr) gives each row nine equal slots.",
      '(()=>{const cell=document.createElement("button");get("#board").append(cell);cell.setAttribute("aria-pressed","false");const off=getComputedStyle(cell).backgroundColor;cell.setAttribute("aria-pressed","true");return equalColumns("#board",9) && cell.offsetWidth>0 && Math.abs(cell.offsetWidth-cell.offsetHeight)<2 && getComputedStyle(cell).backgroundColor!==off;})()',
    ),
  ],
  100: [
    widget(
      "stage",
      "Set up the skyline",
      "Create a start button with id go and a labeled 600 × 320 canvas with id canvas.",
      button("go", "Start / restart") + "\n" + canvas,
      "The canvas draws the skyline and falling questions.",
    ),
    widget(
      "catch",
      "Catch an answer",
      "Make a form with id answerForm, a labeled required number input with id answer and a submit button.",
      '<form id="answerForm">\n  <label>Answer <input id="answer" type="number" required></label>\n  <button>Catch</button>\n</form>',
      "Submitting a form also works when the player presses Enter.",
    ),
    widget(
      "score",
      "Announce the game state",
      "Add an output with id result and a paragraph with id questions. Give both aria-live set to polite.",
      output + '\n<p id="questions" aria-live="polite"></p>',
      "The text readout lets players follow the same questions shown on the canvas.",
    ),
    canvasCss,
  ],
};
export function makeSteps(project, source) {
  const t = project.title;
  const root = (id, place, title, task, example, hint) =>
    part(id, place, title, task, example, hint);
  const steps = [
    root(
      "doctype",
      "document",
      "Declare an HTML page",
      "Type <!doctype html> on the first line of your empty file.",
      "<!doctype html>",
      "Begin with <!, then doctype, a space, and html. Close with >.",
    ),
    root(
      "html",
      "document",
      "Open the document",
      'Write an opening html tag with lang="en" and its closing tag.',
      '<html lang="en">\n</html>',
      "Opening tags name an element. Closing tags add a slash before its name.",
    ),
    root(
      "head",
      "html",
      "Make the head",
      "Add an empty head element inside html. This is where browser metadata goes.",
      "<head>\n</head>",
      "Pair <head> with </head>.",
    ),
    root(
      "title",
      "head",
      "Name the browser tab",
      "Write a title element containing a name for " + t + ".",
      "<title>" + t + "</title>",
      "The title belongs in the head. You will add the visible heading separately.",
    ),
    root(
      "body",
      "html",
      "Open the visible page",
      "Add an empty body element after the head, inside html.",
      "<body>\n</body>",
      "Text and controls that visitors see live between <body> and </body>.",
    ),
    root(
      "main",
      "body",
      "Create the main region",
      "Add an opening and closing main tag inside the body.",
      "<main>\n</main>",
      "Use one main region for this page’s primary content.",
    ),
    root(
      "header",
      "main",
      "Group the introduction",
      "Place an empty header inside main to group the project name with its brief.",
      "<header>\n</header>",
      "The header is visible page content; the head holds document metadata.",
    ),
    root(
      "heading",
      "header",
      "Write the page heading",
      "Add an h1 containing the project name or your own title.",
      "<h1>" + t + "</h1>",
      "Your first visible text will appear in the live preview.",
    ),
    root(
      "brief",
      "header",
      "Introduce the project",
      "Write a paragraph explaining what someone can do on this page.",
      "<p>" + project.goal + "</p>",
      "Use a short sentence between <p> and </p>.",
    ),
    root(
      "lesson",
      "main",
      "Group the project",
      "Add an empty div with class lesson after the header, inside main.",
      '<div class="lesson">\n</div>',
      "A class names a group for styling. The project controls go inside this div.",
    ),
    ...markup[project.day].filter((s) => s.place === "lesson"),
    root(
      "style",
      "head",
      "Open a stylesheet",
      "Add an empty style element in the head. Your CSS rules will go between its tags.",
      "<style>\n</style>",
      "A style element lets a single HTML file carry its own stylesheet.",
    ),
    css(
      "page-style",
      "Style the page",
      "Give body a background color, choose a font family, and add at least 12px of padding on every side.",
      "body {\n  background: " +
        (project.day <= 10 ? "#fffaf0" : "#fffdf5") +
        ";\n  color: #273b3a;\n  font-family: " +
        (project.day <= 10 ? "Georgia, serif" : "system-ui, sans-serif") +
        ";\n  padding: 20px;\n  max-width: 48rem;\n  margin: auto;\n}",
      "Try background, font-family and padding inside one body rule.",
      '["paddingTop","paddingRight","paddingBottom","paddingLeft"].every(p=>parseFloat(style("body")[p])>=12) && style("body").backgroundColor!=="rgba(0, 0, 0, 0)" && [...document.styleSheets].some(sheet=>[...sheet.cssRules].some(rule=>rule.selectorText && document.body.matches(rule.selectorText) && !!rule.style.fontFamily))',
    ),
    css(
      "banner",
      "Style the project banner",
      "Use the showcase header as a reference. Add a colored background or top border and at least 12px of padding to header.",
      "header {\n" +
        source
          .match(/header\s*\{[^}]+\}/g)
          .at(-1)
          .split("{")[1]
          .split("}")[0]
          .trim()
          .replace(
            /var\(--accent\)/g,
            source.match(/--accent:\s*(#[a-f0-9]+)/i)[1],
          )
          .split("\n")
          .map((l) => "  " + l.trim())
          .join("\n") +
        "\n}",
      "Padding separates the heading from the edge of its banner.",
      'parseFloat(style("header").paddingTop)>=12 && (style("header").backgroundColor!=="rgba(0, 0, 0, 0)" || style("header").borderTopStyle!=="none")',
    ),
    ...markup[project.day].filter((s) => s.place === "style"),
  ];
  if (project.day >= 30)
    steps.push(
      root(
        "script",
        "body",
        "Open the script",
        "Put an empty script element after main inside the body. The browser will have parsed the controls before this code runs.",
        "<script>\n</script>",
        "The closing tag is </script>.",
      ),
      ...scriptSteps(project.day, source),
    );
  return steps.flatMap((s) => {
    if (s.id !== "gallery" && s.id !== "meters") return [s];
    const mixer = s.id === "meters",
      cls = mixer ? "channels" : "studies",
      titles = mixer ? ["Bass", "Keys", "Drums"] : ["Heat", "Dusk", "Tide"];
    const group = {
      ...s,
      title: mixer ? "Create the mixer bank" : "Create a gallery",
      task: "Add an empty div with class " + cls + ".",
      example: '<div class="' + cls + '">\n</div>',
    };
    return [
      group,
      ...[...s.example.matchAll(/<figure[\s\S]*?<\/figure>/g)].map(
        ([figure], n) =>
          part(
            "figure-" + n,
            s.id,
            "Add the " + titles[n] + " figure",
            mixer
              ? "Make a figure with inline --level set to " +
                  [45, 70, 58][n] +
                  "%. Include an empty div for the meter and a caption for " +
                  titles[n] +
                  "."
              : "Make a figure with a swatch div (classes study and s" +
                  n +
                  ") and a figcaption naming the palette.",
            figure.replace(/\n  /g, "\n"),
            mixer
              ? "Each instrument inherits the level from its own figure."
              : "The swatch and its caption belong inside the same figure.",
          ),
      ),
    ];
  });
}

// Keep ownership alongside each line as fragments are nested. The preview,
// download and spotlight therefore agree even if two steps contain identical code.
export function assembleLines(
  steps,
  drafts,
  limit = steps.length - 1,
  blankStep = null,
) {
  const children = new Map();
  for (const step of steps.slice(0, limit + 1)) {
    if (!children.has(step.place)) children.set(step.place, []);
    children.get(step.place).push(step);
  }
  function render(step) {
    const src = drafts[step.id] || "";
    const own = (text) =>
      text.split("\n").map((text) => ({ text, owner: step.id }));
    if (!src) return step.id === blankStep ? own("") : [];
    const nested = (children.get(step.id) || []).flatMap(render);
    const close = step.block ? src.lastIndexOf("}") : src.lastIndexOf("</");
    if (!nested.length || close < 0) return own(src);
    return [
      ...own(src.slice(0, close).trimEnd()),
      ...nested.map((line) => ({
        text: "  " + line.text,
        owner: line.owner,
      })),
      ...own(src.slice(close)),
    ];
  }
  return (children.get("document") || []).flatMap(render);
}
export function assemble(steps, drafts, limit) {
  return assembleLines(steps, drafts, limit)
    .map((line) => line.text)
    .join("\n");
}
