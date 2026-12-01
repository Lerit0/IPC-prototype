const ICONS={"accessibility":"<circle cx=\"16\" cy=\"4\" r=\"1\" /> <path d=\"m18 19 1-7-6 1\" /> <path d=\"m5 8 3-3 5.5 3-2.36 3.5\" /> <path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\" /> <path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\" />","ambulance":"<path d=\"M10 10H6\" /> <path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\" /> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14\" /> <path d=\"M8 8v4\" /> <path d=\"M9 18h6\" /> <circle cx=\"17\" cy=\"18\" r=\"2\" /> <circle cx=\"7\" cy=\"18\" r=\"2\" />","arrow-left":"<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />","arrow-right":"<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />","audio-lines":"<path d=\"M2 10v3\" /> <path d=\"M6 6v11\" /> <path d=\"M10 3v18\" /> <path d=\"M14 8v7\" /> <path d=\"M18 5v13\" /> <path d=\"M22 10v3\" />","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\" /> <path d=\"m9 12 2 2 4-4\" />","battery-full":"<rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\" /> <line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\" /> <line x1=\"6\" x2=\"6\" y1=\"11\" y2=\"13\" /> <line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"13\" /> <line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"13\" />","bell-ring":"<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" /> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\" /> <path d=\"M22 8c0-2.3-.8-4.3-2-6\" />","book-open":"<path d=\"M12 7v14\" /> <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />","briefcase-medical":"<path d=\"M12 11v4\" /> <path d=\"M14 13h-4\" /> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\" /> <path d=\"M18 6v14\" /> <path d=\"M6 6v14\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","building-2":"<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\" /> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\" /> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\" /> <path d=\"M10 6h4\" /> <path d=\"M10 10h4\" /> <path d=\"M10 14h4\" /> <path d=\"M10 18h4\" />","calendar-clock":"<path d=\"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5\" /> <path d=\"M16 2v4\" /> <path d=\"M8 2v4\" /> <path d=\"M3 10h5\" /> <path d=\"M17.5 17.5 16 16.3V14\" /> <circle cx=\"16\" cy=\"16\" r=\"6\" />","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />","chevron-down":"<path d=\"m6 9 6 6 6-6\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","circle-check":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />","circle-dot":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <circle cx=\"12\" cy=\"12\" r=\"1\" />","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /> <path d=\"M12 17h.01\" />","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />","clock":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />","graduation-cap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />","headset":"<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\" /> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\" />","heart-pulse":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" /> <path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\" />","history":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" /> <path d=\"M12 7v5l4 2\" />","hospital":"<path d=\"M12 6v4\" /> <path d=\"M14 14h-4\" /> <path d=\"M14 18h-4\" /> <path d=\"M14 8h-4\" /> <path d=\"M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2\" /> <path d=\"M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","info":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />","keyboard":"<path d=\"M10 8h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M14 8h.01\" /> <path d=\"M16 12h.01\" /> <path d=\"M18 8h.01\" /> <path d=\"M6 8h.01\" /> <path d=\"M7 16h10\" /> <path d=\"M8 12h.01\" /> <rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" />","loader-circle":"<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","map-pin":"<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /> <circle cx=\"12\" cy=\"10\" r=\"3\" />","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","mic-off":"<line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\" /> <path d=\"M18.89 13.23A7.12 7.12 0 0 0 19 12v-2\" /> <path d=\"M5 10v2a7 7 0 0 0 12 5\" /> <path d=\"M15 9.34V5a3 3 0 0 0-5.68-1.33\" /> <path d=\"M9 9v3a3 3 0 0 0 5.12 2.12\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","navigation":"<polygon points=\"3 11 22 2 13 21 11 13 3 11\" />","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />","phone":"<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />","phone-off":"<path d=\"M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91\" /> <line x1=\"22\" x2=\"2\" y1=\"2\" y2=\"22\" />","plus":"<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />","qr-code":"<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /> <rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /> <path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /> <path d=\"M21 21v.01\" /> <path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /> <path d=\"M3 12h.01\" /> <path d=\"M12 3h.01\" /> <path d=\"M12 16v.01\" /> <path d=\"M16 12h1\" /> <path d=\"M21 12v.01\" /> <path d=\"M12 21v-1\" />","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" />","search":"<circle cx=\"11\" cy=\"11\" r=\"8\" /> <path d=\"m21 21-4.3-4.3\" />","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />","shield-check":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" /> <path d=\"m9 12 2 2 4-4\" />","signal":"<path d=\"M2 20h.01\" /> <path d=\"M7 20v-4\" /> <path d=\"M12 20v-8\" /> <path d=\"M17 20V8\" /> <path d=\"M22 4v16\" />","siren":"<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\" /> <path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\" /> <path d=\"M21 12h1\" /> <path d=\"M18.5 4.5 18 5\" /> <path d=\"M2 12h1\" /> <path d=\"M12 2v1\" /> <path d=\"m4.929 4.929.707.707\" /> <path d=\"M12 12v6\" />","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","star":"<polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\" />","sun-medium":"<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 3v1\" /> <path d=\"M12 20v1\" /> <path d=\"M3 12h1\" /> <path d=\"M20 12h1\" /> <path d=\"m18.364 5.636-.707.707\" /> <path d=\"m6.343 17.657-.707.707\" /> <path d=\"m5.636 5.636.707.707\" /> <path d=\"m17.657 17.657.707.707\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />","undo-2":"<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\" />","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\" /> <path d=\"M20 21a8 8 0 0 0-16 0\" />","volume-2":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />","volume-x":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <line x1=\"22\" x2=\"16\" y1=\"9\" y2=\"15\" /> <line x1=\"16\" x2=\"22\" y1=\"9\" y2=\"15\" />","wand-2":"<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\" /> <path d=\"m14 7 3 3\" /> <path d=\"M5 6v4\" /> <path d=\"M19 14v4\" /> <path d=\"M10 2v2\" /> <path d=\"M7 8H3\" /> <path d=\"M21 16h-4\" /> <path d=\"M11 3H9\" />","watch":"<circle cx=\"12\" cy=\"12\" r=\"6\" /> <polyline points=\"12 10 12 12 13 13\" /> <path d=\"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05\" /> <path d=\"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05\" />","wifi":"<path d=\"M12 20h.01\" /> <path d=\"M2 8.82a15 15 0 0 1 20 0\" /> <path d=\"M5 12.859a10 10 0 0 1 14 0\" /> <path d=\"M8.5 16.429a5 5 0 0 1 7 0\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />","a-large-small":"<path d=\"M21 14h-5\" /> <path d=\"M16 16v-3.5a2.5 2.5 0 0 1 5 0V16\" /> <path d=\"M4.5 13h6\" /> <path d=\"m3 16 4.5-9 4.5 9\" />"};
// ---------------------------------------------------------------------------
// Triagem+ — builds the mobile app prototype (screens, components, interactions)
// from the React source (IPC 2026/27, Grupo 1). Run once in a Figma design file.
// ---------------------------------------------------------------------------
let FONT = 'Atkinson Hyperlegible';
const TOKENS = {
  'primary': '#0e6b78', 'primary-strong': '#0a525c', 'primary-soft': '#e2f1f2', 'on-primary': '#ffffff',
  'ink': '#13242e', 'ink-2': '#46575f', 'ink-3': '#5e6f79', 'line': '#d9e2e6', 'line-strong': '#b9c7cd',
  'bg': '#f3f6f7', 'surface': '#ffffff', 'urgent': '#b3261e', 'urgent-strong': '#8c1d17', 'urgent-soft': '#fcebea',
  'warn': '#7a4f00', 'warn-soft': '#fff3d6', 'ok': '#1b6e46', 'ok-soft': '#e3f3ea',
  'mts-red': '#b3261e', 'mts-orange': '#e8590c', 'mts-orange-ink': '#a63d06', 'mts-orange-soft': '#ffeedd',
  'mts-yellow': '#f2b705', 'mts-yellow-ink': '#6b4e00', 'mts-yellow-soft': '#fff6d1',
  'mts-green': '#2f9e5b', 'mts-green-ink': '#1b6e46', 'mts-green-soft': '#e3f3ea',
  'ai': '#5544b8', 'ai-soft': '#eeebfb', 'amber': '#a86a00', 'call-go': '#1f9d55', 'call-end': '#e5483f',
  'cfe8eb': '#cfe8eb', 'd6eef0': '#d6eef0',
};

let V = {};          // colour variables by token name
let SH1 = null;      // shadow-1 effect style id
const IC = {};       // icon components by name
const K = {};        // component sets / components and their property keys
const FR = {};       // screen frames by name
const LINKS = [];    // [nodeId, targetFrameName | special, kind, extra]
let PAGE = null;

const hex = (h) => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const P = (n) => [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', V[n])];
// Opacity must be applied after the variable binding (binding resets it).
function SP(node, prop, n, o) {
  node[prop] = P(n);
  if (o != null) node[prop] = node[prop].map((p) => Object.assign({}, p, { opacity: o }));
}

function T(str, o) {
  o = o || {};
  const t = figma.createText();
  t.fontName = { family: FONT, style: o.b ? 'Bold' : 'Regular' };
  t.characters = str;
  t.fontSize = o.s || 16;
  t.lineHeight = { unit: 'PERCENT', value: o.lh || 145 };
  t.fills = P(o.c || 'ink');
  if (o.ls) t.letterSpacing = { unit: 'PERCENT', value: o.ls };
  if (o.al) t.textAlignHorizontal = o.al;
  if (o.u) t.textDecoration = 'UNDERLINE';
  if (o.name) t.name = o.name;
  return t;
}
// Text with bold runs: parts = [['Confiança da análise:', true], [' Alta (93%)', false]]
function TR(parts, o) {
  const t = T(parts.map((p) => p[0]).join(''), o);
  let i = 0;
  for (const [s, bold] of parts) {
    if (bold) t.setRangeFontName(i, i + s.length, { family: FONT, style: 'Bold' });
    i += s.length;
  }
  return t;
}
// Wrapping text that fills its auto-layout parent.
function W(parent, t) { parent.appendChild(t); t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; return t; }
// Auto-layout frame that hugs its content (works with or without figma.createAutoLayout).
function autoLayout(dir) {
  const f = figma.createFrame();
  f.layoutMode = dir || 'HORIZONTAL'; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO';
  f.fills = []; f.clipsContent = false;
  return f;
}
const SHADOW1 = [
  { type: 'DROP_SHADOW', color: { r: 19 / 255, g: 36 / 255, b: 46 / 255, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: 'NORMAL' },
  { type: 'DROP_SHADOW', color: { r: 19 / 255, g: 36 / 255, b: 46 / 255, a: 0.06 }, offset: { x: 0, y: 2 }, radius: 8, spread: 0, visible: true, blendMode: 'NORMAL' },
];
// shadow-1 as an effect style when the runtime allows sync style assignment, else as raw effects.
function shadow(n) { try { n.effectStyleId = SH1; } catch (e) { n.effects = SHADOW1; } }
function AL(dir, o) {
  o = o || {};
  const f = autoLayout(dir);
  f.fills = [];
  if (o.name) f.name = o.name;
  if (o.gap != null) f.itemSpacing = o.gap;
  if (o.p != null) {
    const p = Array.isArray(o.p) ? (o.p.length === 2 ? [o.p[0], o.p[1], o.p[0], o.p[1]] : o.p) : [o.p, o.p, o.p, o.p];
    f.paddingTop = p[0]; f.paddingRight = p[1]; f.paddingBottom = p[2]; f.paddingLeft = p[3];
  }
  if (o.r != null) f.cornerRadius = o.r;
  if (o.fill) SP(f, 'fills', o.fill, o.fo);
  if (o.ai) f.counterAxisAlignItems = o.ai;
  if (o.jc) f.primaryAxisAlignItems = o.jc;
  if (o.wrap) { f.layoutWrap = 'WRAP'; f.counterAxisSpacing = o.cgap != null ? o.cgap : f.itemSpacing; }
  return f;
}
function add(parent, n, fill) { parent.appendChild(n); if (fill !== false) n.layoutSizingHorizontal = 'FILL'; return n; }
function row(o) { return AL('HORIZONTAL', Object.assign({ gap: 12, ai: 'CENTER' }, o || {})); }
function col(o) { return AL('VERTICAL', Object.assign({ gap: 0 }, o || {})); }
function border(n, c, w, o) { SP(n, 'strokes', c, o); n.strokeWeight = w || 2; n.strokeAlign = 'INSIDE'; }
function sideBorder(n, c, side, w) {
  SP(n, 'strokes', c); n.strokeAlign = 'INSIDE';
  n.strokeTopWeight = side === 'top' ? (w || 1) : 0; n.strokeBottomWeight = side === 'bottom' ? (w || 1) : 0;
  n.strokeLeftWeight = side === 'left' ? (w || 1) : 0; n.strokeRightWeight = side === 'right' ? (w || 1) : 0;
}
function fixed(n, w, h) { n.resize(w, h); if (n.layoutMode && n.layoutMode !== 'NONE') { n.primaryAxisSizingMode = 'FIXED'; n.counterAxisSizingMode = 'FIXED'; } return n; }
function recolor(node, c) {
  for (const v of node.findAll((x) => 'strokes' in x && x.type !== 'INSTANCE' && x.type !== 'FRAME' && x.type !== 'COMPONENT' && x.strokes && x.strokes.length)) v.strokes = P(c);
}
// Icons are components per size (icon/name/18…), so nested instances never need resizing
// (Figma forbids size overrides on instances nested in instances).
const ICS = {};
function iconComp(name, size) {
  size = Math.round(size || 24);
  if (!IC[name]) throw new Error('Missing icon ' + name);
  if (size === 24) return IC[name];
  const key = name + '@' + size;
  if (ICS[key]) return ICS[key];
  const f = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="#13242e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + '</svg>');
  const c = figma.createComponentFromNode(f); c.name = 'icon/' + name + '/' + size; c.fills = [];
  recolor(c, 'ink');
  if (K.sizedIcons) K.sizedIcons.appendChild(c);
  ICS[key] = c;
  return c;
}
function I(name, size, c) {
  const i = iconComp(name, size).createInstance();
  i.name = 'icon/' + name;
  if (c && c !== 'ink') recolor(i, c);
  return i;
}
function swapIcon(inst, name, size, c) {
  inst.swapComponent(iconComp(name, size || inst.width));
  if (c) recolor(inst, c);
}
const eyebrow = (s, c) => T(s.toUpperCase(), { s: 13, b: true, c: c || 'ink-3', ls: 6 });
const titleXL = (s, c) => T(s, { s: 26, b: true, lh: 120, c: c || 'ink' });
const titleL = (s, c, size) => T(s, { s: size || 20, b: true, lh: 125, c: c || 'ink' });
const muted = (s, small) => T(s, { s: small ? 15 : 16, c: 'ink-2' });
const small = (s, c, b) => T(s, { s: 15, c: c || 'ink', b: b });
const variant = (set, name) => {
  const v = set.children.find((c) => c.name === name);
  if (!v) throw new Error('Missing variant ' + name + ' in ' + set.name);
  return v;
};
function link(node, target, kind, extra, trans) { LINKS.push([node.id, target, kind || 'n', extra, trans]); }
// ------------------------------- Foundations -------------------------------
async function buildFoundations() {
  const cols = await figma.variables.getLocalVariableCollectionsAsync();
  let colx = cols.find((c) => c.name === 'Triagem+ tokens');
  const existing = {};
  if (colx) {
    for (const id of colx.variableIds) {
      const v = await figma.variables.getVariableByIdAsync(id);
      if (v) existing[v.name] = v;
    }
  } else {
    colx = figma.variables.createVariableCollection('Triagem+ tokens');
  }
  const mode = colx.modes[0].modeId;
  for (const [n, h] of Object.entries(TOKENS)) {
    let v = existing['color/' + n];
    if (!v) {
      v = figma.variables.createVariable('color/' + n, colx, 'COLOR');
      v.scopes = ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL', 'STROKE_COLOR', 'EFFECT_COLOR'];
    }
    v.setValueForMode(mode, hex(h));
    V[n] = v;
  }
  const spacing = { 'space/sp-1': 4, 'space/sp-2': 8, 'space/sp-3': 12, 'space/sp-4': 16, 'space/sp-5': 20, 'space/sp-6': 24, 'space/tap': 48, 'radius/radius-s': 10, 'radius/radius-m': 16, 'radius/radius-l': 22, 'radius/radius-pill': 999 };
  for (const [n, val] of Object.entries(spacing)) {
    if (existing[n]) continue;
    const v = figma.variables.createVariable(n, colx, 'FLOAT');
    v.setValueForMode(mode, val);
    v.scopes = n.startsWith('radius') ? ['CORNER_RADIUS'] : ['GAP', 'WIDTH_HEIGHT'];
  }
  const styles = await figma.getLocalEffectStylesAsync();
  let s1 = styles.find((s) => s.name === 'shadow-1');
  if (!s1) {
    s1 = figma.createEffectStyle(); s1.name = 'shadow-1';
    s1.effects = [
      { type: 'DROP_SHADOW', color: { r: 19 / 255, g: 36 / 255, b: 46 / 255, a: 0.06 }, offset: { x: 0, y: 1 }, radius: 2, spread: 0, visible: true, blendMode: 'NORMAL' },
      { type: 'DROP_SHADOW', color: { r: 19 / 255, g: 36 / 255, b: 46 / 255, a: 0.06 }, offset: { x: 0, y: 2 }, radius: 8, spread: 0, visible: true, blendMode: 'NORMAL' },
    ];
  }
  if (!styles.find((s) => s.name === 'shadow-2')) {
    const s2 = figma.createEffectStyle(); s2.name = 'shadow-2';
    s2.effects = [{ type: 'DROP_SHADOW', color: { r: 19 / 255, g: 36 / 255, b: 46 / 255, a: 0.12 }, offset: { x: 0, y: 4 }, radius: 24, spread: 0, visible: true, blendMode: 'NORMAL' }];
  }
  SH1 = s1.id;
}

function board(name, x, y, w) {
  const b = AL(w ? 'HORIZONTAL' : 'VERTICAL', { name, gap: 24, p: 24, r: 16, fill: 'surface' });
  if (w) { b.layoutWrap = 'WRAP'; b.counterAxisSpacing = 24; b.resize(w, 100); b.primaryAxisSizingMode = 'FIXED'; b.counterAxisSizingMode = 'AUTO'; }
  K.section.appendChild(b); b.x = x; b.y = y;
  return b;
}
function mk(name, dir) {
  const c = figma.createComponent(); c.name = name;
  c.layoutMode = dir || 'HORIZONTAL'; c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'AUTO'; c.fills = [];
  return c;
}
function setUp(set, name, dir) {
  set.name = name; set.layoutMode = dir || 'HORIZONTAL'; set.itemSpacing = 12;
  set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 16;
  set.primaryAxisSizingMode = 'AUTO'; set.counterAxisSizingMode = 'AUTO'; SP(set, 'fills', 'bg');
  return set;
}
const SMART = (d) => ({ type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: d || 0.15 });
async function changeTo(from, to, tr, trigger) {
  await from.setReactionsAsync([{ trigger: trigger || { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: to.id, navigation: 'CHANGE_TO', transition: tr === null ? null : (tr || SMART()) }] }]);
}

async function buildIcons() {
  const b = board('Ícones (Lucide 0.441)', 40, 80, 720);
  K.sizedIcons = board('Ícones · outros tamanhos', 40, 1000, 720);
  for (const [n, inner] of Object.entries(ICONS)) {
    const f = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13242e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>');
    const c = figma.createComponentFromNode(f);
    c.name = 'icon/' + n; c.fills = [];
    recolor(c, 'ink');
    b.appendChild(c);
    IC[n] = c;
  }
}

async function buildCoreComponents() {
  const b = board('Componentes base', 840, 80);
  // Logo
  const logo = figma.createComponentFromNode(figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#0e6b78"/><rect x="13" y="7" width="6" height="18" rx="3" fill="#fff"/><rect x="7" y="13" width="18" height="6" rx="3" fill="#fff"/><circle cx="24.5" cy="7.5" r="3" fill="#7fd1d9"/></svg>'));
  logo.name = 'Logo'; b.appendChild(logo); K.logo = logo;

  // Status bar (PhoneFrame)
  const sb = mk('StatusBar'); fixed(sb, 390, 44); sb.paddingLeft = sb.paddingRight = 28;
  sb.primaryAxisAlignItems = 'SPACE_BETWEEN'; sb.counterAxisAlignItems = 'CENTER'; SP(sb, 'fills', 'surface');
  sb.appendChild(T('9:41', { s: 15, b: true, lh: 100 }));
  const sbi = row({ gap: 6 }); sbi.appendChild(I('signal', 16)); sbi.appendChild(I('wifi', 16)); sbi.appendChild(I('battery-full', 20)); sb.appendChild(sbi);
  b.appendChild(sb); K.statusbar = sb;

  // Header (AppHeader)
  const hd = mk('Header'); fixed(hd, 390, 56); hd.paddingLeft = 12; hd.paddingRight = 8; hd.itemSpacing = 8;
  hd.counterAxisAlignItems = 'CENTER'; SP(hd, 'fills', 'surface'); sideBorder(hd, 'line', 'bottom', 1);
  const back = row({ name: 'Back', gap: 0, jc: 'CENTER', r: 10 }); fixed(back, 40, 48); back.appendChild(I('chevron-left', 28)); hd.appendChild(back);
  const lg = logo.createInstance(); lg.name = 'Brand logo'; hd.appendChild(lg);
  const tt = T('Triagem+', { s: 20, b: true, lh: 120, name: 'Title' }); hd.appendChild(tt);
  tt.layoutSizingHorizontal = 'FILL'; tt.textAutoResize = 'HEIGHT'; tt.maxLines = 2; tt.textTruncation = 'ENDING';
  const acts = row({ name: 'Actions', gap: 0 });
  const ib = (name, child) => { const x = row({ name, gap: 0, jc: 'CENTER', r: 10 }); fixed(x, 48, 48); x.appendChild(child); return x; };
  const langB = ib('Language', T('EN', { s: 15, b: true, lh: 100 })); acts.appendChild(langB);
  acts.appendChild(ib('Read aloud', I('volume-2', 24))); acts.appendChild(ib('Text size', I('a-large-small', 26)));
  hd.appendChild(acts);
  K.hdKeys = {
    title: hd.addComponentProperty('Title', 'TEXT', 'Triagem+'), back: hd.addComponentProperty('Back', 'BOOLEAN', true),
    brand: hd.addComponentProperty('Brand', 'BOOLEAN', false), lang: hd.addComponentProperty('Language', 'BOOLEAN', false),
  };
  tt.componentPropertyReferences = { characters: K.hdKeys.title };
  back.componentPropertyReferences = { visible: K.hdKeys.back };
  lg.componentPropertyReferences = { visible: K.hdKeys.brand };
  langB.componentPropertyReferences = { visible: K.hdKeys.lang };
  await back.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'BACK' }] }]);
  b.appendChild(hd); K.header = hd;

  // Bottom navigation (5 tabs, raised Triagem button)
  const tabs = [['Início', 'house'], ['Sintomas', 'search'], ['Triagem', 'briefcase-medical'], ['Histórico', 'history'], ['Perfil', 'user-round']];
  const navs = [];
  for (const active of tabs.map((t) => t[0]).concat(['Nenhum'])) {
    const n = mk('Active=' + active); fixed(n, 390, 73); n.paddingLeft = n.paddingRight = n.paddingTop = n.paddingBottom = 8; n.itemSpacing = 2;
    SP(n, 'fills', 'surface'); sideBorder(n, 'line', 'top', 1); n.clipsContent = false;
    for (const [label, icon] of tabs) {
      const on = label === active; const primary = label === 'Triagem';
      const it = AL('VERTICAL', { name: 'Tab/' + label, gap: 2, ai: 'CENTER', jc: primary ? 'MAX' : 'CENTER', r: 16 });
      n.appendChild(it); it.layoutSizingHorizontal = 'FILL'; it.layoutSizingVertical = 'FILL'; it.clipsContent = false;
      if (primary) {
        const fab = row({ name: 'FAB', gap: 0, jc: 'CENTER' }); fixed(fab, 58, 58); fab.cornerRadius = 29;
        fab.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0.34, 0.94, -0.14], [-0.94, 0.34, 0.8]], gradientStops: [
          { position: 0, color: { r: 0x13 / 255, g: 0x88 / 255, b: 0x9a / 255, a: 1 } },
          { position: 0.55, color: { r: 0x0e / 255, g: 0x6b / 255, b: 0x78 / 255, a: 1 } },
          { position: 1, color: { r: 0x0a / 255, g: 0x52 / 255, b: 0x5c / 255, a: 1 } }] }];
        SP(fab, 'strokes', 'surface'); fab.strokeWeight = 5; fab.strokeAlign = 'OUTSIDE';
        const eff = [{ type: 'DROP_SHADOW', color: { r: 14 / 255, g: 107 / 255, b: 120 / 255, a: 0.45 }, offset: { x: 0, y: 6 }, radius: 16, spread: 0, visible: true, blendMode: 'NORMAL' }];
        if (on) eff.unshift({ type: 'DROP_SHADOW', color: { r: 0xe2 / 255, g: 0xf1 / 255, b: 0xf2 / 255, a: 1 }, offset: { x: 0, y: 0 }, radius: 0, spread: 8, visible: true, blendMode: 'NORMAL' });
        fab.effects = eff; fab.appendChild(I(icon, 26, 'on-primary'));
        it.appendChild(fab); fab.layoutPositioning = 'ABSOLUTE'; fab.y = -30;
      } else {
        if (on) SP(it, 'fills', 'primary-soft');
        it.appendChild(I(icon, 22, on ? 'primary-strong' : 'ink-3'));
      }
      it.appendChild(T(label, { s: 12, b: true, lh: 115, c: on || primary ? 'primary-strong' : 'ink-3', name: 'Label' }));
    }
    navs.push(n);
  }
  const nav = figma.combineAsVariants(navs, b); setUp(nav, 'BottomNav', 'VERTICAL'); nav.itemSpacing = 48; nav.paddingTop = 48;
  for (const v of nav.children) { const t = v.findOne((x) => x.name === 'Tab/Triagem'); const f = t.findOne((x) => x.name === 'FAB'); f.x = (t.width - 58) / 2; }
  K.nav = nav;

  // Buttons
  const styles = { 'Primary': ['primary', null, 'on-primary'], 'Secondary': ['surface', 'primary', 'primary'], 'Danger': ['urgent', null, 'on-primary'], 'Danger outline': ['surface', 'urgent', 'urgent'], 'Ghost': [null, null, 'primary'], 'On brand': [null, 'on-primary', 'on-primary'], 'White': ['surface', null, 'primary-strong'], 'Call go': ['call-go', null, 'on-primary'], 'Call cancel': ['on-primary', null, 'on-primary'] };
  K.btnFg = {};
  const bv = [];
  for (const [st, [bg, bd, fg]] of Object.entries(styles)) {
    K.btnFg[st] = fg;
    for (const size of ['M', 'XL']) {
      if (st === 'Ghost' && size === 'XL') continue;
      const x = mk('Style=' + st + ', Size=' + size); x.itemSpacing = 8; x.primaryAxisAlignItems = 'CENTER'; x.counterAxisAlignItems = 'CENTER'; x.cornerRadius = 16;
      x.minHeight = st === 'Ghost' ? 48 : (size === 'XL' ? 60 : 52); x.paddingLeft = x.paddingRight = st === 'Ghost' ? 12 : 20;
      if (bg) SP(x, 'fills', bg, st === 'Call cancel' ? 0.14 : null);
      if (bd) border(x, bd, 2, st === 'On brand' ? 0.7 : null);
      const ic = I('phone', size === 'XL' ? 22 : 18, fg); ic.name = 'Icon'; x.appendChild(ic);
      x.appendChild(T('Botão', { s: size === 'XL' ? 20 : 16, b: true, c: fg, lh: 120, al: 'CENTER', name: 'Label' }));
      bv.push(x);
    }
  }
  const btn = figma.combineAsVariants(bv, b); setUp(btn, 'Button'); btn.layoutWrap = 'WRAP'; btn.counterAxisSpacing = 12; btn.resize(720, 100); btn.primaryAxisSizingMode = 'FIXED'; SP(btn, 'fills', 'ink-3');
  K.btnKeys = { label: btn.addComponentProperty('Label', 'TEXT', 'Botão'), icon: btn.addComponentProperty('Show icon', 'BOOLEAN', false) };
  for (const v of btn.children) { v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.btnKeys.label }; v.findOne((x) => x.name === 'Icon').componentPropertyReferences = { visible: K.btnKeys.icon }; }
  K.button = btn;

  // Badge
  const tones = { 'Default': ['primary-soft', 'primary-strong', null], 'OK': ['ok-soft', 'ok', null], 'Urgent': ['urgent', 'on-primary', null], 'Outline': [null, 'ink-2', 'line-strong'], 'AI': ['ai-soft', 'ai', null] };
  K.badgeFg = {};
  const bdv = [];
  for (const [tn, [bg, fg, bd]] of Object.entries(tones)) {
    K.badgeFg[tn] = fg;
    const x = mk('Tone=' + tn); x.itemSpacing = 4; x.counterAxisAlignItems = 'CENTER'; x.paddingLeft = x.paddingRight = 10; x.paddingTop = x.paddingBottom = 2; x.cornerRadius = 999;
    if (bg) SP(x, 'fills', bg); if (bd) border(x, bd, 1.5);
    const ic = I(tn === 'AI' ? 'sparkles' : 'circle-check', 14, fg); ic.name = 'Icon'; x.appendChild(ic);
    x.appendChild(T('Badge', { s: 13, b: true, c: fg, name: 'Label' })); bdv.push(x);
  }
  const badge = figma.combineAsVariants(bdv, b); setUp(badge, 'Badge');
  K.badgeKeys = { label: badge.addComponentProperty('Label', 'TEXT', 'Badge'), icon: badge.addComponentProperty('Show icon', 'BOOLEAN', false) };
  for (const v of badge.children) { v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.badgeKeys.label }; v.findOne((x) => x.name === 'Icon').componentPropertyReferences = { visible: K.badgeKeys.icon }; }
  K.badge = badge;

  // Priority badge (Manchester triage colours)
  const pr = { 'Red': ['mts-red', 'mts-red', 'Emergente'], 'Orange': ['mts-orange-ink', 'mts-orange', 'Muito urgente'], 'Yellow': ['mts-yellow-ink', 'mts-yellow', 'Urgente'], 'Green': ['mts-green-ink', 'mts-green', 'Pouco urgente'] };
  const pv = [];
  for (const [lv, [fg, dc, label]] of Object.entries(pr)) {
    const x = mk('Level=' + lv); x.itemSpacing = 4; x.counterAxisAlignItems = 'CENTER'; x.paddingLeft = x.paddingRight = 10; x.paddingTop = x.paddingBottom = 2; x.cornerRadius = 999;
    SP(x, 'fills', 'surface'); border(x, fg, 1.5);
    const d = figma.createEllipse(); d.name = 'Dot'; d.resize(10, 10); d.fills = P(dc); x.appendChild(d);
    x.appendChild(T(label, { s: 13, b: true, c: fg })); pv.push(x);
  }
  K.priority = setUp(figma.combineAsVariants(pv, b), 'PriorityBadge');
}

