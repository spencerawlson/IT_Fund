import * as THREE from 'three';
import {
  ROOM_SCALE,
  H_PARTITION_Y_M,
  SOC_H_PARTITION_Y_M,
} from '@/components/three/socLayout';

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
    { key: 'cypher', title: 'Cypher', sub: 'AI Learning Agent', x: -0.97, y: -0.51, zM: 0.45, wM: 0.46, hM: 0.15 },
    { key: 'sentinel', title: 'Sentinel', sub: 'Infrastructure & Security', x: -1.02, y: SOC_H_PARTITION_Y_M - 0.03, zM: 2.45, wM: 0.9, hM: 0.28 },
    { key: 'patch', title: 'Patch', sub: 'Lab & Printing (3D / Fabrication)', x: 3.0, y: SOC_H_PARTITION_Y_M - 0.03, zM: 2.45, wM: 0.78, hM: 0.25 },
  ],
  signPlateM: { w: 0.9, h: 0.28 },
  // Equipment labels (Spencer 2026-12-17: "I see some boxes where Patch
  // is but don't know what they represent" — everything identifiable).
  // Small light plates in front of / above each equipment group, facing
  // the cameras (south), positions from build_soc_room.py geometry:
  // Cypher's monitor bank, Sentinel's north-wall racks, Patch's east
  // bench with its two 3D printers, and his pegboard / parts shelf.
  equipment: [
    { key: 'monitoring-desk', title: 'Monitoring desk', sub: 'Live alerts • network map', x: -1.8, y: -0.62, zM: 1.98, wM: 1.15, hM: 0.3 },
    { key: 'server-racks', title: 'Server racks', sub: 'Servers • storage • network gear', x: -2.0, y: 2.82, zM: 2.34, wM: 1.25, hM: 0.32 },
    { key: 'workbench', title: 'Workbench', sub: '3D printers • repairs', x: 3.28, y: 0.78, zM: 1.78, wM: 1.0, hM: 0.3 },
    { key: 'tool-wall', title: 'Tool wall', sub: 'Parts bins • hand tools', x: 3.28, y: 2.58, zM: 2.24, wM: 1.0, hM: 0.3 },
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
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(13,148,136,0.9)';
  ctx.lineWidth = 6 * s;
  ctx.strokeRect(3 * s, 3 * s, w - 6 * s, h - 6 * s);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0f172a';
  ctx.font = `800 ${Math.round(120 * s)}px Inter, system-ui, sans-serif`;
  ctx.fillText(title, w / 2, h * 0.36);
  ctx.fillStyle = '#0f766e';
  ctx.font = `600 ${Math.round(56 * s)}px Inter, system-ui, sans-serif`;
  ctx.fillText(sub, w / 2, h * 0.74);
}

function drawScreen(ctx, w, h) {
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
  ctx.fillText('R2C DATA CENTER', w / 2, h * 0.42);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `600 ${Math.round(48 * s)}px Inter, system-ui, sans-serif`;
  ctx.fillText('OPERATION BROKEN SHIELD  •  LIVE', w / 2, h * 0.68);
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
export function makeSign(sign, { createCanvas } = {}) {
  const texture = canvasTexture(createCanvas, SIGN_CANVAS_W, SIGN_CANVAS_H,
    (ctx, w, h) => drawSign(ctx, w, h, sign.title, sign.sub));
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
export function makeScreen({ createCanvas } = {}) {
  const texture = canvasTexture(createCanvas, SCREEN_CANVAS_W, SCREEN_CANVAS_H, drawScreen);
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
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(13,148,136,0.9)'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0f172a'; ctx.font = '800 58px Inter, system-ui, sans-serif';
    ctx.fillText(text, w / 2, h / 2);
  });
  if (!texture) return null;
  const mesh = plateMesh(texture, wM * ROOM_SCALE, wM * 0.25 * ROOM_SCALE, name);
  mesh.position.copy(P(cx, cy, cz));
  if (facing === 'west') mesh.rotation.y = -Math.PI / 2;
  group.add(mesh);
  return mesh;
}

function buildPatchTools(createCanvas) {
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
    propBox(bins, `parts-bin-${label.toLowerCase()}`, 3.48, y, 1.97, 0.24, 0.2, 0.18, binMats[i]);
    propBox(bins, `parts-bin-opening-${label.toLowerCase()}`, 3.355, y, 2.0, 0.012, 0.16, 0.1, MAT.black);
    propLabel(bins, `parts-bin-label-${label.toLowerCase()}`, label, 3.345, y, 1.93, 0.17, createCanvas, 'west');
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
export function buildSocProps({ createCanvas } = {}) {
  const group = new THREE.Group();
  group.name = 'soc-props';
  group.add(buildPatchTools(createCanvas));
  group.add(buildSentinelServers(createCanvas));
  return group;
}

/**
 * Build the whole dressing as one group (scene units): H-wall doorway
 * glass + frames, the three hanging signs, the R2C screen. Returns the
 * group (never null — the glass needs no canvas; a missing canvas only
 * drops the signs/screen).
 */
export function buildSocDressing({ createCanvas } = {}) {
  // Since the Blender-built room (soc-room.glb, 2026-11-16) the glass
  // partitions and the R2C wall display are part of the room itself, so
  // the dressing is just the three nameplate signs (canvas textures;
  // skipped headless). makeScreen / glassMaterial stay exported for reuse.
  const group = new THREE.Group();
  group.name = 'soc-dressing';
  for (const sign of [...SOC_DRESSING.signs, ...SOC_DRESSING.equipment]) {
    const built = makeSign(sign, { createCanvas });
    if (built) group.add(built);
  }
  group.add(buildSocProps({ createCanvas }));
  return group;
}
