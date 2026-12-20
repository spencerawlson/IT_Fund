import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import ModelViewer from './ModelViewer';
import { useVizT } from '../viz/vizI18n';

const poses = {
  Angle: [14, 12, 19],
  Front: [0, 0.1, 24],
  Rear: [0, 0.1, -24],
  Top: [0, 24, 0.02],
  Internal: [5, 19, 12],
  Exploded: [16, 17, 24],
};

const cover = /^(service-cover|radome|front-door|rear-door|side-panel-)/;
const formatPart = id => id.replaceAll('-', ' ');

export default function EquipmentModel({ device, selectedId, onSelect, lamps, exploded, extra = null, showcase = false, cameraCue }) {
  const tr = useVizT();
  const [asset, setAsset] = useState(null);
  const [error, setError] = useState(false);
  const [view, setView] = useState('Angle');
  const [picked, setPicked] = useState('');
  const camera = useRef(null);
  const url = import.meta.env.BASE_URL + 'models/equipment/' + device;
  const selection = picked || selectedId || '';
  const current = useRef(null);
  current.current = { selection, lamps, orientation: view, view: exploded ? 'Exploded' : view, extra, openRear: showcase && view === 'Rear' && device === 'server-rack' };
  const image = url + '-isometric.png';

  useEffect(() => {
    let active = true;
    const abort = new AbortController();
    setError(false);
    setAsset(null);
    Promise.all([
      fetch(url + '.json', { signal: abort.signal }).then(response => {
        if (!response.ok) throw new Error('Missing equipment manifest');
        return response.json();
      }),
      new GLTFLoader().loadAsync(url + '.glb'),
    ]).then(([manifest, gltf]) => {
      if (active) setAsset({ manifest, model: gltf.scene });
      else dispose(gltf.scene);
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; abort.abort(); };
  }, [url]);

  useEffect(() => {
    if (camera.current) {
      camera.current.position.set(...poses[view]);
      camera.current.lookAt(0, 0, 0);
    }
  }, [view]);

  useEffect(() => { setPicked(''); }, [selectedId]);
  useEffect(() => {
    if (cameraCue) setView(cameraCue.view);
  }, [cameraCue]);

  function pick(id) {
    setPicked(id);
    onSelect?.(id);
  }

  function build(scene) {
    const { model, manifest } = asset;
    const size = new THREE.Box3().setFromObject(model);
    const center = size.getCenter(new THREE.Vector3());
    const dimensions = size.getSize(new THREE.Vector3());
    const scale = 12 / Math.max(dimensions.x, dimensions.y, dimensions.z);
    model.scale.setScalar(scale);
    model.position.copy(center.multiplyScalar(-scale));
    scene.add(model);
    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(-8, 12, 10);
    scene.add(key, new THREE.HemisphereLight(0xf0f6ff,0x62696b,1.2));
    const nodes = new Map();
    model.traverse(obj => {
      if (obj.userData.component_id) nodes.set(obj.userData.component_id, obj);
    });
    const origins = new Map([...nodes].map(([id, node]) => [id, node.position.clone()]));
    const indicators = Object.entries(manifest.indicators).map(([id, definition]) => {
      const mesh = model.getObjectByName(definition.node);
      if (!mesh?.material) return null;
      mesh.material = mesh.material.clone();
      return {id, definition, material:mesh.material, color:mesh.material.color.clone(), glow:mesh.material.emissive?.clone(), intensity:mesh.material.emissiveIntensity};
    }).filter(Boolean);
    const outline = new THREE.BoxHelper(new THREE.Object3D(), 0x28a6ff);
    scene.add(outline);
    const auxiliary = new THREE.Group();
    scene.add(auxiliary);

    let previous;
    let framedAspect;
    let framedView;
    let framedMode;
    const poseMatrix = new THREE.Matrix4();
    const corner = new THREE.Vector3();
    const eye = new THREE.Vector3();
    const normalized = dimensions.multiplyScalar(scale);
    function frameCamera(live) {
      const active = camera.current;
      if (!active || (active.aspect === framedAspect && live.orientation === framedView && live.view === framedMode)) return;
      framedAspect = active.aspect;
      framedView = live.orientation;
      framedMode = live.view;
      eye.set(...poses[live.orientation]);
      poseMatrix.lookAt(eye, new THREE.Vector3(), active.up).invert();
      let horizontal = 0;
      let vertical = 0;
      for (const x of [-1,1]) for (const y of [-1,1]) for (const z of [-1,1]) {
        corner.set(x * normalized.x/2, y * normalized.y/2, z * normalized.z/2).applyMatrix4(poseMatrix);
        horizontal = Math.max(horizontal, Math.abs(corner.x));
        vertical = Math.max(vertical, Math.abs(corner.y));
      }
      const available = Math.tan(THREE.MathUtils.degToRad(active.fov / 2)) * eye.length();
      const margin = live.view === 'Exploded' ? .55 : .78;
      active.zoom = Math.min(2.25, available * active.aspect * margin / horizontal, available * margin / vertical);
      active.updateProjectionMatrix();
    }
    return {
      parts: [...nodes].map(([id, mesh]) => ({ id, mesh, label: tr(formatPart(id)) })),
      tick: () => {
        const live = current.current;
        frameCamera(live);
        if (previous === live) return;
        previous = live;
        for (const [id, node] of nodes) {
          node.visible = (live.view !== 'Internal' || !cover.test(id)) && !(live.openRear && id === 'rear-door');
          node.position.copy(origins.get(id));
          const offset = manifest.exploded_offsets_m[id];
          if (offset && live.view === 'Exploded') {
            node.position.x += offset[0];
            node.position.y += offset[1];
            node.position.z += offset[2];
          }
        }
        for (const {id, definition, material, color, glow, intensity} of indicators) {
          const state = live.lamps?.[id];
          if (state === 'fault' && definition.fault_base_color_linear) {
            material.color.fromArray(definition.fault_base_color_linear);
            material.emissive?.copy(material.color);
            material.emissiveIntensity = definition.fault_emissive_strength;
          } else {
            material.color.copy(color);
            if (state === 'off') material.color.multiplyScalar(.18);
            if (glow) material.emissive.copy(glow);
            material.emissiveIntensity = state === 'off' ? 0 : intensity;
          }
        }
        const focused = nodes.get(live.selection);
        outline.visible = Boolean(focused?.visible);
        if (outline.visible) outline.setFromObject(focused);
        live.extra?.(auxiliary, model, nodes);
      },
    };
  }

  return <section aria-label={tr('Equipment model')} className="min-w-0 rounded-xl border border-slate-300 bg-[#eef2ef]">
    <div className="flex flex-wrap items-center gap-2 border-b border-slate-300 p-3">
      <strong className="mr-auto text-sm">{tr('Equipment model')}</strong>
      {Object.keys(poses).filter(key => !['Internal','Exploded'].includes(key) || Object.keys(asset?.manifest.exploded_offsets_m ?? {}).length).map(key =>
        <button key={key} type="button" className="min-h-11 rounded-md border border-slate-400 bg-white px-2 text-xs aria-pressed:bg-sky-100"
          aria-pressed={view === key} onClick={() => setView(key)}>{tr(key)}</button>)}
    </div>
    <div className={showcase ? 'relative h-[360px] sm:h-[min(60vh,600px)]' : 'relative h-[310px] sm:h-[400px]'}>
      {asset ? <ModelViewer buildScene={build} cameraPos={poses[view]} cameraRef={camera} target={[0,0,0]} background="#e7ebe8"
        reducedMotion tickUnderReducedMotion stage="none" fallbackImage={image} onInspect={pick} /> :
        <><img src={image} alt={tr('Equipment preview')} className="h-full w-full object-contain" />
          <p className="absolute bottom-2 left-2 rounded bg-white px-2 py-1 text-xs" role="status">{tr(error ? '3D model unavailable. Showing the equipment preview.' : 'Loading equipment model')}</p></>}
    </div>
    {asset && <label className="flex flex-wrap items-center gap-2 p-3 text-sm">{tr('Inspect a component')}
      <select value={selection} onChange={event => pick(event.target.value)} className="max-w-full rounded-md border border-slate-400 bg-white p-2">
        <option value="">{tr('Select a component')}</option>
        {asset.manifest.components.map(id => <option key={id} value={id}>{tr(formatPart(id))}</option>)}
      </select>
    </label>}
  </section>;
}

function dispose(model) {
  model.traverse(obj => {
    obj.geometry?.dispose();
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    materials.forEach(material => material?.dispose());
  });
}
