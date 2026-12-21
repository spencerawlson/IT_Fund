"""Cyber Missions: story framing over a real lab, plus lab-optional
decision-board missions (CISSP Phase 2).

A lab mission wraps one lab: the same lab objectives, validated the same
way, plus a small set of mission-only objectives (investigate, document,
report) validated against the mission attempt's own findings dict. The
mission never changes what runs or what validates in the lab itself.

A decision-board mission wraps NO lab (lab_id is None, the attempt's
lab_session_id is NULL): the learner inspects evidence cards, makes gated
decisions, documents and files the same report. Shape dispatch is explicit
(`shape`): "lab-soc" | "lab-terminal" | "decision-board" — the frontend
renders by shape, never by guessing from the mission id.

Registry: id -> definition, validated once at import (mirroring
labs/registry.py) — every objective must reference a validator that exists,
so a mistyped validator name fails at startup rather than mid-mission.
"""
from __future__ import annotations

import copy
from dataclasses import dataclass, field
from typing import Any

from labs.i18n_data import LAB_I18N
from labs.missions_i18n import mission_overlay, translations_pending as _pending
from labs.registry import get_lab
from labs.validators import VALIDATORS

#: Devices the learner must inspect in the SOC view for op-broken-shield.
TOPOLOGY_DEVICES = ["R1", "PC1", "GUEST", "SRV"]


@dataclass(frozen=True)
class MissionObjective:
    id: str
    label: str
    validator: str  # name resolved via validators.VALIDATORS; unknown names are rejected at load
    args: dict[str, Any] = field(default_factory=dict)
    hints: list[str] = field(default_factory=list)


MISSION_SHAPES = ("lab-soc", "lab-terminal", "decision-board")


@dataclass(frozen=True)
class MissionDefinition:
    id: str
    #: Wrapped lab, or None for a lab-optional decision-board mission.
    lab_id: str | None
    lesson_id: str
    cissp_domain: int
    version: int
    callsign: str
    difficulty: str
    estimated_minutes: int
    briefing: list[str]
    debrief_win: str
    debrief_fail: str
    scoring: dict[str, int]
    #: XP for a first completion of THIS mission (the single source of truth
    #: for the advertised amount and the award — see _first_time_xp in
    #: backend/missions.py). Separate from the lab's own once-per-lab XP
    #: (50 lab + 30 lesson, paid when the lab session completes): a learner
    #: who did the lab standalone first still earns the full mission XP.
    xp: int = 80
    #: Mission-only objectives. The lab's own objectives (from the wrapped
    #: lab definition) come first in every combined view; see all_objectives().
    objectives: list[MissionObjective] = field(default_factory=list)
    #: Explicit frontend/backend shape dispatch (see MISSION_SHAPES).
    shape: str = "lab-terminal"
    title: str = ""
    #: Content language. Decision-board missions ship English-first with
    #: FR/ES identified as pending follow-up — never labelled translated.
    language: str = "en"
    translations_pending: list[str] = field(default_factory=list)
    #: Decision-board content: {"evidence": [{id,title,body}],
    #: "decisions": [{id,prompt,options:[{id,label}]}]}. Correct answers
    #: live only in the decisions objective's validator args, never here.
    board: dict[str, Any] | None = None

    def lab_objectives(self) -> list:
        if self.lab_id is None:
            return []
        lab = get_lab(self.lab_id)
        if lab is None:
            raise ValueError(f"mission {self.id} references unknown lab {self.lab_id!r}")
        return list(lab.objectives)

    def all_objectives(self) -> list:
        """Lab objectives first, then the mission-only ones, in order."""
        return self.lab_objectives() + list(self.objectives)

    def public_list_dict(self, lang: str = "en") -> dict[str, Any]:
        overlay, served = mission_overlay(self, lang)
        return {
            "id": self.id,
            "lab_id": self.lab_id,
            "callsign": overlay["callsign"] if overlay else self.callsign,
            "title": overlay["title"] if overlay else self.title,
            "shape": self.shape,
            "language": served,
            "translations_pending": _pending(self),
            "lesson_id": self.lesson_id,
            "cissp_domain": self.cissp_domain,
            "difficulty": self.difficulty,
            "estimated_minutes": self.estimated_minutes,
            "xp": self.xp,
        }

    def public_dict(self, lang: str = "en") -> dict[str, Any]:
        """Full public view: briefing, objectives (id/label/hints only) and
        scoring — no validator names or args, which are server-side. The
        decision board (evidence + decision options) is public to entitled
        learners; which option is correct never leaves the server."""
        overlay, _served = mission_overlay(self, lang)
        view = self.public_list_dict(lang)
        objectives = []
        lab_overlay = {}
        if overlay and self.lab_id:
            lab_overlay = ((LAB_I18N.get(lang) or {}).get(self.lab_id) or {}).get("objectives") or {}
        for o in self.all_objectives():
            entry = (overlay or {}).get("objectives", {}).get(o.id) or lab_overlay.get(o.id)
            objectives.append({
                "id": o.id,
                "label": entry["label"] if entry else o.label,
                "hints": list(entry["hints"]) if entry else list(o.hints),
            })
        board = copy.deepcopy(self.board) if self.board else None
        if board and overlay:
            for card in board["evidence"]:
                entry = overlay["board"]["evidence"][card["id"]]
                card["title"], card["body"] = entry["title"], entry["body"]
            for decision in board["decisions"]:
                entry = overlay["board"]["decisions"][decision["id"]]
                decision["prompt"] = entry["prompt"]
                for option in decision["options"]:
                    option["label"] = entry["options"][option["id"]]
        view.update({
            "briefing": list(overlay["briefing"]) if overlay else list(self.briefing),
            "objectives": objectives,
            "scoring": dict(self.scoring),
            "debrief_win": overlay["debrief_win"] if overlay else self.debrief_win,
            "debrief_fail": overlay["debrief_fail"] if overlay else self.debrief_fail,
            "board": board,
        })
        return view

    def localized_objective_label(self, objective_id: str, lang: str, fallback: str) -> str:
        overlay, _ = mission_overlay(self, lang)
        entry = (overlay or {}).get("objectives", {}).get(objective_id)
        if not entry and overlay and self.lab_id:
            entry = (((LAB_I18N.get(lang) or {}).get(self.lab_id) or {})
                     .get("objectives") or {}).get(objective_id)
        return entry["label"] if entry and entry.get("label") else fallback

    def localized_debrief_win(self, lang: str) -> str:
        overlay, _ = mission_overlay(self, lang)
        return overlay["debrief_win"] if overlay else self.debrief_win


