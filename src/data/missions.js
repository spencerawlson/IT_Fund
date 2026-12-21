import { MISSIONS_I18N, MISSION_TITLES, GENERIC_CLOSING_EXPLAIN_I18N, CLOSING_I18N, OBJECTIVE_NUMBERS, OBJECTIVES_INTRO } from './missionsI18n';

// Mission framing for game mode (see docs/GAME_LAB_DESIGN.md, Phase 2).
//
// This is pure PRESENTATION over the real lab. A mission does not change what
// runs, what validates, or what the objectives are — it gives the same lab a
// callsign, a briefing, and a per-objective "beat" label so completing an
// objective reads like advancing a story. Labs without an explicit entry get a
// sensible mission generated from their own metadata, so game mode works for
// every lab, not just the curated ones.

/** Scripted closing explanation for missions without a hand-written one.
 *  Pre-rendered in Cypher's voice (briefingAudio.js): the closing explain
 *  must never depend on the backend voice, whose text-only fallback left
 *  Cypher's script on screen with no voice (Spencer, 2026-12-17). */
export const GENERIC_CLOSING_EXPLAIN = "In this incident, you worked the problem step by step. You investigated before changing anything, applied the fix with least privilege, and verified that the result actually held. Then you documented what happened and filed your report, so the next person on shift can see exactly what was done and why. That is the whole job in miniature: understand first, change carefully, prove it worked, and write it down.";

