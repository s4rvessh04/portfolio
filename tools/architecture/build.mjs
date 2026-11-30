// Regenerate the committed SVGs with: node tools/architecture/build.mjs /path/to/anatomy/kit/iso-kit.mjs
// The website serves the finished figures and has no build-time dependency on Anatomy.
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
if (!process.argv[2])
  throw new Error("Pass the path to Anatomy’s kit/iso-kit.mjs.");
const kit = await import(pathToFileURL(resolve(process.argv[2])));
const width = 640,
  height = 268;
const camera = kit.fitProjection(
  [
    [-8, -3, 48],
    [212, -3, 48],
    [-8, 76, 0],
    [212, 76, 0],
  ],
  width,
  height,
  { pad: 17, azimuth: 66, elevation: 31 },
);
const repeat = (n, draw) =>
  Array.from({ length: n }, (_, i) => draw(i)).join("");
const solid = (paths, material) =>
  kit.solidSvg(paths, { className: material, crease: "none" });
const slab = (x, y, z, w, d, h, material = "metal", r = 2) =>
  solid(kit.slabOf({ x, y, w, d, r }, z, h, camera, 3, 0.4), material);
const drum = (x, y, z, r, h, material = "metal") =>
  solid(kit.cylinder(x, y, r, z, h, camera, 22, 0.4), material);
const surface = (x, y, z, contents) =>
  `<g transform="${kit.topMatrix([x, y], z, camera)}">${contents}</g>`;
const face = (x, y, z, contents) =>
  `<g transform="${kit.sideMatrix([x, y], z, camera, "left")}">${contents}</g>`;
