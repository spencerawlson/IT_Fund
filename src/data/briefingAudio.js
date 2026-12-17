// Pre-registered scripted mission audio (Spencer, 2026-12-16).
// Every finite briefing / closing / hand-off line is rendered once,
// offline, in the chosen character voice — Cypher: Helio (friendly),
// Sentinel: Magnus (deep British), Patch: Ronan (casual) — and shipped
// as a static asset. Playback needs no backend and no ElevenLabs.
// Key: `${speaker}\n${exact line text}`. If a line's text changes,
// its entry stops matching and playback falls back to silent text
// until the new line is rendered and added here — it never silently
// plays the wrong words. Dynamic text (Ask Cypher) is not in here;
// that keeps the backend voice path in src/api/voice.js.

export const BRIEFING_AUDIO = {
  "cypher\nTarget: the ACME intranet at target.lab \u2014 an internet-facing app with a soft centre.": '/audio/briefing/cypher-1fe45cf2e29d1256.mp3',
  "cypher\nYour job: get in, prove how deep it goes, and bring back the intel. Recon first,": '/audio/briefing/cypher-c93612cc1f554b1b.mp3',
  "cypher\nthen make the app betray itself. Everything you run is real. Leave a report.": '/audio/briefing/cypher-69b6cefe5bfa2c2e.mp3',
  "cypher\nOrion Technologies \u2014 unauthorized traffic detected between two network segments. Sensitive resources may be exposed.": '/audio/briefing/cypher-24f977584b91808c.mp3',
  "sentinel\nInvestigate the topology, inspect the firewall policies, and find the unauthorized path.": '/audio/briefing/sentinel-cdd84b42ef4f7c12.mp3',
  "patch\nCorrect the configuration with least privilege \u2014 block the intruder, keep legitimate traffic flowing \u2014 then document the incident and file your report.": '/audio/briefing/patch-c4a51818dd056b24.mp3',
  "cypher\nCheck where you stand in the Mission Console: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown.": '/audio/briefing/cypher-47077291c55cf2ec.mp3',
  "cypher\nOrion Technologies \u2014 the intranet barely responds and the link is saturated. Users report the network crawling, and nobody knows why yet.": '/audio/briefing/cypher-d53b81a79e04b5f5.mp3',
  "sentinel\nInvestigate the network segment: capture the traffic with Wireshark or tcpdump, and find which host is flooding it \u2014 and what kind of flood it is.": '/audio/briefing/sentinel-a06925d8055063bf.mp3',
  "patch\nOnce you know the source, correct the configuration to stop the flood at its source and keep legitimate traffic flowing \u2014 then document the incident and file your report.": '/audio/briefing/patch-25d2718d96e14c6e.mp3',
  "cypher\nCheck where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown \u2014 after capturing, run `check` to re-validate first.": '/audio/briefing/cypher-476aea41c316f50b.mp3',
  "cypher\nCheck where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown \u2014 after changing the firewall, run `check` to re-validate first.": '/audio/briefing/cypher-b9ac7187484eb9d5.mp3',
  "cypher\nMission complete! Great work on Operation Broken Shield. Let me walk you through what you did.": '/audio/briefing/cypher-9ed91d20a3b1d4fc.mp3',
  "sentinel\nThanks to you, the network is secure and the logs are clean.": '/audio/briefing/sentinel-1fcdbdf953245ad5.mp3',
  "patch\nEverything is fixed and running smoothly. Thank you for the help.": '/audio/briefing/patch-59de525d6e372775.mp3',
  "cypher\nCongratulations, you passed, and you helped us solve the problem we had. More missions are on the way. We hope to see you on the next mission!": '/audio/briefing/cypher-ad76fe5195ce3065.mp3',
  "cypher\nMission complete! Great work on Operation Packet Flood. Let me walk you through what you did.": '/audio/briefing/cypher-e4bd633b5885ceef.mp3',
  "cypher\nCongratulations, you passed, and you helped us solve the problem we had. Your next mission is Operation Broken Shield. We hope to see you on the next mission!": '/audio/briefing/cypher-dfa4a2af376b35c7.mp3',
  "cypher\nCongratulations, you passed, and you helped us solve the problem we had. Your next mission is Operation Packet Flood. We hope to see you on the next mission!": '/audio/briefing/cypher-b440cf5b02146300.mp3',
  "cypher\nExcellent work, Agent. Now that you've learned and practiced, I have a mission for you. Click the 'Launch Mission' button on your right to begin.": '/audio/briefing/cypher-6eada7ad22fee3ff.mp3',
  "cypher\nMission complete, Agent. The unauthorized path is closed, legitimate traffic is flowing, and your report is filed. That is least privilege in practice \u2014 default deny, explicitly allow only what is required.": '/audio/briefing/cypher-e6c3bf403289b3cd.mp3',
  "cypher\nMission complete, Agent. The flood is traced to its source, the network is breathing again, and your report is filed. That is troubleshooting in practice \u2014 identify, theorise, test, then document.": '/audio/briefing/cypher-29f3c45e5b3f3f71.mp3',
  "cypher\nHere's the mission in short: break into the ACME intranet at target dot lab, prove how deep you can get, and bring back the intel. Start with recon, then make the app betray itself. Everything you run is real, so finish with a report.": '/audio/briefing/cypher-5c2494e776b8eb15.mp3',
  "cypher\nHere's the mission in short: unauthorized traffic is crossing between two network segments at Orion Technologies, and sensitive resources may be exposed. Find the unauthorized path in the topology and firewall rules, block the intruder with least privilege while keeping legitimate traffic flowing, then document the incident and file your report. Use the Mission Console to check your objectives and progress, and ask for a hint if you get stuck.": '/audio/briefing/cypher-c6657f494710e3a6.mp3',
  "cypher\nHere's the mission in short: the Orion Technologies intranet barely responds because the link is saturated, and nobody knows why yet. Capture the traffic, find which host is flooding the segment and what kind of flood it is, then stop it at its source while keeping legitimate traffic flowing. Document the incident, file your report, and use the Mission Console to check your objectives and progress.": '/audio/briefing/cypher-20097dbe5c31d956.mp3',
  "cypher\nHere's the mission in short: break into the ACME intranet at target dot lab, prove how deep you can get, and bring back the intel. Your objectives, in order. One: recon the target's web service. Two: bypass login with SQL injection. Three: extract the secrets table with UNION SQL injection. Four: prove reflected cross-site scripting. Five: exploit IDOR to read the admin account. Six: land command execution. Seven: write the findings report.": '/audio/briefing/cypher-ec5007ad45c39c4a.mp3',
  "cypher\nHere's the mission in short: unauthorized traffic is crossing between two network segments at Orion Technologies, and sensitive resources may be exposed. Your objectives, in order. One: deny the guest host in an ACL. Two: permit all other traffic. Three: apply the ACL to the path. Four: confirm the guest is blocked. Five: confirm trusted hosts still pass. Six: examine the network topology. Seven: inspect the firewall policies. Eight: document the incident. Nine: submit the mission report.": '/audio/briefing/cypher-a03c8268cd7d93f0.mp3',
  "cypher\nHere's the mission in short: the Orion Technologies intranet barely responds because the link is saturated, and nobody knows why yet. Your objectives, in order. One: open the capture and list its packets. Two: identify the protocols in the capture. Three: follow the HTTP login TCP stream. Four: find the cleartext credentials. Five: spot the DNS exfiltration. Six: write up your findings. Seven: name the flooding host and the flood type. Eight: document the incident. Nine: submit the mission report.": '/audio/briefing/cypher-e47d0ae1e0df1794.mp3',
};

export function briefingAudioUrl(speaker, text) {
  if (!speaker || !text) return null;
  return BRIEFING_AUDIO[`${speaker}\n${text}`] || null;
}