/** Explicit, hand-written missions keyed by lab id. */
export const MISSIONS = {
  'sec-pentest-web-001': {
    title: 'Operation Glasshouse',
    callsign: 'OPERATION GLASSHOUSE',
    closingExplain: "In this incident, you broke into the ACME intranet the way a real attacker would. You started with recon, then bypassed the login with SQL injection and used a UNION attack to extract the secrets table. You proved reflected cross-site scripting, used IDOR to read the admin account, and landed command execution. Each step chained a small weakness into deeper access, which is why input validation, parameterized queries, and checking authorization on every request matter. You finished by writing the findings report, so the team can fix every hole you found.",
    summary: "Here's the mission in short: break into the ACME intranet at target dot lab, prove how deep you can get, and bring back the intel. Your objectives, in order. One: recon the target's web service. Two: bypass login with SQL injection. Three: extract the secrets table with UNION SQL injection. Four: prove reflected cross-site scripting. Five: exploit IDOR to read the admin account. Six: land command execution. Seven: write the findings report.",
    brief: [
      'Target: the ACME intranet at target.lab — an internet-facing app with a soft centre.',
      'Your job: get in, prove how deep it goes, and bring back the intel. Recon first,',
      'then make the app betray itself. Everything you run is real. Leave a report.',
    ],
    // objective id -> story beat shown in place of the plain label
    beats: {
      recon: 'Map the perimeter',
      'auth-bypass': 'Walk through the front door',
      'sqli-union': 'Crack the vault',
      xss: 'Plant a hook',
      idor: 'Impersonate the admin',
      cmdi: 'Seize the shell',
      report: 'Exfiltrate the dossier',
    },
    // findings keys that hold recovered "intel" to show on the dossier
    intelKeys: ['flags'],
  },
  'net-acl-001': {
    title: 'Operation Broken Shield',
    callsign: 'OPERATION BROKEN SHIELD',
    closingExplain: "In this incident, an unauthorized access path allowed a guest host into the network. You implemented an Access Control List, an ACL, to deny traffic from the guest host while permitting all other necessary traffic. Next, you applied this ACL to the appropriate path in the network, ensuring that the guest was effectively blocked from accessing resources. You confirmed that trusted hosts could still communicate freely, and you reviewed the network topology and firewall policies to understand how the opening happened. Then you documented the incident and filed your report. That is least privilege in practice: block only what must be blocked, and keep legitimate work flowing.",
    summary: "Here's the mission in short: unauthorized traffic is crossing between two network segments at Orion Technologies, and sensitive resources may be exposed. Your objectives, in order. One: deny the guest host in an ACL. Two: permit all other traffic. Three: apply the ACL to the path. Four: confirm the guest is blocked. Five: confirm trusted hosts still pass. Six: examine the network topology. Seven: inspect the firewall policies. Eight: document the incident. Nine: submit the mission report.",
    brief: [
      'Orion Technologies — unauthorized traffic detected between two network segments. Sensitive resources may be exposed.',
      'Investigate the topology, inspect the firewall policies, and find the unauthorized path.',
      'Correct the configuration with least privilege — block the intruder, keep legitimate traffic flowing — then document the incident and file your report.',
      'Check where you stand in the Mission Console: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown.',
    ],
    // objective id -> story beat shown in place of the plain label
    beats: {
      topology: 'Map the network',
      'firewall-inspect': 'Read the firewall rules',
      'deny-guest': 'Block the intruder',
      'permit-others': 'Keep the door open for friends',
      apply: 'Apply the rule where it counts',
      'guest-blocked': 'Prove the guest is locked out',
      'trusted-allowed': 'Prove friends still get in',
      document: 'Write up the incident',
      report: 'File the mission report',
    },
    // findings keys that hold recovered "intel" to show on the dossier
    intelKeys: ['flags'],
  },
  'tools-wireshark-001': {
    title: 'Operation Packet Flood',
    callsign: 'OPERATION PACKET FLOOD',
    closingExplain: "In this incident, the Orion Technologies intranet was barely responding because one host was flooding the link. You opened the capture, identified the protocols, and followed the HTTP login stream to find credentials travelling in cleartext. You spotted data being exfiltrated over DNS, then named the flooding host and the type of flood. Stopping the flood at its source brought the network back, and your write-up and report gave the team the evidence to prevent a repeat. That is troubleshooting in practice: capture first, theorise from evidence, then fix and document.",
    summary: "Here's the mission in short: the Orion Technologies intranet barely responds because the link is saturated, and nobody knows why yet. Your objectives, in order. One: open the capture and list its packets. Two: identify the protocols in the capture. Three: follow the HTTP login TCP stream. Four: find the cleartext credentials. Five: spot the DNS exfiltration. Six: write up your findings. Seven: name the flooding host and the flood type. Eight: document the incident. Nine: submit the mission report.",
    // Must match backend/labs/missions.py (PACKET_FLOOD) line for line —
    // the splitBriefing test asserts the split on both wordings.
    brief: [
      'Orion Technologies — the intranet barely responds and the link is saturated. Users report the network crawling, and nobody knows why yet.',
      'Investigate the network segment: capture the traffic with Wireshark or tcpdump, and find which host is flooding it — and what kind of flood it is.',
      'Once you know the source, correct the configuration to stop the flood at its source and keep legitimate traffic flowing — then document the incident and file your report.',
      'Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after capturing, run `check` to re-validate first.',
    ],
    // objective id -> story beat shown in place of the plain label
    beats: {
      open: 'Open the flood capture',
      protocols: 'Read the protocol mix',
      stream: 'Follow the login stream',
      creds: 'Find the cleartext login',
      exfil: 'Catch the DNS exfiltration',
      writeup: 'Write up the capture findings',
      'flood-source': 'Name the flooding host',
      document: 'Write up the incident',
      report: 'File the mission report',
    },
    // findings keys that hold recovered "intel" to show on the dossier:
    // the reported flooding host + flood type (attempt findings).
    intelKeys: ['flood'],
  },
};

