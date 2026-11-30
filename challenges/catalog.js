// Each challenge builds on a real project. The first requirement uses the original
// exercise check. The other requirements protect behavior around the requested edit.
export const challenges = [
  {
    day: 1,
    title: "Link to the maker",
    level: "Intro",
    brief:
      "A portfolio invites visitors to meet its maker. Repair the link so it takes a reader directly to the introduction on this page.",
    example:
      "Click Meet the maker → the address ends in #maker and the introduction is the destination.",
    rules: [
      "The link targets the existing maker section.",
      "The link has a readable label and works with the keyboard.",
      "The destination contains a heading and an introduction.",
    ],
    probes: [
      ({ get }) => {
        const a = get(".lesson a[href]");
        return (
          a &&
          a.tabIndex >= 0 &&
          !a.closest("[inert],[hidden]") &&
          a.getClientRects().length > 0 &&
          !!a.textContent.trim()
        );
      },
      ({ get }) =>
        !!get("#maker h2")?.textContent.trim() &&
        !!get("#maker p")?.textContent.trim(),
    ],
  },
  {
    day: 10,
    title: "Keep the color studies square",
    level: "Intro",
    brief:
      "A designer’s contact sheet stretches its artwork as the gallery changes width. Fix the swatch proportions while keeping each caption with its artwork.",
    example:
      "Make a swatch 120 pixels wide → its height should also be 120 pixels.",
    rules: [
      "A swatch is square in the gallery.",
      "A swatch stays square when its available width changes.",
      "Each of the three studies has its own visible caption.",
    ],
    probes: [
      ({ get }) => {
        const el = get(".study");
        return [80, 120].every((w) => {
          el.style.width = w + "px";
          return Math.abs(el.getBoundingClientRect().height - w) < 2;
        });
      },
      ({ all }) => {
        const figures = all(".studies figure");
        return (
          figures.length === 3 &&
          figures.every(
            (f) =>
              f.querySelector(".study") &&
              f.querySelector("figcaption")?.textContent.trim(),
          )
        );
      },
    ],
  },
  {
    day: 20,
    title: "Calibrate the mixing desk",
    level: "Intro",
    brief:
      "The bass meter on a studio desk is reading empty. Set its level using the same CSS property that drives the other two channels.",
    example: "Bass → 45% · Keys → 70% · Drums → 58%.",
    rules: [
      "Bass has a 45% fill.",
      "Keys and Drums retain their independent levels.",
      "Each channel paints its own meter using its level.",
    ],
    probes: [
      ({ all }) =>
        all(".channels figure")
          .slice(1)
          .map((el) => getComputedStyle(el).getPropertyValue("--level").trim())
          .join(",") === "70%,58%",
      ({ all }) => {
        const paints = all(".channels figure div").map(
          (el) => getComputedStyle(el).backgroundImage,
        );
        return (
          paints.length === 3 &&
          paints.every((v) => v !== "none") &&
          new Set(paints).size === 3
        );
      },
    ],
  },
  {
    day: 30,
    title: "Wire up the poster ink",
    level: "Core",
    brief:
      "A poster designer can edit the headline, but the ink picker has lost its connection. Update the live poster whenever either control changes.",
    example: "Type Night Shift and choose red → Night Shift appears in red.",
    rules: [
      "Changing ink immediately updates the poster color.",
      "Typing a headline displays those exact characters.",
      "An empty headline displays Untitled.",
    ],
    probes: [
      ({ enter, get }) => {
        enter("#headline", "<Night Shift>");
        return (
          get("#poster").textContent === "<Night Shift>" &&
          !get("#poster").children.length
        );
      },
      ({ enter, get }) => {
        enter("#headline", "");
        return get("#poster").textContent === "Untitled";
      },
    ],
  },
  {
    day: 40,
    title: "Reconnect the story paths",
    level: "Core",
    brief:
      "A postcard story starts at a station with two possible routes. Make each choice open its own destination and let the reader begin again.",
    example:
      "Follow the river → reach the ferry → Start again → return to both choices.",
    rules: [
      "The river choice reaches the ferry.",
      "The ridge choice reaches the valley.",
      "Restart restores both original choices without duplicating them.",
    ],
    probes: [
      ({ all, get }) => {
        all("#board button")[1].click();
        return /valley/i.test(get("#scene").textContent);
      },
      ({ tap, all }) => {
        tap("#board button");
        tap("#board button");
        return all("#board button").length === 2;
      },
    ],
  },
  {
    day: 50,
    title: "Measure two colors",
    level: "Core",
    brief:
      "A contrast tool reports a ratio smaller than one when its colors are reversed. Repair the calculation and keep the visual sample in sync.",
    example: "Black on white → 21.00 to 1. Swap the colors → the same ratio.",
    rules: [
      "Black text on white paper reports 21.00 to 1.",
      "Swapping foreground and background gives the same ratio.",
      "Identical colors report 1.00 to 1 and the sample reflects them.",
    ],
    probes: [
      ({ enter, result }) => {
        enter("#front", "#ffffff");
        enter("#back", "#000000");
        return result() === "21.00 to 1";
      },
      ({ enter, result, style }) => {
        enter("#front", "#224466");
        enter("#back", "#224466");
        return (
          result() === "1.00 to 1" &&
          style("#sample").color === style("#sample").backgroundColor
        );
      },
    ],
  },
  {
    day: 60,
    title: "Move a task across the board",
    level: "Core",
    brief:
      "A studio uses a small Kanban board to track jobs. Repair the Move action so a task advances exactly one column and the saved board matches the screen.",
    example: "Add Record intro → To do → Move → Doing → Move → Done.",
    rules: [
      "A new task moves from To do to Doing.",
      "A second move puts it in Done without duplicating it.",
      "The saved record contains the new stage and the original task name.",
    ],
    probes: [
      ({ enter, tap, all }) => {
        enter("#task", "Mix");
        tap("#go");
        tap("#board button");
        tap("#board button");
        return (
          all("#board section")[2].textContent.includes("Mix") &&
          all("#board section p").length === 1
        );
      },
      ({ enter, tap }) => {
        enter("#task", "Mix");
        tap("#go");
        tap("#board button");
        const list = JSON.parse(localStorage.getItem("spp-pocket-kanban"));
        return (
          list.length === 1 && list[0].name === "Mix" && list[0].stage === 1
        );
      },
    ],
  },
  {
    day: 70,
    title: "Clear the entire ink pad",
    level: "Core",
    brief:
      "An artist needs a clean canvas between sketches. Make Clear ink erase the whole drawing buffer while preserving the selected pen color.",
    example:
      "Draw near each corner, choose a pen color, then clear → both corners are transparent and the color stays selected.",
    rules: [
      "Clear ink erases a painted pixel.",
      "The far edge of the buffer also clears.",
      "Clearing keeps the pen color and canvas dimensions.",
    ],
    probes: [
      ({ get, tap }) => {
        const c = get("canvas"),
          ctx = c.getContext("2d"),
          x = c.width - 1,
          y = c.height - 1;
        ctx.fillRect(x, y, 1, 1);
        tap("#go");
        return ctx.getImageData(x, y, 1, 1).data[3] === 0;
      },
      ({ get, enter, tap }) => {
        enter("#ink", "#6644cc");
        tap("#go");
        return (
          get("#ink").value === "#6644cc" &&
          get("canvas").width === 600 &&
          get("canvas").height === 320
        );
      },
    ],
  },
  {
    day: 80,
    title: "Start the rhythm clock",
    level: "Advanced",
    brief:
      "A rhythm game tries to score taps before a round has started. Guard the idle state and keep the timing feedback useful during play.",
    example:
      "Tap before Start → the readout stays as it was. Start, then tap → get a timing offset in milliseconds.",
    rules: [
      "Tapping before Start leaves feedback alone.",
      "Starting the round gives instructions to the player.",
      "A tap during play reports a millisecond offset and early or late.",
    ],
    probes: [
      ({ tap, result }) => {
        tap("#go");
        return /tap/i.test(result());
      },
      ({ tap, result }) => {
        tap("#go");
        tap("#tap");
        return /\d+ ms (early|late)/i.test(result());
      },
    ],
  },
  {
    day: 90,
    title: "Keep the blinker alive",
    level: "Advanced",
    brief:
      "A three-cell pattern in Conway’s Life should alternate between horizontal and vertical. Repair the survival rule so the blinker keeps its center.",
    example:
      "Seed three horizontal cells → step once for a vertical line → step again to restore the original grid.",
    rules: [
      "The first generation retains three living cells.",
      "The blinker returns to its seed after two generations.",
      "Reset restores the original board and generation zero.",
    ],
    probes: [
      ({ all, tap }) => {
        const cells = () =>
          all("#board button")
            .map((b) => b.getAttribute("aria-pressed"))
            .join("");
        const seed = cells();
        tap("#go");
        const other = cells();
        tap("#go");
        return other !== seed && cells() === seed;
      },
      ({ all, tap, result }) => {
        tap("#go");
        tap("#reset");
        return (
          /Generation 0/.test(result()) &&
          all("#board [aria-pressed=true]").length === 3
        );
      },
    ],
  },
  {
    day: 100,
    title: "Score a falling sum",
    level: "Advanced",
    brief:
      "The skyline game catches the player’s answer but forgets to award a point. Repair scoring while keeping incorrect answers and restarts consistent.",
    example:
      "A 2 + 3 card falls. Submit 5 → remove that card and add one point.",
    rules: [
      "Catching a falling sum earns one point.",
      "A wrong answer leaves the score at zero.",
      "Restart resets the score and restores all three shields.",
    ],
    probes: [
      async ({ tap, wait, enter, get, result }) => {
        tap("#go");
        await wait(120);
        enter("#answer", "999");
        get("#answerForm").requestSubmit();
        return (
          /Score 0/.test(result()) &&
          /\d+ \+ \d+/.test(get("#questions").textContent)
        );
      },
      async ({ tap, wait, enter, get, result }) => {
        tap("#go");
        await wait(120);
        const nums = get("#questions").textContent.match(/(\d+) \+ (\d+)/);
        enter("#answer", String(+nums[1] + +nums[2]));
        get("#answerForm").requestSubmit();
        tap("#go");
        return /Score 0/.test(result()) && /Shields 3/.test(result());
      },
    ],
  },
];
