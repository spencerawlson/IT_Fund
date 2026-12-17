import React from 'react';
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { MissionBrief } from './Mission';
import { MISSIONS } from '@/data/missions';
import { briefingAudioUrl } from '@/data/briefingAudio';

const mission = { callsign: 'OPERATION BROKEN SHIELD', brief: ['Line one exact.'], summary: 'Summary exact.' };
const voice = { play: async () => '', stop() {}, pause() {}, resume() {}, unlock() {}, playing: false, paused: false, loading: false, needsGesture: false, error: '', muted: false, setMuted() {}, volume: 0.9, setVolume() {} };

describe('MissionBrief — just Cypher head, spoken summary', () => {
  it('shows only the head + icon controls, no visible text', () => {
    const html = renderToString(<MissionBrief mission={mission} voice={voice} voiceRef={{ current: { talking: false, level: 0 } }} />);
    expect(html).toContain('cypher-face-happy.png');
    expect(html).toContain('aria-label="Hear Cypher sum up the mission"');
    expect(html).not.toContain('OPERATION BROKEN SHIELD');
    expect(html).not.toContain('Line one exact.');
    expect(html).not.toContain('Summary exact.');
    expect(html).not.toContain('INCOMING TRANSMISSION');
    // no visible text nodes: strip tags, only whitespace remains
    expect(html.replace(/<[^>]*>/g, '').trim()).toBe('');
  });
  it('every curated mission has a summary with pre-rendered Cypher audio', () => {
    for (const m of Object.values(MISSIONS)) {
      expect(m.summary).toContain('mission in short');
      expect(m.summary).toContain('Your objectives, in order. One:');
      expect(briefingAudioUrl('cypher', m.summary)).toMatch(/^\/audio\/briefing\/cypher-[0-9a-f]{16}\.mp3$/);
    }
  });
});