def initial_findings() -> dict[str, Any]:
    """The versioned mission-findings schema for a fresh attempt (v1)."""
    return {
        "version": 1,
        "topology": {"inspected": []},
        "firewall": {"inspected": False},
        "incident_report": {"summary": "", "root_cause": "", "fix": "", "submitted": False},
        # Draft report text, saved as the learner types (save_draft action).
        # Kept apart from incident_report on purpose: the document validator
        # reads incident_report only, so a draft can never pass the document
        # objective on its own. Cleared when the report is filed.
        "incident_report_draft": {"summary": "", "root_cause": "", "fix": ""},
        # The flood finding for op-packet-flood (report_flooder action):
        # which host is flooding, and what kind of flood. Empty until the
        # learner reports it; the flood_source_identified validator checks
        # it against the ground truth in flood.pcap.
        "flood": {"source_ip": "", "flood_type": ""},
        # Decision-board findings (CISSP Phase 2): evidence cards the
        # learner has inspected, and the option chosen per decision.
        # Decisions are gated server-side on full evidence inspection.
        "evidence_inspected": [],
        "decisions": {},
    }


def copy_findings(findings: dict[str, Any] | None) -> dict[str, Any]:
    """Deep-copy stored findings, repairing a missing/legacy shape into v1."""
    base = initial_findings()
    if not isinstance(findings, dict):
        return base
    out = copy.deepcopy(base)
    out.update({k: copy.deepcopy(v) for k, v in findings.items() if k in base})
    if not isinstance(out.get("topology"), dict):
        out["topology"] = {"inspected": []}
    if not isinstance(out["topology"].get("inspected"), list):
        out["topology"]["inspected"] = []
    if not isinstance(out.get("firewall"), dict):
        out["firewall"] = {"inspected": False}
    if not isinstance(out.get("incident_report"), dict):
        out["incident_report"] = {"summary": "", "root_cause": "", "fix": "", "submitted": False}
    if not isinstance(out.get("flood"), dict):
        out["flood"] = {"source_ip": "", "flood_type": ""}
    if not isinstance(out.get("evidence_inspected"), list):
        out["evidence_inspected"] = []
    if not isinstance(out.get("decisions"), dict):
        out["decisions"] = {}
    return out


BROKEN_SHIELD = MissionDefinition(
    id="op-broken-shield",
    lab_id="net-acl-001",
    lesson_id="net-security",
    cissp_domain=4,
    version=1,
    callsign="OPERATION BROKEN SHIELD",
    difficulty="beginner",
    estimated_minutes=30,
    briefing=[
        "Orion Technologies — unauthorized traffic detected between two network segments. Sensitive resources may be exposed.",
        "Investigate the topology, inspect the firewall policies, and find the unauthorized path.",
        "Correct the configuration with least privilege — block the intruder, keep legitimate traffic flowing — then document the incident and file your report.",
        "Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after changing the firewall, run `check` to re-validate first.",
    ],
    debrief_win=(
        "Mission complete, Agent. The unauthorized path is closed, legitimate traffic is flowing, "
        "and your report is filed. That is least privilege in practice — default deny, explicitly "
        "allow only what is required."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — the network is only "
        "secure when the guest is blocked and trusted hosts still pass."
    ),
    scoring={"per_objective": 10, "completion_bonus": 10},
    # First-completion award (see the xp field): 80, matching the 50 XP lab
    # rate + 30 XP lesson bonus the lab path pays — the mission pays its own
    # 80 on top, once per mission, even if the lab was done standalone first.
    xp=80,
    shape="lab-soc",
    title="Operation Broken Shield",
    objectives=[
        MissionObjective(
            id="topology",
            label="Examine the network topology",
            validator="topology_inspected",
            args={"devices": list(TOPOLOGY_DEVICES)},
            hints=["Open the SOC view and click each device: R1, PC1, GUEST, SRV"],
        ),
        MissionObjective(
            id="firewall-inspect",
            label="Inspect the firewall policies",
            validator="firewall_policy_inspected",
            hints=["Open the firewall console and review the current rules — an empty ACL is the incident"],
        ),
        MissionObjective(
            id="document",
            label="Document the incident",
            validator="incident_documented",
            hints=["Write what happened, the unauthorized path, and the fix you applied"],
        ),
        MissionObjective(
            id="report",
            label="Submit the mission report",
            validator="incident_report_submitted",
            hints=["File the report once every other objective passes"],
        ),
    ],
)

