import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { BRIEFING_AUDIO, briefingAudioUrl } from './briefingAudio';
import { MISSIONS, splitBriefing, closingTurns, GENERIC_CLOSING_EXPLAIN, getMission } from './missions';
import { HANDOFF_LINE } from '@/components/academy/lesson/MissionHandoff';
import { CLOSING_I18N, GENERIC_CLOSING_EXPLAIN_I18N } from './missionsI18n';

describe('pre-registered briefing audio', () => {
  it('covers every scripted briefing turn of every mission', () => {
    for (const mission of Object.values(MISSIONS)) {
      for (const turn of splitBriefing(mission.brief)) {
        expect(briefingAudioUrl(turn.speaker, turn.text), turn.text).toMatch(/^\/audio\/briefing\//);
      }
    }
  });

  it('covers the backend Broken Shield console line variant', () => {
    const text = 'Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after changing the firewall, run `check` to re-validate first.';
    expect(briefingAudioUrl('cypher', text)).toBeTruthy();
  });

  it('covers closing turns for both missions and the hand-off line', () => {
    for (const title of ['Operation Broken Shield', 'Operation Packet Flood']) {
      for (const next of [null, 'Operation Broken Shield', 'Operation Packet Flood']) {
        for (const turn of closingTurns(title, next)) {
          if (turn.text) expect(briefingAudioUrl(turn.speaker, turn.text), turn.text).toBeTruthy();
        }
      }
    }
    expect(briefingAudioUrl('cypher', HANDOFF_LINE)).toBeTruthy();
  });

  it('covers closing turns when the API serves ALL-CAPS callsigns (live shape)', () => {
    // The backend serves no title, only callsign "OPERATION PACKET FLOOD";
    // the next-mission name reached closingTurns in caps, missed its
    // pre-rendered key, and Cypher's ending was not heard (2026-12-17).
    for (const lang of ['en', 'fr', 'es']) {
      for (const turn of closingTurns('OPERATION BROKEN SHIELD', 'OPERATION PACKET FLOOD', undefined, lang)) {
        expect(turn.text, `${lang} ${turn.text}`).not.toMatch(/OPERATION/);
        expect(briefingAudioUrl(turn.speaker, turn.text), `${lang} ${turn.text}`).toBeTruthy();
      }
    }
  });

  it('every manifest file exists in public/ and is a real MP3', () => {
    for (const url of Object.values(BRIEFING_AUDIO)) {
      const file = path.join(process.cwd(), 'public', url);
      const buf = fs.readFileSync(file);
      expect(buf.length, url).toBeGreaterThan(10000);
      // ID3 tag or MPEG frame sync
      expect(buf.subarray(0, 3).toString() === 'ID3' || buf[0] === 0xff, url).toBe(true);
    }
  });

  it('covers the scripted closing explanation of every mission', () => {
    for (const mission of Object.values(MISSIONS)) {
      expect(mission.closingExplain, mission.callsign).toBeTruthy();
      expect(briefingAudioUrl('cypher', mission.closingExplain), mission.callsign).toBeTruthy();
    }
    expect(briefingAudioUrl('cypher', GENERIC_CLOSING_EXPLAIN)).toBeTruthy();
    expect(getMission({ id: 'unknown-lab', title: 'X' }).closingExplain).toBe(GENERIC_CLOSING_EXPLAIN);
  });

  it('covers every FR/ES scripted line (SOC intro, summary, closing)', () => {
    for (const lang of ['fr', 'es']) {
      for (const id of Object.keys(MISSIONS)) {
        const m = getMission({ id }, lang);
        for (const turn of splitBriefing(m.brief)) {
          expect(briefingAudioUrl(turn.speaker, turn.text), `${lang} ${turn.text}`).toBeTruthy();
        }
        expect(briefingAudioUrl('cypher', m.summary), `${lang} summary ${id}`).toBeTruthy();
        expect(briefingAudioUrl('cypher', m.closingExplain), `${lang} closing ${id}`).toBeTruthy();
      }
      expect(briefingAudioUrl('cypher', GENERIC_CLOSING_EXPLAIN_I18N[lang])).toBeTruthy();
      for (const title of ['Operation Broken Shield', 'Operation Packet Flood', 'Operation Glasshouse']) {
        for (const next of [null, 'Operation Broken Shield', 'Operation Packet Flood']) {
          for (const turn of closingTurns(title, next, getMission({ id: 'net-acl-001' }, lang).closingExplain, lang)) {
            expect(briefingAudioUrl(turn.speaker, turn.text), `${lang} ${turn.text}`).toBeTruthy();
          }
        }
      }
      const c = CLOSING_I18N[lang];
      for (const line of [c.handoff, c.debriefShield, c.debriefFlood]) {
        expect(briefingAudioUrl('cypher', line), `${lang} ${line}`).toBeTruthy();
      }
    }
  });

  it('dynamic text has no static entry (Ask Cypher keeps backend path)', () => {
    expect(briefingAudioUrl('cypher', 'What is a firewall?')).toBeNull();
    expect(briefingAudioUrl('sentinel', 'Thanks to you, the network is secure and the logs are clean.')).toBeTruthy();
    expect(briefingAudioUrl('cypher', 'Thanks to you, the network is secure and the logs are clean.')).toBeNull();
  });
});
