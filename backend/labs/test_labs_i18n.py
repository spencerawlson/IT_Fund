"""Tests for the lab catalogue i18n overlay (backend/labs/i18n.py).

Mechanism PR #263; first content 2026-12-17: 16 labs ship complete fr+es
overlays (cybersecurity category incl. PortBlast + the two free labs);
second tranche 2026-12-17 adds the four cloud-category labs, third
tranche 2026-12-17 adds the nine linux-category labs (29 total),
fourth tranche 2026-12-18 adds four networking labs (33 total),
the other 28 serve English and report it. Injected overlays prove the
contract: per-lab all-or-nothing (partial = English whole), unknown lang
= English, referential integrity fails loud, entitlement language-blind.
"""

#: Labs translated so far (complete fr + es): first tranche + cloud + linux labs.
TRANSLATED_LAB_IDS = {
    "cyber-nmap-001", "cyber-portblast-001", "vuln-scanning-001",
    "pentest-methodology-001", "sec-pentest-web-001", "sec-logtriage-001",
    "siem-hunting-001", "sec-docker-siem-001", "sec-c2beacon-001",
    "sec-dns-typo-001", "sec-ransomware-001", "tools-wireshark-001",
    "sec-webapp-001", "sec-gitleaks-001", "net-vlan-001", "py-basics-001",
    "cloud-aws-audit-001", "cloud-terraform-001", "aws-cli-001", "aws-iam-001",
    "linux-terminal-001", "linux-users-001", "linux-permissions-001",
    "linux-ssh-001", "linux-firewall-001", "linux-services-001",
    "linux-cron-001", "linux-audit-001", "linux-hardening-001",
    "net-subnetting-001", "net-static-routing-001",
    "net-dns-connectivity-001", "net-acl-001",
}
import os
import sys
from pathlib import Path

import pytest

os.environ["COOKIE_INSECURE"] = "1"

backend_dir = Path(__file__).resolve().parents[1]
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

from fastapi.testclient import TestClient  # noqa: E402

import db  # noqa: E402
import main  # noqa: E402
from labs import i18n as labs_i18n  # noqa: E402
from labs.registry import LABS  # noqa: E402

client = TestClient(main.app)


def setup_function():
    db.configure("sqlite+pysqlite:///:memory:")
    db.init_db()
    client.cookies.clear()


def _complete_overlay(lab_id):
    view = LABS[lab_id].public_dict()
    return {
        "title": f"FR title {lab_id}",
        "description": f"FR description {lab_id}",
        "targets": {t["hostname"]: {"role": f"FR role {t['hostname']}"} for t in view["targets"]},
        "objectives": {
            o["id"]: {
                "label": f"FR label {o['id']}",
                "description": f"FR objective {o['id']}",
                "hints": [f"FR hint {i}" for i in range(len(o["hints"]))],
            }
            for o in view["objectives"]
        },
    }


# ---------- overlay_lab unit contract ----------


def test_overlay_shipped_coverage_and_unknown_lang():
    # Shipped overlay: exactly the 33 translated labs, complete in both
    # languages (all-or-nothing check passes for each), ids unchanged.
    assert set(labs_i18n.LAB_I18N) == {"fr", "es"}
    for lang in ("fr", "es"):
        assert set(labs_i18n.LAB_I18N[lang]) == TRANSLATED_LAB_IDS
        for lab_id in TRANSLATED_LAB_IDS:
            view = LABS[lab_id].public_dict()
            out, served = labs_i18n.overlay_lab(view, lang)
            assert served == lang, (lang, lab_id)
            assert out["title"] != view["title"] or lab_id == "sec-docker-siem-001"
            assert [o["id"] for o in out["objectives"]] == [o["id"] for o in view["objectives"]]
    # An untranslated lab and an unknown language serve English whole.
    view = LABS["net-ospf-001"].public_dict()
    out, served = labs_i18n.overlay_lab(view, "fr")
    assert served == "en"
    assert out is view  # untouched English view
    out, served = labs_i18n.overlay_lab(LABS["net-vlan-001"].public_dict(), "de")
    assert served == "en"


def test_overlay_complete_lab_translates_without_mutating_input():
    view = LABS["net-vlan-001"].public_dict()
    overlays = {"fr": {"net-vlan-001": _complete_overlay("net-vlan-001")}, "es": {}}
    out, served = labs_i18n.overlay_lab(view, "fr", overlays)
    assert served == "fr"
    assert out["title"] == "FR title net-vlan-001"
    assert all(o["label"].startswith("FR label") for o in out["objectives"])
    assert all(t["role"].startswith("FR role") for t in out["targets"])
    # Ids are the shared identity: progress keys never change with language.
    assert [o["id"] for o in out["objectives"]] == [o["id"] for o in view["objectives"]]
    assert view["title"] != out["title"]  # input not mutated


