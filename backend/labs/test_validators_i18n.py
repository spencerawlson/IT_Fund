"""Tests for FR/ES lab validator messages (backend/labs/validators_i18n.py).

Dec 19 audit P1: validator feedback was English in all 61 labs, including
the 33 translated ones. The table covers every message template the
330 registered validators can return (892 templates: @validator returns,
factory tables, helper returns, joined-list fragments, provider/mission
fallbacks), extracted from source by AST so a new English-only validator
message fails here instead of shipping silently.
"""
import asyncio
import os
import re
import sys
from pathlib import Path

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from labs.sessions import SessionService  # noqa: E402
from labs.validators_i18n import (  # noqa: E402
    extract_validator_templates,
    translate_validator_message,
)
from labs.validators_i18n_data import VALIDATOR_MESSAGES  # noqa: E402

#: Pinned template count: bump deliberately when a validator message is
#: added/removed (with its fr+es entries), never to silence a failure.
TEMPLATE_COUNT = 892


def test_coverage_every_validator_template_translated():
    extracted = extract_validator_templates()
    assert len(extracted) == TEMPLATE_COUNT
    # No missing translations, and no stale entries for deleted messages.
    assert extracted == set(VALIDATOR_MESSAGES)
    for template, entry in VALIDATOR_MESSAGES.items():
        assert set(entry) == {"fr", "es"}, template
        for lang in ("fr", "es"):
            assert entry[lang].strip(), (template, lang)
            # Placeholders survive translation exactly (same indices).
            assert sorted(re.findall(r"\{\d+\}", entry[lang])) == sorted(
                re.findall(r"\{\d+\}", template)
            ), (template, lang)


def test_identity_entries_are_command_or_code_only():
    # Entries that map to themselves must be pure command/code/identifier
    # text (never prose): typed commands stay English in every locale.
    identity = {
        template
        for template, entry in VALIDATOR_MESSAGES.items()
        if entry["fr"] == template and entry["es"] == template
    }
    assert len(identity) == 27
    for template in identity:
        assert not re.search(
            r"\b(the|you|your|still|missing|yet|first|then)\b",
            template,
            re.IGNORECASE,
        ), template


def test_exact_and_placeholder_substitution():
    assert translate_validator_message(
        "You confirmed target.lab is reachable.", "fr"
    ) == "Vous avez confirmé que target.lab est joignable."
    assert translate_validator_message(
        "You discovered 3 open port(s) on target.lab.", "es"
    ) == "Descubriste 3 puerto(s) abierto(s) en target.lab."
    # Commands inside a message stay verbatim.
    assert translate_validator_message(
        "Run `portblast vuln <product> [version]` to look up exploits.", "fr"
    ) == "Lancez `portblast vuln <product> [version]` pour rechercher des exploits."


def test_joined_fragments_inside_placeholder_translate():
    # The "missing: a, b" fragment list interpolated into a template.
    assert translate_validator_message(
        'Still needed: a provider "aws" block, an ami argument.', "fr"
    ) == 'Encore nécessaire : un bloc provider "aws", un argument ami.'
    # Semicolon-joined detail fragments with per-item detail.
    assert translate_validator_message(
        "Not quite — missing: network_address; "
        "incorrect: usable_hosts (you: 62, expected: 254).",
        "es",
    ) == (
        "No del todo — falta: network_address; "
        "incorrecto: usable_hosts (tú: 62, esperado: 254)."
    )
    # Per-item sshd detail list, including the 'unset' fallback literal.
    assert translate_validator_message(
        "sshd -T shows wrong values for: PermitRootLogin (got yes, want no), "
        "PasswordAuthentication (got unset, want no).",
        "fr",
    ) == (
        "sshd -T montre de mauvaises valeurs pour : "
        "PermitRootLogin (obtenu yes, attendu no), "
        "PasswordAuthentication (obtenu non défini, attendu no)."
    )


def test_fallback_english():
    message = "Some totally new English message."
    assert translate_validator_message(message, "fr") == message
    assert translate_validator_message(message, "en") == message
    assert translate_validator_message(message, "de") == message
    assert translate_validator_message("", "fr") == ""
    assert translate_validator_message(None, "fr") is None


def test_session_lang_threading_and_neutral_storage():
    svc = SessionService()
    session = asyncio.run(svc.start("net-vlan-001", "u1"))
    asyncio.run(svc.validate(session.id, "u1", "fr"))
    french = session.public_dict()
    assert french["validation_results"]
    assert any(
        "Créez le VLAN 10" in r["message"] for r in french["validation_results"]
    )
    # Same stored results render in Spanish/English on request: storage
    # is canonical English, progress is language-neutral.
    spanish = session.public_dict("es")
    assert any(
        "Crea la VLAN 10" in r["message"] for r in spanish["validation_results"]
    )
    english = session.public_dict("en")
    assert any(
        "Create VLAN 10" in r["message"]
        for r in english["validation_results"]
    )
    # Stored results are exactly the English rendering.
    assert [r["message"] for r in session.validation_results] == [
        r["message"] for r in english["validation_results"]
    ]
    assert french["progress"] == spanish["progress"] == english["progress"]
    # Exec threads lang too, even when the command establishes no findings.
    asyncio.run(svc.exec_command(session.id, "u1", "help", "es"))
    assert any(
        "Crea la VLAN 10" in r["message"]
        for r in session.public_dict()["validation_results"]
    )


def test_mission_objective_messages_translated():
    # Decision-board validators (evidence_inspected / decision_board_correct)
    # feed mission objective results, not lab validation_results; they are
    # translated at the same result-build seam, never double-translated
    # through missions_i18n (which covers labels/board text only).
    import missions as missions_api
    from labs import missions as mission_defs

    definition = mission_defs.get_mission("op-access-after-transfer")
    assert definition is not None
    results = missions_api._mission_objective_results(definition, {}, "fr")
    messages = [r["message"] for r in results]
    assert any("carte(s) de preuve" in m for m in messages), messages
    assert any("décisions sur" in m for m in messages), messages
    english = missions_api._mission_objective_results(definition, {}, "en")
    assert any("evidence card" in r["message"] for r in english)
