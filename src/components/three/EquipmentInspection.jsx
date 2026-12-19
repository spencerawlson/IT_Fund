import React from 'react';
import GltfSubject, { labModelUrl } from './GltfSubject';
import { FALLBACK_BLUEPRINT_FOR_SUBJECT } from '@/data/blueprints';

export const EQUIPMENT_MODELS = {
  'rack-server': ['lab-rack-server.glb', '2U rack server', 'Rotate the chassis to compare the front drive bays with the rear connections.'],
  switch: ['lab-switch.glb', 'Ethernet switch', 'Inspect the port bank and rack-mount chassis.'],
  ups: ['lab-ups.glb', 'Rack-mounted UPS', 'Compare the front controls with the rear power connections.'],
  nas: ['lab-nas.glb', 'Network storage', 'Inspect the drive bays and enclosure.'],
  router: ['lab-router.glb', 'Enterprise router', 'Inspect the network interfaces and chassis.'],
  'access-point': ['lab-access-point.glb', 'Wireless access point', 'Rotate the enclosure to examine its shape and mounting surfaces.'],
  'patch-panel': ['lab-patch-panel.glb', 'Patch panel', 'Compare the front jack bank with the rear termination side.'],
  'firewall-3d': ['firewall.glb', 'Firewall appliance', 'Inspect the physical appliance and its interfaces.'],
};

export default function EquipmentInspection({ id }) {
  const [file, label, desc] = EQUIPMENT_MODELS[id];
  return (
    <div>
      <div className="h-[360px] sm:h-[500px]">
        <GltfSubject modelUrl={labModelUrl(file)} cameraPos={[13, 10, 18]} target={[0, 1, 0]}
          label={label} desc={desc} fallbackImage={FALLBACK_BLUEPRINT_FOR_SUBJECT[id]} />
      </div>
      {FALLBACK_BLUEPRINT_FOR_SUBJECT[id] && (
        <a className="mt-3 inline-block text-sm font-semibold underline" href={FALLBACK_BLUEPRINT_FOR_SUBJECT[id]}>
          Open labeled equipment diagram
        </a>
      )}
    </div>
  );
}
