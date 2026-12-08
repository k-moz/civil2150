// ------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site.
//
// To add a drawing:
//   1. Export it as PNG (landscape, ≥ 2400 px wide for best legibility).
//   2. Save it in public/drawings/, e.g. public/drawings/lab-05.png
//   3. Add an entry below with  image: "drawings/lab-05.png"  and your own title and caption.
//
// Entries with  image: null  show a clearly labelled placeholder.
// ------------------------------------------------------------------

/** @typedef {{ id: string, sheet: string, label: string, title: string, caption: string, image: string | null, alt: string }} Drawing */

/** Lab assignments. */
/** @type {Drawing[]} */
export const labDrawings = [
  {
    id: "lab-01",
    sheet: "L-01",
    label: "Lab Assignment",
    title: "Section B-B and Side View",
    caption:
      "A rectangular block with three drilled holes, drawn as a full section B-B and a side view. It shows section hatching, centre lines through each hole, hidden lines for the bores in the side view, and every hole located by dimensions from the edges of the block.",
    image: "drawings/lab-01.png",
    alt: "Section B-B of a 30 by 40 block with three holes, and a side view showing the bores as hidden lines, fully dimensioned",
  },
  {
    id: "lab-02",
    sheet: "L-02",
    label: "Lab Assignment",
    title: "3D Solid Model of a Building Shell",
    caption:
      "A 3D solid model of an L-shaped single-storey building shell with interior partitions and door and window openings through the walls. It demonstrates turning a 2D wall layout into a 3D model and presenting it in an isometric view.",
    image: "drawings/lab-02.png",
    alt: "Isometric view of a grey 3D solid model of L-shaped walls with interior partitions and rectangular door and window openings",
  },
  {
    id: "lab-03",
    sheet: "L-03",
    label: "Lab Assignment",
    title: "Reinforced Concrete Beam Detail",
    caption:
      "Elevation and cross-section of a 6750 mm reinforced concrete beam, 325 × 615 mm, with 3-20M bottom bars, 3-10M top bars and 10M stirrups at 350 mm spacing. It demonstrates reinforcement detailing with leader callouts, concrete hatching and cover dimensions.",
    image: "drawings/lab-03.png",
    alt: "Long elevation of a reinforced concrete beam with evenly spaced stirrups, and a small cross-section showing top and bottom bars, dimensioned",
  },
];

/** Projects — each gets its own page; a project can have several sheets. */
export const miniProjects = [
  {
    id: "mini-project-1",
    path: "/project-1",
    number: 1,
    title: "Project 1",
    subtitle: "Residential Cottage Design & Architectural Drafting",
    projectType: "Final Course Project",
    software: "AutoCAD",
    overview:
      "A two-phase architectural design and technical drafting project for a proposed cottage in Georgian Bay, Muskoka, Ontario. The project encompasses a detailed side elevation, wall cross-section, and a ground floor plan within a 50 m × 50 m permissible building zone. Developed using AutoCAD, the project demonstrates architectural drafting, construction detailing, functional space planning, site integration, and professional engineering documentation, balancing technical accuracy with aesthetic and client requirements.",
    drawings: [
      {
        id: "mp1-01",
        sheet: "MP1-01",
        label: "Project 1",
        title: "Floor Plan and Site Layout",
        caption:
          "Floor plan with a master bedroom, second bedroom, kitchen, dining and living room and bathroom, set on a 50 m × 50 m lot with a backyard, pool and two-car parking. It demonstrates room layout with furniture and fixture blocks, door swings, and chained dimensions in millimetres along both sides.",
        image: "drawings/mp1-01.png",
        alt: "Floor plan of a single-storey house on a square lot with a backyard, a pool and two parked cars, dimensioned in red along the edges",
      },
      {
        id: "mp1-02",
        sheet: "MP1-02",
        label: "Project 1",
        title: "Side Elevation",
        caption:
          "Side elevation of the house, 23 100 mm long, with a 48° gable roof, a 12° porch roof, the chimney and a foundation on a 3° sloping grade. It demonstrates elevation drafting with linear and angular dimensions, siding and stone patterns, and window placement.",
        image: "drawings/mp1-02.png",
        alt: "Side elevation of a house with a steep gable, chimney, covered porch, siding and stone foundation, with dimensions and roof angles",
      },
      {
        id: "mp1-03",
        sheet: "MP1-03",
        label: "Project 1",
        title: "Wall and Roof Construction Details",
        caption:
          "Section details of an insulated exterior wall at the floor slab and at the roof eave, including the gutter and downspout. It demonstrates material hatching for insulation, framing and concrete, and dimensioning the thickness of each layer.",
        image: "drawings/mp1-03.png",
        alt: "Two construction section details: an insulated wall meeting a floor slab on grade, and a sloped insulated roof at the eave with a gutter and downspout",
      },
    ],
  },
  {
    id: "mini-project-2",
    path: "/project-2",
    number: 2,
    title: "Project 2",
    subtitle: "Two-Storey Residential Building & Architectural Drafting",
    // Optional overrides — this project comes from a different course than the rest of the site.
    institution: "University of Ottawa",
    course: { code: "CVG 1107", title: "Civil Engineering Graphics & Seminars" },
    term: "Winter 2024",
    projectType: "Final Course Project",
    software: "AutoCAD",
    overview:
      "Completed as the final project for CVG 1107 at the University of Ottawa, this project focused on the architectural drafting of a 1,754-square-foot, two-storey residential building based on an existing residential model. Developed using AutoCAD, the project encompasses ground and second-floor plans, front and side elevations, and a detailed sectional view. The project emphasized dimensional accuracy, architectural detailing, imperial-to-metric conversion, layer management, and the application of professional engineering drawing conventions.",
    drawings: [
      {
        id: "mp2-01",
        sheet: "MP2-01",
        label: "Project 2",
        title: "Ground and Second Floor Plans",
        caption:
          "The ground floor has the garage, kitchen, great room, powder room and foyer; the second floor has the primary bedroom with ensuite and walk-in closet, laundry, bathroom and two bedrooms. It demonstrates aligned floor plans with overall and chained dimensions, the A-A' cutting plane, hatched wet areas and furniture layout.",
        image: "drawings/mp2-01.png",
        alt: "Ground floor and second floor plans of a two-storey house side by side, with labelled rooms, furniture, stairs and dimensions",
      },
      {
        id: "mp2-02",
        sheet: "MP2-02",
        label: "Project 2",
        title: "Elevations and Section A-A'",
        caption:
          "Side and front elevations and building section A-A' of the same house. It demonstrates carrying plan dimensions into elevation, roof hatching, window and door placement, and showing the floor levels inside the building in section.",
        image: "drawings/mp2-02.png",
        alt: "Side view, front view and sectional view A-A' of a two-storey house with hatched hip roof, windows, garage doors and dimensions",
      },
    ],
  },
];

/** Every drawing with the page it lives on — used for the drawing register on the Home page. */
export const drawingRegister = [
  ...labDrawings.map((d) => ({ ...d, section: "Lab Assignments", path: "/labs" })),
  ...miniProjects.flatMap((p) => p.drawings.map((d) => ({ ...d, section: p.title, path: p.path }))),
];
