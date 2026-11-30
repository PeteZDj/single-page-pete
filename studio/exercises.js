// Each starter removes one focused part of the working project. Checks exercise observable behavior.
export const exercises = [
  // Day 1
  {
    task: "Make “Meet the maker” jump to the introduction section.",
    target: 'href="#maker"',
    starter: 'href="#"',
    check: async ({ get, assert }) => {
      assert(
        "The link points to the maker section",
        get(".lesson a").hash === "#maker" && !!get("#maker"),
      );
    },
  },
  // Day 2
  {
    task: "Put all three cooking steps inside an ordered list.",
    target:
      "<ol>\n          <li>Simmer ginger in water for two minutes.</li>\n          <li>Add milk and tea. Bring back to a simmer.</li>\n          <li>Strain into two cups.</li>\n        </ol>",
    starter:
      "<ul>\n          <li>Simmer ginger in water for two minutes.</li>\n          <li>Add milk and tea. Bring back to a simmer.</li>\n          <li>Strain into two cups.</li>\n        </ul>",
    check: async ({ all, assert }) => {
      assert("Three numbered steps", all(".lesson ol > li").length === 3);
    },
  },
  // Day 3
  {
    task: "Mark the drummer’s words as a block quotation inside the figure.",
    target: "<blockquote>Leave room between the kicks.</blockquote>",
    starter: "<p>Leave room between the kicks.</p>",
    check: async ({ get, assert }) => {
      assert(
        "Quotation and caption share a figure",
        !!get("figure blockquote") && !!get("figure figcaption"),
      );
    },
  },
  // Day 4
  {
    task: "Give the concert table a caption that reads Friday sessions.",
    target: "<caption>",
    starter: "<caption hidden>",
    check: async ({ get, assert }) => {
      assert(
        "Visible Friday sessions caption",
        get("caption")?.innerText.trim() === "Friday sessions" &&
          get("caption").getBoundingClientRect().height > 0,
      );
    },
  },
  // Day 5
  {
    task: "Make Arrival the disclosure that opens when the page loads.",
    target: "<details open>",
    starter: "<details>",
    check: async ({ get, all, assert }) => {
      assert("Arrival starts expanded", get("details").open === true);
      assert("Equipment starts closed", !all("details")[1].open);
    },
  },
  // Day 6
  {
    task: "Pair Crew call with its 06:15 value using a description detail.",
    target: "<dd>06:15</dd>",
    starter: "<span>06:15</span>",
    check: async ({ get, assert }) => {
      assert(
        "Crew call has a description detail",
        get("dl dt + dd")?.textContent.trim() === "06:15",
      );
    },
  },
  // Day 7
  {
    task: "Push each price to the far end of its menu row using flexbox.",
    target:
      ".menu li {\n        display: flex;\n        justify-content: space-between;",
    starter:
      ".menu li {\n        display: flex;\n        justify-content: flex-start;",
    check: async ({ get, assert }) => {
      assert(
        "Prices align with the right edge",
        Math.abs(
          get(".menu li").getBoundingClientRect().right -
            get(".menu li b").getBoundingClientRect().right,
        ) < 4,
      );
    },
  },
  // Day 8
  {
    task: "Turn the habitats container into a grid so its responsive tracks can take effect.",
    target: ".habitats {\n        display: grid;",
    starter: ".habitats {\n        display: block;",
    check: async ({ style, assert }) => {
      assert(
        "Habitat cards use grid layout",
        style(".habitats").display === "grid",
      );
    },
  },
  // Day 9
  {
    task: "Apply a dashed outline around the ticket to suggest a tear-off edge.",
    target: "2px dashed",
    starter: "2px solid",
    check: async ({ style, assert }) => {
      assert(
        "Ticket has a perforated edge",
        style(".ticket").borderTopStyle === "dashed",
      );
    },
  },
  // Day 10
  {
    task: "Keep each color study square at every card width.",
    target: "aspect-ratio: 1;",
    starter: "aspect-ratio: 2;",
    check: async ({ get, assert }) => {
      const r = get(".study").getBoundingClientRect();
      assert(
        "The study is square",
        r.width > 0 && Math.abs(r.width - r.height) < 2,
      );
    },
  },
  // Day 11
  {
    task: "Restore the background rule to the sunrise scene by matching its class.",
    target: ".paper-sunrise {",
    starter: ".sunrise-draft {",
    check: async ({ style, assert }) => {
      assert(
        "Sun and horizon are both visible layers",
        style(".paper-sunrise").backgroundImage.includes("radial-gradient") &&
          style(".paper-sunrise").backgroundImage.includes("linear-gradient"),
      );
    },
  },
  // Day 12
  {
    task: "Turn the square record sleeve into a circular disc.",
    target: "border-radius: 50%;",
    starter: "border-radius: 0;",
    check: async ({ style, assert }) => {
      assert(
        "The vinyl has a circular edge",
        style(".vinyl-record").borderTopLeftRadius === "50%",
      );
    },
  },
  // Day 13
  {
    task: "Apply the diagonal stripe rule to the signal flag.",
    target: ".signal-flag {",
    starter: ".flag-draft {",
    check: async ({ style, assert }) => {
      assert(
        "Flag displays diagonal color bands",
        style(".signal-flag").backgroundImage.includes("linear-gradient"),
      );
    },
  },
  // Day 14
  {
    task: "Seat each tower on the baseline at the bottom of the skyline.",
    target: "align-items: end;",
    starter: "align-items: start;",
    check: async ({ all, assert }) => {
      const blocks = all(".city-skyline i");
      assert(
        "Different-height towers share a baseline",
        Math.abs(
          blocks[0].getBoundingClientRect().bottom -
            blocks[1].getBoundingClientRect().bottom,
        ) < 2,
      );
    },
  },
  // Day 15
  {
    task: "Reconnect the foreground mountain rule to the scene’s after pseudo-element.",
    target: ".paper-peaks::after {\n        background:",
    starter: ".missing-peak::after {\n        background:",
    check: async ({ get, assert }) => {
      assert(
        "The foreground uses its own ridge",
        getComputedStyle(get(".paper-peaks"), "::after").clipPath !==
          getComputedStyle(get(".paper-peaks"), "::before").clipPath,
      );
    },
  },
  // Day 16
  {
    task: "Make the orbit animation repeat continuously.",
    target: "6s linear infinite",
    starter: "6s linear 1",
    check: async ({ assert }) => {
      assert(
        "The orbit repeats continuously",
        [...document.styleSheets[0].cssRules].some(
          (r) =>
            r.selectorText === ".orbit-study i" &&
            r.style.animationIterationCount === "infinite",
        ),
      );
    },
  },
  // Day 17
  {
    task: "Make the Dusk checkbox select the night sky.",
    target: "#dusk:checked ~ .daylight",
    starter: "#dusk:disabled ~ .daylight",
    check: async ({ style, tap, assert }) => {
      const before = style(".daylight").backgroundImage;
      tap("#dusk");
      assert(
        "Checking Dusk changes the sky",
        style(".daylight").backgroundImage !== before,
      );
    },
  },
  // Day 18
  {
    task: "Flip the exhibit when the checkbox is checked.",
    target: "#flip:checked ~ .flipcard",
    starter: "#flip:disabled ~ .flipcard",
    check: async ({ style, tap, assert, wait }) => {
      tap("#flip");
      await wait(550);
      assert(
        "Turning the card rotates it",
        style(".flipcard").transform !== "none",
      );
    },
  },
  // Day 19
  {
    task: "Make the specimen editable directly in the page.",
    target: 'contenteditable="true"',
    starter: 'contenteditable="false"',
    check: async ({ get, assert }) => {
      assert(
        "Visitors can type into the specimen",
        get(".specimen").isContentEditable,
      );
    },
  },
  // Day 20
  {
    task: "Set the bass channel to a 45% fill using its custom property.",
    target: "--level: 45%",
    starter: "--level: 0%",
    check: async ({ style, assert }) => {
      assert(
        "Bass fill is 45%",
        style(".channels figure").getPropertyValue("--level").trim() === "45%",
      );
    },
  },
  // Day 21
  {
    task: "Use a fallback name when the typed name is empty.",
    target: '|| "friend"',
    starter: '|| ""',
    check: async ({ enter, result, assert }) => {
      enter("#name", "   ");
      assert("Empty name greets a friend", result() === "Hello, friend!");
      enter("#name", "Pete");
      assert("Typed name appears", result() === "Hello, Pete!");
    },
  },
  // Day 22
  {
    task: "Convert beats per minute into milliseconds per beat.",
    target: "60000 / bpm",
    starter: "bpm",
    check: async ({ enter, result, assert }) => {
      enter("#tempo", "120");
      assert("120 BPM gives 500 ms", result().includes("500 ms"));
      enter("#tempo", "60");
      assert("60 BPM gives 1000 ms", result().includes("1000 ms"));
    },
  },
  // Day 23
  {
    task: "Divide the bill by the number of guests before formatting the amount.",
    target: "(bill / guests).toFixed",
    starter: "(bill).toFixed",
    check: async ({ enter, result, assert }) => {
      enter("#bill", "900");
      enter("#guests", "3");
      assert("Three shares of 300", result().includes("300.00"));
      enter("#guests", "0");
      assert("Zero guests are rejected", result().includes("positive"));
    },
  },
  // Day 24
  {
    task: "Add the freezing-point offset in the Fahrenheit conversion.",
    target: "(c * 9) / 5 + 32",
    starter: "(c * 9) / 5",
    check: async ({ enter, result, assert }) => {
      enter("#c", "0");
      assert("Freezing point is 32°F", result().includes("32.0"));
      enter("#c", "100");
      assert("Boiling point is 212°F", result().includes("212.0"));
    },
  },
  // Day 25
  {
    task: "Convert the reading estimate from minutes to seconds.",
    target: "(words * 60) / pace",
    starter: "words / pace",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "one two three four five six seven eight nine ten");
      enter("#pace", "200");
      assert("Ten words take three seconds", result().includes("3 s at"));
    },
  },
  // Day 26
  {
    task: "Paint the swatch with the computed RGB color.",
    target: '$("swatch").style.background = color;',
    starter: "// Paint the swatch here.",
    check: async ({ style, enter, assert }) => {
      enter("#red", "255");
      enter("#green", "0");
      enter("#blue", "0");
      assert(
        "Pure red fills the swatch",
        style("#swatch").backgroundColor === "rgb(255, 0, 0)",
      );
    },
  },
  // Day 27
  {
    task: "Assign the paired corner radii to the tile.",
    target: '$("tile").style.borderRadius = radius;',
    starter: "// Apply the radii here.",
    check: async ({ style, enter, assert }) => {
      enter("#a", "50");
      enter("#b", "0");
      assert(
        "Opposite pair rounds off",
        style("#tile").borderTopLeftRadius === "50%" &&
          parseFloat(style("#tile").borderTopRightRadius) === 0,
      );
    },
  },
  // Day 28
  {
    task: "Calculate frames from duration and frame rate.",
    target: "seconds * fps",
    starter: "seconds",
    check: async ({ enter, result, assert }) => {
      enter("#seconds", "2.5");
      enter("#fps", "24");
      assert("The shot contains 60 frames", result() === "60 frames");
    },
  },
  // Day 29
  {
    task: "Apply the width and height units as the frame’s aspect ratio.",
    target: '$("frame").style.aspectRatio = w + " / " + h;',
    starter: "// Apply the crop ratio here.",
    check: async ({ get, enter, assert }) => {
      enter("#w", "4");
      enter("#h", "3");
      const r = get("#frame").getBoundingClientRect();
      assert("4 by 3 crop", Math.abs(r.width / r.height - 4 / 3) < 0.02);
    },
  },
  // Day 30
  {
    task: "Use the visitor’s ink choice to color the poster letters.",
    target: '$("poster").style.color = $("ink").value;',
    starter: "// Apply the ink here.",
    check: async ({ style, enter, assert }) => {
      enter("#ink", "#ff0000");
      assert("Ink changes to red", style("#poster").color === "rgb(255, 0, 0)");
    },
  },
  // Day 31
  {
    task: "Increment the stored score on every Count click.",
    target: "score += 1;",
    starter: "// Update the count here.",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      tap("#go");
      assert("Two clicks count to two", result().endsWith("2"));
      tap("#reset");
      assert("Reset returns to zero", result().endsWith("0"));
    },
  },
  // Day 32
  {
    task: "Finish the submit handler. Append each nonblank item, clear the draft after a successful add, and keep earlier rows.",
    target:
      "REGEX:const item = draft\\.value\\.trim\\(\\);[\\s\\S]*?draft\\.focus\\(\\);",
    starter: "// TODO: validate the draft, append a row, and clear the field.",
    check: async ({ get, all, enter, assert }) => {
      const add = (v) => {
        enter("#draft", v);
        get("#form").requestSubmit();
      };
      add("Tea");
      assert("Submit appends Tea", get("#items li")?.textContent === "Tea");
      assert("The input clears", get("#draft").value === "");
      add("Milk");
      add("   ");
      assert(
        "Earlier items stay and blanks are skipped",
        all("#items li")
          .map((x) => x.textContent)
          .join("|") === "Tea|Milk",
      );
    },
  },
  // Day 33
  {
    task: "Advance the cue index and wrap it to zero after the last cue.",
    target: "(index + 1) % cues.length",
    starter: "index",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      assert("Second cue appears", result() === "Open the curtain");
      tap("#go");
      tap("#go");
      tap("#go");
      assert("Fourth advance wraps", result() === "House lights down");
    },
  },
  // Day 34
  {
    task: "Keep just the last five die rolls.",
    target: "rolls.length = Math.min(rolls.length, 5);",
    starter: "// Limit the history here.",
    check: async ({ tap, result, assert }) => {
      for (let i = 0; i < 6; i++) tap("#go");
      assert("Only five rolls remain", result().split(" · ").length === 5);
    },
  },
  // Day 35
  {
    task: "Reject guesses above 20 before giving a clue.",
    target: " || n > 20",
    starter: "",
    check: async ({ get, enter, result, assert }) => {
      const initial = result();
      enter("#guess", "21");
      get("#game").requestSubmit();
      assert(
        "Out-of-range guess leaves the prompt alone",
        result() === initial,
      );
    },
  },
  // Day 36
  {
    task: "Toggle the revealed flag when the card is flipped.",
    target: "revealed = !revealed;",
    starter: "// Change the displayed side.",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      assert("Flip reveals the paragraph tag", result() === "<p>");
      tap("#next");
      assert("Next starts on its question", result().includes("?"));
    },
  },
  // Day 37
  {
    task: "Take the oldest track from the queue when Play next is pressed.",
    target: "queue.shift()",
    starter: "queue.pop()",
    check: async ({ tap, enter, result, assert }) => {
      enter("#track", "First");
      tap("#go");
      enter("#track", "Second");
      tap("#go");
      tap("#play");
      assert("First queued track plays first", result() === "Playing First");
    },
  },
  // Day 38
  {
    task: "Restore the most recently saved draft and remove that checkpoint.",
    target: "history.pop()",
    starter: "history.shift()",
    check: async ({ get, tap, enter, assert }) => {
      enter("#entry", "A");
      tap("#go");
      enter("#entry", "B");
      tap("#go");
      tap("#undo");
      assert("Latest checkpoint restored first", get("#entry").value === "B");
    },
  },
  // Day 39
  {
    task: "Remove a seat from the selection when it is clicked a second time.",
    target: "selected.delete(seat)",
    starter: "selected.add(seat)",
    check: async ({ get, tap, assert }) => {
      tap("#board button");
      tap("#board button");
      assert(
        "Second click releases seat",
        get("#board button").getAttribute("aria-pressed") === "false",
      );
    },
  },
  // Day 40
  {
    task: "Follow each choice’s destination when its button is clicked.",
    target: "visit(destination)",
    starter: 'visit("trail")',
    check: async ({ get, tap, assert }) => {
      tap("#board button");
      assert(
        "River route reaches the ferry",
        get("#scene").textContent.includes("ferry"),
      );
    },
  },
  // Day 41
  {
    task: "Replace each run of separators in the title with one dash.",
    target: '.replace(/[^a-z0-9]+/g, "-")',
    starter: '.replace(/[^a-z0-9]+/g, "")',
    check: async ({ enter, result, assert }) => {
      enter("#title", "Café at Dawn!");
      assert("Slug keeps word boundaries", result() === "cafe-at-dawn");
    },
  },
  // Day 42
  {
    task: "Sort book numbers by numeric value inside their titles.",
    target: "numeric: true",
    starter: "numeric: false",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "Book 10\nBook 2");
      assert("Book 2 sorts before Book 10", result().startsWith("Book 2"));
    },
  },
  // Day 43
  {
    task: "Remove duplicate normalized tags using a Set.",
    target: "[...new Set(tags)]",
    starter: "[...tags]",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "Art, art, CSS");
      assert("One copy of each tag", result() === "#art #css");
    },
  },
  // Day 44
  {
    task: "Match the query anywhere in the sample’s lowercase name.",
    target: ".includes(query)",
    starter: ".startsWith(query)",
    check: async ({ enter, result, assert }) => {
      enter("#query", "kick");
      assert(
        "Both kick samples appear",
        result().includes("Deep kick") && result().includes("Kick rim"),
      );
    },
  },
  // Day 45
  {
    task: "Divide the sum by the number of scores to calculate the mean.",
    target: " / scores.length",
    starter: " / 1",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "2,4,6");
      assert("Mean of 2, 4 and 6 is 4", result().includes("Mean 4.00"));
    },
  },
  // Day 46
  {
    task: "Increase the old word count when you encounter that word again.",
    target: "(counts.get(word) || 0) + 1",
    starter: "1",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "Rain rain sun");
      assert("Repeated word counted twice", result().includes("rain × 2"));
    },
  },
  // Day 47
  {
    task: "Put a slash between encoded words and a space between letters.",
    target: '.join(" / ")',
    starter: '.join(" ")',
    check: async ({ enter, result, assert }) => {
      enter("#message", "SOS NOW");
      assert(
        "Word gap remains audible on paper",
        result() === "... --- ... / -. --- .--",
      );
    },
  },
  // Day 48
  {
    task: "Accumulate every receipt amount into the total.",
    target: "total += amount;",
    starter: "total = amount;",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "Tea,50\nRice,120");
      assert("Both rows contribute", result().includes("170.00"));
    },
  },
  // Day 49
  {
    task: "Report names that are in the newer credits but absent from the originals.",
    target: "!before.has(name)",
    starter: "before.has(name)",
    check: async ({ enter, result, assert }) => {
      enter("#entry", "Ali\nJo");
      enter("#newer", "Ali\nJay");
      assert("Jay is added", result().includes("Added · Jay"));
    },
  },
  // Day 50
  {
    task: "Place the brighter luminance above the darker one in the ratio.",
    target: "(a, b) => b - a",
    starter: "(a, b) => a - b",
    check: async ({ enter, result, assert }) => {
      enter("#front", "#000000");
      enter("#back", "#ffffff");
      assert("Black and white give 21 to 1", result() === "21.00 to 1");
    },
  },
  // Day 51
  {
    task: "Save the newly typed journal text when input changes.",
    target: 'state = $("entry").value;',
    starter: "// Capture the current draft.",
    check: async ({ enter, assert }) => {
      enter("#entry", "Studio notes");
      assert(
        "Draft persisted",
        JSON.parse(localStorage.getItem("spp-scratch-journal")) ===
          "Studio notes",
      );
    },
  },
  // Day 52
  {
    task: "Apply the restored theme name to the body.",
    target: "document.body.dataset.theme = state;",
    starter: "// Select the body palette.",
    check: async ({ enter, assert }) => {
      enter("#theme", "Night", "change");
      assert(
        "Night palette is selected",
        document.body.dataset.theme === "Night",
      );
    },
  },
  // Day 53
  {
    task: "Update the progress element using the current glass count.",
    target: '$("gauge").value = state;',
    starter: "// Synchronize the progress bar.",
    check: async ({ get, tap, assert }) => {
      tap("#go");
      tap("#go");
      assert("Gauge reaches two", get("#gauge").value === 2);
    },
  },
  // Day 54
  {
    task: "Store the checkbox value under the matching equipment name.",
    target: "state[name] = box.checked;",
    starter: "// Remember this piece of kit.",
    check: async ({ tap, result, assert }) => {
      tap("#kit input");
      assert("One item packed", result().startsWith("1 /"));
      assert(
        "Camera is stored",
        JSON.parse(localStorage.getItem("spp-packing-board"))?.Camera === true,
      );
    },
  },
  // Day 55
  {
    task: "Accumulate expenses in cents rather than overwriting the last expense.",
    target: "+= cents",
    starter: "= cents",
    check: async ({ tap, enter, result, assert }) => {
      enter("#amount", "1.10");
      tap("#go");
      enter("#amount", "2.20");
      tap("#go");
      assert("Food total is 3.30", result().includes("3.30"));
    },
  },
  // Day 56
  {
    task: "Invert only the clicked day in the seven-day array.",
    target: "state[i] = !state[i];",
    starter: "// Toggle this day.",
    check: async ({ tap, result, assert }) => {
      tap("#board button");
      assert("One practice day selected", result().startsWith("1 "));
    },
  },
  // Day 57
  {
    task: "Save the new passage after advancing the bookmark.",
    target: "state++;",
    starter: "// Advance one passage.",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      assert("Passage two opens", result().includes("Passage 2"));
    },
  },
  // Day 58
  {
    task: "Collect each swatch only once.",
    target: "if (!state.includes(ink)) state.push(ink);",
    starter: "state.push(ink);",
    check: async ({ all, tap, assert }) => {
      tap("#go");
      tap("#go");
      assert("Duplicate ink stays a single swatch", all(".chip").length === 1);
    },
  },
  // Day 59
  {
    task: "Increase the selected candidate’s vote count.",
    target: "state[i]++;",
    starter: "// Record this vote.",
    check: async ({ tap, result, assert }) => {
      tap("#keys");
      tap("#keys");
      tap("#bass");
      assert("Keys earns 67 percent", result().includes("67%"));
    },
  },
  // Day 60
  {
    task: "Advance the selected task to the next stage.",
    target: "task.stage++;",
    starter: "// Advance the stage.",
    check: async ({ all, tap, enter, assert }) => {
      enter("#task", "Record intro");
      tap("#go");
      tap("#board button");
      assert(
        "Task appears in Doing",
        all("#board section")[1].textContent.includes("Record intro"),
      );
    },
  },
  // Day 61
  {
    task: "Read the grid spacing from the slider.",
    target: 'Number($("gap").value)',
    starter: "20",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#gap", "40");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 62
  {
    task: "Draw the number of petals selected by the user.",
    target: 'Number($("n").value)',
    starter: "9",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#n", "5");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 63
  {
    task: "Use the slider’s amplitude for the wave.",
    target: 'Number($("amp").value)',
    starter: "65",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#amp", "0");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 64
  {
    task: "Update the inner frequency of the spirograph.",
    target: 'Number($("freq").value)',
    starter: "4",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#freq", "7");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 65
  {
    task: "Scale the dots using the selected radius.",
    target: 'Number($("radius").value)',
    starter: "9",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#radius", "4");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 66
  {
    task: "Initialize the terrain generator with the chosen seed.",
    target: 'Number($("seed").value)',
    starter: "17",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#seed", "18");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 67
  {
    task: "Read the maximum branching depth from the slider.",
    target: 'Number($("depth").value)',
    starter: "6",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#depth", "2");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 68
  {
    task: "Use the selected angle in the ball’s flight calculation.",
    target: 'Number($("angle").value)',
    starter: "45",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#angle", "25");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 69
  {
    task: "Draw the number of tick divisions chosen on the dial.",
    target: 'Number($("ticks").value)',
    starter: "12",
    check: async ({ get, enter, assert }) => {
      const before = get("canvas").toDataURL();
      enter("#ticks", "6");
      assert(
        "Changing the control redraws the geometry",
        get("canvas").toDataURL() !== before,
      );
    },
  },
  // Day 70
  {
    task: "Clear the entire drawing buffer when Clear ink is clicked.",
    target: "ctx.clearRect(0, 0, canvas.width, canvas.height)",
    starter: "void 0",
    check: async ({ get, tap, assert }) => {
      const ctx = get("canvas").getContext("2d");
      ctx.fillRect(5, 5, 4, 4);
      tap("#go");
      assert(
        "Previously inked pixel clears",
        ctx.getImageData(6, 6, 1, 1).data[3] === 0,
      );
    },
  },
  // Day 71
  {
    task: "Append each lap to the ordered splits list.",
    target: '$("splits").append(li);',
    starter: "// Keep this lap in the list.",
    check: async ({ all, tap, assert }) => {
      tap("#go");
      tap("#lap");
      assert("First split appears", all("#splits li").length === 1);
    },
  },
  // Day 72
  {
    task: "Convert the chosen session length from minutes to milliseconds.",
    target: 'Number($("minutes").value) * 60000',
    starter: 'Number($("minutes").value) * 1000',
    check: async ({ enter, result, assert }) => {
      enter("#minutes", "2");
      assert("Two-minute timer displays 2:00", result() === "2:00");
    },
  },
  // Day 73
  {
    task: "Restore the idle phase after a false start so the next round can begin.",
    target: 'phase = "idle";\n        $("go").textContent',
    starter: 'phase = "waiting";\n        $("go").textContent',
    check: async ({ get, tap, assert }) => {
      tap("#go");
      tap("#go");
      tap("#go");
      assert(
        "Next attempt enters the waiting phase",
        get("#go").textContent.includes("Wait"),
      );
    },
  },
  // Day 74
  {
    task: "Record the time of each tap before estimating tempo.",
    target: "taps.push(now);",
    starter: "// Append the tap timestamp.",
    check: async ({ tap, result, assert, wait }) => {
      tap("#go");
      await wait(65);
      tap("#go");
      assert(
        "Two taps produce a tempo estimate",
        /^[1-9][0-9]* BPM$/.test(result()),
      );
    },
  },
  // Day 75
  {
    task: "Use the selected pitch as the oscillator’s reference frequency.",
    target: 'Number($("pitch").value)',
    starter: "440",
    check: async ({ tap, enter, result, assert }) => {
      enter("#pitch", "880", "change");
      tap("#go");
      assert("A5 selects 880 Hz", result() === "880 Hz");
    },
  },
  // Day 76
  {
    task: "Double frequency across twelve semitones.",
    target: "2 ** (steps[i] / 12)",
    starter: "1",
    check: async ({ all, result, assert }) => {
      all("#board button").at(-1).click();
      assert("High C reads about 523 Hz", result().includes("523.26"));
    },
  },
  // Day 77
  {
    task: "Cycle from beat one through beat four.",
    target: "(beat % 4) + 1",
    starter: "0",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      assert("The first beat is beat 1", result().startsWith("Beat 1"));
    },
  },
  // Day 78
  {
    task: "Store each pad hit with its offset and pitch.",
    target: "take.push({ offset: performance.now() - start, hz });",
    starter: "// Capture the timed hit.",
    check: async ({ tap, result, assert }) => {
      tap("#low");
      tap("#high");
      assert("Two hits recorded", result() === "2 hits");
    },
  },
  // Day 79
  {
    task: "Apply quadratic ease-out to the lower runner.",
    target: "1 - (1 - t) ** 2",
    starter: "t",
    check: async ({ get, tap, assert, wait }) => {
      tap("#go");
      await wait(180);
      assert(
        "Eased runner leads the linear runner",
        parseFloat(get("#ease").style.left) >
          parseFloat(get("#linear").style.left),
      );
    },
  },
  // Day 80
  {
    task: "Ignore taps until the round starts.",
    target: "if (start === null) return;",
    starter: "// Guard the idle state.",
    check: async ({ tap, result, assert }) => {
      const before = result();
      tap("#tap");
      assert("Tapping before Start leaves feedback alone", result() === before);
    },
  },
  // Day 81
  {
    task: "Mark a match when the midpoint equals the target.",
    target: "found = true;",
    starter: "// Mark this value as found.",
    check: async ({ tap, enter, result, assert }) => {
      enter("#target", "22");
      tap("#go");
      assert("22 is found", result().includes("Found"));
    },
  },
  // Day 82
  {
    task: "Put the held value in the gap after shifting larger items.",
    target: "data[j + 1] = next;",
    starter: "// Fill the insertion gap.",
    check: async ({ enter, result, assert }) => {
      enter("#values", "4,2,3");
      assert("Final row is sorted", result().trim().endsWith("2 3 4"));
    },
  },
  // Day 83
  {
    task: "Return the merged run so its parent merge can consume it.",
    target: "return merged;",
    starter: "return group;",
    check: async ({ enter, result, assert }) => {
      enter("#values", "8,3,6,1");
      assert("Final merge is sorted", result().includes("Sorted · 1 3 6 8"));
    },
  },
  // Day 84
  {
    task: "Count the current symbol when it extends the last run.",
    target: "last.count++",
    starter: "last.count += 0",
    check: async ({ enter, result, assert }) => {
      enter("#symbols", "AAABB");
      assert(
        "Both run lengths are correct",
        result().includes("3×A") && result().includes("2×B"),
      );
    },
  },
  // Day 85
  {
    task: "Match a closing delimiter against the last opening delimiter.",
    target: "stack.pop()",
    starter: "stack.shift()",
    check: async ({ enter, result, assert }) => {
      enter("#expression", "([])");
      assert("Nested pair balances", result() === "Balanced");
      enter("#expression", "([)]");
      assert("Crossed pair fails", result().includes("Mismatch"));
    },
  },
  // Day 86
  {
    task: "Make the cost of the zero-amount subproblem zero.",
    target: "cost[0] = 0;",
    starter: "cost[0] = 1;",
    check: async ({ tap, enter, result, assert }) => {
      enter("#amount", "6");
      tap("#go");
      assert("Six takes two three-unit coins", result().startsWith("2 coins"));
    },
  },
  // Day 87
  {
    task: "Begin the route at the selected departure station.",
    target: 'const queue = [[$("from").value]];',
    starter: 'const queue = [["Gate"]];',
    check: async ({ tap, enter, result, assert }) => {
      enter("#from", "Mill", "change");
      enter("#to", "Port", "change");
      tap("#go");
      assert("Route starts at Mill", result() === "Mill → Port");
    },
  },
  // Day 88
  {
    task: "Use the cost for the full target word from the final distance row.",
    target: "prev[b.length]",
    starter: "prev[0]",
    check: async ({ enter, result, assert }) => {
      enter("#a", "kitten");
      enter("#b", "sitting");
      assert("Three edits from kitten to sitting", result() === "3 edits");
    },
  },
  // Day 89
  {
    task: "Use the selected paint color when a tile is clicked.",
    target: 'Number($("paint").value)',
    starter: "0",
    check: async ({ get, tap, enter, assert }) => {
      enter("#paint", "2", "change");
      tap("#board button");
      assert(
        "Starting blue patch recolors",
        get("#board button").textContent === "3",
      );
    },
  },
  // Day 90
  {
    task: "Allow a living cell with exactly two neighbors to survive.",
    target: "alive && count === 2",
    starter: "alive && count === 1",
    check: async ({ all, tap, assert }) => {
      tap("#go");
      assert(
        "Blinker retains three living cells",
        all("#board [aria-pressed=true]").length === 3,
      );
    },
  },
  // Day 91
  {
    task: "Build the deck with two copies of each face.",
    target: "[...faces, ...faces]",
    starter: "[...faces]",
    check: async ({ all, assert }) => {
      assert("Six pairs make twelve cards", all("#board button").length === 12);
    },
  },
  // Day 92
  {
    task: "Count each legal puzzle move once.",
    target: "moves++;",
    starter: "// Count the move.",
    check: async ({ tap, result, assert }) => {
      tap("#board button");
      assert("First click registers one move", /\b1 moves?\b/.test(result()));
    },
  },
  // Day 93
  {
    task: "Mark the newly carved room as visited before pushing it on the stack.",
    target: "cells[next] = true;",
    starter: "// Mark this room visited.",
    check: async ({ tap, result, assert }) => {
      tap("#go");
      assert("One step carves a second room", result().startsWith("2 /"));
    },
  },
  // Day 94
  {
    task: "Set the sprite buffer to 16 pixels wide so each cell exports as one pixel.",
    target: 'width="16"',
    starter: 'width="32"',
    check: async ({ get, assert }) => {
      assert(
        "Sprite exports at 16 × 16",
        get("canvas").width === 16 && get("canvas").height === 16,
      );
    },
  },
  // Day 95
  {
    task: "Invert a step when its sequencer pad is pressed.",
    target: "row[c] = 1 - row[c];",
    starter: "// Toggle the selected beat.",
    check: async ({ get, assert }) => {
      const b = get("#board button");
      const before = b.getAttribute("aria-pressed");
      b.click();
      assert("A pad changes state", b.getAttribute("aria-pressed") !== before);
    },
  },
  // Day 96
  {
    task: "Remove the most recent performer placement on Undo.",
    target: "placements.pop();",
    starter: "// Undo the last placement.",
    check: async ({ all, tap, assert }) => {
      tap("#stage");
      assert("Performer appears", all("#stage span").length === 1);
      tap("#undo");
      assert("Undo removes performer", all("#stage span").length === 0);
    },
  },
  // Day 97
  {
    task: "Reject overlapping time slots while allowing back-to-back sessions.",
    target: "start < s.end && s.start < end",
    starter: "false",
    check: async ({ all, tap, result, assert }) => {
      tap("#go");
      tap("#go");
      assert(
        "Overlapping booking rejected",
        result().includes("Overlaps") && all("#schedule li").length === 1,
      );
    },
  },
  // Day 98
  {
    task: "Accumulate fractional emission credit using elapsed time.",
    target: "credit += dt * Number",
    starter: "credit += 0 * Number",
    check: async ({ tap, result, assert, wait }) => {
      tap("#go");
      await wait(250);
      assert(
        "The fountain emits visible particles",
        parseInt(result(), 10) > 0,
      );
    },
  },
  // Day 99
  {
    task: "Create a complete wall with three rows of eight bricks.",
    target: "{ length: 24 }",
    starter: "{ length: 8 }",
    check: async ({ get, assert }) => {
      const ctx = get("canvas").getContext("2d");
      const p = ctx.getImageData(20, 77, 1, 1).data;
      assert(
        "Third row contains a coral brick",
        p[0] > 190 && p[1] > 95 && p[2] < 180,
      );
    },
  },
  // Day 100
  {
    task: "Award a point when the player catches a falling arithmetic problem.",
    target: "score++;",
    starter: "// Award one point.",
    check: async ({ get, tap, enter, result, assert, wait }) => {
      tap("#go");
      await wait(120);
      const nums = get("#questions").textContent.match(/(\d+) \+ (\d+)/);
      if (!nums) throw Error("No falling sum to answer.");
      enter("#answer", String(+nums[1] + +nums[2]));
      get("#answerForm").requestSubmit();
      assert("Correct answer scores a point", result().includes("Score 1"));
    },
  },
];
