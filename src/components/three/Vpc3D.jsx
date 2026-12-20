import React, { useRef, useState } from 'react';
import * as THREE from 'three';
import ModelViewer from './ModelViewer';
import { dressVpcDevice } from './vpcEquipment';
import { addLabel } from './labels';
import { useVizT } from '../viz/vizI18n';
import { useLanguage } from '@/i18n/LanguageContext';
import '../lab/hardwareWorkbench.css';

// Scene builders also run via deviceModels (no tr supplied there): fall back
// to English with {placeholder} substitution, exactly as before.
const identityT = (s, vars) => (vars
  ? Object.entries(vars).reduce((a, [k, v]) => a.split(`{${k}}`).join(String(v)), s)
  : s);
const pickT = (opts) => (typeof opts === 'function' ? opts : (opts?.tr ?? identityT));

function addBox(scene, parts, o) {
  const geo = new THREE.BoxGeometry(o.w, o.h, o.d);
  const mat = new THREE.MeshStandardMaterial({
    color: o.color,
    roughness: o.roughness ?? 0.6,
    metalness: o.metalness ?? 0.3,
    transparent: o.opacity !== undefined,
    opacity: o.opacity ?? 1,
    emissive: o.emissive ?? 0x000000,
    emissiveIntensity: o.emissiveIntensity ?? 0,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(o.x, o.y, o.z);
  scene.add(mesh);
  if (o.label) parts.push({ mesh, label: o.label, desc: o.desc });
  return mesh;
}

function addCyl(scene, parts, o) {
  const geo = new THREE.CylinderGeometry(o.r, o.r, o.h, 24);
  const mat = new THREE.MeshStandardMaterial({
    color: o.color,
    roughness: o.roughness ?? 0.5,
    metalness: o.metalness ?? 0.4,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(o.x, o.y, o.z);
  scene.add(mesh);
  if (o.label) parts.push({ mesh, label: o.label, desc: o.desc });
  return mesh;
}

function addEdges(scene, o) {
  const geo = new THREE.BoxGeometry(o.w, o.h, o.d);
  const edges = new THREE.EdgesGeometry(geo);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: o.color ?? 0x3b82f6, transparent: true, opacity: o.opacity ?? 0.5 })
  );
  line.position.set(o.x, o.y, o.z);
  scene.add(line);
}

function addLine(scene, a, b, color = 0x475569, radius = .07) {
  // Solid cylinder link — readable at any zoom, unlike a 1px Line.
  const start = new THREE.Vector3(a[0], a[1], a[2]);
  const end = new THREE.Vector3(b[0], b[1], b[2]);
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, 10);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.4,
    metalness: 0.2,
    emissive: color,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.85,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(start).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  scene.add(mesh);
  return mesh;
}

