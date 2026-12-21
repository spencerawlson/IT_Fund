// CISSP Phase 2, first slice — EXPORTER-ONLY authoring source.
//
// Premium bodies live here and are read ONLY by scripts/export-content-lib.mjs,
// which places them in backend/data/content.json for the entitled content API
// (backend/content.py). Never import this file from app code: the judgment
// questions are premium exam content and must not enter the public bundle
// (same rule as the track files — see AGENTS.md).
//
// Contents:
//   1. A versioned objective map: the CURRENT ISC2 outline (effective
//      15 April 2024, production) kept strictly separate from the outline
//      effective 15 April 2027. Production exam weights do NOT switch to
//      2027 in this slice; the 2027 map is recorded for the future re-map.
//   2. The CISSP relevance tier (core vs supplementary) used by the exam
//      sampler. Tiering changes WHICH cards fill a domain quota, never the
//      quota itself — domain weights are unchanged.
//   3. Sixty-four reviewed judgment questions (8 each in every domain).
//      Original,
//      fictional scenarios. Translated fr-FR + es in
//      src/data/academy/i18n/cissp-judgment.{fr,es}.js (shared UUIDs, same
//      option order); the exporter validates completeness and the backend
//      serves the overlay inside a fr/es CISSP exam.
//   4. Two further scenario ideas as backlog only (titles/domains,
//      status "backlog" — not implemented, not served as questions).
//
// Objective titles below are short paraphrases of the official ISC2 CISSP
// Certification Exam Outline effective 15 April 2024 (62 numbered
// objectives: 12+6+10+3+6+5+15+5; weights 16/10/13/13/13/12/13/10),
// verified against isc2.org on 2026-12-21. They are paraphrases for
// mapping, not a reproduction of the outline text. The 2027 outline is
// NOT switched in early: its map stays production:false with wording
// carried forward pending verification before any production switch.

const objective = (id, title) => ({ id, title });

const CURRENT_DOMAINS = [
  { id: 1, title: "Security and Risk Management", weight: 16, objectives: [
    objective('1.1', "Professional ethics"),
    objective('1.2', "Security concepts: the five pillars"),
    objective('1.3', "Security governance principles"),
    objective('1.4', "Legal, regulatory and privacy issues"),
    objective('1.5', "Investigation types and requirements"),
    objective('1.6', "Policy, standards, procedures and guidelines"),
    objective('1.7', "Business continuity requirements and BIA"),
    objective('1.8', "Personnel security policies and procedures"),
    objective('1.9', "Risk management concepts"),
    objective('1.10', "Threat modelling concepts and methods"),
    objective('1.11', "Supply chain risk management (SCRM)"),
    objective('1.12', "Security awareness, education and training"),
  ] },
  { id: 2, title: "Asset Security", weight: 10, objectives: [
    objective('2.1', "Identify and classify information and assets"),
    objective('2.2', "Information and asset handling requirements"),
    objective('2.3', "Provision information and assets securely"),
    objective('2.4', "Data lifecycle management"),
    objective('2.5', "Asset retention: end of life and end of support"),
    objective('2.6', "Data security controls and compliance"),
  ] },
  { id: 3, title: "Security Architecture and Engineering", weight: 13, objectives: [
    objective('3.1', "Secure design principles"),
    objective('3.2', "Security models"),
    objective('3.3', "Select controls from system security requirements"),
    objective('3.4', "Security capabilities of information systems"),
    objective('3.5', "Architecture, design and solution vulnerabilities"),
    objective('3.6', "Cryptographic solutions"),
    objective('3.7', "Cryptanalytic attack methods"),
    objective('3.8', "Site and facility design principles"),
    objective('3.9', "Site and facility security controls"),
    objective('3.10', "Information system lifecycle"),
  ] },
  { id: 4, title: "Communication and Network Security", weight: 13, objectives: [
    objective('4.1', "Secure network architecture design"),
    objective('4.2', "Secure network components"),
    objective('4.3', "Secure communication channels"),
  ] },
  { id: 5, title: "Identity and Access Management", weight: 13, objectives: [
    objective('5.1', "Control physical and logical access to assets"),
    objective('5.2', "Identification and authentication strategy"),
    objective('5.3', "Federated identity with third-party services"),
    objective('5.4', "Authorisation mechanisms"),
    objective('5.5', "Identity and access provisioning lifecycle"),
    objective('5.6', "Authentication systems"),
  ] },
  { id: 6, title: "Security Assessment and Testing", weight: 12, objectives: [
    objective('6.1', "Assessment, test and audit strategies"),
    objective('6.2', "Security control testing"),
    objective('6.3', "Collect security process data"),
    objective('6.4', "Analyse test output and report"),
    objective('6.5', "Security audits"),
  ] },
  { id: 7, title: "Security Operations", weight: 13, objectives: [
    objective('7.1', "Investigations: evidence and forensics"),
    objective('7.2', "Logging and monitoring"),
    objective('7.3', "Configuration management"),
    objective('7.4', "Foundational security operations concepts"),
    objective('7.5', "Resource protection"),
    objective('7.6', "Incident management"),
    objective('7.7', "Detection and preventative measures"),
    objective('7.8', "Patch and vulnerability management"),
    objective('7.9', "Change management"),
    objective('7.10', "Recovery strategies"),
    objective('7.11', "Disaster recovery processes"),
    objective('7.12', "Test disaster recovery plans"),
    objective('7.13', "Business continuity planning and exercises"),
    objective('7.14', "Physical security"),
    objective('7.15', "Personnel safety and security"),
  ] },
  { id: 8, title: "Software Development Security", weight: 10, objectives: [
    objective('8.1', "Security in the software development lifecycle"),
    objective('8.2', "Security controls in development ecosystems"),
    objective('8.3', "Assess software security effectiveness"),
    objective('8.4', "Security impact of acquired software"),
    objective('8.5', "Secure coding guidelines and standards"),
  ] },
];

// ISC2 outline effective 15 April 2027 (weights/titles as recorded in
// meta.js CISSP_DOMAINS_2027 from the official outline PDF, 2026-11-16).
// Domain 1 is renamed and every domain is reweighted. Objective ids/titles
// are carried forward pending verification — do not present them as the
// published 2027 objective wording.
const UPCOMING_2027_WEIGHTS = [
  { id: 1, title: 'Security Governance and Risk Management', weight: 13.6 },
  { id: 2, title: 'Asset Security', weight: 12 },
  { id: 3, title: 'Security Architecture and Engineering', weight: 12.8 },
  { id: 4, title: 'Communication and Network Security', weight: 12.8 },
  { id: 5, title: 'Identity and Access Management (IAM)', weight: 13.6 },
  { id: 6, title: 'Security Assessment and Testing', weight: 11.2 },
  { id: 7, title: 'Security Operations', weight: 12.8 },
  { id: 8, title: 'Software Development Security', weight: 11.2 },
];

export const CISSP_OBJECTIVE_MAP = {
  current: {
    version: '2024-04-15',
    label: 'Current outline (effective 15 April 2024)',
    effectiveFrom: '2024-04-15',
    effectiveUntil: '2027-04-15',
    production: true,
    source: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
    domains: CURRENT_DOMAINS,
  },
  upcoming2027: {
    version: '2027-04-15',
    label: 'Upcoming outline (effective 15 April 2027) — not in production',
    effectiveFrom: '2027-04-15',
    effectiveUntil: null,
    production: false,
    source: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
    objectiveWordingStatus: 'carried-forward-pending-verification',
    domains: UPCOMING_2027_WEIGHTS.map((d) => ({
      ...d,
      objectives: CURRENT_DOMAINS.find((c) => c.id === d.id).objectives.map((o) => ({ ...o })),
    })),
  },
};

// Relevance tiers for the CISSP simulator pool. Core = CISSP-track cards
// plus the reviewed judgment questions; supplementary = other tracks'
// cards tagged for the domain. Audit B-013 (2026-12-21): with a 50% core
// floor only 52 of 100 exam questions were CISSP material — the rest was
// other tracks' recall (Rust, Linux modes, Terraform, ...). The core pool
// (360 cards + 64 judgment, every domain holding at least twice its card
// quota) is now large enough to fill the whole exam, so the floor is 1:
// supplementary cards are excluded from the CISSP exam entirely, shortfall
// filler included. Domain quotas (the production weights above) are
// untouched.
export const CISSP_RELEVANCE = {
  tiers: {
    core: 'CISSP-track cards and reviewed judgment questions',
    supplementary: 'Cards from other tracks tagged for a CISSP domain',
  },
  coreFloorFraction: 1,
  weightsUnchanged: true,
  productionOutlineVersion: '2024-04-15',
};

const judgment = (q) => ({
  relevanceTier: 'core',
  outlineVersion: '2024-04-15',
  objectiveVersions: { current: q.objectiveId, upcoming2027: q.objectiveId },
  language: 'en',
  // fr-FR + es overlays ship in i18n/cissp-judgment.{fr,es}.js.
  translationsPending: [],
  fictional: true,
  reviewed: true,
  ...q,
});