/**
 * Split a mission briefing into spoken turns, one per robot, from the
 * existing text only — nothing is invented. Spencer, 2026-11-14: Cypher
 * ALWAYS does the introduction first; Sentinel says the part related to
 * servers; Patch says the part related to security.
 *
 * - The first line is the introduction: always Cypher, whatever it says.
 * - A later line is Patch's when it is the security FIX (least privilege,
 *   blocking the intruder, correcting the configuration).
 * - A later line is Sentinel's when it is the investigation of the network
 *   itself (the topology, the firewall policies as things to inspect, the
 *   unauthorized path to find). Honest caveat: no paragraph of the Broken
 *   Shield briefing literally mentions servers — this line is the closest
 *   content match, because the things being investigated (R1, SRV) live in
 *   Sentinel's server room and watching the network is his job. If Spencer
 *   wants that line read by someone else, it is a one-line change here.
 * - Anything else (e.g. how to use the Mission Console) stays with Cypher,
 *   the presenter — he opens the briefing and closes it.
 * Returns [{ speaker: 'cypher' | 'sentinel' | 'patch', text }] in order.
 * Every turn's text is one of the original lines, verbatim.
 */
const PATCH_LINE_RE = /least privilege|block the intruder|correct the configuration|moindre privilège|bloquez l'intrus|corrigez la configuration|privilegio mínimo|bloquea al intruso|corrige la configuración/i;
const SENTINEL_LINE_RE = /topology|network segment|unauthorized path|firewall polic|topologie|segment de réseau|chemin non autorisé|politiques du pare-feu|topología|segmento de red|ruta no autorizada|políticas del firewall/i;

export function splitBriefing(brief) {
  const lines = Array.isArray(brief) ? brief.filter(Boolean) : [];
  return lines.map((text, i) => {
    let speaker = 'cypher';
    if (i > 0) {
      if (PATCH_LINE_RE.test(text)) speaker = 'patch';
      else if (SENTINEL_LINE_RE.test(text)) speaker = 'sentinel';
    }
    return { speaker, text };
  });
}

/** Lesson id -> mission id, for the lesson-page mission invitation. */
export const MISSION_FOR_LESSON = {
  'net-security': 'op-broken-shield',
  'net-troubleshoot': 'op-packet-flood',
  // CISSP Phase 2 decision-board missions (FR/ES overlay server-side).
  'cissp-d1': 'op-risk-accepted-in-silence',
  'cissp-d2': 'op-unlabelled-drive',
  'cissp-d3': 'op-shared-key',
  'cissp-d5': 'op-access-after-transfer',
  'cissp-d6': 'op-restore-before-signoff',
  'cissp-d7': 'op-alert-that-waited',
  'cissp-d8': 'op-release-under-pressure',
};

/**
 * Labs that only run inside a mission, never as standalone labs.
 * Lab id -> the mission id that runs it. Spencer, 2026-11-16: Operation
 * Broken Shield is mission-only everywhere — the ACL lab (net-acl-001) is
 * not launchable from lessons, the labs console, lab progress, or its own
 * URL; it only runs inside the mission. The lab definition, shell and
 * validators stay untouched — only the standalone surfacing is gone.
 * Consumers: deckLabs.js and labLessons.js never list these labs;
 * useLabConsole and LabProgress filter them from the catalogue;
 * LabWorkspace redirects their URL to the mission.
 */
export const MISSION_ONLY_LABS = {
  'net-acl-001': 'op-broken-shield',
};

/**
 * Labs with a hand-written mission — these open in Mission mode by default
 * (Spencer, 2026-11-23: mission objectives are terminal-only, so the
 * learner lands where the terminal instruction is, not on the plain
 * Objectives checklist). Any other lab gets the generated fallback mission
 * in game mode, but opens in plain mode.
 */
export function hasMission(labId) {
  return Boolean(labId && MISSIONS[labId]);
}

/** The lab id a mission runs, or undefined — the reverse of MISSION_ONLY_LABS. */
export function labForMission(missionId) {
  return Object.entries(MISSION_ONLY_LABS).find(([, m]) => m === missionId)?.[0];
}

