"""Server-side FR/ES translation of lab validator messages (2026-12-19).

The Dec 19 audit found validator feedback ("You confirmed target.lab is
reachable.", "Still needed: ...") served in English in every lab,
including the 33 labs whose catalogue text is translated. labs/i18n.py
deferred these strings pending an interpolation audit; this module is
that phase. It is the backend analogue of the Visual Lab tr() pattern
(src/components/viz/vizI18n.js): the English string is the key, {0}/{1}
placeholders are substituted after translation, and unknown strings fall
back to English, never to a raw key.

Where messages come from: every objective validator registered in
labs/validators.py — the @validator functions across validators*.py and
definitions/*.py, the factory tables in validators.py, helper returns
(_least_privilege_check, _mode_check, _service_running, _posture_check),
the "missing/problems/details" fragments those validators join into a
message, plus the provider/mission objective messages in
EXTRA_TEMPLATES. `extract_validator_templates` enumerates all of them
from the source by AST, and the coverage test
(test_validators_i18n.py) fails if a template lacks fr/es entries — a
new validator message cannot silently ship English-only.

Storage stays language-neutral: sessions keep the English message in
validation_results and translate only at result-build/serialization
time (LabSession.public_dict(lang), mission objective results), so
progress never forks by language and switching language mid-lab
re-renders the same results. Commands, code, identifiers and simulated
tool output inside a message stay English verbatim (settled in
docs/LOCALIZATION.md); shell banners are a separate audit item and are
not covered here.
"""
from __future__ import annotations

import ast
import re
from pathlib import Path
from typing import Any

from labs.validators_i18n_data import VALIDATOR_MESSAGES

#: Validator-message languages beyond English (fr is fr-FR).
VALIDATOR_LANGS = ("fr", "es")

#: Objective messages that do not come from a @validator function:
#: the providers' unknown-objective guards (providers/mock.py,
#: providers/docker.py), the mission objective fallbacks
#: (backend/missions.py), and the subnetting problem titles
#: (labs/subnet_math.py) interpolated into '"{0}" solved correctly.'.
EXTRA_TEMPLATES = frozenset({
    "Unknown objective.",
    "No validator configured.",
    "The lab session is no longer available.",
    "Could not evaluate this objective.",
    "CIDR notation",
    "Network and broadcast addresses",
    "Usable host range",
    "Usable host count",
    "VLSM allocation",
    "Route summarization",
    "IPv6 subnetting",
    "Full subnet analysis",
})

_PLACEHOLDER = re.compile(r"\{(\d+)\}")


def _pattern(template: str, capture: str) -> re.Pattern[str]:
    """Anchored regex for a template: literals escaped, {n} captures."""
    parts = _PLACEHOLDER.split(template)
    # split with one group alternates literal, index, literal, index, ...
    regex = "".join(
        re.escape(part) if i % 2 == 0 else capture
        for i, part in enumerate(parts)
    )
    return re.compile(f"^{regex}$", re.DOTALL)


def _literal_len(template: str) -> int:
    return len(_PLACEHOLDER.sub("", template))


# Pattern templates, longest literal first so a specific message
# ("Still needed: {0}.") always wins over a generic one ("{0}.").
_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (_pattern(template, r"(.+?)"), template)
    for template in sorted(
        (t for t in VALIDATOR_MESSAGES if _PLACEHOLDER.search(t)),
        key=_literal_len,
        reverse=True,
    )
]

# Fragment templates that can appear inside a captured value rather than
# as the whole message (joined lists, per-item detail): no sentence-final
# punctuation, some literal text to anchor on. Captures are bounded by
# the list separators so one item cannot swallow the next.
_FRAGMENT_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (
        re.compile(
            "".join(
                re.escape(part) if i % 2 == 0 else r"([^,;]+)"
                for i, part in enumerate(_PLACEHOLDER.split(template))
            )
        ),
        template,
    )
    for template in sorted(
        (
            t for t in VALIDATOR_MESSAGES
            if _PLACEHOLDER.search(t)
            and not t.rstrip().endswith((".", "?", "!"))
            and _literal_len(t) >= 3
        ),
        key=_literal_len,
        reverse=True,
    )
]

# Exact fragments long enough to replace as substrings of a capture
# (space-joined fragment lists). Short/common words are excluded so a
# command or identifier containing them is never rewritten.
_SUBSTRING_FRAGMENTS = sorted(
    (t for t in VALIDATOR_MESSAGES if not _PLACEHOLDER.search(t) and len(t) >= 12),
    key=len,
    reverse=True,
)


def _render(template: str, lang: str, captures: list[str], depth: int) -> str:
    """The template's translation with captures substituted (each capture
    fragment-translated first, so joined English fragments inside an
    interpolated value do not leak through)."""
    out = VALIDATOR_MESSAGES[template][lang]
    for i, capture in enumerate(captures):
        out = out.replace("{%d}" % i, _translate_capture(capture, lang, depth + 1))
    return out


