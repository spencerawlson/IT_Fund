import * as THREE from 'three';
import {
  ROOM_SCALE,
  H_PARTITION_Y_M,
  SOC_H_PARTITION_Y_M,
} from '@/components/three/socLayout';
import { translate } from '@/i18n/locales';
import { localizedCallsign } from '@/data/missions';

// The concept look (Spencer's render, 2026-11-14) on top of PR #63's
// rooms: glass walls, nameplate signs, the "R2C DATA CENTER" screen.
// Everything here is a SEPARATE scene object — the data-center GLB
// stays exactly as created (one merged opaque mesh: its partitions
// cannot be made glass, and its desk + chair are already the model's
// own, so no furniture is built here). The dressing is built in scene
// units (x5) from the metre facts in socLayout.js.
//
// Glass: the partitions are opaque, so real glass can only live where
// the wall ISN'T — the wide doorway in the H-wall (desk room <->
// workshop, x +0.27..+2.13). Two panes there with a door gap between
// them, slim metal frames, barely-there opacity: the cameras look
// THROUGH the glass at the robots, and the doorway stays open. The
// V-wall doorway (server room <-> workshop) stays fully open — it is
// the door, not a window.
// Signs: hanging nameplates above each robot (the concept's wall signs
// would sit on the opaque partitions and read as stickers; hanging
// plates read as signs from the wide camera and never block a robot —
// they hang above the heads). The R2C screen hangs on the north wall
// behind Sentinel/Patch. No LED strips: the partitions' heights vary
// (the H-wall is ~1.35 m in its west stretch, taller elsewhere), so a
// straight strip along a "top" floats in places — the blue accent is
// carried by the signs' cyan borders/text and the screen instead.
export const SOC_DRESSING = {
  // H-wall doorway glass (Blender metres): two panes, door gap 0.5 m.
  glass: {
    wallY: H_PARTITION_Y_M,
    heightM: 2.2,
    panes: [
      { xMin: 0.27, xMax: 1.2 },
      { xMin: 1.7, xMax: 2.13 },
    ],
    frameM: 0.06,
    opacity: 0.14,
  },
  // Hanging signs (Blender metres): plate + two rods to the ceiling.
  // Wall-mounted, like the concept render (2026-11-16 rebuild): Cypher's
  // plate on the front of his desk, Sentinel's and Patch's on the glass
  // partition in front of their rooms, facing the cameras (south). No rods.
  // x/y/zM are the plate centre in Blender metres; wM/hM its size.
  signs: [
    // Positions follow the enlarged SOC (2026-11-17): Cypher's plate moved
    // with his desk, the others along the H glass with the plan (1.5x).
    { key: 'cypher', title: 'Cypher', sub: 'AI Learning Agent', subKey: 'soc.cypher.role', x: -0.97, y: -0.51, zM: 0.45, wM: 0.46, hM: 0.15 },
    { key: 'sentinel', title: 'Sentinel', sub: 'Infrastructure & Security', subKey: 'soc.sentinel.role', x: -1.02, y: SOC_H_PARTITION_Y_M - 0.03, zM: 2.45, wM: 0.9, hM: 0.28 },
    { key: 'patch', title: 'Patch', sub: 'Lab & Printing (3D / Fabrication)', subKey: 'soc.patch.role', x: 3.0, y: SOC_H_PARTITION_Y_M - 0.03, zM: 2.45, wM: 0.78, hM: 0.25 },
  ],
  signPlateM: { w: 0.9, h: 0.28 },
  // Equipment labels (Spencer 2026-12-17: "I see some boxes where Patch
  // is but don't know what they represent" — everything identifiable).
  // Small light plates in front of / above each equipment group, facing
  // the cameras (south), positions from build_soc_room.py geometry:
  // Cypher's monitor bank, Sentinel's north-wall racks, Patch's east
  // bench with its two 3D printers, and his pegboard / parts shelf.
  equipment: [
    { key: 'monitoring-desk', title: 'Monitoring desk', titleKey: 'soc.monitoring.title', sub: 'Live alerts • network map', subKey: 'soc.monitoring.sub', x: -1.8, y: -0.62, zM: 1.98, wM: 1.15, hM: 0.3 },
    { key: 'server-racks', title: 'Server racks', titleKey: 'soc.racks.title', sub: 'Servers • storage • network gear', subKey: 'soc.racks.sub', x: -2.0, y: 2.82, zM: 2.34, wM: 1.25, hM: 0.32 },
    { key: 'workbench', title: 'Workbench', titleKey: 'soc.workbench.title', sub: '3D printers • repairs', subKey: 'soc.workbench.sub', x: 3.28, y: 0.78, zM: 1.78, wM: 1.0, hM: 0.3 },
    { key: 'tool-wall', title: 'Tool wall', titleKey: 'soc.toolwall.title', sub: 'Parts bins • hand tools', subKey: 'soc.toolwall.sub', x: 3.28, y: 2.58, zM: 2.24, wM: 1.0, hM: 0.3 },
  ],
  signCentreZM: 2.0,
  // North-wall screen (Blender metres): hung high (centre 2.15 m) so
  // its text clears the server racks (tops ~2.0 m) from the wide
  // camera — the racks stand in front of the wall, and a screen at
  // 1.8 m hides its text behind them (proven by render). y = 2.35:
  // the north wall's inner face is 2.44 (ray-cast), so 2.5 sat INSIDE
  // the wall and the screen was invisible. 0.7 m tall (not 0.9): at
  // 0.9 the title sat on the frame's top edge; at 0.7 both lines read.
  screen: { x: 0, y: 2.35, z: 2.15, wM: 1.6, hM: 0.7 },
};