async function buildInteractiveComponents() {
  const b = board('Componentes interativos', 1640, 80);
  // Icon bubble
  const tones = { Primary: ['primary-soft', 'primary'], Urgent: ['urgent-soft', 'urgent'], OK: ['ok-soft', 'ok'], Orange: ['mts-orange-soft', 'mts-orange-ink'] };
  K.bubbleFg = {};
  const ibs = [];
  for (const [k, [bg, fg]] of Object.entries(tones)) {
    K.bubbleFg[k] = fg;
    const x = mk('Tone=' + k); fixed(x, 44, 44); x.primaryAxisAlignItems = 'CENTER'; x.counterAxisAlignItems = 'CENTER'; x.cornerRadius = 14; SP(x, 'fills', bg);
    const ic = I('circle-check', 22, fg); ic.name = 'Icon'; x.appendChild(ic); ibs.push(x);
  }
  K.iconBubble = setUp(figma.combineAsVariants(ibs, b), 'IconBubble');

  // Symptom chip ("Percebemos que tem")
  const chips = [];
  for (const k of ['Default', 'Urgent']) {
    const c = mk('Tone=' + k); c.itemSpacing = 8; c.counterAxisAlignItems = 'CENTER'; c.minHeight = 40; c.paddingLeft = 12; c.paddingRight = 8; c.cornerRadius = 999;
    border(c, k === 'Urgent' ? 'urgent' : 'ink', 1.5); SP(c, 'fills', k === 'Urgent' ? 'urgent-soft' : 'surface');
    c.appendChild(T('Febre', { s: 15, b: true, c: k === 'Urgent' ? 'urgent' : 'ink', name: 'Label' }));
    const tp = row({ name: 'Time', gap: 3, p: [1, 8], r: 999, fill: 'bg' }); tp.appendChild(I('clock', 12, 'ink-2')); tp.appendChild(T('1 dia', { s: 13, c: 'ink-2', name: 'TimeText' })); c.appendChild(tp);
    const rm = row({ name: 'Remove', gap: 0, jc: 'CENTER', r: 16 }); fixed(rm, 32, 32); rm.appendChild(I('x', 16, k === 'Urgent' ? 'urgent' : 'ink')); c.appendChild(rm);
    chips.push(c);
  }
  const chip = setUp(figma.combineAsVariants(chips, b), 'SymptomChip');
  K.chipKeys = { label: chip.addComponentProperty('Label', 'TEXT', 'Febre'), time: chip.addComponentProperty('Time', 'TEXT', '1 dia'), showTime: chip.addComponentProperty('Show time', 'BOOLEAN', true), showRemove: chip.addComponentProperty('Show remove', 'BOOLEAN', true) };
  for (const v of chip.children) {
    v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.chipKeys.label };
    v.findOne((x) => x.name === 'TimeText').componentPropertyReferences = { characters: K.chipKeys.time };
    v.findOne((x) => x.name === 'Time').componentPropertyReferences = { visible: K.chipKeys.showTime };
    v.findOne((x) => x.name === 'Remove').componentPropertyReferences = { visible: K.chipKeys.showRemove };
  }
  K.chip = chip;

  // Add chip (dashed)
  const ac = mk('AddChip'); ac.itemSpacing = 8; ac.counterAxisAlignItems = 'CENTER'; ac.minHeight = 40; ac.paddingLeft = ac.paddingRight = 12; ac.cornerRadius = 999;
  border(ac, 'line-strong', 1.5); ac.dashPattern = [4, 3]; SP(ac, 'fills', 'surface');
  const aci = I('plus', 14, 'primary'); ac.appendChild(aci);
  const acl = T('+ Febre', { s: 15, b: true, c: 'primary', name: 'Label' }); ac.appendChild(acl);
  K.addChipKeys = { label: ac.addComponentProperty('Label', 'TEXT', '+ Febre'), icon: ac.addComponentProperty('Show icon', 'BOOLEAN', false) };
  acl.componentPropertyReferences = { characters: K.addChipKeys.label }; aci.componentPropertyReferences = { visible: K.addChipKeys.icon };
  b.appendChild(ac); K.addChip = ac;

  // Option (single choice) — tap selects
  const ops = [];
  for (const k of ['Off', 'On']) {
    const o = mk('State=' + k); o.resize(358, 56); o.primaryAxisSizingMode = 'FIXED'; o.counterAxisSizingMode = 'AUTO'; o.minHeight = 56;
    o.paddingTop = o.paddingBottom = 8; o.paddingLeft = o.paddingRight = 16; o.cornerRadius = 16; o.counterAxisAlignItems = 'CENTER';
    if (k === 'On') { SP(o, 'fills', 'ink'); border(o, 'ink'); } else { SP(o, 'fills', 'surface'); border(o, 'line-strong'); }
    const l = T('Sim', { s: 16, b: true, c: k === 'On' ? 'on-primary' : 'ink', name: 'Label' }); o.appendChild(l); l.layoutSizingHorizontal = 'FILL'; l.textAutoResize = 'HEIGHT';
    ops.push(o);
  }
  const opt = setUp(figma.combineAsVariants(ops, b), 'Option', 'VERTICAL');
  K.optKey = opt.addComponentProperty('Label', 'TEXT', 'Sim');
  for (const v of opt.children) v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.optKey };
  await changeTo(opt.children[0], opt.children[1]);
  K.option = opt;

  // Pain scale item (0–10)
  const sc = { Off: ['surface', 'line-strong', 'ink'], Teal: ['primary', 'primary', 'on-primary'], Amber: ['amber', 'amber', 'on-primary'], Red: ['urgent', 'urgent', 'on-primary'] };
  const scs = [];
  for (const [k, [bg, bd, fg]] of Object.entries(sc)) {
    const x = mk('State=' + k); fixed(x, 54.67, 54.67); x.primaryAxisAlignItems = 'CENTER'; x.counterAxisAlignItems = 'CENTER'; x.cornerRadius = 10;
    SP(x, 'fills', bg); border(x, bd); x.appendChild(T('0', { s: 20, b: true, c: fg, lh: 100, name: 'Number' })); scs.push(x);
  }
  const scale = setUp(figma.combineAsVariants(scs, b), 'ScaleItem');
  K.scaleKey = scale.addComponentProperty('Number', 'TEXT', '0');
  for (const v of scale.children) v.findOne((x) => x.name === 'Number').componentPropertyReferences = { characters: K.scaleKey };
  K.scale = scale;

  // Rating item (1–7)
  const rs = [];
  for (const k of ['Off', 'On']) {
    const x = mk('State=' + k); fixed(x, 44, 48); x.primaryAxisAlignItems = 'CENTER'; x.counterAxisAlignItems = 'CENTER'; x.cornerRadius = 10;
    SP(x, 'fills', k === 'On' ? 'primary' : 'surface'); border(x, k === 'On' ? 'primary' : 'line-strong');
    x.appendChild(T('1', { s: 20, b: true, c: k === 'On' ? 'on-primary' : 'ink', lh: 100, name: 'Number' })); rs.push(x);
  }
  const rating = setUp(figma.combineAsVariants(rs, b), 'RatingItem');
  K.ratingKey = rating.addComponentProperty('Number', 'TEXT', '1');
  for (const v of rating.children) v.findOne((x) => x.name === 'Number').componentPropertyReferences = { characters: K.ratingKey };
  await changeTo(rating.children[0], rating.children[1]);
  K.rating = rating;

  // Segmented control item
  const sg = [];
  for (const k of ['Off', 'On']) {
    const x = mk('State=' + k); x.resize(100, 48); x.counterAxisSizingMode = 'FIXED'; x.primaryAxisSizingMode = 'AUTO';
    x.primaryAxisAlignItems = 'CENTER'; x.counterAxisAlignItems = 'CENTER'; x.cornerRadius = 10; x.paddingLeft = x.paddingRight = 8;
    if (k === 'On') SP(x, 'fills', 'primary');
    x.appendChild(T('Português', { s: 16, b: true, c: k === 'On' ? 'on-primary' : 'ink-2', lh: 100, name: 'Label' })); sg.push(x);
  }
  const seg = setUp(figma.combineAsVariants(sg, b), 'SegmentedItem');
  K.segKey = seg.addComponentProperty('Label', 'TEXT', 'Português');
  for (const v of seg.children) v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.segKey };
  await changeTo(seg.children[0], seg.children[1]);
  K.seg = seg;

  // Switch
  const sw = [];
  for (const on of [false, true]) {
    const x = figma.createComponent(); x.name = 'On=' + (on ? 'Yes' : 'No'); x.resize(56, 32); x.cornerRadius = 999; SP(x, 'fills', on ? 'primary' : 'line-strong');
    const kn = figma.createEllipse(); kn.name = 'Knob'; kn.resize(26, 26); kn.y = 3; kn.x = on ? 27 : 3; SP(kn, 'fills', 'surface');
    kn.effects = [{ type: 'DROP_SHADOW', color: { r: 0, g: 0, b: 0, a: 0.25 }, offset: { x: 0, y: 1 }, radius: 3, spread: 0, visible: true, blendMode: 'NORMAL' }];
    x.appendChild(kn); sw.push(x);
  }
  const swi = setUp(figma.combineAsVariants(sw, b), 'Switch');
  await changeTo(swi.children[0], swi.children[1], SMART(0.2)); await changeTo(swi.children[1], swi.children[0], SMART(0.2));
  K.switch = swi;

  // Collapsible (FAQ item)
  const fq = [];
  for (const open of [false, true]) {
    const c = mk('Open=' + (open ? 'Yes' : 'No'), 'VERTICAL'); c.resize(358, 48); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO'; sideBorder(c, 'line', 'top', 1);
    const tg = row({ name: 'Toggle', p: [12, 16], jc: 'SPACE_BETWEEN' }); tg.minHeight = 48; add(c, tg);
    const q = T('Pergunta', { s: 16, b: true, lh: 130, c: open ? 'primary-strong' : 'ink', name: 'Q' }); W(tg, q);
    const ch = I('chevron-down', 20, open ? 'primary-strong' : 'ink'); if (open) ch.rotation = 180; tg.appendChild(ch);
    if (open) { const bd = AL('VERTICAL', { name: 'Body', gap: 8, p: [0, 16, 16, 16] }); add(c, bd); W(bd, T('Resposta', { c: 'ink-2', name: 'A' })); }
    fq.push(c);
  }
  const faq = setUp(figma.combineAsVariants(fq, b), 'FaqItem', 'VERTICAL');
  K.faqKeys = { q: faq.addComponentProperty('Question', 'TEXT', 'Pergunta'), a: faq.addComponentProperty('Answer', 'TEXT', 'Resposta') };
  for (const v of faq.children) {
    v.findOne((x) => x.name === 'Q').componentPropertyReferences = { characters: K.faqKeys.q };
    const a = v.findOne((x) => x.name === 'A'); if (a) a.componentPropertyReferences = { characters: K.faqKeys.a };
  }
  await changeTo(faq.children[0], faq.children[1], SMART(0.2)); await changeTo(faq.children[1], faq.children[0], SMART(0.2));
  K.faq = faq;

  // Assistant quick reply (translucent, right side)
  const rps = [];
  for (const k of ['Default', 'Primary', 'Num', 'Ghost']) {
    const x = mk('Kind=' + k); x.counterAxisAlignItems = 'CENTER'; x.primaryAxisAlignItems = 'CENTER'; x.minHeight = 44; x.itemSpacing = 6;
    if (k === 'Num') { fixed(x, 44, 44); x.cornerRadius = 22; }
    else { x.paddingLeft = x.paddingRight = k === 'Ghost' ? 8 : 16; x.paddingTop = x.paddingBottom = 4; x.topLeftRadius = x.topRightRadius = x.bottomLeftRadius = 999; x.bottomRightRadius = 6; }
    if (k !== 'Ghost') { SP(x, 'fills', 'primary', k === 'Primary' ? 0.16 : 0.06); border(x, 'primary', 1.5, k === 'Primary' ? 1 : 0.55); x.effects = [{ type: 'BACKGROUND_BLUR', radius: 8, visible: true }]; }
    if (k === 'Ghost') x.appendChild(I('undo-2', 16, 'primary-strong'));
    x.appendChild(T(k === 'Num' ? '8' : (k === 'Ghost' ? 'Corrigir a resposta anterior' : 'Sim'), { s: k === 'Num' ? 20 : 16, b: true, c: 'primary-strong', lh: k === 'Num' ? 100 : 145, al: k === 'Num' ? 'CENTER' : 'RIGHT', name: 'Label' }));
    rps.push(x);
  }
  const reply = setUp(figma.combineAsVariants(rps, b), 'Reply');
  K.replyKey = reply.addComponentProperty('Label', 'TEXT', 'Sim');
  for (const v of reply.children) v.findOne((x) => x.name === 'Label').componentPropertyReferences = { characters: K.replyKey };
  K.reply = reply;

  // Quick contacts (112 / SNS 24)
  const cs = mk('ContactStrip'); cs.resize(358, 10); cs.primaryAxisSizingMode = 'FIXED'; cs.counterAxisSizingMode = 'AUTO'; cs.itemSpacing = 12;
  for (const [label, num, urg, name] of [['Emergência', '112', true, 'Contact/112'], ['Linha SNS 24', '808 24 24 24', false, 'Contact/SNS24']]) {
    const x = AL('VERTICAL', { name, gap: 2, p: [12, 16], r: 16, fill: 'surface' }); border(x, urg ? 'urgent' : 'line'); add(cs, x);
    const r = row({ gap: 6 }); r.appendChild(I('phone', 16, 'ink-2')); r.appendChild(T(label, { s: 13, c: 'ink-2' })); x.appendChild(r);
    x.appendChild(T(num, { s: 20, b: true, c: urg ? 'urgent' : 'ink', lh: 130 }));
  }
  b.appendChild(cs); K.contacts = cs;

  // Progress phases (two-phase bar)
  const pgs = [];
  for (const ph of ['First', 'Essential', 'Adaptive']) {
    const c = mk('Phase=' + ph, 'VERTICAL'); c.resize(358, 10); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO'; c.itemSpacing = 6;
    if (ph === 'Adaptive') { const d = row({ name: 'Done', gap: 6 }); d.appendChild(I('circle-check', 16, 'ok')); d.appendChild(T('Perguntas essenciais concluídas', { s: 13, b: true, c: 'ok' })); c.appendChild(d); }
    c.appendChild(T({ First: 'Primeiro passo', Essential: 'Perguntas essenciais', Adaptive: 'Perguntas adicionais' }[ph], { s: 13, b: true, c: 'ink-2' }));
    const bars = row({ name: 'Bars', gap: 4 }); add(c, bars);
    for (let i = 0; i < 2; i++) {
      const bar = figma.createFrame(); bar.name = 'Bar' + (i + 1); bar.resize(177, 8); bar.cornerRadius = 4; bar.fills = P('line'); bar.clipsContent = true; bars.appendChild(bar); bar.layoutSizingHorizontal = 'FILL';
      const f = figma.createRectangle(); f.name = 'Fill'; f.cornerRadius = 4; f.fills = P('primary'); f.resize(ph === 'Adaptive' && i === 0 ? 177 : 0.01, 8); bar.appendChild(f);
    }
    pgs.push(c);
  }
  K.progress = setUp(figma.combineAsVariants(pgs, b), 'ProgressPhases', 'VERTICAL');

  // Map (MapMock.jsx, same route/coordinates)
  const route = [[40, 150], [95, 150], [95, 105], [180, 105], [180, 60], [270, 60], [300, 40]];
  const segs = route.slice(1).map((p, i) => [route[i], p, Math.hypot(p[0] - route[i][0], p[1] - route[i][1])]);
  const total = segs.reduce((s, x) => s + x[2], 0);
  const at = (pr) => { let left = (1 - pr) * total; for (const [a, bb, len] of segs) { if (left <= len) return [a[0] + (bb[0] - a[0]) * left / len, a[1] + (bb[1] - a[1]) * left / len]; left -= len; } return route[route.length - 1]; };
  const mapSvg = (amb) => '<svg xmlns="http://www.w3.org/2000/svg" width="340" height="190" viewBox="0 0 340 190"><rect width="340" height="190" fill="#e8eef0"/><g stroke="#fff" stroke-width="9" stroke-linecap="round"><path d="M0 150 H340 M0 105 H340 M0 60 H340 M95 0 V190 M180 0 V190 M270 0 V190"/></g><g stroke="#fff" stroke-width="4"><path d="M0 25 H340 M0 128 H340 M45 0 V190 M135 0 V190 M225 0 V190 M315 0 V190"/></g><rect x="196" y="118" width="54" height="40" rx="6" fill="#d3e7d9"/><polyline points="' + route.map((p) => p.join(',')).join(' ') + '" fill="none" stroke="#0e6b78" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="40" cy="150" r="11" fill="#13242e"/><path d="M34 151 L40 145 L46 151 V156 H34 Z" fill="#fff"/><rect x="288" y="26" width="26" height="26" rx="7" fill="#b3261e"/><path d="M298 30 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6 v-6 h6 z" fill="#fff"/>' + (amb ? '<circle cx="' + amb[0] + '" cy="' + amb[1] + '" r="14" fill="#fff" stroke="#b3261e" stroke-width="3"/><circle cx="' + amb[0] + '" cy="' + amb[1] + '" r="5" fill="#b3261e"/>' : '') + '</svg>';
  const mv = [];
  for (const [k, pr] of [['Route', null], ['On the way', 0.08], ['Arrived', 1]]) {
    const c = figma.createComponentFromNode(figma.createNodeFromSvg(mapSvg(pr === null ? null : at(pr))));
    c.name = 'State=' + k; c.cornerRadius = 16; c.clipsContent = true; mv.push(c);
  }
  K.map = setUp(figma.combineAsVariants(mv, b), 'MapMock');

  // Onboarding dots
  const dv = [];
  for (let st = 1; st <= 4; st++) {
    const c = mk('Step=' + st); c.itemSpacing = 8; c.counterAxisAlignItems = 'CENTER';
    for (let i = 1; i <= 4; i++) { const d = figma.createRectangle(); d.name = 'Dot' + i; d.resize(i === st ? 24 : 8, 8); d.cornerRadius = 4; d.fills = P(i === st ? 'primary' : 'line-strong'); c.appendChild(d); }
    dv.push(c);
  }
  K.dots = setUp(figma.combineAsVariants(dv, b), 'Dots');

  // Chat bubbles
  const ub = mk('Bubble/User'); ub.paddingTop = ub.paddingBottom = 12; ub.paddingLeft = ub.paddingRight = 16;
  ub.topLeftRadius = ub.topRightRadius = ub.bottomLeftRadius = 22; ub.bottomRightRadius = 6; SP(ub, 'fills', 'primary');
  const ubt = T('Resposta', { b: true, c: 'on-primary', name: 'Text' }); ub.appendChild(ubt);
  K.ubKey = ub.addComponentProperty('Text', 'TEXT', 'Resposta'); ubt.componentPropertyReferences = { characters: K.ubKey };
  b.appendChild(ub); K.userBubble = ub;
  const ty = mk('Bubble/Typing'); ty.paddingTop = ty.paddingBottom = 12; ty.paddingLeft = ty.paddingRight = 16; ty.minHeight = 47;
  ty.topLeftRadius = ty.topRightRadius = ty.bottomRightRadius = 22; ty.bottomLeftRadius = 6; SP(ty, 'fills', 'surface'); shadow(ty); ty.itemSpacing = 5; ty.counterAxisAlignItems = 'CENTER';
  [1, 0.6, 0.3].forEach((o, i) => { const d = figma.createEllipse(); d.resize(8, 8); d.fills = P('ink-3'); d.opacity = o; d.name = 'Dot' + (i + 1); ty.appendChild(d); });
  b.appendChild(ty); K.typing = ty;
}
// ------------------------------- Screen kit -------------------------------
const SCREEN_W = 390, SCREEN_H = 844, GAP_X = 80;
let ROW_Y = 0;
const SECTION_COUNT = new Map();

