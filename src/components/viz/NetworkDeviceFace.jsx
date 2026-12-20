import React from 'react';
import { useVizT } from './vizI18n';
import './networkDeviceFace.css';

export function NetworkDeviceFace({ kind, ports, indicators, display }) {
  const tr = useVizT();
  return (
    <figure className="network-device-stage" aria-label={tr(kind)}>
      <div className="network-device-chassis">
        <span className="network-device-ear" aria-hidden="true" />
        <div className="network-device-bezel">
          <div className="network-device-vents" aria-hidden="true" />
          <div className="network-device-title"><strong>{tr(kind)}</strong><span>{display}</span></div>
          <ul className="network-device-ports">
            {ports.map(port => {
              const state = indicators[port.id];
              return <li key={port.id} data-state={state}>
                <i className="network-device-jack" aria-hidden="true" />
                <span>{port.id}</span><span>{tr(port.label)}</span>
                {state && <b>{tr(state)}</b>}
              </li>;
            })}
          </ul>
        </div>
        <span className="network-device-ear" aria-hidden="true" />
      </div>
    </figure>
  );
}

export function AccessPointFace({ channel, overlap }) {
  const tr = useVizT();
  return (
    <figure className="network-device-stage network-ap-stage" aria-label={tr('Local access point')}>
      <div className="network-ap-device" data-overlap={overlap}>
        <span className="network-ap-led" aria-hidden="true" />
        <span className="network-ap-mark" aria-hidden="true">AP 2</span>
      </div>
      <figcaption>
        <strong>{tr('Ceiling-mounted access point')}</strong>
        <span>2.4 GHz · {tr('Local channel')} {channel}</span>
        <b>{tr(overlap ? 'Overlap' : 'Separate')}</b>
      </figcaption>
    </figure>
  );
}
