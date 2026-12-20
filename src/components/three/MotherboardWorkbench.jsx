import React, { useState } from 'react';
import * as THREE from 'three';
import EquipmentModel from './EquipmentModel';
import { useVizT } from '../viz/vizI18n';
import '../lab/hardwareWorkbench.css';

export default function MotherboardWorkbench({ slots }) {
  const tr = useVizT();
  const [slot, setSlot] = useState('A2');
  const [installed, setInstalled] = useState(null);
  const [powered, setPowered] = useState(true);
  const [exploded, setExploded] = useState(false);
  // Message stored as [English key, vars] so it follows the UI language.
  const [message, setMessage] = useState(['No memory detected. Check the DIMM sockets.']);
  const passed = powered && installed === 'A2';
  function runPost() {
    setPowered(true);
    setMessage(installed === 'A2' ? ['POST passed. Firmware reports 16 GB in A2.'] :
      installed ? ['Memory configuration error. This board uses A2 for one module.'] : ['POST halted. No memory detected.']);
  }
  return <section className="hw-workbench" data-preview="motherboard" aria-label={tr('Motherboard workbench')}>
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>{tr('Board inspection')}</strong><button type="button" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>{exploded ? tr('Assemble board') : tr('Explode board')}</button></div>
      <EquipmentModel device="motherboard" selectedId={'dimm-' + slot} exploded={exploded}
        lamps={{'dram-diagnostic': powered && !passed ? 'fault' : 'off'}}
        onSelect={id => { if (id.startsWith('dimm-')) setSlot(id.slice(5)); }}
        extra={(group, model, nodes) => {
          let module = group.children[0];
          if (!module) {
            module = new THREE.Mesh(new THREE.BoxGeometry(.09,.6,1),
              new THREE.MeshStandardMaterial({ color:0x245f48, roughness:.6 }));
            group.add(module);
          }
          module.visible = Boolean(installed);
          if (installed) {
            const bounds = new THREE.Box3().setFromObject(nodes.get('dimm-' + installed));
            bounds.getCenter(module.position);
            module.position.y = bounds.max.y + .25;
            module.scale.z = bounds.max.z - bounds.min.z - .12;
          }
        }} />
    </div>
    <aside className="hw-inspector">
      <small>{tr('MEMORY DIAGNOSTICS')}</small><h3>{tr('PC won’t boot')}</h3>
      <p>{tr('Install one 16 GB module and verify the memory count at startup.')}</p>
      <div className="hw-readout" role="status"><b>{passed ? tr('● POST passed') : powered ? tr('● DRAM fault') : tr('○ Power off')}</b><span>{tr(message[0], message[1])}</span></div>
      <label>{tr('Memory socket')}</label><div className="hw-buttons">{slots.map(s => <button key={s} type="button" aria-pressed={s === slot} onClick={() => setSlot(s)}>{s}</button>)}</div>
      <p className="hw-note">{tr('Population guide · Use A2 for a single DIMM.')}</p>
      <button type="button" className="hw-action" onClick={() => {
        if (powered) { setPowered(false); setMessage(['Power disconnected. The module can be moved.']); }
        else { setInstalled(slot); setMessage(['16 GB module seated in {slot}. Ready for POST.', { slot }]); }
      }}>{powered ? tr('Power down') : tr('Seat DIMM in {slot}', { slot })}</button>
      <button type="button" onClick={runPost}>{tr('Run POST')}</button>
      <button type="button" onClick={() => {setInstalled(null);setPowered(true);setSlot('A2');setExploded(false);setMessage(['No memory detected. Check the DIMM sockets.']);}}>{tr('Restart exercise')}</button>
    </aside>
  </section>;
}