function section(name, count) {
  const s = figma.createSection(); s.name = name;
  s.x = 0; s.y = ROW_Y;
  s.resizeWithoutConstraints(SCREEN_W + 80, SCREEN_H + 200);
  ROW_Y += SCREEN_H + 320;
  SECTION_COUNT.set(s.id, 0);
  return s;
}
function place(s, f) { const i = SECTION_COUNT.get(s.id) || 0; s.appendChild(f); f.x = 40 + i * (SCREEN_W + GAP_X); f.y = 120; SECTION_COUNT.set(s.id, i + 1); s.resizeWithoutConstraints(Math.max(s.width, f.x + SCREEN_W + 40), s.height); }

// Every route is a <Screen>: status bar, AppHeader, scrollable body, optional sticky footer, BottomNav.
function screen(name, o) {
  o = o || {};
  const f = figma.createFrame(); f.name = name; f.resize(SCREEN_W, SCREEN_H);
  f.layoutMode = 'VERTICAL'; f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED';
  SP(f, 'fills', o.bg || 'bg'); f.clipsContent = true;
  add(f, K.statusbar.createInstance());
  let hdr = null;
  if (o.title !== undefined) {
    hdr = K.header.createInstance();
    const props = {}; props[K.hdKeys.title] = o.title; props[K.hdKeys.back] = !!o.back; props[K.hdKeys.brand] = !!o.brand; props[K.hdKeys.lang] = !!o.lang;
    hdr.setProperties(props); add(f, hdr);
    if (o.back && typeof o.back === 'string') link(hdr.findOne((x) => x.name === 'Back'), o.back, 'n');
  }
  const body = AL('VERTICAL', { name: 'Body (scroll)', gap: o.gap != null ? o.gap : 16, p: o.p || [16, 16, 24, 16] });
  add(f, body); body.layoutSizingVertical = 'FILL'; body.clipsContent = true; body.overflowDirection = 'VERTICAL';
  if (o.center) body.primaryAxisAlignItems = 'CENTER';
  let footer = null;
  if (o.footer) {
    footer = AL('VERTICAL', { name: 'Footer', gap: o.footerGap != null ? o.footerGap : 8, p: [12, 16], fill: 'surface' }); add(f, footer);
    if (!o.noBorder) sideBorder(footer, 'line', 'top', 1);
  }
  let nav = null;
  if (o.nav) { nav = variant(K.nav, 'Active=' + o.nav).createInstance(); add(f, nav); }
  FR[name] = f;
  return { f, hdr, body, footer, nav };
}

function card(kind, o) {
  o = o || {};
  const c = AL('VERTICAL', { name: o.name || 'Card', gap: o.gap != null ? o.gap : 12, p: o.p != null ? o.p : 16, r: 22 });
  const k = { default: ['surface', null, 1], urgent: ['urgent-soft', 'urgent'], warn: ['warn-soft'], brand: ['primary'], orange: ['mts-orange-soft', 'mts-orange'], accent: ['surface', 'ink', 1], ok: ['ok-soft'], bg: ['bg'], rate: ['surface', 'primary-soft', 1], sns: ['surface', 'primary-soft', 1] }[kind || 'default'];
  SP(c, 'fills', k[0]);
  if (k[1]) border(c, k[1], 2);
  if (k[2]) shadow(c);
  return c;
}
function B(style, label, o) {
  o = o || {};
  const i = variant(K.button, 'Style=' + style + ', Size=' + (o.xl ? 'XL' : 'M')).createInstance();
  const props = {}; props[K.btnKeys.label] = label; props[K.btnKeys.icon] = !!o.icon; i.setProperties(props);
  if (o.icon) swapIcon(i.findOne((x) => x.name === 'Icon'), o.icon, o.iconSize || (o.xl ? 22 : 18), K.btnFg[style]);
  if (o.dis) i.opacity = 0.45;
  i.name = 'Button · ' + label;
  return i;
}
function badge(tone, label, icon, iconSize) {
  const i = variant(K.badge, 'Tone=' + tone).createInstance();
  const props = {}; props[K.badgeKeys.label] = label; props[K.badgeKeys.icon] = !!icon; i.setProperties(props);
  if (icon && !(tone === 'AI' && icon === 'sparkles')) swapIcon(i.findOne((x) => x.name === 'Icon'), icon, iconSize || 14, K.badgeFg[tone]);
  return i;
}
const aiBadge = (label) => badge('AI', label, 'sparkles');
const prio = (lv) => variant(K.priority, 'Level=' + lv).createInstance();
function bubble(tone, icon, size) {
  const i = variant(K.iconBubble, 'Tone=' + tone).createInstance();
  swapIcon(i.findOne((x) => x.name === 'Icon'), icon, size || 22, K.bubbleFg[tone]);
  return i;
}
function chip(label, time, o) {
  o = o || {};
  const i = variant(K.chip, 'Tone=' + (o.urgent ? 'Urgent' : 'Default')).createInstance();
  const props = {}; props[K.chipKeys.label] = label; props[K.chipKeys.time] = time || '—'; props[K.chipKeys.showTime] = !!time; props[K.chipKeys.showRemove] = o.remove !== false;
  i.setProperties(props); return i;
}
function addChip(label, icon) {
  const i = K.addChip.createInstance(); const props = {}; props[K.addChipKeys.label] = label; props[K.addChipKeys.icon] = !!icon; i.setProperties(props); return i;
}
function option(label, on) {
  const i = variant(K.option, 'State=' + (on ? 'On' : 'Off')).createInstance(); const props = {}; props[K.optKey] = label; i.setProperties(props); i.name = 'Option · ' + label; return i;
}
// Radio groups: a component set with one variant per selected option (index), so a tap on an
// option changes the WHOLE group to that variant — exactly one selected (XOR), like the app.
const GROUPS = {};
async function radioGroup(key, labels, o) {
  const states = (o.none ? ['-'] : []).concat(labels.map((_, i) => String(i)));
  const vs = [];
  for (const st of states) {
    const sel = st === '-' ? -1 : Number(st);
    const c = figma.createComponent(); c.name = 'Selected=' + st;
    c.layoutMode = o.dir || 'HORIZONTAL'; c.itemSpacing = o.gap != null ? o.gap : 8; c.fills = [];
    c.resize(o.width || 358, 10);
    if (c.layoutMode === 'HORIZONTAL') { c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'AUTO'; } else { c.primaryAxisSizingMode = 'AUTO'; c.counterAxisSizingMode = 'FIXED'; }
    if (o.wrap) { c.layoutWrap = 'WRAP'; c.counterAxisSpacing = c.itemSpacing; }
    if (o.frame) o.frame(c);
    labels.forEach((l, i) => { const it = o.item(l, i === sel, i); it.name = 'Item/' + i; c.appendChild(it); if (o.fill) it.layoutSizingHorizontal = 'FILL'; });
    vs.push(c);
  }
  const set = figma.combineAsVariants(vs, K.groupsBoard); setUp(set, 'RadioGroup / ' + key, 'VERTICAL');
  for (const v of set.children) {
    for (let i = 0; i < labels.length; i++) {
      const dest = set.children.find((x) => x.name === 'Selected=' + i);
      const it = v.findOne((x) => x.name === 'Item/' + i);
      await it.setReactionsAsync(dest === v ? [] : [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: dest.id, navigation: 'CHANGE_TO', transition: SMART(0.15) }] }]);
    }
  }
  GROUPS[key] = set;
  return set;
}
function radio(key, selIndex) {
  const g = GROUPS[key]; if (!g) throw new Error('Missing radio group ' + key);
  const i = variant(g, 'Selected=' + (selIndex == null || selIndex < 0 ? '-' : selIndex)).createInstance();
  i.name = key; return i;
}
const radioItem = (inst, i) => inst.findOne((x) => x.name === 'Item/' + i);
function segItem(label, on, size) {
  const it = variant(K.seg, 'State=' + (on ? 'On' : 'Off')).createInstance(); const props = {}; props[K.segKey] = label; it.setProperties(props);
  if (size) { try { it.findOne((x) => x.type === 'TEXT').fontSize = size; } catch (e) { /* keep default */ } }
  return it;
}
async function buildRadioGroups() {
  K.groupsBoard = board('Grupos de escolha (exclusivos)', 2800, 2600);
  const segFrame = (c) => { c.paddingTop = c.paddingBottom = c.paddingLeft = c.paddingRight = 4; c.itemSpacing = 4; c.cornerRadius = 16; SP(c, 'fills', 'bg'); border(c, 'line', 1.5); };
  await radioGroup('Idioma', ['Português', 'English'], { frame: segFrame, fill: true, item: (l, on) => segItem(l, on) });
  await radioGroup('Tamanho do texto', ['Aa', 'Aa', 'Aa'], { frame: segFrame, fill: true, item: (l, on, i) => segItem(l, on, [16, 20, 25][i]) });
  await radioGroup('Avaliação 1–7', ['1', '2', '3', '4', '5', '6', '7'], {
    none: true, gap: 4, width: 326, fill: true,
    item: (l, on) => { const it = variant(K.rating, 'State=' + (on ? 'On' : 'Off')).createInstance(); const props = {}; props[K.ratingKey] = l; it.setProperties(props); return it; },
  });
}
const optKey = (q) => 'Opções: ' + q.opts.join(' / ');

function segmented(options, onIndex, sizes) {
  const c = row({ name: 'Segmented', gap: 4, p: 4, r: 16, fill: 'bg', ai: 'MIN' }); border(c, 'line', 1.5);
  options.forEach((o, i) => {
    const it = variant(K.seg, 'State=' + (i === onIndex ? 'On' : 'Off')).createInstance(); const props = {}; props[K.segKey] = o; it.setProperties(props);
    c.appendChild(it); it.layoutSizingHorizontal = 'FILL';
    if (sizes) { try { it.findOne((x) => x.type === 'TEXT').fontSize = sizes[i]; } catch (e) { /* keep default size */ } }
  });
  return c;
}
function bullets(parent, items, color) {
  const l = col({ name: 'List', gap: 8 }); add(parent, l);
  for (const it of items) {
    const r = row({ gap: 0, ai: 'MIN', p: [0, 0, 0, 4] }); add(l, r);
    const dw = row({ gap: 0, p: [9, 9, 0, 0] }); const d = figma.createEllipse(); d.resize(7, 7); d.fills = P(color || 'ink'); d.opacity = 0.5; dw.appendChild(d); r.appendChild(dw);
    W(r, T(it, { c: color || 'ink' }));
  }
  return l;
}
function disclaimer(parent, icon, text, size) {
  const r = row({ name: 'Disclaimer', gap: 8, ai: 'MIN' }); add(parent, r);
  const ic = I(icon, size || 16, 'ink-2'); const w = row({ gap: 0, p: [2, 0, 0, 0] }); w.appendChild(ic); r.appendChild(w);
  W(r, T(text, { s: 13, c: 'ink-2' }));
  return r;
}
function iconText(parent, icon, iconColor, text, o) {
  o = o || {};
  const r = row({ gap: 8, ai: o.top ? 'MIN' : 'CENTER' }); add(parent, r);
  r.appendChild(I(icon, o.size || 20, iconColor));
  W(r, T(text, { s: o.s || 16, b: o.b, c: o.c || 'ink' }));
  return r;
}
function linkCard(parent, icon, title, sub, target, o) {
  o = o || {};
  const c = card(o.kind || 'default', { name: 'Card · ' + title }); add(parent, c);
  const r = row(); add(c, r);
  r.appendChild(bubble('Primary', icon));
  const g = col(); add(r, g);
  W(g, T(title, { s: o.titleSize || 16, b: true, lh: 125 })); if (sub) W(g, muted(sub, true));
  r.appendChild(I('chevron-right', 24));
  if (target) link(c, target, 'n');
  return c;
}
function voiceBtn(on) {
  const v = row({ name: 'Voice button', gap: 8, p: [0, 12], r: 999 }); v.minHeight = 40;
  if (on) { SP(v, 'fills', 'primary'); border(v, 'primary', 1.5); v.effects = [{ type: 'DROP_SHADOW', color: { r: 14 / 255, g: 107 / 255, b: 120 / 255, a: 0.3 }, offset: { x: 0, y: 0 }, radius: 0, spread: 6, visible: true, blendMode: 'NORMAL' }]; }
  else { SP(v, 'fills', 'bg'); border(v, 'line-strong', 1.5); }
  v.appendChild(I(on ? 'square' : 'mic', on ? 14 : 16, on ? 'on-primary' : 'ink'));
  v.appendChild(T(on ? 'A ouvir… toque para parar' : 'Falar em vez de escrever', { s: 15, b: true, c: on ? 'on-primary' : 'ink' }));
  return v;
}
// .textbox: textarea (+ optional voice button)
function textbox(parent, value, placeholder, o) {
  o = o || {};
  const t = AL('VERTICAL', { name: 'Textbox', gap: 8, p: 12, r: 16, fill: 'surface' }); border(t, o.error ? 'urgent' : (o.focus ? 'primary' : 'line-strong')); add(parent, t);
  const area = col({ name: 'Textarea' }); add(t, area); area.minHeight = (o.rows || 4) * 23;
  W(area, T(value || placeholder, { c: value ? 'ink' : 'ink-3' }));
  let vb = null;
  if (o.voice !== false) { vb = voiceBtn(o.listening); t.appendChild(vb); }
  return { box: t, voice: vb };
}
function sheetHeaderRow(panel, title) {
  const r = row({ name: 'Sheet header', jc: 'SPACE_BETWEEN' }); add(panel, r);
  W(r, titleL(title));
  const x = row({ name: 'Close', gap: 0, jc: 'CENTER', r: 10 }); fixed(x, 48, 48); x.appendChild(I('x', 24)); r.appendChild(x);
  link(x, 'BACK', 'back');
  return r;
}
// Bottom sheet (Sheet.jsx): rendered inside the phone over the whole screen with a scrim.
// The base screen also gets an invisible, off-screen copy so Smart Animate slides it up like `sheet-in`.
function sheet(base, name, title, fill) {
  const f = base.clone(); f.name = name; FR[name] = f;
  const scrim = figma.createRectangle(); scrim.name = 'Scrim'; scrim.resize(SCREEN_W, SCREEN_H); SP(scrim, 'fills', 'ink', 0.45);
  f.appendChild(scrim); scrim.layoutPositioning = 'ABSOLUTE'; scrim.x = 0; scrim.y = 0;
  link(scrim, 'BACK', 'back');
  const panel = AL('VERTICAL', { name: 'Sheet panel', gap: 16, p: [16, 16, 24, 16], fill: 'surface' });
  panel.topLeftRadius = panel.topRightRadius = 22;
  f.appendChild(panel); panel.layoutPositioning = 'ABSOLUTE'; panel.resize(SCREEN_W, 100); panel.primaryAxisSizingMode = 'AUTO'; panel.counterAxisSizingMode = 'FIXED';
  sheetHeaderRow(panel, title);
  fill(panel);
  if (panel.height > SCREEN_H * 0.8) { panel.primaryAxisSizingMode = 'FIXED'; panel.resize(SCREEN_W, SCREEN_H * 0.8); panel.clipsContent = true; panel.overflowDirection = 'VERTICAL'; }
  panel.x = 0; panel.y = SCREEN_H - panel.height; panel.constraints = { horizontal: 'STRETCH', vertical: 'MAX' };
  // invisible start state on the base screen
  const s0 = scrim.clone(); base.appendChild(s0); s0.layoutPositioning = 'ABSOLUTE'; s0.x = 0; s0.y = 0; s0.opacity = 0; s0.visible = true;
  const p0 = panel.clone(); base.appendChild(p0); p0.layoutPositioning = 'ABSOLUTE'; p0.x = 0; p0.y = SCREEN_H;
  return f;
}

