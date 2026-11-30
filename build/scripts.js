// Boundaries refer to the actual script in each showcased project. The isolated
// check exercises the public UI or calls the function the learner just defined.
const plans = {
  30: [
    [
      "update",
      "function update()",
      "Print the current values",
      "Write update(). Copy the headline into #poster, fall back to Untitled, apply the chosen ink, and report it.",
      "Read both inputs using $. A blank headline should show Untitled. Set the poster’s textContent and style.color, then put the ink value in #result.",
      'get("#headline").value="Moon";get("#ink").value="#ff0000";update();if(get("#poster").textContent!=="Moon" || style("#poster").color!=="rgb(255, 0, 0)" || !result().includes("#ff0000"))return false;get("#headline").value="";update();return get("#poster").textContent==="Untitled";',
    ],
    [
      "events",
      '$("headline").addEventListener',
      "Wire the live poster",
      "Listen for input on both controls and call update once to paint the first poster.",
      "Pass the function itself as the input listener.",
      'if(get("#poster").textContent!=="Open Studio")return false;enter("#headline","Sun");if(get("#poster").textContent!=="Sun")return false;enter("#ink","#00ff00");return get("#poster").textContent==="Sun" && style("#poster").color==="rgb(0, 255, 0)";',
    ],
  ],
  40: [
    [
      "scenes",
      "const scenes",
      "Write a branching story",
      "Create a scenes table keyed by trail, river and ridge. Each entry holds [story text, choices]. At the station, list the river first and the ridge second. Each choice is [label, destination]. Mention a ferry at the river.",
      "Give each ending a route back to trail.",
      'return scenes.trail[1].length===2 && scenes.river[0].toLowerCase().includes("ferry") && scenes.ridge[1][0][1]==="trail";',
    ],
    [
      "visit",
      "function visit",
      "Render a scene",
      "Write visit(id). Set the heading from the table, clear old choices and make each new button visit its destination.",
      "Loop over [label, destination] pairs.",
      'visit("trail");tap("#board button");return /ferry/i.test(get("#scene").textContent) && all("#board button").length===1;',
    ],
    [
      "begin",
      'visit("trail");',
      "Open at the station",
      "Call visit with the trail key as soon as the page opens.",
      "Use a string for the key.",
      'return all("#board button").length===2 && get("#scene").textContent.trim().length>0;',
    ],
  ],
  50: [
    [
      "compute",
      "function update",
      "Measure relative luminance",
      "Write update() with a luminance helper. Convert hex channels to linear light, weight RGB, sort the two levels and display the ratio to two decimal places. Apply both colors to the sample.",
      "Decode each two-digit hex channel. The ratio is (lighter + 0.05) / (darker + 0.05).",
      'get("#front").value="#000000";get("#back").value="#ffffff";update();if(result()!=="21.00 to 1")return false;get("#front").value="#ffffff";update();return result()==="1.00 to 1";',
    ],
    [
      "listen",
      '$("front").addEventListener',
      "Connect color changes",
      "Update on input from either color picker. Call update once when the page opens.",
      "Reuse the same function for both controls.",
      'enter("#front","#ffffff");enter("#back","#ffffff");return result()==="1.00 to 1" && style("#sample").color==="rgb(255, 255, 255)";',
    ],
  ],
  60: [
    [
      "state",
      "const storageKey",
      "Restore the board",
      "Set storageKey to spp-pocket-kanban. Start state as an empty array. Restore valid saved {name, stage} records and recover gracefully if saved data is unreadable.",
      "Parse JSON inside try/catch and check that stages are 0, 1 or 2.",
      'return storageKey==="spp-pocket-kanban" && Array.isArray(state);',
    ],
    [
      "persist",
      "function save",
      "Save a task list",
      "Write save() to store state as JSON using storageKey. If browser storage fails, show a status message.",
      "Use JSON.stringify to preserve the name and stage.",
      'state=[{name:"Mix",stage:1}];save();return JSON.parse(localStorage.getItem(storageKey))[0].stage===1;',
    ],
    [
      "columns",
      "const stages",
      "Render the workflow",
      "Create To do, Doing and Done columns in draw(). Render each task in its stage. Add a Move button that advances the task, saves and redraws.",
      "Filter by the column index, then append rows and controls.",
      'state=[{name:"Mix",stage:0}];draw();tap("#board button");return all("#board section").length===3 && all("#board section")[1].textContent.includes("Mix");',
    ],
    [
      "add",
      '$("go").onclick',
      "Add and clear a task",
      "Handle Add task. Ignore empty names, append a stage-zero record, clear the input, save and draw. Call draw once on load.",
      "Trim the name before deciding whether it is empty.",
      'enter("#task","  ");tap("#go");if(state.length!==0)return false;enter("#task","  First take  ");tap("#go");return state.length===1 && state[0].name==="First take" && !get("#task").value && all("#board section").length===3;',
    ],
  ],
  70: [
    [
      "context",
      "const canvas",
      "Get a drawing context",
      "Read #canvas into canvas. Store its two-dimensional drawing context in ctx.",
      "Call getContext with the string 2d.",
      'return ctx.canvas===get("#canvas");',
    ],
    [
      "coordinates",
      "function point",
      "Convert pointer coordinates",
      "Write point(event) to return [x,y] in canvas pixels. Subtract the element’s left and top, then scale by its buffer-to-display ratio.",
      "Test the center of the visible rectangle. It maps to half the buffer width and height.",
      'const r=get("canvas").getBoundingClientRect();return [0,.25,.5,.8].every(f=>{const [x,y]=point({clientX:r.left+r.width*f,clientY:r.top+r.height*f});return Math.abs(x-600*f)<1 && Math.abs(y-320*f)<1;});',
    ],
    [
      "start",
      "canvas.onpointerdown",
      "Start a stroke",
      "On pointerdown, capture the pointer, start a new path and move to point(event).",
      "Capturing the pointer keeps the stroke attached to the drawing surface.",
      'let capture=false,begin=false,move=false;canvas.setPointerCapture=()=>capture=true;ctx.beginPath=()=>begin=true;ctx.moveTo=()=>move=true;canvas.dispatchEvent(new PointerEvent("pointerdown",{pointerId:1,clientX:2,clientY:2}));return capture&&begin&&move;',
    ],
    [
      "stroke",
      "canvas.onpointermove",
      "Draw as the pointer moves",
      "Ignore uncaptured pointers. Use the ink input, a round four-pixel line and the scaled point to draw a stroke.",
      "After stroking, begin the next segment at the current point.",
      'let strokes=0;ctx.stroke=()=>strokes++;canvas.hasPointerCapture=()=>false;const move=()=>canvas.dispatchEvent(new PointerEvent("pointermove",{pointerId:1,clientX:12,clientY:12}));move();canvas.hasPointerCapture=()=>true;move();return strokes===1 && ctx.lineWidth===4 && ctx.lineCap==="round";',
    ],
    [
      "clear",
      '$("go").onclick',
      "Clear the drawing",
      "Make Clear ink erase all pixels, using the current buffer width and height.",
      "Use clearRect starting at (0,0).",
      'ctx.fillRect(3,3,6,6);tap("#go");return ctx.getImageData(4,4,1,1).data[3]===0;',
    ],
  ],
  80: [
    [
      "clock",
      "let start",
      "Set the beat clock",
      "Initialize start to null, declare a frame handle and set period to 600 milliseconds.",
      "A null start distinguishes a waiting round from a running one.",
      "return start===null && period===600;",
    ],
    [
      "animate",
      "function draw",
      "Animate the beat meter",
      "Write draw(now). Set the bar to elapsed time modulo period and request another frame.",
      "The remainder wraps back to zero on every beat.",
      'start=1000;draw(1730);cancelAnimationFrame(frame);return get("#phase").value===130 && frame!=null;',
    ],
    [
      "restart",
      '$("go").onclick',
      "Start the round",
      "On Start, cancel any old frame, record performance.now(), request draw and tell the player when to tap.",
      "Cancel the previous frame so two loops cannot compete.",
      'tap("#go");cancelAnimationFrame(frame);return typeof start==="number" && !!result();',
    ],
    [
      "judge",
      '$("tap").onclick',
      "Judge a tap",
      "Ignore taps before Start. For a running round, compare elapsed time with the nearest beat and report milliseconds early or late.",
      "Round elapsed / period to find the nearest beat index.",
      'const before=result();tap("#tap");if(result()!==before)return false;tap("#go");tap("#tap");return /ms.*(early|late)/i.test(result());',
    ],
  ],
  90: [
    [
      "seed",
      "let cells",
      "Seed a blinker",
      "Declare cells and generation. Write reset() to seed a nine-by-nine grid with cells 39, 40 and 41 alive, set generation zero, and call render().",
      "Represent dead and living cells with booleans. render arrives in the next step.",
      "let draws=0;window.render=()=>draws++;reset();return draws===1 && cells.length===81 && cells.every((v,i)=>v===(i>=39 && i<=41)) && generation===0;",
    ],
    [
      "render",
      "function render",
      "Paint and toggle cells",
      "Write render(). Generate 81 labeled buttons with aria-pressed reflecting life. Toggle a clicked cell, rerender, and report the generation and population.",
      "Replace the board’s children from the current cells array.",
      'reset();const b=get("#board button");b.click();return all("#board button").length===81 && all("#board [aria-pressed=true]").length===4 && !!result();',
    ],
    [
      "evolve",
      '$("go").onclick',
      "Evolve one generation",
      "For every cell, count the eight in-bounds neighbors in the old grid. Birth at three; keep a living cell at two. Replace the grid, advance the generation, render.",
      "Build a new array using map. Updating the old array in place lets neighbors see the future.",
      'reset();tap("#go");return generation===1 && cells[31] && cells[40] && cells[49] && cells.filter(Boolean).length===3;',
    ],
    [
      "wire",
      '$("reset").onclick',
      "Restart the garden",
      "Wire the seed button to reset and start the page with the initial blinker.",
      "Call reset() once after all functions exist.",
      'if(all("#board button").length!==81)return false;tap("#go");tap("#reset");return generation===0 && cells[39] && cells[41];',
    ],
  ],
  100: [
    [
      "model",
      "const canvas",
      "Model a round",
      "Read the canvas and context. Create targets, score, shields, running, last, spawnIn and frame. Begin with three shields and an idle round.",
      "Targets are an array; the score and clocks are numbers.",
      'return ctx.canvas===get("canvas") && targets.length===0 && score===0 && shields===3 && running===false;',
    ],
    [
      "spawn",
      "function spawn",
      "Generate a falling sum",
      "In spawn(), pick two integers from 1 to 9. Push a target with its readable label, numeric answer, x within the canvas and y near the top.",
      "Store the operands once so the label and answer stay paired.",
      "spawn();const t=targets[0],m=t.label.match(/(\\d+) \\+ (\\d+)/);return !!m && +m[1]+ +m[2]===t.answer && t.x>=0 && t.x<600 && t.y<50;",
    ],
    [
      "report",
      "function report",
      "Announce score and sums",
      "Write report() to update #result with the round status, score and shields. List current sums in #questions, or show Sky clear.",
      "Derive both readouts from the same targets array.",
      'report();if(!result().includes("Score 0"))return false;spawn();report();return get("#questions").textContent.includes(targets[0].label);',
    ],
    [
      "paint",
      "function paint",
      "Paint the skyline",
      "Write paint() to fill the night sky, draw stars and buildings using loops, then draw every target as a card with its label.",
      "Repaint the background first so old positions disappear.",
      "let labels=[];const original=ctx.fillText.bind(ctx);ctx.fillText=(t,...args)=>{labels.push(t);original(t,...args)};spawn();paint();return ctx.getImageData(0,0,1,1).data[3]===255 && labels.includes(targets[0].label);",
    ],
    [
      "tick",
      "function tick",
      "Advance the simulation",
      "Write tick(now): limit elapsed time, spawn on schedule, move targets, remove landed cards, deduct shields, repaint and request another frame while running.",
      "Measure time in seconds. A cap avoids large jumps after a pause.",
      'running=true;last=1000;spawnIn=10;targets=[{x:50,y:254,label:"1 + 1",answer:2}];tick(1020);cancelAnimationFrame(frame);return shields===2 && targets.length===0;',
    ],
    [
      "answer",
      '$("answerForm").onsubmit',
      "Score a catch",
      "Handle form submission. Prevent navigation, ignore idle rounds, find one target with the entered sum, remove it and award one point. Clear and refocus the input.",
      "Use valueAsNumber. Removing one index preserves other targets with the same answer.",
      'running=true;targets=[{label:"2 + 3",answer:5,x:40,y:20}];enter("#answer","5");get("#answerForm").requestSubmit();return score===1 && targets.length===0 && get("#answer").value==="";',
    ],
    [
      "launch",
      '$("go").onclick',
      "Launch and restart the game",
      "Handle Start. Reset all round values, cancel old animation, focus the answer and start tick. Paint and report once on first load.",
      "A restart should reset the score even after a previous round.",
      'score=9;tap("#go");cancelAnimationFrame(frame);return running && score===0 && shields===3 && result().includes("Score 0");',
    ],
  ],
};
export function scriptSteps(day, source) {
  const raw = source.split("<script>")[1].split("</script>")[0];
  const lines = raw
    .split("\n")
    .map((l) => l.replace(/^      /, ""))
    .filter((l) => !l.trimStart().startsWith("//"));
  const blocks = [
    [
      "lookup",
      "const $",
      "Find a control by ID",
      "Write a helper named $ that returns document.getElementById(id).",
      "Keep the id argument as a parameter so one helper can read any control.",
      'return $("missing-id")===null && $("' +
        (day === 30
          ? "poster"
          : day === 40
            ? "scene"
            : day === 50
              ? "front"
              : "go") +
        '")!==null;',
    ],
    ...plans[day],
  ];
  const offsets = blocks.map((b) => lines.findIndex((l) => l.startsWith(b[1])));
  if (offsets.some((p, i) => p < 0 || (i > 0 && p <= offsets[i - 1])))
    throw Error("Script outline no longer matches Day " + day);
  return blocks
    .map(([id, , title, task, hint, body], i) => ({
      id,
      place: "script",
      title,
      task,
      hint,
      example: lines
        .slice(offsets[i], offsets[i + 1] ?? lines.length)
        .join("\n")
        .trim(),
      test: "(()=>{" + body + "})()",
    }))
    .flatMap((s) => breakDown(day, s));
}

