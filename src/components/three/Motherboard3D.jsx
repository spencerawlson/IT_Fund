import React from 'react';
import * as THREE from 'three';
import MotherboardWorkbench from './MotherboardWorkbench';
import { boardSurface } from './boardSurface';

function addBox(scene, parts, o) {
  const geo = new THREE.BoxGeometry(o.w, o.h, o.d);
  const mat = new THREE.MeshStandardMaterial({
    color: o.color,
    roughness: o.roughness ?? 0.65,
    metalness: o.metalness ?? 0.15,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(o.x, o.y, o.z);
  if (o.ry) mesh.rotation.y = o.ry;
  scene.add(mesh);
  if (o.label) parts.push({ mesh, id: o.label, label: o.label, desc: o.desc });
  return mesh;
}

function addCyl(scene, parts, o) {
  const geo = new THREE.CylinderGeometry(o.r, o.r, o.h, 18);
  const mat = new THREE.MeshStandardMaterial({
    color: o.color,
    roughness: o.roughness ?? 0.5,
    metalness: o.metalness ?? 0.4,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(o.x, o.y, o.z);
  scene.add(mesh);
  if (o.label) parts.push({ mesh, id: o.label, label: o.label, desc: o.desc });
  return mesh;
}

const DIMMS = ['A1', 'A2', 'B1', 'B2'];

export function buildMotherboard(scene, state) {
  const parts = [];

  const cooler = [];
  const modules = [];
  // PCB
  addBox(scene, parts, {
    w: 18, h: 0.35, d: 13, x: 0, y: 0, z: 0,
    color: 0x242b29, roughness: 0.8, metalness: 0.1,
    label: 'Motherboard (PCB)',
    desc: 'The main circuit board. Every component connects through the copper traces etched into this board.',
  });

  boardSurface(scene);
  // CPU socket
  addBox(scene, parts, {
    w: 4.4, h: 0.35, d: 4.4, x: -0.5, y: 0.35, z: -1,
    color: 0x9a9a9a, metalness: 0.6,
    label: 'CPU Socket',
    desc: 'Holds the processor. The socket\'s pin layout must match the CPU generation.',
  });
  // CPU
  addBox(scene, parts, {
    w: 3.6, h: 0.35, d: 3.6, x: -0.5, y: 0.7, z: -1,
    color: 0x2a2a2a, metalness: 0.7, roughness: 0.3,
    label: 'CPU',
    desc: 'The Central Processing Unit — executes all instructions. Its speed is measured in GHz.',
  });
  const coolerStart = scene.children.length;
  addBox(scene, parts, { w: 4, h: .18, d: 4, x: -.5, y: 1, z: -1, color: 0x969c9d,
    label: 'CPU Heatsink', desc: 'Lift the cooler to inspect the processor and socket.' });
  for (let i = 0; i < 24; i++) {
    addBox(scene, parts, { w: .075, h: .68, d: 3.85, x: -2.38 + i * .164, y: 1.43, z: -1, color: 0x99a0a3, metalness: .8 });
  }
  for (let i = 0; i < 9; i++) {
    const angle = i * Math.PI * 2 / 9;
    const blade = addCyl(scene, parts, { r: .8, h: .095, x: -.5 + Math.sin(angle)*.93, y: 1.93, z: -1 + Math.cos(angle)*.93, color: 0x24292d });
    blade.scale.x = .42; blade.rotation.y = angle + .55;
  }
  addCyl(scene, parts,{r:.52,h:.23,x:-.5,y:1.99,z:-1,color:0x333c41});
  for (const x of [-2.36,1.36]) for (const z of [-2.86,.86]) {
    addCyl(scene,parts,{r:.14,h:.12,x,y:1.82,z,color:0x83878a});
  }
  const shroud = new THREE.Mesh(new THREE.TorusGeometry(1.83,.11,8,64),
    new THREE.MeshStandardMaterial({ color:0x262c30, roughness:.65 }));
  shroud.rotation.x = Math.PI / 2;
  shroud.position.set(-.5,2,-1);
  scene.add(shroud);
  for (const mesh of scene.children.slice(coolerStart)) cooler.push([mesh,mesh.position.y]);

  // Parallel DIMM channels with a keyed contact bed and end latches.
  for (const [i, slot] of DIMMS.entries()) {
    const x = 3.4 + i * 0.95;
    const label = `DIMM ${slot}`;
    const color = i % 2 ? 0x52616e : 0x242b34;
    addBox(scene, parts, { w: 0.49, h: 0.42, d: 4.9, x, y: 0.42, z: -2.7, color, label,
      desc: `Memory socket ${slot}. This trainer specifies A2 for a single module.` });
    addBox(scene, parts, { w: 0.11, h: 0.06, d: 4.45, x, y: 0.65, z: -2.7, color: 0xb18d42 });
    for (const z of [-5.22, -0.18]) {
      addBox(scene, parts, { w: 0.46, h: 0.5, d: 0.32, x, y: 0.49, z, color: 0xb5bdc3 });
    }
    {
      const first = scene.children.length;
      addBox(scene, parts, { w: 0.14, h: 1.1, d: 4.5, x, y: 1.12, z: -2.7,
        color: 0x31774f, label, desc: `16 GB module seated in ${slot}.` });
      for (let chip = 0; chip < 6; chip++) {
        addBox(scene, parts, { w: 0.08, h: 0.47, d: 0.47, x: x + 0.09, y: 1.15,
          z: -4.25 + chip * 0.62, color: 0x252830 });
      }
      modules.push(scene.children.slice(first));
    }
  }
  for (let i = 0; i < 2; i++) {
    const z = 1.85 + i * 1.3;
    addBox(scene, parts, { w: 5.6, h: 0.37, d: 0.4, x: -4.4, y: 0.37, z,
      color: 0x302e33, label: `PCIe slot ${i + 1}`, desc: 'Expansion socket for a compatible add-in card.' });
    addBox(scene, parts, { w: 5.25, h: 0.04, d: 0.08, x: -4.4, y: 0.57, z, color: 0x977f47 });
  }

  // Chipset
  addBox(scene, parts, {
    w: 2, h: 0.3, d: 2, x: 1.5, y: 0.25, z: 3.5,
    color: 0x1a1a1a,
    label: 'Chipset',
    desc: 'Manages data flow between the CPU, RAM, storage, and peripherals.',
  });

  // CMOS battery
  addCyl(scene, parts, {
    r: 0.75, h: 0.4, x: -5, y: 0.4, z: 4.5,
    color: 0xc0c0c0, metalness: 0.9, roughness: 0.2,
    label: 'CMOS Battery',
    desc: 'Powers the RTC and keeps BIOS/UEFI settings when the PC is off.',
  });

  // M.2 slot
  addBox(scene, parts, {
    w: 1, h: 0.12, d: 4.2, x: 2, y: 0.22, z: -5,
    color: 0x0d0d0d,
    label: 'M.2 SSD Slot',
    desc: 'Compact high-speed SSD slot. Supports NVMe — far faster than SATA SSDs.',
  });

  // Capacitors
  // VRM phases sit beside the socket, clear of the memory slots.
  for (let i=0; i<6; i++) {
    const z=-4.55+i*.69;
    addBox(scene,parts,{w:.65,d:.55,h:.4,x:-3.54,y:.39,z,color:0x586164});
    addBox(scene,parts,{w:.42,d:.42,h:.11,x:-4.24,y:.25,z,color:0x252928});
    addCyl(scene,parts,{r:.21,h:.46,x:-2.91,y:.43,z,color:0x3c494f,
      label:'VRM capacitor',desc:'Filters the supply voltage near the processor.'});
    addCyl(scene,parts,{r:.19,h:.025,x:-2.91,y:.67,z,color:0xa1a9a8});
  }
  for (let i=0; i<8; i++) {
    addBox(scene,parts,{w:.11,h:.38,d:1.75,x:.71+i*.22,y:.53,z:3.5,color:0x41494b});
  }
  for (let i=0; i<3; i++) {
    addBox(scene,parts,{w:1.12,h:.42,d:.65,x:4.1+i*1.36,y:.43,z:3.16,color:0x272d30});
    addBox(scene,parts,{w:.85,h:.16,d:.08,x:4.1+i*1.36,y:.47,z:3.49,color:0x151919});
  }
  // I/O shield ports (back edge)
  addBox(scene, parts, {
    w: 1.65, h: 1.2, d: 4.2, x: -8, y: 0.79, z: -3.8,
    color: 0x9ba6aa, metalness: 0.6,
    label: 'I/O Panel',
    desc: 'Rear ports: USB, Ethernet, audio, display outputs. Pre-installed on the board.',
  });
  // small port cutouts: 2 rows x 3
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 3; i++) {
      addBox(scene, parts, { w: 0.06, h: 0.31, d: 0.79, x: -8.84, y: 0.54 + r * 0.53, z: -5.12 + i * 1.17, color: 0x060606 });
    }
  }

  // 24-pin power
  addBox(scene, parts, {
    w: 2.6, h: 0.8, d: 0.5, x: 7, y: 0.6, z: 5.8,
    color: 0x111111,
    label: '24-pin ATX Power',
    desc: 'Main power connector from the PSU to the motherboard.',
  });

  for (const x of [-8.4, 0, 8.4]) for (const z of [-5.8, 5.85]) {
    addCyl(scene, parts, {r:.18,h:.025,x,y:.209,z,color:0xb29c64});
    addCyl(scene, parts, {r:.095,h:.028,x,y:.226,z,color:0x222527});
  }
  for (let row = 0; row < 2; row++) for (let pin = 0; pin < 12; pin++) {
    addBox(scene, parts, { w:.13,h:.03,d:.19,x:5.86+pin*.205,y:1.02,z:5.58+row*.36,color:0x837c66 });
  }
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(.65,.6,5.55)),
    new THREE.LineBasicMaterial({ color: 0x1688ff }));
  scene.add(outline);
  const led = addCyl(scene, parts, {r:.13,h:.08,x:8,y:.26,z:-1.2,color:0xff8c12});
  function update() {
    const { slot, installed, powered, exploded } = state.current;
    outline.position.set(3.4 + DIMMS.indexOf(slot)*.95, .54, -2.7);
    modules.forEach((meshes, i) => meshes.forEach(mesh => { mesh.visible = DIMMS[i] === installed; }));
    for (const [mesh,y] of cooler) mesh.position.y = y + (exploded ? 3.4 : 0);
    led.material.color.setHex(powered && installed !== 'A2' ? 0xff8c12 : 0x26292c);
    led.material.emissive.setHex(powered && installed !== 'A2' ? 0xff7800 : 0);
  }
  update();
  return { parts, tick: update };
}

export default function Motherboard3D() {
  return <MotherboardWorkbench build={buildMotherboard} slots={DIMMS} />;
}