// ResultSummary.jsx
function resultSummary(parent, r) {
  const s = col({ name: 'Result summary', gap: 8 }); add(parent, s);
  s.appendChild(eyebrow('Resultado da triagem'));
  W(s, titleL(r.condition));
  const cr = row({ gap: 6, wrap: true }); add(s, cr); cr.appendChild(prio(r.level)); cr.appendChild(badge('Outline', r.specialty));
  const cf = col({ name: 'Confidence', gap: 6, p: [8, 0, 0, 0] }); add(s, cf);
  cf.appendChild(aiBadge('Análise feita por IA'));
  W(cf, TR([['Confiança da análise:', true], [' ' + r.conf + ' (' + r.pct + '%)', false]], { s: 15 }));
  const bar = figma.createFrame(); bar.name = 'Confidence bar'; bar.resize(326, 6); bar.cornerRadius = 3; bar.fills = P('ai-soft'); bar.clipsContent = true; add(cf, bar);
  const fl = figma.createRectangle(); fl.resize(326 * r.pct / 100, 6); fl.fills = P('ai'); bar.appendChild(fl); fl.constraints = { horizontal: 'SCALE', vertical: 'STRETCH' };
  W(cf, muted('Validada por protocolo clínico. Em caso de dúvida, um profissional revê o seu caso.', true));
  return s;
}
function dl(parent, pairs) {
  const d = col({ name: 'Answers', gap: 8 }); add(parent, d);
  for (const [k, v] of pairs) { const it = col({ gap: 1 }); add(d, it); W(it, T(k, { s: 15, c: 'ink-2' })); W(it, T(v, { b: true })); }
  return d;
}
// TriageReport.jsx — card with the result and a collapsible "Ver sintomas e relatório" (interactive component).
async function triageReport(key, r) {
  const variants = [];
  for (const open of [false, true]) {
    const c = figma.createComponent(); c.name = 'Open=' + (open ? 'Yes' : 'No');
    c.layoutMode = 'VERTICAL'; c.resize(358, 100); c.counterAxisSizingMode = 'FIXED'; c.primaryAxisSizingMode = 'AUTO';
    c.paddingTop = 16; c.itemSpacing = 12; c.cornerRadius = 22; SP(c, 'fills', 'surface'); shadow(c); c.clipsContent = true;
    const top = col({ p: [0, 16] }); add(c, top); resultSummary(top, r);
    const cl = col({ name: 'Collapsible' }); add(c, cl); sideBorder(cl, 'line', 'top', 1);
    const tg = row({ name: 'Toggle', p: [0, 16], jc: 'SPACE_BETWEEN' }); tg.minHeight = 48; add(cl, tg);
    tg.appendChild(T('Ver sintomas e relatório', { b: true })); const ch = I('chevron-down', 20); if (open) ch.rotation = 180; tg.appendChild(ch);
    if (open) {
      const body = col({ name: 'Report', gap: 12, p: [0, 16, 16, 16] }); add(cl, body);
      const head = row({ name: 'Report head', p: 12, r: 16, fill: 'bg', ai: 'MIN', jc: 'SPACE_BETWEEN' }); add(body, head);
      const hl = col({ gap: 2 }); head.appendChild(hl); hl.appendChild(eyebrow('Relatório da triagem')); hl.appendChild(T('N.º ' + r.no, { b: true }));
      head.appendChild(T(r.when, { s: 15, c: 'ink-2', al: 'RIGHT' }));
      const sec = (label) => { const s = col({ name: label, gap: 8, p: [0, 0, 12, 0] }); add(body, s); sideBorder(s, 'line', 'bottom', 1); s.appendChild(T(label.toUpperCase(), { s: 13, b: true, c: 'ink-3', ls: 4 })); return s; };
      const s1 = sec('Queixa principal'); W(s1, T('«' + r.description + '»'));
      if (r.chips && r.chips.length) { const cr = row({ gap: 6, wrap: true }); add(s1, cr); for (const [l, t] of r.chips) cr.appendChild(chip(l, t, { remove: false })); }
      if (r.vitals) { const s2 = sec('Sinais vitais da pulseira'); iconText(s2, 'heart-pulse', 'ink', r.vitals, { size: 16 }); }
      if (r.answers && r.answers.length) dl(sec('Respostas'), r.answers);
      dl(sec('Do seu histórico clínico'), [['Doenças', 'Hipertensão arterial'], ['Medicação', 'Lisinopril 10 mg'], ['Alergias', 'Nenhuma']]);
      W(sec('Feita através de'), T(r.method));
      W(body, muted(r.shared, true));
    }
    variants.push(c);
  }
  const set = figma.combineAsVariants(variants, K.reportsBoard); setUp(set, 'TriageReport / ' + key, 'VERTICAL');
  await changeTo(set.children[0], set.children[1], SMART(0.2)); await changeTo(set.children[1], set.children[0], SMART(0.2));
  K['report_' + key] = set;
  return set;
}
const report = (key) => variant(K['report_' + key], 'Open=No').createInstance();
// ------------------------------- Onboarding -------------------------------
function buildOnboarding() {
  const s = section('1 · Onboarding (tutorial) — /bem-vindo', 4);
  const slides = [
    { name: 'O1 Bem-vindo', art: 'logo', title: 'Bem-vindo ao Triagem+', text: 'Quando não se sentir bem, a aplicação diz-lhe o que fazer, sem esperar ao telefone. Escolha como prefere ler:' },
    { name: 'O2 Triagem em 4 minutos', art: ['briefcase-medical', 'primary'], title: 'Faça a triagem em 4 minutos', text: 'Descreva o que sente por palavras suas e responda a algumas perguntas. Não precisa de ligar para o SNS 24.' },
    { name: 'O3 Dúvidas sobre um sintoma', art: ['search', 'primary'], title: 'Dúvidas sobre um sintoma?', text: 'No separador Sintomas, descreva o que sente e veja as causas prováveis, com informação revista por médicos.' },
    { name: 'O4 Ajuda sempre à mão', art: ['phone', 'urgent'], title: 'A ajuda está sempre à mão', text: 'Os botões do 112 e da Linha SNS 24 estão sempre no Início e no Perfil.' },
  ];
  slides.forEach((sd, i) => {
    const last = i === 3;
    const { f, body, footer } = screen(sd.name, { bg: 'surface', footer: true, noBorder: true, footerGap: 12, center: true });
    const top = row({ name: 'Onboarding top', gap: 8, p: [0, 8, 0, 16] }); top.minHeight = 56; f.insertChild(1, top); top.layoutSizingHorizontal = 'FILL';
    W(top, T('Passo ' + (i + 1) + ' de 4', { s: 15, c: 'ink-2' }));
    const rb = row({ name: 'Read aloud', gap: 0, jc: 'CENTER', r: 10 }); fixed(rb, 48, 48); rb.appendChild(I('volume-2', 24)); top.appendChild(rb);
    if (!last) { const sk = B('Ghost', 'Saltar'); top.appendChild(sk); link(sk, 'H Início', 'n'); }
    body.name = 'Slide ' + (i + 1);
    const art = row({ name: 'Art ' + (i + 1), gap: 0, jc: 'CENTER', r: 28 }); fixed(art, 88, 88);
    if (sd.art === 'logo') { const l = K.logo.createInstance(); l.rescale(56 / 32); art.appendChild(l); }
    else { SP(art, 'fills', sd.art[1] === 'urgent' ? 'urgent-soft' : 'primary-soft'); art.appendChild(I(sd.art[0], 48, sd.art[1])); }
    body.appendChild(art);
    W(body, titleXL(sd.title)).name = 'Title ' + (i + 1);
    W(body, muted(sd.text)).name = 'Text ' + (i + 1);
    if (i === 0) {
      for (const lab of ['Idioma', 'Tamanho do texto']) {
        const g = col({ gap: 8 }); add(body, g); g.appendChild(T(lab, { b: true })); add(g, radio(lab, 0));
      }
    }
    if (i === 1) {
      iconText(body, 'audio-lines', 'primary', 'Se preferir, pode falar com o assistente de voz.', { size: 18, s: 15 });
      const c = card('bg', { gap: 8 }); add(body, c); c.appendChild(eyebrow('No fim, recebe um de 4 resultados'));
      for (const [lv, tx] of [['Red', 'Ligar para o 112, com um toque'], ['Orange', 'Ir às urgências, com transporte se precisar'], ['Yellow', 'Um profissional liga-lhe'], ['Green', 'Cuidados em casa']]) {
        const r = row(); add(c, r); r.appendChild(prio(lv)); W(r, small(tx));
      }
    }
    if (i === 2) {
      const c = card(); add(body, c); c.appendChild(eyebrow('Exemplo'));
      W(c, T('“Dói-me a garganta e tenho febre desde ontem”')); W(c, muted('→ Amigdalite, Gripe, Constipação', true));
    }
    if (i === 3) iconText(body, 'sparkles', 'ai', 'Parte das perguntas e a análise são feitas por IA. Assinalamos sempre esse conteúdo com esta cor.', { size: 18, s: 15, top: true });
    footer.counterAxisAlignItems = 'CENTER';
    const dots = variant(K.dots, 'Step=' + (i + 1)).createInstance(); dots.name = 'Dots'; footer.appendChild(dots);
    const br = row({ name: 'Buttons' }); add(footer, br);
    if (i > 0) { const bk = B('Secondary', 'Anterior'); br.appendChild(bk); link(bk, slides[i - 1].name, 'slide-back'); }
    const nx = B('Primary', last ? 'Começar' : 'Seguinte'); add(br, nx); link(nx, last ? 'H Início' : slides[i + 1].name, last ? 'n' : 'slide');
    // Swipe between slides (drag left = next, like a native onboarding)
    link(body, last ? 'H Início' : slides[i + 1].name, 'drag');
    place(s, f);
  });
}

// ------------------------------- Início -------------------------------
function buildHome() {
  const s = section('2 · Início — /', 1);
  const { f, body } = screen('H Início', { title: 'Triagem+', brand: true, lang: true, nav: 'Início' });
  W(body, titleL('Bom dia'));
  const hero = card('brand', { name: 'Hero (Triagem digital)', gap: 16, p: 20 }); add(body, hero);
  hero.appendChild(eyebrow('Triagem digital', 'cfe8eb'));
  W(hero, titleXL('Não se sente bem?', 'on-primary'));
  W(hero, T('Responda a algumas perguntas e dizemos-lhe o que fazer, sem esperar ao telefone.', { c: 'on-primary' }));
  const b1 = add(hero, B('White', 'Iniciar triagem')); link(b1, 'T1 Descrever', 'n');
  const b2 = add(hero, B('On brand', 'Falar com o assistente', { icon: 'audio-lines' })); link(b2, 'V01 Assistente', 'n');
  const meta = row({ gap: 8 }); meta.appendChild(I('clock', 16, 'd6eef0')); meta.appendChild(T('Cerca de 4 minutos', { s: 15, c: 'd6eef0' })); hero.appendChild(meta);
  linkCard(body, 'search', 'Tem dúvidas sobre um sintoma?', 'Pesquise causas prováveis e cuidados a ter em casa.', 'S1 Sintomas', { titleSize: 20 });
  const lc = card('default', { name: 'Card · Última triagem' }); add(body, lc);
  const r1 = row({ jc: 'SPACE_BETWEEN' }); add(lc, r1); r1.appendChild(eyebrow('Última triagem')); r1.appendChild(muted('12 de outubro', true));
  const r2 = row({ gap: 12 }); add(lc, r2); W(r2, titleL('Suspeita de constipação')); r2.appendChild(prio('Green'));
  link(lc, 'HD 12 de outubro', 'n');
  const rc = linkCard(body, 'star', 'Como correu a triagem de 12 de outubro?', 'A sua avaliação ajuda-nos a melhorar. Demora 10 segundos.', 'HD 12 de outubro · avaliar', { kind: 'rate' });
  const cs = col({ name: 'Contactos rápidos', gap: 12 }); add(body, cs); cs.appendChild(eyebrow('Contactos rápidos')); add(cs, K.contacts.createInstance());
  place(s, f);
}

// ------------------------------- Sintomas -------------------------------
const COMMON = ['Febre', 'Dor de garganta', 'Tosse', 'Dor de cabeça', 'Dor de barriga', 'Dor de ouvido', 'Nariz entupido', 'Tonturas'];
const ALL_SYMPTOMS = ['Tosse', 'Nariz entupido', 'Dor de cabeça', 'Dor de ouvido', 'Dificuldade em engolir', 'Cansaço', 'Dores no corpo', 'Arrepios', 'Náuseas ou vómitos', 'Diarreia', 'Dor de barriga', 'Azia', 'Prisão de ventre', 'Ardor ao urinar', 'Dor nas costas', 'Dor nas articulações', 'Entorse ou pancada', 'Tonturas', 'Sensibilidade à luz', 'Dor na cara', 'Corrimento no ouvido', 'Gânglios inchados', 'Perda de olfato ou paladar', 'Olho vermelho', 'Comichão', 'Manchas ou borbulhas na pele', 'Dor de dentes', 'Dificuldade em dormir', 'Ansiedade', 'Palpitações', 'Corte ou ferida', 'Queimadura', 'Picada de inseto', 'Dor no peito', 'Falta de ar', 'Desmaio', 'Fraqueza num lado do corpo', 'Hemorragia', 'Convulsões', 'Reação alérgica grave', 'Pensamentos de se magoar'];
const RED_FLAGS = ['Dor no peito', 'Falta de ar', 'Desmaio', 'Fraqueza num lado do corpo', 'Hemorragia', 'Convulsões', 'Reação alérgica grave', 'Pensamentos de se magoar'];
const THROAT = 'Dói-me a garganta e tenho febre desde ontem';

function nextStepCard(parent) {
  const c = card('default', { name: 'Próximo passo' }); add(parent, c);
  c.appendChild(eyebrow('Próximo passo'));
  W(c, titleL('Quer uma avaliação para o seu caso?'));
  W(c, muted('A triagem diz-lhe se deve ficar em casa, falar com um profissional ou ir às urgências.', true));
  link(add(c, B('Primary', 'Fazer triagem')), 'T2 Descrever (vindo de Sintomas)', 'n');
  link(add(c, B('Secondary', 'Falar com o assistente', { icon: 'audio-lines' })), 'V01 Assistente', 'n');
}

function buildSymptoms() {
  const s = section('3 · Sintomas — /sintomas (Centro de conhecimento de sintomas)', 9);
  function searchScreen(name, state) {
    const { f, body } = screen(name, { title: 'Sintomas', nav: 'Sintomas' });
    const form = col({ name: 'Form', gap: 12 }); add(body, form);
    W(form, titleXL('O que sente?'));
    const tb = textbox(form, state === 'filled' ? THROAT : '', 'Ex.: dói-me a garganta e tenho febre desde ontem', { listening: state === 'listening', focus: state === 'listening' });
    const cg = col({ gap: 8 }); add(form, cg); cg.appendChild(eyebrow('Sintomas comuns'));
    const cr = row({ gap: 8, wrap: true }); add(cg, cr); for (const l of COMMON) cr.appendChild(addChip('+ ' + l));
    const go = add(form, B('Primary', 'Pesquisar', { dis: state !== 'filled' }));
    const rf = card('warn', { name: 'Red flag note' }); add(body, rf);
    const r = row({ ai: 'MIN' }); add(rf, r); r.appendChild(I('triangle-alert', 22, 'warn'));
    const g = col({ gap: 8 }); add(r, g); W(g, T('Dor no peito, falta de ar ou desmaio?', { b: true })); W(g, small('Não pesquise. Ligue já para o 112.'));
    const call = B('Danger', 'Ligar 112', { icon: 'phone' }); g.appendChild(call); link(call, 'Chamada 112', 'n');
    if (state === 'empty') { link(tb.box, 'S2 Sintomas (escrito)', 'n'); link(tb.voice, 'S1b Sintomas (a ouvir)', 'n'); }
    if (state === 'listening') { link(tb.voice, 'S1 Sintomas', 'n'); link(f, 'S2 Sintomas (escrito)', 'timeout', 2200); }
    if (state === 'filled') link(go, 'S3 Causas prováveis', 'n');
    place(s, f); return f;
  }
  searchScreen('S1 Sintomas', 'empty');
  searchScreen('S1b Sintomas (a ouvir)', 'listening');
  searchScreen('S2 Sintomas (escrito)', 'filled');

  // Probable causes
  const pc = screen('S3 Causas prováveis', { title: 'Causas prováveis', back: 'S2 Sintomas (escrito)', nav: 'Sintomas' });
  {
    const b = pc.body;
    const u = col({ gap: 8 }); add(b, u); u.appendChild(eyebrow('Percebemos que tem'));
    const cr = row({ gap: 8, wrap: true }); add(u, cr); cr.appendChild(chip('Dor de garganta', '1 dia')); cr.appendChild(chip('Febre', '1 dia'));
    const ad = addChip('Adicionar', true); cr.appendChild(ad); link(ad, 'S3s Adicionar sintoma', 'sheet');
    disclaimer(b, 'info', 'Isto não é um diagnóstico. São causas prováveis, com base em informação clínica validada.');
    const list = col({ gap: 12, name: 'Causes' }); add(b, list);
    for (const [name, short, target] of [['Amigdalite', 'Inflamação das amígdalas, muitas vezes viral.', 'S4 Amigdalite'], ['Gripe', 'Infeção viral com febre e mal-estar geral.', null], ['COVID-19', 'Infeção viral respiratória, por vezes com perda de olfato.', null]]) {
      const c = card('default', { name: 'Cause · ' + name }); add(list, c);
      const r = row(); add(c, r); const g = col({ gap: 4 }); add(r, g);
      W(g, titleL(name));
      const meta = row({ gap: 8 }); add(g, meta);
      const dots = row({ gap: 3 }); for (let i = 0; i < 2; i++) { const d = figma.createEllipse(); d.resize(8, 8); d.fills = P('primary'); dots.appendChild(d); } meta.appendChild(dots);
      meta.appendChild(T('2 de 2 sintomas · Comum', { s: 15, b: true, c: 'primary-strong' }));
      W(g, muted(short, true));
      r.appendChild(I('chevron-right', 24));
      if (target) link(c, target, 'n');
    }
    nextStepCard(b);
    place(s, pc.f);
  }
  const addSheet = sheet(pc.f, 'S3s Adicionar sintoma', 'Adicionar sintoma', (panel) => {
    const cr = row({ gap: 8, wrap: true }); add(panel, cr);
    for (const l of ALL_SYMPTOMS) { const c = addChip('+ ' + l); cr.appendChild(c); link(c, l === 'Dor no peito' ? 'S5 Sintomas graves' : 'BACK', l === 'Dor no peito' ? 'n' : 'back'); }
  });
  place(s, addSheet);

  // Cause detail
  const cd = screen('S4 Amigdalite', { title: 'Amigdalite', back: 'S3 Causas prováveis', nav: 'Sintomas' });
  {
    const b = cd.body;
    const top = col({ gap: 8 }); add(b, top);
    const r = row({ gap: 8, wrap: true }); add(top, r); r.appendChild(badge('Default', 'Comum'));
    const rec = row({ gap: 4 }); rec.appendChild(I('calendar-clock', 16, 'ink-2')); rec.appendChild(muted('Costuma melhorar em 7 a 10 dias.', true)); r.appendChild(rec);
    W(top, T('Inflamação das amígdalas, na maioria dos casos causada por um vírus.'));
    const c1 = card(); add(b, c1); W(c1, titleL('Sintomas habituais'));
    const cl = col({ gap: 8 }); add(c1, cl);
    for (const [l, has] of [['Dor de garganta', true], ['Febre', true], ['Dificuldade em engolir', false], ['Gânglios inchados', false]]) {
      const rr = row({ gap: 8 }); add(cl, rr); rr.appendChild(I(has ? 'circle-check' : 'circle-dot', 20, has ? 'primary' : 'line-strong')); W(rr, T(l, { b: has, c: has ? 'ink' : 'ink-2' }));
    }
    W(c1, muted('✓ sintomas que indicou', true));
    const c2 = card(); add(b, c2); W(c2, titleL('O que pode fazer em casa')); bullets(c2, ['Beber líquidos com frequência', 'Descansar', 'Gargarejar com água morna e sal', 'Antipirético se tiver febre']);
    const c3 = card('warn'); add(b, c3); const h = row({ gap: 8 }); add(c3, h); h.appendChild(I('triangle-alert', 22, 'warn')); W(h, titleL('Procure ajuda se…'));
    bullets(c3, ['Não conseguir engolir água', 'Febre acima de 39 °C por mais de 3 dias', 'Dificuldade em abrir a boca']);
    const src = row({ gap: 8 }); add(b, src); src.appendChild(I('badge-check', 16, 'ok')); W(src, T('Conteúdo revisto por médicos · atualizado em setembro de 2026', { s: 13, b: true, c: 'ok' }));
    nextStepCard(b);
    place(s, cd.f);
  }

  // Serious symptoms (red flag)
  const sv = screen('S5 Sintomas graves', { title: 'Resultado', back: 'S1 Sintomas', nav: 'Sintomas' });
  {
    const b = sv.body;
    const u = col({ gap: 8 }); add(b, u); u.appendChild(eyebrow('Percebemos que tem'));
    const cr = row({ gap: 8, wrap: true }); add(u, cr); cr.appendChild(chip('Dor de garganta', '1 dia')); cr.appendChild(chip('Febre', '1 dia'));
    const rmv = chip('Dor no peito', null, { urgent: true }); cr.appendChild(rmv); link(rmv.findOne((x) => x.name === 'Remove'), 'S3 Causas prováveis', 'n');
    const c = card('urgent', { name: 'Alerta' }); add(b, c);
    const e = row({ gap: 6 }); add(c, e); e.appendChild(I('triangle-alert', 16, 'urgent')); e.appendChild(eyebrow('Atenção', 'urgent'));
    W(c, titleXL('O que descreveu pode ser grave'));
    W(c, T('Estes sintomas precisam de avaliação imediata. Não mostramos causas prováveis para não atrasar a ajuda.'));
    link(add(c, B('Danger', 'Ligar 112', { icon: 'phone', xl: true, iconSize: 20 })), 'Chamada 112', 'n');
    link(add(c, B('Danger outline', 'Fazer triagem agora')), 'T2 Descrever (vindo de Sintomas)', 'n');
    const q = row({ name: 'Quiet link', gap: 0, p: 12, jc: 'CENTER' }); add(b, q); q.appendChild(T('Ver informação mesmo assim', { s: 15, c: 'ink-2', u: true }));
    link(q, 'S5s Tem a certeza', 'sheet');
    place(s, sv.f);
  }
  const conf = sheet(sv.f, 'S5s Tem a certeza', 'Tem a certeza?', (panel) => {
    W(panel, T('Dor no peito, falta de ar ou desmaio podem indicar uma emergência. Ler informação pode atrasar a ajuda de que precisa.'));
    link(add(panel, B('Danger', 'Ligar 112', { icon: 'phone' })), 'Chamada 112', 'n');
    link(add(panel, B('Secondary', 'Ver informação na mesma')), 'S3 Causas prováveis', 'n');
  });
  place(s, conf);
}

