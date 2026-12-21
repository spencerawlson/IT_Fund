import { describe, it, expect } from 'vitest';
import { MISSIONS, MISSION_FOR_LESSON, MISSION_ONLY_LABS, labForMission, getMission, hasMission, beatFor, splitBriefing, closingTurns, localizedMissionTitle, localizedCallsign } from './missions';

const BROKEN_SHIELD_OBJECTIVES = [
  'topology',
  'firewall-inspect',
  'deny-guest',
  'permit-others',
  'apply',
  'guest-blocked',
  'trusted-allowed',
  'document',
  'report',
];

const PACKET_FLOOD_OBJECTIVES = [
  'open',
  'protocols',
  'stream',
  'creds',
  'exfil',
  'writeup',
  'flood-source',
  'document',
  'report',
];

describe('missions', () => {
  it('returns the Operation Broken Shield entry for the net-acl-001 lab', () => {
    const mission = getMission({ id: 'net-acl-001', title: 'Network ACLs', description: 'Segment the network.' });
    expect(mission.callsign).toBe('OPERATION BROKEN SHIELD');
    expect(mission).toBe(MISSIONS['net-acl-001']);
    expect(mission.brief.length).toBeGreaterThan(0);
    expect(mission.intelKeys).toEqual(['flags']);
  });

  it('has a beat for every one of the 9 Broken Shield objectives', () => {
    const mission = MISSIONS['net-acl-001'];
    expect(Object.keys(mission.beats)).toHaveLength(9);
    for (const objectiveId of BROKEN_SHIELD_OBJECTIVES) {
      expect(mission.beats[objectiveId]).toBeTruthy();
      expect(beatFor(mission, { id: objectiveId, label: 'plain label' })).toBe(mission.beats[objectiveId]);
    }
  });

  it('maps the net-security lesson to op-broken-shield', () => {
    expect(MISSION_FOR_LESSON['net-security']).toBe('op-broken-shield');
  });

  it('returns the Operation Packet Flood entry for the tools-wireshark-001 lab', () => {
    const mission = getMission({ id: 'tools-wireshark-001', title: 'Wireshark / tshark', description: 'Read the capture.' });
    expect(mission.callsign).toBe('OPERATION PACKET FLOOD');
    expect(mission).toBe(MISSIONS['tools-wireshark-001']);
    expect(mission.brief.length).toBe(4);
    expect(mission.intelKeys).toEqual(['flood']);
  });

  it('has a beat for every one of the 9 Packet Flood objectives', () => {
    const mission = MISSIONS['tools-wireshark-001'];
    expect(Object.keys(mission.beats)).toHaveLength(9);
    for (const objectiveId of PACKET_FLOOD_OBJECTIVES) {
      expect(mission.beats[objectiveId]).toBeTruthy();
      expect(beatFor(mission, { id: objectiveId, label: 'plain label' })).toBe(mission.beats[objectiveId]);
    }
  });

  it('maps the net-troubleshoot lesson to op-packet-flood', () => {
    expect(MISSION_FOR_LESSON['net-troubleshoot']).toBe('op-packet-flood');
  });

  it('maps every CISSP domain lesson to a mission (audit item 5: 8/8 domains)', () => {
    expect(MISSION_FOR_LESSON['cissp-d1']).toBe('op-risk-accepted-in-silence');
    expect(MISSION_FOR_LESSON['cissp-d2']).toBe('op-unlabelled-drive');
    expect(MISSION_FOR_LESSON['cissp-d3']).toBe('op-shared-key');
    expect(MISSION_FOR_LESSON['cissp-d5']).toBe('op-access-after-transfer');
    expect(MISSION_FOR_LESSON['cissp-d6']).toBe('op-restore-before-signoff');
    expect(MISSION_FOR_LESSON['cissp-d7']).toBe('op-alert-that-waited');
    expect(MISSION_FOR_LESSON['cissp-d8']).toBe('op-release-under-pressure');
    expect(localizedMissionTitle('op-shared-key', 'fr')).toBe('Une clé, toutes les portes');
    expect(localizedMissionTitle('op-alert-that-waited', 'es')).toBe('La alerta que esperó');
    expect(localizedCallsign('op-release-under-pressure', 'fr')).toBe('LIVRAISON SOUS PRESSION');
  });

  it('hasMission is true only for the three hand-written mission labs (Spencer, 2026-11-23)', () => {
    // Mission labs open in Mission mode by default; every other lab opens
    // in plain mode. getMission falls back to a generated mission for any
    // lab, so the default must key off the explicit registry, not getMission.
    expect(hasMission('sec-pentest-web-001')).toBe(true);
    expect(hasMission('net-acl-001')).toBe(true);
    expect(hasMission('tools-wireshark-001')).toBe(true);
    expect(hasMission('py-basics-001')).toBe(false);
    expect(hasMission('net-vlan-001')).toBe(false);
    expect(hasMission(undefined)).toBe(false);
    expect(hasMission('')).toBe(false);
  });

  it('keeps the existing Glasshouse mission intact', () => {
    expect(getMission({ id: 'sec-pentest-web-001' }).callsign).toBe('OPERATION GLASSHOUSE');
  });

  it('translates mission titles and callsigns FR/ES (Spencer, 2026-12-17)', () => {
    expect(localizedMissionTitle('Operation Glasshouse', 'fr')).toBe('Opération Maison de verre');
    expect(localizedMissionTitle('Operation Broken Shield', 'fr')).toBe('Opération Bouclier brisé');
    expect(localizedMissionTitle('OPERATION PACKET FLOOD', 'fr')).toBe('Opération Inondation de paquets');
    expect(localizedMissionTitle('Operation Glasshouse', 'es')).toBe('Operación Casa de cristal');
    expect(localizedMissionTitle('op-broken-shield', 'es')).toBe('Operación Escudo roto');
    expect(localizedMissionTitle('tools-wireshark-001', 'es')).toBe('Operación Inundación de paquetes');
    expect(localizedMissionTitle('Operation Glasshouse', 'en')).toBe('Operation Glasshouse');
    expect(localizedCallsign('OPERATION BROKEN SHIELD', 'fr')).toBe('OPÉRATION BOUCLIER BRISÉ');
    expect(getMission({ id: 'net-acl-001' }, 'fr').title).toBe('Opération Bouclier brisé');
    expect(getMission({ id: 'tools-wireshark-001' }, 'es').callsign).toBe('OPERACIÓN INUNDACIÓN DE PAQUETES');
    // Spoken closing lines carry the localized name, never the English one.
    expect(closingTurns('OPERATION BROKEN SHIELD', 'OPERATION PACKET FLOOD', undefined, 'fr')[0].text)
      .toContain('Opération Bouclier brisé');
    expect(closingTurns('OPERATION BROKEN SHIELD', 'OPERATION PACKET FLOOD', undefined, 'es').at(-1).text)
      .toContain('Operación Inundación de paquetes');
  });

  it('still falls back to a generated mission for unmapped labs', () => {
    const mission = getMission({ id: 'some-new-lab', slug: 'some-new-lab', title: 'Some Lab', description: 'Do it.' });
    expect(mission.callsign).toBe('OPERATION SOME NEW LAB');
  });

  it('runs the ACL lab only inside Operation Broken Shield — never standalone', () => {
    // Spencer, 2026-11-16: mission-only everywhere. The lab definition,
    // shell and validators stay, and getMission still returns the mission
    // for the lab — only the standalone surfacing is gone.
    expect(MISSION_ONLY_LABS['net-acl-001']).toBe('op-broken-shield');
    expect(labForMission('op-broken-shield')).toBe('net-acl-001');
    expect(labForMission('op-packet-flood')).toBeUndefined();
    expect(labForMission('no-such-mission')).toBeUndefined();
    expect(getMission({ id: 'net-acl-001', title: 'Network ACLs', description: 'Segment the network.' }).callsign)
      .toBe('OPERATION BROKEN SHIELD');
  });
});

