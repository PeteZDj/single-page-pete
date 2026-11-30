export const milestones = [
  [1, "Pete’s first page", "HTML", "Introduce yourself and link to a section."],
  [
    10,
    "Contact sheet",
    "Layout",
    "Arrange three color studies in a responsive gallery.",
  ],
  [
    20,
    "Studio mixing desk",
    "CSS graphics",
    "Paint striped level meters with CSS variables.",
  ],
  [
    30,
    "Poster press",
    "Live inputs",
    "Turn type and ink controls into a live poster.",
  ],
  [
    40,
    "Branching postcard",
    "State",
    "Guide a reader down two different story paths.",
  ],
  [50, "Contrast checker", "Data", "Measure the contrast between two colors."],
  [
    60,
    "Pocket kanban",
    "Storage",
    "Move tasks between columns and save the board.",
  ],
  [
    70,
    "Ink pad",
    "Canvas",
    "Draw with a pointer, change ink, and clear the canvas.",
  ],
  [80, "Rhythm lane", "Timing", "Measure how close a tap lands to the beat."],
  [
    90,
    "Life garden",
    "Algorithms",
    "Grow a cellular automaton one generation at a time.",
  ],
  [
    100,
    "Math Bomb",
    "Arcade",
    "Catch falling sums before they reach the skyline.",
  ],
].map(([day, title, skill, goal]) => ({ day, title, skill, goal }));
export const milestone = (day) => milestones.find((m) => m.day === day);