// ------------------------------- Triagem (questionário) -------------------------------
const EAR = 'Dói-me muito o ouvido direito desde ontem e tenho febre';
const Q = [
  { id: 'breathing', title: 'Tem dificuldade em respirar?', help: 'Por exemplo: falta de ar em repouso ou ao falar.', opts: ['Sim', 'Não', 'Não sei'], pick: 'Não' },
  { id: 'pain', type: 'scale', title: 'De 0 a 10, quanto lhe dói ou incomoda?', help: '0 = nada · 10 = a pior dor que já sentiu', pick: 8 },
  { id: 'onset', title: 'Quando começaram os sintomas?', opts: ['Hoje', 'Há 1 a 2 dias', 'Há 3 a 7 dias', 'Há mais de uma semana'], pick: 'Há 1 a 2 dias' },
  { id: 'fever', title: 'Tem febre?', opts: ['Não', 'Sim, até 38,5 °C', 'Sim, acima de 38,5 °C', 'Não medi'], pick: 'Sim, até 38,5 °C' },
  { id: 'history', type: 'confirm', title: 'Os seus dados de saúde estão atualizados?', help: 'Do seu histórico. Não precisa de os escrever de novo.', opts: ['Sim, está correto', 'Algo mudou'], pick: 'Sim, está correto' },
  { id: 'ear_side', adaptive: true, title: 'Dói-lhe num ouvido ou nos dois?', opts: ['Num ouvido', 'Nos dois', 'Não sei'], pick: 'Num ouvido' },
  { id: 'ear_discharge', adaptive: true, title: 'Sai líquido, pus ou sangue do ouvido?', opts: ['Sim', 'Não', 'Não sei'], pick: 'Não' },
  { id: 'ear_hearing', adaptive: true, title: 'Nota que ouve menos desse lado?', opts: ['Sim', 'Não', 'Não sei'], pick: 'Sim' },
  { id: 'notes', adaptive: true, type: 'open', optional: true, title: 'Já teve episódios parecidos?', placeholder: 'Ex.: tenho otites frequentes desde…' },
];
const qName = (i, sel) => 'Q' + (i + 1) + ' ' + Q[i].title + (sel === null || sel === undefined ? '' : ' · ' + sel);
const painLevel = (n) => (n === 0 ? 0 : n <= 3 ? 1 : n <= 6 ? 2 : n <= 8 ? 3 : 4);
const painWords = ['Sem dor', 'Ligeira', 'Moderada', 'Forte', 'Muito forte'];
const painState = (n) => ['Teal', 'Teal', 'Amber', 'Red', 'Red'][painLevel(n)];

function setProgress(inst, phase, value) {
  const bars = inst.findAll((x) => x.name === 'Fill');
  const fills = phase === 'Adaptive' ? [1, value] : [value, 0];
  bars.forEach((b, i) => b.resize(Math.max(0.01, 177 * fills[i]), 8));
}
// ProgressPhases.jsx (built as frames: bar widths vary per screen)
function progress(parent, phase, value) {
  const c = col({ name: 'Progress · ' + phase, gap: 6 }); add(parent, c);
  if (phase === 'Adaptive') { const d = row({ name: 'Done', gap: 6 }); d.appendChild(I('circle-check', 16, 'ok')); d.appendChild(T('Perguntas essenciais concluídas', { s: 13, b: true, c: 'ok' })); c.appendChild(d); }
  c.appendChild(T({ First: 'Primeiro passo', Essential: 'Perguntas essenciais', Adaptive: 'Perguntas adicionais' }[phase], { s: 13, b: true, c: 'ink-2' }));
  const bars = row({ name: 'Bars', gap: 4 }); add(c, bars);
  const fills = phase === 'Adaptive' ? [1, value] : [value, 0];
  for (let i = 0; i < 2; i++) {
    const bar = figma.createFrame(); bar.name = 'Bar' + (i + 1); bar.resize(177, 8); bar.cornerRadius = 4; bar.fills = P('line'); bar.clipsContent = true; bars.appendChild(bar); bar.layoutSizingHorizontal = 'FILL';
    const f = figma.createRectangle(); f.name = 'Fill'; f.cornerRadius = 4; f.fills = P('primary'); f.resize(Math.max(0.01, 177 * fills[i]), 8); bar.appendChild(f);
  }
  return c;
}
function clinicalSummary(parent, inBubble) {
  const c = card(inBubble ? 'bg' : 'default', { name: 'Clinical summary', p: inBubble ? 12 : 16 }); add(parent, c);
  const e = row({ gap: 6 }); add(c, e); e.appendChild(I('clipboard-list', 16, 'ink-3')); e.appendChild(eyebrow('Do seu histórico clínico'));
  for (const [k, v] of [['Doenças', 'Hipertensão arterial'], ['Medicação', 'Lisinopril 10 mg'], ['Alergias', 'Nenhuma']]) {
    const r = row({ gap: 12, ai: 'MIN' }); add(c, r); r.appendChild(T(k, { s: 15, c: 'ink-2' })); W(r, T(v, { b: true }));
  }
  return c;
}
function wearable(parent, state) {
  const c = card('default', { name: 'Pulseira (sinais vitais)' }); add(parent, c);
  if (state === 'done') {
    const r = row({ jc: 'SPACE_BETWEEN' }); add(c, r); r.appendChild(eyebrow('Sinais vitais da pulseira')); r.appendChild(badge('OK', 'Importado', 'circle-check'));
    const v = row({ gap: 12 }); add(c, v);
    for (const [n, l] of [['92', 'bpm'], ['98%', 'oxigénio no sangue']]) { const x = AL('VERTICAL', { gap: 0, p: 12, r: 16, ai: 'CENTER' }); border(x, 'line', 1.5); add(v, x); x.appendChild(T(n, { s: 26, b: true, lh: 120 })); x.appendChild(T(l, { s: 13, c: 'ink-2' })); }
    const f = row({ jc: 'SPACE_BETWEEN' }); add(c, f); f.appendChild(muted('Medido às 09:38', true));
    const rm = B('Ghost', 'Remover'); f.appendChild(rm); link(rm, 'T2 Descrever (preenchido)', 'n');
    return c;
  }
  const r = row(); add(c, r); r.appendChild(bubble('Primary', 'watch'));
  const g = col(); add(r, g); W(g, T('Tem uma pulseira ou relógio inteligente?', { b: true, lh: 125 })); W(g, muted('Importe o ritmo cardíaco e a oxigenação para uma triagem mais precisa. É opcional.', true));
  const bt = add(c, state === 'connecting' ? B('Secondary', 'A ligar à pulseira…', { icon: 'loader-circle', dis: true }) : B('Secondary', 'Importar sinais vitais', { icon: 'heart-pulse' }));
  return { card: c, button: bt };
}

function buildTriage() {
  const s = section('4 · Triagem (questionário) — /triagem → pergunta → rever → análise', 30);
  // Describe
  function describe(name, o) {
    const { f, body, footer } = screen(name, { title: 'Triagem', nav: 'Triagem', footer: true });
    progress(body, 'First', 0.15);
    W(body, titleXL('O que está a sentir?'));
    if (o.fromSearch) disclaimer(body, 'info', 'Trouxemos o que escreveu nos Sintomas. Pode alterar.');
    const tb = textbox(body, o.text, 'Descreva os seus sintomas, por palavras suas…', { listening: o.listening, focus: o.listening });
    const w = wearable(body, o.vitals);
    const cont = add(footer, B('Primary', 'Continuar', { dis: !o.text }));
    if (o.text) link(cont, qName(0, null), 'n');
    place(s, f);
    return { f, tb, w };
  }
  const t1 = describe('T1 Descrever', {});
  link(t1.tb.box, 'T2 Descrever (preenchido)', 'n'); link(t1.tb.voice, 'T1b Descrever (a ouvir)', 'n'); link(t1.w.button, 'T1c Pulseira (a ligar)', 'n');
  const t1b = describe('T1b Descrever (a ouvir)', { listening: true }); link(t1b.f, 'T2 Descrever (preenchido)', 'timeout', 2200); link(t1b.tb.voice, 'T1 Descrever', 'n');
  const t1c = describe('T1c Pulseira (a ligar)', { vitals: 'connecting' }); link(t1c.f, 'T2c Descrever (com sinais vitais)', 'timeout', 1600);
  const t2 = describe('T2 Descrever (preenchido)', { text: EAR }); link(t2.w.button, 'T2b Pulseira (a ligar)', 'n');
  const t2b = describe('T2b Pulseira (a ligar)', { text: EAR, vitals: 'connecting' }); link(t2b.f, 'T2c Descrever (com sinais vitais)', 'timeout', 1600);
  describe('T2c Descrever (com sinais vitais)', { text: EAR, vitals: 'done' });
  describe('T2 Descrever (vindo de Sintomas)', { text: THROAT, fromSearch: true });

  // Questions (one per screen). Nothing is pre-selected: every option leads to the same question
  // answered with that option (Continuar enabled), so any choice can be made and changed.
  Q.forEach((q, i) => {
    const choices = q.type === 'scale' ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : (q.opts || []);
    const states = q.type === 'open' ? [null] : [null].concat(choices);
    for (const sel of states) {
      const answered = sel !== null;
      const name = qName(i, answered ? sel : null);
      const { f, body, footer } = screen(name, { title: 'Triagem', back: true, nav: 'Triagem', footer: true });
      const essentialN = 5, adaptiveN = 4;
      if (q.adaptive) progress(body, 'Adaptive', (i - essentialN + 1) / (adaptiveN + 1)); else progress(body, 'Essential', (i + 1) / (essentialN + 1));
      if (q.adaptive) body.appendChild(aiBadge('Pergunta adaptada às suas respostas · gerada por IA'));
      const head = col({ gap: 8 }); add(body, head);
      if (q.optional) {
        const t = TR([[q.title, true], [' · opcional', false]], { s: 26, lh: 120 }); W(head, t);
        t.setRangeFontSize(q.title.length, t.characters.length, 16); t.setRangeFills(q.title.length, t.characters.length, P('ink-3'));
      } else W(head, titleXL(q.title));
      if (q.help) W(head, muted(q.help));
      const next = i + 1 < Q.length ? qName(i + 1, null) : 'R Rever respostas';
      if (q.type === 'scale') {
        const st = col({ gap: 12 }); add(body, st);
        const grid = row({ name: 'Scale', gap: 6, wrap: true, cgap: 6 }); add(st, grid);
        for (const n of choices) {
          const it = variant(K.scale, 'State=' + (n === sel ? painState(n) : 'Off')).createInstance(); const props = {}; props[K.scaleKey] = String(n); it.setProperties(props);
          grid.appendChild(it); it.name = 'Scale · ' + n;
          if (n !== sel) link(it, qName(i, n), 'n');
        }
        const lr = row({ jc: 'SPACE_BETWEEN' }); add(st, lr); lr.appendChild(muted('Sem dor', true)); lr.appendChild(muted('Pior dor possível', true));
        W(st, T(answered ? sel + ' · ' + painWords[painLevel(sel)] : ' ', { s: 20, b: true, al: 'CENTER' }));
      } else if (q.type === 'open') {
        textbox(body, '', q.placeholder, {});
      } else {
        const wrap = col({ gap: 12 }); add(body, wrap);
        if (q.type === 'confirm') clinicalSummary(wrap);
        const rowLayout = q.opts.length === 3;
        const opts = rowLayout ? row({ name: 'Options', gap: 8, ai: 'MIN' }) : col({ name: 'Options', gap: 8 }); add(wrap, opts);
        for (const o of q.opts) {
          const it = option(o, o === sel); add(opts, it);
          if (rowLayout) it.findOne((x) => x.type === 'TEXT').textAlignHorizontal = 'CENTER';
          if (o !== sel) link(it, qName(i, o), 'n');
        }
      }
      const pair = row({ name: 'Nav pair', gap: 8 }); add(footer, pair);
      const prev = B('Secondary', 'Anterior', { icon: 'arrow-left' }); pair.appendChild(prev);
      link(prev, i === 0 ? 'T2 Descrever (preenchido)' : qName(i - 1, Q[i - 1].type === 'open' ? null : Q[i - 1].pick), 'n');
      const canGo = answered || q.optional;
      const cont = add(pair, B('Primary', 'Continuar', { dis: !canGo }));
      // Breathing difficulty skips the rest and goes straight to the 112 outcome.
      if (canGo) link(cont, q.id === 'breathing' && sel === 'Sim' ? 'AE1 A analisar (emergência)' : next, 'n');
      if (q.optional) link(add(footer, B('Ghost', 'Saltar esta pergunta')), next, 'n');
      place(s, f);
    }
  });

  // Review
  const rv = screen('R Rever respostas', { title: 'Rever respostas', back: true, nav: 'Triagem', footer: true });
  {
    const b = rv.body;
    W(b, muted('Confirme as suas respostas antes de enviar. Toque no lápis para alterar. Depois de enviadas, já não podem ser alteradas.'));
    const c = card('default', { name: 'Review', gap: 0, p: [0, 16] }); add(b, c);
    const items = [['O que sente', EAR, 'T2c Descrever (com sinais vitais)'], ['Sinais vitais da pulseira', '92 bpm · 98% oxigénio no sangue', null]]
      .concat(Q.map((q, i) => [q.title, q.type === 'scale' ? '8 / 10' : (q.pick || 'Sem resposta'), q.type === 'open' ? qName(i, null) : qName(i, q.pick)]));
    items.forEach(([label, value, target], idx) => {
      const it = row({ name: 'Review item', ai: 'MIN', p: [12, 0] }); add(c, it); if (idx < items.length - 1) sideBorder(it, 'line', 'bottom', 1);
      const g = col({ gap: 2 }); add(it, g); W(g, T(label, { s: 15, c: 'ink-3' })); W(g, T(value, { b: true }));
      if (target) { const e = row({ name: 'Edit', gap: 0, jc: 'CENTER', r: 10 }); fixed(e, 48, 48); e.appendChild(I('pencil', 18, 'primary')); it.appendChild(e); link(e, target, 'n'); }
    });
    link(add(rv.footer, B('Primary', 'Enviar triagem')), 'Rs Enviar a triagem', 'sheet');
    const lk = row({ gap: 8, jc: 'CENTER' }); add(rv.footer, lk); lk.appendChild(I('lock', 14, 'ink-2')); lk.appendChild(T('Enviado de forma segura para o SNS', { s: 13, c: 'ink-2' }));
    place(s, rv.f);
  }
  const rs = sheet(rv.f, 'Rs Enviar a triagem', 'Enviar a triagem?', (panel) => {
    const w = row({ name: 'Confirm warning', gap: 8, ai: 'MIN', p: 12, r: 16, fill: 'warn-soft' }); add(panel, w);
    w.appendChild(I('triangle-alert', 20, 'warn')); W(w, T('Depois de enviar, as respostas já não podem ser alteradas. Se quiser corrigir alguma, faça-o agora.'));
    link(add(panel, B('Primary', 'Sim, enviar triagem', { icon: 'send' })), 'A1 A analisar', 'n');
    link(add(panel, B('Secondary', 'Continuar a rever')), 'BACK', 'back');
  });
  place(s, rs);

  // Analysing (timed steps)
  function analysing(name, step, next, delay) {
    const { f, body } = screen(name, { title: 'Triagem', nav: 'Triagem', center: true });
    body.appendChild(aiBadge('Análise feita por IA'));
    W(body, titleXL('A analisar as suas respostas'));
    const l = col({ name: 'Steps', gap: 16 }); add(body, l);
    ['A analisar sintomas e sinais vitais', 'A comparar com o seu histórico', 'A escolher o melhor encaminhamento'].forEach((t, i) => {
      const done = i < step, active = i === step;
      const r = row({ gap: 12 }); add(l, r);
      r.appendChild(I(done ? 'circle-check' : 'loader-circle', 22, done ? 'ok' : (active ? 'ink' : 'ink-3')));
      W(r, T(t, { b: active, c: done ? 'ok' : (active ? 'ink' : 'ink-3') }));
    });
    link(f, next, 'timeout', delay);
    place(s, f);
  }
  analysing('A1 A analisar', 0, 'A2 A analisar', 900);
  analysing('A2 A analisar', 1, 'A3 A analisar', 900);
  analysing('A3 A analisar', 2, 'ED Urgências', 900);
  analysing('AE1 A analisar (emergência)', 0, 'AE2 A analisar (emergência)', 400);
  analysing('AE2 A analisar (emergência)', 1, 'AE3 A analisar (emergência)', 400);
  analysing('AE3 A analisar (emergência)', 2, 'E 112', 400);
}
// ------------------------------- Resultados -------------------------------
const CLIN_NOTE = null;
async function buildReports() {
  K.reportsBoard = board('Relatórios de triagem (colapsáveis)', 2800, 80);
  const essentials = (pain, onset, fever) => [['Tem dificuldade em respirar?', 'Não'], ['De 0 a 10, quanto lhe dói ou incomoda?', pain], ['Quando começaram os sintomas?', onset], ['Tem febre?', fever], ['Os seus dados de saúde estão atualizados?', 'Sim, está correto']];
  await triageReport('Urgências', {
    condition: 'Suspeita de otite aguda', level: 'Orange', specialty: 'Otorrinolaringologia', conf: 'Alta', pct: 93, no: 'T4K7Q2', when: '1 de dezembro, 09:44',
    description: EAR, chips: [['Febre', '1 dia'], ['Dor de ouvido', '1 dia']], vitals: '92 bpm · 98% oxigénio no sangue',
    answers: essentials('8 / 10', 'Há 1 a 2 dias', 'Sim, até 38,5 °C').concat([['Dói-lhe num ouvido ou nos dois?', 'Num ouvido'], ['Sai líquido, pus ou sangue do ouvido?', 'Não'], ['Nota que ouve menos desse lado?', 'Sim']]),
    method: 'Questionário', shared: 'Este relatório foi enviado ao hospital e fica guardado no seu histórico.',
  });
  await triageReport('112', {
    condition: 'Possível emergência', level: 'Red', specialty: 'Emergência médica', conf: 'Alta', pct: 95, no: 'T4K7R9', when: '1 de dezembro, 09:44',
    description: EAR, chips: [['Febre', '1 dia'], ['Dor de ouvido', '1 dia']], vitals: null, answers: [['Tem dificuldade em respirar?', 'Sim']],
    method: 'Questionário', shared: 'Este relatório foi partilhado com o 112 e fica guardado no seu histórico.',
  });
  await triageReport('Profissional', {
    condition: 'Suspeita de gastroenterite', level: 'Yellow', specialty: 'Medicina Geral e Familiar', conf: 'Média', pct: 74, no: 'T4K7S3', when: '1 de dezembro, 09:44',
    description: 'Vómitos e diarreia desde ontem, sinto-me muito cansado', chips: [['Cansaço', '1 dia'], ['Náuseas ou vómitos', '1 dia'], ['Diarreia', '1 dia']], vitals: null,
    answers: essentials('4 / 10', 'Há 1 a 2 dias', 'Sim, até 38,5 °C').concat([['A dor piora quando se baixa, tosse ou faz esforço?', 'Não'], ['Os sintomas estão a piorar?', 'Não sei']]),
    method: 'Questionário', shared: 'O profissional que lhe vai ligar já tem este relatório. Fica guardado no seu histórico.',
  });
  await triageReport('Casa', {
    condition: 'Suspeita de constipação', level: 'Green', specialty: 'Medicina Geral e Familiar', conf: 'Alta', pct: 91, no: 'T4K7T5', when: '1 de dezembro, 09:44',
    description: 'Tenho o nariz entupido e tosse há 3 dias', chips: [['Tosse', '3 dias'], ['Nariz entupido', '3 dias']], vitals: null,
    answers: essentials('2 / 10', 'Há 3 a 7 dias', 'Não').concat([['A dor piora quando se baixa, tosse ou faz esforço?', 'Não'], ['Os sintomas estão a piorar?', 'Não']]),
    method: 'Questionário', shared: 'Este relatório fica guardado no seu histórico. Pode partilhá-lo com o seu médico de família.',
  });
}