PACKET_FLOOD = MissionDefinition(
    id="op-packet-flood",
    lab_id="tools-wireshark-001",
    lesson_id="net-troubleshoot",
    cissp_domain=4,
    version=1,
    callsign="OPERATION PACKET FLOOD",
    difficulty="intermediate",
    estimated_minutes=30,
    # Grounded in the net-troubleshoot lesson (CompTIA seven-step method):
    # step 1 identify the problem (users report the symptoms), the lesson's
    # own line "Wireshark (or tcpdump on the command line) captures packets
    # for deep analysis", step 7 document. The frontend copy in
    # src/data/missions.js must match this briefing line for line — the
    # splitBriefing test asserts the split on both wordings.
    briefing=[
        "Orion Technologies — the intranet barely responds and the link is saturated. Users report the network crawling, and nobody knows why yet.",
        "Investigate the network segment: capture the traffic with Wireshark or tcpdump, and find which host is flooding it — and what kind of flood it is.",
        "Once you know the source, correct the configuration to stop the flood at its source and keep legitimate traffic flowing — then document the incident and file your report.",
        "Check where you stand in the Mission Console below: run `objectives` for the list, `progress` for the count, and `hint` when you are stuck. The terminal is the only place your progress is shown — after capturing, run `check` to re-validate first.",
    ],
    debrief_win=(
        "Mission complete, Agent. The flood is traced to its source, the network is breathing "
        "again, and your report is filed. That is troubleshooting in practice — identify, "
        "theorise, test, then document."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — the flood is "
        "only found when you can name the host and the kind of flood it is."
    ),
    scoring={"per_objective": 10, "completion_bonus": 10},
    # Same XP rule as Broken Shield: 80 on first completion, replays 0.
    xp=80,
    shape="lab-terminal",
    title="Operation Packet Flood",
    objectives=[
        MissionObjective(
            id="flood-source",
            label="Name the flooding host and the flood type",
            validator="flood_source_identified",
            # Ground truth baked into flood.pcap — keep in sync with
            # backend/labs/images/seeds/tools-wireshark-001/gen_pcap.py
            # (FLOOD_SOURCE_IP / FLOOD_TYPE). A SYN flood from one internal
            # host: unambiguous, classic, and clearest in tshark.
            args={"source_ip": "10.10.10.9",
                  "flood_types": ["syn flood", "tcp syn flood", "syn"]},
            hints=[
                "Count packets per source: tshark -r flood.pcap -T fields -e ip.src | sort | uniq -c | sort -n",
                "Once you have the source, look at what its packets actually are — flags, ports, and whether any handshake completes",
            ],
        ),
        MissionObjective(
            id="document",
            label="Document the incident",
            validator="incident_documented",
            hints=["Write what happened, the flooding host and flood type, and the fix you applied"],
        ),
        MissionObjective(
            id="report",
            label="Submit the mission report",
            validator="incident_report_submitted",
            hints=["File the report once every other objective passes"],
        ),
    ],
)

def _decision_mission(*, evidence, decisions, answers, **kwargs) -> MissionDefinition:
    """Build a lab-optional decision-board mission with the shared objective
    set: inspect every evidence card, make every decision correctly,
    document, file. Scoring is set so a complete run totals 100, matching
    the lab missions (9 objectives x 10 + 10); XP is the same 80 on first
    completion, 0 on replay."""
    return MissionDefinition(
        lab_id=None,
        shape="decision-board",
        language="en",
        scoring={"per_objective": 20, "completion_bonus": 20},
        xp=80,
        board={"evidence": evidence, "decisions": decisions},
        objectives=[
            MissionObjective(
                id="evidence",
                label="Inspect every evidence card",
                validator="evidence_inspected",
                args={"evidence": [e["id"] for e in evidence]},
                hints=["Open each evidence card before deciding — decisions unlock once the evidence is complete"],
            ),
            MissionObjective(
                id="decisions",
                label="Make every decision correctly",
                validator="decision_board_correct",
                args={"answers": dict(answers)},
                hints=["Re-read the evidence: the right call protects the business without keeping access or assurance nobody verified"],
            ),
            MissionObjective(
                id="document",
                label="Document the incident",
                validator="incident_documented",
                hints=["Write what happened, the root cause, and the fix you chose"],
            ),
            MissionObjective(
                id="report",
                label="Submit the mission report",
                validator="incident_report_submitted",
                hints=["File the report once every other objective passes"],
            ),
        ],
        **kwargs,
    )