def _translate_capture(value: str, lang: str, depth: int) -> str:
    """Translate an interpolated value when it is itself validator prose:
    a whole fragment template, a '; '/, '-joined fragment list, an inner
    per-item fragment, or known fragments embedded in a longer value.
    Anything else (targets, counts, commands, identifiers) is returned
    unchanged."""
    if depth > 3 or not value:
        return value
    if value in VALIDATOR_MESSAGES:
        return VALIDATOR_MESSAGES[value][lang]
    # Per-item fragments first when the value is a list of them: a whole-
    # value pattern match would swallow the later items into its last
    # capture ("A (got yes, want no), B (got unset, want no)").
    for pattern, template in _FRAGMENT_PATTERNS:
        if "," not in _PLACEHOLDER.sub("", template):
            continue

        def _item_sub(match: re.Match[str], _template: str = template) -> str:
            return _render(_template, lang, list(match.groups()), depth)

        replaced, count = pattern.subn(_item_sub, value)
        if count and replaced != value:
            # Sibling fragments in the same capture ("missing: ...;
            # incorrect: a (you: 1, expected: 2)") still need translating;
            # already-translated segments fall through unchanged.
            if "; " in replaced:
                return "; ".join(
                    _translate_capture(part, lang, depth + 1)
                    for part in replaced.split("; ")
                )
            return replaced
    for pattern, template in _PATTERNS:
        hit = pattern.match(value)
        if hit:
            return _render(template, lang, list(hit.groups()), depth)
    # Inner per-item fragments, e.g. the sshd detail list
    # "PermitRootLogin (got yes, want no), ..." inside one capture.
    for pattern, template in _FRAGMENT_PATTERNS:
        def _sub(match: re.Match[str], _template: str = template) -> str:
            return _render(_template, lang, list(match.groups()), depth)

        replaced, count = pattern.subn(_sub, value)
        if count and replaced != value:
            return replaced
    for separator in ("; ", ", "):
        if separator in value:
            parts = value.split(separator)
            translated = [_translate_capture(part, lang, depth + 1) for part in parts]
            if translated != parts:
                return separator.join(translated)
    # The one ' and '-joined fragment list (k8s crashloop todo commands):
    # translate the conjunction only when both sides are known fragments,
    # so prose or identifiers containing "and" are never rewritten.
    if " and " in value:
        parts = value.split(" and ")
        if all(part in VALIDATOR_MESSAGES for part in parts):
            conjunction = " et " if lang == "fr" else " y "
            return conjunction.join(VALIDATOR_MESSAGES[part][lang] for part in parts)
    out = value
    for fragment in _SUBSTRING_FRAGMENTS:
        if fragment in out:
            out = out.replace(fragment, VALIDATOR_MESSAGES[fragment][lang])
    return out


def translate_validator_message(message: Any, lang: str) -> Any:
    """`message` in `lang` (fr/es), English for en/unknown/unmatched.

    Non-string and empty messages pass through untouched, so callers can
    apply this unconditionally at result-build time."""
    if lang not in VALIDATOR_LANGS or not isinstance(message, str) or not message:
        return message
    if message in VALIDATOR_MESSAGES:
        return VALIDATOR_MESSAGES[message][lang]
    for pattern, template in _PATTERNS:
        hit = pattern.match(message)
        if hit:
            return _render(template, lang, list(hit.groups()), 0)
    return message


# ---- coverage extraction (used by test_validators_i18n.py) ----

_FRAGMENT_LISTS = frozenset({"missing", "problems", "details", "todo"})
_TODO_HELPERS = frozenset({"_mode_check", "_service_running", "_posture_check"})


def _expr_template(node: ast.AST) -> str | None:
    """Constant / f-string / string-concat expression -> template with
    {0}/{1}/... placeholders, or None for a non-string expression."""
    if not isinstance(node, (ast.Constant, ast.JoinedStr)) and not (
        isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add)
    ):
        return None
    parts: list[str] = []
    counter = 0

    def walk(nd: ast.AST) -> None:
        nonlocal counter
        if isinstance(nd, ast.Constant) and isinstance(nd.value, str):
            parts.append(nd.value)
        elif isinstance(nd, ast.JoinedStr):
            for value in nd.values:
                if isinstance(value, ast.Constant):
                    parts.append(str(value.value))
                else:
                    parts.append("{%d}" % counter)
                    counter += 1
        elif isinstance(nd, ast.BinOp) and isinstance(nd.op, ast.Add):
            walk(nd.left)
            walk(nd.right)
        else:
            parts.append("{%d}" % counter)
            counter += 1

    walk(node)
    return "".join(parts)


