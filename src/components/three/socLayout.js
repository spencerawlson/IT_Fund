import * as THREE from 'three';

// The data-center SOC layout — one big scene, three rooms INSIDE the data
// center Spencer gave us (public/models/datacenter.glb, already in the
// repo, untouched). The data center itself has three rooms; the robots
// stay in it, nowhere else. Every number here was measured from the real
// mesh with Blender (ray-cast sightlines + floor-height map), never
// assumed — see the PR body for the measurements.
//
// Coordinate frames: room facts are in BLENDER metres (x, y horizontal,
// z up) because that is what the mesh analysis used. Scene positions are
// three.js units at ROOM_SCALE (x5): threeX = bx * 5, threeY = bz * 5,
// threeZ = -by * 5 (glTF Y-up). socPositions() and the camera shots are
// already in scene units; the per-room facts stay in metres.

// The room, measured from the real datacenter.glb:
// outer 4.85 x 5.21 m, ceiling 2.70 m. The walkable floor surface is at
// z = 0.17 m (the bbox min is the base below it) — robots and devices
// stand on the floor, so placeDataCenterRoom drops the room so the floor
// sits at y = 0 instead of sinking their feet 0.17 m (the PR #62 scene
// stood them at the bbox min, 0.85 units under the visible floor).
export const ROOM_SCALE = 5.0;
export const ROOM_FLOOR_HEIGHT_M = 0.17;
export const ROOM_BOUNDS_M = { xMin: -2.43, xMax: 2.43, yMin: -2.61, yMax: 2.61, zMax: 2.7 };

// The mission SOC room (public/models/soc-room.glb) since 2026-11-17 is
// BIGGER than the data center above (Spencer: "the room is really too
// small"): the floor plan is 1.5x (7.28 x 7.82 m) and the ceiling 3.0 m.
// Furniture kept its real size and moved outward with the plan, and the
// robots stay 1.70 m, so the rooms finally read as rooms around them.
// assets/blender/soc-room/build_soc_room.py builds exactly these numbers.
// The lesson panel still uses the data center and CYPHER_CHAIR_M.
export const SOC_ROOM_BOUNDS_M = { xMin: -3.64, xMax: 3.64, yMin: -3.91, yMax: 3.91, zMax: 3.0 };
export const SOC_H_PARTITION_Y_M = 0.27;
export const SOC_V_PARTITION_X_M = 0.63;

// The internal partitions (Blender metres): the horizontal wall runs at
// y ≈ +0.18 with wide door gaps, the vertical wall at x ≈ +0.42. The
// room is ONE merged mesh with ONE opaque material, so there is no
// per-partition material to make glass at runtime (and the GLB stays
// untouched) — the see-through between rooms is the wide doorways in
// the partitions, not the panels: every cross-room sightline the
// cameras use passes through a doorway gap, verified by ray-cast
// against the real mesh. The panels themselves read as glass + metal
// frames in the renders; the doorways are what the cameras look through.
export const H_PARTITION_Y_M = 0.18;
export const V_PARTITION_X_M = 0.42;

// The three rooms inside the data center (Blender metres). Spencer's
// assignment: Cypher in the desk/computer room, Patch in the workshop
// (soldering equipment + 3D printer), Sentinel in the server room.
// (The mission SOC's rooms, in the enlarged plan — SOC_ROOM_BOUNDS_M.)
export const ROOMS_M = {
  cypher: { name: 'desk room', xMin: SOC_ROOM_BOUNDS_M.xMin, xMax: SOC_ROOM_BOUNDS_M.xMax, yMin: SOC_ROOM_BOUNDS_M.yMin, yMax: SOC_H_PARTITION_Y_M },
  sentinel: { name: 'server room', xMin: SOC_ROOM_BOUNDS_M.xMin, xMax: SOC_V_PARTITION_X_M, yMin: SOC_H_PARTITION_Y_M, yMax: SOC_ROOM_BOUNDS_M.yMax },
  patch: { name: 'workshop', xMin: SOC_V_PARTITION_X_M, xMax: SOC_ROOM_BOUNDS_M.xMax, yMin: SOC_H_PARTITION_Y_M, yMax: SOC_ROOM_BOUNDS_M.yMax },
};

