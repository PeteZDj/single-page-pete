import { completePractice, practiceReward } from "./progress.js";

// Each pair rehearses a concept from its unit. A learner can retry a question with feedback.
const rounds = [
  [
    [
      "A recipe has three steps that must happen in order. Which container tells the browser that?",
      "<ol>",
      ["<ul>", "<section>"],
      "An ordered list gives each step a position. The individual steps still use <li>.",
    ],
    [
      "A link points to #maker. What belongs on the section it should jump to?",
      'id="maker"',
      ['class="maker"', 'href="maker"'],
      "A fragment link looks for the element whose ID matches the text after #.",
    ],
  ],
  [
    [
      "Which CSS property turns a square into a circle?",
      "border-radius: 50%",
      ["opacity: 50%", "padding: 50%"],
      "Equal width and height plus a 50% corner radius makes a circle.",
    ],
    [
      "How can you reuse one accent color throughout a drawing?",
      "Define a CSS custom property",
      ["Give every shape the same ID", "Set a shadow on the page"],
      "Define --accent once, then use var(--accent) wherever the drawing needs it.",
    ],
  ],
  [
    [
      "Which event updates a preview as someone types?",
      "input",
      ["submit", "blur"],
      "The input event fires after each user edit, so the preview can track the field.",
    ],
    [
      "A slider returns the text “12”. What turns it into a number for addition?",
      "Number(value)",
      ["value.trim()", "String(value)"],
      "Convert the string before adding. Otherwise the + operator can join text.",
    ],
  ],
  [
    [
      "A seat button toggles on and off. What is the smallest useful piece of state?",
      "A boolean",
      ["A timestamp", "A second copy of the page"],
      "A true or false value records which of the two states the seat is in.",
    ],
    [
      "Which operation restores the latest checkpoint from the end of an array?",
      "pop()",
      ["shift()", "sort()"],
      "A stack restores the most recently added item first.",
    ],
  ],
  [
    [
      "A search should keep only titles containing the query. Which array method fits?",
      "filter()",
      ["join()", "reverse()"],
      "Filter returns the entries that pass your matching rule.",
    ],
    [
      "What does trim() remove from a tag?",
      "Whitespace at either end",
      ["Every space between words", "All punctuation"],
      "Trim keeps the meaning of a multiword tag and cleans its edges.",
    ],
  ],
  [
    [
      "How do you store an array of objects in localStorage?",
      "Serialize it with JSON.stringify",
      ["Pass the array to parseInt", "Put the array in a CSS class"],
      "Storage holds strings. JSON.stringify preserves the array structure as text.",
    ],
    [
      "A saved project has never been opened on this device. What will getItem return?",
      "null",
      ["An empty array", "The number zero"],
      "Handle a missing entry by supplying the app’s initial state.",
    ],
  ],
  [
    [
      "What should come before drawing a separate new path on a canvas?",
      "beginPath()",
      ["close the browser tab", "setInterval()"],
      "Starting a fresh path keeps the new shape separate from earlier segments.",
    ],
    [
      "A canvas is displayed at half its drawing width. How do pointer positions map to drawing pixels?",
      "Multiply local x by canvas.width / displayed width",
      ["Use the raw screen x", "Divide local x by the page height"],
      "Subtract the canvas edge first, then scale from CSS pixels to drawing coordinates.",
    ],
  ],
  [
    [
      "Which API schedules the next frame of a browser animation?",
      "requestAnimationFrame",
      ["localStorage", "querySelectorAll"],
      "The browser calls your frame handler when it is ready to paint again.",
    ],
    [
      "A timer runs late on a busy tab. Which clock should drive elapsed time?",
      "The difference between timestamps",
      ["The number of rendered frames", "The length of the score text"],
      "Elapsed timestamps account for delays between callbacks.",
    ],
  ],
  [
    [
      "What keeps a flood fill from visiting the same tile again and again?",
      "Track visited or recolored tiles",
      ["Give every tile a timer", "Sort tiles by color name"],
      "Mark each visited cell so its neighbors cannot add it to the search again.",
    ],
    [
      "In Conway’s Life, what should all cells read when computing the next generation?",
      "The same previous generation",
      ["Neighbors already updated this turn", "A random earlier frame"],
      "Compute into a separate grid so every cell sees a consistent snapshot.",
    ],
  ],
  [
    [
      "How can a Lights Out game generate a puzzle with a known solution?",
      "Apply legal moves to a solved board",
      ["Randomize unrelated tile colors", "Require exactly five lit tiles"],
      "Reversing those toggle moves takes the board back to its solved state.",
    ],
    [
      "A particle leaves the screen and will never appear again. What should the game do?",
      "Remove it from the active particles",
      ["Keep drawing it forever", "Restart the whole level"],
      "Cleaning up expired particles keeps the animation workload bounded.",
    ],
  ],
];
export function enablePractice(unit, name, updateProgress) {
  const get = (id) => document.getElementById(id);
  const dialog = get("drill"),
    launcher = get("practice"),
    next = get("drill-next");
  const questions = rounds[unit - 1];
  if (!questions) return;
  let index = 0;
  function question() {
    const [prompt, correct, alternatives, explanation] = questions[index];
    const options = [correct, ...alternatives];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    get("drill-position").textContent =
      "Question " + (index + 1) + " of " + questions.length;
    get("drill-question").textContent = prompt;
    get("drill-feedback").textContent = "";
    next.hidden = true;
    dialog
      .querySelectorAll(".drill-progress i")
      .forEach((bar, i) => bar.classList.toggle("filled", i < index));
    const answers = get("drill-answers");
    answers.replaceChildren(
      ...options.map((option) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.onclick = () => {
          if (option !== correct) {
            button.disabled = true;
            button.className = "retry";
            get("drill-feedback").textContent =
              explanation + " Try another answer.";
            return;
          }
          button.className = "correct";
          for (const choice of answers.children) choice.disabled = true;
          dialog
            .querySelectorAll(".drill-progress i")
            [index].classList.add("filled");
          if (index === questions.length - 1) {
            const first = completePractice(unit);
            updateProgress();
            get("drill-feedback").textContent =
              explanation +
              (first
                ? " Round complete! +" + practiceReward + " XP."
                : " Round complete! Today’s practice is recorded.");
            next.textContent = "Back to my lesson";
          } else {
            get("drill-feedback").textContent = "Correct. " + explanation;
            next.textContent = "Next question";
          }
          next.hidden = false;
          next.focus();
        };
        return button;
      }),
    );
  }
  launcher.disabled = false;
  launcher.onclick = () => {
    index = 0;
    get("drill-unit").textContent = name;
    question();
    dialog.showModal();
  };
  next.onclick = () => {
    if (index === questions.length - 1) dialog.close();
    else {
      index++;
      question();
      get("drill-answers").firstElementChild.focus();
    }
  };
}