const rect = (x, y, w, h, fill, rx = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="var(--${fill})"/>`;
const screw = (x, y) => `<use href="#fastener" x="${x}" y="${y}"/>`;
const screws = (w, d) =>
  [
    [3, 3],
    [w - 3, 3],
    [3, d - 3],
    [w - 3, d - 3],
  ]
    .map(([x, y]) => screw(x, y))
    .join("");
const slots = (n, x, y, w, h, spacing) =>
  repeat(n, (i) => rect(x + i * spacing, y, w, h, "cut", 0.6));
const stamped = (x, y, text) =>
  `<text x="${x}" y="${y}" class="engraved">${text}</text>`;
const rules = (count, w) =>
  repeat(count, (i) => rect(3, 4 + i * 3, w - (i % 3) * 3, 0.65, "scribe"));
const part = (index, art) => `<g class="station s${index}">${art}</g>`;
// Motion groups are local to the face or rail they occupy. A fragment selects
// one station; opening a diagram never starts a continuous animation.
const moving = (motion, art) => `<g class="${motion}">${art}</g>`;
const lid = (x, y, z, w, d, h = 2) =>
  slab(x, y, z, w, d, h, "switch") + surface(x, y, z + h, screws(w, d));

// A perforated bed carries three mounted mechanisms. The engraved names under the
// mounting positions correspond to the three controls in the figure caption.
function bed(names) {
  let art = "";
  for (const x of [0, 189])
    for (const y of [5, 57]) art += slab(x, y, 0, 15, 12, 4, "rubber");
  art +=
    slab(-6, 0, 4, 214, 74, 5, "base", 4) +
    slab(-5, 1, 9, 212, 72, 1, "plate", 3);
  art += surface(
    -5,
    1,
    10,
    screws(212, 72) +
      repeat(
        2,
        (i) =>
          rect(55 + i * 68, 30, 26, 2, "cut", 1) +
          rect(55 + i * 68, 35, 26, 1, "scribe", 0.5),
      ) +
      names
        .map((name, i) =>
          part(
            i,
            rect(10 + i * 67, 61, 53, 8, "plaque", 1) +
              stamped(13 + i * 67, 66.8, name) +
              rect(57 + i * 67, 63, 2, 4, "indicator", 0.5),
          ),
        )
        .join(""),
  );
  return art;
}

// Input trays carry a stack of punched event cards between brass guide pins.
function cardTray(x) {
  let art =
    slab(x, 13, 10, 56, 41, 5, "metal") +
    slab(x + 2, 15, 15, 52, 37, 2, "rubber");
  for (let i = 0; i < 5; i++) {
    art += slab(
      x + 6 + i * 0.45,
      18 - i * 0.45,
      17 + i * 2,
      42,
      28,
      1.8,
      i === 4 ? "switch" : "paper",
      1,
    );
  }
  art += surface(
    x + 8,
    18,
    26.8,
    rules(5, 31) + repeat(5, (i) => rect(34, 2 + i * 5, 2, 2, "cut", 0.4)),
  );
  for (const dx of [2, 52]) art += drum(x + dx, 52, 15, 1.5, 15, "steel");
  return art;
}

// A bridge-mounted picker indexes the next card on twin guide rails.
function pickup(x) {
  let art = slab(x, 12, 10, 52, 42, 4, "rubber");
  for (const y of [15, 45]) art += slab(x + 2, y, 14, 48, 4, 3, "steel", 1);
  let carriage =
    slab(x + 15, 13, 17, 14, 7, 18) + slab(x + 15, 40, 17, 14, 8, 18);
  carriage += slab(x + 12, 11, 35, 21, 40, 5, "metal");
  carriage +=
    lid(x + 14, 14, 40, 17, 34) +
    surface(x + 15, 18, 42, slots(3, 2, 0, 1, 22, 4));
  carriage += slab(x + 22, 47, 19, 8, 5, 10, "switch");
  return art + moving("on-rail", carriage);
}

// Tape reels share a spindle, an outer rim and a perforated flange.
function spool(x) {
  let art = slab(x, 13, 10, 54, 43, 5, "base");
  const cx = x + 27,
    cy = 33;
  art +=
    drum(cx, cy, 15, 18, 3, "steel") +
    drum(cx, cy, 18, 14, 11, "rubber") +
    drum(cx, cy, 29, 18, 2, "switch");
  art +=
    surface(
      cx,
      cy,
      31,
      moving(
        "turn",
        repeat(6, (i) => {
          const angle = (i * Math.PI) / 3;
          return `<circle cx="${10 * Math.cos(angle)}" cy="${10 * Math.sin(angle)}" r="3" fill="var(--cut)"/>`;
        }),
      ),
    ) + drum(cx, cy, 31, 3, 3, "steel");
  return art;
}

function rack(x, tiers = 2) {
  let art = slab(x, 12, 10, 57, 43, 3, "rubber");
  for (let i = 0; i < tiers; i++) {
    const z = 13 + i * 12;
    art += slab(x + 1, 13, z, 55, 40, 11, "metal", 2);
    art += face(
      x + 2,
      53,
      z + 10,
      slots(7, 4, 3, 1.6, 4, 3) +
        rect(29, 2, 12, 5, "cut", 1) +
        rect(44, 3, 4, 2, "signal", 1),
    );
  }
  const z = 13 + tiers * 12 - 1;
  return (
    art +
    lid(x + 1, 13, z, 55, 40) +
    surface(x + 1, 13, z + 2, slots(9, 12, 10, 1.5, 17, 3.5))
  );
}

function selector(x) {
  const cx = x + 26,
    cy = 34;
  let art = slab(x, 10, 10, 53, 48, 6, "base") + lid(x + 2, 12, 16, 49, 44);
  art += drum(cx, cy, 18, 17, 2, "rubber") + drum(cx, cy, 20, 12, 6, "steel");
  art += surface(
    cx,
    cy,
    26,
    repeat(
      12,
      (i) =>
        `<rect transform="rotate(${i * 30})" x="-.5" y="-11" width="1" height="2.8" fill="var(--cut)"/>`,
    ),
  );
  return (
    art +
    drum(cx, cy, 26, 7, 2, "switch") +
    surface(cx, cy, 28, moving("turn", rect(-1, -6, 2, 7, "cut", 1)))
  );
}

function terminal(x, lines = 3) {
  let art = slab(x, 14, 10, 52, 43, 4, "metal");
  art += slab(x + 4, 14, 14, 44, 7, 29, "metal");
  art += face(
    x + 4,
    21,
    42,
    rect(2, 1, 40, 24, "cut", 1) +
      moving(
        "screen-refresh",
        repeat(lines, (i) =>
          rect(5, 5 + i * 4, 29 - (i % 3) * 7, 1.3, "indicator", 0.5),
        ),
      ),
  );
  art += slab(x + 4, 28, 14, 44, 24, 1, "rubber");
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 7; col++) {
      art += slab(
        x + 6 + col * 5.8,
        30 + row * 6.1,
        15,
        4.5,
        4.5,
        1.5,
        row === 2 && col === 6 ? "switch" : "steel",
        0.7,
      );
    }
  return art;
}

function antenna(x) {
  const cx = x + 26,
    cy = 32;
  let art = slab(x, 13, 10, 51, 42, 8, "metal") + lid(x + 1, 14, 18, 49, 40);
  art +=
    drum(cx, cy, 20, 11, 4, "rubber") +
    drum(cx, cy, 24, 6, 9, "steel") +
    drum(cx, cy, 33, 2, 26, "metal");
  for (const [z, r] of [
    [41, 10],
    [48, 8],
    [55, 6],
  ])
    art += drum(cx, cy, z, r, 1.5, "switch");
  return art + drum(cx, cy, 59, 2.3, 3, "steel");
}

function diskStore(x) {
  const cx = x + 26,
    cy = 33;
  let art = slab(x, 12, 10, 52, 42, 4, "rubber");
  for (let i = 0; i < 3; i++) {
    const z = 14 + i * 9;
    art += drum(cx, cy, z, 18, 7, "metal") + drum(cx, cy, z + 7, 16, 2, "base");
  }
  return (
    art +
    drum(cx, cy, 41, 18, 2, "switch") +
    drum(cx, cy, 43, 6, 2, "steel") +
    surface(cx, cy, 45, moving("turn", screw(0, 0)))
  );
}

function addingMachine(x) {
  let art = slab(x, 12, 10, 53, 45, 10, "metal") + lid(x + 1, 13, 20, 51, 43);
  art += slab(x + 5, 15, 22, 42, 12, 6, "rubber");
  art += surface(
    x + 6,
    16,
    28,
    rect(2, 2, 36, 6, "cut", 1) + stamped(9, 7, "AMOUNT"),
  );
  for (let row = 0; row < 3; row++)
    for (let col = 0; col < 4; col++)
      art += slab(x + 6 + col * 8, 30 + row * 7, 22, 6, 5, 2, "paper", 1);
  art += moving("press", slab(x + 40, 30, 22, 6, 19, 2, "switch"));
  return art;
}

function receipt(x) {
  let art = slab(x, 13, 10, 52, 37, 18, "metal") + lid(x + 1, 14, 28, 50, 35);
  art += surface(
    x + 2,
    16,
    30,
    slots(7, 6, 5, 2, 9, 5) + rect(5, 20, 37, 4, "cut", 1),
  );
  // Folded paper leaves the slot, falls over the front and rests on the bed.
  art += surface(x + 9, 38, 30, rect(0, 0, 31, 12, "paper") + rules(2, 24));
  art += face(
    x + 9,
    50,
    30,
    rect(0, 0, 31, 20, "paper") + moving("print", rules(4, 23)),
  );
  return art + surface(x + 9, 50, 10, rect(0, 0, 31, 7, "paper"));
}

function cabinet(x) {
  let art = slab(x, 12, 10, 52, 37, 36, "metal") + lid(x + 1, 13, 46, 50, 35);
  for (let row = 0; row < 3; row++) {
    const z = 44 - row * 11;
    art += face(
      x + 2,
      49,
      z,
      rect(0, 0, 48, 9, "cut", 1) +
        rect(1, 1, 46, 7, "plate", 1) +
        rect(18, 2, 12, 3, row === 1 ? "indicator" : "steel", 1) +
        rect(33, 3, 5, 2, "scribe"),
    );
  }
  return art;
}

function badgeReader(x) {
  let art = slab(x, 12, 10, 52, 43, 8, "base") + lid(x + 2, 14, 18, 48, 39);
  art += surface(x + 5, 17, 20, rect(2, 3, 36, 4, "cut", 1));
  art += slab(x + 10, 21, 20, 28, 3, 19, "paper", 1);
  return (
    art +
    face(
      x + 10,
      24,
      39,
      rect(3, 3, 7, 7, "scribe", 2) +
        rect(12, 4, 12, 1.3, "cut") +
        rect(12, 7, 8, 1, "scribe") +
        rect(3, 13, 21, 2, "cut"),
    )
  );
}

const figures = [
  [
    "relaybox",
    "Transactional outbox",
    ["OUTBOX", "POLLER", "KAFKA"],
    [cardTray, pickup, spool],
  ],
  [
    "loadbalancer",
    "Round-robin routing",
    ["LISTEN", "SELECT", "BACKENDS"],
    [(x) => rack(x, 1), selector, rack],
  ],
  [
    "vartalap",
    "Chat message delivery",
    ["CHAT API", "PUSHER", "REDIS"],
    [terminal, antenna, diskStore],
  ],
  [
    "budgeter",
    "Shared expense entry",
    ["REACT", "DJANGO", "LEDGER"],
    [addingMachine, receipt, cabinet],
  ],
  [
    "pastebin-lite",
    "Expiring paste links",
    ["PASTE", "STORAGE", "READ LIMIT"],
    [receipt, diskStore, selector],
  ],
  [
    "bookmarks-lite",
    "Private bookmark sync",
    ["IDENTITY", "RLS", "SYNC"],
    [badgeReader, cabinet, terminal],
  ],
];

const palettes = {
  light: {
    ground: "#e7ecdf",
    grid: "#b8c5b1",
    base: "#748879",
    metal: "#a9b9a9",
    steel: "#bfcbb8",
    plate: "#95a996",
    paper: "#eff2de",
    rubber: "#45594d",
    cut: "#293d32",
    scribe: "#667b69",
    signal: "#d3f388",
    plaque: "#374c3f",
    edge: "#364b40",
  },
  dark: {
    ground: "#17271f",
    grid: "#3c5344",
    base: "#516759",
    metal: "#93a696",
    steel: "#adbeac",
    plate: "#698270",
    paper: "#d3dec8",
    rubber: "#374b3e",
    cut: "#18281e",
    scribe: "#718774",
    signal: "#d3f388",
    plaque: "#273c30",
    edge: "#465e4e",
  },
};
const tokens = (palette) =>
  Object.entries(palette)
    .map(([name, value]) => `--${name}:${value}`)
    .join(";");

for (const [slug, title, names, stations] of figures) {
  const art =
    bed(names) + stations.map((draw, i) => part(i, draw(3 + 67 * i))).join("");
  for (const mode of ["light", "dark"]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">
<title>${title}</title><desc>${names.join(" to ")}</desc>
<style>
:root{${tokens(palettes[mode])}}
${mode === "light" ? `@media(prefers-color-scheme:dark){:root{${tokens(palettes.dark)}}}` : ""}
.station{--indicator:var(--steel)}.iso-solid{--coat:var(--metal)}.base{--coat:var(--base)}.plate{--coat:var(--plate)}.paper{--coat:var(--paper)}.rubber{--coat:var(--rubber)}.steel{--coat:var(--steel)}
.iso-fill,.iso-top{fill:var(--coat)}.iso-shade{fill:var(--cut);opacity:.23}.iso-shade[data-shade="1"]{opacity:.32}.iso-shade[data-shade="2"]{opacity:.46}.iso-shade[data-shade="3"]{opacity:.58}.iso-edge{fill:none;stroke:var(--edge);stroke-width:.65;stroke-linejoin:round}
.engraved{fill:var(--paper);font:600 4.8px monospace;letter-spacing:.3px}
${[0, 1, 2].map((i) => `#step-${i}:target~.assembly .s${i}{--indicator:var(--signal);--turn:turn;--slide:slide;--print:print;--refresh:refresh;--press:press}#step-${i}:target~.assembly .s${i} .switch{--coat:var(--signal)}`).join("")}
:root:not(:has(:target)) .s0{--indicator:var(--signal)}:root:not(:has(:target)) .s0 .switch{--coat:var(--signal)}
@media(prefers-reduced-motion:no-preference){
.turn{animation:var(--turn,none) .68s ease-out}
.on-rail{animation:var(--slide,none) .64s ease-in-out}
.print{animation:var(--print,none) .45s ease-out}
.screen-refresh{animation:var(--refresh,none) .4s ease-out;transform-origin:left;transform-box:fill-box}
.press{animation:var(--press,none) .28s ease-in-out}
@keyframes turn{from{transform:rotate(-60deg)}to{transform:rotate(0)}}
@keyframes slide{50%{transform:translate(12px,3px)}}
@keyframes print{from{opacity:0;transform:translateY(-3px)}to{opacity:1;transform:none}}
@keyframes refresh{from{transform:scaleX(.05)}to{transform:scaleX(1)}}
@keyframes press{50%{transform:translateY(2px)}}
}
</style>
<defs><g id="fastener"><circle r="1" fill="var(--steel)" stroke="var(--scribe)" stroke-width=".3"/><path d="M-.55 .45 .55 -.45" stroke="var(--cut)" stroke-width=".32"/></g><pattern id="grid" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="var(--grid)"/></pattern></defs>
<rect width="100%" height="100%" fill="var(--ground)"/><rect width="100%" height="100%" fill="url(#grid)"/>
<g id="step-0"/><g id="step-1"/><g id="step-2"/><g class="assembly" transform="translate(320 134) scale(1.14) translate(-320 -134)">${art}</g></svg>`;
    await writeFile(
      new URL(
        `../../public/projects/${slug}${mode === "dark" ? "-dark" : ""}.svg`,
        import.meta.url,
      ),
      svg + "\n",
    );
  }
}
