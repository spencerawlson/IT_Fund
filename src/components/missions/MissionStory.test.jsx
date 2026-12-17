import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import MissionStory, { storyDevices } from './MissionStory';

describe('MissionStory — same format every mission', () => {
  it('vector devices from targets, analyst first', () => {
    const d = storyDevices([{ hostname: 'target.lab', role: 'Web server' }]);
    expect(d.map((x) => x.kind)).toEqual(['pc', 'server']);
  });
  it('fallback topology for generated missions', () => {
    const html = renderToString(<MissionStory title="Docker" />);
    expect(html).toContain('data-mission-story');
    expect(html).toContain('data-device-icon="router"');
    expect(html).toContain('Incident detected');
  });
});