function choiceBtn(parent, icon, title, sub, target) {
  const c = row({ name: 'Choice · ' + title, p: [12, 16], r: 16, fill: 'surface' }); c.minHeight = 72; border(c, 'line-strong'); add(parent, c);
  c.appendChild(I(icon, 26, 'primary'));
  const g = col(); add(c, g); W(g, T(title, { b: true })); W(g, muted(sub, true));
  c.appendChild(I('chevron-right', 24));
  link(c, target, 'n');
  return c;
}
function referred(parent, hospital, sub, sent, iconName) {
  const r = row({ name: 'Referred', ai: 'MIN', p: 12, r: 16, fill: 'surface' }); add(parent, r);
  const w = row({ gap: 0, p: [2, 0, 0, 0] }); w.appendChild(I(iconName || 'hospital', 22, 'mts-orange-ink')); r.appendChild(w);
  const g = col({ gap: 2 }); add(r, g); g.appendChild(eyebrow('Encaminhado para')); W(g, T(hospital, { b: true }));
  if (sub) W(g, muted(sub, true));
  if (sent) { const s = row({ gap: 4 }); s.appendChild(I('circle-check', 14, 'ok')); s.appendChild(T('O hospital já recebeu o seu relatório', { s: 13, b: true, c: 'ok' })); g.appendChild(s); }
  return r;
}

function buildOutcomes() {
  const s = section('5 · Resultados — /triagem/resultado (4 resultados, cores de Manchester)', 9);
  // ED referral
  const ed = screen('ED Urgências', { title: 'Resultado', back: 'H Início', nav: 'Triagem' });
  {
    const b = ed.body;
    const c = card('orange', { name: 'Prioridade' }); add(b, c);
    const e = row({ gap: 6 }); add(c, e); e.appendChild(I('triangle-alert', 16, 'mts-orange-ink')); e.appendChild(eyebrow('Prioridade: muito urgente', 'mts-orange-ink'));
    W(c, titleXL('Dirija-se às urgências hoje'));
    W(c, T('Com base nas suas respostas, foi encaminhado para o hospital. Não precisa de ligar para o SNS 24.'));
    referred(c, 'Hospital de São João', 'Urgência geral · 4,2 km', true);
    const how = card('accent', { name: 'Como vai' }); add(b, how);
    how.appendChild(eyebrow('Próximo passo')); W(how, titleL('Como vai até ao hospital?'));
    choiceBtn(how, 'car', 'Vou pelos meus meios', 'Carro, táxi ou boleia · ~12 min', 'OM Ir para o hospital');
    choiceBtn(how, 'ambulance', 'Preciso de transporte', 'Pedimos uma ambulância para si', 'TR1 Pedir transporte');
    const dw = row({ name: 'Drive warning', gap: 8, ai: 'MIN', p: 12, r: 10, fill: 'warn-soft' }); add(how, dw);
    dw.appendChild(I('triangle-alert', 18, 'warn')); W(dw, T('Não conduza se tiver tonturas, dor muito forte ou tiver tomado medicação que dá sono. Peça a alguém para o levar.', { s: 15, c: 'warn' }));
    add(b, report('Urgências'));
    place(s, ed.f);
  }
  // Own means
  const om = screen('OM Ir para o hospital', { title: 'Ir para o hospital', back: true, nav: 'Triagem' });
  {
    const b = om.body;
    const h = col({ gap: 4 }); add(b, h); W(h, titleXL('Hospital de São João')); W(h, muted('4,2 km · ~12 min de carro'));
    const mc = AL('VERTICAL', { name: 'Map card', gap: 0, p: 8, r: 22, fill: 'surface' }); shadow(mc); add(b, mc);
    const m = variant(K.map, 'State=Route').createInstance(); add(mc, m); m.rescale(342 / 340);
    const ad = row({ gap: 6, p: 8 }); add(mc, ad); ad.appendChild(I('map-pin', 16, 'ink-2')); W(ad, muted('Alameda Prof. Hernâni Monteiro, Porto', true));
    link(add(b, B('Primary', 'Abrir no GPS', { icon: 'navigation', xl: true, iconSize: 20 })), 'https://www.google.com/maps/dir/?api=1&destination=Hospital+de+S%C3%A3o+Jo%C3%A3o+Porto', 'url');
    link(add(b, B('Secondary', 'Mostrar código para a admissão', { icon: 'qr-code', iconSize: 20 })), 'OMs Código de admissão', 'sheet');
    const c = card(); add(b, c); c.appendChild(eyebrow('Quando chegar')); W(c, T('Vá à receção da Urgência Geral e mostre o código de admissão. Não precisa de repetir os sintomas.'));
    add(b, report('Urgências'));
    place(s, om.f);
  }
  place(s, sheet(om.f, 'OMs Código de admissão', 'Código de admissão', (panel) => {
    W(panel, muted('Mostre este código na receção da urgência do Hospital de São João.'));
    const a = AL('VERTICAL', { name: 'Admission code', gap: 12, p: 20, r: 22, ai: 'CENTER' }); border(a, 'line-strong'); a.dashPattern = [6, 4]; add(panel, a);
    a.appendChild(T('U-4827', { s: 40, b: true, lh: 120, ls: 8 })); a.appendChild(muted('Válido hoje até às 23:59', true));
    disclaimer(panel, 'sun-medium', 'Aumente o brilho do ecrã para facilitar a leitura.');
    add(panel, B('Secondary', 'Ler código em voz alta', { icon: 'volume-2' }));
  }));
  // Transport
  const tr1 = screen('TR1 Pedir transporte', { title: 'Pedir transporte', back: true, nav: 'Triagem', footer: true });
  {
    const b = tr1.body;
    W(b, titleXL('Confirme onde está'));
    const c = card(); add(b, c); c.appendChild(eyebrow('Morada de recolha'));
    iconText(c, 'map-pin', 'primary', 'Rua de Costa Cabral 1234, Porto', { b: true });
    W(c, muted('Usámos a sua localização atual.', true));
    W(b, muted('Uma ambulância vem buscá-lo a esta morada e leva-o ao Hospital de São João.'));
    link(add(tr1.footer, B('Primary', 'Confirmar pedido de ambulância', { icon: 'ambulance', iconSize: 20 })), 'TR2 Transporte a caminho', 'n');
    place(s, tr1.f);
  }
  function transport(name, arrived) {
    const t = screen(name, { title: 'Transporte a caminho', back: true, nav: 'Triagem' });
    const b = t.body;
    const eta = AL('VERTICAL', { name: 'ETA', gap: 2, p: 16, r: 22, fill: 'primary-soft' }); add(b, eta);
    eta.appendChild(eyebrow(arrived ? 'Ambulância' : 'Chegada prevista'));
    eta.appendChild(T(arrived ? 'Chegou' : '12 min', { s: 48, b: true, lh: 110, c: 'primary-strong', name: 'ETA value' }));
    W(eta, muted('Por volta das 09:56 · Bombeiros Voluntários do Porto', true));
    const tl = col({ name: 'Timeline', gap: 0, p: [0, 8] }); add(b, tl);
    const steps = [['Pedido confirmado · 09:44', 'done'], ['A caminho da sua morada', arrived ? 'done' : 'active'], ['Chegada à sua morada', arrived ? 'active' : ''], ['Transporte para o hospital', '']];
    steps.forEach(([label, st], i) => {
      const r = row({ gap: 12 }); r.minHeight = 40; add(tl, r);
      const dot = row({ name: 'Dot', gap: 0, jc: 'CENTER' }); fixed(dot, 24, 24); dot.cornerRadius = 12;
      if (st === 'done') dot.appendChild(I('circle-check', 20, 'ok'));
      else { SP(dot, 'fills', 'surface'); border(dot, st === 'active' ? 'primary' : 'line-strong', st === 'active' ? 7 : 2); }
      r.appendChild(dot);
      W(r, T(label, { b: st === 'active', c: st ? 'ink' : 'ink-3' }));
    });
    const m = variant(K.map, 'State=' + (arrived ? 'Arrived' : 'On the way')).createInstance(); add(b, m); m.rescale(358 / 340);
    const c = card('default', { name: 'Enquanto espera' }); add(b, c); W(c, titleL('Enquanto espera'));
    for (const l of ['Tenha o Cartão de Cidadão à mão', 'Junte a lista da medicação que toma', 'Leve o telemóvel e o carregador', 'Destranque a porta e acenda a luz da entrada']) {
      const r = row({ gap: 12 }); r.minHeight = 48; add(c, r);
      const cb = figma.createRectangle(); cb.resize(24, 24); cb.cornerRadius = 5; SP(cb, 'fills', 'surface'); SP(cb, 'strokes', 'ink-3'); cb.strokeWeight = 2; cb.strokeAlign = 'INSIDE'; r.appendChild(cb);
      W(r, T(l));
    }
    add(b, report('Urgências'));
    place(s, t.f);
    return t.f;
  }
  const tr2 = transport('TR2 Transporte a caminho', false); link(tr2, 'TR3 Ambulância chegou', 'timeout', 8000);
  transport('TR3 Ambulância chegou', true);

  // 112
  const e = screen('E 112', { title: 'Resultado', back: 'H Início', nav: 'Triagem' });
  {
    const b = e.body;
    const c = card('urgent', { name: 'Emergência' }); c.counterAxisAlignItems = 'CENTER'; add(b, c);
    const ic = row({ gap: 0, jc: 'CENTER', fill: 'urgent' }); fixed(ic, 64, 64); ic.cornerRadius = 32; ic.appendChild(I('siren', 32, 'on-primary')); c.appendChild(ic);
    W(c, titleXL('Ligue já para o 112')).textAlignHorizontal = 'CENTER';
    W(c, T('As suas respostas indicam uma possível emergência. Não espere nem vá pelos seus meios.', { al: 'CENTER' }));
    link(add(c, B('Danger', 'Ligar 112', { icon: 'phone', xl: true })), 'Chamada 112', 'n');
    W(c, small('Antes de ligar, pedimos-lhe que confirme. Nenhuma chamada é feita sem a sua autorização.')).textAlignHorizontal = 'CENTER';
    const w = card(); add(b, w); W(w, titleL('Enquanto espera pela ajuda'));
    bullets(w, ['Sente-se ou deite-se numa posição confortável', 'Não coma nem beba', 'Se puder, destranque a porta', 'Peça a alguém que fique consigo']);
    add(b, report('112'));
    place(s, e.f);
  }
  // Professional call-back
  const pr = screen('PR Profissional liga-lhe', { title: 'Resultado', back: 'H Início', nav: 'Triagem' });
  {
    const b = pr.body;
    const c = card('brand', { name: 'Profissional', p: [22, 16, 16, 16] }); sideBorder(c, 'mts-yellow', 'top', 6); shadow(c); add(b, c);
    c.appendChild(eyebrow('Próximo passo', 'cfe8eb'));
    W(c, titleXL('Um profissional de saúde vai ligar-lhe', 'on-primary'));
    W(c, T('Precisamos de uma avaliação humana. Um enfermeiro com apoio de Medicina Geral e Familiar vai ligar-lhe.', { c: 'on-primary' }));
    const q = row({ name: 'Queue', gap: 12 }); add(c, q);
    for (const [n, l] of [['3.º', 'na fila'], ['~8 min', 'tempo estimado']]) { const x = col({ p: 12, r: 16 }); SP(x, 'fills', 'on-primary', 0.14); add(q, x); x.appendChild(T(n, { s: 26, b: true, lh: 120, c: 'on-primary' })); x.appendChild(T(l, { s: 13, c: 'd6eef0' })); }
    const i = card(); add(b, i);
    iconText(i, 'circle-check', 'ok', 'O profissional já tem as suas respostas. Não vai ter de repetir os sintomas.', { top: true });
    iconText(i, 'bell-ring', 'primary', 'Mantenha o telemóvel por perto, com som.', { top: true });
    iconText(i, 'headset', 'primary', 'Vamos ligar do número 808 24 24 24.', { top: true });
    link(add(b, B('Secondary', 'Prefiro ligar agora', { icon: 'phone' })), 'Chamada SNS 24', 'n');
    W(b, muted('Se piorar enquanto espera, ligue 112.', true)).textAlignHorizontal = 'CENTER';
    add(b, report('Profissional'));
    place(s, pr.f);
  }
  // Self-care
  const sc = screen('SC Cuidados em casa', { title: 'Resultado', back: 'H Início', nav: 'Triagem' });
  {
    const b = sc.body;
    const c = card('ok', { name: 'Cuidados em casa' }); add(b, c); c.appendChild(bubble('OK', 'house'));
    W(c, titleXL('Pode tratar-se em casa'));
    W(c, T('Pelas suas respostas, não precisa de ir ao hospital. Siga estes cuidados e esteja atento aos sinais de alerta.'));
    const h = card(); add(b, h); W(h, titleL('O que pode fazer em casa')); bullets(h, ['Descansar', 'Lavagem nasal com soro fisiológico', 'Beber líquidos quentes']);
    const w = card('warn'); add(b, w); const t = row({ gap: 8 }); add(w, t); t.appendChild(I('triangle-alert', 22, 'warn')); W(t, titleL('Procure ajuda se…'));
    bullets(w, ['Sintomas durante mais de 10 dias', 'Febre alta', 'Dor forte no ouvido ou na cara']);
    add(b, report('Casa'));
    link(add(b, B('Primary', 'Fazer nova triagem se piorar')), 'T1 Descrever', 'n');
    link(add(b, B('Secondary', 'Pesquisar sintomas')), 'S1 Sintomas', 'n');
    place(s, sc.f);
  }
}

// ------------------------------- Assistente de voz -------------------------------
// Same questions and outcomes as the questionnaire, as a conversation (Assistant.jsx).
function botBubble(m) {
  const b = AL('VERTICAL', { name: m.question ? 'Bot · pergunta' : 'Bot', gap: 8, p: [12, 52, 12, 16], fill: 'surface' });
  b.topLeftRadius = b.topRightRadius = b.bottomRightRadius = 22; b.bottomLeftRadius = 6; shadow(b);
  if (m.question) { SP(b, 'strokes', 'primary'); b.strokeAlign = 'INSIDE'; b.strokeLeftWeight = 4; b.strokeTopWeight = b.strokeRightWeight = b.strokeBottomWeight = 0; }
  b.resize(315, 40); b.primaryAxisSizingMode = 'AUTO'; b.counterAxisSizingMode = 'FIXED';
  if (m.ai) b.appendChild(aiBadge('Pergunta adaptada às suas respostas · gerada por IA'));
  if (m.lead) W(b, T(m.lead, { c: 'ink-2' }));
  W(b, m.question ? T(m.text, { s: 20, b: true, lh: 125 }) : T(m.text));
  if (m.help) W(b, muted(m.help, true));
  if (m.clinical) clinicalSummary(b, true);
  const rp = row({ name: 'Replay', gap: 0, jc: 'CENTER', r: 20 }); fixed(rp, 40, 40); rp.appendChild(I('volume-2', 18, 'primary'));
  b.appendChild(rp); rp.layoutPositioning = 'ABSOLUTE'; rp.x = 315 - 44; rp.y = 4; rp.constraints = { horizontal: 'MAX', vertical: 'MIN' };
  // Hug short messages
  if (!m.question && !m.clinical && !m.ai && !m.lead) {
    const probe = T(m.text); const w = probe.width; probe.remove();
    if (w + 68 < 315) { b.counterAxisSizingMode = 'AUTO'; b.children.forEach((c) => { if (c.type === 'TEXT') { c.layoutSizingHorizontal = 'HUG'; c.textAutoResize = 'WIDTH_AND_HEIGHT'; } }); }
  }
  return b;
}
function userBubble(text) {
  const u = AL('HORIZONTAL', { name: 'Bubble/User', p: [12, 16], fill: 'primary' });
  u.topLeftRadius = u.topRightRadius = u.bottomLeftRadius = 22; u.bottomRightRadius = 6;
  const t = T(text, { b: true, c: 'on-primary' }); u.appendChild(t);
  if (t.width + 32 > 315) { u.primaryAxisSizingMode = 'FIXED'; u.resize(315, u.height); t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; }
  return u;
}
function reply(kind, label) { const r = variant(K.reply, 'Kind=' + kind).createInstance(); const props = {}; props[K.replyKey] = label; r.setProperties(props); r.name = 'Reply · ' + label; return r; }

const GREETING = 'Olá! Sou o assistente de triagem. Vou fazer-lhe as mesmas perguntas do questionário. Pode responder a falar, escrever ou tocar numa opção, e pedir-me para repetir, explicar ou voltar atrás.';
// Conversation script for the ear-pain path (README: "Voice assistant (full)").
const CHAT = [
  { bot: [{ text: GREETING }, { text: 'Para começar, diga-me por palavras suas: o que está a sentir?' }], chips: null, mic: true },
  { user: EAR, bot: [{ text: 'Percebi que tem: febre, dor de ouvido, desde ontem. Está certo?' }], chips: [['Default', 'Sim, está certo', true], ['Default', 'Não, quero corrigir']] },
  { user: 'Sim, está certo', bot: [{ lead: 'Ótimo, vamos começar.', question: true, text: 'Tem dificuldade em respirar?', help: 'Por exemplo: falta de ar em repouso ou ao falar.' }], chips: [['Default', 'Sim', 'emergency'], ['Default', 'Não', true], ['Default', 'Não sei']] },
  { user: 'Não', bot: [{ lead: 'Ainda bem que respira sem dificuldade.', question: true, text: 'De 0 a 10, quanto lhe dói ou incomoda?', help: '0 = nada · 10 = a pior dor que já sentiu' }], scale: 8, undo: true },
  { user: '8', bot: [{ lead: 'Lamento, 8 em 10 é uma dor forte. Vou ter isso em conta.', text: 'Pelo que me disse, já sei quando começou: Há 1 a 2 dias. Pode alterar isto na revisão.' }, { question: true, text: 'Tem febre?' }], chips: [['Default', 'Não'], ['Default', 'Sim, até 38,5 °C', true], ['Default', 'Sim, acima de 38,5 °C'], ['Default', 'Não medi']], undo: true },
  { user: 'Sim, até 38,5 °C', bot: [{ lead: 'Obrigado.', question: true, text: 'Os seus dados de saúde estão atualizados?', help: 'Do seu histórico. Não precisa de os escrever de novo.', clinical: true }], chips: [['Default', 'Sim, está correto', true], ['Default', 'Algo mudou']], undo: true },
  { user: 'Sim, está correto', bot: [{ lead: 'Obrigado por confirmar.', text: 'Obrigado. Agora tenho algumas perguntas adaptadas ao seu caso.' }, { question: true, ai: true, text: 'Dói-lhe num ouvido ou nos dois?' }], chips: [['Default', 'Num ouvido', true], ['Default', 'Nos dois'], ['Default', 'Não sei']], undo: true },
  { user: 'Num ouvido', bot: [{ lead: 'Certo.', question: true, ai: true, text: 'Sai líquido, pus ou sangue do ouvido?' }], chips: [['Default', 'Sim'], ['Default', 'Não', true], ['Default', 'Não sei']], undo: true },
  { user: 'Não', bot: [{ lead: 'Anotado.', question: true, ai: true, text: 'Nota que ouve menos desse lado?' }], chips: [['Default', 'Sim', true], ['Default', 'Não'], ['Default', 'Não sei']], undo: true },
  { user: 'Sim', bot: [{ lead: 'Obrigado.', question: true, ai: true, text: 'Já teve episódios parecidos?' }], chips: [['Default', 'Saltar', true]], undo: true },
  { user: 'Saltar', bot: [{ text: 'Obrigado, já tenho o que preciso. Quer enviar a triagem, ou rever as respostas primeiro? Até enviar, pode corrigir qualquer resposta.' }], chips: [['Primary', 'Enviar triagem', true], ['Default', 'Rever respostas', 'review']], undo: true },
  { user: 'Enviar triagem', bot: [{ text: 'Antes de enviar: depois de enviada, as respostas já não podem ser alteradas. Confirma o envio?' }], chips: [['Primary', 'Sim, enviar', 'send'], ['Default', 'Ainda não']] },
];
const vName = (i, typing) => 'V' + String(i + 1).padStart(2, '0') + ' Assistente' + (i === 0 ? '' : typing ? ' · a escrever' : '');