# CISSP Phase 2, Domain 5 (Identity and Access Management). Fictional
# company and people; FR/ES overlay in labs/missions_i18n.py.
ACCESS_AFTER_TRANSFER = _decision_mission(
    id="op-access-after-transfer",
    lesson_id="cissp-d5",
    cissp_domain=5,
    version=1,
    callsign="ACCESS AFTER THE TRANSFER",
    title="Access After the Transfer",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — an internal transfer went through last week, and the access review just flagged what came with it.",
        "Inspect the evidence: the transfer ticket, the entitlement report, and the approval log. Then decide what happens to the inherited access, the new role, and the approvals already made.",
        "Correct the access with least privilege and separation of duties — keep legitimate work flowing — then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. The inherited approvals are gone, the new role holds only what "
        "its owner approved, and the approvals made in the gap are accounted for. That is the "
        "identity lifecycle in practice — a transfer removes the old job's access before it adds the new one."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — access is only "
        "correct when the old role is removed, the new one is owner-approved, and the gap is reviewed."
    ),
    evidence=[
        {
            "id": "transfer-ticket",
            "title": "Transfer ticket",
            "body": "Maya R. moved from Payroll to Sales on Monday. The ticket says: 'Add Sales discount-approval role.' Nothing on the ticket removes her Payroll payment-approval role, and no data owner signed either side of the change.",
        },
        {
            "id": "entitlement-report",
            "title": "Entitlement report",
            "body": "Maya currently holds BOTH payroll payment approval and sales discount approval. Either role alone is legitimate for its team; together they let one person approve a discounted sale and approve the payment that settles it.",
        },
        {
            "id": "approval-log",
            "title": "Approval log",
            "body": "Since the transfer, Maya approved two payroll payments and one sales discount. All three look like ordinary business, but all were approved under a combination of rights she should never have held at once.",
        },
        {
            "id": "manager-note",
            "title": "Manager note",
            "body": "Maya's new manager writes: 'She is trusted and busy — can we leave both roles until the annual review? Sales needs her discount approvals this week.'",
        },
    ],
    decisions=[
        {
            "id": "inherited-access",
            "prompt": "What happens to Maya's payroll payment-approval rights?",
            "options": [
                {"id": "keep-until-review", "label": "Leave them until the annual access review; she is trusted"},
                {"id": "remove-now", "label": "Remove them now — the transfer ended that job's access"},
                {"id": "manager-countersign", "label": "Keep them, but require her manager to countersign each approval"},
            ],
        },
        {
            "id": "new-role",
            "prompt": "How should her Sales discount-approval access be handled?",
            "options": [
                {"id": "owner-approve-recertify", "label": "Have the Sales data owner approve only what the role needs, then recertify her entitlements"},
                {"id": "ticket-is-enough", "label": "The transfer ticket already granted it, so nothing more is needed"},
                {"id": "remove-sales", "label": "Remove the Sales role too, since the ticket was flawed"},
            ],
        },
        {
            "id": "gap-approvals",
            "prompt": "What about the three approvals Maya made while holding both roles?",
            "options": [
                {"id": "ignore-ordinary", "label": "Ignore them — they look like ordinary business"},
                {"id": "accuse-fraud", "label": "Treat them as fraud and suspend Maya immediately"},
                {"id": "independent-review", "label": "Have them independently reviewed and document the outcome"},
            ],
        },
    ],
    answers={
        "inherited-access": "remove-now",
        "new-role": "owner-approve-recertify",
        "gap-approvals": "independent-review",
    },
)

# CISSP Phase 2, Domain 6 (Security Assessment and Testing). Fictional
# company; FR/ES overlay in labs/missions_i18n.py.
RESTORE_BEFORE_SIGNOFF = _decision_mission(
    id="op-restore-before-signoff",
    lesson_id="cissp-d6",
    cissp_domain=6,
    version=1,
    callsign="RESTORE BEFORE YOU SIGN OFF",
    title="Restore Before You Sign Off",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — the backup dashboard has been green for 90 days, and the audit committee wants a signature saying recovery objectives are met.",
        "Inspect the evidence: the backup report, the restore history, the recovery objectives, and the change log. Then decide what proof is enough, how to test safely, and what the sign-off may honestly say.",
        "Verify before you assure — a green job is not a restored system — then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. Recovery is proven by a restore, not by a dashboard: integrity "
        "checked, the application back, RTO and RPO measured against the objectives. That is "
        "assessment in practice — evidence first, signature second."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — nobody signs off "
        "recovery that has never been restored."
    ),
    evidence=[
        {
            "id": "backup-report",
            "title": "Backup report",
            "body": "Every nightly backup job has succeeded for 90 days. Job logs confirm data was written; nothing in the report reads it back or checks integrity.",
        },
        {
            "id": "restore-history",
            "title": "Restore history",
            "body": "No restore of the order system has ever been tested. The last restore of any system was a single file, two years ago, by an engineer who has since left.",
        },
        {
            "id": "recovery-objectives",
            "title": "Recovery objectives",
            "body": "The business requires the order system back within 4 hours (RTO) with at most 24 hours of data loss (RPO). Nobody has measured how long a full restore actually takes.",
        },
        {
            "id": "change-log",
            "title": "Change log",
            "body": "Six weeks ago the backup agent was upgraded and the encryption keys were rotated. Backups since then use the new keys; whether the restore path has the right keys is untested.",
        },
    ],
    decisions=[
        {
            "id": "signoff-now",
            "prompt": "The committee wants the sign-off today. What do you do?",
            "options": [
                {"id": "sign-green", "label": "Sign — 90 days of green jobs is objective evidence"},
                {"id": "sign-footnote", "label": "Sign with a footnote that restores are untested"},
                {"id": "decline-until-restore", "label": "Decline until a restore test proves recovery"},
            ],
        },
        {
            "id": "test-method",
            "prompt": "How should recovery be tested?",
            "options": [
                {"id": "isolated-restore", "label": "Restore into an isolated environment; verify integrity, application recovery and actual RTO/RPO"},
                {"id": "production-failover", "label": "Fail production over tonight to prove it under real conditions"},
                {"id": "read-logs", "label": "Re-read the backup job logs carefully and file them as evidence"},
            ],
        },
        {
            "id": "after-test",
            "prompt": "The isolated restore works but takes 6 hours, past the 4-hour RTO. What goes in the report?",
            "options": [
                {"id": "round-down", "label": "Report the RTO as met — 6 hours is close enough"},
                {"id": "honest-gap", "label": "Report the gap honestly with a remediation plan and retest date"},
                {"id": "hide-result", "label": "Omit the timing; the restore succeeded, which is what matters"},
            ],
        },
    ],
    answers={
        "signoff-now": "decline-until-restore",
        "test-method": "isolated-restore",
        "after-test": "honest-gap",
    },
)

