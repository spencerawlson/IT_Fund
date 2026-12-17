import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { MissionBrief } from './Mission';

const mission = { callsign: 'OPERATION BROKEN SHIELD', brief: ['Line one exact.', 'Line two exact.'] };
const voice = { play: async () => '', stop() {}, pause() {}, resume() {}, unlock() {}, playing: false, paused: false, loading: false, needsGesture: false, error: '', muted: false, setMuted() {}, volume: 0.9, setVolume() {} };

describe('MissionBrief — Cypher reads the transmission', () => {
  it('shows exact Cypher head + verbatim lines, no terminal transmission block', () => {
    const html = renderToString(<MissionBrief mission={mission} voice={voice} voiceRef={{ current: { talking: false, level: 0 } }} />);
    expect(html).toContain('cypher-face-happy.png');
    expect(html).toContain('Line one exact.');
    expect(html).toContain('Line two exact.');
    expect(html).toContain('Hear Cypher');
    expect(html).toContain('Replay');
    expect(html).not.toContain('INCOMING TRANSMISSION');
  });
});