function assistantFrame(name, history, step, o) {
  o = o || {};
  const { f, body, footer } = screen(name, { title: 'Assistente de voz', back: true, nav: 'Nenhum', footer: !o.done, gap: 12 });
  body.appendChild(aiBadge('Assistente com IA · as respostas são analisadas por IA'));
  const chat = col({ name: 'Chat', gap: 12 }); add(body, chat);
  for (const m of history) {
    const r = row({ name: m.user ? 'Row · você' : 'Row · assistente', gap: 0, jc: m.user ? 'MAX' : 'MIN' }); add(chat, r);
    r.appendChild(m.user ? userBubble(m.user) : botBubble(m));
  }
  if (o.typing) { const r = row({ name: 'Row · a escrever', gap: 0 }); add(chat, r); r.appendChild(K.typing.createInstance()); }
  const chips = [];
  if (!o.typing && step && (step.chips || step.scale)) {
    const wrapR = row({ name: 'Replies', gap: 0, jc: 'MAX' }); add(body, wrapR);
    const w = AL('VERTICAL', { name: 'Replies wrap', gap: 8, ai: 'MAX' }); wrapR.appendChild(w);
    const list = AL('HORIZONTAL', { name: 'Quick replies', gap: 8, jc: 'MAX', wrap: true }); w.appendChild(list); list.resize(step.scale ? 294 : 315, 44); list.primaryAxisSizingMode = 'FIXED'; list.counterAxisSizingMode = 'AUTO';
    if (step.scale) { list.itemSpacing = 6; list.counterAxisSpacing = 6; for (let n = 0; n <= 10; n++) { const c = reply('Num', String(n)); list.appendChild(c); chips.push([c, n === step.scale ? true : null]); } }
    else for (const [k, l, go] of step.chips) { const c = reply(k, l); list.appendChild(c); chips.push([c, go]); }
    if (step.undo) { const u = reply('Ghost', 'Corrigir a resposta anterior'); w.appendChild(u); chips.push([u, 'undo']); }
  }
  let mic = null, typeBtn = null;
  if (footer) {
    footer.itemSpacing = 12;
    if (o.keyboard) {
      const tf = row({ name: 'Type field', gap: 4, p: [0, 0, 0, 12], r: 16 }); border(tf, 'primary'); add(footer, tf);
      const inp = row({ gap: 0 }); inp.minHeight = 48; add(tf, inp); W(inp, T('Escreva a sua resposta…', { c: 'ink-3' }));
      const sd = row({ gap: 0, jc: 'CENTER', r: 10 }); fixed(sd, 48, 48); sd.opacity = 0.45; sd.appendChild(I('send', 22)); tf.appendChild(sd);
    }
    const ctr = row({ name: 'Controls', gap: 8, jc: 'SPACE_BETWEEN' }); add(footer, ctr);
    const rb = (icon, label, pressed) => {
      const x = AL('VERTICAL', { name: label, gap: 2, p: 4, r: 16, ai: 'CENTER' }); x.minWidth = 48; if (pressed) SP(x, 'fills', 'primary-soft');
      x.appendChild(I(icon, 22, pressed ? 'primary' : 'ink-2')); x.appendChild(T(label, { s: 13, b: true, c: pressed ? 'primary' : 'ink-2' })); return x;
    };
    typeBtn = rb('keyboard', 'Escrever', !!o.keyboard); const wl = row({ gap: 0 }); add(ctr, wl); wl.appendChild(typeBtn);
    mic = AL('VERTICAL', { name: 'Mic', gap: 4, ai: 'CENTER' });
    const circ = row({ name: 'Mic circle', gap: 0, jc: 'CENTER', fill: o.listening ? 'urgent' : 'primary' }); fixed(circ, 72, 72); circ.cornerRadius = 36;
    circ.effects = [{ type: 'DROP_SHADOW', color: o.listening ? { r: 179 / 255, g: 38 / 255, b: 30 / 255, a: 0.35 } : { r: 14 / 255, g: 107 / 255, b: 120 / 255, a: 0.35 }, offset: { x: 0, y: 4 }, radius: 14, spread: o.listening ? 6 : 0, visible: true, blendMode: 'NORMAL' }];
    circ.appendChild(I(o.listening ? 'square' : 'mic', o.listening ? 26 : 30, 'on-primary')); mic.appendChild(circ);
    mic.appendChild(T(o.listening ? 'A ouvir… toque para parar' : 'Falar', { s: 15, b: true, c: 'primary-strong' }));
    ctr.appendChild(mic);
    const wr = row({ gap: 0, jc: 'MAX' }); add(ctr, wr); wr.appendChild(rb('volume-2', 'Ler alto', true));
  }
  // Long chats: keep the newest messages in view (the app auto-scrolls to the end).
  const contentH = body.children.reduce((h, c) => h + c.height, 0) + body.itemSpacing * (body.children.length - 1) + body.paddingTop + body.paddingBottom;
  if (contentH > body.height) body.primaryAxisAlignItems = 'MAX';
  FR[name] = f;
  return { f, chips, mic, typeBtn };
}

function buildAssistant() {
  const s = section('6 · Assistente de voz — /assistente (mesma triagem, em conversa)', 26);
  const history = [];
  const frames = [];
  CHAT.forEach((step, i) => {
    if (step.user) {
      history.push({ user: step.user });
      const t = assistantFrame(vName(i, true), history.slice(), null, { typing: true });
      link(t.f, vName(i, false), 'timeout', 1000, 'smart');
      place(s, t.f);
    }
    for (const m of step.bot) history.push(m);
    const fr = assistantFrame(vName(i, false), history.slice(), step, {});
    frames.push(fr);
    place(s, fr.f);
    const next = CHAT[i + 1] ? vName(i + 1, true) : 'A1 A analisar';
    for (const [c, go] of fr.chips) {
      if (go === true) link(c, next, 'smart');
      else if (go === 'emergency') link(c, 'AE1 A analisar (emergência)', 'n');
      else if (go === 'review') link(c, 'R Rever respostas', 'n');
      else if (go === 'send') link(c, 'A1 A analisar', 'n');
      else if (go === 'undo') link(c, i > 2 ? vName(i - 1, false) : 'BACK', i > 2 ? 'smart' : 'back');
    }
    if (fr.mic) link(fr.mic, i === 0 ? 'V01 Assistente · a ouvir' : next, i === 0 ? 'n' : 'smart');
    if (fr.typeBtn) link(fr.typeBtn, i === 0 ? 'V01 Assistente · teclado' : vName(i, false), 'n');
  });
  // Listening (simulated mic) and keyboard states of the opening
  const ls = assistantFrame('V01 Assistente · a ouvir', CHAT[0].bot.slice(), null, { listening: true });
  link(ls.f, vName(1, true), 'timeout', 2200, 'smart'); link(ls.mic, 'V01 Assistente', 'n');
  place(s, ls.f);
  const kb = assistantFrame('V01 Assistente · teclado', CHAT[0].bot.slice(), null, { keyboard: true });
  link(kb.typeBtn, 'V01 Assistente', 'n'); link(kb.mic, 'V01 Assistente · a ouvir', 'n');
  place(s, kb.f);
}
// ------------------------------- Histórico -------------------------------
const ENTRIES = {
  'HD 12 de outubro': { date: '12 de outubro', level: 'Green', condition: 'Suspeita de constipação', specialty: 'Medicina Geral e Familiar', conf: 'Alta', pct: 91, method: ['clipboard-list', 'Questionário'],
    description: 'Tenho o nariz entupido e tosse há 3 dias', followUp: 'Recomendados cuidados em casa. Sem contactos posteriores.', rating: null,
    answers: [['Tem dificuldade em respirar?', 'Não'], ['De 0 a 10, quanto lhe dói ou incomoda?', '2 / 10'], ['Quando começaram os sintomas?', 'Há 3 a 7 dias'], ['Tem febre?', 'Não'], ['Os seus dados de saúde estão atualizados?', 'Sim, está correto'], ['A dor piora quando se baixa, tosse ou faz esforço?', 'Não'], ['Os sintomas estão a piorar?', 'Não']] },
  'HD 19 de agosto': { date: '19 de agosto', level: 'Orange', condition: 'Suspeita de otite aguda', specialty: 'Otorrinolaringologia', conf: 'Alta', pct: 86, method: ['audio-lines', 'Assistente de voz'],
    description: 'Dói-me muito o ouvido esquerdo e sai pus', hospital: 'Hospital de São João', transport: 'Vou pelos meus meios · Código de admissão U-3196',
    followUp: 'Foi pelos seus meios. Atendido na urgência às 16:40.', rating: 6, vitals: '96 bpm · 98% oxigénio no sangue',
    answers: [['Tem dificuldade em respirar?', 'Não'], ['De 0 a 10, quanto lhe dói ou incomoda?', '8 / 10'], ['Quando começaram os sintomas?', 'Hoje'], ['Tem febre?', 'Sim, até 38,5 °C'], ['Os seus dados de saúde estão atualizados?', 'Sim, está correto'], ['Dói-lhe num ouvido ou nos dois?', 'Num ouvido'], ['Sai líquido, pus ou sangue do ouvido?', 'Sim'], ['Nota que ouve menos desse lado?', 'Sim']] },
  'HD 4 de março': { date: '4 de março', level: 'Yellow', condition: 'Suspeita de gastroenterite', specialty: 'Medicina Geral e Familiar', conf: 'Média', pct: 74, method: ['clipboard-list', 'Questionário'],
    description: 'Vómitos e diarreia desde ontem, sinto-me muito cansado', followUp: 'Um enfermeiro ligou 9 minutos depois e recomendou hidratação e vigilância.', rating: 5,
    answers: [['Tem dificuldade em respirar?', 'Não'], ['De 0 a 10, quanto lhe dói ou incomoda?', '4 / 10'], ['Quando começaram os sintomas?', 'Há 1 a 2 dias'], ['Tem febre?', 'Sim, até 38,5 °C'], ['Os seus dados de saúde estão atualizados?', 'Sim, está correto'], ['A dor piora quando se baixa, tosse ou faz esforço?', 'Não'], ['Os sintomas estão a piorar?', 'Não sei']] },
};
function methodLabel(parent, m) { const r = row({ gap: 4 }); r.appendChild(I(m[0], 14, 'ink-2')); r.appendChild(muted(m[1], true)); if (parent) parent.appendChild(r); return r; }

function ratingCard(parent, state, base) {
  // state: 'scale' | 'selected' | 'done' (score in state.n)
  if (state.mode === 'done') {
    const c = card('ok', { name: 'Avaliação (feita)' }); add(parent, c);
    const r = row({ gap: 8 }); add(c, r); r.appendChild(I('circle-check', 22, 'ok')); r.appendChild(T('Obrigado pela sua avaliação', { b: true }));
    W(c, muted('Deu ' + state.n + ' em 7.', true));
    const ch = B('Ghost', 'Alterar avaliação'); c.appendChild(ch);
    if (state.change) link(ch, state.change, 'smart');
    return c;
  }
  const c = card('default', { name: 'Avaliação' }); add(parent, c);
  W(c, titleL('Como avalia esta triagem?'));
  W(c, muted('Pense no que aconteceu depois: a recomendação foi a certa para si?', true));
  const sc = radio('Avaliação 1–7', state.mode === 'selected' ? state.n - 1 : -1); add(c, sc);
  if (state.mode === 'scale' && state.select) link(radioItem(sc, 5), state.select, 'smart');
  const lr = row({ jc: 'SPACE_BETWEEN' }); add(c, lr); lr.appendChild(muted('1 · Muito má', true)); lr.appendChild(muted('7 · Muito boa', true));
  if (state.mode === 'selected') {
    textbox(c, '', 'Quer dizer mais alguma coisa? (opcional)', { voice: false, rows: 2 });
    const send = add(c, B('Primary', 'Enviar avaliação')); if (state.send) link(send, state.send, 'smart');
  }
  return c;
}

function historyDetail(s, name, e, rating, bottom) {
  const { f, body } = screen(name, { title: e.date, back: 'HI Histórico', nav: 'Histórico' });
  const c1 = card(); add(body, c1); resultSummary(c1, e); methodLabel(c1, e.method);
  const what = card('default', { name: 'O que aconteceu' }); add(body, what); W(what, titleL('O que aconteceu'));
  if (e.hospital) {
    const r = row({ ai: 'MIN' }); add(what, r); r.appendChild(I('building-2', 22, 'mts-orange-ink'));
    const g = col({ gap: 2 }); add(r, g); g.appendChild(eyebrow('Encaminhado para')); W(g, T(e.hospital, { b: true }));
    const t = row({ gap: 4 }); add(g, t); t.appendChild(I('car', 14, 'ink-2')); W(t, muted(e.transport, true));
  }
  W(what, T(e.followUp));
  const rv = card('default', { name: 'Respostas', gap: 0, p: [0, 16] }); add(body, rv);
  const items = [['O que sente', e.description]].concat(e.vitals ? [['Sinais vitais da pulseira', e.vitals]] : []).concat(e.answers);
  items.forEach(([k, v], i) => { const it = col({ name: 'Review item', gap: 2, p: [12, 0] }); add(rv, it); if (i < items.length - 1) sideBorder(it, 'line', 'bottom', 1); W(it, T(k, { s: 15, c: 'ink-3' })); W(it, T(v, { b: true })); });
  const share = add(body, B('Secondary', 'Partilhar relatório', { icon: 'share-2' }));
  ratingCard(body, rating);
  if (bottom) body.primaryAxisAlignItems = 'MAX';
  place(s, f);
  return { f, share };
}

function buildHistory() {
  const s = section('7 · Histórico — /historico (com avaliação 1–7)', 9);
  const { f, body } = screen('HI Histórico', { title: 'Histórico', nav: 'Histórico' });
  W(body, muted('As suas triagens anteriores. Também são usadas para tornar as próximas triagens mais rápidas e precisas.'));
  const list = col({ name: 'History list', gap: 12 }); add(body, list);
  for (const [key, e] of Object.entries(ENTRIES)) {
    const c = card('default', { name: 'Entry · ' + e.date }); add(list, c);
    const r1 = row({ jc: 'SPACE_BETWEEN' }); add(c, r1); r1.appendChild(eyebrow(e.date)); r1.appendChild(prio(e.level));
    const r2 = row(); add(c, r2); const g = col({ gap: 4 }); add(r2, g);
    W(g, titleL(e.condition));
    const d = T('“' + e.description + '”', { s: 15, c: 'ink-2' }); W(g, d); d.maxLines = 2; d.textTruncation = 'ENDING';
    const m = row({ gap: 12, wrap: true }); add(g, m); methodLabel(m, e.method);
    if (e.rating) { const rr = row({ gap: 4 }); rr.appendChild(I('star', 14, 'ink-2')); rr.appendChild(muted(e.rating + '/7', true)); m.appendChild(rr); }
    else m.appendChild(badge('Default', 'Por avaliar'));
    r2.appendChild(I('chevron-right', 24));
    link(c, key, 'n');
  }
  place(s, f);
  const a = historyDetail(s, 'HD 19 de agosto', ENTRIES['HD 19 de agosto'], { mode: 'done', n: 6 });
  link(a.share, 'HDs Partilhar relatório', 'sheet');
  place(s, sheet(a.f, 'HDs Partilhar relatório', 'Partilhar relatório', (panel) => {
    const r = row(); add(panel, r); r.appendChild(bubble('Primary', 'file-text'));
    const g = col(); add(r, g); W(g, T('Triagem de 19 de agosto', { b: true })); W(g, muted('PDF · 2 páginas', true));
    W(panel, T('O relatório tem as suas respostas, sinais vitais e o resultado da triagem. Pode enviá-lo ao seu médico de família.'));
    disclaimer(panel, 'info', 'Simulação do protótipo: nenhum ficheiro é enviado.', 14);
    link(add(panel, B('Primary', 'Fechar')), 'BACK', 'back');
  }));
  historyDetail(s, 'HD 4 de março', ENTRIES['HD 4 de março'], { mode: 'done', n: 5 });
  const e12 = ENTRIES['HD 12 de outubro'];
  historyDetail(s, 'HD 12 de outubro', e12, { mode: 'scale', select: 'HD 12 de outubro · 6 selecionado' });
  historyDetail(s, 'HD 12 de outubro · avaliar', e12, { mode: 'scale', select: 'HD 12 de outubro · 6 selecionado' }, true);
  historyDetail(s, 'HD 12 de outubro · 6 selecionado', e12, { mode: 'selected', n: 6, send: 'HD 12 de outubro · avaliado' }, true);
  historyDetail(s, 'HD 12 de outubro · avaliado', e12, { mode: 'done', n: 6, change: 'HD 12 de outubro · 6 selecionado' }, true);
}