// Where each robot lives (Blender metres, floor plane). Cypher works
// in front of the south desk and patrols the clear floor north of it
// while he talks; Sentinel works the racks; Patch works the bench.
// Cypher's work spot is 0.7 m north of the desk's north edge (y = -1.7):
// close enough to read as "at his desk", far enough north that the
// WIDE camera sees him over the desk monitors (at y = -1.5 a
// monitor blocked the view — ray-cast proved), and clear of the chair at
// (-1.0, -1.2).
// Spots moved outward 1.5x with the enlarged SOC plan (2026-11-17).
export const ROBOT_SPOTS_M = {
  cypher: {
    // Legacy (Cypher sits at his desk in the SOC): a spot and patrol on
    // the open floor south of his chair, toward the cameras.
    work: { x: -0.6, y: -1.9 },
    patrol: { y: -1.9, xMin: -0.6, xMax: 1.8 },
  },
  sentinel: { work: { x: -0.45, y: 1.5 } },
  patch: { work: { x: 1.8, y: 1.5 } },
};

// Cypher's chair in the desk room (Blender metres, measured from the real
// mesh with a ray-cast height map + renders, never assumed): the seat top
// is ~0.60 m at (-1.05, -1.2), the backrest east of the seat, so the
// chair faces the west desk. The lesson panel seats him on it turned
// south to face the learner — a swivel chair turned toward the visitor —
// at his south desk, head and shoulders above the monitors.
export const CYPHER_CHAIR_M = { x: -1.05, y: -1.2, seatHeightM: 0.60 };

// Cypher's seat in the mission SOC (Blender metres): the same chair,
// shifted 0.15 m west of its centre — still on the seat (0.63 m at
// x -1.2, the seat runs west to x -1.3), and the west shift puts him
// clear of the near monitor (top 1.14 m at x -0.75) that used to cut
// him off — verified in Blender renders. He sits on it, facing south
// (his desk), the whole mission: no patrol, no walk clip, no sliding.
// Since the SOC was enlarged (2026-11-17) its desk + chair group moved
// with the plan (build_soc_room.py: shift(-0.6, +0.09)), so the SOC chair
// is no longer the data center's CYPHER_CHAIR_M (the lesson panel's).
export const SOC_CHAIR_M = { x: CYPHER_CHAIR_M.x - 0.6, y: CYPHER_CHAIR_M.y + 0.09, seatHeightM: 0.60 };
export const CYPHER_SEAT_M = { x: SOC_CHAIR_M.x - 0.15, y: SOC_CHAIR_M.y };

// Facing, as three.js rotationY: the models face +Z (south, toward the
// learner) at 0; west is -PI/2, east is +PI/2.
export const FACING = { south: 0, west: -Math.PI / 2, east: Math.PI / 2, north: Math.PI };
// Working pose: Cypher faces his desk (south), Sentinel faces the racks
// (west), Patch faces the bench (east). Speaking pose: all face south.
export const ROBOT_WORK_FACING = { cypher: FACING.south, sentinel: FACING.west, patch: FACING.east };
// Speaking pose (Spencer, 2026-11-17: "when a robot is talking I need to see
// its face"): on his own briefing turn Sentinel / Patch turns most of the way
// toward his in-room camera, so the face reads: Sentinel with the racks at his
// side, Patch with his bench and printers behind him. He turns back to work
// when the turn ends.
export const ROBOT_SPEAK_FACING = { sentinel: -Math.PI / 3, patch: -Math.PI / 6 };
// How fast a robot turns between its work and speaking poses (damping, 1/s).
export const ROBOT_TURN_DAMP = 3;

// Robot body boxes (facing-aware): the half-width is the shoulder/tread
// span across the facing axis, the half-depth the torso front-to-back
// along it. A square box (half-width on both axes) overstates the body —
// Patch's 1.40 m tread span runs north-south when he faces east, but his
// depth is only ~0.8 m east-west, so a square box flagged his corner as
// blocking R1 when the real body is clear of the sightline.
export const ROBOT_HALF_WIDTH_M = { cypher: 0.49, sentinel: 0.48, patch: 0.70 };
export const ROBOT_HALF_DEPTH_M = { cypher: 0.35, sentinel: 0.35, patch: 0.40 };
export const ROBOT_HEIGHT_M = 1.704;