describe('splitBriefing', () => {
  const BROKEN_SHIELD_BRIEF = MISSIONS['net-acl-001'].brief;

  it('splits Operation Broken Shield by content — Cypher intro, Sentinel servers, Patch security, Cypher close', () => {
    // Spencer, 2026-11-14: Cypher ALWAYS does the introduction first;
    // Sentinel says the part related to servers; Patch says the part
    // related to security. The briefing has four paragraphs: the intro,
    // the topology/firewall investigation, the least-privilege fix, and
    // the Mission Console instructions (which stay with the presenter).
    const turns = splitBriefing(BROKEN_SHIELD_BRIEF);
    expect(turns).toHaveLength(4);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
    expect(turns[0].text).toMatch(/^Orion Technologies — unauthorized traffic detected/);
    expect(turns[1].text).toMatch(/Investigate the topology/);
    expect(turns[2].text).toMatch(/least privilege/);
    expect(turns[3].text).toMatch(/Mission Console/);
  });

  it('splits Operation Packet Flood by content — Cypher intro, Sentinel network, Patch fix, Cypher close', () => {
    // Same robot rules as Broken Shield, applied to the flood briefing:
    // the network-segment investigation is Sentinel's, the fix is Patch's,
    // the Mission Console instructions stay with Cypher the presenter.
    const turns = splitBriefing(MISSIONS['tools-wireshark-001'].brief);
    expect(turns).toHaveLength(4);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
    expect(turns[0].text).toMatch(/^Orion Technologies — the intranet barely responds/);
    expect(turns[1].text).toMatch(/Investigate the network segment/);
    expect(turns[2].text).toMatch(/correct the configuration/);
    expect(turns[3].text).toMatch(/Mission Console/);
  });

  it('classifies the API-served flood briefing the same way', () => {
    // The backend (backend/labs/missions.py) serves the same four
    // paragraphs; the split must hold on the API wording too, not just the
    // frontend copy in missions.js.
    const turns = splitBriefing([
      'Orion Technologies — the intranet barely responds and the link is saturated. Users report the network crawling, and nobody knows why yet.',
      'Investigate the network segment: capture the traffic with Wireshark or tcpdump, and find which host is flooding it — and what kind of flood it is.',
      'Once you know the source, correct the configuration to stop the flood at its source and keep legitimate traffic flowing — then document the incident and file your report.',
      'Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after capturing, run `check` to re-validate first.',
    ]);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
  });

  it('invents no lines — every turn is one of the original briefing lines, verbatim', () => {
    const turns = splitBriefing(BROKEN_SHIELD_BRIEF);
    for (const turn of turns) {
      expect(BROKEN_SHIELD_BRIEF).toContain(turn.text);
    }
    expect(turns.map((t) => t.text).join('\n')).toBe(BROKEN_SHIELD_BRIEF.join('\n'));
  });

  it('always gives the first line to Cypher, even when it mentions servers', () => {
    const turns = splitBriefing(['Servers are down across the site.', 'Block the intruder.']);
    expect(turns[0].speaker).toBe('cypher');
    expect(turns[1].speaker).toBe('patch');
  });

  it('classifies a servers line to Sentinel and a security-fix line to Patch', () => {
    const turns = splitBriefing([
      'Intro line.',
      'Check the server room and the network segments.',
      'Correct the configuration with least privilege.',
    ]);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch']);
  });

  it('leaves unclassified lines with Cypher, the presenter', () => {
    const turns = splitBriefing(['Intro line.', 'Run `objectives` to see where you stand.']);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'cypher']);
  });

  it('reads a mission with no servers/security paragraphs entirely as Cypher — Glasshouse', () => {
    const turns = splitBriefing(MISSIONS['sec-pentest-web-001'].brief);
    expect(turns.length).toBeGreaterThan(0);
    expect(turns.every((t) => t.speaker === 'cypher')).toBe(true);
  });

  it('classifies the API-served briefing the same way — its fourth paragraph differs slightly', () => {
    // The backend (backend/labs/missions.py) serves the same four
    // paragraphs with a longer fourth one; the opening splits that text,
    // so the split must hold on the API wording too, not just the
    // frontend copy in missions.js.
    const turns = splitBriefing([
      'Orion Technologies — unauthorized traffic detected between two network segments. Sensitive resources may be exposed.',
      'Investigate the topology, inspect the firewall policies, and find the unauthorized path.',
      'Correct the configuration with least privilege — block the intruder, keep legitimate traffic flowing — then document the incident and file your report.',
      'Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after changing the firewall, run `check` to re-validate first.',
    ]);
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'sentinel', 'patch', 'cypher']);
  });

  it('returns no turns for an empty or missing brief', () => {
    expect(splitBriefing([])).toEqual([]);
    expect(splitBriefing()).toEqual([]);
    expect(splitBriefing(null)).toEqual([]);
  });
});

