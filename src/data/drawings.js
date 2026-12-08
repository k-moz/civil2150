// ------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site.
//
// To add a drawing:
//   1. Export it as PNG (landscape, ≥ 2400 px wide, white background).
//   2. Save it in public/drawings/, e.g. public/drawings/lab-01.png
//   3. Set  image: "drawings/lab-01.png"  on the matching entry below,
//      and replace the placeholder title and caption with your own words.
//
// Entries with  image: null  show a clearly labelled placeholder.
// ------------------------------------------------------------------

const PLACEHOLDER_CAPTION =
  "Placeholder caption. Describe what this drawing is and what it demonstrates, then add a sentence on a choice you made or a difficulty you solved.";

/** @typedef {{ id: string, sheet: string, label: string, title: string, caption: string, image: string | null, alt: string }} Drawing */

/** Lab assignments — add or remove entries to match your actual labs. */
/** @type {Drawing[]} */
export const labDrawings = [1, 2, 3, 4, 5, 6].map((n) => {
  const num = String(n).padStart(2, "0");
  return {
    id: `lab-${num}`,
    sheet: `L-${num}`,
    label: `Lab ${n}`,
    title: `Lab ${n} — drawing title to be added`,
    caption: PLACEHOLDER_CAPTION,
    image: null, // e.g. "drawings/lab-01.png"
    alt: `Lab ${n} CAD drawing`,
  };
});

/** Mini projects — each gets its own page. Add more sheets to `drawings` if a project has several. */
export const miniProjects = [
  {
    id: "mini-project-1",
    path: "/mini-project-1",
    number: 1,
    title: "Mini Project 1",
    subtitle: "Project title to be added",
    overview:
      "Placeholder overview. Summarise the brief for this project, what you had to produce, and the main drafting techniques it brought together.",
    drawings: [
      {
        id: "mp1-01",
        sheet: "MP1-01",
        label: "Mini Project 1",
        title: "Mini Project 1 — sheet title to be added",
        caption: PLACEHOLDER_CAPTION,
        image: null, // e.g. "drawings/mini-project-1.png"
        alt: "Mini Project 1 CAD drawing",
      },
    ],
  },
  {
    id: "mini-project-2",
    path: "/mini-project-2",
    number: 2,
    title: "Mini Project 2",
    subtitle: "Project title to be added",
    overview:
      "Placeholder overview. Summarise the brief for this project, what you had to produce, and the main drafting techniques it brought together.",
    drawings: [
      {
        id: "mp2-01",
        sheet: "MP2-01",
        label: "Mini Project 2",
        title: "Mini Project 2 — sheet title to be added",
        caption: PLACEHOLDER_CAPTION,
        image: null, // e.g. "drawings/mini-project-2.png"
        alt: "Mini Project 2 CAD drawing",
      },
    ],
  },
];

/** Every drawing with the page it lives on — used for the drawing register on the Home page. */
export const drawingRegister = [
  ...labDrawings.map((d) => ({ ...d, section: "Lab Assignments", path: "/labs" })),
  ...miniProjects.flatMap((p) => p.drawings.map((d) => ({ ...d, section: p.title, path: p.path }))),
];