// Sixty-four reviewed judgment questions. correctIndex is deliberately varied
// (first six 2, 0, 1, 3, 1, 2; queue-1 batch 1, 3, 0, 2, 3, 1;
// audit P2 slice A 1, 3, 0, 2, 3, 1, 2, 0, 1, 3; grow batch
// 2, 0, 3, 1, 2, 3, 1, 0, 2, 3; slice-3 batch 1, 3, 0, 2, 3, 1, 2, 0, 1, 3;
// final batch 2, 0, 3, 1, 2, 0, 1, 3, 0, 2)
// and the
// server preserves authored option order for these, so the variety
// survives into the exam. Never reuse or edit a UUID.
export const CISSP_JUDGMENT_QUESTIONS = [
  judgment({
    id: 'a9c6a9c2-aa81-4e05-8b5b-98d7e432b92d',
    domain: 2,
    objectiveId: '2.4',
    difficulty: 'advanced',
    stem: 'Harborline Insurance (a fictional insurer) is under a legal hold covering claims messages from the last two years. A retention job is scheduled tonight to delete backup sets older than 90 days, and some of those sets contain in-scope messages. The backup team proposes pausing deletion only for the live mailbox store. What is the BEST action?',
    options: [
      {
        text: 'Let the job run on backups and preserve only the live mailbox store, since backups are operational copies outside the hold scope.',
        rationale: 'Wrong: a legal hold extends to backups and archives that hold in-scope data. Deleting them can be treated as spoliation even if the live copy survives.',
      },
      {
        text: 'Restore every backup set to a new isolated server tonight, then notify Legal and the data owner once preservation is complete.',
        rationale: 'Wrong: restoring everything is disproportionate, creates new sensitive copies, and acts before confirming scope with Legal and the data owner.',
      },
      {
        text: 'Suspend deletion for in-scope backup sets, confirm scope with Legal and the data owner, and document what was preserved.',
        rationale: 'Correct: preservation must cover every copy in scope, the scope decision belongs to Legal and the data owner, and the record proves due care.',
      },
      {
        text: 'Encrypt the backup sets, keep the tapes in rotation, and let retention destroy the keys on the original schedule tonight.',
        rationale: 'Wrong: destroying the keys destroys the preserved evidence just as surely as deleting the data.',
      },
    ],
    correctIndex: 2,
    takeaway: 'A legal hold follows the data into backups and archives — suspend disposition for every in-scope copy and document the scope with Legal.',
  }),
  judgment({
    id: '13b3bc35-a1fa-45f8-9076-3e3f475a4200',
    domain: 2,
    objectiveId: '2.6',
    difficulty: 'intermediate',
    stem: 'At fictional retailer Northgate Outfitters, the QA team asks for a full copy of the production customer database — names, addresses, payment tokens and order history — to test a checkout change. The data owner has not been consulted. What should the security manager recommend FIRST?',
    options: [
      {
        text: 'Provide a minimised, masked or synthetic subset approved by the data owner for this purpose, with an expiry for the copy.',
        rationale: 'Correct: data minimisation and purpose limitation come first; the owner approves the use, and the copy expires instead of lingering in QA.',
      },
      {
        text: 'Copy the full database to QA, restrict it to the QA network segment, and remind testers that customer data stays internal.',
        rationale: 'Wrong: network placement does not reduce the sensitivity of the data or substitute for owner approval and minimisation.',
      },
      {
        text: 'Copy only names, addresses and payment tokens, since tokens are not real card numbers and the order history is not needed.',
        rationale: 'Wrong: tokens linked to identities are still sensitive, and the request was for far more than the test needs.',
      },
      {
        text: 'Refuse the checkout test until it is redesigned, because any use of production-derived data in QA is unacceptable risk.',
        rationale: 'Wrong: the business need is legitimate; the managerial answer is a proportionate control, not blocking the work outright.',
      },
    ],
    correctIndex: 0,
    takeaway: 'Minimise first: synthetic or masked subsets, data-owner approval for the purpose, and an expiry — never a full production copy by default.',
  }),
  judgment({
    id: 'f6117d1b-3ab1-4651-8bef-284e1a15885a',
    domain: 5,
    objectiveId: '5.5',
    difficulty: 'advanced',
    stem: 'Maya, a fictional employee, transfers from Payroll to Sales. Her access review shows she kept her payroll payment-approval rights and was also granted sales discount-approval rights, because the transfer ticket only added the new role. What is the BEST corrective action?',
    options: [
      {
        text: 'Leave both approval roles in place until the annual access review, since Maya is trusted and the overlap may help handover.',
        rationale: 'Wrong: trust does not cure a separation-of-duties conflict, and waiting a year leaves the exposure open.',
      },
      {
        text: 'Remove payroll approval, have the Sales owner approve only what the new role needs, and recertify her entitlements.',
        rationale: 'Correct: a transfer is a deprovision-plus-provision event. Inherited approvals must go, new access needs owner approval, and recertification proves the result.',
      },
      {
        text: 'Remove the sales discount approval and keep payroll approval, because that access was granted first and is harder to replace.',
        rationale: 'Wrong: seniority of the grant is irrelevant; her current job defines the access she should hold.',
      },
      {
        text: 'Keep both roles for one quarter, but require her manager to countersign every payroll and discount approval she makes.',
        rationale: 'Wrong: a countersignature workaround preserves the toxic combination instead of removing it, and depends on perfect human compliance.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Transfers accumulate access unless you remove the old role: deprovision inherited approvals, owner-approve the new role, then recertify.',
  }),
  judgment({
    id: '5f5d4f06-b353-4e45-a39a-e11a8f12182f',
    domain: 5,
    objectiveId: '5.1',
    difficulty: 'intermediate',
    stem: 'A fictional vendor, Brightpath Systems, needs elevated access to patch a production server and estimates the work at two hours. The vendor asks for a standing administrator account "to avoid delays next time". What is the BEST response?',
    options: [
      {
        text: 'Create the standing account, disable it between visits, and re-enable it whenever the vendor phones the service desk.',
        rationale: 'Wrong: a standing privileged account that anyone can re-enable on a phone call is standing risk with extra steps.',
      },
      {
        text: 'Share an existing administrator account for the two-hour window, record the session, then rotate that password after.',
        rationale: 'Wrong: shared credentials destroy accountability for anything done in the session, even with a later password change.',
      },
      {
        text: 'Refuse the patch until contract renewal, when standing-access terms, liability and audit rights can be renegotiated.',
        rationale: 'Wrong: delaying a needed patch trades a manageable access risk for an unpatched production exposure.',
      },
      {
        text: 'Grant just-in-time elevation scoped to the patch, with MFA, session logging and automatic expiry after the window.',
        rationale: 'Correct: time-boxed, task-scoped, strongly authenticated and recorded access gives the vendor what the job needs and nothing that outlives it.',
      },
    ],
    correctIndex: 3,
    takeaway: 'Vendor elevation should be just-in-time, scoped, MFA-backed, logged and self-expiring — never a standing account.',
  }),
  judgment({
    id: '366f9e28-e544-4413-9a1c-450d6b49ad78',
    domain: 6,
    objectiveId: '6.3',
    difficulty: 'advanced',
    stem: 'At fictional logistics firm Cedarline Freight, the backup dashboard has been green for 90 days. No restore has ever been tested, and the audit committee asks the security manager to sign off that recovery objectives are met. What should the manager do?',
    options: [
      {
        text: 'Sign off for the committee, because ninety days of successful backup jobs is objective evidence that recovery works.',
        rationale: 'Wrong: green backup jobs prove data was written, not that it can be restored, is intact, or meets recovery time objectives.',
      },
      {
        text: 'Decline sign-off until an isolated restore verifies data integrity, application recovery and actual RTO and RPO.',
        rationale: 'Correct: recovery is only proven by restoring. An isolated test validates integrity and timing without risking production.',
      },
      {
        text: 'Sign off with a written footnote that restores remain untested, so the audit committee formally carries that risk.',
        rationale: 'Wrong: a footnote does not convert an untested control into evidence; sign-off would misrepresent the assurance level.',
      },
      {
        text: 'Run a full production failover tonight under real conditions, then sign off once services are restored successfully.',
        rationale: 'Wrong: an unplanned production failover as a first test risks causing the outage it is meant to protect against.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Backups are not recovery: only a tested restore — integrity, application, RTO/RPO — earns a sign-off.',
  }),
  judgment({
    id: '45a27a77-f49a-4b3f-8a81-6ada60987a72',
    domain: 6,
    objectiveId: '6.2',
    difficulty: 'advanced',
    stem: 'A fictional payments firm, Valebridge Pay, requires two different approvers for refunds above a threshold. Your sample of 25 refunds finds 4 where both approvals came from one shared supervisor account. The control owner says the amounts were small. What is the BEST next step?',
    options: [
      {
        text: 'Accept the sample result, because the refund amounts were small and each sampled transaction looks legitimate.',
        rationale: 'Wrong: the control failed by design in the sample; small amounts in the sample do not bound the exposure outside it.',
      },
      {
        text: 'Draw a fresh sample of twenty-five refunds, and report the control effective if that second sample is completely clean.',
        rationale: 'Wrong: sampling until you pass is evidence manipulation, not assessment.',
      },
      {
        text: 'Expand the sample, record a control deficiency, and require unique approver identities with tracked remediation.',
        rationale: 'Correct: a 4-in-25 failure rate demands a bigger look, an honest deficiency rating, and fixing the shared-account root cause.',
      },
      {
        text: 'Report the supervisor to HR for suspected fraud immediately, since dual approval was bypassed in four sampled cases.',
        rationale: 'Wrong: the evidence shows a control weakness, not yet fraud; accusation before investigation is neither fair nor effective.',
      },
    ],
    correctIndex: 2,
    takeaway: 'Sample failures are findings, not noise: expand the sample, rate the deficiency honestly, and fix the shared-account root cause.',
  }),
  // Queue-1 batch (backlog scenarios: acquisition data room, labels nobody
  // applied, dormant service accounts, MFA fatigue at the help desk, the
  // pentest scope argument, metrics that hide the breach).
  judgment({
    id: 'e2cf0bad-2905-49af-904a-beacdb0717af',
    domain: 2,
    objectiveId: '2.1',
    difficulty: 'advanced',
    stem: 'Fictional manufacturer Aldergrove Components is being acquired. To speed due diligence, the deal team uploads customer contracts, product source code, payroll records and board minutes to a data room and gives every bidder full download access with no expiry. The data owners were not consulted. What is the BEST action?',
    options: [
      {
        text: 'Leave bidder access completely unchanged, because every bidder signed a non-disclosure agreement before entering the data room.',
        rationale: 'Wrong: an NDA is a legal remedy after disclosure, not a preventive control. It does not limit what each bidder can take or how long copies live.',
      },
      {
        text: 'Classify contents, remove what diligence does not need, and give owner-approved, expiring, logged access per bidder.',
        rationale: 'Correct: classification and owner approval come before sharing. Least-privilege, time-boxed access per bidder keeps the deal moving without handing every bidder everything.',
      },
      {
        text: 'Encrypt the data room at rest, enable download watermarking, and keep the same full access for every bidder.',
        rationale: 'Wrong: encryption at rest does not stop an authorised bidder from downloading and misusing plaintext they were given access to.',
      },
      {
        text: 'Close the data room until completion, and answer bidder questions through the deal team instead of shared files.',
        rationale: 'Wrong: due diligence is a legitimate business need. The managerial answer is proportionate control of the sharing, not blocking the transaction.',
      },
    ],
    correctIndex: 1,
    takeaway: 'A data room is a disclosure decision: classify first, minimise what is shared, and let data owners approve expiring, logged, per-recipient access.',
  }),
  judgment({
    id: 'da414560-3894-4a69-8d00-49cfee10546b',
    domain: 2,
    objectiveId: '2.2',
    difficulty: 'intermediate',
    stem: 'At fictional clinic group Merrivale Health, a classification policy exists but staff rarely apply labels, and the data-loss-prevention tool only acts on labelled files. An audit finds unlabelled confidential documents in externally shared folders. What should the security manager do FIRST?',
    options: [
      {
        text: 'Discipline the individual staff who shared unlabelled documents, publish the sanctions, and remind teams that labelling is mandatory.',
        rationale: 'Wrong: punishment after the fact does not fix a workflow in which labelling is optional, easy to forget and invisible until audit.',
      },
      {
        text: 'Buy additional DLP licences and content-inspection capacity so a larger share of the file estate is scanned daily.',
        rationale: 'Wrong: wider scanning of a label-dependent control still misses exactly the unlabelled material the audit found.',
      },
      {
        text: 'Run a one-time scripted relabelling of the archive, then report the classification programme as complete to audit.',
        rationale: 'Wrong: a one-time cleanup decays immediately while new documents are still created and shared without labels.',
      },
      {
        text: 'Default labels throughout the workflow, owner attestation for external shares, and warn or block unlabelled confidential files.',
        rationale: 'Correct: handling controls must work at the moment of sharing, not rely on memory. Defaults, automation and a guardrail on external sharing fix the root cause.',
      },
    ],
    correctIndex: 3,
    takeaway: 'A label nobody applies protects nothing: build classification into the workflow with defaults, automation and guardrails at the sharing point.',
  }),
  judgment({
    id: 'edb83919-4cbd-4bc0-aaa3-ac189586baf7',
    domain: 5,
    objectiveId: '5.5',
    difficulty: 'advanced',
    stem: 'A fictional bank, Corvid Financial, finds 40 service accounts unused for over 180 days. Several hold privileged rights, their original owners have left, and application teams fear disabling them will break production jobs. What is the BEST approach?',
    options: [
      {
        text: 'Assign accountable owners, monitor for use, then disable in staged reversible windows with alerting and rollback before removal.',
        rationale: 'Correct: ownership and evidence of non-use come first; staged, reversible disablement manages the breakage fear without leaving dormant privilege in place indefinitely.',
      },
      {
        text: 'Delete all forty dormant accounts tonight without a staged window, because one hundred eighty days of non-use proves nothing depends on them.',
        rationale: 'Wrong: non-use is strong evidence, not proof — a quarterly or annual job may still depend on one. Unstaged deletion risks an avoidable outage.',
      },
      {
        text: 'Exempt service accounts from access reviews, but add them to a formal register reviewed by application teams each year.',
        rationale: 'Wrong: dormant privileged accounts with no owner are exactly what access reviews exist to catch; they are prime targets for misuse.',
      },
      {
        text: 'Rotate every account password into the team vault, keep all accounts enabled, and review the register again next quarter.',
        rationale: 'Wrong: rotating secrets on accounts nobody owns or needs preserves the dormant privilege instead of removing it.',
      },
    ],
    correctIndex: 0,
    takeaway: 'Dormant service accounts need an owner, evidence of non-use, and staged reversible disablement — not indefinite exemption or a risky mass deletion.',
  }),
  judgment({
    id: '7df8add4-44bd-461d-9365-728b27108b04',
    domain: 5,
    objectiveId: '5.2',
    difficulty: 'advanced',
    stem: 'At fictional insurer Pellinore Mutual, attackers flood employees with MFA push prompts until one approves, and the help desk resets MFA for callers who know an employee ID and manager name. What is the BEST response?',
    options: [
      {
        text: 'Train employees never to approve unexpected prompts, track attendance, and close the finding once training completes.',
        rationale: 'Wrong: training helps, but a control that fails when a tired employee taps once — and a reset process anyone can talk through — needs engineering, not just awareness.',
      },
      {
        text: 'Disable push MFA company-wide and rely on longer passwords until a replacement authenticator is budgeted next year.',
        rationale: 'Wrong: removing the second factor trades a fixable weakness for a much larger exposure.',
      },
      {
        text: 'Use number-matching or phishing-resistant MFA, throttle prompts, and require strong proofing for help-desk resets.',
        rationale: 'Correct: number matching and throttling break the fatigue attack, phishing-resistant factors resist relay, and the reset path — the real back door — gets proofing as strong as enrolment.',
      },
      {
        text: 'Add security questions to the reset script, so callers must supply more personal details before MFA is reissued.',
        rationale: 'Wrong: personal details are widely available or guessable; knowledge questions do not prove the caller is the employee.',
      },
    ],
    correctIndex: 2,
    takeaway: 'MFA fatigue and weak resets are design flaws: number-matching or phishing-resistant factors, throttled prompts, and reset proofing as strong as enrolment.',
  }),
  judgment({
    id: 'f4e21d98-c879-452a-9ad0-d620a2b855a5',
    domain: 6,
    objectiveId: '6.4',
    difficulty: 'intermediate',
    stem: 'During an authorised penetration test at fictional retailer Sable & Fern, the tester discovers a critical flaw in an adjacent payment system that is explicitly out of scope. The test lead wants to exploit it to prove impact before the report is written. What is the BEST action?',
    options: [
      {
        text: 'Exploit the flaw quietly, capture proof of impact, and include the evidence in the final penetration test report.',
        rationale: 'Wrong: authorisation defines the legal boundary of the test. Exploiting an out-of-scope payment system can create real harm and liability, however good the intent.',
      },
      {
        text: 'Delete notes about the adjacent payment system, because out-of-scope findings do not belong in the test report.',
        rationale: 'Wrong: suppressing a known critical exposure leaves the organisation blind to a real risk the test legitimately observed.',
      },
      {
        text: 'Accept a verbal scope extension from the test lead, document it afterwards, and continue testing the payment system.',
        rationale: 'Wrong: only the asset owner can authorise testing their system, and scope changes belong in writing before testing, not as a verbal aside.',
      },
      {
        text: 'Stop at observation, preserve minimal evidence, notify owners, and test further only under written scope amendment.',
        rationale: 'Correct: the finding is reported and owned, further testing waits for proper authorisation, and nobody crosses the legal boundary to prove a point.',
      },
    ],
    correctIndex: 3,
    takeaway: 'Scope is authorisation, not paperwork: observe, preserve, notify, and get a written amendment before testing an out-of-scope system.',
  }),
  judgment({
    id: 'e9e8d2c7-5491-4235-9a11-93fd93097821',
    domain: 6,
    objectiveId: '6.4',
    difficulty: 'advanced',
    stem: 'At fictional logistics firm Harrowgate Freight, the board dashboard shows detection time improving every quarter. You learn the metric counts only closed incident tickets, while serious cases reclassified as "events" are excluded, and one excluded case was a breach. What is the BEST next step?',
    options: [
      {
        text: 'Keep the current definition unchanged, because changing it would break quarter-to-quarter trend comparability.',
        rationale: 'Wrong: a consistently wrong metric is still wrong, and comparability with misleading history is worth less than a true picture.',
      },
      {
        text: 'Correct the definition, independently sample classifications, restate the trend, and report the excluded breach.',
        rationale: 'Correct: assessment must surface uncomfortable truth. Fixing the definition, verifying classifications independently and restating the trend restores the board\'s ability to govern.',
      },
      {
        text: 'Add several new dashboard metrics around detection time, so the board can balance this measure against others.',
        rationale: 'Wrong: more metrics around a misleading one dilute attention without correcting the false assurance.',
      },
      {
        text: 'Remove the dashboard entirely until the SOC can guarantee perfect incident classification for every serious case.',
        rationale: 'Wrong: perfection is not the standard; an honest, well-defined metric with known limits serves governance better than no reporting.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Metrics that exclude the bad cases manufacture assurance: fix the definition, sample independently, restate the trend, and tell governance.',
  }),
  // Game-plan slice 1 batch: 2 more each D2/D5/D6 (18 total, 6 per domain).
  // Option lengths are deliberately balanced (see the length-bias test in
  // scripts/export-content.test.js): the correct option is not the longest,
  // and each distractor is a plausible managerial alternative.
  judgment({
    id: 'cd131039-6477-4c70-9c48-2765ff69bc25',
    domain: 2,
    objectiveId: '2.5',
    difficulty: 'advanced',
    stem: 'Fictional clinic group Marlow Health retires leased SSDs that held patient records; the drives must leave clinic control this week, and the leasing firm offers a certificate saying each drive was wiped with a single overwrite. What is the BEST action before the drives are returned?',
    options: [
      { text: 'Degauss each SSD in the clinic degausser, log the serial numbers against the asset register, and return the drives with the leasing certificate.', rationale: 'Wrong: SSDs store data in flash cells, not magnetically, so degaussing leaves the patient records intact however well it is logged.' },
      { text: 'Keep the drives in a locked safe, add them to the asset register, and renegotiate the lease so the drives never leave clinic control at all.', rationale: 'Wrong: indefinite retention of retired media creates its own breach, discovery and lease risk; the records still need a disposition decision.' },
      { text: 'Accept the single-overwrite wipe, sample-check a few drives for readable sectors before return, and file the certificate against each serial number.', rationale: 'Wrong: SSD wear-levelling and over-provisioning mean an overwrite may never reach every cell, and sampling cannot prove the unsampled drives are clean.' },
      { text: 'Cryptographically erase or sanitize each drive, verify the result, and destroy any drive that cannot be verified, recording serial numbers.', rationale: 'Correct: sanitisation is media-specific — purge verifiably or destroy — with serial-level records proving what happened to each drive.' },
    ],
    correctIndex: 3,
    takeaway: 'Sanitisation follows media type and classification: purge verifiably or destroy, with serial-level proof.',
  }),
  judgment({
    id: '0e47fcf4-f069-4aa7-a642-6ba9aaebccd8',
    domain: 2,
    objectiveId: '2.3',
    difficulty: 'intermediate',
    stem: 'At fictional publisher Fenwick Media, every department keeps its own customer list and nobody can say who owns the combined customer record. Marketing wants to sell partner access to that combined record. What should happen FIRST, before any access is sold?',
    options: [
      { text: 'Assign an accountable data owner, classify the combined record, and require owner approval before any external sharing takes place.', rationale: 'Correct: ownership and classification precede sharing decisions; only the owner can accept the disclosure risk on the organisation\'s behalf.' },
      { text: 'Encrypt every departmental list, put the partner under a data-processing contract, and proceed with the sale under those safeguards.', rationale: 'Wrong: encryption and contracts control how shared data is handled, but neither answers who is authorised to disclose it in the first place.' },
      { text: 'Merge and deduplicate the departmental lists into one governed copy, audit customer consent against it, and then sell access to that copy.', rationale: 'Wrong: a cleaner single copy is useful, but deduplication and consent checks still leave the authority to disclose undefined.' },
      { text: 'Let Marketing decide with Legal reviewing the partner contract, since Marketing uses the customer data most and owns the revenue target.', rationale: 'Wrong: heavy use and revenue ownership do not confer data ownership; Legal review of a contract is not an owner\'s risk decision.' },
    ],
    correctIndex: 0,
    takeaway: 'No owner, no sharing decision: assign accountability and classify before external disclosure.',
  }),
  judgment({
    id: '5a80cacd-068b-472c-9685-d40f07218ab3',
    domain: 5,
    objectiveId: '5.4',
    difficulty: 'advanced',
    stem: 'Fictional bank Corvid Financial finds one analyst can create a payee, approve payments to it, and reconcile the account. Staffing is thin, so the manager proposes extra logging instead of splitting the duties. What is the BEST response to that proposal?',
    options: [
      { text: 'Rotate the analyst role monthly between team members, add surprise audits of payee changes, and have the manager review reconciliations.', rationale: 'Wrong: rotation and audits narrow the window, but in every window one person can still create, pay and conceal a fraudulent payee.' },
      { text: 'Accept enhanced logging as a compensating control, alert on new-payee payments in real time, and review the logs independently each month.', rationale: 'Wrong: logging and alerting are detective; by the time a review sees the payment, the money has moved and the reconciliation hides it.' },
      { text: 'Split payee creation, payment approval and reconciliation across different people, with system-enforced cover arrangements for absences.', rationale: 'Correct: separation of duties is preventive. Thin staffing is solved by designing cover, not by combining incompatible authority in one person.' },
      { text: 'Require step-up authentication and a second password entry before the analyst can release any payment above a set value threshold.', rationale: 'Wrong: stronger authentication proves who acted; it does nothing about that person holding excessive, conflicting authorisation.' },
    ],
    correctIndex: 2,
    takeaway: 'Toxic combinations are removed, not logged: split creation, approval and reconciliation.',
  }),
  judgment({
    id: 'f7a5ff5c-fa4d-436e-98ec-f94a29190472',
    domain: 5,
    objectiveId: '5.5',
    difficulty: 'intermediate',
    stem: 'An access review at fictional insurer Pellinore Mutual shows 300 entitlements approved by managers in under ten minutes, including dormant admin rights nobody has used in a year. What is the BEST next step for the security manager?',
    options: [
      { text: 'Brief managers on careful reviewing, require a signed attestation next cycle, and spot-check a sample of approvals for quality.', rationale: 'Wrong: training and attestation do not fix a review that gives managers no usage data and no consequence for approving everything.' },
      { text: 'Remove all 300 entitlements immediately, notify affected teams, and restore access through a fast-track request process if work breaks.', rationale: 'Wrong: indiscriminate removal breaks operations, floods the help desk, and teaches managers to approve everything next time to avoid the pain.' },
      { text: 'Accept the review as completed, since managers are accountable for their approvals, and report the completion rate to the risk committee.', rationale: 'Wrong: 300 approvals in ten minutes is evidence the review control is not operating; completion rate measures paperwork, not assurance.' },
      { text: 'Re-run the review with usage data and risk ranking, and remove dormant privilege unless a manager justifies it with evidence.', rationale: 'Correct: reviews need data and consequences — dormant privilege should expire by default unless someone actively justifies keeping it.' },
    ],
    correctIndex: 3,
    takeaway: 'A review nobody reads is not a control: usage data, risk ranking, dormant privilege expires.',
  }),
  judgment({
    id: '5ff928db-212b-48c5-9fa8-9d4592760628',
    domain: 6,
    objectiveId: '6.1',
    difficulty: 'advanced',
    stem: 'Fictional retailer Sable & Fern must choose assessment for a new payment service launching in six weeks. The vendor offers its own penetration test report, but for a different product. What is the BEST approach to assessing this launch?',
    options: [
      { text: 'Accept the vendor report, add contractual security warranties and a right to audit, and schedule a retest after the first year of operation.', rationale: 'Wrong: assessment scope matters — a report on a different product proves nothing about this service, and warranties do not find flaws.' },
      { text: 'Assess this service and its data flows — threat model, configuration review, targeted testing — and track findings through to remediation.', rationale: 'Correct: assessment follows the asset and its risks, scoped to what is launching, with remediation ownership before go-live.' },
      { text: 'Delay the launch for a full red-team exercise against the whole estate, then launch once the exercise report is closed out completely.', rationale: 'Wrong: a year-scale, estate-wide exercise is disproportionate; risk-based scoping can assess this service inside the launch window.' },
      { text: 'Run automated vulnerability scans nightly until launch, put a web application firewall in front of the service, and monitor it closely.', rationale: 'Wrong: late scanning finds surface issues with no time to fix design flaws, and a firewall compensates rather than assesses.' },
    ],
    correctIndex: 1,
    takeaway: 'Assessment scope follows the service being launched, not whatever report is available.',
  }),
  judgment({
    id: 'f9dd6a41-d4b1-46f0-9e25-fdb84fe365d7',
    domain: 6,
    objectiveId: '6.3',
    difficulty: 'intermediate',
    stem: 'Logs at fictional logistics firm Cedarline Freight are kept on each server and overwritten every seven days. An incident is discovered on day ten, after the earliest evidence has rotated away. What is the BEST improvement to make?',
    options: [
      { text: 'Centralise logs in a protected, time-synchronised store, with retention set by detection, investigation and legal needs.', rationale: 'Correct: central, integrity-protected, synchronised logs with deliberate retention make evidence survive long enough to be usable.' },
      { text: 'Have administrators copy each server log to a shared folder every Friday, hash the copies, and record the hashes in a register.', rationale: 'Wrong: manual weekly collection misses events, depends on the people being investigated, and breaks chain of custody.' },
      { text: 'Reduce logging verbosity to security events only, so the seven-day local rotation stretches across a much longer calendar period.', rationale: 'Wrong: discarding evidence to make room is not a retention strategy; the discarded detail is often what an investigation needs.' },
      { text: 'Fit larger disks and RAID to every server so local logs survive longer, and forward daily log summaries to the security team mailbox.', rationale: 'Wrong: local logs remain tamperable by anyone who compromises the server, and summaries are not searchable evidence.' },
    ],
    correctIndex: 0,
    takeaway: 'Evidence must survive the incident: centralised, protected, synchronised, retained by need.',
  }),
  // Final batch: 2 more each D2/D5/D6 (24 total, 8 per domain — the
  // original 24-scenario plan complete). Length-balanced like slice 1.
  judgment({
    id: 'f9798796-9031-48ef-a102-835bcc4359cf',
    domain: 2, objectiveId: '2.4', difficulty: 'advanced',
    stem: 'Fictional retailer Fenwick Media kept six years of support transcripts for analytics. Some contain payment fragments and health details customers volunteered. Product now wants to train a chatbot on the full set. What is the BEST action?',
    options: [
      { text: 'Pause training, have the accountable owner review retention and purpose, delete or minimise what is not needed, then use a curated set.', rationale: 'Correct: retention and purpose limitation come before reuse; the owner decides what may be kept and for what.' },
      { text: 'Encrypt the entire transcript lake with managed keys, restrict all training to the data-science team, and proceed under the existing Internal label.', rationale: 'Wrong: encryption and access limits do not cure over-retention or a new purpose the data was never collected for.' },
      { text: 'Anonymise names and account numbers in the transcripts, keep the full remaining text, and train the chatbot on that version.', rationale: 'Wrong: removing direct identifiers leaves payment fragments, health details and re-identification risk in free text.' },
      { text: 'Move transcripts to cheaper archive storage, extend retention for future models, and revisit classification sometime next year.', rationale: 'Wrong: cheaper storage preserves the liability longer and defers the classification decision that is already overdue.' },
    ],
    correctIndex: 0,
    takeaway: 'Collected for support is not kept for training: retention, purpose and owner approval precede reuse.',
  }),
  judgment({
    id: '6d5484af-d00a-4a37-baa0-ac100254146b',
    domain: 2, objectiveId: '2.6', difficulty: 'intermediate',
    stem: 'At fictional insurer Harborline, marketing exports the customer list weekly to a personal spreadsheet tool to build campaign segments. The data is classified Confidential and no owner approved the tool. What should happen FIRST?',
    options: [
      { text: 'Ask marketing to password-protect each spreadsheet export and delete local copies after every weekly campaign run.', rationale: 'Wrong: passwords on exports do not authorise an unapproved processor or restore owner control over disclosure.' },
      { text: 'Buy an enterprise licence for the same spreadsheet tool, then enable single sign-on and audit logging, and let marketing continue exporting.', rationale: 'Wrong: licensing and SSO improve the tool, but nobody has approved this data, purpose or retention in it.' },
      { text: 'Stop the export immediately, have the data owner assess the tool and purpose, and provide an approved segmentation route instead.', rationale: 'Correct: classification handling and owner approval gate external processing; give the business a sanctioned path.' },
      { text: 'Let exports continue until the annual vendor review, since campaigns are revenue-critical and the tool is popular.', rationale: 'Wrong: revenue pressure does not suspend handling rules, and a year of weekly exports multiplies exposure.' },
    ],
    correctIndex: 2,
    takeaway: 'Confidential data leaves only through owner-approved tools and purposes, however useful the workaround.',
  }),
  judgment({
    id: '2a3abb67-e258-499c-839f-6da3804e04fe',
    domain: 5, objectiveId: '5.3', difficulty: 'advanced',
    stem: 'Fictional clinic group Marlow Health federates its patient portal to the staff identity provider to save cost. Staff MFA is strong, but patient accounts use email resets and share session policy. What is the BEST design response?',
    options: [
      { text: 'Separate patient and staff trust realms entirely, with distinct proofing, recovery, session and monitoring policies for each.', rationale: 'Correct: different populations carry different proofing and recovery risk; sharing one realm lets the weaker path endanger both.' },
      { text: 'Keep one shared realm, require staff-grade MFA for patients too, and accept higher portal abandonment as the price of stronger security.', rationale: 'Wrong: stronger patient MFA helps, but shared recovery, sessions and blast radius remain a design flaw.' },
      { text: 'Keep one realm, shorten all sessions to fifteen minutes, and add warning banners on the patient portal login page.', rationale: 'Wrong: short sessions and banners do not separate trust, proofing or compromise impact between populations.' },
      { text: 'Federate patients through social login instead, so the clinic no longer operates patient passwords or email resets.', rationale: 'Wrong: outsourcing patient identity to social providers trades control and proofing assurance for convenience.' },
    ],
    correctIndex: 0,
    takeaway: 'Federation realms follow population risk: proofing, recovery and sessions must not be shared by default.',
  }),
  judgment({
    id: '18cb6d9b-09c1-40e4-9651-301c1ab6ce64',
    domain: 5, objectiveId: '5.4', difficulty: 'intermediate',
    stem: 'A fictional bank wants loan officers to see customer files only for customers they serve, only from managed devices, and never above a value limit without a second officer. Which authorisation approach BEST fits?',
    options: [
      { text: 'Role-based access with a loan-officer role granting every customer file, plus quarterly manager access reviews.', rationale: 'Wrong: the role alone cannot express relationship, device or value conditions, and reviews detect after access.' },
      { text: 'Discretionary access where each loan officer shares customer files with colleagues they judge to need them.', rationale: 'Wrong: owner-style discretion by front-line staff invites over-sharing and inconsistent, unauditable decisions.' },
      { text: 'Mandatory labels on customer files, with loan officers cleared to the confidential level for all bank customers.', rationale: 'Wrong: labels express classification, not customer relationship, device posture or transaction value limits.' },
      { text: 'Attribute-based policy using relationship, device health and value, with step-up approval above the limit.', rationale: 'Correct: the deciding factors are attributes and context, exactly what ABAC evaluates at access time.' },
    ],
    correctIndex: 3,
    takeaway: 'When relationship, device and value decide, attribute-based policy fits; roles alone are too coarse.',
  }),
  judgment({
    id: 'f22bcac9-3462-4635-be81-51bde7e24f74',
    domain: 6, objectiveId: '6.2', difficulty: 'advanced',
    stem: 'A scanner reports a critical, exploitable flaw on fictional retailer Sable & Fern payment gateway, but the finding is unvalidated and the gateway cannot be taken offline during peak trading. What is the BEST next step?',
    options: [
      { text: 'Patch the payment gateway immediately during peak trading, accepting checkout downtime because a critical scanner finding outranks revenue.', rationale: 'Wrong: acting on an unvalidated finding with an outage may harm the business for a false positive.' },
      { text: 'Validate the finding safely first, apply compensating controls and monitoring, and patch in the earliest controlled window.', rationale: 'Correct: confirm exploitability, reduce exposure meanwhile, and remediate on a risk-based, owned timeline.' },
      { text: 'Suppress the finding until after peak trading, since unvalidated scanner output is usually a false positive anyway.', rationale: 'Wrong: dismissal without validation leaves a possibly critical payment exposure unowned and unmonitored.' },
      { text: 'Ask the scanner vendor to re-run the authenticated scan next month and close the ticket if the finding does not reappear.', rationale: 'Wrong: a later rescan is not validation, remediation or risk acceptance by the accountable owner.' },
    ],
    correctIndex: 1,
    takeaway: 'Validate, compensate, then patch on an owned timeline — neither panic nor suppression is assessment.',
  }),
  judgment({
    id: '863d9680-0723-4a97-b464-d738d8d532ef',
    domain: 6, objectiveId: '6.1', difficulty: 'intermediate',
    stem: 'Fictional logistics firm Cedarline Freight excludes its legacy VPN concentrator from every penetration test because it is fragile, yet remote staff still authenticate through it daily. What is the BEST assessment decision?',
    options: [
      { text: 'Keep excluding it, document the fragility, and rely on the vendor support contract if the device is ever compromised.', rationale: 'Wrong: an internet-facing authentication path excluded forever is unassessed risk, not managed risk.' },
      { text: 'Run a full intrusive test against the concentrator in production, since fragility is exactly why it must be proven.', rationale: 'Wrong: proving fragility by causing an outage harms operations; assessment method must fit the asset.' },
      { text: 'Assess it by safer means — config review, passive analysis, vendor advisories — and plan its replacement with dates.', rationale: 'Correct: scope stays honest, method adapts to fragility, and replacement removes the root exposure.' },
      { text: 'Move the concentrator behind the firewall, keep it in service, and remove it from the asset inventory as legacy.', rationale: 'Wrong: hiding a still-used authentication path from inventory reduces visibility without reducing risk.' },
    ],
    correctIndex: 2,
    takeaway: 'Fragile does not mean out of scope: adapt the method, keep the asset assessed, plan replacement.',
  }),

  // Audit P2 slice A (Dec 19, 2026): 2 each D1/D3/D4/D7/D8 from the
  // scenario backlog (executive exception, wrong-owner risk acceptance,
  // key ceremony, fail-open, flat-network merger, DNS exfiltration,
  // undeclared incident, evidence handling, unvetted dependency, pipeline
  // secrets) — 34 total. Length-balanced EN/FR/ES like the batches above.
  judgment({
    id: 'c1082522-3ecf-4ffd-bc06-274db89d1084',
    domain: 1, objectiveId: '1.3', difficulty: 'advanced',
    stem: "At fictional airline Skylark Air, a vice-president has held a policy exception for three years exempting a legacy sales system from MFA and endpoint controls. It renews automatically, has no compensating controls, and the system now holds far more customer data than when it was approved. What is the BEST action?",
    options: [
      { text: "Renew the exception for another year, since the vice-president owns the revenue system and removing access would disrupt quarterly sales activity.", rationale: "Wrong: seniority and revenue do not renew risk acceptance. The exposure has grown while the justification has never been retested." },
      { text: "Expire the automatic renewal, require a time-boxed exception with compensating controls, a named risk owner and a remediation date.", rationale: "Correct: exceptions are temporary, owned, compensated and dated. Growth in data held demands a fresh decision, not silent renewal." },
      { text: "Transfer the exception to the whole sales department, so the risk is shared by the team that benefits from the legacy system every day.", rationale: "Wrong: widening the exception widens the exposed population; shared benefit does not create accountable ownership." },
      { text: "Keep the exception but add enhanced logging and monthly reports to the vice-president, so misuse of the legacy system is detected quickly.", rationale: "Wrong: detection without prevention or an expiry leaves the unprotected system in place indefinitely." },
    ],
    correctIndex: 1,
    takeaway: "Exceptions expire: time-box them, name the risk owner, add compensating controls and a remediation date — never auto-renew.",
  }),
  judgment({
    id: '94ea396d-c673-4de0-9246-02f5d4c5a8dc',
    domain: 1, objectiveId: '1.9', difficulty: 'advanced',
    stem: "At fictional manufacturer Aldergrove Components, the IT operations manager signs a risk acceptance delaying the patch for a known exploited flaw in the internet-facing VPN gateway. The business owner of remote access was not consulted and no interim controls were put in place. What is the BEST action?",
    options: [
      { text: "Accept the signature, because IT operations runs the VPN gateway daily and understands the technical risk better than the business owner does.", rationale: "Wrong: operating a system is not owning its business risk. Technical understanding does not confer authority to accept exposure." },
      { text: "Ask the CISO to countersign the acceptance, since security leadership can absorb residual risk on behalf of every business unit in the firm.", rationale: "Wrong: the CISO advises and challenges; residual business risk belongs to the accountable business owner, not to security." },
      { text: "Transfer the risk to the cyber insurer by notifying the broker, then delay the patch until the next maintenance window next quarter.", rationale: "Wrong: insurance transfers some financial impact, not the exposure itself, and known unpatched flaws may void cover." },
      { text: "Escalate to the accountable business owner for a documented decision, with interim controls, exposure data and a firm patch date.", rationale: "Correct: only the accountable owner can accept the risk, informed by exposure, with interim controls and a dated remediation." },
    ],
    correctIndex: 3,
    takeaway: "Risk acceptance belongs to the accountable business owner — documented, informed, compensated and dated.",
  }),
  judgment({
    id: 'babe3f0c-b6e7-4d97-94e2-587efd41566a',
    domain: 3, objectiveId: '3.6', difficulty: 'advanced',
    stem: "Fictional bank Corvid Financial is generating a new root CA key in an HSM. One of three custodians is unavailable, and the ceremony lead proposes generating the key alone and emailing encrypted shares to the absent custodians to keep the launch date. What is the BEST action?",
    options: [
      { text: "Postpone or reconvene with the required quorum, witnessed script, split knowledge and tamper-evident records before generating keys.", rationale: "Correct: root key generation demands quorum, dual control and witnessed procedure; a launch date never justifies a single-person root." },
      { text: "Generate the key alone under video recording, seal the recording with the audit log, and have custodians countersign it afterwards in the ceremony record.", rationale: "Wrong: a recording documents a broken control; it does not restore split knowledge or prevent a lone custodian copying the key." },
      { text: "Generate the key with the available custodians, encrypt each absent custodian's share, and email it for later acknowledgement.", rationale: "Wrong: emailed shares can be intercepted, copied and reassembled outside the ceremony, destroying the assurance the ceremony exists for." },
      { text: "Use the cloud provider's default key generation instead, since the provider's HSM certification replaces the need for a ceremony.", rationale: "Wrong: provider certification attests the hardware, not who controlled generation or how shares were distributed for this root." },
    ],
    correctIndex: 0,
    takeaway: "Key ceremonies are quorum, split knowledge and witnesses — shortcuts at generation poison every key below the root.",
  }),
  judgment({
    id: '64ab6553-1136-47e1-b8bc-74c2053fe943',
    domain: 3, objectiveId: '3.1', difficulty: 'advanced',
    stem: "At fictional payments firm Valebridge Pay, the API gateway is configured so that when the identity service is unreachable, requests are allowed through unauthenticated to protect checkout availability. The design was approved for uptime. What is the BEST design response?",
    options: [
      { text: "Keep failing open during trading hours, alert the SOC on every outage, and review the unauthenticated traffic the next business day.", rationale: "Wrong: alerting after unauthenticated payment traffic has passed is detection of a breach the design itself invited." },
      { text: "Fail open only for known customer IP addresses, since network location gives reasonable assurance while identity is unavailable.", rationale: "Wrong: IP addresses can be spoofed, shared and reassigned; location is not authentication for payment actions." },
      { text: "Fail closed for sensitive actions, degrade to a safe read-only service, and cache policy briefly with strict expiry.", rationale: "Correct: secure failure protects sensitive actions while a degraded mode preserves what can safely continue." },
      { text: "Give support a shared emergency token that bypasses identity checks, rotating it after each outage and logging its use.", rationale: "Wrong: a shared bypass token is a standing back door whose use cannot be attributed to an individual." },
    ],
    correctIndex: 2,
    takeaway: "Design the failure mode: fail closed for sensitive actions, degrade safely, never fail open to protect uptime.",
  }),
  judgment({
    id: 'd6f70b57-bc01-48db-a8d3-7c5537502e88',
    domain: 4, objectiveId: '4.1', difficulty: 'advanced',
    stem: "Fictional retailer Northgate Outfitters acquires a smaller chain whose network is flat, with shared administrator passwords and unpatched point-of-sale systems. The business wants a site-to-site VPN joining both networks fully on Monday. What is the BEST approach?",
    options: [
      { text: "Connect both networks fully on Monday, since common ownership makes the acquired systems part of the same trust boundary now.", rationale: "Wrong: ownership changes legal control, not technical trust. A flat, unpatched network joined fully exports its compromise risk." },
      { text: "Put a firewall between the networks but allow all internal traffic through it, so segmentation exists without breaking applications.", rationale: "Wrong: a firewall passing everything is decoration, not segmentation; lateral movement remains unrestricted." },
      { text: "Merge the networks but require MFA for remote access, since strong authentication compensates for flat internal connectivity.", rationale: "Wrong: MFA guards one entry path; it does nothing about shared admin passwords and flat lateral movement inside." },
      { text: "Segment the acquired network, allow only inventoried flows by default-deny rules, and expand trust as systems are assessed.", rationale: "Correct: trust is earned per assessed system and flow, with default-deny segmentation containing the unknown estate." },
    ],
    correctIndex: 3,
    takeaway: "A merger joins companies, not trust boundaries: segment first, allow inventoried flows, expand trust as assessed.",
  }),
  judgment({
    id: '19e32f33-54af-457c-94ad-cc972bcbcae6',
    domain: 4, objectiveId: '4.3', difficulty: 'advanced',
    stem: "At fictional law firm Harrowgate Legal, one workstation makes frequent long DNS TXT queries to a rare external domain with unusually large responses. The user reports nothing unusual, and DNS is essential for daily work. What is the BEST response?",
    options: [
      { text: "Block that one domain at the resolver, close the alert as contained, and monitor the workstation for a further seven days before closing the ticket.", rationale: "Wrong: blocking one domain leaves the implant, the data already lost and any fallback channel unexamined." },
      { text: "Isolate the workstation, preserve evidence, force approved resolvers with DNS logging and filtering, and hunt for similar queries.", rationale: "Correct: treat it as suspected exfiltration — contain, preserve, control the DNS path for everyone, and scope the hunt." },
      { text: "Switch the firm to a different public DNS provider, since changing resolvers breaks the attacker's exfiltration channel for every workstation.", rationale: "Wrong: the queries would simply flow through the new resolver; the channel is DNS itself, not the provider." },
      { text: "Reimage the workstation immediately and return it to the user, since removing the malware ends the data loss through DNS queries from that machine.", rationale: "Wrong: instant reimaging destroys evidence of what was taken and whether other systems are involved." },
    ],
    correctIndex: 1,
    takeaway: "DNS is a data channel: isolate, preserve, force approved resolvers with logging and filtering, and hunt the pattern.",
  }),
  judgment({
    id: 'ca12e62a-b506-41e6-84ec-db7e43f1cffc',
    domain: 7, objectiveId: '7.6', difficulty: 'advanced',
    stem: "Over a weekend at fictional insurer Pellinore Mutual, the help desk resets several passwords, two mailboxes gain external forwarding rules, and MFA prompts spike. Each team logs its own ticket and nobody declares an incident. What is the BEST next step?",
    options: [
      { text: "Wait for confirmed data loss before declaring an incident, since premature declaration diverts teams from normal operations and alarms executives.", rationale: "Wrong: declaration is what enables coordinated containment; waiting for confirmed loss surrenders the window to prevent it." },
      { text: "Let each team close its own ticket — identity, email and help desk — and merge the reports at the monthly service review meeting.", rationale: "Wrong: fragmented tickets hide one campaign. Correlation and command cannot wait for a monthly review." },
      { text: "Declare an incident, appoint an incident commander, preserve evidence, contain affected accounts and coordinate legal communications.", rationale: "Correct: linked signals across identity, mail and help desk are one incident until proven otherwise; command and preservation come first." },
      { text: "Email all staff the full technical details immediately, so every employee can check their own mailbox for external forwarding rules.", rationale: "Wrong: broadcasting details tips off the attacker and spreads unverified information before containment and legal review." },
    ],
    correctIndex: 2,
    takeaway: "Linked signals are one incident: declare early, appoint a commander, preserve evidence and contain — do not wait for proof of loss.",
  }),
  judgment({
    id: '2f9265f0-0eff-4b1d-8ca8-ea6b53947651',
    domain: 7, objectiveId: '7.1', difficulty: 'advanced',
    stem: "Investigating a suspected insider at fictional bank Corvid Financial, an analyst reimages the employee's laptop, copies files to a personal USB drive, and shares screenshots in a team chat. No chain of custody exists. What should the security manager do FIRST?",
    options: [
      { text: "Stop further handling, isolate the device, take a hashed forensic image, and record chain of custody before analysis continues.", rationale: "Correct: evidence integrity comes before analysis; stop the damage, preserve what remains verifiably, and document custody." },
      { text: "Continue troubleshooting to restore the employee's work quickly, since business continuity outweighs evidence quality in insider cases.", rationale: "Wrong: restoring service by destroying evidence trades a personnel investigation for short-term convenience." },
      { text: "Copy the remaining files to a shared drive for the team, note who accessed them, and interview the employee about the screenshots.", rationale: "Wrong: more uncontrolled copies and an early interview compound the integrity and fairness problems." },
      { text: "Rely on the EDR console history as the evidence record, since cloud telemetry makes device imaging and custody forms unnecessary.", rationale: "Wrong: telemetry complements forensic preservation; it does not replace chain of custody for disciplinary or legal use." },
    ],
    correctIndex: 0,
    takeaway: "Evidence is not a ticket: stop handling, isolate, image with hashes, and record chain of custody before analysing.",
  }),
  judgment({
    id: '38fdeca7-3274-4089-8d39-c4b4e40d18dd',
    domain: 8, objectiveId: '8.4', difficulty: 'advanced',
    stem: "A fictional fintech's build auto-updates a popular open-source library. The maintainer recently changed, and the new version adds an install script that makes network calls. No one reviews dependency changes. What is the BEST response?",
    options: [
      { text: "Accept the update, since a widely used library with millions of downloads has effectively been vetted by the community already over time.", rationale: "Wrong: popularity is not vetting; maintainer takeover of popular packages is a known supply-chain attack path." },
      { text: "Pin the known version, verify provenance and signatures, review the diff in staging, and update through an approved private registry.", rationale: "Correct: dependencies are code you ship — pin, verify provenance, review changes and control the update path." },
      { text: "Ban all open-source dependencies from the product, since only internally written code can be trusted in a regulated payment system.", rationale: "Wrong: a blanket ban is unworkable and ignores that internal code also needs review; govern dependencies instead." },
      { text: "Run a vulnerability scanner over the new version and deploy it if no known CVEs are reported against the package this week.", rationale: "Wrong: scanners match known CVEs; a malicious install script in a fresh release has no CVE yet." },
    ],
    correctIndex: 1,
    takeaway: "Dependencies are shipped code: pin versions, verify provenance, review diffs and control the registry path.",
  }),
  judgment({
    id: '68c22920-2b69-41e5-8a5d-644e9292440b',
    domain: 8, objectiveId: '8.2', difficulty: 'advanced',
    stem: "At fictional SaaS provider Brightpath Systems, the CI pipeline holds long-lived cloud administrator keys as variables. The keys have appeared in build logs that many staff can read. What is the BEST response?",
    options: [
      { text: "Keep the keys but rotate them every month, restrict who can view build logs, and remind developers never to print secrets in output.", rationale: "Wrong: rotation and reminders leave standing admin keys that have already been exposed in readable logs." },
      { text: "Move the keys into an encrypted file in the repository, so only developers with repository access can retrieve them for builds.", rationale: "Wrong: secrets in a repository spread with every clone and fork; encryption there still needs a key somewhere." },
      { text: "Split each administrator key among two pipeline owners, so no single person holds a complete credential for the cloud account.", rationale: "Wrong: split knowledge does not help when the pipeline itself reassembles and prints the whole key." },
      { text: "Revoke the exposed keys, use short-lived federated credentials scoped per job, and store remaining secrets in a managed vault.", rationale: "Correct: exposed secrets are revoked, standing keys become short-lived scoped federation, and storage moves to a vault." },
    ],
    correctIndex: 3,
    takeaway: "Pipeline secrets: revoke what leaked, federate short-lived scoped credentials, and vault the rest — no standing admin keys.",
  }),
  // Grow batch (Dec 19, 2026): 2 more each for Domains 1, 3, 4, 7, 8
  // (4 each, 44 total), including the last two backlog scenarios (D7
  // change freeze, D8 AI feature with no owner). Length-balanced
  // EN/FR/ES like the batches above.
  judgment({
    id: 'af6e10cd-a096-4e34-a0bb-e626d932b267',
    domain: 1, objectiveId: '1.4', difficulty: 'advanced',
    stem: "Fictional retailer Fernwick Home learns its CRM vendor will add an analytics sub-processor in another country to process support transcripts containing customer names and addresses. The contract requires 30 days' notice and gives Fernwick a right to object. Product wants the feature enabled Monday; no privacy review has been done. What is the BEST action?",
    options: [
      { text: "Enable the feature on Monday, since the CRM vendor holds a current SOC 2 report, has vetted its own sub-processor for security, and gave the required notice.", rationale: "Wrong: a vendor's SOC 2 report does not discharge Fernwick's own privacy obligations or its contractual right and duty to assess the change." },
      { text: "Enable the feature but encrypt transcripts in transit, since encryption makes the processing location and the sub-processor's access irrelevant.", rationale: "Wrong: the sub-processor must decrypt to analyse, so location, purpose, retention and onward access still matter legally and practically." },
      { text: "Pause enablement, assess purpose and flows with Privacy and Legal, update the processing terms and customer notice, and record the owner's decision.", rationale: "Correct: a new sub-processor and country change the processing; assess lawfulness and purpose first, then contract, notice and an accountable decision." },
      { text: "Let the security team accept the residual risk in the risk register, note the objection window, and review the sub-processor at the annual vendor assessment.", rationale: "Wrong: security cannot accept privacy and legal risk for the business, and an annual review is too late once transcripts are already flowing." },
    ],
    correctIndex: 2,
    takeaway: "A new sub-processor is a new processing decision: pause, assess purpose and lawfulness, contract it, notify, and record the accountable owner.",
  }),
  judgment({
    id: '1a3db86a-a217-45a5-9e2b-d075b351ea79',
    domain: 1, objectiveId: '1.7', difficulty: 'advanced',
    stem: "At fictional logistics firm Harrowgate Freight, the business impact analysis sets payroll recovery at a 4-hour RTO and 1-hour RPO. Backups report 100% success, but the first restore test takes three days. An executive wants the continuity plan marked compliant for the audit. What is the BEST action?",
    options: [
      { text: "Report the gap to the business owner, fund and retest recovery meeting the RTO/RPO — or formally revise tolerances — with manual payroll meanwhile.", rationale: "Correct: backup success is not recoverability. The owner must see the tested gap, choose investment or revised tolerances, and keep payroll running meanwhile." },
      { text: "Increase backup frequency to every 15 minutes, add a second backup copy off site, and mark the plan compliant, since fresher backups drive both RTO and RPO.", rationale: "Wrong: more frequent backups may help RPO, but they do nothing for a three-day restore against a four-hour RTO." },
      { text: "Have the security team edit the RTO in the continuity plan to three days so the restore test passes, and tell the auditors the plan is now fully compliant.", rationale: "Wrong: security cannot unilaterally rewrite business tolerances to make a test pass; that hides a payroll outage risk from its owner." },
      { text: "Run a tabletop exercise with the payroll team and close the finding, since staff who know the recovery steps well can restore service within the required window.", rationale: "Wrong: a tabletop tests decisions, not restore performance. It cannot turn a measured three-day restore into four hours." },
    ],
    correctIndex: 0,
    takeaway: "Recoverability is proven by restore tests against the BIA tolerances — report the gap to the owner, fix or formally revise, never edit the target.",
  }),
  judgment({
    id: '2103d702-b3fb-47ca-911a-2c5c9e64493e',
    domain: 3, objectiveId: '3.8', difficulty: 'advanced',
    stem: "At fictional insurer Pellinore Mutual, badge logs for its colocation cage show one entry last night, but camera footage shows three people entering together, including a vendor technician and a cleaner who stayed unescorted. Facilities calls both firms trusted. What is the BEST response?",
    options: [
      { text: "Retrain the guards on duty, remind both vendor firms of the escort policy in writing, and close the finding once the reminder letters have been acknowledged.", rationale: "Wrong: reminders do not fix a design that let three people in on one badge and left a cleaner unescorted among production systems." },
      { text: "Install additional cameras covering every cage aisle and retain footage for a year, so any future unescorted entry can be investigated in full detail afterwards.", rationale: "Wrong: more recording improves after-the-fact evidence; it does not prevent or detect-in-time the unauthorised physical access itself." },
      { text: "Revoke both vendor firms' access permanently and bring all cleaning and maintenance in-house, since trusted third parties have shown they cannot follow site rules.", rationale: "Wrong: a permanent ban is disproportionate and impractical; the failure is entry control and escort enforcement, not the existence of vendors." },
      { text: "Enforce individual badging with anti-tailgating and escort rules, reconcile badge logs to footage, review who holds cage access, and test the controls.", rationale: "Correct: fix the physical control failure — one person, one badge, escorted visitors — then reconcile evidence, prune access and verify it holds." },
    ],
    correctIndex: 3,
    takeaway: "Physical access is a control, not a courtesy: individual badging, anti-tailgating, escorted visitors, reconciled logs and tested enforcement.",
  }),
  judgment({
    id: '3c9d7a1d-8d3f-4994-a8f7-ebc7a391f591',
    domain: 3, objectiveId: '3.5', difficulty: 'advanced',
    stem: "Fictional claims processor Valebridge Pay lift-and-shifted its application to the cloud: development, test and production share one account, the database sits in a public subnet, snapshots can be shared externally, and one administrator role is used by everyone. Go-live is Friday. What is the BEST action?",
    options: [
      { text: "Go live on Friday, since the cloud provider secures the underlying infrastructure and the application itself passed its functional tests in the shared account.", rationale: "Wrong: the provider secures the cloud, not the customer's architecture. Shared accounts, public data tiers and one admin role are the customer's failures." },
      { text: "Pause go-live; rebuild the landing zone with separate accounts, private subnets, least-privilege roles, controlled sharing and central logging.", rationale: "Correct: architecture first — isolation between environments, private data tiers, scoped identity and logging — before real claims data arrives." },
      { text: "Put a web application firewall and rate limiting in front of the application and go live, since filtering hostile web traffic compensates for the design underneath.", rationale: "Wrong: a WAF filters one traffic type; it does not fix a public database, shareable snapshots or a universal administrator role." },
      { text: "Encrypt the database disks and snapshots and go live as planned, since encryption at rest makes network placement and snapshot sharing safe for production data.", rationale: "Wrong: encryption at rest does not stop an authorised-looking share or an over-privileged role from reading decrypted data through the platform." },
    ],
    correctIndex: 1,
    takeaway: "Lift-and-shift moves the workload, not the responsibility: isolate accounts, privatise data tiers, scope identity and log centrally before go-live.",
  }),
  judgment({
    id: 'd8250340-457f-4a02-b077-7c543d9d6e00',
    domain: 4, objectiveId: '4.1', difficulty: 'advanced',
    stem: "At fictional university hospital Merrivale Health, firewall rules were carefully built for IPv4. Hosts also run dual-stack IPv6, a new service requires it, and a scan shows a records server reachable from the internet over IPv6 with none of the IPv4 restrictions. What is the BEST response?",
    options: [
      { text: "Disable IPv6 on every host tonight, since removing the protocol entirely is simpler and safer than governing a second network stack alongside the first one.", rationale: "Wrong: the stem says a new service requires IPv6; blanket disabling breaks it and unmanaged hosts may re-enable the stack silently." },
      { text: "Place the IPv6 addresses behind network address translation, since translation hides internal hosts and makes the existing IPv4 rule base apply to them as well.", rationale: "Wrong: translation is not a security policy and does not import IPv4 rules; the server would remain reachable under rules nobody wrote." },
      { text: "Inventory IPv6 flows, apply equivalent default-deny rules, control router advertisements, monitor both stacks and test external reachability of every service.", rationale: "Correct: govern the stack you run — same default-deny intent on IPv6, controlled autoconfiguration, dual-stack monitoring and external verification." },
      { text: "Rely on each host's local firewall for IPv6, since endpoint rules travel with the server and central network rules are only needed for the IPv4 address space.", rationale: "Wrong: unmanaged host rules drift per machine and give no central assurance; the bypass exists precisely because one stack was left ungoverned." },
    ],
    correctIndex: 2,
    takeaway: "A second stack is a second perimeter: inventory it, apply default-deny to both, control autoconfiguration and verify from outside.",
  }),
  judgment({
    id: 'e96bedf7-f05c-4b57-97b6-beb990398f96',
    domain: 4, objectiveId: '4.3', difficulty: 'advanced',
    stem: "At fictional manufacturer Aldergrove Components, a maintenance contractor's VPN account, protected by MFA, can reach finance systems, backups and the factory network at any hour. The contractor only needs one monitoring application during business hours. What is the BEST action?",
    options: [
      { text: "Keep the VPN as it is, since MFA on the account gives strong assurance and restricting routes would risk breaking the contractor's maintenance work unexpectedly.", rationale: "Wrong: MFA authenticates the login; it does not justify 24-hour reach into finance, backups and the factory for one application." },
      { text: "Restrict the VPN to the contractor's office IP address range, since a known source network makes broad internal reachability acceptable for a trusted supplier.", rationale: "Wrong: source IP is a weak signal — shared, spoofable in some paths, and useless once any host in that range is compromised." },
      { text: "Move the contractor to a jump host inside the network, since an intermediate server by itself limits what a remote user can reach after signing in with MFA.", rationale: "Wrong: a jump host with the same broad routes is a nicer doorway into the same flat reach; segmentation, not the hop, is the control." },
      { text: "Replace broad VPN reach with per-application access for named users on checked devices, limited to business hours, least privilege and logged sessions.", rationale: "Correct: grant the one application, to named people, on posture-checked devices, in hours — and log it. Nothing else needs to be reachable." },
    ],
    correctIndex: 3,
    takeaway: "Remote access should reach an application, not a network: named identity, checked device, least privilege, time bounds and session logging.",
  }),
  judgment({
    id: '2c6b3721-525b-491c-ac37-b013508fb7f1',
    domain: 7, objectiveId: '7.9', difficulty: 'advanced',
    stem: "During a holiday change freeze at fictional retailer Northgate Outfitters, a vendor releases a patch for an internet-facing appliance flaw that is being actively exploited. Patching needs a 20-minute reboot; the freeze has ten days left. What is the BEST action?",
    options: [
      { text: "Wait until the freeze ends in ten days, since the freeze exists to protect peak trading and an unplanned reboot could interrupt sales at the busiest time.", rationale: "Wrong: a freeze governs change risk, it does not suspend judgement. Ten days exposed to active exploitation is the larger trading risk." },
      { text: "Use the emergency change path: assess impact, get emergency approval, test and back up, prepare rollback and communications, then patch in a controlled window.", rationale: "Correct: freezes need an emergency lane. Assessed, approved, reversible and communicated patching beats both silent action and ten exposed days." },
      { text: "Patch the appliance quietly overnight without telling the change board, since the fix is urgent and paperwork would only slow down closing a known exploited hole.", rationale: "Wrong: urgency does not repeal accountability. A silent change leaves no approval, no rollback plan and no one able to explain an outage." },
      { text: "Switch the appliance off until the freeze ends and tell the business to work around it, since a powered-down device cannot be exploited from the internet at all.", rationale: "Wrong: indefinite shutdown trades a manageable 20-minute reboot for ten days of lost service, without an assessed decision or a return plan." },
    ],
    correctIndex: 1,
    takeaway: "A change freeze needs an emergency lane: assess, approve, prepare rollback, communicate — then patch. Neither silence nor waiting is control.",
  }),
  judgment({
    id: '66d47fbb-e4de-45be-b5f4-9e9f73273d0b',
    domain: 7, objectiveId: '7.11', difficulty: 'advanced',
    stem: "Flooding closes the headquarters of fictional insurer Pellinore Mutual. Disaster-recovery replication is 18 hours behind, and the last failover test failed on an identity dependency. An executive orders immediate full failover of every system. What is the BEST response?",
    options: [
      { text: "Owner declares the disaster by agreed criteria; verify last known-good data, sequence identity and critical services first, communicate data limits.", rationale: "Correct: declaration, known-good data and dependency order come before speed. Users must know they are working with 18-hour-old data." },
      { text: "Fail over every system immediately as ordered and notify users afterwards, since any service at the recovery site is better than none and gaps reconcile later.", rationale: "Wrong: failing over stale, possibly inconsistent data over a broken identity dependency can corrupt records and lock everyone out at once." },
      { text: "Wait for headquarters to reopen and avoid failover entirely, since split-brain between two sites is the worst outcome and flooding usually recedes within a few days.", rationale: "Wrong: refusing recovery abandons the continuity plan and its tolerances; the answer is a sequenced, declared failover, not paralysis." },
      { text: "Restore the oldest available backup at the recovery site, since older backups are the most likely to be free of flood-related corruption and replication errors.", rationale: "Wrong: age is not integrity. The oldest backup maximises data loss without verifying that any particular restore point is consistent." },
    ],
    correctIndex: 0,
    takeaway: "Disaster recovery is declared, sequenced and honest about data age: criteria, last known-good, identity first, limits communicated.",
  }),
  judgment({
    id: '8133f698-0d41-4ddc-a02f-19aa151da882',
    domain: 8, objectiveId: '8.4', difficulty: 'advanced',
    stem: "Fictional SaaS provider Brightpath Systems built a support chatbot on a third-party AI model. Customer transcripts are sent to the vendor, but nobody owns data retention, prompt-injection abuse, output quality or human escalation. Product wants to launch to all customers next week. What is the BEST action?",
    options: [
      { text: "Launch to all customers with a clear disclaimer that AI answers may be wrong, since informed users can judge the output and the vendor holds a SOC 2 report.", rationale: "Wrong: a disclaimer transfers no accountability for retention, abuse or escalation, and a vendor report does not own Brightpath's feature." },
      { text: "Assign the security team as permanent owner of the chatbot, since AI risk is a security topic and product teams should not be slowed by operational duties.", rationale: "Wrong: security advises and challenges; the accountable owner of a customer feature, its data and its quality is the product/business owner." },
      { text: "Name an accountable product owner with security/privacy; gate launch on retention terms, abuse testing, escalation, monitoring and a kill switch.", rationale: "Correct: an AI feature is a product with data flows and failure modes. Ownership, contracted retention, abuse testing and escalation precede launch." },
      { text: "Launch to all customers now, sample conversation logs weekly and review them monthly, since real usage will show retention, abuse and quality problems fastest.", rationale: "Wrong: learning from live customer harm is not a control. Retention and escalation must be settled before transcripts flow, not discovered after." },
    ],
    correctIndex: 2,
    takeaway: "An AI feature needs an accountable owner before launch: data terms, abuse testing, human escalation, monitoring and a kill switch.",
  }),
  judgment({
    id: 'cbb87b43-3120-43cd-a5a9-fdfac4acaef8',
    domain: 8, objectiveId: '8.3', difficulty: 'advanced',
    stem: "At fictional payments firm Valebridge Pay, QA approved build 412 after full regression testing. For Friday's release, operations rebuilds from the same commit; dependencies resolve to newer versions, producing a different binary that nobody has tested. What is the BEST action?",
    options: [
      { text: "Deploy the rebuilt binary on Friday with the release notes unchanged, since it comes from the same commit QA approved and source identity is what regression validates.", rationale: "Wrong: QA validated a specific artifact. Newer dependencies make a different binary; same commit does not mean same software." },
      { text: "Deploy the rebuilt binary after a quick smoke test of the home page and login, since the main user journeys working proves the dependency changes are harmless.", rationale: "Wrong: a smoke test samples two journeys; it cannot stand in for regression coverage of payment paths changed by new dependencies." },
      { text: "Sign the rebuilt binary with the release key and deploy it, since a valid signature proves the artifact is trustworthy and came from the authorised build pipeline.", rationale: "Wrong: signing attests origin, not quality. It faithfully signs an untested binary and makes the mistake look official." },
      { text: "Promote the exact signed build 412 that QA tested through each environment, verify its digest, keep configuration separate, retain prior artifact for rollback.", rationale: "Correct: build once, promote the tested artifact unchanged, verify digest and signature, and keep rollback to the previous known artifact." },
    ],
    correctIndex: 3,
    takeaway: "Build once and promote the tested artifact: digest-verified, configuration separate, prior version retained for rollback.",
  }),
  // Slice-3 batch (Dec 20, 2026): 2 more each for Domains 1, 3, 4, 7, 8
  // (6 each, 54 total), including both backlog scenarios (D1 acquisition
  // due diligence, D4 lookalike domain). Length-balanced EN/FR/ES.
  judgment({
    id: 'a30e98c4-f558-4983-ab45-7f418537f6b1',
    domain: 1, objectiveId: '1.11', difficulty: 'advanced',
    stem: "Fictional insurer Tarnmoor Mutual is acquiring a smaller broker whose customer portal has unpatched systems, shared administrator accounts and no asset inventory. The deal team wants the portal connected to Tarnmoor's network on day one to show synergy. What is the BEST action?",
    options: [
      { text: "Connect the portal on day one, since the acquisition agreement transfers the broker's security liabilities to the seller and synergy is the deal's purpose.", rationale: "Wrong: a contract does not patch systems or separate accounts. Connecting an unknown estate imports its risk into Tarnmoor on day one." },
      { text: "Keep the acquired estate segmented; inventory assets, assess inherited risk, price remediation into the deal, and integrate in governed phases.", rationale: "Correct: due diligence must surface inherited security debt before integration. Segment first, quantify the risk, fund remediation, then connect in phases." },
      { text: "Require the broker's staff to complete Tarnmoor's awareness training before day one, since people are the weakest link in most acquisition integrations.", rationale: "Wrong: training does not fix unpatched systems, shared administrators or an unknown asset estate, and it leaves the connection risk untouched." },
      { text: "Replace the portal with Tarnmoor's platform over the closing weekend, since a clean replacement removes the inherited debt faster than any assessment.", rationale: "Wrong: an unassessed weekend migration risks data loss and outage, and nobody yet knows what the portal holds or depends on." },
    ],
    correctIndex: 1,
    takeaway: "Acquisitions inherit security debt: segment the estate, inventory and assess before connecting, price remediation into the deal, integrate in phases.",
  }),
  judgment({
    id: 'e78d6cbb-1260-4997-91db-6a30f009c09d',
    domain: 1, objectiveId: '1.12', difficulty: 'advanced',
    stem: "At fictional retailer Northgate Outfitters, phishing simulations show the same staff clicking repeatedly. A manager proposes publishing a named leaderboard of clickers and docking repeat offenders' bonuses. Reporting of real suspicious mail is falling. What is the BEST response?",
    options: [
      { text: "Publish the leaderboard as proposed, since visible consequences for repeat clickers will focus attention and drive simulation click rates down quickly.", rationale: "Wrong: shaming teaches staff to hide mistakes and stop reporting. Falling reports of real mail are the warning sign, not a detail." },
      { text: "Stop simulations entirely and rely on the email gateway, since technical filtering catches phishing without embarrassing staff or measuring their behaviour.", rationale: "Wrong: no gateway catches everything, and abandoning awareness removes the reporting channel that surfaces what filters miss." },
      { text: "Send repeat clickers to a longer annual training course and retest them monthly, since more hours of the same content will eventually change their habits.", rationale: "Wrong: repeating generic training at people who already fail it rarely changes behaviour, and it does nothing for reporting culture." },
      { text: "Coach repeat clickers privately, make reporting one click and praised, target training to real lures, and measure reporting rate as well as clicks.", rationale: "Correct: awareness works through culture — private coaching, easy praised reporting, relevant training, and metrics that reward surfacing real attacks." },
    ],
    correctIndex: 3,
    takeaway: "Awareness is a reporting culture, not a shame board: coach privately, make reporting effortless and praised, and measure reports, not only clicks.",
  }),
  judgment({
    id: '29cdce2d-059f-4a2a-93a4-e00ffdeaa955',
    domain: 3, objectiveId: '3.6', difficulty: 'advanced',
    stem: "At fictional clinic group Marlow Health, database backups are encrypted, but the decryption keys sit in the same cloud account, readable by the same administrator role that can delete the backups. An auditor flags key custody. What is the BEST response?",
    options: [
      { text: "Separate key custody in a managed KMS or HSM, envelope-encrypt, split delete and decrypt rights, rotate keys, and log every key use.", rationale: "Correct: keys must not share fate with the data they protect. Separate custody, split duties, rotation and audited use make encryption meaningful." },
      { text: "Encrypt the backups twice with a second key in the same account, since double encryption compensates for any weakness in who can reach the keys.", rationale: "Wrong: two keys under the same role in the same account fall together. The failure is custody and separation, not cipher strength." },
      { text: "Move the keys into a password-protected file on the backup server, since a strong passphrase keeps them safe while staying close for fast restores.", rationale: "Wrong: a file beside the backups, protected by a shared passphrase, is still same-fate storage with weak audit and rotation." },
      { text: "Restrict the administrator role to business hours and require MFA, since authenticated, time-bound access makes shared key custody acceptable in practice.", rationale: "Wrong: MFA and hours slow misuse but one compromised role can still delete backups and read keys. Separation of duties is the control." },
    ],
    correctIndex: 0,
    takeaway: "Encryption is only as strong as key custody: separate KMS/HSM, split delete from decrypt, rotate, and audit every key use.",
  }),
  judgment({
    id: '83882ebb-8b70-4eaf-bcf6-6ec34c410b63',
    domain: 3, objectiveId: '3.8', difficulty: 'advanced',
    stem: "Fictional payments firm Valebridge Pay keeps its only production rack in a basement room below a water main, with one cooling unit, no leak detection and a water-based sprinkler overhead. A second site is a year away. What is the BEST action?",
    options: [
      { text: "Buy a larger UPS for the rack, since clean, longer power is the most common environmental protection and covers most basement incidents in practice.", rationale: "Wrong: a UPS does nothing for water from above, a burst main or loss of the single cooling unit. It treats one hazard and ignores the rest." },
      { text: "Move the rack to an office corner upstairs this weekend, since any dry, occupied space is safer than a basement and speed matters more than design.", rationale: "Wrong: an office corner lacks access control, cooling, power and fire protection. Moving fast to an undesigned space trades hazards, not reduces them." },
      { text: "Assess site hazards; add leak detection, drainage and shutoff, redundant cooling, suitable suppression, alarms, and plan relocation or a second site.", rationale: "Correct: environmental design is layered — know the hazards, detect early, limit water and heat damage, alarm, and remove single-site dependence." },
      { text: "Increase backup frequency to hourly and keep the room as it is, since recoverable data makes the physical environment of the only rack a minor concern.", rationale: "Wrong: backups help after loss; they do not keep payments running through a flooded or overheated room, and restore still needs somewhere to land." },
    ],
    correctIndex: 2,
    takeaway: "Site security is environmental too: assess water, heat, power and fire together, layer detection and suppression, and end single-site dependence.",
  }),
  judgment({
    id: '87481341-056e-4ce2-8bc7-77002fdcae50',
    domain: 4, objectiveId: '4.3', difficulty: 'advanced',
    stem: "At fictional manufacturer Aldergrove Components, a lookalike domain is sending convincing invoices to customers. Aldergrove's own DMARC policy is still p=none, SPF lists several forgotten senders, and finance pays bank-detail changes from email alone. What is the BEST response?",
    options: [
      { text: "Block the lookalike domain in the email gateway and warn staff, since stopping the known sender at the perimeter ends the invoice fraud campaign.", rationale: "Wrong: the next lookalike costs almost nothing to register. Gateway blocking chases domains instead of fixing authentication and payment verification." },
      { text: "Set SPF to -all and publish a stricter record, since a hard SPF failure alone will stop receivers accepting mail that pretends to be Aldergrove.", rationale: "Wrong: SPF does not authenticate the visible From domain by itself and does nothing against a lookalike domain with its own valid records." },
      { text: "Train customers and staff to inspect sender addresses carefully, since alert readers are the strongest defence against convincing invoice lookalikes.", rationale: "Wrong: careful reading helps but cannot be the control. Attackers count on busy readers; authentication and out-of-band payment checks must carry the load." },
      { text: "Enforce DMARC reject with aligned DKIM/SPF, prune senders, monitor reports, pursue takedown, and verify bank changes out of band.", rationale: "Correct: authenticate the real domain to reject, shrink who may send, watch reports, remove lookalikes, and never trust email alone for bank changes." },
    ],
    correctIndex: 3,
    takeaway: "Email fraud is beaten in layers: DMARC reject with alignment, pruned senders, report monitoring, takedown, and out-of-band payment verification.",
  }),
  judgment({
    id: '101449be-d157-43a5-b5c3-7d29d563d1bb',
    domain: 4, objectiveId: '4.1', difficulty: 'advanced',
    stem: "Fictional logistics firm Cedarline Freight runs warehouse scanners, staff laptops and guest phones on one Wi-Fi network with a shared WPA2 password posted in the break room. The scanners cannot do enterprise authentication. What is the BEST action?",
    options: [
      { text: "Change the shared password monthly and repost it in the break room, since regular rotation keeps the single network safe enough for scanners and guests.", rationale: "Wrong: a posted shared secret is not a secret, and rotation does not separate guests and scanners from staff systems on one flat network." },
      { text: "Segment SSIDs and VLANs: enterprise auth for staff, isolated legacy segment for scanners, internet-only guests, and monitor for rogue access points.", rationale: "Correct: separate trust levels by design — strong identity for staff, contained legacy devices, guests to the internet only, and rogue detection." },
      { text: "Hide the network name and filter by scanner MAC addresses, since an invisible SSID with an allowlist keeps unauthorised devices off the warehouse network.", rationale: "Wrong: hidden SSIDs are trivially discovered and MAC addresses are spoofable. Obscurity is not access control and guests remain unseparated." },
      { text: "Replace every scanner immediately with enterprise-capable models, since removing legacy devices is the only way to secure warehouse wireless properly.", rationale: "Wrong: wholesale replacement may be a goal, but it is slow and costly while today's flat, posted-password network stays exposed in the meantime." },
    ],
    correctIndex: 1,
    takeaway: "Wireless trust must be segmented: enterprise identity for staff, contained legacy devices, internet-only guests, and rogue access point detection.",
  }),
  judgment({
    id: '5aec6c68-da37-4fda-bd4c-c8ad47c9fe85',
    domain: 7, objectiveId: '7.2', difficulty: 'advanced',
    stem: "At fictional bank Corvid Financial, the SOC receives 4,000 alerts a day. Analysts bulk-close most as noise, a real intrusion alert sat unread for a week, and management proposes buying a second monitoring tool. What is the BEST response?",
    options: [
      { text: "Buy the second tool as proposed, since more detection coverage and another console will surface real intrusions that the current platform is missing.", rationale: "Wrong: more alerts into a drowning queue makes triage worse. The failure is tuning, prioritisation and ownership, not a shortage of detections." },
      { text: "Tell analysts to close alerts faster and set a daily quota per person, since queue discipline and throughput targets will clear the backlog within weeks.", rationale: "Wrong: quotas reward bulk-closing, which is exactly how the real intrusion sat unread. Speed without judgement hides incidents faster." },
      { text: "Tune detections to risk, deduplicate and enrich alerts, set triage SLAs by severity, review misses, and measure true-positive rate and dwell.", rationale: "Correct: monitoring is a managed process — risk-based tuning, enriched context, severity SLAs and feedback on misses, measured by outcomes not volume." },
      { text: "Disable the noisiest detections entirely until the queue is empty, since a quiet console lets analysts focus and noisy rules rarely catch real attacks.", rationale: "Wrong: silencing detections without risk review creates blind spots attackers can use. Tune and prioritise; do not blind the SOC to feel calm." },
    ],
    correctIndex: 2,
    takeaway: "A drowning SOC needs tuning, not more alerts: risk-based detections, enrichment, severity SLAs, miss reviews, and outcome metrics.",
  }),
  judgment({
    id: '28115fd9-d711-4b12-9599-54027b8dbfa6',
    domain: 7, objectiveId: '7.6', difficulty: 'advanced',
    stem: "At fictional retailer Sable & Fern, staff find a ransom note and encrypted files on a shared drive at opening time. IT wants to wipe and rebuild the file server immediately so trading can continue. What should happen FIRST?",
    options: [
      { text: "Declare an incident; isolate affected systems, preserve evidence and logs, scope spread and data exposure, then recover from known-good backups.", rationale: "Correct: containment, evidence and scope come before rebuild. Wiping first destroys the facts needed to know what was taken and whether the attacker remains." },
      { text: "Wipe and rebuild the server immediately as proposed, since restoring trading fast is the priority and encrypted files cannot be recovered anyway.", rationale: "Wrong: speed destroys evidence and may restore into a still-compromised environment. Trading on unknown scope risks a second encryption." },
      { text: "Pay the ransom quickly through an intermediary, since payment is usually cheaper than downtime and the attackers will provide a working decryption key.", rationale: "Wrong: payment guarantees neither decryption nor deletion of stolen data, may breach sanctions or policy, and funds the next attack." },
      { text: "Restore last night's backup over the encrypted share and reopen, since a clean restore removes the ransom note and returns staff to normal work.", rationale: "Wrong: restoring over evidence, without scoping persistence or exposure, can reintroduce the attacker and erase proof of what was accessed." },
    ],
    correctIndex: 0,
    takeaway: "Ransomware response starts with declaration, isolation, evidence and scope — recover from known-good backups only once you know what happened.",
  }),
  judgment({
    id: '0efd269e-6f36-47ab-a018-985632727747',
    domain: 8, objectiveId: '8.5', difficulty: 'advanced',
    stem: "A penetration test of fictional SaaS provider Brightpath Systems shows that changing an invoice number in the API returns another customer's invoice. Developers propose using random, unguessable invoice numbers and hiding the field in the app. What is the BEST response?",
    options: [
      { text: "Accept random invoice numbers, since unguessable identifiers make other customers' invoices practically unreachable through the API in normal use.", rationale: "Wrong: obscurity is not authorisation. Identifiers leak in emails, logs and referrals, and the API still returns data the caller does not own." },
      { text: "Enforce object-level authorisation on every API request, test similar endpoints, audit past access, and add cross-customer regression tests.", rationale: "Correct: the server must verify the caller owns each object, everywhere the pattern occurs, with audit of exposure and tests that keep it fixed." },
      { text: "Rate-limit the invoice endpoint and alert on enumeration, since slowing down guessing protects customer invoices without changing application logic.", rationale: "Wrong: rate limits slow bulk harvesting but a single known or leaked number still returns another customer's invoice. Authorisation is missing." },
      { text: "Require customers to re-enter their password before viewing invoices, since fresh authentication proves the requester is entitled to the invoice shown.", rationale: "Wrong: authentication proves who you are, not that this invoice is yours. A logged-in attacker passes this check and reads others' data." },
    ],
    correctIndex: 1,
    takeaway: "Unguessable IDs are not authorisation: check object ownership server-side on every request, sweep similar endpoints, audit exposure, regression-test.",
  }),
  judgment({
    id: '0df7c2f1-9ab1-420a-9e1d-7c09fcd887e6',
    domain: 8, objectiveId: '8.2', difficulty: 'advanced',
    stem: "Fictional fintech Valebridge Pay's mobile app embeds a privileged API key that can read any customer's account. The team proposes obfuscating the app and splitting the key across files so it is harder to extract. What is the BEST action?",
    options: [
      { text: "Obfuscate and split the key as proposed, since raising extraction effort enough makes an embedded privileged credential acceptable in a shipped app.", rationale: "Wrong: anything shipped to a device the attacker controls can be extracted. Obfuscation delays discovery; it does not make a privileged key safe." },
      { text: "Rotate the embedded key with every app release, since frequent rotation limits how long an extracted privileged key remains useful to an attacker.", rationale: "Wrong: old app versions and extracted keys live on, and each new key ships to every device again. Rotation does not fix a secret that is not secret." },
      { text: "Restrict the key to the mobile app's user-agent string, since server checks on the client identity will stop extracted keys being used from scripts.", rationale: "Wrong: user-agent strings are trivially spoofed. The server is trusting a claim the caller controls, while the key itself remains all-powerful." },
      { text: "Remove the privileged key; route calls through a backend that issues short-lived, per-user scoped tokens, then revoke and rotate the exposed key.", rationale: "Correct: secrets do not ship to untrusted devices. A backend enforces per-user scope with short-lived tokens, and the exposed key is revoked." },
    ],
    correctIndex: 3,
    takeaway: "No privileged secret survives shipping to an untrusted device: backend-issued, short-lived, per-user scoped tokens — and revoke what already shipped.",
  }),
  // Final batch (Dec 20, 2026): 2 more each for Domains 1, 3, 4, 7, 8
  // (8 each in every domain, 64 total), including both backlog scenarios
  // (D3 crypto-agility, D7 insider investigation). Length-balanced EN/FR/ES.
  judgment({
    id: 'baff1472-5449-4df3-91d8-aee71d803351',
    domain: 1, objectiveId: '1.9', difficulty: 'advanced',
    stem: "The board of fictional insurer Tarnmoor Mutual set a low risk appetite for customer-data exposure. A new partner portal would exceed that appetite, and the business vice-president offers to sign a risk acceptance so the launch stays on schedule. What is the BEST action?",
    options: [
      { text: "Accept the vice-president's signed risk acceptance and launch on schedule, since the business owns the revenue and has now formally taken responsibility for the exposure.", rationale: "Wrong: a risk that exceeds board-set appetite cannot be accepted below the level that set it. A signature does not move the decision to the right authority." },
      { text: "Have the CISO sign the acceptance instead, since security understands the exposure best and its signature will satisfy audit while the launch date is protected.", rationale: "Wrong: security advises on risk; it does not own business risk acceptance, and it certainly cannot accept beyond the board's appetite on the board's behalf." },
      { text: "Escalate to the board or its risk committee with options, compensating controls, cost and expiry; only that level can revise appetite or accept beyond it.", rationale: "Correct: appetite is a board decision, so exceeding it is a board decision. Present options and a time-boxed, monitored acceptance or a change to appetite itself." },
      { text: "Launch quietly to a limited partner group first, since a smaller pilot keeps the exposure inside appetite while the paperwork catches up with the schedule.", rationale: "Wrong: a pilot still exceeds the stated appetite and hides a governance breach behind a smaller blast radius. Scale does not cure missing authority." },
    ],
    correctIndex: 2,
    takeaway: "Risk acceptance must sit at the level that set the appetite: beyond board appetite means a board decision, time-boxed and monitored — never a local signature.",
  }),
  judgment({
    id: '5c404ebe-db3e-43ae-b5db-fbe017b8b99d',
    domain: 1, objectiveId: '1.4', difficulty: 'advanced',
    stem: "On Friday evening, fictional retailer Sable & Fern finds an intruder copied a customer database; whether personal data was taken is unconfirmed. Privacy law starts a short notification clock once a breach is known, and outside counsel is unreachable until Monday. What should happen FIRST?",
    options: [
      { text: "Activate the incident and privacy plan now: escalate to counsel and the privacy lead, preserve evidence, scope the data, and prepare notification in time.", rationale: "Correct: the clock and the evidence do not wait for Monday or for certainty. Escalate through on-call routes, document decisions, and assess while preparing to notify." },
      { text: "Wait until Monday for counsel and forensic certainty, since notifying before personal-data theft is proven would alarm customers and regulators without legal need.", rationale: "Wrong: waiting burns the notification window and lets evidence age. Uncertainty is assessed and documented; it is not a reason to pause the response." },
      { text: "Notify every customer tonight that their data was stolen, since fast transparency always beats accuracy when a database copy has been discovered on a Friday.", rationale: "Wrong: speculating beyond the facts misleads customers and regulators and can create legal exposure. Notify on assessed facts, inside the legal clock." },
      { text: "Contact the intruder, offer payment for deletion, and prepare a statement that there is no evidence of misuse, since quiet resolution avoids the notification duty.", rationale: "Wrong: paying an intruder proves nothing about deletion, may break policy or law, and a no-evidence statement made before scoping is indefensible." },
    ],
    correctIndex: 0,
    takeaway: "A breach clock starts on knowledge, not certainty: escalate to counsel and privacy at once, preserve evidence, scope, document, and prepare notification in time.",
  }),
  judgment({
    id: '7907677b-2c09-47de-ae37-8ed6aea7b62b',
    domain: 3, objectiveId: '3.7', difficulty: 'advanced',
    stem: "Fictional bank Corvid Financial must keep some records confidential for 25 years. Its traffic uses RSA key exchange with algorithms hard-coded in applications, and a vendor advises waiting until quantum computers are practical before changing anything. What is the BEST response?",
    options: [
      { text: "Wait as the vendor advises, since no practical quantum computer exists today and changing cryptography early only adds cost, complexity and interoperability risk.", rationale: "Wrong: traffic captured today can be decrypted later. For 25-year data, waiting spends the exact window in which migration is still possible." },
      { text: "Double every RSA key size across all applications this quarter, since longer keys restore the same safety margin against quantum attack as against classical attack.", rationale: "Wrong: larger RSA keys do not resist a cryptographically relevant quantum computer, and a rushed estate-wide change without inventory breaks interoperability." },
      { text: "Encrypt sensitive traffic twice with the same algorithm and keys, since two layers of the current cryptography double the work an attacker must do later.", rationale: "Wrong: repeating a broken primitive adds no meaningful strength. The weakness is the algorithm family, not the number of times it is applied." },
      { text: "Inventory cryptography and data shelf-life, prioritise long-lived data, build crypto-agility with hybrid post-quantum options, and set vendor migration dates.", rationale: "Correct: harvest-now-decrypt-later makes shelf-life the driver. Know where crypto lives, make it replaceable, and migrate the longest-lived data first." },
    ],
    correctIndex: 3,
    takeaway: "Harvest now, decrypt later: match migration urgency to data shelf-life, inventory every algorithm, and build crypto-agility before you are forced to move.",
  }),
  judgment({
    id: '7fcd9eaf-4608-4e51-9c12-47541403fb22',
    domain: 3, objectiveId: '3.3', difficulty: 'advanced',
    stem: "Fictional clinic group Merrivale Health moves mail and files to a SaaS provider and cancels its own backups, assuming the vendor will restore deleted or ransomed data indefinitely. The contract offers a 30-day trash folder and no point-in-time restore. What is the BEST action?",
    options: [
      { text: "Rely on the vendor's uptime SLA and brand reputation, since a large SaaS provider's platform resilience makes customer-side backup an unnecessary duplicate cost.", rationale: "Wrong: uptime is not data protection. The contract already says deleted data survives 30 days with no point-in-time restore; reputation does not amend it." },
      { text: "Map shared responsibility, contract retention, restore and exit terms, and run independent tested backups or exports under Merrivale's own control and keys.", rationale: "Correct: the customer still owns its data and its recovery. Contract what the vendor actually provides and keep an independent, tested copy you control." },
      { text: "Sync a copy of every mailbox and drive to staff laptops, since distributed copies on endpoints give the clinic many restorable versions without a backup contract.", rationale: "Wrong: synced copies faithfully sync deletions and ransomware encryption too, and scatter patient data across endpoints with no retention or restore discipline." },
      { text: "Ask the vendor's account manager for written assurance that restores will be handled case by case, since a named contact can escalate beyond the standard contract.", rationale: "Wrong: an assurance outside the contract is unenforceable in a crisis. Retention, restore and exit belong in contracted terms, tested before they are needed." },
    ],
    correctIndex: 1,
    takeaway: "SaaS shifts operations, not ownership: map shared responsibility, contract retention/restore/exit, and keep independent tested backups under your control.",
  }),
  judgment({
    id: '492f703a-dcd7-4bcc-9de8-6e5f1a1befee',
    domain: 4, objectiveId: '4.1', difficulty: 'advanced',
    stem: "At fictional manufacturer Aldergrove Components, administrators manage domain controllers and production servers from the same laptops and network segment they use for email and web browsing. One phished administrator could reach every server. What is the BEST action?",
    options: [
      { text: "Install stronger anti-malware and browser filtering on administrator laptops, since stopping the phishing payload at the endpoint protects the servers behind it.", rationale: "Wrong: endpoint tools reduce one path but leave flat reachability intact. One successful phish or stolen session still lands beside every production server." },
      { text: "Rename administrator accounts and require longer passwords, since harder-to-guess privileged identities make the flat network acceptable for daily administration work.", rationale: "Wrong: obscurity and password length do not segment anything. The phished laptop still holds live sessions and network reach to the domain controllers." },
      { text: "Tier administration: privileged access workstations or jump hosts, separate admin accounts, block admin protocols from the user segment, MFA and session recording.", rationale: "Correct: separate the admin plane from daily browsing by device, account and network path, so one phish cannot become domain-wide control." },
      { text: "Require every employee to connect through the corporate VPN before reaching servers, since encrypted tunnels make administration traffic safe on the shared segment.", rationale: "Wrong: a VPN encrypts a path; it does not authorise or segment it. The phished laptop inside the tunnel still reaches every server it could before." },
    ],
    correctIndex: 2,
    takeaway: "Tier the admin plane: separate devices, accounts and network paths for privilege, so a phished daily laptop cannot reach domain controllers.",
  }),
  judgment({
    id: '51ab9fab-665a-4c59-8e40-e125f048a583',
    domain: 4, objectiveId: '4.2', difficulty: 'advanced',
    stem: "During its peak sale, fictional retailer Northgate Outfitters faces a volumetric denial-of-service attack that saturates its internet link. The firewall drops the packets, but legitimate customers still cannot reach the store. There is no upstream scrubbing contract. What is the BEST response?",
    options: [
      { text: "Divert traffic through upstream scrubbing or CDN/ISP mitigation, protect DNS, degrade extra features, and communicate status while the attack is absorbed off-link.", rationale: "Correct: a saturated link cannot be fixed on-premises. Move absorption upstream where capacity exists, keep DNS and core trading alive, and tell customers what is happening." },
      { text: "Buy a larger on-premises firewall with higher packet throughput, since dropping attack traffic faster at the perimeter will restore capacity for legitimate customers.", rationale: "Wrong: the bottleneck is the link itself, already full before packets reach any firewall. A bigger box behind a saturated pipe changes nothing." },
      { text: "Block all traffic from foreign address ranges at the firewall, since most attack sources are overseas and domestic customers generate nearly all peak-sale revenue.", rationale: "Wrong: sources are spoofed and distributed, legitimate customers travel, and the link stays saturated regardless of which packets the firewall then drops." },
      { text: "Take the store offline until the attack ends and post an apology, since riding out a volumetric attack quietly costs less than emergency upstream mitigation fees.", rationale: "Wrong: going offline completes the attacker's goal and forfeits peak revenue. Upstream mitigation, even emergency-priced, defends the trading the attack targets." },
    ],
    correctIndex: 0,
    takeaway: "Volumetric attacks are absorbed upstream, not at your firewall: scrubbing or CDN diversion, protected DNS, graceful degradation, honest status updates.",
  }),
  judgment({
    id: 'bf2c2142-1465-486b-8e36-4160bb120294',
    domain: 7, objectiveId: '7.1', difficulty: 'advanced',
    stem: "At fictional bank Corvid Financial, a manager suspects an analyst is leaking customer lists and asks security to install a keylogger on the analyst's work and personal phones, read all their mail, and search their home laptop. HR and Legal have not been involved. What is the BEST action?",
    options: [
      { text: "Install the keylogger and read the mail as requested, since a manager's suspicion of data theft authorises security to gather evidence by the fastest available means.", rationale: "Wrong: suspicion is not authorisation. Blanket keylogging and personal-device intrusion can break privacy and employment law and poison any evidence for discipline or court." },
      { text: "Engage HR, Legal and privacy; run targeted, proportionate, lawful monitoring of company systems under documented authorisation, preserving evidence and chain of custody.", rationale: "Correct: insider investigations are legal and HR matters with security support. Scope narrowly to company systems, authorise in writing, and keep evidence admissible." },
      { text: "Confront the analyst today, search their desk and bag, and suspend them on the spot, since swift visible action deters other insiders and stops the leak immediately.", rationale: "Wrong: confrontation before evidence is preserved warns the suspect, invites destruction, and a search without authority creates legal exposure for the bank." },
      { text: "Decline to investigate at all, since any monitoring of an employee's communications violates privacy and the bank must simply accept the leakage risk as a cost of business.", rationale: "Wrong: lawful, proportionate monitoring of company systems is legitimate. Refusing to investigate abandons customer data and the bank's duty of care." },
    ],
    correctIndex: 1,
    takeaway: "Insider investigations run through HR and Legal: targeted, proportionate, lawful monitoring of company systems, authorised in writing, evidence preserved.",
  }),
  judgment({
    id: '04f9f2b0-0a21-4c67-8613-2d66ff2d5033',
    domain: 7, objectiveId: '7.4', difficulty: 'advanced',
    stem: "At fictional insurer Pellinore Mutual, the emergency break-glass administrator account was used 14 times last quarter. Most uses match no outage or ticket, the password is unchanged, and the whole operations team shares it. What is the BEST action?",
    options: [
      { text: "Delete the break-glass account today, since an emergency account that is abused this often creates more risk than the rare outage it was created to solve.", rationale: "Wrong: deleting it removes the last-resort path when identity systems fail. The failure is governance of the account, not its existence." },
      { text: "Remind the operations team to reserve the account for real emergencies, since clear expectations and professional trust are the proportionate control for senior staff.", rationale: "Wrong: fourteen unexplained uses prove reminders are not a control. Shared, unchanged credentials with no review will keep being used casually." },
      { text: "Rename the account and email the team a new password each month, since regular rotation and obscurity restore the emergency-only character of the credential.", rationale: "Wrong: a shared secret emailed monthly is still shared and unaccountable. Nobody can say who used it, and rotation does not create review." },
      { text: "Treat unexplained uses as unaudited access: rotate and seal the credential, review sessions, require checkout with MFA, ticket, alerting and retrospective approval.", rationale: "Correct: break-glass must be rare, alarmed and attributable. Investigate past use, seal the secret, and make every future use check out, alert and get reviewed." },
    ],
    correctIndex: 3,
    takeaway: "Break-glass access must be rare, alarmed and attributable: sealed credential, checkout with MFA and ticket, alerting, and review of every use.",
  }),
  judgment({
    id: 'a6f77692-34de-4a4f-8f96-68e7794bcf18',
    domain: 8, objectiveId: '8.5', difficulty: 'advanced',
    stem: "The customer portal of fictional SaaS provider Brightpath Systems accepts profile images, checks only the file extension, and stores uploads in a web-accessible folder where scripts can execute. Developers propose blocklisting dangerous extensions. What is the BEST response?",
    options: [
      { text: "Validate content server-side, re-encode images, use random names, store outside the web root with execution disabled, scan uploads, and serve with safe headers.", rationale: "Correct: trust content, not names. Re-encoding destroys embedded payloads, non-executable storage removes the shell path, and scanning plus safe serving closes the rest." },
      { text: "Accept the extension blocklist and add more entries as new script types appear, since keeping known-dangerous extensions out of the upload folder stops web shells.", rationale: "Wrong: blocklists chase bypasses — double extensions, case tricks, server misparsing. The folder still executes whatever slips past the list." },
      { text: "Move the extension check into browser JavaScript with a clearer error message, since stopping bad files before upload protects the server and improves user experience.", rationale: "Wrong: client-side checks are advisory; an attacker calls the API directly. The server still stores and can execute whatever it receives." },
      { text: "Scan the upload folder weekly with anti-malware and delete anything flagged, since regular cleaning removes shells before attackers can make use of them.", rationale: "Wrong: a shell needs minutes, not a week. Weekly cleaning is detection after compromise, while the executable upload path stays open every day." },
    ],
    correctIndex: 0,
    takeaway: "Uploads are untrusted content: validate and re-encode server-side, random names, non-executable storage outside the web root, scanning, safe headers.",
  }),
  judgment({
    id: '44611e9d-77b2-4927-8278-7fffa2592ecf',
    domain: 8, objectiveId: '8.1', difficulty: 'advanced',
    stem: "At fictional fintech Valebridge Pay, senior developers can bypass branch protection and deploy unreviewed hotfixes straight to production. The bypass is used weekly for convenience, and an auditor has flagged it. What is the BEST action?",
    options: [
      { text: "Keep the bypass for senior developers and audit their deployments monthly, since experienced staff plus retrospective review balances speed against control in a fintech.", rationale: "Wrong: monthly audit finds bad changes after customers are affected, and weekly convenience use proves the bypass is the normal path, not an emergency one." },
      { text: "Remove all production deployment rights from developers immediately, including for emergencies, since only a separate operations team should ever release payment software.", rationale: "Wrong: abolishing the emergency path guarantees a slower, improvised one during a real incident. The goal is a governed emergency route, not none." },
      { text: "Enforce protected branches with required review and checks; keep a dual-approved, time-boxed emergency path that is logged, alerted and retrospectively reviewed.", rationale: "Correct: normal change goes through review and automated checks, while true emergencies keep a fast but dual-controlled, fully logged path with after-the-fact review." },
      { text: "Add a warning banner to the bypass screen asking developers to confirm the change is urgent, since a deliberate click creates accountability without slowing delivery.", rationale: "Wrong: a banner everyone clicks weekly is not a control. It creates neither review, nor dual approval, nor evidence an auditor can rely on." },
    ],
    correctIndex: 2,
    takeaway: "Protect the release path: required review and checks for normal change, and a dual-approved, logged, retrospectively reviewed emergency route — no silent bypass.",
  }),
];


// CISSP diagnostic pre-test: 62 original questions, exactly one per
// official ISC2 objective (outline effective 15 April 2024), each routed
// to the lesson that teaches it. Per-domain counts follow the outline
// objective counts (12/6/10/3/6/5/15/5), not exam weights, so every
// objective gets a readable signal; the report ranks weak objectives and
// routes the learner to those lessons. Translated fr-FR + es in
// src/data/academy/i18n/cissp-diagnostic.{fr,es}.js (shared UUIDs, same
// option order); the exporter validates completeness and length balance,
// and the backend serves the overlay for ?lang=fr|es.
const diagnostic = (q) => ({
  relevanceTier: 'core',
  outlineVersion: '2024-04-15',
  objectiveVersions: { current: q.objectiveId, upcoming2027: q.objectiveId },
  language: 'en',
  translationsPending: [],
  fictional: true,
  reviewed: true,
  diagnostic: true,
  ...q,
});

export const CISSP_DIAGNOSTIC_QUESTIONS = [
  diagnostic({ id: 'b2d4d0d6-cf03-46dc-bb42-097fc7493150', domain: 1, objectiveId: '1.6', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: 'A business unit wants to launch a customer app that conflicts with the approved security policy. Who should decide whether it proceeds?', options: [
    { text: 'The accountable business owner, through a governed exception with risk accepted in writing', rationale: 'Correct: Policy exceptions are governed risk decisions by the accountable owner, not quiet workarounds.' },
    { text: 'The security team, by quietly rewriting the policy to fit the launch, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'The developers, since they understand the application best of all, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Nobody: policy conflicts are resolved by launching and reviewing later, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Policy exceptions are governed risk decisions by the accountable owner, not quiet workarounds.' }),
  diagnostic({ id: '1aa0a64f-e642-4f2d-9d20-64860628725a', domain: 1, objectiveId: '1.9', lessonId: 'cissp-d1b', difficulty: 'diagnostic', stem: 'A risk register rates a threat high impact but very unlikely, and a control would cost more than the expected loss. Best managerial response?', options: [
    { text: 'Buy the control anyway, because high impact always justifies any cost, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Accept or monitor the risk formally, with review triggers if likelihood changes', rationale: 'Correct: Risk treatment is proportionate: cost, likelihood and impact together, formally recorded.' },
    { text: 'Transfer the risk by buying insurance with no analysis of coverage, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Ignore it, because unlikely risks never need a recorded decision, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Risk treatment is proportionate: cost, likelihood and impact together, formally recorded.' }),
  diagnostic({ id: '56ae2fcc-67b0-46cd-a4b4-11a223d0dff1', domain: 1, objectiveId: '1.4', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: 'Customer data collected for billing is requested by marketing for profiling, with no consent for that purpose. What governs first?', options: [
    { text: 'Whether marketing can encrypt the export before it is transferred', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Whether the billing system can technically produce the requested file', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Purpose limitation and the legal basis for processing that data', rationale: 'Correct: Lawful purpose comes before technical ability to share.' },
    { text: 'Whether competitors already profile their customers in this way', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Lawful purpose comes before technical ability to share.' }),
  diagnostic({ id: 'a9e9d0ef-20ef-4bc2-8c1a-f09dac60c448', domain: 1, objectiveId: '1.7', lessonId: 'cissp-d1b', difficulty: 'diagnostic', stem: 'During a disaster, which document decides which business processes recover first and how quickly?', options: [
    { text: 'The incident response playbook for malware on office workstations, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'The vendor support contract for the backup appliance in the rack, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'The acceptable use policy signed by employees when they joined, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'The business impact analysis, with recovery priorities and time objectives', rationale: 'Correct: BIA sets recovery priority and objectives; technology plans follow it.' },
  ], correctIndex: 3, takeaway: 'BIA sets recovery priority and objectives; technology plans follow it.' }),
  diagnostic({ id: '495a575c-627e-4b72-8468-d81474ff6ba6', domain: 1, objectiveId: '1.8', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: 'A new finance hire will handle payments. Which personnel control matters most before access is granted?', options: [
    { text: 'Background screening proportionate to the role, plus separation of duties', rationale: 'Correct: Screen for the trust the role carries, and design duties so one person cannot act alone.' },
    { text: 'A signed acceptable use policy and a photograph for the staff badge, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'A longer password than other employees are required to choose, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'A probationary period with full access so work is not delayed, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Screen for the trust the role carries, and design duties so one person cannot act alone.' }),
  diagnostic({ id: '3ed81bfc-6747-4ef3-b74d-0eeb25e74daa', domain: 2, objectiveId: '2.1', lessonId: 'cissp-d2b', difficulty: 'diagnostic', stem: 'Nobody can list where customer records are stored across SaaS tools. What is the first asset-security step?', options: [
    { text: 'Encrypt every SaaS tenant before knowing what data each one holds, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Inventory and classify the data and its locations with accountable owners', rationale: 'Correct: You cannot protect or govern data you have not inventoried and classified.' },
    { text: 'Ban all SaaS tools until the security team approves each of them, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Ask vendors to classify the data they host on your behalf, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'You cannot protect or govern data you have not inventoried and classified.' }),
  diagnostic({ id: 'd8c54b36-9f87-4d88-ae05-8358b9bebcd5', domain: 2, objectiveId: '2.3', lessonId: 'cissp-d2b', difficulty: 'diagnostic', stem: 'A customer database has an accountable business owner, a steward who reviews access requests, and IT staff who run the backups. Who decides its classification and who may use it?', options: [
    { text: 'The IT custodians who run the backups, since they operate the systems that store it every day', rationale: 'Wrong: custodians operate and protect the systems, but they implement the owner\'s decisions; they do not set classification or approve use.' },
    { text: 'The data steward who reviews access requests, since handling decisions are made there daily', rationale: 'Wrong: the steward oversees day-to-day handling quality and access workflow, under the owner\'s classification and approvals.' },
    { text: 'The accountable data owner, who classifies the data and approves who may use it', rationale: 'Correct: classification and authorised use are the data owner\'s accountable decisions; stewardship and custodianship carry them out.' },
    { text: 'The staff who use the database most often, since daily use makes them its natural owners', rationale: 'Wrong: frequent use confers no ownership; users work within the classification and access the owner approved.' },
  ], correctIndex: 2, takeaway: 'Owners decide classification and use; stewards oversee handling; custodians operate the systems.' }),
  diagnostic({ id: '968b0d7f-e11c-4c23-af19-94b715aae921', domain: 2, objectiveId: '2.6', lessonId: 'cissp-d2b', difficulty: 'diagnostic', stem: 'A form collects date of birth, income and health notes to book a haircut. Which principle is violated?', options: [
    { text: 'Data retention: records must be kept for at least seven full years, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Data portability: customers must export records in open formats, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Data minimisation: collect only what the purpose actually requires', rationale: 'Correct: Collect the minimum the purpose needs; excess data is excess risk.' },
    { text: 'Data sovereignty: records must stay in the country of collection, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Collect the minimum the purpose needs; excess data is excess risk.' }),
  diagnostic({ id: '50388e88-6d2b-4f6d-a03a-05d0a43a967a', domain: 2, objectiveId: '2.4', lessonId: 'cissp-d2b', difficulty: 'diagnostic', stem: 'Legal issues a hold on messages that a retention job deletes tonight, including backups. What must happen?', options: [
    { text: 'Delete backups on schedule, since holds cover live systems only, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Restore all backups to a new server before telling Legal anything, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Encrypt backups and destroy the keys on the original schedule, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Suspend deletion for every in-scope copy and document the preservation', rationale: 'Correct: A legal hold follows the data into backups and archives.' },
  ], correctIndex: 3, takeaway: 'A legal hold follows the data into backups and archives.' }),
  diagnostic({ id: '031f75d4-e6ed-4d9f-b510-8e1bed1aaa08', domain: 2, objectiveId: '2.2', lessonId: 'cissp-d2', difficulty: 'diagnostic', stem: 'Confidential files are shared externally with no labels, and DLP only acts on labelled files. Best first fix?', options: [
    { text: 'Default labels in the workflow and guardrails at the external sharing point', rationale: 'Correct: Handling controls must work at the moment of sharing, not rely on memory.' },
    { text: 'Discipline staff who shared files and remind everyone labelling matters, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Buy more DLP licences so more unlabelled files are scanned daily, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Relabel the archive once and report the programme complete, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Handling controls must work at the moment of sharing, not rely on memory.' }),
  diagnostic({ id: '5344c916-4cc0-4f69-bb59-380559a18100', domain: 2, objectiveId: '2.5', lessonId: 'cissp-d2b', difficulty: 'diagnostic', stem: 'Leased SSDs that held patient records must be returned. A single overwrite is offered. Best action?', options: [
    { text: 'Degauss each SSD and log serial numbers before returning the drives, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Cryptographically erase or sanitize verifiably, destroy what cannot be verified', rationale: 'Correct: Sanitisation is media-specific: purge verifiably or destroy, with serial-level proof.' },
    { text: 'Accept the overwrite and sample-check a few drives for readable data, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Keep the drives forever in a locked safe instead of returning them, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Sanitisation is media-specific: purge verifiably or destroy, with serial-level proof.' }),
  diagnostic({ id: 'ded67a78-d04b-4b22-b6c9-563cf5245e58', domain: 3, objectiveId: '3.1', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: 'A system grants access when its authorisation service is unreachable, to avoid downtime. Which design principle fails?', options: [
    { text: 'Defence in depth: several independent layers protect the same asset', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Least privilege: users receive only the access their role requires', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Fail secure: failure should default to denial for protected assets', rationale: 'Correct: Fail-open turns an outage into an authorisation bypass.' },
    { text: 'Separation of duties: no one person completes a sensitive action', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Fail-open turns an outage into an authorisation bypass.' }),
  diagnostic({ id: '1dc3a68a-bbe0-4f42-ad3d-38fa489ca8c2', domain: 3, objectiveId: '3.6', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: 'Encryption keys are stored beside the encrypted database backups they protect. What is the core flaw?', options: [
    { text: 'The keys are too short to resist brute-force attacks by criminals', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Backups should never be encrypted, only production databases are', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Keys must be rotated daily or the encryption stops being valid', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Key compromise and data compromise become the same single event', rationale: 'Correct: Keys need separate custody, ideally an HSM or managed key service.' },
  ], correctIndex: 3, takeaway: 'Keys need separate custody, ideally an HSM or managed key service.' }),
  diagnostic({ id: 'e9c5b0b7-a83b-4ff4-9a15-238c3bca0cf3', domain: 3, objectiveId: '3.8', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: 'A data centre door must unlock on fire alarm, yet protect servers from theft. How is this reconciled?', options: [
    { text: 'Fail-secure doors that stay locked until the fire brigade arrives, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Fail-safe egress for people, layered detection and locked racks for assets', rationale: 'Correct: Life safety wins at the door; asset protection moves to inner layers.' },
    { text: 'Remove locks entirely and rely on cameras to deter any theft, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Give every employee a master key for emergency evacuation use, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Life safety wins at the door; asset protection moves to inner layers.' }),
  diagnostic({ id: 'a0780169-9cbc-4191-b88b-14bf16f0df9a', domain: 3, objectiveId: '3.5', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: 'A cloud workload is reachable from the internet with a flat network behind it. Best architectural fix?', options: [
    { text: 'Add a second firewall from another vendor in front of the first one, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Move the workload to a larger instance with more network capacity, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Segment by trust zone, deny by default, and broker access between tiers', rationale: 'Correct: Segmentation contains compromise; a flat network gives it everywhere to go.' },
    { text: 'Rename hosts so attackers cannot guess which systems matter most, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Segmentation contains compromise; a flat network gives it everywhere to go.' }),
  diagnostic({ id: 'aa0b30d7-d97b-458a-bf5d-c0d677bf115f', domain: 4, objectiveId: '4.1', lessonId: 'cissp-d4', difficulty: 'diagnostic', stem: 'Users on the office LAN can reach server management interfaces directly. What should change?', options: [
    { text: 'Management plane on a separate restricted network with jump-host access', rationale: 'Correct: Separate the management plane; reachability is itself the exposure.' },
    { text: 'Management interfaces renamed to obscure, unguessable hostnames, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Stronger passwords on the same reachable management interfaces, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'A warning banner telling users not to open management pages, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Separate the management plane; reachability is itself the exposure.' }),
  diagnostic({ id: '2e864309-f71c-41e7-9214-f1aad448cb27', domain: 4, objectiveId: '4.3', lessonId: 'cissp-d4', difficulty: 'diagnostic', stem: 'A legacy application sends credentials over Telnet inside the LAN. Best managerial answer?', options: [
    { text: 'Accept it, because internal networks are trusted by definition here, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Replace or tunnel it: plaintext credentials are unacceptable even internally', rationale: 'Correct: Internal does not mean safe; sniffing and lateral movement are internal too.' },
    { text: 'Change the Telnet port so scanners do not find the service easily, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Require longer passwords to compensate for plaintext transmission, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Internal does not mean safe; sniffing and lateral movement are internal too.' }),
  diagnostic({ id: 'c3759f41-5c4f-4dd3-9a94-56a0c5b6e0c4', domain: 4, objectiveId: '4.2', lessonId: 'cissp-d4', difficulty: 'diagnostic', stem: 'Email from your domain is being spoofed. Which controls authenticate your sending mail?', options: [
    { text: 'TLS certificates on the mail server and a longer domain name', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'A firewall rule blocking inbound mail from unknown countries', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'SPF, DKIM signing, and a DMARC policy receivers can enforce', rationale: 'Correct: SPF, DKIM and DMARC together let receivers verify your mail.' },
    { text: 'Archiving all sent mail so spoofed messages can be disowned', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'SPF, DKIM and DMARC together let receivers verify your mail.' }),
  diagnostic({ id: '2f90a3e7-8b23-4b83-8a18-daa60fd2e944', domain: 5, objectiveId: '5.5', lessonId: 'cissp-d5b', difficulty: 'diagnostic', stem: 'An employee transfers teams and keeps the old team\'s approvals plus the new team\'s. What is this and the fix?', options: [
    { text: 'Privilege creep; remove old access, owner-approve new, then recertify', rationale: 'Correct: Transfers are deprovision-plus-provision events.' },
    { text: 'Account dormancy; rotate the password and review again next year, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Federation drift; reissue assertions from the identity provider, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Separation of duties; add a second approver to every transaction, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Transfers are deprovision-plus-provision events.' }),
  diagnostic({ id: '8de98c61-72bc-4ccc-a6e1-5e7aee6eff47', domain: 5, objectiveId: '5.2', lessonId: 'cissp-d5b', difficulty: 'diagnostic', stem: 'Attackers flood staff with MFA push prompts until one approves. Which fix addresses the attack?', options: [
    { text: 'Longer passwords so prompts appear less often during the day, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Number matching or phishing-resistant MFA, plus prompt throttling', rationale: 'Correct: MFA fatigue is a design flaw; bind approval to the real login.' },
    { text: 'More push prompts so employees practise approving them quickly, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Removing MFA at night when employees are tired and less alert, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'MFA fatigue is a design flaw; bind approval to the real login.' }),
  diagnostic({ id: 'c8617a87-9a98-4d2d-81ca-f03211b15cb4', domain: 5, objectiveId: '5.4', lessonId: 'cissp-d5b', difficulty: 'diagnostic', stem: 'Access depends on department, managed device, location and transaction value. Which model is this?', options: [
    { text: 'Role-based access control, granting by job function alone here, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Discretionary access control, where the data owner decides access, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Attribute-based access control, evaluating subject, resource and context', rationale: 'Correct: When context decides, ABAC fits; roles alone are too coarse.' },
    { text: 'Mandatory access control, where labels and clearances decide, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'When context decides, ABAC fits; roles alone are too coarse.' }),
  diagnostic({ id: 'c29e876b-728a-4cea-85b5-b0af590a2b27', domain: 5, objectiveId: '5.1', lessonId: 'cissp-d5b', difficulty: 'diagnostic', stem: 'Administrators hold permanent domain-admin rights just in case. Best replacement?', options: [
    { text: 'A shared admin account protected by a very long password, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Admin rights restricted to weekdays and office hours only, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Renamed admin accounts so attackers cannot guess their names, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Just-in-time elevation: temporary, task-bound, approved and logged', rationale: 'Correct: Standing privilege makes any stolen account a stolen domain.' },
  ], correctIndex: 3, takeaway: 'Standing privilege makes any stolen account a stolen domain.' }),
  diagnostic({ id: 'f8c71dec-8dbf-49ec-8110-42db421ad06c', domain: 6, objectiveId: '6.1', lessonId: 'cissp-d6b', difficulty: 'diagnostic', stem: 'A pentest is scoped to the web tier while the payment database behind it is exempt. What is the flaw?', options: [
    { text: 'The test should be black-box so testers know nothing in advance', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Scope excludes the asset whose compromise defines the risk', rationale: 'Correct: Scope follows risk and data flow, not convenience.' },
    { text: 'The test needs more testers assigned to the same web tier', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Findings should be ranked by CVSS before business impact', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Scope follows risk and data flow, not convenience.' }),
  diagnostic({ id: '8cdbf2cc-68d7-47cc-a29b-a58be6cf578f', domain: 6, objectiveId: '6.2', lessonId: 'cissp-d6b', difficulty: 'diagnostic', stem: 'External scans look clean, but local patches are missing on the same servers. Best improvement?', options: [
    { text: 'Scan daily instead of monthly from outside the firewall only, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Replace the scanner vendor and rerun the same external checks, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Credentialed scans that read installed software and configuration', rationale: 'Correct: Authenticated checks see local truth an outside view cannot.' },
    { text: 'Scan only during maintenance windows to avoid false positives, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Authenticated checks see local truth an outside view cannot.' }),
  diagnostic({ id: '46eb6349-f427-41fc-9e55-17e19ed0b8ba', domain: 6, objectiveId: '6.3', lessonId: 'cissp-d6b', difficulty: 'diagnostic', stem: 'Logs sit on each server, overwritten in seven days, and an incident surfaces on day ten. Best fix?', options: [
    { text: 'Weekly manual copies to a shared folder by server administrators, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Reduce logging verbosity so local rotation stretches further, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Larger disks on every server so local logs survive longer, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Central protected log store, synchronised time, retention set by need', rationale: 'Correct: Evidence must survive the incident and the people it may incriminate.' },
  ], correctIndex: 3, takeaway: 'Evidence must survive the incident and the people it may incriminate.' }),
  diagnostic({ id: '60c6a7b3-abd2-4c2d-a969-f08467f7cd9e', domain: 6, objectiveId: '6.4', lessonId: 'cissp-d6b', difficulty: 'diagnostic', stem: 'A critical finding cannot be patched for 90 days. What makes the interim position defensible?', options: [
    { text: 'Time-limited exception with compensating controls, owner and revisit date', rationale: 'Correct: Exceptions are governed decisions, not silent delay.' },
    { text: 'Removing the asset from scan scope until the patch arrives, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Marking it a false positive so the dashboard stays green again, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Waiting quietly, because announcing it would attract attackers, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Exceptions are governed decisions, not silent delay.' }),
  diagnostic({ id: '41ea6842-7e96-471f-a0c0-073d1ccafde6', domain: 6, objectiveId: '6.5', lessonId: 'cissp-d6b', difficulty: 'diagnostic', stem: 'A vendor offers SOC 2 Type I when you asked whether controls operated all year. What is missing?', options: [
    { text: 'SOC 2 never covers security controls, only financial reporting, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Type I is design at a point in time; Type II tests operation over a period', rationale: 'Correct: Match the report type to the assurance question.' },
    { text: 'Type I is a draft until the external auditor signs it formally, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'The period is too short because Type I covers a single quarter, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Match the report type to the assurance question.' }),
  diagnostic({ id: 'c9c962b6-3a0d-495d-8866-834bc110d8b9', domain: 7, objectiveId: '7.9', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: 'An emergency patch must bypass the change freeze. What keeps this controlled?', options: [
    { text: 'Deploy first and document the change at the next monthly meeting, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Let the vendor apply it remotely with a standing admin account, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Expedited change process: approval, test evidence, rollback plan, review after', rationale: 'Correct: Emergency changes are faster, not uncontrolled.' },
    { text: 'Skip testing because emergencies are exempt from all controls, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Emergency changes are faster, not uncontrolled.' }),
  diagnostic({ id: '5fa749ed-9c94-49be-a333-d44844664b71', domain: 7, objectiveId: '7.1', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: 'A workstation may hold evidence of data theft. What is the correct first handling step?', options: [
    { text: 'Run antivirus cleanup immediately to stop any further data loss, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Reboot into safe mode and search files for stolen documents, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Let the user keep working while IT watches network traffic, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Preserve volatile evidence and image the disk before analysis changes it', rationale: 'Correct: Order of volatility: capture what disappears first, analyse copies.' },
  ], correctIndex: 3, takeaway: 'Order of volatility: capture what disappears first, analyse copies.' }),
  diagnostic({ id: '771fc8a3-c1aa-4bd1-a7a4-8af944554ab8', domain: 7, objectiveId: '7.12', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: 'Which disaster recovery test is most disruptive and should be rare and carefully planned?', options: [
    { text: 'Full interruption: production actually fails over to the recovery site', rationale: 'Correct: Full interruption proves the most and risks the most.' },
    { text: 'Tabletop walk-through of the recovery plan with key staff, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Parallel test running recovery beside production systems, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Checklist review of recovery documentation and contact lists, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Full interruption proves the most and risks the most.' }),
  diagnostic({ id: '6588ee01-de62-4b6f-b398-39f6b41ba3dd', domain: 7, objectiveId: '7.2', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: 'Failed logons, then a success from a new country, then bulk downloads. What should the SIEM do?', options: [
    { text: 'File each event separately so analysts can judge them alone, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Correlate the sequence into one high-priority incident for triage', rationale: 'Correct: Correlation turns events into an incident worth acting on.' },
    { text: 'Suppress the alerts because the logon eventually succeeded, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Email the user asking whether the activity was really theirs, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Correlation turns events into an incident worth acting on.' }),
  diagnostic({ id: 'aac7881c-9779-4c86-bb2a-bb7cf1944ec9', domain: 7, objectiveId: '7.6', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: 'Containment of a breached server would destroy volatile memory evidence. Best decision path?', options: [
    { text: 'Always pull the plug first, whatever evidence is lost in memory, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Never contain until forensics finishes, however far it spreads, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Weigh harm of continued spread against evidence loss, with incident lead deciding', rationale: 'Correct: Containment versus preservation is a led, documented trade-off.' },
    { text: 'Ask the server owner to decide alone based on business impact, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 2, takeaway: 'Containment versus preservation is a led, documented trade-off.' }),
  diagnostic({ id: '6e8c7db1-2066-4f93-9cf7-5da80b32d25c', domain: 8, objectiveId: '8.1', lessonId: 'cissp-d8', difficulty: 'diagnostic', stem: 'Security review happens only just before release, and design flaws keep shipping. Best change?', options: [
    { text: 'A longer final penetration test before every major release date, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'More code comments explaining where security checks should go, without changing ownership, scope or accountability', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'A bug bounty after launch to find what design review missed, using the tools and budget already approved this year', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Threat modelling and security requirements from design, tested each iteration', rationale: 'Correct: Shift left: flaws are cheapest where they are introduced.' },
  ], correctIndex: 3, takeaway: 'Shift left: flaws are cheapest where they are introduced.' }),
  diagnostic({ id: 'b7a0b839-b9d9-4c45-b319-92acb3f238e0', domain: 8, objectiveId: '8.5', lessonId: 'cissp-d8', difficulty: 'diagnostic', stem: 'An API returns any customer record if the ID in the URL is changed. What flaw is this?', options: [
    { text: 'Broken object-level authorisation: ownership is never checked per object', rationale: 'Correct: Authenticate the caller, then authorise every object they touch.' },
    { text: 'Injection: user input is executed as part of a database query, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Cross-site scripting: script runs in another user\'s browser, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Security misconfiguration: default credentials were left enabled, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 0, takeaway: 'Authenticate the caller, then authorise every object they touch.' }),
  diagnostic({ id: '59ebf857-2997-4efc-8137-ee14bc741725', domain: 8, objectiveId: '8.2', lessonId: 'cissp-d8', difficulty: 'diagnostic', stem: 'Dependencies keep shipping with known vulnerabilities nobody notices. Which control fits?', options: [
    { text: 'Static analysis of first-party code for injection flaws only, and report the outcome to management at quarter end', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Software composition analysis with an SBOM and update policy in CI', rationale: 'Correct: Know what you ship: SCA and SBOM make component risk visible.' },
    { text: 'Manual review of release notes when developers have spare time, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Pinning every dependency forever so nothing ever changes, supported by the current policy and team procedures', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
  ], correctIndex: 1, takeaway: 'Know what you ship: SCA and SBOM make component risk visible.' }),
  diagnostic({ id: '08ceb1aa-0287-4698-b22e-1d8e2afea905', domain: 8, objectiveId: '8.3', lessonId: 'cissp-d8', difficulty: 'diagnostic', stem: 'An AI coding assistant generates code that developers merge unreviewed. What is the risk control?', options: [
    { text: 'Ban the assistant and return to fully manual development only, with the decision recorded for the next review cycle', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Trust generated code because the model was trained on good code, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Review only code that touches the user interface directly, while keeping the existing process running unchanged', rationale: 'Wrong: this does not address the objective being tested; see the routed lesson.' },
    { text: 'Human review plus SAST and SCA on generated code, same as human code', rationale: 'Correct: Generated code is untrusted input until reviewed and tested.' },
  ], correctIndex: 3, takeaway: 'Generated code is untrusted input until reviewed and tested.' }),
  diagnostic({ id: 'bfa9026b-d72b-49e0-a741-c9573c8ef7c9', domain: 1, objectiveId: '1.1', lessonId: 'cissp-mindset', difficulty: 'diagnostic', stem: "A manager asks you to hide a safety-relevant breach from regulators to protect the quarter. What governs your response first?", options: [
    { text: "Protect society and act honourably, even against employer pressure", rationale: "Correct: Ethics canons apply in order: society and honour before employer loyalty." },
    { text: "Serve the employer first, since loyalty to principals outranks every other duty", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Advance the profession first, by publishing the breach details for peer review", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Follow the manager instruction first, then document your private disagreement", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "Ethics canons apply in order: society and honour before employer loyalty." }),
  diagnostic({ id: '153f812e-0662-4289-bdfa-f3f35205fba7', domain: 1, objectiveId: '1.2', lessonId: 'cissp-d1b', difficulty: 'diagnostic', stem: "A signed payment instruction is later denied by its sender. Which security pillar directly answers that denial?", options: [
    { text: "Availability, supported by redundant copies of the payment instruction record", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Nonrepudiation, supported by authenticity of signer and record", rationale: "Correct: Nonrepudiation stops denial; authenticity proves who originated the record." },
    { text: "Confidentiality, supported by encrypting the payment instruction in transit", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Integrity alone, supported by a checksum stored beside the instruction", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "Nonrepudiation stops denial; authenticity proves who originated the record." }),
  diagnostic({ id: 'e7fa7852-709a-4d3c-946c-94fcb7ab05f6', domain: 1, objectiveId: '1.3', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: "A board wants security aligned to strategy, with COBIT, SABSA, ISO and NIST all named. What is the governance task?", options: [
    { text: "Adopt every framework fully at once so no control area is ever left out", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Pick the newest framework only, since older ones cannot govern modern risk", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Map each framework to decisions, owners and board measures with evidence", rationale: "Correct: Governance aligns frameworks to strategy, ownership and board measures." },
    { text: "Let each team choose its own framework, with no common reporting to board", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "Governance aligns frameworks to strategy, ownership and board measures." }),
  diagnostic({ id: 'd8597c90-0de8-4038-ab1d-243792ea8f6b', domain: 1, objectiveId: '1.5', lessonId: 'cissp-d1b', difficulty: 'diagnostic', stem: "HR investigates expense fraud, police investigate theft, a regulator investigates reporting. What differs first?", options: [
    { text: "The investigation type changes nothing, since all three follow identical rules", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Only the criminal case needs evidence, the others can rely on manager opinion", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Only the regulator case needs records, the others should avoid written notes", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Investigation type sets powers, proof standard and notification with evidence", rationale: "Correct: Administrative, criminal, civil, regulatory and industry investigations differ in power and proof." },
  ], correctIndex: 3, takeaway: "Administrative, criminal, civil, regulatory and industry investigations differ in power and proof." }),
  diagnostic({ id: 'ddaff768-db96-40bb-a855-208329c5d330', domain: 1, objectiveId: '1.10', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: "A design team lists spoofing, tampering and elevation risks per data flow before building. What are they doing?", options: [
    { text: "Threat modelling the design, so mitigations are chosen early", rationale: "Correct: Threat modelling finds design threats early, while fixes are still cheap." },
    { text: "Penetration testing the design, so exploits are proven before code exists", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Risk acceptance on the design, so owners sign before any code is written", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Vulnerability scanning the design, so patch levels are known in advance", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "Threat modelling finds design threats early, while fixes are still cheap." }),
  diagnostic({ id: '5494edde-125e-4a7d-9132-2a1a875b8e17', domain: 1, objectiveId: '1.11', lessonId: 'cissp-d1', difficulty: 'diagnostic', stem: "A supplier offers cheap network gear with no provenance, no SBOM and no audit rights. What is the SCRM answer?", options: [
    { text: "Accept it if the price is low, since hardware risk ends at installation", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Reject or condition it: provenance, SBOM and audit rights required first", rationale: "Correct: SCRM manages tampering, counterfeits and implants before they enter." },
    { text: "Accept it if it passes one scan, since counterfeits cannot hide firmware", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Reject all suppliers equally, since supply chain risk can never be managed", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "SCRM manages tampering, counterfeits and implants before they enter." }),
  diagnostic({ id: '03b24217-8cbf-48a1-a489-b015ba6bf984', domain: 1, objectiveId: '1.12', lessonId: 'cissp-d1b', difficulty: 'diagnostic', stem: "Phishing clicks fall, but staff report fewer real messages and fear blame. How should the programme change?", options: [
    { text: "Publish a named clicker leaderboard so shame drives the click rate down", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Dock bonuses for repeat clickers so the cost of clicking becomes personal", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Reward reporting, coach repeat clickers privately, measure quality today", rationale: "Correct: Awareness works when reporting is safe and effectiveness is measured." },
    { text: "Stop simulations entirely, since any click means the training has failed", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "Awareness works when reporting is safe and effectiveness is measured." }),
  diagnostic({ id: 'd62195da-c926-4843-bbae-580b3328158b', domain: 3, objectiveId: '3.2', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: "A system must stop a low-clearance user reading high data, but says nothing about altered data. Which model fits?", options: [
    { text: "Biba, built for integrity through no-write-up and no-read-down rules", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Clark-Wilson, built for commercial transactions and separation of duties", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Brewer-Nash, built for conflict-of-interest walls based on access history", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Bell-LaPadula, built for confidentiality through no-read-up rules here", rationale: "Correct: Name the property first: confidentiality points to Bell-LaPadula." },
  ], correctIndex: 3, takeaway: "Name the property first: confidentiality points to Bell-LaPadula." }),
  diagnostic({ id: 'b39d7cc9-9190-49e2-822e-9f84c73d2c4c', domain: 3, objectiveId: '3.3', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: "Requirements say patient data must stay in-country and be recoverable in four hours. What comes next?", options: [
    { text: "Select controls that trace to those requirements, then test each today", rationale: "Correct: Controls are selected from requirements, never from a catalogue first." },
    { text: "Buy the standard product bundle first, then map requirements onto it", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Copy a peer hospital control set, since similar size means similar needs", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Ask the vendor which controls it sells, then write requirements to match", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "Controls are selected from requirements, never from a catalogue first." }),
  diagnostic({ id: 'fb009288-c590-40d7-9a45-f4f37897d6a3', domain: 3, objectiveId: '3.4', lessonId: 'cissp-d3', difficulty: 'diagnostic', stem: "A laptop must prove its boot chain was not altered before releasing disk keys. Which capability helps?", options: [
    { text: "A larger disk encrypting files faster once the operating system loads", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "A TPM measuring boot state and sealing keys to expected values first", rationale: "Correct: Measured boot with a TPM binds key release to a known boot state." },
    { text: "A screen lock hiding the desktop while the boot chain runs unchecked", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "A backup image restoring the system after the boot chain is altered", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "Measured boot with a TPM binds key release to a known boot state." }),
  diagnostic({ id: 'ccb2ae50-f3b8-45aa-a804-cb4aaf52baf0', domain: 3, objectiveId: '3.7', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: "An attacker who can submit chosen messages and read ciphertexts is mounting which class of attack?", options: [
    { text: "Ciphertext-only cryptanalysis, working from intercepted output alone", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Side-channel cryptanalysis, measuring timing or power during operation,", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Chosen-plaintext cryptanalysis, probing the cipher with inputs today", rationale: "Correct: Chosen-plaintext means the attacker controls inputs and observes outputs." },
    { text: "Fault-injection cryptanalysis, disturbing hardware to leak key material", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "Chosen-plaintext means the attacker controls inputs and observes outputs." }),
  diagnostic({ id: '0b713b4d-0790-4368-8288-4dc335248477', domain: 3, objectiveId: '3.9', lessonId: 'cissp-d3', difficulty: 'diagnostic', stem: "A server room has one cooling unit, no leak detection and sprinklers over racks. What is the design gap?", options: [
    { text: "Network controls: faster switching, more bandwidth and cleaner cabling,", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Identity controls: stronger passwords, MFA and shorter session timeouts", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Software controls: patching, code review and dependency scanning tools", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Facility controls: redundant HVAC, power, detection and suppression", rationale: "Correct: Site controls cover HVAC, power, fire, water and restricted areas together." },
  ], correctIndex: 3, takeaway: "Site controls cover HVAC, power, fire, water and restricted areas together." }),
  diagnostic({ id: '6a6eacee-7711-4bde-b11d-a4bde87bfd4f', domain: 3, objectiveId: '3.10', lessonId: 'cissp-d3b', difficulty: 'diagnostic', stem: "A system is retired, but its data, licences and network rules remain. Which lifecycle stage failed?", options: [
    { text: "Retirement and disposal, the final stage of the system lifecycle here", rationale: "Correct: The IS lifecycle runs from stakeholder needs to retirement and disposal." },
    { text: "Requirements analysis, the first stage where stakeholder needs are set", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Architectural design, where components and trust boundaries are drawn", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Verification and validation, where the built system is checked to spec,", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "The IS lifecycle runs from stakeholder needs to retirement and disposal." }),
  diagnostic({ id: '84337d71-094f-4941-8603-35874b669201', domain: 5, objectiveId: '5.3', lessonId: 'cissp-d5b', difficulty: 'diagnostic', stem: "A partner firm must let its staff use your portal without you storing their passwords. What fits?", options: [
    { text: "Shared passwords, synchronised nightly between both company directories", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Federated identity, trusting signed assertions from their provider now", rationale: "Correct: Federation trusts the partner provider assertions; you store no passwords." },
    { text: "A common admin account, issued to the partner for portal access needs", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Password reuse by staff, encouraged so both portals feel like one login", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "Federation trusts the partner provider assertions; you store no passwords." }),
  diagnostic({ id: 'dc4bb756-3483-4bf9-a25a-7ae92e9792e5', domain: 5, objectiveId: '5.6', lessonId: 'cissp-d5', difficulty: 'diagnostic', stem: "Users approve MFA pushes they did not start, and help-desk resets are weak. What strengthens authentication?", options: [
    { text: "Longer passwords only, since push approval fatigue is a training issue", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "More push prompts, since repeated prompts eventually reach the real user", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Number matching or phishing-resistant factors, proofed resets first", rationale: "Correct: Authentication systems must resist fatigue, phishing and weak recovery." },
    { text: "Email reset links only, since inboxes are already protected by MFA", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "Authentication systems must resist fatigue, phishing and weak recovery." }),
  diagnostic({ id: '61155742-b477-4b3c-819b-1eb3dba8982e', domain: 7, objectiveId: '7.3', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "Servers drift from the approved build and nobody can say which change caused it. What discipline is missing?", options: [
    { text: "Incident management: declaration, containment and lessons learned steps", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Awareness training: champions, simulations and effectiveness measures", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Threat modelling: data flows, trust boundaries and abuse case reviews", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Configuration management: baselines, provisioning and tracked changes", rationale: "Correct: Baselining and automation stop silent drift from the approved build." },
  ], correctIndex: 3, takeaway: "Baselining and automation stop silent drift from the approved build." }),
  diagnostic({ id: '6a92f648-cfa7-46ae-9919-63dc028e7885', domain: 7, objectiveId: '7.4', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "One operator holds permanent admin rights, never rotates and approves own work. Which concepts are violated?", options: [
    { text: "Least privilege, separation of duties, privileged account control first", rationale: "Correct: Foundational operations: least privilege, SoD, PAM, rotation, SLAs." },
    { text: "Defence in depth, fail-secure design and privacy by design principles", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Data classification, handling labels and retention schedule requirements", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Secure coding, code review and dependency management in the pipeline", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "Foundational operations: least privilege, SoD, PAM, rotation, SLAs." }),
  diagnostic({ id: '1693061b-3f0b-469d-96d1-c0ca5e1b5abd', domain: 7, objectiveId: '7.5', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "Backup tapes with customer data sit unlabelled in a public corridor. What protection is missing?", options: [
    { text: "Network segmentation separating backup traffic from office user traffic", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Media management and protection matched to the data classification now", rationale: "Correct: Resource protection follows media wherever it is stored or moved." },
    { text: "Federated identity letting partners reach backup consoles without delay", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Code signing proving backup software came from the approved publisher", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "Resource protection follows media wherever it is stored or moved." }),
  diagnostic({ id: '7fe60fe0-af5b-43f1-b327-9263c1372919', domain: 7, objectiveId: '7.7', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "Malware runs in a sandbox detonation chamber before delivery to staff. Which measure is this?", options: [
    { text: "A recovery measure, alongside backups, failover and alternate sites", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "A governance measure, alongside policy, standards and board reporting,", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "A preventative detection measure, alongside IDS, WAF, anti-malware", rationale: "Correct: Sandboxing, honeypots, IDS/IPS and NGFW are detection/prevention layers." },
    { text: "A personnel measure, alongside screening, rotation and mandatory leave", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "Sandboxing, honeypots, IDS/IPS and NGFW are detection/prevention layers." }),
  diagnostic({ id: 'e6ffda00-c047-4304-85b1-f2b41cf27095', domain: 7, objectiveId: '7.8', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: "A critical flaw is exploited in the wild, but patching waits for the monthly window. What should change?", options: [
    { text: "Alphabetical prioritisation: patch vendors in name order each month", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Age-based prioritisation: oldest flaws first, whatever the exploitation", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Size-based prioritisation: smallest patches first to raise closure counts", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Risk-based prioritisation: emergency patching for exploited flaws here", rationale: "Correct: Patch priority follows exploitability and exposure, not the calendar." },
  ], correctIndex: 3, takeaway: "Patch priority follows exploitability and exposure, not the calendar." }),
  diagnostic({ id: 'c0c4d902-92ec-46f0-8046-e64c922ebc08', domain: 7, objectiveId: '7.10', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "A service must survive losing its only data centre with minutes of downtime. What strategy fits?", options: [
    { text: "Multiple processing sites with replication and tested failover today", rationale: "Correct: Recovery strategy matches RTO/RPO: HA and multiple sites for minutes." },
    { text: "Nightly backups alone, restored onto new hardware after procurement", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "A cold site contract alone, with equipment ordered after the disaster", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Higher insurance limits alone, compensating customers after an outage", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "Recovery strategy matches RTO/RPO: HA and multiple sites for minutes." }),
  diagnostic({ id: '18c3d5a8-627c-4840-b7f1-db504746f430', domain: 7, objectiveId: '7.11', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "After a flood, who declares disaster, who communicates, and who restores first? What should already define this?", options: [
    { text: "The awareness programme: champions, training and phishing simulations", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "The DR process: response, personnel, communications, restoration first", rationale: "Correct: DR processes predefine people, communications, assessment and restoration." },
    { text: "The coding standard: input validation, output encoding and logging", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "The classification scheme: labels, handling rules and retention periods", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "DR processes predefine people, communications, assessment and restoration." }),
  diagnostic({ id: '79429b5b-4716-4f49-a68d-507bacee3b18', domain: 7, objectiveId: '7.13', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "IT rehearses failover yearly, but business units never practise manual workarounds. What is missing?", options: [
    { text: "More backup jobs each night, so restore points are always very recent", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Stronger perimeter firewalls, so disasters are kept outside the network", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "BC planning exercises with the business, not only IT recovery tests", rationale: "Correct: BC exercises test people and processes, not only systems recovery." },
    { text: "Longer retention periods, so older records survive any single disaster", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 2, takeaway: "BC exercises test people and processes, not only systems recovery." }),
  diagnostic({ id: 'aa64b0e4-9278-4db1-ae7e-8aaa2d8cf4d5', domain: 7, objectiveId: '7.14', lessonId: 'cissp-d7b', difficulty: 'diagnostic', stem: "Tailgating is common, visitor badges are not checked, and the server room door is propped open. What failed?", options: [
    { text: "Logical access control: roles, attributes and policy decision points daily", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Cryptographic control: key custody, rotation and algorithm selection", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Software control: static analysis, dependency checks and code review", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Physical security: perimeter and internal controls working in layers", rationale: "Correct: Physical layers must work together: perimeter, internal, restricted areas." },
  ], correctIndex: 3, takeaway: "Physical layers must work together: perimeter, internal, restricted areas." }),
  diagnostic({ id: '1914b48c-bb40-469a-b30d-0017c5b9c331', domain: 7, objectiveId: '7.15', lessonId: 'cissp-d7', difficulty: 'diagnostic', stem: "Staff travel to a high-risk region with customer data on laptops and no check-in plan. What comes first?", options: [
    { text: "Personnel safety: travel briefing, data minimisation, emergency plan", rationale: "Correct: People first: travel, duress and emergency management before equipment." },
    { text: "Asset value: insuring the laptops for full replacement cost in transit", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Network speed: buying roaming data so staff can work from any location,", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Brand risk: preparing a press statement in case a laptop is ever lost", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 0, takeaway: "People first: travel, duress and emergency management before equipment." }),
  diagnostic({ id: '6fe43152-d7ca-45f6-a9a6-500abe9fccb2', domain: 8, objectiveId: '8.4', lessonId: 'cissp-d8', difficulty: 'diagnostic', stem: "A bought component reaches end of support while your product still ships it. What is the security impact task?", options: [
    { text: "Ignore it, since vendor support status never affects your own product", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Assess acquired-software risk: replace, isolate, or time-box it first", rationale: "Correct: Acquired software inherits the vendor lifecycle, including end of support." },
    { text: "Hide it from customers, since disclosure creates more risk than silence", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
    { text: "Fork it silently, since maintaining unknown code carries no new risk", rationale: "Wrong: this does not address the objective being tested; see the routed lesson." },
  ], correctIndex: 1, takeaway: "Acquired software inherits the vendor lifecycle, including end of support." }),
];

// Objective traceability (audit A-001/A-007): every official objective
// mapped to the CISSP lessons/decks that teach it and the nearest labs
// (empty labSlugs = no honest lab match yet, never a forced one). The
// exporter enriches each entry with judgment/diagnostic question ids and
// validates that lessons/decks exist and all 62 objectives are present.
export const CISSP_OBJECTIVE_TRACEABILITY = [
  { objectiveId: '1.1', lessonIds: ["cissp-mindset", "cissp-d1"], deckIds: ["cissp-mindset", "cissp-d1"], labSlugs: [] },
  { objectiveId: '1.2', lessonIds: ["cissp-d1b", "cissp-mindset"], deckIds: ["cissp-d1b", "cissp-mindset"], labSlugs: [] },
  { objectiveId: '1.3', lessonIds: ["cissp-d1", "cissp-mindset", "cissp-cap-d1"], deckIds: ["cissp-d1", "cissp-mindset", "cissp-cap-d1"], labSlugs: [] },
  { objectiveId: '1.4', lessonIds: ["cissp-d1", "cissp-d2b"], deckIds: ["cissp-d1", "cissp-d2b"], labSlugs: [] },
  { objectiveId: '1.5', lessonIds: ["cissp-d1b", "cissp-d7"], deckIds: ["cissp-d1b", "cissp-d7"], labSlugs: [] },
  { objectiveId: '1.6', lessonIds: ["cissp-d1", "cissp-d1b"], deckIds: ["cissp-d1", "cissp-d1b"], labSlugs: [] },
  { objectiveId: '1.7', lessonIds: ["cissp-d1", "cissp-d1b", "cissp-cap-d1"], deckIds: ["cissp-d1", "cissp-d1b", "cissp-cap-d1"], labSlugs: [] },
  { objectiveId: '1.8', lessonIds: ["cissp-d1", "cissp-d1b"], deckIds: ["cissp-d1", "cissp-d1b"], labSlugs: ["linux-users-groups-sudo"] },
  { objectiveId: '1.9', lessonIds: ["cissp-d1", "cissp-cap-d1"], deckIds: ["cissp-d1", "cissp-cap-d1"], labSlugs: [] },
  { objectiveId: '1.10', lessonIds: ["cissp-d1", "cissp-d8"], deckIds: ["cissp-d1", "cissp-d8"], labSlugs: ["pentest-methodology"] },
  { objectiveId: '1.11', lessonIds: ["cissp-d1", "cissp-d8b", "cissp-cap-d8"], deckIds: ["cissp-d1", "cissp-d8b", "cissp-cap-d8"], labSlugs: ["container-image-scanning-with-trivy"] },
  { objectiveId: '1.12', lessonIds: ["cissp-d1b", "cissp-d7"], deckIds: ["cissp-d1b", "cissp-d7"], labSlugs: [] },
  { objectiveId: '2.1', lessonIds: ["cissp-d2", "cissp-cap-d2"], deckIds: ["cissp-d2", "cissp-cap-d2"], labSlugs: ["cloud-security-audit"] },
  { objectiveId: '2.2', lessonIds: ["cissp-d2", "cissp-d2b"], deckIds: ["cissp-d2", "cissp-d2b"], labSlugs: [] },
  { objectiveId: '2.3', lessonIds: ["cissp-d2", "cissp-d2b"], deckIds: ["cissp-d2", "cissp-d2b"], labSlugs: ["cloud-security-audit"] },
  { objectiveId: '2.4', lessonIds: ["cissp-d2b", "cissp-cap-d2"], deckIds: ["cissp-d2b", "cissp-cap-d2"], labSlugs: [] },
  { objectiveId: '2.5', lessonIds: ["cissp-d2b", "cissp-d2"], deckIds: ["cissp-d2b", "cissp-d2"], labSlugs: [] },
  { objectiveId: '2.6', lessonIds: ["cissp-d2", "cissp-d2b"], deckIds: ["cissp-d2", "cissp-d2b"], labSlugs: ["cloud-security-audit"] },
  { objectiveId: '3.1', lessonIds: ["cissp-d3", "cissp-cap-d3"], deckIds: ["cissp-d3", "cissp-cap-d3"], labSlugs: ["segment-a-dmz"] },
  { objectiveId: '3.2', lessonIds: ["cissp-d3", "cissp-d3b"], deckIds: ["cissp-d3", "cissp-d3b"], labSlugs: [] },
  { objectiveId: '3.3', lessonIds: ["cissp-d3b", "cissp-d3"], deckIds: ["cissp-d3b", "cissp-d3"], labSlugs: ["terraform-policy-as-code"] },
  { objectiveId: '3.4', lessonIds: ["cissp-d3", "cissp-d3b"], deckIds: ["cissp-d3", "cissp-d3b"], labSlugs: ["linux-hardening-capstone"] },
  { objectiveId: '3.5', lessonIds: ["cissp-d3b", "cissp-d3"], deckIds: ["cissp-d3b", "cissp-d3"], labSlugs: ["kubernetes-fundamentals", "docker-fundamentals"] },
  { objectiveId: '3.6', lessonIds: ["cissp-d3", "cissp-d3b", "cissp-cap-d3"], deckIds: ["cissp-d3", "cissp-d3b", "cissp-cap-d3"], labSlugs: ["linux-ssh-hardening"] },
  { objectiveId: '3.7', lessonIds: ["cissp-d3b", "cissp-d3"], deckIds: ["cissp-d3b", "cissp-d3"], labSlugs: ["brute-force-log-triage"] },
  { objectiveId: '3.8', lessonIds: ["cissp-d3b", "cissp-d3"], deckIds: ["cissp-d3b", "cissp-d3"], labSlugs: [] },
  { objectiveId: '3.9', lessonIds: ["cissp-d3", "cissp-d3b"], deckIds: ["cissp-d3", "cissp-d3b"], labSlugs: [] },
  { objectiveId: '3.10', lessonIds: ["cissp-d3b", "cissp-d8"], deckIds: ["cissp-d3b", "cissp-d8"], labSlugs: ["terraform-fundamentals"] },
  { objectiveId: '4.1', lessonIds: ["cissp-d4", "cissp-d4b", "cissp-cap-d4"], deckIds: ["cissp-d4", "cissp-d4b", "cissp-cap-d4"], labSlugs: ["segment-a-dmz", "vlan-inter-vlan-routing", "separate-the-broadcast-domains"] },
  { objectiveId: '4.2', lessonIds: ["cissp-d4b", "cissp-d4"], deckIds: ["cissp-d4b", "cissp-d4"], labSlugs: ["build-the-office-lan", "access-control-lists"] },
  { objectiveId: '4.3', lessonIds: ["cissp-d4", "cissp-d4b"], deckIds: ["cissp-d4", "cissp-d4b"], labSlugs: ["linux-ssh-hardening", "dns-tunneling-and-typosquatting"] },
  { objectiveId: '5.1', lessonIds: ["cissp-d5b", "cissp-d5"], deckIds: ["cissp-d5b", "cissp-d5"], labSlugs: ["linux-permissions-acls", "access-control-lists"] },
  { objectiveId: '5.2', lessonIds: ["cissp-d5", "cissp-d5b", "cissp-cap-d5"], deckIds: ["cissp-d5", "cissp-d5b", "cissp-cap-d5"], labSlugs: ["iam-policies-least-privilege"] },
  { objectiveId: '5.3', lessonIds: ["cissp-d5", "cissp-d5b"], deckIds: ["cissp-d5", "cissp-d5b"], labSlugs: ["iam-policies-least-privilege"] },
  { objectiveId: '5.4', lessonIds: ["cissp-d5b", "cissp-d5"], deckIds: ["cissp-d5b", "cissp-d5"], labSlugs: ["iam-policies-least-privilege", "linux-permissions-acls"] },
  { objectiveId: '5.5', lessonIds: ["cissp-d5", "cissp-d5b", "cissp-cap-d5"], deckIds: ["cissp-d5", "cissp-d5b", "cissp-cap-d5"], labSlugs: ["linux-users-groups-sudo"] },
  { objectiveId: '5.6', lessonIds: ["cissp-d5", "cissp-d5b"], deckIds: ["cissp-d5", "cissp-d5b"], labSlugs: ["brute-force-log-triage", "linux-ssh-hardening"] },
  { objectiveId: '6.1', lessonIds: ["cissp-d6", "cissp-d6b"], deckIds: ["cissp-d6", "cissp-d6b"], labSlugs: ["pentest-methodology"] },
  { objectiveId: '6.2', lessonIds: ["cissp-d6", "cissp-d6b", "cissp-cap-d6"], deckIds: ["cissp-d6", "cissp-d6b", "cissp-cap-d6"], labSlugs: ["vulnerability-assessment-workflow", "nmap-service-enumeration", "web-app-testing-sqli-xss"] },
  { objectiveId: '6.3', lessonIds: ["cissp-d6", "cissp-d6b"], deckIds: ["cissp-d6", "cissp-d6b"], labSlugs: ["python-log-analysis", "siem-threat-hunting"] },
  { objectiveId: '6.4', lessonIds: ["cissp-d6b", "cissp-d6"], deckIds: ["cissp-d6b", "cissp-d6"], labSlugs: ["vulnerability-assessment-workflow"] },
  { objectiveId: '6.5', lessonIds: ["cissp-d6", "cissp-d6b"], deckIds: ["cissp-d6", "cissp-d6b"], labSlugs: ["cloud-security-audit"] },
  { objectiveId: '7.1', lessonIds: ["cissp-d7", "cissp-d7b"], deckIds: ["cissp-d7", "cissp-d7b"], labSlugs: ["c2-beacon-hunt", "wireshark-tshark-packet-analysis"] },
  { objectiveId: '7.2', lessonIds: ["cissp-d7", "cissp-d7b"], deckIds: ["cissp-d7", "cissp-d7b"], labSlugs: ["siem-threat-hunting", "docker-siem-container-security", "linux-audit-fail2ban"] },
  { objectiveId: '7.3', lessonIds: ["cissp-d7b", "cissp-d7"], deckIds: ["cissp-d7b", "cissp-d7"], labSlugs: ["terraform-fundamentals", "linux-cron-automation"] },
  { objectiveId: '7.4', lessonIds: ["cissp-d7b", "cissp-d1b"], deckIds: ["cissp-d7b", "cissp-d1b"], labSlugs: ["linux-users-groups-sudo", "iam-policies-least-privilege"] },
  { objectiveId: '7.5', lessonIds: ["cissp-d7b", "cissp-d2b"], deckIds: ["cissp-d7b", "cissp-d2b"], labSlugs: [] },
  { objectiveId: '7.6', lessonIds: ["cissp-d7", "cissp-d7b", "cissp-cap-d7"], deckIds: ["cissp-d7", "cissp-d7b", "cissp-cap-d7"], labSlugs: ["ransomware-over-smb", "c2-beacon-hunt"] },
  { objectiveId: '7.7', lessonIds: ["cissp-d7b", "cissp-d4b"], deckIds: ["cissp-d7b", "cissp-d4b"], labSlugs: ["linux-host-firewall", "siem-threat-hunting"] },
  { objectiveId: '7.8', lessonIds: ["cissp-d7", "cissp-d7b"], deckIds: ["cissp-d7", "cissp-d7b"], labSlugs: ["vulnerability-assessment-workflow", "container-image-scanning-with-trivy"] },
  { objectiveId: '7.9', lessonIds: ["cissp-d7", "cissp-d7b"], deckIds: ["cissp-d7", "cissp-d7b"], labSlugs: ["terraform-policy-as-code"] },
  { objectiveId: '7.10', lessonIds: ["cissp-d7b", "cissp-d1b"], deckIds: ["cissp-d7b", "cissp-d1b"], labSlugs: ["build-a-redundant-core", "make-the-core-fault-tolerant"] },
  { objectiveId: '7.11', lessonIds: ["cissp-d7b", "cissp-d1b"], deckIds: ["cissp-d7b", "cissp-d1b"], labSlugs: [] },
  { objectiveId: '7.12', lessonIds: ["cissp-d7", "cissp-d1b"], deckIds: ["cissp-d7", "cissp-d1b"], labSlugs: [] },
  { objectiveId: '7.13', lessonIds: ["cissp-d7b", "cissp-d1b"], deckIds: ["cissp-d7b", "cissp-d1b"], labSlugs: [] },
  { objectiveId: '7.14', lessonIds: ["cissp-d7b", "cissp-d3"], deckIds: ["cissp-d7b", "cissp-d3"], labSlugs: [] },
  { objectiveId: '7.15', lessonIds: ["cissp-d7", "cissp-d7b"], deckIds: ["cissp-d7", "cissp-d7b"], labSlugs: [] },
  { objectiveId: '8.1', lessonIds: ["cissp-d8", "cissp-d8b"], deckIds: ["cissp-d8", "cissp-d8b"], labSlugs: ["static-analysis-semgrep"] },
  { objectiveId: '8.2', lessonIds: ["cissp-d8b", "cissp-d8"], deckIds: ["cissp-d8b", "cissp-d8"], labSlugs: ["secret-scanning-with-gitleaks", "static-analysis-semgrep", "container-image-scanning-with-trivy"] },
  { objectiveId: '8.3', lessonIds: ["cissp-d8b", "cissp-d8"], deckIds: ["cissp-d8b", "cissp-d8"], labSlugs: ["static-analysis-semgrep"] },
  { objectiveId: '8.4', lessonIds: ["cissp-d8", "cissp-d8b", "cissp-cap-d8"], deckIds: ["cissp-d8", "cissp-d8b", "cissp-cap-d8"], labSlugs: ["container-image-scanning-with-trivy"] },
  { objectiveId: '8.5', lessonIds: ["cissp-d8", "cissp-d8b"], deckIds: ["cissp-d8", "cissp-d8b"], labSlugs: ["fixing-sql-injection", "web-app-testing-sqli-xss", "web-app-pentest-full-chain"] },
];

// Remaining Phase 2 scenarios: backlog only (2). The previous backlog
// shipped as judgment questions (audit P2 slice A + Dec 19, 2026 grow
// batch + Dec 20, 2026 slice-3 batch + Dec 20, 2026 final batch, which
// took crypto-agility and the insider investigation). Titles/domains for
// planning; neither is implemented or served.
export const CISSP_SCENARIO_BACKLOG = [
  { title: 'Autonomous AI agent delegated access, least privilege', domain: 5, status: 'backlog' },
  { title: 'Detection validation: purple-team findings vs control claims', domain: 6, status: 'backlog' },
];