const SIGN_CANVAS_W = 1024;
const SIGN_CANVAS_H = 320;
const SCREEN_CANVAS_W = 1024;
const SCREEN_CANVAS_H = 576;

function drawSign(ctx, w, h, title, sub) {
  const s = w / SIGN_CANVAS_W;
  ctx.fillStyle = '#0a1f3d';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(56,189,248,0.95)';
  ctx.lineWidth = 6 * s;
  ctx.strokeRect(3 * s, 3 * s, w - 6 * s, h - 6 * s);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Shrink-to-fit: localized sign text (fr-FR/ES) can run longer than the
  // English original and must stay inside the plate.
  const fit = (text, weight, size) => {
    let px = Math.round(size * s);
    ctx.font = `${weight} ${px}px Inter, system-ui, sans-serif`;
    while (px > 20 && ctx.measureText(text).width > w * 0.92) {
      px -= 4;
      ctx.font = `${weight} ${px}px Inter, system-ui, sans-serif`;
    }
  };
  ctx.fillStyle = '#e0f2fe';
  fit(title, 800, 120);
  ctx.fillText(title, w / 2, h * 0.36);
  ctx.fillStyle = '#38bdf8';
  fit(sub, 600, 56);
  ctx.fillText(sub, w / 2, h * 0.74);
}