function breakDown(day, s) {
  if (day === 60 && s.id === "state") {
    const storageKey = "spp-pocket-kanban";
    return [
      {
        ...s,
        cases: [
          {
            label: "Restore the saved task and its stage",
            storage: { [storageKey]: '[{"name":"Soundcheck","stage":1}]' },
            test: 'state.length===1 && state[0].name==="Soundcheck" && state[0].stage===1',
          },
          {
            label: "Recover with an empty board when saved JSON is broken",
            storage: { [storageKey]: "{" },
            test: "Array.isArray(state) && state.length===0",
          },
          {
            label: "Ignore tasks with an invalid stage",
            storage: { [storageKey]: '[{"name":"Soundcheck","stage":9}]' },
            test: "Array.isArray(state) && state.length===0",
          },
        ],
      },
    ];
  }
  // The long capstone functions grow inside a learner-written function shell.
  // Each addition runs against the code built in the preceding steps.
  if (day === 50 && s.id === "compute") {
    const start = s.example.indexOf("function luminance"),
      end = s.example.indexOf("const front");
    return [
      {
        ...s,
        id: "luminance",
        title: "Decode a color",
        task: "Write luminance(hex). Split the six hex digits into red, green and blue pairs. Parse each pair in base 16 and divide by 255. For each value v, use v / 12.92 when v ≤ 0.04045; otherwise use ((v + 0.055) / 1.055) ** 2.4. Return the weighted sum of the three results.",
        hint: "The red, green and blue weights are 0.2126, 0.7152 and 0.0722.",
        example: s.example.slice(start, end).trim().replace(/\n  /g, "\n"),
        test: 'Math.abs(luminance("#000000"))<0.00001 && Math.abs(luminance("#ffffff")-1)<0.00001 && Math.abs(luminance("#ff0000")-.2126)<.001 && Math.abs(luminance("#808080")-.21586)<.001',
      },
      {
        ...s,
        title: "Compare the two inks",
        task: "In update(), read #front and #back, call luminance on each, and paint #sample with the selected colors. Divide (lighter + 0.05) by (darker + 0.05). Display two decimals followed by “ to 1” in #result.",
        hint: "Black on white should give 21.00 to 1.",
        example: "function update() {\n  " + s.example.slice(end),
      },
    ];
  }
  if (day !== 100 || s.id !== "paint") return [s];
  const pieces = [
    [
      'ctx.fillStyle = "#192e47"',
      "Paint a night sky",
      "Fill the canvas with an opaque night color using fillRect(0, 0, 600, 320).",
      "Set fillStyle before drawing the rectangle.",
      "(()=>{paint();return ctx.getImageData(0,0,1,1).data[3]===255})()",
    ],
    [
      "for (let i = 0; i < 38",
      "Scatter the stars",
      "Draw 38 small stars, each at most five pixels across and tall. Use the loop index to spread the positions across the sky.",
      "The remainder operator wraps coordinates into the drawing area.",
      "(()=>{let n=0;ctx.fillRect=(x,y,w,h)=>{if(w>0&&w<=5&&h>0&&h<=5)n++};paint();return n===38})()",
    ],
    [
      "for (let i = 0; i < 17",
      "Build the skyline",
      "Draw a row of 17 buildings at the bottom. Give each a window and vary the height with its index.",
      "Subtract a building’s height from 320 to anchor its base.",
      "(()=>{let n=0;ctx.fillRect=(x,y,w,h)=>{if(w>0&&w<canvas.width&&h>0&&y>0&&Math.abs(y+h-canvas.height)<1)n++};paint();return n===17})()",
    ],
    [
      "ctx.textAlign",
      "Draw the falling cards",
      "For each target, paint a light card and draw its label centered at the target position.",
      "Use fillText to put the arithmetic on the card.",
      s.test,
    ],
  ];
  const body = s.example
    .slice(s.example.indexOf("{") + 1, s.example.lastIndexOf("}"))
    .trim();
  const starts = pieces.map((row) => body.indexOf(row[0]));
  return [
    {
      ...s,
      block: true,
      title: "Define the paint function",
      task: "Create an empty function named paint. The next steps add drawing commands inside it.",
      hint: "Use function paint() followed by a pair of braces.",
      example: "function paint() {\n}",
      test: 'typeof paint==="function"',
    },
    ...pieces.map((row, i) => ({
      id: "paint-" + i,
      place: s.id,
      lang: "javascript",
      within: "Inside paint()",
      title: row[1],
      task: row[2],
      hint: row[3],
      example: body
        .slice(starts[i], starts[i + 1] ?? body.length)
        .trim()
        .replace(/\n  /g, "\n"),
      test: row[4],
    })),
  ];
}
