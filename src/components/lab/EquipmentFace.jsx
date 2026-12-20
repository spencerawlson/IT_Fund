import React from 'react';
import { useVizT } from '../viz/vizI18n';
import './equipmentFace.css';

export const EQUIPMENT_FACES = {
  ups: ['Rack-mounted UPS', 'UPS', ['Battery', 'Load', 'Output']],
  nas: ['Network storage', 'NAS', ['Bay 1', 'Bay 2', 'Bay 3', 'Bay 4']],
  router: ['Enterprise router', 'Router', ['WAN', 'Branch', 'Console']],
  'access-point': ['Wireless access point', 'AP', []],
  'patch-panel': ['Patch panel ? ports B09?B12', 'Patch panel', ['B09', 'B10', 'B11', 'B12']],
  'firewall-3d': ['Firewall appliance', 'Firewall', ['WAN', 'LAN', 'Management']],
};

function activePort(id, port, value) {
  if (id === 'patch-panel') return port === value;
  if (id === 'router') return port === (value === 'Branch interface' ? 'Branch' : 'WAN');
  return false;
}

export default function EquipmentFace({ id, value }) {
  const tr = useVizT();
  const [heading, name, ports] = EQUIPMENT_FACES[id];
  const display = id === 'ups' ? (value === '600 W' ? '600 W · 12 min' : '900 W · 8 min') :
    id === 'access-point' ? tr('Channel {channel}', {channel:value}) : value;
  return <figure className="equipment-view">
    <figcaption>{tr(heading)}</figcaption>
    <div className={'equipment-stage equipment-' + id}>
      <div className="equipment-case">
        <div className="equipment-panel">
          <div className="equipment-display"><strong>{name}</strong><span>{tr(display)}</span></div>
          {ports.length > 0 && <ul className="equipment-ports">
            {ports.map(port => {
              const routed = activePort(id, port, value);
              return <li key={port} data-routed={routed || undefined}>
                <i aria-hidden="true" /><span>{tr(port)}</span>{routed && <small>{tr('Active path')}</small>}
              </li>;
            })}
          </ul>}
        </div>
      </div>
    </div>
  </figure>;
}