/** The facing-aware body box of a robot at its work spot, in scene units. */
export function robotWorkBox(key) {
  const spot = spotToScene(ROBOT_SPOTS_M[key].work);
  const facing = ROBOT_WORK_FACING[key];
  const hw = ROBOT_HALF_WIDTH_M[key] * ROOM_SCALE;
  const hd = ROBOT_HALF_DEPTH_M[key] * ROOM_SCALE;
  // Facing south/north the width runs along X; facing east/west along Z.
  const across = Math.abs(Math.sin(facing)) < 0.5 ? hw : hd;
  const along = Math.abs(Math.sin(facing)) < 0.5 ? hd : hw;
  return {
    min: new THREE.Vector3(spot.x - across, 0, spot.z - along),
    max: new THREE.Vector3(spot.x + across, ROBOT_HEIGHT_M * ROOM_SCALE, spot.z + along),
  };
}

// The four mission devices (Blender metres). PC1/GUEST are workstations
// in Cypher's desk room; R1/SRV are in Sentinel's server room. Kept clear
// of the robots' spots and of the camera sightlines to the robots.
export const DEVICE_POSITIONS_M = {
  // Not shown in the SOC since 2026-11-17 (they live in the terminal's 2D
  // topology); kept consistent with the enlarged plan (1.5x) for callers
  // that still pass devices.
  R1: { x: 0.0, y: 3.3 },
  PC1: { x: 3.0, y: -2.25 },
  GUEST: { x: 3.15, y: 0.0 },
  SRV: { x: -2.1, y: 0.825 },
};

/** Device id -> { x, z } on the room floor, in scene units (x5). */
export function socPositions() {
  const out = {};
  for (const [id, p] of Object.entries(DEVICE_POSITIONS_M)) {
    out[id] = { x: p.x * ROOM_SCALE, z: -p.y * ROOM_SCALE };
  }
  return out;
}

/** A robot spot (Blender metres) in scene units at `scale` (default the
 * SOC's ROOM_SCALE; the lesson panel passes 1.0 for the room's real size). */
export function spotToScene(p, scale = ROOM_SCALE) {
  return { x: p.x * scale, z: -p.y * scale };
}

// --- Camera shots (scene units) -------------------------------------------------
// The camera focuses on whoever is talking; otherwise it holds the wide
// "look across" shot of all three rooms. All sightlines were ray-cast
// clear against the real room mesh (heads + chests, plus the cross-room
// sightlines that let each focus shot show another robot working through
// the glass/doorways in the background) AND checked in-frame (the
// earlier south cameras failed that second check: the Sentinel one had
// Cypher's head dead-centre 0.73 m from the lens, hiding Sentinel, and
// the Patch one left Cypher 48° off-axis, out of frame — the ray-cast
// alone only proves the room doesn't block the ray, not that a robot is
// in frame or unobscured). Genuinely different angles per speaker
// (Spencer, 2026-11-14: "everything is just in one angle" — the old
// scene was one steep top-down shot): WIDE looks due north, high and
// far (the establishing look-across); CYPHER is the same due-north
// azimuth but a close low medium shot (a third of WIDE's distance);
// SENTINEL is shot from the south-east (looking north-west); PATCH from
// the south-west (looking north-east). The two north-room shots differ
// by ~51° of azimuth — a pan between them would be the same top-down
// shot nudged, so each has its own camera position, not a shared one.
// Cypher reads larger in the north-room shots because his desk room is
// nearest the south cameras — the natural depth of the look-across
// view, not a mis-focus: he never covers the speaker's head (checked),
// and the speaker is the one the camera is centred on.
// WIDE sits south of the room, high enough to see over the south wall
// AND over the 1.5 m desk monitor bank — the seated Cypher only clears
// the bank from a near, high camera (ray-cast + Blender renders: he
// clears the bank top by ~0.10 m from [0, 19.5, 26]).
// The price is a steeper, more top-down establishing shot (32°) than
// the concept render's level look — the height is what buys the clear
// view over the bank. See the elevation bar in socLayout.test.js.
// 2026-11-17: the plan grew 1.5x, so every shot's floor position and
// target moved 1.5x outward (heights unchanged): same angles, same
// framing logic, in the bigger room.
// 2026-11-17 (Spencer: "the camera needs to be in the room where the robot
// is"): Sentinel's and Patch's shots stand INSIDE their rooms, at eye level
// (1.5 m), aimed at his face. Sentinel's camera is in the server room ~1.65 m
// south-west of him (Blender (-1.7, 0.4)); Patch's in the workshop's south-west
// corner ((0.75, 0.32), ~1.6 m away, looking north-east) so his bench and
// printers are behind him. Both stand just north of the glass (y 0.27). Each speaker
// turns toward his camera (ROBOT_SPEAK_FACING) while he talks.
export const CAMERA_SHOTS = {
  wide: { pos: [2.25, 9, 36], target: [0, 5.5, -6] },
  sentinel: { pos: [-8.5, 7.5, -2], target: [-2.25, 6.9, -7.5] },
  patch: { pos: [3.75, 7.5, -1.6], target: [9, 6.25, -7.5] },
};