# Audit 2026-12-21 item 5 (C-101): one decision-board mission per CISSP
# domain that had none (1, 2, 3, 7, 8), so missions cover 8/8 domains.
# Original Orion Technologies scenarios; FR/ES overlays in
# labs/missions_i18n.py. Spoken SOC lines for these five are NOT yet
# pre-rendered (see backend/test_briefing_audio_decision.py) — playback
# falls back to the backend voice until the render pass adds them.

# Domain 1 (Security and Risk Management): risk acceptance authority.
RISK_ACCEPTED_IN_SILENCE = _decision_mission(
    id="op-risk-accepted-in-silence",
    lesson_id="cissp-d1",
    cissp_domain=1,
    version=1,
    callsign="RISK ACCEPTED IN SILENCE",
    title="Risk Accepted in Silence",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — a security exception for the customer portal expired four months ago, and the portal is still running on the exception's terms.",
        "Inspect the evidence: the expired exception, the risk assessment, the business deadline, and the policy. Then decide who may accept this risk, what protects customers meanwhile, and what gets reported.",
        "Nobody may accept a risk they do not own — put the decision with its owner, protect the business while it decides, then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. The expired exception is escalated to the risk owner, customers "
        "are protected by interim controls with a hard expiry, and the decision is on the record. "
        "That is risk management in practice — security advises, the business owner accepts."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — an expired exception "
        "nobody re-approved is risk accepted in silence."
    ),
    evidence=[
        {
            "id": "expired-exception",
            "title": "Expired exception",
            "body": "The portal was allowed to skip multi-factor authentication for legacy customers for 90 days while a migration finished. The exception expired four months ago; the migration stalled and nobody renewed or revoked it.",
        },
        {
            "id": "risk-assessment",
            "title": "Risk assessment",
            "body": "Credential-stuffing attacks against the portal have tripled. A breach of legacy accounts would expose personal data, trigger regulator notification, and cost far more than the migration the exception was buying time for.",
        },
        {
            "id": "business-deadline",
            "title": "Business deadline",
            "body": "The portal's business owner says forcing MFA now would lock out legacy customers during the busiest quarter and asks security to 'just extend it quietly' until January.",
        },
        {
            "id": "policy",
            "title": "Policy",
            "body": "Policy: exceptions need a named risk owner, compensating controls, and an expiry date. Only the business owner of the asset may accept residual risk above the appetite threshold; security recommends, it does not accept.",
        },
    ],
    decisions=[
        {
            "id": "who-accepts",
            "prompt": "The exception is expired and the risk is above appetite. Who decides what happens next?",
            "options": [
                {"id": "security-extends", "label": "Security extends it quietly, as the business owner asked"},
                {"id": "owner-decides", "label": "Escalate to the business risk owner to accept, mitigate or stop, on the record"},
                {"id": "nobody-decides", "label": "Leave it running; an expired exception changes nothing in practice"},
            ],
        },
        {
            "id": "meanwhile",
            "prompt": "While that decision is made, what protects legacy customers?",
            "options": [
                {"id": "wait-unprotected", "label": "Nothing new — controls would annoy customers this quarter"},
                {"id": "force-mfa-tonight", "label": "Force MFA tonight with no notice, whatever it locks out"},
                {"id": "interim-controls", "label": "Add rate limiting, breached-password screening and monitoring, with a dated expiry"},
            ],
        },
        {
            "id": "reporting",
            "prompt": "What goes into the risk register and the report to leadership?",
            "options": [
                {"id": "record-it", "label": "The expired exception, the assessed impact, the owner's decision and the expiry"},
                {"id": "omit-expiry", "label": "That an exception exists, without mentioning it expired"},
                {"id": "blame-migration", "label": "That the migration team missed its date, and nothing about risk"},
            ],
        },
    ],
    answers={
        "who-accepts": "owner-decides",
        "meanwhile": "interim-controls",
        "reporting": "record-it",
    },
)

