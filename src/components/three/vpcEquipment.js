import * as THREE from 'three';

const metal = new THREE.MeshStandardMaterial({color:0x3a464e, metalness:.35, roughness:.55});
const bezel = new THREE.MeshStandardMaterial({color:0x161f25, roughness:.75});
const screen = new THREE.MeshStandardMaterial({color:0x276077, emissive:0x104359, emissiveIntensity:.4});
const led = new THREE.MeshBasicMaterial({color:0x83f3c1});

function part(group, material, size, position) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material.clone());
  mesh.position.set(...position);
  group.add(mesh);
}

export function dressVpcDevice(mesh, kind) {
  const group = new THREE.Group();
  const endpoint = kind === 'monitor';
  const router = kind === 'router' || kind === 'nat' || kind === 'balancer';
  const width = endpoint ? 2.9 : router ? 2.65 : 2.1;
  const height = endpoint ? 1.8 : router ? .82 : 2.1;
  const depth = endpoint ? .22 : router ? 1.55 : 1.32;
  mesh.geometry.dispose();
  mesh.geometry = new THREE.BoxGeometry(width,height,depth);
  mesh.material.color.copy(metal.color);
  mesh.material.metalness = metal.metalness;
  mesh.material.roughness = metal.roughness;
  mesh.add(group);
  const face = depth / 2;
  if (endpoint) {
    part(group, screen, [2.62,1.48,.06], [0,.02,face]);
    for (let row = 0; row < 3; row++) {
      part(group, led, [1.4-row*.22,.075,.025], [-.35,.45-row*.23,face+.05]);
    }
    part(group, metal, [.24,.6,.22], [0,-1.13,0]);
    part(group, metal, [1.25,.13,.65], [0,-1.41,0]);
    return;
  }

  part(group, bezel, [width-.16,height-.12,.055], [0,0,face]);
  if (router) {
    for (let port=0; port<6; port++) {
      const x = -.98 + port*.37;
      part(group, metal, [.25,.27,.10], [x,-.07,face+.04]);
      part(group, bezel, [.18,.18,.06], [x,-.07,face+.11]);
      part(group, led, [.08,.045,.04], [x,.15,face+.08]);
    }
    if (kind === 'nat') part(group, screen,[1.3,.27,.07],[0,.10,face+.14]);
    if (kind === 'balancer') {
      part(group, metal,[width,.28,depth],[0,.53,0]);
      part(group, bezel,[width-.2,.16,.055],[0,.53,face]);
    }
    return;
  }

  const bays = kind === 'storage' ? 5 : 3;
  for (let bay=0; bay<bays; bay++) {
    const y=.72-bay*1.43/(bays-1);
    part(group,metal,[1.70,.23,.12],[0,y,face+.055]);
    part(group,bezel,[.85,.06,.06],[-.19,y,face+.13]);
    part(group,led,[.09,.09,.06],[.65,y,face+.13]);
  }
}