export function buildVpc(scene, opts) {
  const tr = pickT(opts);
  const parts = [];
  const workbench = opts?.workbench;
  const natX = workbench ? -2.4 : 0;

  // VPC boundary (wireframe only — visual, not clickable)
  addEdges(scene, { w: 26, h: 9, d: 16, x: 0, y: 2, z: 0, color: 0x6366f1, opacity: 0.45 });

  // Legacy VPC marker used by the topology device model.
  if (!workbench) addBox(scene, parts, {
    w: 2.4, h: 1, d: 1, x: -12, y: 6.6, z: -7.5,
    color: 0x312e81, emissive: 0x4338ca, emissiveIntensity: 0.4,
    label: tr('VPC (Virtual Private Cloud)'),
    desc: tr('Your isolated virtual network in the cloud. You define IP ranges, subnets, route tables, and gateways. Resources inside are private by default.'),
  });

  // Public subnet floor
  addBox(scene, parts, {
    w: 12, h: 0.4, d: 14, x: -6.5, y: 0, z: 0,
    color: 0x064e3b, opacity: 0.85, metalness: 0.2,
    label: tr('Public Subnet'),
    desc: tr('A subnet with a route to the internet via the Internet Gateway. Resources here (load balancers, web servers) can have public IPs.'),
  });
  // Private subnet floor
  addBox(scene, parts, {
    w: 12, h: 0.4, d: 14, x: 6.5, y: 0, z: 0,
    color: 0x1e3a8a, opacity: 0.85, metalness: 0.2,
    label: tr('Private Subnet'),
    desc: tr('No direct internet route. Databases and app servers live here, reachable only through the load balancer or a NAT gateway for outbound traffic.'),
  });

  // Internet Gateway
  addBox(scene, parts, {
    w: 2.4, h: 2.4, d: 2.4, x: -12.8, y: 2.6, z: 0,
    color: 0xf59e0b, metalness: 0.5, emissive: 0xb45309, emissiveIntensity: 0.3,
    label: tr('Internet Gateway'),
    desc: tr('Connects the VPC to the public internet. It allows public-subnet resources to send and receive traffic to and from the outside world.'),
  });

  // Load Balancer (in public subnet)
  addBox(scene, parts, {
    w: 2.6, h: 2.6, d: 2.6, x: -6.5, y: 2.7, z: 0,
    color: 0x4f46e5, metalness: 0.4, emissive: 0x4338ca, emissiveIntensity: 0.45,
    label: tr('Load Balancer'),
    desc: tr('Distributes incoming internet traffic across multiple targets. It lives in the public subnet and forwards requests to app servers in the private subnet.'),
  });

  // Web server (public subnet)
  addBox(scene, parts, {
    w: 2.2, h: 2.2, d: 2.2, x: -6.5, y: 2.6, z: 5,
    color: 0x0ea5e9, metalness: 0.4,
    label: tr('Web Server'),
    desc: tr('A public-facing instance in the public subnet. Can be reached directly from the internet for static content or APIs.'),
  });

  // NAT Gateway (between subnets)
  addBox(scene, parts, {
    w: 2.2, h: 2.2, d: 2.2, x: natX, y: 2.6, z: 0,
    color: 0x14b8a6, metalness: 0.4, emissive: 0x0d9488, emissiveIntensity: 0.3,
    label: tr('NAT Gateway'),
    desc: tr('Lets private-subnet instances reach the internet for updates/API calls while staying unreachable from inbound connections. Outbound only.'),
  });

  // App servers (private subnet)
  addBox(scene, parts, {
    w: 2.2, h: 2.2, d: 2.2, x: 4.5, y: 2.6, z: -4,
    color: 0x2563eb, metalness: 0.4,
    label: tr('App Server'),
    desc: tr('Application instance in the private subnet. It processes business logic and is reachable only via the load balancer — never directly from the internet.'),
  });
  addBox(scene, parts, {
    w: 2.2, h: 2.2, d: 2.2, x: 4.5, y: 2.6, z: 4,
    color: 0x2563eb, metalness: 0.4,
  });

  // Database (private subnet)
  addCyl(scene, parts, {
    r: 1.4, h: 2.8, x: 9.8, y: 2.6, z: 0,
    color: 0x7c3aed, metalness: 0.5,
    label: tr('Database'),
    desc: tr('Managed database in the private subnet. Only the app servers can reach it — no internet exposure, keeping data secure.'),
  });

  // Connectivity lines
  addLine(scene, [-12.8, 2.6, 0], [-6.5, 2.7, 0], 0xf59e0b);          // IGW → LB
  addLine(scene, [-6.5, 2.7, 0], [-6.5, 2.6, 5], 0x38bdf8);           // LB → Web
  addLine(scene, [-6.5, 2.7, 0], [4.5, 2.6, -4], 0x818cf8);           // LB → App1
  addLine(scene, [-6.5, 2.7, 0], [4.5, 2.6, 4], 0x818cf8);            // LB → App2
  const appToNat = addLine(scene, [natX, 2.6, 0], [4.5, 2.6, -4], 0x2dd4bf, workbench ? .24 : .07);              // NAT → App1
  const secondAppToNat = addLine(scene, [natX, 2.6, 0], [4.5, 2.6, 4], 0x2dd4bf);               // NAT → App2
  addLine(scene, [4.5, 2.6, -4], [9.8, 2.6, 0], 0xa78bfa);            // App1 → DB
  addLine(scene, [4.5, 2.6, 4], [9.8, 2.6, 0], 0xa78bfa);             // App2 → DB

  // Floating annotations
  addLabel(scene, 'VPC', 0, 8.2, -7.5, { height: 1.1 });
  addLabel(scene, tr('Internet Gateway'), -12.8, 4.6, 0);
  addLabel(scene, tr('Load Balancer'), -6.5, 4.7, 0);
  addLabel(scene, tr('Web Server'), -6.5, 4.6, 5);
  addLabel(scene, tr('NAT Gateway'), natX, 4.6, 0);
  addLabel(scene, tr('App Servers'), 4.5, 4.6, 0);
  addLabel(scene, tr('Database'), 9.8, 4.9, 0);
  addLabel(scene, tr('Public Subnet'), -6.5, 1.1, -6.2, { height: 0.75 });
  addLabel(scene, tr('Private Subnet'), 6.5, 1.1, -6.2, { height: 0.75 });

  if (!workbench) return parts;
  secondAppToNat.visible = false;
  const outbound = [
    appToNat,
    addLine(scene, [natX, 2.6, 0], [natX, 2.6, -4], 0x168d70, .24),
    addLine(scene, [natX, 2.6, -4], [-12.8, 2.6, -4], 0x168d70, .24),
    addLine(scene, [-12.8, 2.6, -4], [-12.8, 2.6, 0], 0x168d70, .24),
    addLine(scene, [-12.8, 2.6, 0], [-17, 2.6, 0], 0x168d70, .24),
  ];
  addCyl(scene, parts, {
    r: 1.15, h: 1.5, x: -17, y: 2.6, z: 0, color: 0x647b82,
    label: tr('Internet endpoint'), desc: tr('The update server used for the outbound connection test.'),
  });
  addLabel(scene, tr('Internet endpoint'), -17, 4.6, 0);
  const equipment = {
    'Internet Gateway': 'router', 'NAT Gateway': 'nat', 'Load Balancer': 'balancer',
    'App Server': 'server', 'Web Server': 'server', 'Database': 'storage', 'Internet endpoint': 'monitor',
  };
  const secondApp = scene.children.find(object => object.isMesh && object.position.x === 4.5 && object.position.z === 4);
  if (secondApp) dressVpcDevice(secondApp, 'server');
  for (const part of parts) {
    const entry = Object.entries(equipment).find(([label]) => tr(label) === part.label);
    if (entry) dressVpcDevice(part.mesh, entry[1]);
  }
  const blocker = new THREE.Mesh(new THREE.OctahedronGeometry(.55), new THREE.MeshBasicMaterial({ color: 0xff4d4d }));
  blocker.position.set(3.2, 2.6, -3.25);
  scene.add(blocker);
  const marker = new THREE.Mesh(new THREE.SphereGeometry(.34, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe178 }));
  scene.add(marker);
  const route = new THREE.CatmullRomCurve3([
    new THREE.Vector3(4.5, 2.65, -4), new THREE.Vector3(natX, 2.65, 0),
    new THREE.Vector3(natX, 2.65, -4), new THREE.Vector3(-12.8, 2.65, -4),
    new THREE.Vector3(-12.8, 2.65, 0), new THREE.Vector3(-17, 2.65, 0),
  ], false, 'catmullrom', 0);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  for (const part of parts) part.id = part.label;
  function tick(time) {
    const { installed, result, selected } = workbench.current;
    blocker.visible = result === 'dropped' || result === 'private-source';
    outbound.forEach((link, i) => {
      link.visible = result === 'reachable' || (installed && i === 0);
      link.material.color.setHex(result === 'reachable' ? 0x12d594 : 0x677e84);
      link.material.emissive.copy(link.material.color);
      link.material.opacity = result === 'reachable' ? 1 : .45;
    });
    marker.visible = result === 'reachable' && !reducedMotion.matches;
    if (marker.visible) route.getPoint(1 - Math.abs(1 - (time % 8) / 4), marker.position);
    for (const part of parts) {
      part.mesh.material.emissive?.setHex(part.id === selected ? 0x1c6ba6 : 0x000000);
      part.mesh.material.emissiveIntensity = .45;
    }
  }
  tick(0);
  return { parts, tick };
}