def _is_validator(fn: ast.FunctionDef) -> bool:
    return any(
        isinstance(d, ast.Call) and getattr(d.func, "id", None) == "validator"
        for d in fn.decorator_list
    )


def extract_validator_templates(labs_dir: Path | None = None) -> set[str]:
    """Every English message template a validator can return, from source.

    Covers @validator returns, helper returns, factory tables, todo
    strings passed to helpers, joined-list fragments (including inner
    generator fragments), detail/barrier assignments, tuple-of-tuples
    labels, placeholder fallback literals, and EXTRA_TEMPLATES."""
    root = labs_dir or Path(__file__).resolve().parent
    templates: set[str] = set(EXTRA_TEMPLATES)

    def add(template: str | None) -> None:
        if template:
            templates.add(template)

    for path in sorted(root.rglob("*.py")):
        if path.name.startswith("test_"):
            continue
        source = path.read_text(encoding="utf-8")
        if "@validator(" not in source:
            continue
        tree = ast.parse(source)
        # Factory tables: module-level `for key, ok, todo in [(...), ...]`.
        for node in tree.body:
            if isinstance(node, ast.For) and isinstance(node.iter, ast.List):
                for elt in node.iter.elts:
                    if (
                        isinstance(elt, ast.Tuple)
                        and len(elt.elts) == 3
                        and all(
                            isinstance(e, ast.Constant) and isinstance(e.value, str)
                            for e in elt.elts
                        )
                    ):
                        add(elt.elts[1].value)
                        add(elt.elts[2].value)
        for fn in (n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)):
            is_validator = _is_validator(fn)
            for sub in ast.walk(fn):
                if isinstance(sub, ast.Return) and isinstance(sub.value, ast.Tuple):
                    elts = sub.value.elts
                    if (
                        len(elts) == 3
                        and isinstance(elts[0], ast.Constant)
                        and isinstance(elts[0].value, bool)
                    ):
                        add(_expr_template(elts[1]))
                    elif (
                        len(elts) == 2
                        and isinstance(elts[1], ast.Tuple)
                        and len(elts[1].elts) == 3
                    ):
                        add(_expr_template(elts[1].elts[1]))
                if not is_validator:
                    continue
                if (
                    isinstance(sub, ast.Call)
                    and getattr(sub.func, "id", None) in _TODO_HELPERS
                    and sub.args
                    and isinstance(sub.args[-1], ast.Constant)
                ):
                    add(sub.args[-1].value)
                if (
                    isinstance(sub, ast.Call)
                    and isinstance(sub.func, ast.Attribute)
                    and sub.func.attr == "append"
                    and isinstance(sub.func.value, ast.Name)
                    and sub.func.value.id in _FRAGMENT_LISTS
                    and sub.args
                ):
                    add(_expr_template(sub.args[0]))
                    for inner in ast.walk(sub.args[0]):
                        if isinstance(inner, ast.GeneratorExp):
                            add(_expr_template(inner.elt))
                if (
                    isinstance(sub, ast.Call)
                    and isinstance(sub.func, ast.Attribute)
                    and sub.func.attr == "join"
                    and sub.args
                    and isinstance(sub.args[0], ast.GeneratorExp)
                ):
                    add(_expr_template(sub.args[0].elt))
                if isinstance(sub, (ast.Assign, ast.AugAssign)):
                    targets = sub.targets if isinstance(sub, ast.Assign) else [sub.target]
                    names = [t.id for t in targets if isinstance(t, ast.Name)]
                    if any(name in ("detail", "barrier") for name in names):
                        values = (
                            [sub.value.body, sub.value.orelse]
                            if isinstance(sub.value, ast.IfExp)
                            else [sub.value]
                        )
                        for value in values:
                            if isinstance(value, (ast.JoinedStr, ast.Constant)):
                                add(_expr_template(value))
                            elif isinstance(value, ast.BoolOp):
                                for operand in value.values:
                                    if isinstance(operand, ast.Constant) and isinstance(
                                        operand.value, str
                                    ):
                                        add(operand.value)
                if (
                    isinstance(sub, ast.Tuple)
                    and sub.elts
                    and all(
                        isinstance(e, ast.Tuple) and len(e.elts) >= 2 for e in sub.elts
                    )
                ):
                    for elt in sub.elts:
                        for cell in elt.elts:
                            if (
                                isinstance(cell, ast.Constant)
                                and isinstance(cell.value, str)
                                and " " in cell.value
                            ):
                                add(cell.value)
                if isinstance(sub, ast.JoinedStr):
                    for value in sub.values:
                        if isinstance(value, ast.FormattedValue) and isinstance(
                            value.value, ast.BoolOp
                        ):
                            for operand in value.value.values:
                                if isinstance(operand, ast.Constant) and isinstance(
                                    operand.value, str
                                ):
                                    add(operand.value)
    return templates
