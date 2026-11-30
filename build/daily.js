import { read, credit, today } from "./state.js";
const bank = [
  [
    "What does <h1> communicate?",
    "The page’s main heading",
    "The browser tab title",
    "A clickable link",
    "Use h1 for the page heading and title for the browser tab.",
  ],
  [
    "Which attribute makes a label point to an input’s id?",
    "for",
    "href",
    "src",
    "Matching for and id lets you focus the field by clicking the label.",
  ],
  [
    "Which event fires as a text field changes?",
    "input",
    "submit",
    "load",
    "An input listener can update a preview on every edit.",
  ],
  [
    "Which property creates space inside a border?",
    "padding",
    "margin",
    "outline",
    "Padding sits between the content and its border.",
  ],
  [
    "What does document.getElementById return for a missing id?",
    "null",
    "An empty array",
    "false",
    "Check for null before using an element that might be missing.",
  ],
  [
    "What does preventDefault() do on form submission?",
    "Stops the browser’s default form navigation",
    "Deletes the form",
    "Resets every input",
    "The handler can process the answer on the current page.",
  ],
  [
    "What does array.filter(test) return?",
    "The entries that pass the test",
    "Only the first match",
    "A sorted copy",
    "Filter creates a new array and preserves the matching entries’ order.",
  ],
  [
    "Where does a fragment link point?",
    "An element with a matching id",
    "The first CSS class",
    "The page title",
    "An href of #maker points to the element whose id is maker.",
  ],
  [
    "Which function schedules the next paint in an animation?",
    "requestAnimationFrame",
    "JSON.stringify",
    "getComputedStyle",
    "The callback receives a timestamp for measuring elapsed time.",
  ],
  [
    "Why convert an array with JSON.stringify before saving it?",
    "localStorage stores strings",
    "It sorts the entries",
    "It makes a backup copy on a server",
    "Parse that string when restoring the array.",
  ],
  [
    "What does ctx.clearRect do?",
    "Erases pixels in a rectangle",
    "Adds a canvas element",
    "Resizes the drawing buffer",
    "Pass the buffer width and height to clear the whole drawing.",
  ],
  [
    "Which CSS value shares available grid space?",
    "1fr",
    "100ms",
    "1deg",
    "The fr unit distributes remaining space among grid tracks.",
  ],
];
export function daily(dialog, onCredit) {
  let sessionDay, round, index;
  const title = dialog.querySelector(".q-title"),
    list = dialog.querySelector(".q-answers"),
    feedback = dialog.querySelector(".q-feedback"),
    next = dialog.querySelector(".q-next");
  function question() {
    if (today() !== sessionDay) {
      start();
      return;
    }
    const q = round[index];
    dialog.querySelector(".q-count").textContent =
      "Question " + (index + 1) + " of 3";
    title.textContent = q[0];
    feedback.textContent = "";
    next.hidden = true;
    const options = q.slice(1, 4);
    const offset = (index + Number(sessionDay.slice(-2))) % 3;
    options.push(...options.splice(0, offset));
    list.replaceChildren(
      ...options.map((label) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => {
          if (today() !== sessionDay) {
            start();
            return;
          }
          b.disabled = true;
          const correct = label === q[1];
          b.className = correct ? "correct" : "retry";
          feedback.textContent = (correct ? "Correct. " : "Try again. ") + q[4];
          if (!correct) return;
          for (const item of list.children) item.disabled = true;
          if (index === 2) {
            const points = credit("daily:" + sessionDay, 10);
            feedback.textContent +=
              " " +
              (points
                ? "+10 XP for today’s check-in."
                : "Today’s check-in is already recorded.");
            onCredit();
          }
          next.hidden = false;
          next.textContent = index === 2 ? "Finish check-in" : "Next question";
          next.focus();
        };
        return b;
      }),
    );
  }
  function start() {
    sessionDay = today();
    const n = Math.floor(Date.parse(sessionDay + "T12:00:00Z") / 86400000);
    round = [0, 4, 8].map((k) => bank[(n + k) % bank.length]);
    index = 0;
    question();
  }
  next.onclick = () => {
    if (index === 2) dialog.close();
    else {
      index++;
      question();
      list.firstChild.focus();
    }
  };
  return () => {
    start();
    dialog.showModal();
  };
}
export const checkedIn = () => read("earned:daily:" + today()) !== null;