def test_overlay_partial_lab_serves_english_whole():
    view = LABS["net-vlan-001"].public_dict()
    partial = _complete_overlay("net-vlan-001")
    # Drop one objective: title translated, objectives not = English whole.
    partial["objectives"].pop(next(iter(partial["objectives"])))
    out, served = labs_i18n.overlay_lab(view, "fr", {"fr": {"net-vlan-001": partial}, "es": {}})
    assert served == "en"
    assert out["title"] == view["title"]
    # Wrong hints count is also partial, never a silent hint drop.
    wrong_hints = _complete_overlay("net-vlan-001")
    first = next(iter(wrong_hints["objectives"].values()))
    first["hints"] = first["hints"] + ["one hint too many"]
    out, served = labs_i18n.overlay_lab(view, "fr", {"fr": {"net-vlan-001": wrong_hints}, "es": {}})
    assert served == "en"


def test_validate_lab_i18n_referential_integrity():
    labs_i18n.validate_lab_i18n(LABS)  # shipped overlay is referentially valid
    labs_i18n.validate_lab_i18n(
        LABS, {"fr": {"net-vlan-001": _complete_overlay("net-vlan-001")}, "es": {}}
    )
    with pytest.raises(ValueError, match="unknown lab"):
        labs_i18n.validate_lab_i18n(LABS, {"fr": {"no-such-lab": {}}, "es": {}})
    bad_objective = _complete_overlay("net-vlan-001")
    bad_objective["objectives"]["no-such-objective"] = {"label": "x", "hints": []}
    with pytest.raises(ValueError, match="unknown objective"):
        labs_i18n.validate_lab_i18n(LABS, {"fr": {"net-vlan-001": bad_objective}, "es": {}})
    with pytest.raises(ValueError, match="unknown language"):
        labs_i18n.validate_lab_i18n(LABS, {"de": {}})


# ---------- definitions endpoint ----------


def test_definitions_lang_fallback_reports_english():
    r = client.get("/api/labs/definitions?lang=fr")
    assert r.status_code == 200
    body = r.json()
    assert body["lang"] == "fr"  # requested language is known…
    assert body["labs"]
    # …the 29 translated labs serve French; the rest report English.
    assert {lab["id"] for lab in body["labs"] if lab["translated"]} == TRANSLATED_LAB_IDS
    english = client.get("/api/labs/definitions").json()
    assert english["lang"] == "en"
    assert all(lab["translated"] is True for lab in english["labs"])
    fr_titles = {lab["id"]: lab["title"] for lab in body["labs"]}
    for lab in english["labs"]:
        if lab["id"] not in TRANSLATED_LAB_IDS:
            assert fr_titles[lab["id"]] == lab["title"]  # honest English fallback
    assert fr_titles["net-vlan-001"] == "VLAN et routage inter-VLAN"
    es = client.get("/api/labs/definitions?lang=es").json()
    assert {lab["id"] for lab in es["labs"] if lab["translated"]} == TRANSLATED_LAB_IDS
    # Unknown language: English, never an error.
    r = client.get("/api/labs/definitions?lang=de")
    assert r.status_code == 200
    assert r.json()["lang"] == "en"


def test_definitions_overlay_translated_lab_only(monkeypatch):
    monkeypatch.setattr(
        labs_i18n,
        "LAB_I18N",
        {"fr": {"net-vlan-001": _complete_overlay("net-vlan-001")}, "es": {}},
    )
    r = client.get("/api/labs/definitions?lang=fr")
    assert r.status_code == 200
    labs = {lab["id"]: lab for lab in r.json()["labs"]}
    assert labs["net-vlan-001"]["translated"] is True
    assert labs["net-vlan-001"]["title"] == "FR title net-vlan-001"
    others = [lab for lab_id, lab in labs.items() if lab_id != "net-vlan-001"]
    assert all(lab["translated"] is False for lab in others)
    # Spanish overlay is empty: the same lab serves English there.
    r = client.get("/api/labs/definitions?lang=es")
    labs = {lab["id"]: lab for lab in r.json()["labs"]}
    assert labs["net-vlan-001"]["translated"] is False
    assert labs["net-vlan-001"]["title"] != "FR title net-vlan-001"
