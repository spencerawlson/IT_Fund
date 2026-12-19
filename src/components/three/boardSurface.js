import * as THREE from 'three';

// Printed copper, solder pads and silkscreen share the PCB's local coordinates.
export function boardSurface(scene) {
  const canvas = document.createElement('canvas');
  canvas.width = 1800;
  canvas.height = 1300;
  const g = canvas.getContext('2d');
  g.fillStyle = '#262d2f';
  g.fillRect(0, 0, 1800, 1300);
  let seed = 93;
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let cluster = 0; cluster < 48; cluster++) {
    const x = random() * 1800, y = random() * 1300;
    const length = 40 + random() * 210;
    for (let i = 0; i < 9; i++) {
      const offset = i * 4;
      g.strokeStyle = i % 3 ? '#384345' : '#455053';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(x, y + offset);
      g.lineTo(x + length, y + offset);
      g.lineTo(x + length + 45, y + 45 + offset);
      g.lineTo(x + length + 110, y + 45 + offset);
      g.stroke();
    }
  }
  for (let i = 0; i < 950; i++) {
    const x = random() * 1780, y = random() * 1280;
    g.fillStyle = '#8e9890'; g.fillRect(x, y, 10, 4);
    g.fillStyle = '#39322c'; g.fillRect(x + 2, y, 6, 4);
  }
  function print(text, x, z, size = 18) {
    g.font = '600 ' + size + 'px monospace';
    g.fillStyle = '#e9ece4';
    g.fillText(text, (x + 9) * 100, (z + 6.5) * 100);
  }
  print('ATX   /   D4', -8, -2.5, 44);
  print('MEMORY  CHANNELS', 3, -5.65);
  ['A1','A2','B1','B2'].forEach((s, i) => print(s, 3.24 + i * .95, .25, 25));
  print('PCIEX16_1', -6.9, 1.43); print('PCIEX16_2', -6.9, 2.75);
  print('CR2032', -5.7, 5.65); print('ATX_PWR', 6.05, 5.05);
  print('DRAM', 7.65, -.75); print('SOCKET 01', -2.4, -3.7);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const material = new THREE.MeshStandardMaterial({ map: tex, roughness: .84 });
  material.addEventListener('dispose', () => tex.dispose());
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(18, 13), material);
  surface.rotation.x = -Math.PI / 2;
  surface.position.y = .185;
  scene.add(surface);
}
