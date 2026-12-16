// Canopy: pendant light fixture designed for the Instructables × Autodesk LA28-themed contest (personal project).
// Model: assets/models/canopy.glb, simplified from the Fusion export. Fasteners, splices, the antenna and
// small hardware are removed and every mesh is decimated, so this is a lightweight look at the layout,
// not the build model (that's the .f3d in the downloads).
// Coordinates: metres, Y up (the root node already carries the Z-up → Y-up turn).

export default {
  title: 'Canopy',
  models: [{ label: 'Fixture', url: new URL('../../assets/models/canopy.glb', import.meta.url).href }],
  exposure: 0.95,
  edges: true,
  edgeAngle: 35,
  fitMargin: 0.92,
  orbit: { theta: 35, phi: 74 },
  views: [
    { label: '3/4 view', theta: 35, phi: 74 },
    { label: 'From a table (below)', theta: 35, phi: 118 },
    { label: 'Side', theta: 90, phi: 90 },
    { label: 'Top', theta: 0, phi: 0.01 },
  ],

  parts: [
    { id: 'hang', n: 1, name: 'Ceiling box and hang', spec: 'Steel box, 3 × Ø2 mm wire ropes, safety cable',
      prefixes: ['Ceiling box', 'Suspension', 'Hang:'],
      why: 'The box holds the power supply, so only 48 V Class 2 power comes down. Three wire ropes carry the whole fixture; a slack safety cable backs them up.' },
    { id: 'crown', n: 2, name: 'Crown', spec: '55 translucent polycarbonate leaves on a frame and posts',
      prefixes: ['Crown (frame', 'Crown posts', 'Crown leaves'],
      why: 'Catches spill light and the uplight and glows, so from across the room the fixture reads as foliage, not hardware.' },
    { id: 'uplight', n: 3, name: 'Uplight', spec: 'Ring of 10 LED modules, about 15 W',
      prefixes: ['Uplight'],
      why: 'Ten LEDs aimed upward light the leaf crown from inside and put some light on the ceiling.' },
    { id: 'spider', n: 4, name: 'Spider plate', spec: '5 mm 5052 aluminium, 13 nested arms, hub ring and rim arcs',
      prefixes: ['Spider plate'],
      why: 'The backbone every leaf hangs from. Cut as nested pieces joined by bolted splices so it fits standard sheet and ships flat.' },
    { id: 'mirrors', n: 5, name: 'Mirror leaves', spec: '61 mirror + 8 accent leaves, 0.5 mm MIRO 5 aluminium, on printed wedge seats',
      prefixes: ['Mirror leaves', 'Wedge seats'],
      why: 'Each mirror leaf is aimed at one patch of table; the 8 accent leaves light the walls. A dowelled wedge seat sets its angle, so it always goes back exactly where it was.' },
    { id: 'hub', n: 6, name: 'Hub and LEDs', spec: '8 mm aluminium disc, 69 LEDs on angled aluminium pucks',
      prefixes: ['Hub (disc', 'Hub LEDs', 'Wedge pucks'],
      why: 'Each LED points up at its own leaf. Choosing which LEDs to light chooses where the light lands. The pucks double as heat sinks.' },
    { id: 'rosette', n: 7, name: 'Rosette', spec: 'Spun shell with 39 overlapping leaves and a medallion',
      prefixes: ['Rosette'],
      why: 'Hides the driver tray and electronics from below, inside the core where no beam passes.' },
    { id: 'sensors', n: 8, name: 'Sensors', spec: 'Radar and thermal pods, medallion board',
      prefixes: ['Sensors'],
      why: 'Find which seats are in use without a camera: radar sees people moving, thermal arrays see people sitting still.' },
  ],

  balloons: [
    { part: 'hang', at: [0.0, 0.86, 0.03] },
    { part: 'crown', at: [-0.70, 0.76, 0.30] },
    { part: 'uplight', at: [0.20, 0.678, 0.03] },
    { part: 'spider', at: [0.55, 0.675, -0.45] },
    { part: 'mirrors', at: [-0.75, 0.64, -0.20] },
    { part: 'hub', at: [0.15, 0.10, 0.03] },
    { part: 'rosette', at: [-0.25, 0.04, 0.03] },
    { part: 'sensors', at: [0.33, 0.05, 0.0] },
  ],
};