const nodes = ['App Server', 'Private Subnet', 'NAT Gateway', 'Public Subnet', 'Internet Gateway', 'Internet endpoint'];
const details = {
  'App Server': '10.0.2.10 · The private instance needs to reach an update server.',
  'Private Subnet': '10.0.2.0/24 · Its route table decides where non-local traffic goes.',
  'NAT Gateway': 'Public subnet · Translates outbound connections from the private subnet.',
  'Public Subnet': '10.0.1.0/24 · Its default route already points to the internet gateway.',
  'Internet Gateway': 'Connects this VPC to the internet.',
  'Internet endpoint': 'Receives the outbound connection after the NAT gateway translates it.',
};

export default function Vpc3D() {
  const tr = useVizT();
  const { lang } = useLanguage();
  const [selected, setSelected] = useState('App Server');
  const [nextHop, setNextHop] = useState('none');
  const installed = nextHop === 'nat';
  const [result, setResult] = useState(null);
  const workbench = useRef(null);
  workbench.current = { installed, result, selected: tr(selected) };

  return <section className="hw-workbench" aria-label={tr('Virtual network workbench')}>
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>{tr('Virtual network')}</strong><span>10.0.0.0/16</span></div>
      <div className="hw-board-canvas relative">
        {result && <div className={'pointer-events-none absolute left-3 top-3 z-10 rounded-md px-3 py-2 text-sm font-semibold text-white ' +
          (result === 'reachable' ? 'bg-[#11634d]' : 'bg-[#a43333]')}>
          {tr(result === 'reachable' ? 'Route active: connection verified' : 'Traffic stopped: outbound test failed')}
        </div>}
        <ModelViewer key={lang} buildScene={(scene) => buildVpc(scene, { tr, workbench })}
          cameraPos={[1, 35, 35]} target={[-3, 2, 0]} background="#e6e9e8" reducedMotion tickUnderReducedMotion
          onInspect={label => {
            const node = nodes.find(name => tr(name) === label);
            if (node) setSelected(node);
          }} />
      </div>
    </div>
    <aside className="hw-inspector">
      <h3>{tr('Restore outbound access')}</h3>
      <p>{tr('The private app server cannot reach its update service. Inspect the subnet route and test a repair.')}</p>
      <label className="grid gap-2">{tr('Inspect a component')}
        <select value={selected} onChange={event => setSelected(event.target.value)}>
          {nodes.map(node => <option key={node} value={node}>{tr(node)}</option>)}
        </select>
      </label>
      <p>{tr(details[selected])}</p>
      <div className="hw-readout" role="status">
        <b>{tr('Private route table')}</b>
        <span>10.0.0.0/16 → {tr('Local')}</span>
        <span>{nextHop === 'none' ? tr('No default route') : '0.0.0.0/0 → ' + tr(installed ? 'NAT Gateway' : 'Internet Gateway')}</span>
        {result && <b>{tr(result === 'reachable' ? 'Connection verified' : result === 'private-source' ? 'Dropped: the instance has no public address' : 'Dropped: no route to the endpoint')}</b>}
        {result === 'reachable' && <><span>{tr('Matched 0.0.0.0/0. NAT translates the source for the outbound connection.')}</span>
          <span>{tr('The reply returns through NAT to the private app server.')}</span></>}
      </div>
      <label className="grid gap-2">{tr('Default route next hop')}
        <select value={nextHop} onChange={event => { setNextHop(event.target.value); setResult(null); }}>
          <option value="none">{tr('No default route')}</option>
          <option value="gateway">{tr('Internet Gateway')}</option>
          <option value="nat">{tr('NAT Gateway')}</option>
        </select>
      </label>
      <button type="button" className="hw-action" onClick={() => setResult(installed ? 'reachable' : nextHop === 'gateway' ? 'private-source' : 'dropped')}>
        {tr('Test outbound connection')}
      </button>
      <button type="button" onClick={() => { setNextHop('none'); setResult(null); setSelected('App Server'); }}>
        {tr('Reset')}
      </button>
    </aside>
  </section>;
}