// ------------------------------- Perfil -------------------------------
function buildProfile() {
  const s = section('8 · Perfil — /perfil (dados clínicos, acessibilidade, ajuda)', 6);
  const pf = screen('PF Perfil', { title: 'Perfil', nav: 'Perfil' });
  {
    const b = pf.body;
    const d = col({ gap: 12 }); add(b, d); d.appendChild(eyebrow('Os meus dados'));
    linkCard(d, 'clipboard-list', 'Dados clínicos', 'Do seu registo no SNS · 2 registos', 'PF2 Dados clínicos');
    const a = col({ gap: 12 }); add(b, a); a.appendChild(eyebrow('Acessibilidade'));
    const st = card('default', { name: 'Settings', gap: 0, p: [8, 16] }); add(a, st);
    const item = (last) => { const x = col({ gap: 8, p: [12, 0] }); add(st, x); if (!last) sideBorder(x, 'line', 'bottom', 1); return x; };
    const i1 = item(); i1.appendChild(T('Idioma', { b: true })); add(i1, radio('Idioma', 0));
    const i2 = item(); i2.appendChild(T('Tamanho do texto', { b: true })); add(i2, radio('Tamanho do texto', 0)); W(i2, muted('Também pode mudar no botão Aa, no topo de cada ecrã.', true));
    const i3 = row({ name: 'Ler em voz alta', gap: 12, p: [12, 0] }); add(st, i3);
    const g = col(); add(i3, g); W(g, T('Ler as perguntas em voz alta', { b: true })); W(g, muted('Cada pergunta da triagem é lida automaticamente.', true));
    i3.appendChild(variant(K.switch, 'On=No').createInstance());
    const h = col({ gap: 12 }); add(b, h); h.appendChild(eyebrow('Ajuda e contactos'));
    linkCard(h, 'book-open', 'Ver o tutorial', 'Como funciona a aplicação, em 4 passos.', 'O1 Bem-vindo');
    linkCard(h, 'circle-help', 'Perguntas frequentes', 'Respostas às dúvidas mais comuns.', 'PF3 Perguntas frequentes');
    linkCard(h, 'info', 'Sobre o Triagem+', 'O que é, como funciona e versão.', 'PF4 Sobre');
    add(h, K.contacts.createInstance());
    disclaimer(h, 'lock', 'Os seus dados de saúde ficam guardados no SNS e não são partilhados com terceiros.', 14);
    place(s, pf.f);
  }
  const cd = screen('PF2 Dados clínicos', { title: 'Dados clínicos', back: 'PF Perfil', nav: 'Perfil' });
  {
    const b = cd.body;
    const src = card('sns', { name: 'Fonte SNS' }); src.layoutMode = 'HORIZONTAL'; src.counterAxisAlignItems = 'CENTER'; add(b, src);
    src.appendChild(bubble('Primary', 'badge-check'));
    const g = col({ gap: 2 }); add(src, g); W(g, T('Registo de Saúde Eletrónico do SNS', { b: true }));
    const u = row({ gap: 4 }); add(g, u); u.appendChild(I('refresh-cw', 14, 'ink-2')); u.appendChild(muted('Atualizado a 28 de novembro', true));
    disclaimer(b, 'info', 'Estes dados vêm do seu registo de saúde no SNS e são usados em cada triagem, para não ter de os repetir. Só são partilhados com profissionais de saúde durante uma triagem.');
    for (const [title, items, empty] of [['Doenças', [['Hipertensão arterial', 'Diagnosticada em 2019 · Medicina Geral e Familiar']]], ['Medicação', [['Lisinopril 10 mg', '1 comprimido por dia, de manhã · receita ativa']]], ['Alergias', [], 'Sem alergias conhecidas.']]) {
      const c = card('default', { name: title }); add(b, c);
      const h = row({ gap: 12 }); add(c, h); W(h, titleL(title)); h.appendChild(badge('Outline', 'Só leitura', 'lock', 12));
      if (items.length) for (const [l, d] of items) { const it = col({ gap: 2, p: [8, 0] }); add(c, it); W(it, T(l, { b: true })); W(it, muted(d, true)); }
      else W(c, muted(empty));
    }
    link(add(b, B('Secondary', 'Algum dado está errado?')), 'PF2s Corrigir os seus dados', 'sheet');
    place(s, cd.f);
  }
  place(s, sheet(cd.f, 'PF2s Corrigir os seus dados', 'Corrigir os seus dados', (panel) => {
    W(panel, T('Estes dados são registados pelos profissionais de saúde que o acompanham e não podem ser alterados na aplicação. Para corrigir algum, fale com o seu médico de família na próxima consulta.'));
    disclaimer(panel, 'info', 'Durante uma triagem, pode sempre indicar o que mudou (por exemplo, uma medicação nova) na pergunta «Os seus dados de saúde estão atualizados?».', 14);
    link(add(panel, B('Primary', 'Percebi')), 'BACK', 'back');
  }));
  const fq = screen('PF3 Perguntas frequentes', { title: 'Perguntas frequentes', back: 'PF Perfil', nav: 'Perfil' });
  {
    const b = fq.body;
    W(b, muted('Toque numa pergunta para ver a resposta.'));
    for (const g of FAQ) {
      const sct = col({ gap: 8 }); add(b, sct); sct.appendChild(eyebrow(g.title));
      const c = card('default', { name: 'FAQ · ' + g.title, gap: 0, p: 0 }); add(sct, c);
      g.items.forEach(([q, a], i) => {
        const it = variant(K.faq, 'Open=No').createInstance(); const props = {}; props[K.faqKeys.q] = q; props[K.faqKeys.a] = a; it.setProperties(props); add(c, it);
        if (i === 0) { try { it.strokeTopWeight = 0; } catch (e) { /* keep divider */ } }
      });
    }
    const w = card('warn', { gap: 8 }); add(b, w); W(w, T('Não encontrou a resposta?', { b: true }));
    W(w, small('Ligue para a Linha SNS 24. Um enfermeiro esclarece as suas dúvidas, 24 horas por dia.'));
    link(add(w, B('Secondary', 'Linha SNS 24 · 808 24 24 24', { icon: 'phone' })), 'Chamada SNS 24', 'n');
    place(s, fq.f);
  }
  const ab = screen('PF4 Sobre', { title: 'Sobre', back: 'PF Perfil', nav: 'Perfil' });
  {
    const b = ab.body;
    const h = card('default', { name: 'About hero', gap: 8 }); h.counterAxisAlignItems = 'CENTER'; add(b, h);
    const l = K.logo.createInstance(); l.rescale(56 / 32); h.appendChild(l);
    h.appendChild(titleXL('Triagem+')); W(h, muted('Triagem digital: saiba o que fazer quando não se sente bem.')).textAlignHorizontal = 'CENTER';
    h.appendChild(badge('Outline', 'Versão 0.1.0 · protótipo'));
    W(b, T('O Triagem+ ajuda-o a perceber a urgência dos seus sintomas e encaminha-o para o sítio certo, sem esperar ao telefone: 112, urgências, contacto de um profissional ou cuidados em casa.'));
    const pts = card('default', { name: 'About points', gap: 0, p: [8, 16] }); add(b, pts);
    const points = [['badge-check', 'Protocolos clínicos', 'As perguntas e os encaminhamentos seguem protocolos de triagem validados. A informação sobre sintomas é revista por médicos.'], ['sparkles', 'IA assinalada', 'Perguntas e análises feitas por IA estão sempre marcadas a roxo, com o nível de confiança.'], ['shield-check', 'Privacidade', 'Os seus dados ficam no SNS. Só são partilhados com os profissionais de saúde que o acompanham.'], ['accessibility', 'Acessibilidade', 'Letra Atkinson Hyperlegible, 3 tamanhos de texto, leitura em voz alta e assistente de voz.']];
    points.forEach(([ic, t, x], i) => { const r = row({ ai: 'MIN', p: [12, 0] }); add(pts, r); if (i < points.length - 1) sideBorder(r, 'line', 'bottom', 1); r.appendChild(bubble('Primary', ic, 20)); const g = col({ gap: 2 }); add(r, g); W(g, T(t, { b: true })); W(g, muted(x, true)); });
    const w = card('warn'); add(b, w); iconText(w, 'triangle-alert', 'warn', 'O Triagem+ não substitui uma consulta médica. Em caso de emergência, ligue 112.', { top: true, s: 15 });
    const p = card('default', { gap: 8 }); add(b, p);
    const e = row({ gap: 6 }); add(p, e); e.appendChild(I('graduation-cap', 16, 'ink-3')); e.appendChild(eyebrow('Projeto académico'));
    W(p, small('Protótipo de alta fidelidade desenvolvido no âmbito da unidade curricular de Interação Pessoa-Computador (IPC), FEUP, 2026/27 · Grupo 1. Nenhuma chamada, envio ou dado é real.'));
    W(p, muted('Tipo de letra Atkinson Hyperlegible (Braille Institute) · Ícones Lucide.', true));
    place(s, ab.f);
  }
}
const FAQ = [
  { title: 'A triagem', items: [
    ['O que é a triagem do Triagem+?', 'É uma avaliação dos seus sintomas, feita através de perguntas. No fim, diz-lhe o que fazer: ligar para o 112, ir às urgências, falar com um profissional de saúde ou tratar-se em casa.'],
    ['O resultado é um diagnóstico?', 'Não. O resultado indica o nível de urgência e o encaminhamento mais adequado. O diagnóstico é sempre feito por um profissional de saúde.'],
    ['Quanto tempo demora?', 'Cerca de 4 minutos. As perguntas adaptam-se ao que descreve, por isso o número de perguntas varia.'],
    ['Posso alterar uma resposta?', 'Sim, até enviar a triagem. No questionário, use o botão «Anterior» ou o lápis no ecrã de revisão. Com o assistente, diga «voltar atrás» ou toque em «Corrigir a resposta anterior».\nDepois de enviada, a triagem já não pode ser alterada: pedimos sempre confirmação antes do envio.'],
    ['Posso fazer a triagem por outra pessoa?', 'Pode descrever os sintomas de outra pessoa que esteja consigo, mas os dados clínicos usados são os seus. O ideal é usar a conta da própria pessoa.'] ] },
  { title: 'Inteligência artificial e assistente', items: [
    ['Como é usada a inteligência artificial?', 'A IA escolhe perguntas adicionais adaptadas ao seu caso e ajuda a analisar as respostas. Todo o conteúdo gerado por IA está marcado a roxo. As decisões seguem protocolos clínicos validados.'],
    ['O que posso dizer ao assistente de voz?', 'Pode responder às perguntas por palavras suas. Também pode pedir «repita», «não percebi», «voltar atrás», «quanto falta?» ou «quero falar com um enfermeiro».'],
    ['E se o assistente não me perceber?', 'Pode tocar numa das respostas rápidas, escrever no teclado ou pedir-lhe para explicar a pergunta. Também pode ligar para a Linha SNS 24 a qualquer momento.'] ] },
  { title: 'Chamadas e urgências', items: [
    ['A aplicação liga para o 112 sozinha?', 'Não. Os botões do 112 e da Linha SNS 24 pedem sempre confirmação antes de fazer a chamada.'],
    ['Quando devo ligar logo para o 112?', 'Se tiver dor no peito, falta de ar, perda de consciência, fraqueza num lado do corpo, dificuldade em falar ou uma hemorragia forte. Não espere pelo fim da triagem.'],
    ['O hospital recebe as minhas respostas?', 'Sim. Se for encaminhado para as urgências, o hospital recebe o relatório da triagem e um código de admissão, para não ter de repetir os sintomas.'] ] },
  { title: 'Dados e privacidade', items: [
    ['De onde vêm os meus dados clínicos?', 'Do seu Registo de Saúde Eletrónico no SNS. São registados pelos profissionais que o acompanham, por isso não podem ser alterados na aplicação.'],
    ['Quem vê as minhas respostas?', 'Apenas os profissionais de saúde envolvidos no seu encaminhamento. Os dados ficam no SNS e não são partilhados com terceiros.'] ] },
];

// ------------------------------- Chamadas simuladas -------------------------------
// SimulatedCall.jsx: confirmation first, then "A ligar…" and "Em chamada". Never dials.
async function buildCalls() {
  const s = section('9 · Chamadas simuladas — /chamada/112 e /chamada/sns24', 2);
  for (const svc of [
    { key: '112', name: 'Chamada 112', number: '112', urgent: true, title: 'Ligar para o 112?', status: 'Número Europeu de Emergência. Ligue se houver perigo de vida.', info: 'A sua localização e o resumo da triagem foram partilhados com o operador.', infoIcon: 'map-pin' },
    { key: 'sns24', name: 'Chamada SNS 24', number: '808 24 24 24', urgent: false, title: 'Ligar para a Linha SNS 24?', status: 'Um enfermeiro atende e aconselha-o. A chamada é gratuita.', info: 'Se já fez a triagem na app, o enfermeiro recebe as suas respostas e não precisa de as repetir.', infoIcon: 'info' },
  ]) {
    const grad = svc.urgent ? ['#7d1a15', '#2a0d0b'] : ['#0a3d45', '#0e2229'];
    const vs = [];
    for (const stage of ['Confirm', 'Calling', 'Connected']) {
      const c = figma.createComponent(); c.name = 'Stage=' + stage; c.layoutMode = 'VERTICAL'; c.resize(SCREEN_W, SCREEN_H - 44);
      c.primaryAxisSizingMode = 'FIXED'; c.counterAxisSizingMode = 'FIXED'; c.primaryAxisAlignItems = 'SPACE_BETWEEN'; c.counterAxisAlignItems = 'CENTER';
      c.paddingTop = c.paddingBottom = 24; c.paddingLeft = c.paddingRight = 20;
      c.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [{ position: 0, color: Object.assign(hex(grad[0]), { a: 1 }) }, { position: 1, color: Object.assign(hex(grad[1]), { a: 1 }) }] }];
      const n = row({ name: 'Notice', gap: 0, p: [6, 12], r: 999 }); SP(n, 'fills', 'on-primary', 0.14); n.appendChild(T('Simulação do protótipo: nenhuma chamada real é feita', { s: 13, c: 'on-primary' })); c.appendChild(n);
      const mid = col({ name: 'Middle', gap: 12, ai: 'CENTER' }); add(c, mid);
      if (stage === 'Confirm') {
        const ic = row({ gap: 0, jc: 'CENTER' }); fixed(ic, 72, 72); ic.cornerRadius = 36; SP(ic, 'fills', 'on-primary', 0.16); ic.appendChild(I('phone', 30, 'on-primary')); mid.appendChild(ic);
        W(mid, T(svc.title, { s: 26, b: true, lh: 120, c: 'on-primary', al: 'CENTER' }));
        mid.appendChild(T(svc.number, { s: 40, b: true, lh: 120, c: 'on-primary' }));
        const st = W(mid, T(svc.status, { c: 'on-primary', al: 'CENTER' })); st.opacity = 0.85;
        const acts = col({ name: 'Actions', gap: 12 }); add(c, acts);
        const go = add(acts, B('Call go', 'Ligar ' + svc.number, { icon: 'phone', xl: true })); go.name = 'Call';
        const cancel = add(acts, B('Call cancel', 'Cancelar', { icon: 'x', iconSize: 20 })); cancel.name = 'Cancel';
      } else {
        mid.appendChild(T(svc.number, { s: 40, b: true, lh: 120, c: 'on-primary' }));
        const st = T(stage === 'Calling' ? 'A ligar…' : 'Em chamada · 00:03', { c: 'on-primary' }); st.opacity = 0.85; mid.appendChild(st);
        const info = row({ name: 'Info', gap: 8, ai: 'MIN', p: [12, 16], r: 16 }); SP(info, 'fills', 'on-primary', 0.1); add(c, info);
        info.appendChild(I(svc.infoIcon, 20, 'on-primary')); W(info, T(svc.info, { s: 15, c: 'on-primary' }));
        const ctr = row({ name: 'Controls', gap: 24 }); c.appendChild(ctr);
        for (const [icon, label, end] of [['mic', 'Silenciar'], ['volume-2', 'Altifalante'], ['phone-off', 'Terminar', true]]) {
          const x = AL('VERTICAL', { name: label, gap: 6, ai: 'CENTER' });
          const b = row({ gap: 0, jc: 'CENTER' }); fixed(b, 64, 64); b.cornerRadius = 32; if (end) SP(b, 'fills', 'call-end'); else SP(b, 'fills', 'on-primary', 0.16);
          b.appendChild(I(icon, 24, 'on-primary')); x.appendChild(b); x.appendChild(T(label, { s: 13, c: 'on-primary' })); ctr.appendChild(x);
        }
      }
      vs.push(c);
    }
    const set = figma.combineAsVariants(vs, K.reportsBoard); setUp(set, 'CallPanel / ' + svc.key, 'HORIZONTAL');
    const [cf, cl, cn] = set.children;
    await cf.findOne((x) => x.name === 'Call').setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: cl.id, navigation: 'CHANGE_TO', transition: SMART(0.2) }] }]);
    await cf.findOne((x) => x.name === 'Cancel').setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'BACK' }] }]);
    for (const v of [cl, cn]) await v.findOne((x) => x.name === 'Terminar').setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'BACK' }] }]);
    try { await cl.setReactionsAsync([{ trigger: { type: 'AFTER_TIMEOUT', timeout: 3 }, actions: [{ type: 'NODE', destinationId: cn.id, navigation: 'CHANGE_TO', transition: SMART(0.2) }] }]); } catch (e) { /* after-delay on variants not supported in some versions */ }
    const f = figma.createFrame(); f.name = svc.name; f.resize(SCREEN_W, SCREEN_H); f.layoutMode = 'VERTICAL'; f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.clipsContent = true; SP(f, 'fills', 'surface');
    add(f, K.statusbar.createInstance());
    const inst = cf.createInstance(); add(f, inst); inst.layoutSizingVertical = 'FILL';
    FR[svc.name] = f; place(s, f);
  }
}
// ------------------------------- Prototype wiring -------------------------------
async function setReaction(node, reaction) {
  // Replace any reaction with the same trigger type (e.g. an inherited CHANGE_TO on click).
  const same = (r) => r.trigger && reaction.trigger && r.trigger.type === reaction.trigger.type;
  const existing = (node.reactions || []).filter((r) => !same(r)).map((r) => ({ trigger: r.trigger, actions: r.actions || (r.action ? [r.action] : []) }));
  await node.setReactionsAsync(existing.concat([reaction]));
}
async function wire() {
  const missing = [];
  const click = { type: 'ON_CLICK' };
  for (const [id, target, kind, extra, trans] of LINKS) {
    const node = await figma.getNodeByIdAsync(id);
    if (!node) { missing.push('node ' + id); continue; }
    let reaction;
    if (kind === 'back' || target === 'BACK') {
      reaction = { trigger: click, actions: [{ type: 'BACK' }] };
    } else if (kind === 'url') {
      reaction = { trigger: click, actions: [{ type: 'URL', url: target, openInNewTab: true }] };
    } else if (kind === 'change') {
      reaction = { trigger: click, actions: [{ type: 'NODE', destinationId: target, navigation: 'CHANGE_TO', transition: SMART(0.15) }] };
    } else {
      const dest = FR[target];
      if (!dest) { missing.push(target); continue; }
      const trigger = kind === 'timeout' ? { type: 'AFTER_TIMEOUT', timeout: extra / 1000 } : kind === 'drag' ? { type: 'ON_DRAG' } : click;
      let transition = null;                                   // route changes are instant, as in the app
      if (kind === 'slide' || kind === 'slide-back' || kind === 'drag') transition = SMART(0.25);  // onboarding fade-in
      if (kind === 'sheet') transition = SMART(0.2);                                              // sheet-in (slide up)
      if (kind === 'smart' || trans === 'smart') transition = SMART(0.2);                         // bubble-in / state change
      reaction = { trigger, actions: [{ type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition, resetScrollPosition: kind !== 'smart' && trans !== 'smart' }] };
    }
    try { await setReaction(node, reaction); } catch (e) { missing.push('reaction on ' + (node.name || id) + ': ' + e.message); }
  }
  // Bottom navigation tabs (main component, so every instance navigates)
  const tabTargets = { 'Início': 'H Início', 'Sintomas': 'S1 Sintomas', 'Triagem': 'T1 Descrever', 'Histórico': 'HI Histórico', 'Perfil': 'PF Perfil' };
  for (const v of K.nav.children) {
    for (const [tab, target] of Object.entries(tabTargets)) {
      const t = v.findOne((x) => x.name === 'Tab/' + tab);
      await t.setReactionsAsync([{ trigger: click, actions: [{ type: 'NODE', destinationId: FR[target].id, navigation: 'NAVIGATE', transition: null, resetScrollPosition: true }] }]);
    }
  }
  // Quick contacts → simulated call (with confirmation)
  await K.contacts.findOne((x) => x.name === 'Contact/112').setReactionsAsync([{ trigger: click, actions: [{ type: 'NODE', destinationId: FR['Chamada 112'].id, navigation: 'NAVIGATE', transition: null }] }]);
  await K.contacts.findOne((x) => x.name === 'Contact/SNS24').setReactionsAsync([{ trigger: click, actions: [{ type: 'NODE', destinationId: FR['Chamada SNS 24'].id, navigation: 'NAVIGATE', transition: null }] }]);
  return missing;
}

function legend() {
  const n = AL('VERTICAL', { name: 'Como usar este protótipo', gap: 12, p: 32, r: 24, fill: 'surface' });
  n.resize(760, 100); n.primaryAxisSizingMode = 'AUTO'; n.counterAxisSizingMode = 'FIXED';
  W(n, T('Triagem+ · Protótipo da app (recriado a partir do código React)', { s: 28, b: true, lh: 120 }));
  const lines = [
    'Apresentar: ▶ Present, escolha um fluxo (Flow) no painel do protótipo. Dispositivo: iPhone 13/14 (390 × 844).',
    'Cada ecrã corresponde a uma rota do App.jsx (nome da secção). Os estados (a ouvir, a ligar, respondida…) são ecrãs ou variantes.',
    'Toques: botões, cartões, opções, escala de dor, avaliação 1–7, interruptor, controlos segmentados e perguntas frequentes são interativos.',
    'Temporizadores: análise da triagem (0,9 s por passo; 0,4 s em emergência), microfone simulado (2,2 s), pulseira (1,6 s), assistente a escrever (1 s), ambulância (8 s), chamada (3 s).',
    'Folhas (bottom sheets): sobem com Smart Animate; toque fora ou no X para fechar.',
    'Gestos: no tutorial, arraste para passar ao diapositivo seguinte (equivalente a «Seguinte»).',
    'Percurso de demonstração (README): dor de ouvido → questionário → Urgências → pelos meus meios / transporte.',
  ];
  for (const l of lines) W(n, T('• ' + l, { c: 'ink-2' }));
  PAGE.appendChild(n); n.x = 0; n.y = -560;
}

const ERRORS = [];
async function step(label, fn, fatal) {
  try { await fn(); }
  catch (e) {
    const where = e && e.stack ? String(e.stack).split('\n').slice(0, 3).join(' | ') : '';
    ERRORS.push(label + ': ' + (e && e.message ? e.message : e) + (where ? ' [' + where + ']' : ''));
    console.error(label, e);
    if (fatal) throw e;
  }
}
function errorNote(missing) {
  const n = AL('VERTICAL', { name: '⚠️ Erros', gap: 8, p: 24, r: 16, fill: 'urgent-soft' });
  n.resize(900, 100); n.primaryAxisSizingMode = 'AUTO'; n.counterAxisSizingMode = 'FIXED';
  W(n, T('⚠️ Erros durante a geração (envie isto ao Claude)', { s: 20, b: true, c: 'urgent' }));
  for (const e of ERRORS) W(n, T(e, { s: 13 }));
  for (const x of missing.slice(0, 40)) W(n, T('Aviso: ' + x, { s: 13, c: 'ink-2' }));
  PAGE.appendChild(n); n.x = 900; n.y = -560;
}
async function main() {
  try {
    await figma.loadFontAsync({ family: FONT, style: 'Regular' });
    await figma.loadFontAsync({ family: FONT, style: 'Bold' });
  } catch (e) {
    FONT = 'Inter';   // Atkinson Hyperlegible is a Google Font and normally available in Figma
    await figma.loadFontAsync({ family: FONT, style: 'Regular' });
    await figma.loadFontAsync({ family: FONT, style: 'Bold' });
  }
  PAGE = figma.createPage(); PAGE.name = 'Triagem+ · Protótipo (app)';
  await figma.setCurrentPageAsync(PAGE);
  figma.notify('A criar tokens e componentes…', { timeout: 4000 });
  await step('Tokens', buildFoundations, true);
  K.section = figma.createSection(); K.section.name = '🧩 Componentes'; K.section.x = -4200; K.section.y = 0;
  await step('Ícones', buildIcons, true);
  await step('Componentes base', buildCoreComponents, true);
  await step('Componentes interativos', buildInteractiveComponents, true);
  await step('Relatórios', buildReports);
  await step('Grupos de escolha', buildRadioGroups, true);
  figma.notify('A criar ecrãs…', { timeout: 4000 });
  for (const [label, fn] of [['Onboarding', buildOnboarding], ['Início', buildHome], ['Sintomas', buildSymptoms], ['Triagem', buildTriage], ['Resultados', buildOutcomes], ['Assistente', buildAssistant], ['Histórico', buildHistory], ['Perfil', buildProfile], ['Chamadas', buildCalls]]) {
    await step(label, fn);
  }
  // Fit the components section around its boards
  const kids = K.section.children; let w = 0, h = 0;
  for (const k of kids) { w = Math.max(w, k.x + k.width); h = Math.max(h, k.y + k.height); }
  K.section.resizeWithoutConstraints(w + 40, h + 40);
  figma.notify('A ligar as interações…', { timeout: 4000 });
  let missing = [];
  await step('Interações', async () => { missing = await wire(); });
  await step('Fluxos', async () => { PAGE.flowStartingPoints = [
    ['O1 Bem-vindo', '1 · Tutorial → Início'], ['H Início', '2 · Início'], ['S1 Sintomas', '3 · Sintomas'],
    ['T1 Descrever', '4 · Triagem → Urgências (ouvido)'], ['V01 Assistente', '5 · Assistente de voz'],
    ['E 112', '6 · Resultado 112'], ['PR Profissional liga-lhe', '7 · Resultado: profissional'], ['SC Cuidados em casa', '8 · Resultado: cuidados em casa'],
    ['HI Histórico', '9 · Histórico e avaliação'], ['PF Perfil', '10 · Perfil'],
  ].filter(([n]) => FR[n]).map(([n, label]) => ({ nodeId: FR[n].id, name: label })); });
  await step('Legenda', legend);
  if (ERRORS.length || missing.length) errorNote(missing);
  const zoom = [FR['O1 Bem-vindo'], FR['H Início']].filter(Boolean); if (zoom.length) figma.viewport.scrollAndZoomIntoView(zoom);
  const count = Object.keys(FR).length;
  const msg = (ERRORS.length ? '⚠️ ' : '✅ ') + 'Triagem+: ' + count + ' ecrãs e ' + LINKS.length + ' interações.' + (ERRORS.length ? ' ' + ERRORS.length + ' erro(s), ver nota «⚠️ Erros» na página. 1.º: ' + ERRORS[0] : '') + (missing.length ? ' Avisos: ' + missing.length : '');
  console.log(msg, missing);
  figma.closePlugin(msg);
}

main().catch((e) => {
  console.error(e);
  figma.closePlugin('❌ Erro: ' + (e && e.message ? e.message : e) + (e && e.stack ? ' @ ' + String(e.stack).split('\n')[1] : ''));
});