# Domain 2 (Asset Security): classification, legal hold, disposal.
UNLABELLED_DRIVE = _decision_mission(
    id="op-unlabelled-drive",
    lesson_id="cissp-d2",
    cissp_domain=2,
    version=1,
    callsign="THE UNLABELLED DRIVE",
    title="The Unlabelled Drive",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — during an office clear-out, a removable drive with no label turned up in a desk drawer, and nobody knows whose it is or what is on it.",
        "Inspect the evidence: the drive, the classification policy, the legal hold notice, and the disposal options. Then decide how it is handled, who classifies its contents, and whether it may be destroyed.",
        "Unknown data is treated as sensitive until its owner says otherwise — secure it, classify it, respect the hold, then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. The drive is quarantined with its chain of custody intact, its "
        "contents classified by their owner, and the legal hold respected. That is asset security "
        "in practice — you cannot protect, retain or destroy what you have not identified."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — an unlabelled drive "
        "is sensitive until its owner proves otherwise."
    ),
    evidence=[
        {
            "id": "the-drive",
            "title": "The drive",
            "body": "A 2 TB removable drive, no asset tag, no label, found in a former employee's desk. A sticky note on it says only 'backups — do not lose'. It has not been plugged into anything yet.",
        },
        {
            "id": "classification-policy",
            "title": "Classification policy",
            "body": "Policy: unlabelled media is handled as Confidential until the data owner classifies it. Only the data owner may downgrade a classification; IT and security handle and protect, they do not own the data.",
        },
        {
            "id": "legal-hold",
            "title": "Legal hold notice",
            "body": "Legal has a hold on records from that department covering the last three years for ongoing litigation. Held records must be preserved unchanged, whatever the retention schedule says.",
        },
        {
            "id": "disposal-options",
            "title": "Disposal options",
            "body": "The clear-out contractor offers to shred the drive today with a certificate. Secure storage in the media safe is available, and forensic imaging can be done without altering the original.",
        },
    ],
    decisions=[
        {
            "id": "first-move",
            "prompt": "What happens to the drive first?",
            "options": [
                {"id": "plug-in", "label": "Plug it into a workstation to see what is on it"},
                {"id": "quarantine", "label": "Quarantine it unopened, log chain of custody, store it in the media safe"},
                {"id": "hand-back", "label": "Give it to the clear-out contractor with the rest of the desk"},
            ],
        },
        {
            "id": "classify",
            "prompt": "Who decides how sensitive the contents are?",
            "options": [
                {"id": "it-decides", "label": "IT, after browsing the folders to judge for themselves"},
                {"id": "finder-decides", "label": "Whoever found it — possession implies ownership"},
                {"id": "owner-classifies", "label": "The data owner, with a forensic image examined under controlled conditions"},
            ],
        },
        {
            "id": "destroy-or-keep",
            "prompt": "The contents fall under the legal hold. The contractor is waiting. What do you do?",
            "options": [
                {"id": "preserve-hold", "label": "Preserve it unchanged in secure storage until Legal releases the hold"},
                {"id": "shred-now", "label": "Shred it today — destruction is the safest end for unknown data"},
                {"id": "wipe-reuse", "label": "Wipe it and return it to the spare-media pool for reuse"},
            ],
        },
    ],
    answers={
        "first-move": "quarantine",
        "classify": "owner-classifies",
        "destroy-or-keep": "preserve-hold",
    },
)

# Domain 3 (Security Architecture and Engineering): key management,
# separation of environments, fail-secure design.
SHARED_KEY = _decision_mission(
    id="op-shared-key",
    lesson_id="cissp-d3",
    cissp_domain=3,
    version=1,
    callsign="ONE KEY, EVERY DOOR",
    title="One Key, Every Door",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — a design review just found that one encryption key protects customer data in production, staging and development alike.",
        "Inspect the evidence: the key inventory, the developer access list, the architecture standard, and the failure behaviour. Then decide how the key is replaced, how environments are separated, and how the system should fail.",
        "A key everyone can reach protects nothing — separate the environments, guard the keys, fail secure, then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. Production has its own guarded key, development can no longer "
        "open production data, and the system fails closed instead of open. That is security "
        "architecture in practice — separation and fail-secure defaults, designed in."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — one shared key "
        "means every environment is only as safe as the weakest one."
    ),
    evidence=[
        {
            "id": "key-inventory",
            "title": "Key inventory",
            "body": "A single AES key, created three years ago, encrypts customer records in production and the copies refreshed into staging and development. It sits in a config file in the deployment repository.",
        },
        {
            "id": "developer-access",
            "title": "Developer access",
            "body": "Every developer can read the deployment repository, so every developer effectively holds the production key. Two contractors who left last year had the same access.",
        },
        {
            "id": "architecture-standard",
            "title": "Architecture standard",
            "body": "Standard: separate keys per environment, production keys in a managed KMS/HSM with audited access, rotation on personnel change, and no production data or keys in development.",
        },
        {
            "id": "failure-behaviour",
            "title": "Failure behaviour",
            "body": "When the key service is unreachable, the application currently falls back to storing new records unencrypted so that 'writes never fail'. Nobody remembers approving that fallback.",
        },
    ],
    decisions=[
        {
            "id": "replace-key",
            "prompt": "How is the shared key dealt with?",
            "options": [
                {"id": "hide-file", "label": "Move the config file to a less obvious folder in the repository"},
                {"id": "rotate-per-env", "label": "Rotate to separate per-environment keys in the KMS and re-encrypt production data"},
                {"id": "keep-key", "label": "Keep it — AES is strong, so the key itself is not the problem"},
            ],
        },
        {
            "id": "dev-data",
            "prompt": "Development still needs realistic data to test with. What do they get?",
            "options": [
                {"id": "masked-data", "label": "Masked or synthetic data under a development-only key"},
                {"id": "prod-copy", "label": "A fresh production copy, since developers already had the key anyway"},
                {"id": "no-data", "label": "No data at all — testing stops until production is safe"},
            ],
        },
        {
            "id": "fail-mode",
            "prompt": "The key service is unreachable at 2 a.m. What should the application do?",
            "options": [
                {"id": "store-plain", "label": "Store records unencrypted and encrypt them later, as today"},
                {"id": "drop-writes", "label": "Accept writes and silently discard them until keys return"},
                {"id": "fail-closed", "label": "Fail closed: refuse or queue writes, alert, never store plaintext"},
            ],
        },
    ],
    answers={
        "replace-key": "rotate-per-env",
        "dev-data": "masked-data",
        "fail-mode": "fail-closed",
    },
)