const TITLE_ALIASES = {
  'op-glasshouse': 'sec-pentest-web-001',
  'op-broken-shield': 'net-acl-001',
  'op-packet-flood': 'tools-wireshark-001',
};
// Every known spelling (lab id, route id, EN/FR/ES title, callsign) -> lab id,
// so a name arriving from the API in any form localizes to the same title.
const TITLE_LOOKUP = {};
for (const [labId, titles] of Object.entries(MISSION_TITLES)) {
  TITLE_LOOKUP[labId] = labId;
  for (const title of Object.values(titles)) {
    TITLE_LOOKUP[title.toLowerCase()] = labId;
    TITLE_LOOKUP[title.toUpperCase()] = labId;
  }
}
for (const [routeId, labId] of Object.entries(TITLE_ALIASES)) TITLE_LOOKUP[routeId] = labId;

const OPERATION_WORD = { en: 'Operation', fr: 'Opération', es: 'Operación' };

/**
 * A mission's title in `lang` (Spencer, 2026-12-17: titles translate like
 * everything else; only commands/code stay English). Accepts a lab id,
 * route id, English title, ALL-CAPS callsign, or an already-localized
 * title. Unknown names keep their text with only the Operation prefix
 * localized, so a future mission never renders a bare English "Operation".
 */
export function localizedMissionTitle(name, lang = 'en') {
  if (!name) return name;
  const labId = TITLE_LOOKUP[name] || TITLE_LOOKUP[String(name).toLowerCase()];
  if (labId) return MISSION_TITLES[labId][lang] || MISSION_TITLES[labId].en;
  const word = OPERATION_WORD[lang] || OPERATION_WORD.en;
  return String(name).replace(/^(OPERATION|Operation|Opération|Operación)\b/, word);
}

/** The ALL-CAPS callsign form of a mission title, in `lang`. */
export function localizedCallsign(name, lang = 'en') {
  const title = localizedMissionTitle(name, lang);
  return title ? title.toUpperCase() : title;
}

/** The callsign for a lab with no explicit mission: slug -> SPACED CAPS. */
function fallbackCallsign(lab) {
  const base = (lab.slug || lab.id || 'operation').replace(/[-_]+/g, ' ').trim();
  return `OPERATION ${base.toUpperCase()}`;
}

/**
 * The mission for a lab: the explicit one if defined, else one generated from
 * the lab's own title/description/objectives. Always returns a usable mission.
 */
export function getMission(lab, lang = 'en') {
  if (!lab) return null;
  const explicit = MISSIONS[lab.id];
  if (explicit) {
    const loc = MISSIONS_I18N[lab.id]?.[lang];
    if (!loc) return explicit;
    return {
      ...explicit,
      ...loc,
      title: localizedMissionTitle(lab.id, lang),
      callsign: localizedCallsign(lab.id, lang),
    };
  }
  return {
    title: localizedMissionTitle(fallbackCallsign(lab), lang),
    callsign: localizedCallsign(fallbackCallsign(lab), lang),
    brief: [lab.description || `Complete every objective in ${lab.title}.`],
    summary: summaryWithObjectives(
      lab.description || `Here's the mission in short: complete every objective in ${lab.title}, then file your report.`,
      lab.objectives,
      lang,
    ),
    closingExplain: GENERIC_CLOSING_EXPLAIN_I18N[lang] || GENERIC_CLOSING_EXPLAIN,
    beats: {},
    intelKeys: ['flags'],
  };
}

/** Spoken summary + objectives read in order (Spencer, 2026-12-17:
 *  no objectives block on the page — Cypher reads them). */
export function summaryWithObjectives(summary, objectives = [], lang = 'en') {
  const labels = (objectives || []).map((o) => o?.label).filter(Boolean);
  if (!labels.length) return summary;
  const nums = OBJECTIVE_NUMBERS[lang] || OBJECTIVE_NUMBERS.en;
  const list = labels.map((l, i) => `${nums[i] || i + 1}: ${l.charAt(0).toLowerCase()}${l.slice(1)}.`).join(' ');
  return `${summary} ${OBJECTIVES_INTRO[lang] || OBJECTIVES_INTRO.en} ${list}`;
}

/** The story beat for an objective, falling back to its plain label. */
export function beatFor(mission, objective) {
  return mission?.beats?.[objective.id] || objective.label;
}

