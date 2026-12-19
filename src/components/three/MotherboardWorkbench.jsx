import React, { useRef, useState } from 'react';
import ModelViewer from './ModelViewer';
import '../lab/hardwareWorkbench.css';

export default function MotherboardWorkbench({ build, slots }) {
  const [slot, setSlot] = useState('A2');
  const [installed, setInstalled] = useState(null);
  const [powered, setPowered] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [message, setMessage] = useState('No memory detected. Check the DIMM sockets.');
  const state = useRef({});
  state.current = { slot, installed, powered, exploded };
  const passed = powered && installed === 'A2';
  function runPost() {
    setPowered(true);
    setMessage(installed === 'A2' ? 'POST passed. Firmware reports 16 GB in A2.' :
      installed ? 'Memory configuration error. This board uses A2 for one module.' : 'POST halted. No memory detected.');
  }
  return <section className="hw-workbench" data-preview="motherboard" aria-label="Motherboard workbench">
    <div className="hw-visual">
      <div className="hw-toolbar"><strong>Board inspection</strong><button type="button" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>{exploded ? 'Lower cooler' : 'Lift cooler'}</button></div>
      <div className="hw-board-canvas"><ModelViewer buildScene={scene => build(scene, state)}
        cameraPos={[1, 21, 10]} target={[0,.4,0]} reducedMotion tickUnderReducedMotion background="#e6e9e8"
        onInspect={id => { if (id?.startsWith('DIMM ')) setSlot(id.slice(5)); }} /></div>
    </div>
    <aside className="hw-inspector">
      <small>MEMORY DIAGNOSTICS</small><h3>PC won’t boot</h3>
      <p>Install one 16 GB module and verify the memory count at startup.</p>
      <div className="hw-readout" role="status"><b>{passed ? '● POST passed' : powered ? '● DRAM fault' : '○ Power off'}</b><span>{message}</span></div>
      <label>Memory socket</label><div className="hw-buttons">{slots.map(s => <button key={s} type="button" aria-pressed={s === slot} onClick={() => setSlot(s)}>{s}</button>)}</div>
      <p className="hw-note">Population guide · Use A2 for a single DIMM.</p>
      <button type="button" className="hw-action" onClick={() => {
        if (powered) { setPowered(false); setMessage('Power disconnected. The module can be moved.'); }
        else { setInstalled(slot); setMessage('16 GB module seated in ' + slot + '. Ready for POST.'); }
      }}>{powered ? 'Power down' : 'Seat DIMM in ' + slot}</button>
      <button type="button" onClick={runPost}>Run POST</button>
      <button type="button" onClick={() => {setInstalled(null);setPowered(true);setSlot('A2');setExploded(false);setMessage('No memory detected. Check the DIMM sockets.');}}>Restart exercise</button>
    </aside>
  </section>;
}
