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
//   3. Eighteen reviewed judgment questions (6 each: Domains 2, 5, 6). Original,
//      fictional scenarios. English-first: FR/ES are identified as pending
//      follow-up, never labelled as translated.
//   4. The remaining 12 scenario ideas as backlog only (titles/domains,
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

// Eighteen reviewed judgment questions. correctIndex is deliberately varied
// (first six 2, 0, 1, 3, 1, 2; queue-1 batch 1, 3, 0, 2, 3, 1) and the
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
        text: 'Leave access as it is, because every bidder signed a non-disclosure agreement before entering the room.',
        rationale: 'Wrong: an NDA is a legal remedy after disclosure, not a preventive control. It does not limit what each bidder can take or how long copies live.',
      },
      {
        text: 'Inventory and classify the contents, remove what due diligence does not need, and have each data owner approve bidder-specific, expiring, logged access to the rest.',
        rationale: 'Correct: classification and owner approval come before sharing. Least-privilege, time-boxed access per bidder keeps the deal moving without handing every bidder everything.',
      },
      {
        text: 'Encrypt the data room at rest and keep the same access, since encryption protects the contents from misuse.',
        rationale: 'Wrong: encryption at rest does not stop an authorised bidder from downloading and misusing plaintext they were given access to.',
      },
      {
        text: 'Close the data room until the acquisition completes, so no bidder sees anything sensitive beforehand.',
        rationale: 'Wrong: due diligence is a legitimate business need. The managerial answer is proportionate control of the sharing, not blocking the transaction.',
      },
    ],
    correctIndex: 1,
    takeaway: 'A data room is a disclosure decision: classify first, minimise what is shared, and let data owners approve expiring, logged, per-recipient access.',
  }),
  judgment({
    id: 'da414560-3894-4a69-8d00-49cfee10546b',
    domain: 2,
    objectiveId: '2.5',
    difficulty: 'intermediate',
    stem: 'At fictional clinic group Merrivale Health, a classification policy exists but staff rarely apply labels, and the data-loss-prevention tool only acts on labelled files. An audit finds unlabelled confidential documents in externally shared folders. What should the security manager do FIRST?',
    options: [
      {
        text: 'Discipline the staff who shared the unlabelled documents, to make the policy consequences clear.',
        rationale: 'Wrong: punishment after the fact does not fix a workflow in which labelling is optional, easy to forget and invisible until audit.',
      },
      {
        text: 'Buy more DLP licences so the tool can scan a larger share of the file estate.',
        rationale: 'Wrong: wider scanning of a label-dependent control still misses exactly the unlabelled material the audit found.',
      },
      {
        text: 'Relabel the archive once with a script, then report the classification programme as complete.',
        rationale: 'Wrong: a one-time cleanup decays immediately while new documents are still created and shared without labels.',
      },
      {
        text: 'Make labelling the default in the workflow — automatic or default labels, owner attestation for external shares, and blocking or warning on unlabelled confidential material leaving.',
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
        text: 'Assign an owner to each account, monitor for use, then disable them in a staged, reversible window with alerting and rollback before removing them and rotating any shared secrets.',
        rationale: 'Correct: ownership and evidence of non-use come first; staged, reversible disablement manages the breakage fear without leaving dormant privilege in place indefinitely.',
      },
      {
        text: 'Delete all 40 accounts tonight, because 180 days of non-use proves nothing depends on them.',
        rationale: 'Wrong: non-use is strong evidence, not proof — a quarterly or annual job may still depend on one. Unstaged deletion risks an avoidable outage.',
      },
      {
        text: 'Leave the accounts alone, because service accounts are exempt from access reviews.',
        rationale: 'Wrong: dormant privileged accounts with no owner are exactly what access reviews exist to catch; they are prime targets for misuse.',
      },
      {
        text: 'Change each account password and record the new passwords in the team password vault.',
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
        text: 'Train employees never to approve unexpected prompts and close the finding once attendance is recorded.',
        rationale: 'Wrong: training helps, but a control that fails when a tired employee taps once — and a reset process anyone can talk through — needs engineering, not just awareness.',
      },
      {
        text: 'Disable push MFA and rely on longer passwords until a replacement is budgeted.',
        rationale: 'Wrong: removing the second factor trades a fixable weakness for a much larger exposure.',
      },
      {
        text: 'Move to number-matching or phishing-resistant MFA with push throttling and alerting, and require strong identity proofing with a controlled temporary-access process for help-desk resets.',
        rationale: 'Correct: number matching and throttling break the fatigue attack, phishing-resistant factors resist relay, and the reset path — the real back door — gets proofing as strong as enrolment.',
      },
      {
        text: 'Add security questions to the help-desk reset script so callers must know more personal details.',
        rationale: 'Wrong: personal details are widely available or guessable; knowledge questions do not prove the caller is the employee.',
      },
    ],
    correctIndex: 2,
    takeaway: 'MFA fatigue and weak resets are design flaws: number-matching or phishing-resistant factors, throttled prompts, and reset proofing as strong as enrolment.',
  }),
  judgment({
    id: 'f4e21d98-c879-452a-9ad0-d620a2b855a5',
    domain: 6,
    objectiveId: '6.2',
    difficulty: 'intermediate',
    stem: 'During an authorised penetration test at fictional retailer Sable & Fern, the tester discovers a critical flaw in an adjacent payment system that is explicitly out of scope. The test lead wants to exploit it to prove impact before the report is written. What is the BEST action?',
    options: [
      {
        text: 'Exploit it quietly and include the proof in the report, since demonstrating impact is the point of the test.',
        rationale: 'Wrong: authorisation defines the legal boundary of the test. Exploiting an out-of-scope payment system can create real harm and liability, however good the intent.',
      },
      {
        text: 'Delete the notes about the adjacent system, because out-of-scope findings do not belong in the report.',
        rationale: 'Wrong: suppressing a known critical exposure leaves the organisation blind to a real risk the test legitimately observed.',
      },
      {
        text: 'Accept a verbal scope extension from the test lead and continue testing the payment system.',
        rationale: 'Wrong: only the asset owner can authorise testing their system, and scope changes belong in writing before testing, not as a verbal aside.',
      },
      {
        text: 'Stop at observation, preserve minimal evidence, notify the scope and system owners, and test further only under a written scope amendment — reporting the exposure either way.',
        rationale: 'Correct: the finding is reported and owned, further testing waits for proper authorisation, and nobody crosses the legal boundary to prove a point.',
      },
    ],
    correctIndex: 3,
    takeaway: 'Scope is authorisation, not paperwork: observe, preserve, notify, and get a written amendment before testing an out-of-scope system.',
  }),
  judgment({
    id: 'e9e8d2c7-5491-4235-9a11-93fd93097821',
    domain: 6,
    objectiveId: '6.5',
    difficulty: 'advanced',
    stem: 'At fictional logistics firm Harrowgate Freight, the board dashboard shows detection time improving every quarter. You learn the metric counts only closed incident tickets, while serious cases reclassified as "events" are excluded, and one excluded case was a breach. What is the BEST next step?',
    options: [
      {
        text: 'Keep the definition unchanged, because changing it would break trend comparability for the board.',
        rationale: 'Wrong: a consistently wrong metric is still wrong, and comparability with misleading history is worth less than a true picture.',
      },
      {
        text: 'Correct the metric definition to include reclassified cases, independently sample classifications, restate the trend honestly, and report the deficiency and the excluded breach to governance.',
        rationale: 'Correct: assessment must surface uncomfortable truth. Fixing the definition, verifying classifications independently and restating the trend restores the board\'s ability to govern.',
      },
      {
        text: 'Add several new dashboard metrics so the board has more numbers to balance this one.',
        rationale: 'Wrong: more metrics around a misleading one dilute attention without correcting the false assurance.',
      },
      {
        text: 'Remove the dashboard until the SOC can guarantee perfect incident classification.',
        rationale: 'Wrong: perfection is not the standard; an honest, well-defined metric with known limits serves governance better than no reporting.',
      },
    ],
    correctIndex: 1,
    takeaway: 'Metrics that exclude the bad cases manufacture assurance: fix the definition, sample independently, restate the trend, and tell governance.',
  }),
  // Game-plan slice 1 batch: 2 more each D2/D5/D6 (18 total, 6 per domain).
  judgment({
    id: 'cd131039-6477-4c70-9c48-2765ff69bc25',
    domain: 2,
    objectiveId: '2.6',
    difficulty: 'advanced',
    stem: 'Fictional clinic group Marlow Health retires leased SSDs that held patient records. The leasing firm offers a certificate saying drives were wiped with a single overwrite, and wants them returned this week. What is the BEST action?',
    options: [
      { text: 'Degauss the SSDs before return so no magnetic data remains.', rationale: 'Wrong: SSDs are not magnetic; degaussing does nothing.' },
      { text: 'Keep the drives in a locked drawer indefinitely instead of returning them.', rationale: 'Wrong: indefinite retention creates its own breach and legal risk and breaches the lease.' },
      { text: 'Accept the certificate; a single overwrite is the standard for all media.', rationale: 'Wrong: SSD wear-levelling means overwrites may not reach every cell; method must match media and classification.' },
      { text: 'Use cryptographic erase or vendor sanitize verified per drive, or destroy drives that cannot be verified, with certificates tied to serial numbers.', rationale: 'Correct: NIST-style sanitisation is media-specific; verification and serial-level records prove each drive.' },
    ],
    correctIndex: 3,
    takeaway: 'Sanitisation follows media type and classification: purge verifiably or destroy, with serial-level proof.',
  }),
  judgment({
    id: '0e47fcf4-f069-4aa7-a642-6ba9aaebccd8',
    domain: 2,
    objectiveId: '2.2',
    difficulty: 'intermediate',
    stem: 'At fictional publisher Fenwick Media, every department keeps its own customer list and nobody can say who owns the combined customer record. Marketing wants to sell access to a partner. What should happen FIRST?',
    options: [
      { text: 'Assign a data owner accountable for the customer record, classify it, and require owner approval for any external sharing.', rationale: 'Correct: ownership and classification precede sharing decisions.' },
      { text: 'Encrypt all departmental lists and proceed with the sale.', rationale: 'Wrong: encryption does not answer who may authorise disclosure.' },
      { text: 'Delete duplicate lists so only one copy remains, then sell access.', rationale: 'Wrong: deduplication without ownership still leaves authority undefined.' },
      { text: 'Let Marketing decide, since it uses the data most.', rationale: 'Wrong: use does not confer ownership or authority to disclose.' },
    ],
    correctIndex: 0,
    takeaway: 'No owner, no sharing decision: assign accountability and classify before external disclosure.',
  }),
  judgment({
    id: '5a80cacd-068b-472c-9685-d40f07218ab3',
    domain: 5,
    objectiveId: '5.3',
    difficulty: 'advanced',
    stem: 'Fictional bank Corvid Financial finds one analyst can create a payee, approve payments to it, and reconcile the account. Staffing is thin and the manager proposes extra logging. What is the BEST response?',
    options: [
      { text: 'Rotate the analyst monthly so nobody holds all duties for long.', rationale: 'Wrong: rotation still leaves windows where one person can commit and conceal fraud.' },
      { text: 'Accept logging as a compensating control and review monthly.', rationale: 'Wrong: logging detects after money moves; the toxic combination must be broken.' },
      { text: 'Split creation, approval and reconciliation across different people or system-enforced roles, using temporary cover for absences rather than combining duties.', rationale: 'Correct: separation of duties is preventive; thin staffing is solved with cover design, not combined authority.' },
      { text: 'Require longer passwords for the analyst account.', rationale: 'Wrong: authentication strength does not cure excessive authorisation.' },
    ],
    correctIndex: 2,
    takeaway: 'Toxic combinations are removed, not logged: split creation, approval and reconciliation.',
  }),
  judgment({
    id: 'f7a5ff5c-fa4d-436e-98ec-f94a29190472',
    domain: 5,
    objectiveId: '5.5',
    difficulty: 'intermediate',
    stem: 'An access review at fictional insurer Pellinore Mutual shows 300 entitlements approved by managers in under ten minutes, including dormant admin rights. What is the BEST next step?',
    options: [
      { text: 'Send managers a reminder email about careful reviewing next year.', rationale: 'Wrong: awareness without redesign repeats the failure.' },
      { text: 'Remove all 300 entitlements immediately without notice.', rationale: 'Wrong: indiscriminate removal breaks operations and teaches managers to approve everything next time.' },
      { text: 'Accept the review; managers are accountable for their approvals.', rationale: 'Wrong: rubber-stamping is evidence the review control is not operating.' },
      { text: 'Re-run the review with usage data, risk-ranked entitlements and evidence of decision, removing dormant privilege by default.', rationale: 'Correct: reviews need data and consequences; dormant privilege should expire unless justified.' },
    ],
    correctIndex: 3,
    takeaway: 'A review nobody reads is not a control: usage data, risk ranking, dormant privilege expires.',
  }),
  judgment({
    id: '5ff928db-212b-48c5-9fa8-9d4592760628',
    domain: 6,
    objectiveId: '6.1',
    difficulty: 'advanced',
    stem: 'Fictional retailer Sable & Fern must choose assessment for a new payment service launching in six weeks. The vendor offers its own penetration test report from a different product. What is the BEST approach?',
    options: [
      { text: 'Accept the vendor report; penetration testing is penetration testing.', rationale: 'Wrong: scope matters; a different product proves nothing about this service.' },
      { text: 'Require assessment scoped to this service and its data flows — threat model, configuration review and targeted testing — with findings tracked to remediation before launch.', rationale: 'Correct: assessment follows the asset and its risks, with remediation ownership.' },
      { text: 'Delay launch a year for a full red-team exercise.', rationale: 'Wrong: disproportionate delay ignores risk-based scoping.' },
      { text: 'Run an automated vulnerability scan the night before launch only.', rationale: 'Wrong: a late scan finds surface issues with no time to fix design flaws.' },
    ],
    correctIndex: 1,
    takeaway: 'Assessment scope follows the service being launched, not whatever report is available.',
  }),
  judgment({
    id: 'f9dd6a41-d4b1-46f0-9e25-fdb84fe365d7',
    domain: 6,
    objectiveId: '6.3',
    difficulty: 'intermediate',
    stem: 'Logs at fictional logistics firm Cedarline Freight are kept on each server and overwritten every seven days. An incident is discovered on day ten. What is the BEST improvement?',
    options: [
      { text: 'Centralise logs to a protected, time-synchronised store with retention matched to detection and legal needs.', rationale: 'Correct: central, integrity-protected, synchronised logs make evidence usable.' },
      { text: 'Ask administrators to copy logs manually each Friday.', rationale: 'Wrong: manual collection is incomplete and breaks chain of custody.' },
      { text: 'Disable verbose logging to reduce overwrite speed.', rationale: 'Wrong: less evidence is not a retention strategy.' },
      { text: 'Increase server disk space so logs last longer locally.', rationale: 'Wrong: local logs remain tamperable and unsearchable across systems.' },
    ],
    correctIndex: 0,
    takeaway: 'Evidence must survive the incident: centralised, protected, synchronised, retained by need.',
  }),
];

// Remaining Phase 2 scenarios: backlog only (12). Titles/domains for
// planning; none of these is implemented or served yet.
export const CISSP_SCENARIO_BACKLOG = [
  { title: 'The executive exception that never expires', domain: 1, status: 'backlog' },
  { title: 'Risk acceptance signed by the wrong owner', domain: 1, status: 'backlog' },
  { title: 'The key ceremony shortcut', domain: 3, status: 'backlog' },
  { title: 'Fail-open by design', domain: 3, status: 'backlog' },
  { title: 'The flat network merger', domain: 4, status: 'backlog' },
  { title: 'DNS as the exfiltration road', domain: 4, status: 'backlog' },
  { title: 'The incident nobody declared', domain: 7, status: 'backlog' },
  { title: 'Evidence handled like IT tickets', domain: 7, status: 'backlog' },
  { title: 'Change freeze, emergency patch', domain: 7, status: 'backlog' },
  { title: 'The dependency nobody vetted', domain: 8, status: 'backlog' },
  { title: 'Secrets in the build pipeline', domain: 8, status: 'backlog' },
  { title: 'The AI feature with no owner', domain: 8, status: 'backlog' },
];