/**
 * Intel recovered during the mission, for the completion dossier: flat
 * {label -> value} pairs pulled from the findings keys the mission names.
 * Values that are objects (e.g. {sqli: "FLAG-..."}) are flattened one level.
 */
export function intelFrom(mission, findings) {
  const out = [];
  if (!findings) return out;
  for (const key of mission?.intelKeys || []) {
    const val = findings[key];
    if (!val) continue;
    if (typeof val === 'object' && !Array.isArray(val)) {
      for (const [k, v] of Object.entries(val)) {
        if (v) out.push({ label: k, value: String(v) });
      }
    } else {
      out.push({ label: key, value: String(val) });
    }
  }
  return out;
}

/**
 * The closing scene in the SOC room once a mission is complete (Spencer,
 * 2026-11-18): the robots explain what happened and what the learner did --
 * automatically, nobody has to ask -- then congratulate them ("you passed,
 * and you helped us with the problem we had") and send them off to the next
 * mission. [{ speaker, text } | { speaker, explain: true, text }], in
 * order; the explain turn carries the mission's scripted closing
 * explanation (closingExplain, pre-rendered in Cypher's voice) — never
 * tutor-generated text, which needed the backend voice and fell silent
 * when it returned its text-only fallback (Spencer, 2026-12-17). The
 * scripted lines never include the score
 * (it is on the end card), so they are generated once and replayed from the
 * voice cache for every learner.
 */
// The API serves callsigns in ALL CAPS ("OPERATION PACKET FLOOD") and no
// title, so the next-mission name arrived shouting — and, worse, the
// spoken line no longer matched its pre-rendered audio key ("Operation
// Packet Flood"), so Cypher's closing congratulations fell back to the
// backend voice and was not heard (Spencer, 2026-12-17). Speak operation
// names in title case, exactly as rendered.
function spokenName(name) {
  if (!name || /[a-z]/.test(name)) return name;
  return name.toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase());
}

export function closingTurns(missionTitle, nextTitle, explainText = GENERIC_CLOSING_EXPLAIN, lang = 'en') {
  // Speak the localized title (Spencer, 2026-12-17) — the FR/ES closing
  // lines are pre-rendered with these names in briefingAudio.js.
  const name = localizedMissionTitle(spokenName(missionTitle), lang) || 'this mission';
  nextTitle = nextTitle ? localizedMissionTitle(spokenName(nextTitle), lang) : nextTitle;
  const loc = CLOSING_I18N[lang];
  if (loc) {
    return [
      { speaker: 'cypher', text: loc.complete.replace('{name}', name) },
      { speaker: 'cypher', explain: true, text: explainText || GENERIC_CLOSING_EXPLAIN_I18N[lang] },
      { speaker: 'sentinel', text: loc.sentinel },
      { speaker: 'patch', text: loc.patch },
      { speaker: 'cypher', text: nextTitle ? loc.congratsNext.replace('{next}', nextTitle) : loc.congratsMore },
    ];
  }
  return [
    { speaker: 'cypher', text: `Mission complete! Great work on ${name}. Let me walk you through what you did.` },
    { speaker: 'cypher', explain: true, text: explainText || GENERIC_CLOSING_EXPLAIN },
    { speaker: 'sentinel', text: 'Thanks to you, the network is secure and the logs are clean.' },
    { speaker: 'patch', text: 'Everything is fixed and running smoothly. Thank you for the help.' },
    {
      speaker: 'cypher',
      text: `Congratulations, you passed, and you helped us solve the problem we had. ${
        nextTitle ? `Your next mission is ${nextTitle}.` : 'More missions are on the way.'
      } We hope to see you on the next mission!`,
    },
  ];
}

/** Lab id behind a mission route, for localized scripts in the SOC room. */
export const LAB_FOR_MISSION_ROUTE = {
  'op-broken-shield': 'net-acl-001',
  'op-packet-flood': 'tools-wireshark-001',
  'op-glasshouse': 'sec-pentest-web-001',
};
