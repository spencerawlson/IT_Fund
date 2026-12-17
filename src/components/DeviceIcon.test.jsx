import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import DeviceIcon, { DeviceGlyph, deviceKindFor, DEVICE_KINDS } from './DeviceIcon';

describe('DeviceIcon', () => {
  it('renders every kind as vector shapes', () => {
    for (const kind of DEVICE_KINDS) {
      const html = renderToString(<DeviceIcon kind={kind} />);
      expect(html).toContain(`data-device-icon="${kind}"`);
      expect(html).toContain('<svg');
    }
  });
  it('infers kinds for future missions', () => {
    expect(deviceKindFor('R2 router')).toBe('router');
    expect(deviceKindFor('SRV database')).toBe('server');
    expect(deviceKindFor('GUEST host')).toBe('pc');
    expect(deviceKindFor('core switch')).toBe('switch');
    expect(deviceKindFor('edge firewall')).toBe('firewall');
  });
  it('glyph embeds inside a diagram svg', () => {
    const html = renderToString(<svg><DeviceGlyph kind="server" /></svg>);
    expect(html).toContain('data-device-icon="server"');
  });
});