// Cypher's shot is fixed at his chair: he sits, he never patrols in
// the SOC, so the camera and its target sit at CYPHER_SEAT_M — a close
// medium over the 1.5 m monitor bank (a south camera at his height
// sees the bank, not him). pos [x, 11, 12] -> target [x, 5, 6] in
// scene units (Blender (x, -2.4, 2.2) -> (x, -1.2, 1.0)).
export function cypherShot() {
  const x = CYPHER_SEAT_M.x * ROOM_SCALE;
  const z = -CYPHER_SEAT_M.y * ROOM_SCALE;
  return { pos: [x + 3.5, 8, z + 11], target: [x + 0.5, 5, z] };
}

export const SPEAKERS = ['wide', 'cypher', 'sentinel', 'patch'];

/** The camera shot for a speaker; Cypher's is fixed at his chair. */
export function shotForSpeaker(speaker) {
  if (speaker === 'cypher') return cypherShot();
  return CAMERA_SHOTS[speaker] || CAMERA_SHOTS.wide;
}

// --- Camera geometry (for the "genuinely different angles" bar) ------------------
// Bearing of a shot's viewing direction, in degrees east of due north
// (north is -z in scene units): WIDE and CYPHER look due north (0°),
// SENTINEL looks north-west (-25°), PATCH north-east (+26°).
export function shotBearing(shot) {
  const dx = shot.target[0] - shot.pos[0];
  const dz = shot.target[2] - shot.pos[2];
  return (Math.atan2(dx, -dz) * 180) / Math.PI;
}

