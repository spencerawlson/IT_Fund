"""Tests for the lab catalogue i18n overlay (backend/labs/i18n.py).

Mechanism only (2026-12-17): LAB_I18N ships empty, so definitions serve
English and report it. These tests inject overlays to prove the contract:
per-lab all-or-nothing (partial = English whole), unknown lang = English,
referential integrity fails loud, and entitlement is language-blind
(definitions stay public; starting a lab is what is gated).
"""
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


def test_overlay_empty_and_unknown_lang_serve_english():
    view = LABS["net-vlan-001"].public_dict()
    out, served = labs_i18n.overlay_lab(view, "fr")
    assert served == "en"
    assert out is view  # untouched English view
    out, served = labs_i18n.overlay_lab(view, "de")
    assert served == "en"
    assert labs_i18n.LAB_I18N == {"fr": {}, "es": {}}  # mechanism only, no translations yet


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
    labs_i18n.validate_lab_i18n(LABS)  # shipped empty overlay is valid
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
    # …but no lab is translated yet, so every lab reports it honestly.
    assert all(lab["translated"] is False for lab in body["labs"])
    english = client.get("/api/labs/definitions").json()
    assert english["lang"] == "en"
    assert all(lab["translated"] is True for lab in english["labs"])
    assert [lab["title"] for lab in body["labs"]] == [lab["title"] for lab in english["labs"]]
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
