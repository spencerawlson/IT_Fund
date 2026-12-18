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
//   3. Six reviewed judgment questions (2 each: Domains 2, 5, 6). Original,
//      fictional scenarios. English-first: FR/ES are identified as pending
//      follow-up, never labelled as translated.
//   4. The remaining 18 scenario ideas as backlog only (titles/domains,
//      status "backlog" — not implemented, not served as questions).
//
// Objective titles below are short paraphrases for internal mapping, not a
// reproduction of the ISC2 outline. 2027 objective wording is carried
// forward from the current map and marked pending verification against the
// published 2027 outline before any production switch.

const objective = (id, title) => ({ id, title });

const CURRENT_DOMAINS = [
  {
    id: 1, title: 'Security and Risk Management', weight: 16,
    objectives: [
      objective('1.1', 'Governance, policy and compliance'),
      objective('1.2', 'Risk management concepts and analysis'),
      objective('1.3', 'Legal, regulatory and privacy obligations'),
      objective('1.4', 'Business continuity planning'),
      objective('1.5', 'Personnel security and awareness'),
    ],
  },
  {
    id: 2, title: 'Asset Security', weight: 10,
    objectives: [
      objective('2.1', 'Identify, inventory and classify assets and data'),
      objective('2.2', 'Data ownership, stewardship and custodianship'),
      objective('2.3', 'Privacy protection and data minimisation'),
      objective('2.4', 'Retention, legal holds and data lifecycle'),
      objective('2.5', 'Handling, marking, storage and transmission controls'),
      objective('2.6', 'Sanitisation and secure disposal'),
    ],
  },
  {
    id: 3, title: 'Security Architecture and Engineering', weight: 13,
    objectives: [
      objective('3.1', 'Secure design principles and models'),
      objective('3.2', 'Cryptography and key management'),
      objective('3.3', 'Physical and site security design'),
      objective('3.4', 'Secure architecture for systems and cloud'),
    ],
  },
  {
    id: 4, title: 'Communication and Network Security', weight: 13,
    objectives: [
      objective('4.1', 'Network architecture and segmentation'),
      objective('4.2', 'Secure protocols and transmission'),
      objective('4.3', 'Network access and perimeter controls'),
    ],
  },
  {
    id: 5, title: 'Identity and Access Management', weight: 13,
    objectives: [
      objective('5.1', 'Identity lifecycle: provisioning, transfer and deprovisioning'),
      objective('5.2', 'Authentication and credential management'),
      objective('5.3', 'Authorisation models, least privilege and separation of duties'),
      objective('5.4', 'Privileged and third-party access management'),
      objective('5.5', 'Access reviews and recertification'),
    ],
  },
  {
    id: 6, title: 'Security Assessment and Testing', weight: 12,
    objectives: [
      objective('6.1', 'Assessment, audit and control testing strategies'),
      objective('6.2', 'Vulnerability assessment and penetration testing'),
      objective('6.3', 'Log review, sampling and evidence evaluation'),
      objective('6.4', 'Backup, restore and recovery testing'),
      objective('6.5', 'Reporting findings and remediation tracking'),
    ],
  },
  {
    id: 7, title: 'Security Operations', weight: 13,
    objectives: [
      objective('7.1', 'Operational security and change management'),
      objective('7.2', 'Incident management and forensics'),
      objective('7.3', 'Disaster recovery operations'),
      objective('7.4', 'Monitoring, logging and investigations'),
    ],
  },
  {
    id: 8, title: 'Software Development Security', weight: 10,
    objectives: [
      objective('8.1', 'Secure software development lifecycle'),
      objective('8.2', 'Application security testing and controls'),
      objective('8.3', 'Change, configuration and release management'),
    ],
  },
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

// Relevance tiers for the CISSP simulator pool. Phase 1 audit: the pool was
// 2,296 cards of which only 214 were CISSP-track, so a domain-weighted draw
// mostly sampled supporting IT material. Core = CISSP-track cards plus the
// reviewed judgment questions; supplementary = other tracks' cards tagged
// for the domain. The sampler fills at least half of each domain quota from
// core when core supply allows, then supplementary, then core remainder.
// Domain quotas (the production weights above) are untouched.
export const CISSP_RELEVANCE = {
  tiers: {
    core: 'CISSP-track cards and reviewed judgment questions',
    supplementary: 'Cards from other tracks tagged for a CISSP domain',
  },
  coreFloorFraction: 0.5,
  weightsUnchanged: true,
  productionOutlineVersion: '2024-04-15',
};

const judgment = (q) => ({
  relevanceTier: 'core',
  outlineVersion: '2024-04-15',
  objectiveVersions: { current: q.objectiveId, upcoming2027: q.objectiveId },
  language: 'en',
  translationsPending: ['fr', 'es'],
  fictional: true,
  reviewed: true,
  ...q,
});

// Six reviewed judgment questions. correctIndex is deliberately varied
// (2, 0, 1, 3, 1, 2) and the server preserves authored option order for
// these, so the variety survives into the exam. Never reuse or edit a UUID.
export const CISSP_JUDGMENT_QUESTIONS = [
  judgment({
    id: 'a9c6a9c2-aa81-4e05-8b5b-98d7e432b92d',
    domain: 2,
    objectiveId: '2.4',
    difficulty: 'advanced',
    stem: 'Harborline Insurance (a fictional insurer) is under a legal hold covering claims messages from the last two years. A retention job is scheduled tonight to delete backup sets older than 90 days, and some of those sets contain in-scope messages. The backup team proposes pausing deletion only for the live mailbox store. What is the BEST action?',
    options: [
      {
        text: 'Let the job run; backups are operational copies, so the hold is satisfied by preserving the live store.',
        rationale: 'Wrong: a legal hold extends to backups and archives that hold in-scope data. Deleting them can be treated as spoliation even if the live copy survives.',
      },
      {
        text: 'Restore every backup set to a new server so nothing can be deleted, then tell Legal when it is done.',
        rationale: 'Wrong: restoring everything is disproportionate, creates new sensitive copies, and acts before confirming scope with Legal and the data owner.',
      },
      {
        text: 'Suspend deletion for the in-scope backup sets, confirm the hold scope with Legal and the data owner, and document what was preserved.',
        rationale: 'Correct: preservation must cover every copy in scope, the scope decision belongs to Legal and the data owner, and the record proves due care.',
      },
      {
        text: 'Encrypt the backup sets and let retention delete the keys on schedule, so the data is unrecoverable but the tapes are reused.',
        rationale: 'Wrong: destroying the keys destroys the preserved evidence just as surely as deleting the data.',
      },
    ],
    correctIndex: 2,
    takeaway: 'A legal hold follows the data into backups and archives — suspend disposition for every in-scope copy and document the scope with Legal.',
  }),
  judgment({
    id: '13b3bc35-a1fa-45f8-9076-3e3f475a4200',
    domain: 2,
    objectiveId: '2.3',
    difficulty: 'intermediate',
    stem: 'At fictional retailer Northgate Outfitters, the QA team asks for a full copy of the production customer database — names, addresses, payment tokens and order history — to test a checkout change. The data owner has not been consulted. What should the security manager recommend FIRST?',
    options: [
      {
        text: 'Provide a minimised, masked or synthetic subset approved by the data owner for this purpose, with an expiry date for the copy.',
        rationale: 'Correct: data minimisation and purpose limitation come first; the owner approves the use, and the copy expires instead of lingering in QA.',
      },
      {
        text: 'Copy the database to QA but restrict it to the QA network segment, since the testers are employees.',
        rationale: 'Wrong: network placement does not reduce the sensitivity of the data or substitute for owner approval and minimisation.',
      },
      {
        text: 'Copy only the payment tokens, because tokens are not real card numbers and therefore carry no risk.',
        rationale: 'Wrong: tokens linked to identities are still sensitive, and the request was for far more than the test needs.',
      },
      {
        text: 'Refuse all testing until the checkout change is cancelled, because production data can never be used safely.',
        rationale: 'Wrong: the business need is legitimate; the managerial answer is a proportionate control, not blocking the work outright.',
      },
    ],
    correctIndex: 0,
    takeaway: 'Minimise first: synthetic or masked subsets, data-owner approval for the purpose, and an expiry — never a full production copy by default.',
  }),
  judgment({
    id: 'f6117d1b-3ab1-4651-8bef-284e1a15885a',
    domain: 5,
    objectiveId: '5.1',
    difficulty: 'advanced',
    stem: 'Maya, a fictional employee, transfers from Payroll to Sales. Her access review shows she kept her payroll payment-approval rights and was also granted sales discount-approval rights, because the transfer ticket only added the new role. What is the BEST corrective action?',
    options: [
      {
        text: 'Leave both roles in place until the annual access review, since Maya is a trusted long-term employee.',
        rationale: 'Wrong: trust does not cure a separation-of-duties conflict, and waiting a year leaves the exposure open.',
      },
      {
        text: 'Remove the payroll approval rights, have the Sales data owner approve only the access the new role needs, and recertify her entitlements.',
        rationale: 'Correct: a transfer is a deprovision-plus-provision event. Inherited approvals must go, new access needs owner approval, and recertification proves the result.',
      },
      {
        text: 'Remove her sales discount rights and keep payroll approval, because payroll access was granted first.',
        rationale: 'Wrong: seniority of the grant is irrelevant; her current job defines the access she should hold.',
      },
      {
        text: 'Keep both roles but require her manager to countersign every approval she makes.',
        rationale: 'Wrong: a countersignature workaround preserves the toxic combination instead of removing it, and depends on perfect human compliance.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Transfers accumulate access unless you remove the old role: deprovision inherited approvals, owner-approve the new role, then recertify.',
  }),
  judgment({
    id: '5f5d4f06-b353-4e45-a39a-e11a8f12182f',
    domain: 5,
    objectiveId: '5.4',
    difficulty: 'intermediate',
    stem: 'A fictional vendor, Brightpath Systems, needs elevated access to patch a production server and estimates the work at two hours. The vendor asks for a standing administrator account "to avoid delays next time". What is the BEST response?',
    options: [
      {
        text: 'Create the standing account but disable it between visits, re-enabling it whenever the vendor calls.',
        rationale: 'Wrong: a standing privileged account that anyone can re-enable on a phone call is standing risk with extra steps.',
      },
      {
        text: 'Share an existing administrator\'s credentials for the two hours, then change the password afterwards.',
        rationale: 'Wrong: shared credentials destroy accountability for anything done in the session, even with a later password change.',
      },
      {
        text: 'Refuse the patch until the vendor\'s next contract renewal, when access terms can be renegotiated.',
        rationale: 'Wrong: delaying a needed patch trades a manageable access risk for an unpatched production exposure.',
      },
      {
        text: 'Grant just-in-time elevation scoped to the patch task, with MFA, session logging and automatic expiry after the window.',
        rationale: 'Correct: time-boxed, task-scoped, strongly authenticated and recorded access gives the vendor what the job needs and nothing that outlives it.',
      },
    ],
    correctIndex: 3,
    takeaway: 'Vendor elevation should be just-in-time, scoped, MFA-backed, logged and self-expiring — never a standing account.',
  }),
  judgment({
    id: '366f9e28-e544-4413-9a1c-450d6b49ad78',
    domain: 6,
    objectiveId: '6.4',
    difficulty: 'advanced',
    stem: 'At fictional logistics firm Cedarline Freight, the backup dashboard has been green for 90 days. No restore has ever been tested, and the audit committee asks the security manager to sign off that recovery objectives are met. What should the manager do?',
    options: [
      {
        text: 'Sign off, because 90 days of successful backup jobs is objective evidence that recovery works.',
        rationale: 'Wrong: green backup jobs prove data was written, not that it can be restored, is intact, or meets recovery time objectives.',
      },
      {
        text: 'Decline to sign off until an isolated restore test verifies data integrity, application recovery and actual RTO/RPO.',
        rationale: 'Correct: recovery is only proven by restoring. An isolated test validates integrity and timing without risking production.',
      },
      {
        text: 'Sign off with a footnote that restores are untested, so the committee carries the risk.',
        rationale: 'Wrong: a footnote does not convert an untested control into evidence; sign-off would misrepresent the assurance level.',
      },
      {
        text: 'Run a full production failover tonight to prove recovery under real conditions.',
        rationale: 'Wrong: an unplanned production failover as a first test risks causing the outage it is meant to protect against.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Backups are not recovery: only a tested restore — integrity, application, RTO/RPO — earns a sign-off.',
  }),
  judgment({
    id: '45a27a77-f49a-4b3f-8a81-6ada60987a72',
    domain: 6,
    objectiveId: '6.3',
    difficulty: 'advanced',
    stem: 'A fictional payments firm, Valebridge Pay, requires two different approvers for refunds above a threshold. Your sample of 25 refunds finds 4 where both approvals came from one shared supervisor account. The control owner says the amounts were small. What is the BEST next step?',
    options: [
      {
        text: 'Accept the result, because the amounts were small and the refunds themselves look legitimate.',
        rationale: 'Wrong: the control failed by design in the sample; small amounts in the sample do not bound the exposure outside it.',
      },
      {
        text: 'Re-sample until a clean set of 25 is found, then report the control as operating effectively.',
        rationale: 'Wrong: sampling until you pass is evidence manipulation, not assessment.',
      },
      {
        text: 'Expand the sample, treat the shared account as a control deficiency, and require unique approver identities with remediation tracking.',
        rationale: 'Correct: a 4-in-25 failure rate demands a bigger look, an honest deficiency rating, and fixing the shared-account root cause.',
      },
      {
        text: 'Immediately report the supervisor for fraud, since dual approval was bypassed.',
        rationale: 'Wrong: the evidence shows a control weakness, not yet fraud; accusation before investigation is neither fair nor effective.',
      },
    ],
    correctIndex: 2,
    takeaway: 'Sample failures are findings, not noise: expand the sample, rate the deficiency honestly, and fix the shared-account root cause.',
  }),
];

// Remaining Phase 2 scenarios: backlog only. Titles/domains for planning;
// none of these is implemented or served in this slice.
export const CISSP_SCENARIO_BACKLOG = [
  { title: 'The executive exception that never expires', domain: 1, status: 'backlog' },
  { title: 'Risk acceptance signed by the wrong owner', domain: 1, status: 'backlog' },
  { title: 'The acquisition data room', domain: 2, status: 'backlog' },
  { title: 'Labels nobody applied', domain: 2, status: 'backlog' },
  { title: 'The key ceremony shortcut', domain: 3, status: 'backlog' },
  { title: 'Fail-open by design', domain: 3, status: 'backlog' },
  { title: 'The flat network merger', domain: 4, status: 'backlog' },
  { title: 'DNS as the exfiltration road', domain: 4, status: 'backlog' },
  { title: 'Dormant service accounts', domain: 5, status: 'backlog' },
  { title: 'MFA fatigue at the help desk', domain: 5, status: 'backlog' },
  { title: 'The pentest scope argument', domain: 6, status: 'backlog' },
  { title: 'Metrics that hide the breach', domain: 6, status: 'backlog' },
  { title: 'The incident nobody declared', domain: 7, status: 'backlog' },
  { title: 'Evidence handled like IT tickets', domain: 7, status: 'backlog' },
  { title: 'Change freeze, emergency patch', domain: 7, status: 'backlog' },
  { title: 'The dependency nobody vetted', domain: 8, status: 'backlog' },
  { title: 'Secrets in the build pipeline', domain: 8, status: 'backlog' },
  { title: 'The AI feature with no owner', domain: 8, status: 'backlog' },
];
