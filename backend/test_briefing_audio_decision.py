"""Decision-board SOC lines must have pre-rendered static audio.

2026-12-19 live: no voice in the SOC room for the CISSP decision
missions (Access After the Transfer, Restore Before You Sign Off).
Their briefing/summary/closing lines had no entry in
src/data/briefingAudio.js, so playback fell back to backend synthesis;
when PR #331 orphaned the mixed-provider voice cache, both providers
failed to re-synthesize and the room went silent. Lab missions never
hit this because every scripted line is pre-rendered.

This test pins the same contract for the decision missions in
EN/FR/ES: every briefing turn (speaker per splitBriefing's rules),
the terminal summary (brief + objectives, as MissionWorkspace builds
it), the closing complete line and the debrief explain must be keys
in the manifest, and every referenced MP3 must exist. Editing a
mission line without re-rendering its audio fails here instead of
silencing the SOC room.
"""
import json
import re
import sys
from pathlib import Path

backend_dir = Path(__file__).resolve().parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from labs.missions import MISSION_DEFINITIONS
from labs.missions_i18n import MISSION_I18N

ROOT = backend_dir.parent
MANIFEST = (ROOT / "src/data/briefingAudio.js").read_text(encoding="utf-8")

PATCH_RE = re.compile(
    r"least privilege|block the intruder|correct the configuration|"
    r"moindre privilège|bloquez l'intrus|corrigez la configuration|"
    r"privilegio mínimo|bloquea al intruso|corrige la configuración", re.I)
SENTINEL_RE = re.compile(
    r"topology|network segment|unauthorized path|firewall polic|"
    r"topologie|segment de réseau|chemin non autorisé|politiques du pare-feu|"
    r"topología|segmento de red|ruta no autorizada|políticas del firewall", re.I)
NUMS = {"en": ["One", "Two", "Three", "Four"],
        "fr": ["Un", "Deux", "Trois", "Quatre"],
        "es": ["Uno", "Dos", "Tres", "Cuatro"]}
INTRO = {"en": "Your objectives, in order.",
         "fr": "Vos objectifs, dans l'ordre.",
         "es": "Tus objetivos, en orden."}
COMPLETE = {
    "en": "Mission complete! Great work on {name}. Let me walk you through what you did.",
    "fr": "Mission terminée ! Beau travail sur {name}. Laissez-moi vous expliquer ce que vous avez fait.",
    "es": "¡Misión completada! Gran trabajo en {name}. Déjame explicarte lo que hiciste.",
}


def _speaker(i, text):
    if i > 0:
        if PATCH_RE.search(text):
            return "patch"
        if SENTINEL_RE.search(text):
            return "sentinel"
    return "cypher"


# Audit item 5 missions (domains 1, 2, 3, 7, 8): text ships EN/FR/ES, but
# their 90 unique spoken SOC lines (5 missions x 3 languages x briefing
# lines 1-3 + summary + complete + debrief; line 4 is shared with the
# missions above and already rendered) are NOT pre-rendered yet — no
# ElevenLabs render was available in the remediation session. Playback
# falls back to the backend voice for those lines. The test below pins the
# exact remainder so rendering them (or editing a line) forces this list
# to be updated instead of silently drifting.
PENDING_AUDIO_MISSIONS = (
    "op-risk-accepted-in-silence", "op-unlabelled-drive", "op-shared-key",
    "op-alert-that-waited", "op-release-under-pressure")
PENDING_AUDIO_LINES = 90


def _expected_lines(mission_ids=("op-access-after-transfer",
                                 "op-restore-before-signoff")):
    for mid in mission_ids:
        d = MISSION_DEFINITIONS[mid]
        for lang in ("en", "fr", "es"):
            if lang == "en":
                title, briefing = d.title, d.briefing
                labels = [o.label for o in d.objectives]
                debrief = d.debrief_win
            else:
                o = MISSION_I18N[lang][mid]
                title, briefing = o["title"], o["briefing"]
                labels = [o["objectives"][x.id]["label"] for x in d.objectives]
                debrief = o["debrief_win"]
            for i, text in enumerate(briefing):
                yield mid, lang, _speaker(i, text), text
            summary = " ".join(briefing) + " " + INTRO[lang] + " " + " ".join(
                f"{NUMS[lang][i]}: {l[0].lower()}{l[1:]}."
                for i, l in enumerate(labels))
            yield mid, lang, "cypher", summary
            yield mid, lang, "cypher", COMPLETE[lang].format(name=title)
            yield mid, lang, "cypher", debrief


def test_decision_mission_soc_lines_have_static_audio():
    missing = []
    for mid, lang, speaker, text in _expected_lines():
        key = json.dumps(f"{speaker}\n{text}", ensure_ascii=False)
        if key not in MANIFEST:
            missing.append(f"{mid} {lang} {speaker}: {text[:80]}")
    assert not missing, "no pre-rendered SOC audio for:\n" + "\n".join(missing)


def test_decision_mission_audio_files_exist():
    urls = re.findall(r"'(/audio/briefing/[^']+\.mp3)'|\"(/audio/briefing/[^\"]+\.mp3)\"", MANIFEST)
    flat = [a or b for a, b in urls]
    assert len(flat) >= 129  # 90 lab/handoff lines + 39 decision lines
    for url in flat:
        f = ROOT / "public" / url.lstrip("/")
        assert f.exists() and f.stat().st_size > 10000, url


def test_audit5_mission_audio_remainder_is_exactly_the_pinned_count():
    missing = []
    for mid, lang, speaker, text in _expected_lines(PENDING_AUDIO_MISSIONS):
        key = json.dumps(f"{speaker}\n{text}", ensure_ascii=False)
        if key not in MANIFEST:
            missing.append(f"{mid} {lang} {speaker}")
    assert len(missing) == PENDING_AUDIO_LINES, (
        f"{len(missing)} audit-5 SOC lines lack pre-rendered audio "
        f"(pinned remainder {PENDING_AUDIO_LINES}); if lines were rendered "
        "or edited, update PENDING_AUDIO_LINES / move the mission into "
        "the main contract above")
