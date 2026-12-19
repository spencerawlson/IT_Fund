"""Lab catalogue i18n overlay (mechanism PR #263; first content 2026-12-17).

Lab definitions are Python dataclasses across backend/labs/definitions/*.py
with inline English strings; translated fields are NOT threaded through
every definition. Instead this module holds a server-side overlay keyed by
the stable ids that already exist — lab `id`, objective `id`, target
`hostname` — the lab analogue of the flashcards shared-UUID rule:
progress/completion is keyed by lab id + objective id, so language never
forks progress.

Shape:
    LAB_I18N = {
      "fr": { "<lab-id>": { "title": …, "description": …,
                            "targets": {"<hostname>": {"role": …}},
                            "objectives": { "<objective-id>":
                                {"label": …, "description": …,
                                 "hints": […] } } } },
      "es": { … },
    }

Rules (same fallback contract as lessons/cards):
  - Per-lab ALL-OR-NOTHING: a lab is one sitting, so a partial overlay
    (title translated, objectives not) serves the whole lab in English
    and reports it — half-translated objectives mid-lab are worse than
    honest English. `overlay_lab` returns (view, served_lang) and the API
    adds per-lab `translated` so the launcher can badge untranslated labs
    instead of mixing silently.
  - Unknown/absent lang, or a lab with no overlay, serves English.
  - Entitlement is language-blind: `lang` never affects
    _check_lab_entitlement / FREE_LAB_IDS (backend/labs/api.py). Lab text
    is server-served and stays that way — nothing premium enters the
    public bundle by construction.
  - Typed terminal commands, prompts and simulated tool output are never
    translated (settled in docs/LOCALIZATION.md). Validator messages
    are translated server-side in labs/validators_i18n.py (2026-12-19,
    after the interpolation audit); shell banners remain a later phase.

`validate_lab_i18n` is the referential-integrity check (every overlay lab
id exists, every objective id exists in that lab, hints count matches
English, every target hostname exists) — run at registry import so a
typo'd overlay fails at startup, same philosophy as validator checks in
backend/labs/registry.py.
"""
from __future__ import annotations

import copy
from typing import Any

#: Lab catalogue languages beyond English.
LAB_LANGS = ("fr", "es")

#: The overlay data lives in labs/i18n_data.py (29 complete labs fr+es:
#: cybersecurity incl. PortBlast + the two free labs + the cloud category
#: + the linux category).
#: Re-exported here so overlay_lab/validate_lab_i18n and tests keep one
#: import surface; monkeypatching labs.i18n.LAB_I18N still works because
#: overlay_lab reads this module global.
from labs.i18n_data import LAB_I18N  # noqa: E402,F401


def _is_text(value: Any) -> bool:
    return isinstance(value, str) and bool(value.strip())


def _lab_overlay_complete(view: dict[str, Any], overlay: dict[str, Any] | None) -> bool:
    """True only when the overlay covers the whole lab: title, description,
    every target role, and every objective's label (+ description where
    English has one, + the same number of hints). Anything less is a
    partial lab and serves English whole (all-or-nothing)."""
    if not overlay:
        return False
    if not _is_text(overlay.get("title")) or not _is_text(overlay.get("description")):
        return False
    targets = overlay.get("targets") or {}
    for target in view.get("targets") or []:
        if not _is_text((targets.get(target["hostname"]) or {}).get("role")):
            return False
    objectives = overlay.get("objectives") or {}
    for objective in view.get("objectives") or []:
        entry = objectives.get(objective["id"]) or {}
        if not _is_text(entry.get("label")):
            return False
        if objective.get("description") and not _is_text(entry.get("description")):
            return False
        hints = entry.get("hints")
        if not isinstance(hints, list) or len(hints) != len(objective.get("hints") or []):
            return False
        if not all(_is_text(h) for h in hints):
            return False
    return True


def overlay_lab(
    view: dict[str, Any],
    lang: str,
    overlays: dict[str, dict[str, dict[str, Any]]] | None = None,
) -> tuple[dict[str, Any], str]:
    """Overlay one lab's public_dict view in `lang`, all-or-nothing.

    Returns (view, served_lang): the translated view + `lang` when a
    complete overlay exists, else the untouched English view + "en".
    The input view is never mutated. `overlays` is injectable for tests;
    production reads LAB_I18N.
    """
    if lang not in LAB_LANGS:
        return view, "en"
    overlay = ((LAB_I18N if overlays is None else overlays).get(lang) or {}).get(view.get("id"))
    if not _lab_overlay_complete(view, overlay):
        return view, "en"
    out = copy.deepcopy(view)
    out["title"] = overlay["title"]
    out["description"] = overlay["description"]
    for target in out.get("targets") or []:
        target["role"] = overlay["targets"][target["hostname"]]["role"]
    for objective in out.get("objectives") or []:
        entry = overlay["objectives"][objective["id"]]
        objective["label"] = entry["label"]
        if objective.get("description"):
            objective["description"] = entry["description"]
        objective["hints"] = list(entry["hints"])
    return out, lang


def validate_lab_i18n(
    labs: dict[str, Any],
    overlays: dict[str, dict[str, dict[str, Any]]] | None = None,
) -> None:
    """Referential integrity for the overlay; raise ValueError on any drift.

    `labs` maps lab id -> LabDefinition (backend/labs/registry.py LABS).
    Every overlay language must be known, every lab/objective/target id
    must exist, and hints counts must match English — a translation must
    never silently attach to the wrong lab or drop a hint. Completeness
    is NOT required here: a partial overlay is legal data (it just serves
    English until complete, per overlay_lab), but a wrong id is a typo.
    """
    data = LAB_I18N if overlays is None else overlays
    for lang, by_lab in data.items():
        if lang not in LAB_LANGS:
            raise ValueError(f"labs i18n: unknown language {lang!r} (expected {LAB_LANGS})")
        for lab_id, overlay in (by_lab or {}).items():
            lab = labs.get(lab_id)
            if lab is None:
                raise ValueError(f"labs i18n: {lang} overlay names unknown lab {lab_id!r}")
            hostnames = {t.hostname for t in lab.targets}
            for hostname in (overlay.get("targets") or {}):
                if hostname not in hostnames:
                    raise ValueError(
                        f"labs i18n: {lang} overlay for {lab_id} names unknown target {hostname!r}"
                    )
            objectives = {o.id: o for o in lab.objectives}
            for objective_id, entry in (overlay.get("objectives") or {}).items():
                objective = objectives.get(objective_id)
                if objective is None:
                    raise ValueError(
                        f"labs i18n: {lang} overlay for {lab_id} names unknown objective {objective_id!r}"
                    )
                hints = (entry or {}).get("hints")
                if hints is not None and len(hints) != len(objective.hints):
                    raise ValueError(
                        f"labs i18n: {lang} overlay for {lab_id}/{objective_id} has "
                        f"{len(hints)} hints, English has {len(objective.hints)}"
                    )
