import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import WebglFallback from './WebglFallback';
import { useVizT } from '../viz/vizI18n';

export default function ModelViewer({
  buildScene,
  cameraPos = [14, 12, 14],
  target = [0, 0.5, 0],
  // Additive optional props (defaults preserve the original behaviour):
  // background — scene + fog colour; reducedMotion — no auto-rotate and the
  // buildScene tick is never called, so scenes stay static, UNLESS the
  // scene opts back in with tickUnderReducedMotion (the mission SOC: its
  // tick is what makes the robots move and the briefing advance, so
  // freezing it reads as a broken page — reduced motion there only
  // gentles the camera, it never stops the robots); quality 'low' —
  // pixel ratio capped at 1 and shadows off; onRendererFailed — called with
  // the throw when the WebGL renderer cannot be created, in addition to the
  // fallback UI; onInspect — called with an interactive's `id` on click.
  // interactive — false pins the camera and removes ALL pointer
  // interaction (no drag-to-rotate, no scroll-to-zoom, no click-for-info)
  // plus the hint bar: presenter-only scenes (Cypher) pass false; every
  // other viewer keeps the original behaviour.
  // cameraRef — optional ref filled with the live camera object, so a
  // scene whose camera moves (the SOC focus shots) can aim things at it
  // every frame. The camera is created once, so one assignment is enough.
  // fallbackImage — optional image shown in the WebGL-failure fallback
  // (a blueprint sheet for the equipment the scene depicts); without it
  // the fallback is the plain text notice.
  // stage — 'studio' (default): the generic studio rig (fog, ambient /
  // hemisphere / key / fill / rim lights, grid floor, shadow catcher).
  // 'none': none of that — a scene that is its own room (the mission SOC)
  // brings its own lights and floor. exposure — tone-mapping exposure.
  background = '#F8F7FF',
  reducedMotion = false,
  tickUnderReducedMotion = false,
  quality = 'high',
  onRendererFailed,
  onInspect,
  interactive = true,
  cameraRef = null,
  fallbackImage = null,
  stage = 'studio',
  exposure = 1.15,
}) {
  const mountRef = useRef(null);
  const buildRef = useRef(buildScene);
  const tr = useVizT();
  const [info, setInfo] = useState(null);
  const [rendererFailed, setRendererFailed] = useState(false);

  useEffect(() => {
    buildRef.current = buildScene;
  }, [buildScene]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const width = mount.clientWidth || 600;
    const height = mount.clientHeight || 500;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(background);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(...cameraPos);
    if (cameraRef) cameraRef.current = camera;

    let renderer;
    try {
      // The constructor itself can throw (no WebGL); it must sit inside the try
      // or the fallback below is skipped by the very failure it is meant to catch.
      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(quality === 'low' ? 1 : Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = exposure;
      renderer.shadowMap.enabled = quality !== 'low';
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    } catch (err) {
      setRendererFailed(true);
      if (onRendererFailed) onRendererFailed(err);
      return () => {};
    }

    mount.appendChild(renderer.domElement);

    // Image-based lighting: soft environment reflections make the PBR materials read as real metal
    // and plastic instead of flat blocks. A tiny generated room — cheap, big fidelity gain.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    // The studio rig: fog, lights, grid floor and shadow catcher. A scene
    // that is its own room (stage 'none') lights itself instead.
    let ground = null;
    if (stage !== 'none') {
    scene.fog = new THREE.Fog(background, 40, 82);

    // Lights — the environment handles soft ambient, so direct lights shape and rim the model.
    scene.add(new THREE.AmbientLight(0xffffff, 0.22));
    scene.add(new THREE.HemisphereLight(0xbcd0ff, 0xe7e3f2, 0.5));
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(14, 22, 12);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 70;
    key.shadow.camera.left = -24;
    key.shadow.camera.right = 24;
    key.shadow.camera.top = 24;
    key.shadow.camera.bottom = -24;
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.02;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x3b82f6, 0.45);
    fill.position.set(-12, 6, -8);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0x06b6d4, 0.35);
    rim.position.set(0, 4, -15);
    scene.add(rim);

    // Grid floor + a shadow-catching plane so models drop soft contact shadows.
    const grid = new THREE.GridHelper(60, 60, 0xb6a8e0, 0xd9d4ea);
    grid.position.y = -2;
    scene.add(grid);
    ground = new THREE.Mesh(
      new THREE.PlaneGeometry(140, 140),
      new THREE.ShadowMaterial({ opacity: 0.4 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1.98;
    ground.receiveShadow = true;
    scene.add(ground);
    }

    // Controls — only for interactive scenes. A presenter-only scene
    // (interactive={false}) keeps the camera fixed on the target: no
    // OrbitControls at all, so there is nothing to drag, zoom or click.
    let controls = null;
    const stopAuto = () => { if (controls) controls.autoRotate = false; };
    if (interactive) {
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.target.set(...target);
      controls.minDistance = 6;
      controls.maxDistance = 45;
      controls.maxPolarAngle = Math.PI * 0.85;
      controls.autoRotate = !reducedMotion;
      controls.autoRotateSpeed = 0.6;
      renderer.domElement.addEventListener('pointerdown', stopAuto);
    } else {
      camera.lookAt(...target);
    }

    // Build scene — may return an array of interactives, or { parts, tick } where
    // tick(t) is called each animation frame for scene animation.
    const built = buildRef.current(scene, { camera, renderer }) || [];
    let tick = null;
    let interactives = built;
    if (built && !Array.isArray(built)) {
      interactives = built.parts || [];
      tick = built.tick || null;
    }
    // Every built mesh casts and receives shadows; the ground plane only receives.
    // Transparent materials (e.g. VPC subnet floors) don't cast — otherwise they
    // throw solid shadows from see-through objects.
    scene.traverse((obj) => {
      if (obj.isMesh && obj !== ground) {
        const m = obj.material;
        const isTransparent = Array.isArray(m)
          ? m.some((x) => x.transparent && x.opacity < 1)
          : (m.transparent && m.opacity < 1);
        obj.castShadow = !isTransparent;
        obj.receiveShadow = true;
      }
    });

    // Raycaster
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onClick = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const meshes = interactives.map((i) => i.mesh).filter(mesh => mesh.visible);
      const hits = raycaster.intersectObjects(meshes, true);
      if (hits.length > 0) {
        let hitMesh = hits[0].object;
        // resolve to a registered interactive (in case of nested meshes)
        while (hitMesh && !interactives.find((i) => i.mesh === hitMesh)) {
          hitMesh = hitMesh.parent;
        }
        const item = interactives.find((i) => i.mesh === hitMesh);
        if (item) {
          if (onInspect && item.id) onInspect(item.id);
          setInfo({
            label: item.label,
            desc: item.desc,
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            cw: rect.width,
            ch: rect.height,
          });
          return;
        }
      }
      setInfo(null);
    };
    // Click-for-info only exists on interactive scenes; a presenter-only
    // scene never registers the raycast click at all.
    if (interactive) renderer.domElement.addEventListener('click', onClick);

    let frameId;
    let hidden = document.hidden;
    const onVisibility = () => { hidden = document.hidden; };
    document.addEventListener('visibilitychange', onVisibility);
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      // Skip rendering while the tab is hidden — saves GPU/battery; controls
      // and timers resume seamlessly when the tab becomes visible again.
      if (hidden) return;
      const t = clock.getElapsedTime();
      // Reduced motion: the scene stays static — tick (pulses, sweeps)
      // never runs — unless the scene opted back in (tickUnderReducedMotion):
      // a tick that carries the scene's whole activity (robots moving,
      // the briefing advancing) must keep running, and the scene itself
      // gentles its camera instead.
      if (tick && (!reducedMotion || tickUnderReducedMotion)) tick(t);
      if (controls) controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(frameId);
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
      renderer.domElement.removeEventListener('click', onClick);
      renderer.domElement.removeEventListener('pointerdown', stopAuto);
      if (controls) controls.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <div ref={mountRef} className="h-full w-full" />
      {rendererFailed && <WebglFallback image={fallbackImage} />}
      {interactive && info && !rendererFailed && (
        <div
          className="pointer-events-none absolute z-10 max-w-[220px] rounded-lg border border-blue-600/30 bg-white/85 backdrop-blur-xl px-3 py-2 text-xs shadow-xl"
          style={{
            left: Math.min(info.x + 14, info.cw - 230),
            top: Math.min(info.y + 14, info.ch - 70),
          }}
        >
          <p className="font-bold text-blue-700">{tr(info.label)}</p>
          <p className="mt-0.5 leading-relaxed text-ink-2">{tr(info.desc)}</p>
        </div>
      )}
      {interactive && !rendererFailed && (
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-black/10 bg-white/80 px-2 py-1 text-[10px] text-ink-2">
          {tr('Drag to rotate · Scroll to zoom · Click parts for info')}
        </div>
      )}
    </div>
  );
}