# Domain 7 (Security Operations): incident response order of operations.
ALERT_THAT_WAITED = _decision_mission(
    id="op-alert-that-waited",
    lesson_id="cissp-d7",
    cissp_domain=7,
    version=1,
    callsign="THE ALERT THAT WAITED",
    title="The Alert That Waited",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — a server has been beaconing to an unknown external address for two days, and the alert sat unassigned in the queue the whole time.",
        "Inspect the evidence: the alert, the server's role, the evidence picture, and the response plan. Then decide how to contain it, what to preserve, and how it returns to service.",
        "Contain first, preserve evidence, eradicate the cause — in that order — then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. The server was contained without destroying the evidence, the "
        "cause was eradicated before recovery, and the two-day delay is fixed in the queue, not "
        "just in the report. That is security operations in practice — order matters."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — containment, "
        "evidence and eradication each have their place in the order."
    ),
    evidence=[
        {
            "id": "the-alert",
            "title": "The alert",
            "body": "The SIEM flagged regular outbound beacons from a file server to an unrecognised external address 48 hours ago. The alert was low-severity, unassigned, and nobody looked until a user complained the server was slow.",
        },
        {
            "id": "server-role",
            "title": "Server role",
            "body": "The server holds department shares and is reachable from every workstation. It is not internet-facing, but it can initiate outbound connections, which is how the beacons leave.",
        },
        {
            "id": "evidence-picture",
            "title": "Evidence picture",
            "body": "Memory holds the running beacon process and its keys; disk holds logs that rotate in 24 hours. Pulling the plug destroys memory evidence. Legal may need a defensible chain of custody.",
        },
        {
            "id": "response-plan",
            "title": "Response plan",
            "body": "The IR plan: contain, preserve volatile evidence first, eradicate, recover from known-good media, then lessons learned. It also requires notifying the incident manager for any confirmed compromise.",
        },
    ],
    decisions=[
        {
            "id": "contain",
            "prompt": "The beacon is still running. What is the first move?",
            "options": [
                {"id": "pull-plug", "label": "Pull the power plug immediately — fastest stop there is"},
                {"id": "isolate-preserve", "label": "Isolate it from the network, keep it powered, capture memory and logs"},
                {"id": "watch-week", "label": "Watch it for another week to learn the attacker's habits"},
            ],
        },
        {
            "id": "notify",
            "prompt": "Who hears about this, and when?",
            "options": [
                {"id": "quiet-fix", "label": "Nobody yet — fix it quietly and mention it in the monthly report"},
                {"id": "all-staff", "label": "All staff immediately, with the server name and the external address"},
                {"id": "incident-manager", "label": "The incident manager now, per plan; wider notice as facts are confirmed"},
            ],
        },
        {
            "id": "return-to-service",
            "prompt": "The beacon process is killed. How does the server return to service?",
            "options": [
                {"id": "rebuild-known-good", "label": "Rebuild from known-good media, patch the entry point, monitor before full return"},
                {"id": "reconnect-now", "label": "Reconnect it — the malicious process is dead, so it is clean"},
                {"id": "delete-process", "label": "Delete the beacon file and leave everything else as it was"},
            ],
        },
    ],
    answers={
        "contain": "isolate-preserve",
        "notify": "incident-manager",
        "return-to-service": "rebuild-known-good",
    },
)