describe('closingTurns', () => {
  it('opens, explains automatically, thanks, congratulates and announces the next mission', () => {
    const turns = closingTurns('Operation Broken Shield', 'Operation Packet Flood');
    expect(turns.map((t) => t.speaker)).toEqual(['cypher', 'cypher', 'sentinel', 'patch', 'cypher']);
    expect(turns[0].text).toContain('Operation Broken Shield');
    expect(turns[0].text).toContain('walk you through what you did');
    // The explanation turn carries scripted, pre-rendered text (never
    // tutor/backend dynamic text, which fell silent 2026-12-17).
    expect(turns[1].explain).toBe(true);
    expect(turns[1].text).toContain('In this incident');
    expect(turns[4].text).toContain('you passed, and you helped us solve the problem we had');
    expect(turns[4].text).toContain('Your next mission is Operation Packet Flood');
    expect(turns[4].text).toContain('We hope to see you on the next mission');
  });

  it('says more missions are coming after the last one, and never speaks a score', () => {
    const turns = closingTurns('Operation Packet Flood', null);
    expect(turns[4].text).toContain('More missions are on the way');
    // Scripted lines are identical for every learner, so the voice cache serves them.
    for (const t of turns.filter((x) => x.text)) expect(t.text).not.toMatch(/\d/);
  });
});