function drawScreen(ctx, w, h, lang = 'en') {
  const s = w / SCREEN_CANVAS_W;
  ctx.fillStyle = '#0b1220';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(56,189,248,0.25)';
  ctx.lineWidth = 2 * s;
  for (let x = 0; x <= w; x += 64 * s) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y <= h; y += 64 * s) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#38bdf8';
  ctx.font = `800 ${Math.round(110 * s)}px Inter, system-ui, sans-serif`;
  ctx.fillText(translate(lang, 'soc.dataCenterBrand'), w / 2, h * 0.42);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${Math.round(48 * s)}px Inter, system-ui, sans-serif`;
  ctx.fillText(translate(lang, 'soc.operationLive', { operation: localizedCallsign('OPERATION BROKEN SHIELD', lang), live: translate(lang, 'soc.live') }), w / 2, h * 0.68);
}

function canvasTexture(createCanvas, w, h, draw) {
  // Returns null instead of throwing when no canvas is available (no
  // jsdom in node, no document) — the SOC never breaks on the dressing.
  try {
    const make = createCanvas || (() => document.createElement('canvas'));
    const canvas = make();
    if (!canvas || typeof canvas.getContext !== 'function') return null;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    draw(ctx, w, h);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  } catch {
    return null;
  }
}

function plateMesh(texture, wUnits, hUnits, name) {
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(wUnits, hUnits), material);
  mesh.name = name;
  return mesh;
}

/** A wall-mounted nameplate sign (one glowing plate), or null without a canvas. */
export function makeSign(sign, { createCanvas, lang = 'en' } = {}) {
  const title = sign.titleKey ? translate(lang, sign.titleKey) : sign.title;
  const sub = sign.subKey ? translate(lang, sign.subKey) : sign.sub;
  const texture = canvasTexture(createCanvas, SIGN_CANVAS_W, SIGN_CANVAS_H,
    (ctx, w, h) => drawSign(ctx, w, h, title, sub));
  if (!texture) return null;
  const group = new THREE.Group();
  group.name = `soc-sign-${sign.key}`;
  const plate = plateMesh(
    texture,
    (sign.wM ?? SOC_DRESSING.signPlateM.w) * ROOM_SCALE,
    (sign.hM ?? SOC_DRESSING.signPlateM.h) * ROOM_SCALE,
    `soc-sign-plate-${sign.key}`,
  );
  plate.position.set(
    sign.x * ROOM_SCALE,
    (sign.zM ?? SOC_DRESSING.signCentreZM) * ROOM_SCALE,
    -sign.y * ROOM_SCALE,
  );
  group.add(plate);
  return group;
}

/** The north-wall "R2C DATA CENTER" screen, or null without a canvas. */
export function makeScreen({ createCanvas, lang = 'en' } = {}) {
  const texture = canvasTexture(createCanvas, SCREEN_CANVAS_W, SCREEN_CANVAS_H,
    (ctx, w, h) => drawScreen(ctx, w, h, lang));
  if (!texture) return null;
  const mesh = plateMesh(
    texture,
    SOC_DRESSING.screen.wM * ROOM_SCALE,
    SOC_DRESSING.screen.hM * ROOM_SCALE,
    'soc-screen',
  );
  mesh.position.set(
    SOC_DRESSING.screen.x * ROOM_SCALE,
    SOC_DRESSING.screen.z * ROOM_SCALE,
    -SOC_DRESSING.screen.y * ROOM_SCALE,
  );
  // Plane geometry faces +Z (south, toward the wide camera) — no turn.
  return mesh;
}

function glassMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: SOC_DRESSING.glass.opacity,
    roughness: 0.05,
    metalness: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}


// --- Real props (Spencer 2026-12-17: "real tools in Patch's room and
// well-defined servers in Sentinel's") -----------------------------------
// Procedural dressing over the GLB (which stays untouched): Patch's bench
// and pegboard get recognisable tools, Sentinel's north racks get defined
// server units. Authored in Blender metres (x east, y north, z up) from
// build_soc_room.py geometry — bench top z 0.90 along the east wall
// (x 3.035..3.62, printers at y 1.3/2.3), pegboard on the east wall at
// y 3.1 z 1.45, shelf z 1.88, north racks x -2.65/-2.0/-1.35 with front
// faces at y 3.025, height 2.05 — then converted to scene units.
export const SOC_PROPS = {
  patchTools: ['screwdrivers', 'wrench', 'multimeter', 'soldering-station', 'parts-bins'],
  sentinelServers: ['SRV-01', 'SRV-02', 'SRV-03'],
  binLabels: ['Screws', 'Cables', 'Sensors', 'Boards'],
};

const propMat = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color, roughness: 0.45, metalness: 0.15, ...opts,
});
const MAT = {
  steel: propMat(0xcbd5e1, { metalness: 0.85, roughness: 0.3 }),
  darkMetal: propMat(0x475569, { metalness: 0.6, roughness: 0.4 }),
  red: propMat(0xdc2626), blue: propMat(0x2563eb), orange: propMat(0xf97316),
  teal: propMat(0x0d9488), yellow: propMat(0xfacc15), black: propMat(0x1e293b),
  white: propMat(0xf8fafc), slate: propMat(0x94a3b8), lightSlate: propMat(0xe2e8f0),
  copper: propMat(0xb45309, { metalness: 0.8, roughness: 0.35 }),
};
const ledMat = (color) => new THREE.MeshStandardMaterial({
  color, emissive: color, emissiveIntensity: 2.2, roughness: 0.3,
});

// Blender metres -> scene units.
const P = (x, y, z) => new THREE.Vector3(x * ROOM_SCALE, z * ROOM_SCALE, -y * ROOM_SCALE);
function propBox(group, name, cx, cy, cz, sx, sy, sz, material, rz = 0) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(sx * ROOM_SCALE, sz * ROOM_SCALE, sy * ROOM_SCALE), material);
  mesh.name = name;
  mesh.position.copy(P(cx, cy, cz));
  mesh.rotation.y = -rz;
  group.add(mesh);
  return mesh;
}
function propCyl(group, name, from, to, r, material) {
  const a = P(...from); const b = P(...to);
  const dir = b.clone().sub(a);
  const mesh = new THREE.Mesh(
    new THREE.CylinderGeometry(r * ROOM_SCALE, r * ROOM_SCALE, dir.length(), 14), material);
  mesh.name = name;
  mesh.position.copy(a.clone().add(b).multiplyScalar(0.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  group.add(mesh);
  return mesh;
}
function propTube(group, name, points, r, material) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => P(...p)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r * ROOM_SCALE, 8), material);
  mesh.name = name;
  group.add(mesh);
  return mesh;
}
function propLabel(group, name, text, cx, cy, cz, wM, createCanvas, facing = 'south') {
  const texture = canvasTexture(createCanvas, 512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0a1f3d'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(56,189,248,0.95)'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e0f2fe'; ctx.font = '800 58px Inter, system-ui, sans-serif';
    ctx.fillText(text, w / 2, h / 2);
  });
  if (!texture) return null;
  const mesh = plateMesh(texture, wM * ROOM_SCALE, wM * 0.25 * ROOM_SCALE, name);
  mesh.position.copy(P(cx, cy, cz));
  if (facing === 'west') mesh.rotation.y = -Math.PI / 2;
  group.add(mesh);
  return mesh;
}

function buildPatchTools(createCanvas, lang = 'en') {
  const g = new THREE.Group();
  g.name = 'soc-patch-tools';
  const benchZ = 0.9;
  // Screwdrivers in a bench-top holder (south end of the bench, clear of
  // the printers at y 1.3/2.3): coloured handles up, steel shafts down.
  const holder = new THREE.Group(); holder.name = 'soc-tool-screwdrivers'; g.add(holder);
  propBox(holder, 'screwdriver-holder', 3.42, 1.02, benchZ + 0.035, 0.3, 0.12, 0.07, MAT.darkMetal);
  [MAT.red, MAT.blue, MAT.orange, MAT.teal].forEach((m, i) => {
    const x = 3.32 + i * 0.07;
    propCyl(holder, `screwdriver-shaft-${i}`, [x, 1.02, benchZ + 0.07], [x, 1.02, benchZ + 0.17], 0.008, MAT.steel);
    propCyl(holder, `screwdriver-handle-${i}`, [x, 1.02, benchZ + 0.17], [x, 1.02, benchZ + 0.29], 0.02, m);
  });
  // Wrench lying flat on the bench: handle + open ring head.
  const wrench = new THREE.Group(); wrench.name = 'soc-tool-wrench'; g.add(wrench);
  propBox(wrench, 'wrench-handle', 3.3, 1.78, benchZ + 0.015, 0.045, 0.3, 0.018, MAT.steel, 0.35);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045 * ROOM_SCALE, 0.016 * ROOM_SCALE, 10, 24, Math.PI * 1.55), MAT.steel);
  ring.name = 'wrench-head';
  ring.position.copy(P(3.25, 1.93, benchZ + 0.015));
  ring.rotation.x = Math.PI / 2; ring.rotation.z = 0.8;
  wrench.add(ring);
  // Multimeter: yellow holster, screen, dial, red/black test leads.
  const meter = new THREE.Group(); meter.name = 'soc-tool-multimeter'; g.add(meter);
  propBox(meter, 'multimeter-body', 3.38, 2.72, benchZ + 0.09, 0.17, 0.05, 0.18, MAT.yellow);
  propBox(meter, 'multimeter-screen', 3.29, 2.72, benchZ + 0.14, 0.012, 0.11, 0.055, MAT.lightSlate);
  propCyl(meter, 'multimeter-dial', [3.285, 2.72, benchZ + 0.055], [3.265, 2.72, benchZ + 0.055], 0.032, MAT.black);
  propTube(meter, 'multimeter-lead-red',
    [[3.38, 2.66, benchZ + 0.02], [3.18, 2.58, benchZ + 0.012], [3.1, 2.72, benchZ + 0.012]], 0.007, MAT.red);
  propTube(meter, 'multimeter-lead-black',
    [[3.38, 2.78, benchZ + 0.02], [3.2, 2.86, benchZ + 0.012], [3.12, 2.8, benchZ + 0.012]], 0.007, MAT.black);
  // Soldering station: base with dial, iron in a coil stand, solder spool.
  const solder = new THREE.Group(); solder.name = 'soc-tool-soldering-station'; g.add(solder);
  propBox(solder, 'soldering-base', 3.42, 3.32, benchZ + 0.06, 0.3, 0.24, 0.12, MAT.slate);
  propCyl(solder, 'soldering-dial', [3.26, 3.32, benchZ + 0.06], [3.24, 3.32, benchZ + 0.06], 0.035, MAT.black);
  propCyl(solder, 'soldering-iron-handle', [3.3, 3.05, benchZ + 0.16], [3.22, 2.94, benchZ + 0.1], 0.02, MAT.blue);
  propCyl(solder, 'soldering-iron-tip', [3.22, 2.94, benchZ + 0.1], [3.18, 2.88, benchZ + 0.07], 0.007, MAT.copper);
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.05 * ROOM_SCALE, 0.008 * ROOM_SCALE, 8, 28), MAT.steel);
  coil.name = 'soldering-stand-coil';
  coil.position.copy(P(3.28, 3.02, benchZ + 0.13));
  coil.rotation.y = Math.PI / 3;
  solder.add(coil);
  propCyl(solder, 'solder-spool', [3.48, 3.05, benchZ], [3.48, 3.05, benchZ + 0.09], 0.045, MAT.steel);
  // Labelled parts bins on the shelf (over the GLB bins at z 1.88).
  const bins = new THREE.Group(); bins.name = 'soc-tool-parts-bins'; g.add(bins);
  const binMats = [MAT.teal, MAT.orange, MAT.blue, MAT.teal];
  SOC_PROPS.binLabels.forEach((label, i) => {
    const y = [1.1, 1.5, 1.9, 2.35][i];
    // Object names keep the stable English id; only the printed label localizes.
    propBox(bins, `parts-bin-${label.toLowerCase()}`, 3.48, y, 1.97, 0.24, 0.2, 0.18, binMats[i]);
    propBox(bins, `parts-bin-opening-${label.toLowerCase()}`, 3.355, y, 2.0, 0.012, 0.16, 0.1, MAT.black);
    propLabel(bins, `parts-bin-label-${label.toLowerCase()}`,
      translate(lang, `soc.bin.${label.toLowerCase()}`), 3.345, y, 1.93, 0.17, createCanvas, 'west');
  });
  // Pegboard tools (east wall, y 3.1): hanging screwdrivers + pliers shapes.
  [MAT.red, MAT.orange].forEach((m, i) => {
    const y = 2.86 + i * 0.14;
    propCyl(g, `pegboard-screwdriver-${i}`, [3.58, y, 1.62], [3.58, y, 1.5], 0.02, m);
    propCyl(g, `pegboard-screwdriver-shaft-${i}`, [3.58, y, 1.5], [3.58, y, 1.34], 0.008, MAT.steel);
  });
  propBox(g, 'pegboard-pliers', 3.58, 3.28, 1.48, 0.03, 0.05, 0.24, MAT.steel);
  propCyl(g, 'pegboard-pliers-grip-a', [3.58, 3.25, 1.38], [3.58, 3.22, 1.24], 0.014, MAT.red);
  propCyl(g, 'pegboard-pliers-grip-b', [3.58, 3.31, 1.38], [3.58, 3.34, 1.24], 0.014, MAT.red);
  return g;
}

function buildSentinelServers(createCanvas) {
  const g = new THREE.Group();
  g.name = 'soc-sentinel-servers';
  const frontY = 3.025; // rack front faces (build_soc_room.py RACK_Y0)
  SOC_PROPS.sentinelServers.forEach((label, rack) => {
    const x = [-2.65, -2.0, -1.35][rack];
    const unit = new THREE.Group();
    unit.name = `soc-server-${label.toLowerCase()}`;
    g.add(unit);
    // Light rack frame so the cabinet reads against the wall.
    propBox(unit, `${label}-frame-top`, x, frontY - 0.012, 2.03, 0.62, 0.03, 0.05, MAT.slate);
    propBox(unit, `${label}-frame-bottom`, x, frontY - 0.012, 0.04, 0.62, 0.03, 0.08, MAT.slate);
    // Defined 1U/2U server units: alternating light panels, vent slots,
    // drive bays, status LEDs — not one dark textured slab.
    for (let row = 0; row < 9; row += 1) {
      const z = 0.22 + row * 0.195;
      const panel = row % 2 ? MAT.lightSlate : MAT.white;
      propBox(unit, `${label}-unit-${row}`, x, frontY - 0.018, z, 0.54, 0.025, 0.16, panel);
      for (let v = 0; v < 4; v += 1) {
        propBox(unit, `${label}-vent-${row}-${v}`, x - 0.19 + v * 0.055, frontY - 0.034, z, 0.035, 0.008, 0.09, MAT.darkMetal);
      }
      propBox(unit, `${label}-drive-${row}`, x + 0.13, frontY - 0.034, z, 0.16, 0.008, 0.1, MAT.slate);
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.014 * ROOM_SCALE, 10, 8),
        ledMat(row % 3 === 2 ? 0xf59e0b : 0x22c55e));
      led.name = `${label}-led-${row}`;
      led.position.copy(P(x + 0.24, frontY - 0.04, z + 0.04));
      unit.add(led);
    }
    propLabel(unit, `${label}-label`, label, x, frontY - 0.045, 1.93, 0.34, createCanvas);
    // Coloured patch cables dropping from the rack side to the floor tray.
    propTube(unit, `${label}-cable-blue`,
      [[x + 0.28, frontY - 0.03, 1.7], [x + 0.36, frontY - 0.12, 1.1], [x + 0.34, frontY - 0.16, 0.25], [x + 0.2, frontY - 0.3, 0.03]],
      0.012, MAT.blue);
    propTube(unit, `${label}-cable-orange`,
      [[x + 0.28, frontY - 0.03, 1.45], [x + 0.4, frontY - 0.1, 0.9], [x + 0.38, frontY - 0.2, 0.2], [x + 0.26, frontY - 0.34, 0.03]],
      0.012, MAT.orange);
  });
  return g;
}

/** Patch's real tools + Sentinel's defined servers, as one group. */
export function buildSocProps({ createCanvas, lang = 'en' } = {}) {
  const group = new THREE.Group();
  group.name = 'soc-props';
  group.add(buildPatchTools(createCanvas, lang));
  group.add(buildSentinelServers(createCanvas));
  return group;
}


// --- Spencer's vision render (2026-12-17) --------------------------------
// Bright room, strong blue LED, R2C DATA CENTER wall, Cypher's monitor
// bank, Sentinel's glass server room, Patch's glass lab with defined
// 3D printers, pegboard tools and toolbox. Procedural overlay on the GLB.
export const SOC_VISION = {
  led: '#38bdf8',
  wallDisplay: { title: 'R2C', sub: 'DATA CENTER' },
  monitors: ['map', 'chart', 'code', 'bars', 'shield', 'chart2'],
  printers: ['3D PRINTER 1', '3D PRINTER 2'],
};
const ledStripMat = () => new THREE.MeshBasicMaterial({ color: 0x0ea5e9, toneMapped: false });
function drawMonitor(ctx, w, h, kind) {
  ctx.fillStyle = '#07182e'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(56,189,248,0.35)'; ctx.lineWidth = 2;
  for (let x = 0; x < w; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = '#38bdf8'; ctx.lineWidth = 4;
  if (kind === 'bars') {
    [0.4, 0.7, 0.5, 0.9, 0.6, 0.8].forEach((v, i) => ctx.fillRect(30 + i * 70, h - 30 - v * (h - 70), 42, v * (h - 70)));
  } else if (kind === 'code') {
    for (let i = 0; i < 9; i += 1) ctx.fillRect(28 + (i % 3) * 36, 28 + i * 34, 180 + ((i * 67) % 190), 12);
  } else if (kind === 'shield') {
    ctx.beginPath(); ctx.moveTo(w / 2, 36); ctx.lineTo(w / 2 + 95, 80); ctx.lineTo(w / 2 + 80, h - 70);
    ctx.lineTo(w / 2, h - 28); ctx.lineTo(w / 2 - 80, h - 70); ctx.lineTo(w / 2 - 95, 80); ctx.closePath(); ctx.stroke();
    ctx.font = '800 90px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('✓', w / 2, h / 2 + 34);
  } else if (kind === 'map') {
    for (let i = 0; i < 26; i += 1) { const x = 30 + ((i * 83) % (w - 60)); const y = 30 + ((i * 47) % (h - 60));
      ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(30 + (((i + 5) * 83) % (w - 60)), 30 + (((i + 5) * 47) % (h - 60))); ctx.stroke(); }
  } else {
    ctx.beginPath();
    for (let i = 0; i <= 10; i += 1) { const x = 26 + i * ((w - 52) / 10); const y = h - 40 - ((Math.sin(i * 1.7) * 0.5 + 0.5) * (h - 90) + i * 7);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
    ctx.stroke();
  }
}
export function buildSocVision({ createCanvas, lang = 'en' } = {}) {
  const g = new THREE.Group(); g.name = 'soc-vision';
  const led = ledStripMat();
  // LED strips: glass partition head + sill (H and V), ceiling coves,
  // desk front, bench edge, rack tops — the vision's blue glow lines.
  const strips = new THREE.Group(); strips.name = 'soc-vision-led-strips'; g.add(strips);
  propBox(strips, 'led-h-glass-head', 0, 0.27, 2.88, 7.28, 0.035, 0.035, led);
  propBox(strips, 'led-h-glass-sill', 0, 0.27, 0.09, 7.28, 0.035, 0.03, led);
  propBox(strips, 'led-v-glass-head', 0.63, 2.09, 2.88, 0.035, 3.64, 0.035, led);
  propBox(strips, 'led-v-glass-sill', 0.63, 2.09, 0.09, 0.035, 3.64, 0.03, led);
  propBox(strips, 'led-ceiling-west', -3.58, 0, 2.93, 0.04, 7.8, 0.035, led);
  propBox(strips, 'led-ceiling-east', 3.58, 0, 2.93, 0.04, 7.8, 0.035, led);
  propBox(strips, 'led-ceiling-north', 0, 3.85, 2.93, 7.28, 0.04, 0.035, led);
  propBox(strips, 'led-floor-west', -3.6, -1, 0.025, 0.03, 5.8, 0.025, led);
  propBox(strips, 'led-floor-east', 3.6, 1, 0.025, 0.03, 5.8, 0.025, led);
  propBox(strips, 'led-desk-front', -1.8, -0.5, 0.72, 2.2, 0.025, 0.03, led);
  propBox(strips, 'led-desk-toe', -1.8, -0.48, 0.04, 2.2, 0.025, 0.03, led);
  propBox(strips, 'led-bench-edge', 3.02, 2.4, 0.88, 0.025, 3.0, 0.03, led);
  [-2.65, -2.0, -1.35].forEach((x, i) => propBox(strips, `led-rack-top-${i}`, x, 3.0, 2.08, 0.62, 0.03, 0.035, led));
  // Vertical LED mullions on the glass so the partitions read as glass.
  [-3.64, -1.875, -0.15, 0.63, 1.425, 2.4, 3.64].forEach((x, i) =>
    propBox(strips, `led-h-mullion-${i}`, x, 0.27, 1.5, 0.025, 0.025, 2.8, led));
  [0.27, 1.65, 2.775, 3.91].forEach((y, i) =>
    propBox(strips, `led-v-mullion-${i}`, 0.63, y, 1.5, 0.025, 0.025, 2.8, led));
  // R2C DATA CENTER wall display (west wall, facing east into the room).
  const wallTex = canvasTexture(createCanvas, 1024, 640, (ctx, w, h) => {
    ctx.fillStyle = '#06182e'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(56,189,248,0.5)'; ctx.fillStyle = '#38bdf8'; ctx.lineWidth = 3;
    for (let i = 0; i < 34; i += 1) { const x = 40 + ((i * 97) % (w - 80)); const y = 40 + ((i * 61) % (h - 80));
      ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(40 + (((i + 7) * 97) % (w - 80)), 40 + (((i + 7) * 61) % (h - 80))); ctx.stroke(); }
    ctx.textAlign = 'center'; ctx.fillStyle = '#f0f9ff';
    ctx.font = '900 190px Inter, system-ui, sans-serif'; ctx.fillText('R2C', w / 2, h * 0.46);
    ctx.font = '800 92px Inter, system-ui, sans-serif'; ctx.fillText(translate(lang, 'soc.dataCenter'), w / 2, h * 0.68);
  });
  if (wallTex) {
    const wall = plateMesh(wallTex, 1.5 * ROOM_SCALE, 0.95 * ROOM_SCALE, 'soc-vision-r2c-wall');
    wall.position.copy(P(-3.58, -2.1, 1.55)); wall.rotation.y = Math.PI / 2; g.add(wall);
    propBox(g, 'soc-vision-r2c-frame', -3.61, -2.1, 1.55, 0.04, 1.58, 1.03, MAT.black);
  }
  // Cypher's 6-monitor bank: bright chart/map/code/shield screens.
  const mons = new THREE.Group(); mons.name = 'soc-vision-monitors'; g.add(mons);
  SOC_VISION.monitors.forEach((kind, i) => {
    const col = i % 3; const row = Math.floor(i / 3);
    const x = [-2.42, -1.81, -1.2][col]; const z = [1.03, 1.39][row];
    const tex = canvasTexture(createCanvas, 512, 320, (ctx, w, h) => drawMonitor(ctx, w, h, kind));
    if (!tex) return;
    const m = plateMesh(tex, 0.53 * ROOM_SCALE, 0.3 * ROOM_SCALE, `soc-vision-monitor-${kind}`);
    m.position.copy(P(x, -0.045 - (col === 1 ? 0.02 : 0), z)); mons.add(m);
  });
  // Patch's defined 3D printers: frame, glass window, gantry, print head,
  // glowing part on the bed, filament spool, label.
  const printers = new THREE.Group(); printers.name = 'soc-vision-printers'; g.add(printers);
  SOC_VISION.printers.forEach((label, i) => {
    const y = [1.3, 2.3][i]; const x0 = 3.14;
    const unit = new THREE.Group(); unit.name = `soc-vision-printer-${i + 1}`; printers.add(unit);
    propBox(unit, `printer-${i}-frame-top`, 3.38, y, 1.47, 0.5, 0.52, 0.05, MAT.darkMetal);
    propBox(unit, `printer-${i}-bed`, 3.38, y, 0.97, 0.44, 0.44, 0.04, MAT.black);
    propBox(unit, `printer-${i}-gantry`, 3.3, y, 1.34, 0.04, 0.46, 0.05, MAT.steel);
    propBox(unit, `printer-${i}-head`, 3.3, y - 0.05, 1.27, 0.09, 0.1, 0.1, MAT.orange);
    propCyl(unit, `printer-${i}-nozzle`, [3.3, y - 0.05, 1.22], [3.3, y - 0.05, 1.14], 0.012, MAT.copper);
    const part = new THREE.Mesh(new THREE.BoxGeometry(0.16 * ROOM_SCALE, 0.12 * ROOM_SCALE, 0.16 * ROOM_SCALE),
      ledMat(0x38bdf8));
    part.name = `printer-${i}-part`; part.position.copy(P(3.38, y, 1.05)); unit.add(part);
    propCyl(unit, `printer-${i}-spool`, [3.52, y + 0.18, 1.5], [3.52, y + 0.18, 1.62], 0.07, MAT.teal);
    propTube(unit, `printer-${i}-filament`, [[3.52, y + 0.18, 1.58], [3.4, y + 0.05, 1.45], [3.3, y - 0.05, 1.33]], 0.006, MAT.teal);
    propLabel(unit, `printer-${i}-label`, translate(lang, 'soc.printer', { n: i + 1 }), x0 - 0.02, y, 1.52, 0.4, createCanvas, 'west');
  });
  // Toolbox in the lab foreground (vision: orange/teal by Patch).
  const tb = new THREE.Group(); tb.name = 'soc-vision-toolbox'; g.add(tb);
  propBox(tb, 'toolbox-body', 2.35, 0.72, 0.16, 0.52, 0.3, 0.32, MAT.orange);
  propBox(tb, 'toolbox-lid', 2.35, 0.72, 0.36, 0.54, 0.32, 0.09, MAT.teal);
  propBox(tb, 'toolbox-handle', 2.35, 0.72, 0.46, 0.24, 0.05, 0.05, MAT.black);
  propBox(tb, 'toolbox-latch-a', 2.2, 0.55, 0.32, 0.06, 0.03, 0.1, MAT.steel);
  propBox(tb, 'toolbox-latch-b', 2.5, 0.55, 0.32, 0.06, 0.03, 0.1, MAT.steel);
  // Pegboard: fuller tool rows (coloured handles) like the vision.
  const peg = new THREE.Group(); peg.name = 'soc-vision-pegboard-tools'; g.add(peg);
  [MAT.red, MAT.orange, MAT.blue, MAT.teal, MAT.yellow, MAT.red].forEach((m, i) => {
    const y = 2.72 + i * 0.13;
    propCyl(peg, `peg-tool-handle-${i}`, [3.6, y, 1.68], [3.6, y, 1.55], 0.02, m);
    propCyl(peg, `peg-tool-shaft-${i}`, [3.6, y, 1.55], [3.6, y, 1.4], 0.008, MAT.steel);
  });
  return g;
}

/**
 * Build the whole dressing as one group (scene units): H-wall doorway
 * glass + frames, the three hanging signs, the R2C screen. Returns the
 * group (never null — the glass needs no canvas; a missing canvas only
 * drops the signs/screen).
 */
export function buildSocDressing({ createCanvas, lang = 'en' } = {}) {
  // Since the Blender-built room (soc-room.glb, 2026-11-16) the glass
  // partitions and the R2C wall display are part of the room itself, so
  // the dressing is just the three nameplate signs (canvas textures;
  // skipped headless). makeScreen / glassMaterial stay exported for reuse.
  const group = new THREE.Group();
  group.name = 'soc-dressing';
  for (const sign of [...SOC_DRESSING.signs, ...SOC_DRESSING.equipment]) {
    const built = makeSign(sign, { createCanvas, lang });
    if (built) group.add(built);
  }
  group.add(buildSocProps({ createCanvas, lang }));
  group.add(buildSocVision({ createCanvas, lang }));
  return group;
}