# Domain 8 (Software Development Security): vulnerable dependency,
# emergency change, secure SDLC gates.
RELEASE_UNDER_PRESSURE = _decision_mission(
    id="op-release-under-pressure",
    lesson_id="cissp-d8",
    cissp_domain=8,
    version=1,
    callsign="RELEASE UNDER PRESSURE",
    title="Release Under Pressure",
    difficulty="intermediate",
    estimated_minutes=20,
    briefing=[
        "Orion Technologies — hours before a marketing launch, a scanner flagged a critical, actively exploited flaw in a library the customer portal depends on.",
        "Inspect the evidence: the scanner report, the launch deadline, the change process, and the test picture. Then decide how the fix ships, what checks it still passes, and what happens after launch.",
        "Pressure is not a process — patch through emergency change, keep the security gates, then document the incident and file your report.",
        "This mission runs on the decision board below, not a lab terminal: inspect every evidence card first, then make each decision. Your objectives are listed on the board.",
    ],
    debrief_win=(
        "Mission complete, Agent. The exploited library was patched through emergency change, the "
        "fix still passed review and testing, and the pipeline now catches the next one earlier. "
        "That is software security in practice — speed with the gates intact."
    ),
    debrief_fail=(
        "The mission is not complete yet, Agent. Review the open objectives — a launch deadline "
        "does not patch a known exploited flaw."
    ),
    evidence=[
        {
            "id": "scanner-report",
            "title": "Scanner report",
            "body": "A dependency of the portal has a critical remote-code-execution flaw with a public exploit, already used against other companies. A fixed version exists; upgrading is a one-line version change plus regression testing.",
        },
        {
            "id": "launch-deadline",
            "title": "Launch deadline",
            "body": "Marketing launches a campaign in six hours that will drive heavy traffic to the portal. The product manager asks to ship the launch first and patch next sprint.",
        },
        {
            "id": "change-process",
            "title": "Change process",
            "body": "Normal changes need two approvals and a maintenance window. An emergency-change path exists for security fixes: one approver, expedited testing, retrospective review within two days.",
        },
        {
            "id": "test-picture",
            "title": "Test picture",
            "body": "Automated unit and regression tests run in 20 minutes. Code review and static analysis are pipeline gates; the fixed library version passes both in a trial branch.",
        },
    ],
    decisions=[
        {
            "id": "ship-or-patch",
            "prompt": "Launch in six hours, exploited flaw in production. What ships?",
            "options": [
                {"id": "launch-first", "label": "The launch first; patch next sprint as the product manager asked"},
                {"id": "emergency-patch", "label": "The patch first, through emergency change, then the launch on the fixed version"},
                {"id": "hide-version", "label": "The launch, with the library's version banner hidden from scanners"},
            ],
        },
        {
            "id": "gates",
            "prompt": "Which checks does the emergency fix still pass before release?",
            "options": [
                {"id": "skip-all", "label": "None — emergency means straight to production, unreviewed"},
                {"id": "manual-click", "label": "A quick manual click-through by whoever wrote the change"},
                {"id": "keep-gates", "label": "Code review, static analysis and the automated regression suite"},
            ],
        },
        {
            "id": "after-launch",
            "prompt": "The launch succeeds on the patched version. What happens next?",
            "options": [
                {"id": "retrospective", "label": "Retrospective review, dependency scanning in the pipeline, alerting on new criticals"},
                {"id": "forget-it", "label": "Nothing — the flaw is patched, so the incident is over"},
                {"id": "ban-libraries", "label": "Ban third-party libraries so this can never happen again"},
            ],
        },
    ],
    answers={
        "ship-or-patch": "emergency-patch",
        "gates": "keep-gates",
        "after-launch": "retrospective",
    },
)


MISSION_DEFINITIONS: dict[str, MissionDefinition] = {}

for _mission in (BROKEN_SHIELD, PACKET_FLOOD, ACCESS_AFTER_TRANSFER, RESTORE_BEFORE_SIGNOFF,
                 RISK_ACCEPTED_IN_SILENCE, UNLABELLED_DRIVE, SHARED_KEY,
                 ALERT_THAT_WAITED, RELEASE_UNDER_PRESSURE):
    if _mission.id in MISSION_DEFINITIONS:
        raise ValueError(f"duplicate mission id: {_mission.id}")
    if _mission.shape not in MISSION_SHAPES:
        raise ValueError(f"mission {_mission.id} has unknown shape {_mission.shape!r}")
    if _mission.shape == "decision-board":
        if _mission.lab_id is not None or not _mission.board:
            raise ValueError(f"decision-board mission {_mission.id} must have no lab and a board")
        _evidence_ids = [e["id"] for e in _mission.board["evidence"]]
        _decision_ids = [d["id"] for d in _mission.board["decisions"]]
        if len(set(_evidence_ids)) != len(_evidence_ids) or len(set(_decision_ids)) != len(_decision_ids):
            raise ValueError(f"mission {_mission.id} board ids must be unique")
        for _decision in _mission.board["decisions"]:
            if len(_decision["options"]) < 2:
                raise ValueError(f"mission {_mission.id} decision {_decision['id']} needs options")
    else:
        if _mission.lab_id is None:
            raise ValueError(f"lab mission {_mission.id} must name a lab")
        lab = get_lab(_mission.lab_id)
        if lab is None:
            raise ValueError(f"mission {_mission.id} references unknown lab {_mission.lab_id!r}")
    for _obj in _mission.all_objectives():
        if _obj.validator not in VALIDATORS:
            raise ValueError(
                f"mission {_mission.id} objective {_obj.id} references unknown validator {_obj.validator!r}"
            )
    MISSION_DEFINITIONS[_mission.id] = _mission


def get_mission(mission_id: str) -> MissionDefinition | None:
    return MISSION_DEFINITIONS.get(mission_id)


def list_missions() -> list[MissionDefinition]:
    return list(MISSION_DEFINITIONS.values())