/** Straight-line distance from a shot's camera to its target (scene units). */
export function shotDistance(shot) {
  const dx = shot.target[0] - shot.pos[0];
  const dy = shot.target[1] - shot.pos[1];
  const dz = shot.target[2] - shot.pos[2];
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/** Elevation of a shot's viewing direction above the horizontal, degrees. */
export function shotElevation(shot) {
  const dy = shot.pos[1] - shot.target[1];
  const dh = Math.hypot(shot.target[0] - shot.pos[0], shot.target[2] - shot.pos[2]);
  return (Math.atan2(dy, dh) * 180) / Math.PI;
}

// --- Device showcase ----------------------------------------------------------------
// After the briefing, the opening tours the four mission devices in 3D —
// Spencer's complaint is that the equipment is only clearly visible in
// the 2D view; in 3D the robots dominate and the devices are hard to
// see/identify. Each device gets its own close, low camera (not the
// top-down look-across): the device fills the frame and its label is
// emphasised. Order follows the network path: the workstations, then
// the gateway, then the server. Targets are the device centres
// (y ≈ 2, half the 4-unit footprint); sightlines ray-cast clear against
// the real room mesh, and each device is checked in-frame and large
// (see socLayout.test.js + the Blender renders).
export const SHOWCASE_ORDER = ['PC1', 'GUEST', 'R1', 'SRV'];
// Showcase aim height: between the device top (2.6) and its label (4.2),
// so both fit the frame — at 2.4 SRV's emphasised label top sat 27°
// off-axis, outside the 26° half-FOV; 2.8 puts every label within 23.4°.
export const SHOWCASE_TARGET_Y = 2.8;
export const DEVICE_SHOTS = {
  // Close, low, eye-level cameras inside the rebuilt room (2026-11-16).
  // Targets sit at SHOWCASE_TARGET_Y, between the device (0..SOC_DEVICE_FOOTPRINT)
  // and its label (SOC_DEVICE_LABEL_Y), so device and label both fit the
  // SOC_CAMERA_FOV frame (see the label-framing test in socLayout.test.js).
  // The cameras route around the ROBOTS as well as the room: GUEST is
  // shot from the south-west (Patch is north of it, behind the glass),
  // R1 from inside the server room east of Sentinel, SRV from inside the
  // server room by the glass (from the desk room the monitor wall blocks
  // it), PC1 from the desk room's open floor (Cypher is far to the west).
  // Each camera moved WITH its device in the enlarged plan (2026-11-17):
  // same offset from the device, so the close-up framing is unchanged.
  PC1: { pos: [11, 5, 15.75], target: [15, SHOWCASE_TARGET_Y, 11.25] },
  GUEST: { pos: [11.75, 5, 4], target: [15.75, SHOWCASE_TARGET_Y, 0] },
  R1: { pos: [1.5, 5, -10.5], target: [0, SHOWCASE_TARGET_Y, -16.5] },
  SRV: { pos: [-5.5, 5, -2.375], target: [-10.5, SHOWCASE_TARGET_Y, -4.125] },
};

/** The showcase camera for a device id (falls back to wide). */
export function deviceShot(deviceId) {
  return DEVICE_SHOTS[deviceId] || CAMERA_SHOTS.wide;
}

// --- SOC frame size (tablet bar) ------------------------------------------------------
// The SOC frame is the full-width first row of the mission grid at every
// breakpoint (lg:col-span-2 above lg, single column below it), inside the
// max-w-6xl (1152px) main with px-3 below sm and px-6 at sm+, inside a
// Card with md padding (p-5 below sm, p-6 at sm+). Pure: the frame size
// at a viewport width, in CSS px — the numbers Spencer's tablet photo
// is judged against (the live frame was ~60% of the width in the right
// column; this one is ~90% at tablet widths).
export const SOC_FRAME_ASPECT = 10 / 16;
export function socFrameSize(viewportW) {
  const mainPad = viewportW < 640 ? 24 : 48;
  const contentW = Math.min(viewportW - mainPad, 1152);
  const cardPad = viewportW < 640 ? 40 : 48;
  const w = Math.max(0, contentW - cardPad);
  return { w, h: w * SOC_FRAME_ASPECT };
}

// --- Cypher's patrol -------------------------------------------------------------
// While Cypher speaks he walks his patrol in the desk room: a ping-pong
// along x at a walking pace, facing the learner (south) the whole time.
// Pure: position at elapsed seconds t.
export const PATROL_SPEED_M_S = 0.25;
export function patrolX(t, patrol = ROBOT_SPOTS_M.cypher.patrol) {
  const span = patrol.xMax - patrol.xMin;
  const phase = ((t * PATROL_SPEED_M_S) / span) % 2;
  if (phase < 0) return patrol.xMin;
  if (phase < 1) return patrol.xMin + phase * span;
  return patrol.xMax - (phase - 1) * span;
}

// --- Ambient work ----------------------------------------------------------------
// The robots who are not speaking keep working in their rooms. Pure
// scheduler: which clip a robot should be playing at elapsed seconds t.
// Sentinel touches/checks the racks (a point one-shot every 12 s, idle
// between); Patch works the bench (a thinking loop in 4 s stretches of
// every 14 s, idle between). The caller plays the returned clip every
// frame — play() is idempotent while the clip is already current, and the
// one-shot returns to idle through the mixer's finished handler.
// While a robot speaks he keeps working (Spencer: "he's always touching
// stuff -- he should be touching stuff while talking"): the talk loop, with a
// reach toward his racks / bench (the point clip) every few seconds.
export function talkingClipFor(robot, elapsedS) {
  if (robot === 'sentinel') return elapsedS % 7 < 1.6 ? 'point' : 'talk';
  if (robot === 'patch') return elapsedS % 8 < 1.8 ? 'point' : 'talk';
  return 'talk';
}

export function ambientClipFor(robot, elapsedS) {
  if (robot === 'sentinel') {
    return elapsedS % 12 < 1.5 ? 'point' : 'idle';
  }
  if (robot === 'patch') {
    return elapsedS % 14 < 4 ? 'thinking' : 'idle';
  }
  return 'idle';
}

// --- Room placement ---------------------------------------------------------------
/**
 * Stand the data-center room on y = 0 (its FLOOR, not its bbox min),
 * centred on the origin, at `scale`. The GLB's own frame is metres; the
 * SOC uses ROOM_SCALE, the lesson panel uses 1.0.
 */
export function placeDataCenterRoom(room, scale) {
  const box = new THREE.Box3().setFromObject(room);
  const center = new THREE.Vector3();
  box.getCenter(center);
  room.scale.setScalar(scale);
  room.position.set(
    -center.x * scale,
    -ROOM_FLOOR_HEIGHT_M * scale,
    -center.z * scale,
  );
  return room;
}

/**
 * Stand the rebuilt SOC room (public/models/soc-room.glb) in the scene. It
 * is authored in the same frame socLayout measures in — Blender metres,
 * centred on the origin, floor top at 0 — so placing it is just the scale.
 */
export function placeSocRoom(room, scale) {
  room.scale.setScalar(scale);
  room.position.set(0, 0, 0);
  return room;
}

// Vertical field of view of the SOC camera (degrees). The rebuilt room is
// shot from eye level inside it, which needs a wider lens than the
// studio viewers' 42°.
export const SOC_CAMERA_FOV = 52;

// The lab devices (PC1, GUEST, R1, SRV): their size in scene units
// (longest side; 2.6 = 0.52 m, a real desktop tower) and the height of
// their label sprites' centre. MissionSocScene and the showcase shots
// both read these, so the camera math and the scene never drift.
export const SOC_DEVICE_FOOTPRINT = 2.6;
export const SOC_DEVICE_LABEL_Y = SOC_DEVICE_FOOTPRINT + 1.6;

// The aspect the SOC shots are framed for (the 16:10 video card / desktop).
export const SOC_DESIGN_ASPECT = 16 / 10;
// Widest vertical lens allowed on narrow (portrait) frames.
export const SOC_MAX_FOV = 80;

/**
 * Vertical FOV for a frame of `aspect` (width / height). At the design
 * aspect or wider it is SOC_CAMERA_FOV. Narrower frames (a phone in
 * portrait) widen the vertical lens so the shots keep the HORIZONTAL
 * coverage they were framed with — otherwise a tall frame sees only a
 * thin slice of the room — capped at SOC_MAX_FOV to limit distortion.
 */
export function socFovForAspect(aspect) {
  if (!(aspect > 0) || aspect >= SOC_DESIGN_ASPECT) return SOC_CAMERA_FOV;
  const halfH = Math.tan(((SOC_CAMERA_FOV / 2) * Math.PI) / 180) * (SOC_DESIGN_ASPECT / aspect);
  return Math.min(SOC_MAX_FOV, (2 * Math.atan(halfH) * 180) / Math.PI);
}

/**
 * Portrait pull-back: the FOV cap (SOC_MAX_FOV) means a phone-portrait
 * frame (~0.46) keeps only about half the horizontal coverage the shots
 * were framed with — the R2C DATA CENTER wall (west wall) and Patch's
 * bench cropped off the sides. Widening the lens further would distort,
 * so instead dolly the camera back along its own axis by the missing
 * horizontal-coverage ratio (capped), restoring the framed width.
 * Landscape/design aspects return the shot untouched.
 */
export function socShotForAspect(shot, aspect) {
  if (!(aspect > 0) || aspect >= SOC_DESIGN_ASPECT) return shot;
  const designHalfH = Math.tan(((SOC_CAMERA_FOV / 2) * Math.PI) / 180) * SOC_DESIGN_ASPECT;
  const halfH = Math.tan((socFovForAspect(aspect) / 2) * Math.PI / 180) * aspect;
  const pull = Math.min(2.2, Math.max(1, designHalfH / halfH));
  if (pull <= 1.01) return shot;
  const [px, py, pz] = shot.pos; const [tx, ty, tz] = shot.target;
  return {
    pos: [tx + (px - tx) * pull, ty + (py - ty) * (1 + (pull - 1) * 0.5), tz + (pz - tz) * pull],
    target: [tx, ty, tz],
  };
}

// Device tags during the equipment tour: drawn at a large font so they stay
// crisp close up, shown at a modest size, and NOT enlarged for the device on
// camera — the caption bar under the 3D view already names it.
export const SOC_DEVICE_LABEL = { height: 0.8, fontSize: 96 };
export const SOC_SHOWCASE_LABEL_SCALE = 1;
