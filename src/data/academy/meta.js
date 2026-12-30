// Shared metadata for the Academy: tiers, CISSP domains, roadmap phases, and free resources.

export const TIERS = [
  { id: 'beginner', label: 'Beginner', color: '#22C55E' },
  { id: 'intermediate', label: 'Intermediate', color: '#3B82F6' },
  { id: 'advanced', label: 'Advanced', color: '#F59E0B' },
];

// Exam-outline versions and expiry: the curriculum is written against these
// outlines. When one retires, the tracks mapped to it need a re-map before
// the exam changes — this is the single place that records what is current.
export const EXAM_OUTLINES = {
  cissp: {
    exam: 'CISSP',
    outline: '2024 outline (effective 15 April 2024)',
    validUntil: '2027-04-15',
    source: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline',
  },
  secplus: {
    exam: 'Security+ SY0-701',
    outline: 'SY0-701 exam objectives (SY0-801 launched 17 November 2026 with reweighted domains)',
    validUntil: '2027-06-11',
    source: 'https://www.comptia.org/en-us/certifications/security/',
  },
  saa: {
    exam: 'AWS Solutions Architect – Associate SAA-C03',
    outline: 'SAA-C03 exam guide (no retirement announced as of 2026-11-16)',
    validUntil: null,
    reviewBy: '2027-05-16',
    source: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html',
  },
  cysa: {
    exam: 'CompTIA CySA+ CS0-004',
    outline: 'CySA+ V4 exam objectives (launched 23 June 2026)',
    validUntil: null,
    reviewBy: '2027-05-16',
    source: 'https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/',
  },
  awss: {
    exam: 'AWS Security – Specialty SCS-C03',
    outline: 'SCS-C03 exam guide (replaced SCS-C02, December 2025)',
    validUntil: null,
    reviewBy: '2027-05-16',
    source: 'https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html',
  },
};

// ISC2 CISSP outline effective 15 April 2027: same eight domains, Domain 1
// renamed, reweighted. Read from the official outline PDF linked on
// https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline
// on 2026-11-16. Make this CISSP_DOMAINS on 2027-04-15.
export const CISSP_DOMAINS_2027 = [
  { id: 1, title: 'Security Governance and Risk Management', weight: 13.6 },
  { id: 2, title: 'Asset Security', weight: 12 },
  { id: 3, title: 'Security Architecture and Engineering', weight: 12.8 },
  { id: 4, title: 'Communication and Network Security', weight: 12.8 },
  { id: 5, title: 'Identity and Access Management (IAM)', weight: 13.6 },
  { id: 6, title: 'Security Assessment and Testing', weight: 11.2 },
  { id: 7, title: 'Security Operations', weight: 12.8 },
  { id: 8, title: 'Software Development Security', weight: 11.2 },
];

// ISC2 CISSP exam outline, effective 15 April 2024 (see EXAM_OUTLINES).
export const CISSP_DOMAINS = [
  { id: 1, title: 'Security and Risk Management', weight: 16, color: '#F43F5E' },
  { id: 2, title: 'Asset Security', weight: 10, color: '#F59E0B' },
  { id: 3, title: 'Security Architecture and Engineering', weight: 13, color: '#A855F7' },
  { id: 4, title: 'Communication and Network Security', weight: 13, color: '#3B82F6' },
  { id: 5, title: 'Identity and Access Management', weight: 13, color: '#14B8A6' },
  { id: 6, title: 'Security Assessment and Testing', weight: 12, color: '#6366F1' },
  { id: 7, title: 'Security Operations', weight: 13, color: '#EF4444' },
  { id: 8, title: 'Software Development Security', weight: 10, color: '#22C55E' },
];

// CompTIA Security+ SY0-701 exam objectives (see EXAM_OUTLINES).
export const SECURITY_PLUS_DOMAINS = [
  { id: 1, title: 'General Security Concepts', weight: 12, color: '#3B82F6' },
  { id: 2, title: 'Threats, Vulnerabilities & Mitigations', weight: 22, color: '#F43F5E' },
  { id: 3, title: 'Security Architecture', weight: 18, color: '#A855F7' },
  { id: 4, title: 'Security Operations', weight: 28, color: '#EF4444' },
  { id: 5, title: 'Security Program Management & Oversight', weight: 20, color: '#F59E0B' },
];

// CompTIA Security+ SY0-801 exam objectives, document version 2.0.
export const SECURITY_PLUS_801_DOMAINS = [
  { id: 1, title: 'General Security Concepts', weight: 16, color: '#3B82F6' },
  { id: 2, title: 'Threats, Vulnerabilities & Attacks', weight: 24, color: '#F43F5E' },
  { id: 3, title: 'Security Architecture', weight: 19, color: '#A855F7' },
  { id: 4, title: 'Security Operations', weight: 27, color: '#EF4444' },
  { id: 5, title: 'Security Program Management & Oversight', weight: 14, color: '#F59E0B' },
];


// AWS Certified Solutions Architect – Associate (SAA-C03) exam guide.
export const SAA_DOMAINS = [
  { id: 1, title: 'Design Secure Architectures', weight: 30, color: '#3B82F6' },
  { id: 2, title: 'Design Resilient Architectures', weight: 26, color: '#22C55E' },
  { id: 3, title: 'Design High-Performing Architectures', weight: 24, color: '#A855F7' },
  { id: 4, title: 'Design Cost-Optimized Architectures', weight: 20, color: '#F59E0B' },
];

// CompTIA CySA+ V4 (CS0-004, launched 23 June 2026) exam objectives summary.
// CS0-003 used the same four domains at 33/30/20/17 and retires (English) on
// 22 December 2026: https://www.comptia.org/en-us/certifications/cybersecurity-analyst/v4/
export const CYSA_DOMAINS = [
  { id: 1, title: 'Security Operations', weight: 34, color: '#8B5CF6' },
  { id: 2, title: 'Vulnerability Management', weight: 26, color: '#F59E0B' },
  { id: 3, title: 'Incident Response and Management', weight: 24, color: '#EF4444' },
  { id: 4, title: 'Reporting and Communication', weight: 16, color: '#3B82F6' },
];

// AWS Certified Security – Specialty (SCS-C03) exam guide (replaced SCS-C02 in
// December 2025): https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html
export const AWS_SECURITY_DOMAINS = [
  { id: 1, title: 'Detection', weight: 16, color: '#EF4444' },
  { id: 2, title: 'Incident Response', weight: 14, color: '#F59E0B' },
  { id: 3, title: 'Infrastructure Security', weight: 18, color: '#3B82F6' },
  { id: 4, title: 'Identity and Access Management', weight: 20, color: '#14B8A6' },
  { id: 5, title: 'Data Protection', weight: 18, color: '#A855F7' },
  { id: 6, title: 'Security Foundations and Governance', weight: 14, color: '#6366F1' },
];

// The "best of" community path to CISSP: fundamentals -> CompTIA core -> hands-on
// defence -> cloud -> AI -> the managerial CISSP mindset. Each step names the track
// tiers that prepare you for it and the free-to-sit or common certification milestone.
export const ROADMAP = [
  {
    step: 1,
    title: 'Foundations',
    desc: 'Start with what computers are and how they work, then learn to script and how packets move. Everything later assumes all three.',
    milestone: 'ISC2 Certified in Cybersecurity (CC): free training and exam voucher',
    tiers: [['intro-it', 'beginner'], ['intro-it', 'intermediate'], ['intro-it', 'advanced'], ['python', 'beginner'], ['network', 'beginner']],
    months: '1-2',
  },
  {
    step: 2,
    title: 'Network+',
    desc: 'Subnetting, routing, switching, wireless, and structured troubleshooting.',
    milestone: 'CompTIA Network+ (N10-009)',
    tiers: [['network', 'intermediate'], ['network', 'advanced'], ['python', 'intermediate']],
    months: '2-3',
  },
  {
    step: 3,
    title: 'Security+',
    desc: 'The vocabulary of security: threats, controls, crypto, IAM, and governance.',
    milestone: 'CompTIA Security+ (SY0-701, retires 11 June 2027)',
    tiers: [['security', 'beginner'], ['security', 'intermediate'], ['security', 'advanced']],
    months: '2-3',
  },
  {
    step: 4,
    title: 'Hands-on Cybersecurity',
    desc: 'Blue team and red team practice: SOC work, detection, web attacks, and IR.',
    milestone: 'CompTIA CySA+ or PenTest+, plus TryHackMe / PortSwigger labs',
    tiers: [['cyber', 'beginner'], ['cyber', 'intermediate'], ['cyber', 'advanced'], ['python', 'advanced']],
    months: '3-4',
  },
  {
    step: 5,
    title: 'Cloud Security',
    desc: 'Shared responsibility, IAM, VPC design, containers, and cloud-native defence.',
    milestone: 'AWS Cloud Practitioner -> Solutions Architect Associate; ISC2 CCSP later',
    tiers: [['cloud', 'beginner'], ['cloud', 'intermediate'], ['cloud', 'advanced']],
    months: '3-4',
  },
  {
    step: 6,
    title: 'AI Engineering & AI Security',
    desc: 'Build with ML and LLMs, then secure them: prompt injection, RAG, and AI governance.',
    milestone: 'AWS Certified AI Practitioner; NIST AI RMF and OWASP LLM Top 10 fluency',
    tiers: [['ai', 'beginner'], ['ai', 'intermediate'], ['ai', 'advanced']],
    months: '2-3',
  },
  {
    step: 7,
    title: 'CISSP',
    desc: 'Think like a manager: risk, governance, and design across all 8 domains.',
    milestone: 'ISC2 CISSP (5 years paid experience in 2+ domains, or Associate of ISC2)',
    tiers: [['cissp', 'beginner'], ['cissp', 'intermediate'], ['cissp', 'advanced']],
    months: '3-6',
  },
];

// Free resources used to build and extend the decks. Every deck cites some of these.
export const RESOURCES = {
  // Python
  'py-tutorial': { title: 'The Python Tutorial (official docs)', url: 'https://docs.python.org/3/tutorial/' },
  'cs50p': { title: "Harvard CS50's Introduction to Programming with Python", url: 'https://cs50.harvard.edu/python/' },
  'py4e': { title: 'Python for Everybody (Dr. Chuck)', url: 'https://www.py4e.com/' },
  'automate': { title: 'Automate the Boring Stuff with Python', url: 'https://automatetheboringstuff.com/' },
  'exercism-py': { title: 'Exercism Python track', url: 'https://exercism.org/tracks/python' },
  'realpython': { title: 'Real Python tutorials', url: 'https://realpython.com/' },
  'pep8': { title: 'PEP 8: Style Guide for Python Code', url: 'https://peps.python.org/pep-0008/' },
  // IT Fundamentals
  'comptia-itf': { title: 'CompTIA IT Fundamentals (ITF+) exam objectives', url: 'https://www.comptia.org/certifications/it-fundamentals' },
  // Networking
  'messer-net': { title: 'Professor Messer N10-009 Network+ course', url: 'https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/' },
  'comptia-net': { title: 'CompTIA Network+ exam objectives', url: 'https://www.comptia.org/certifications/network' },
  'netacad': { title: 'Cisco Networking Academy free courses', url: 'https://www.netacad.com/' },
  'jitl': { title: "Jeremy's IT Lab free CCNA course", url: 'https://www.youtube.com/@JeremysITLab' },
  'practical-net': { title: 'Practical Networking', url: 'https://www.practicalnetworking.net/' },
  'wireshark': { title: 'Wireshark User’s Guide', url: 'https://www.wireshark.org/docs/wsug_html_chunked/' },
  // Security+
  'messer-sec': { title: 'Professor Messer SY0-701 Security+ course', url: 'https://www.professormesser.com/security-plus/sy0-701/sy0-701-video/sy0-701-comptia-security-plus-course/' },
  'comptia-sec': { title: 'CompTIA Security+ exam objectives', url: 'https://www.comptia.org/certifications/security' },
  'isc2-cc': { title: 'ISC2 Certified in Cybersecurity (free course + exam)', url: 'https://www.isc2.org/certifications/cc' },
  'nist-glossary': { title: 'NIST CSRC Glossary', url: 'https://csrc.nist.gov/glossary' },
  'nist-csf': { title: 'NIST Cybersecurity Framework 2.0', url: 'https://www.nist.gov/cyberframework' },
  // Cybersecurity
  'tryhackme': { title: 'TryHackMe (free rooms and paths)', url: 'https://tryhackme.com/' },
  'portswigger': { title: 'PortSwigger Web Security Academy', url: 'https://portswigger.net/web-security' },
  'owasp-top10': { title: 'OWASP Top 10', url: 'https://owasp.org/Top10/' },
  'mitre-attack': { title: 'MITRE ATT&CK', url: 'https://attack.mitre.org/' },
  'overthewire': { title: 'OverTheWire: Bandit wargame', url: 'https://overthewire.org/wargames/bandit/' },
  'cisa-kev': { title: 'CISA Known Exploited Vulnerabilities catalog', url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' },
  'nist-ir': { title: 'NIST SP 800-61 Incident Response', url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final' },
  'cyberlab': { title: 'CyberSecurity_Lab — blue-team detection training labs (GitHub)', url: 'https://github.com/spencerawlson/CyberSecurity_Lab' },
  'spencerlab': { title: 'SpencerLab — security write-ups & lab guides', url: 'https://spencerlab.tech' },
  // Cloud
  'aws-ccp': { title: 'AWS Skill Builder: Cloud Practitioner Essentials', url: 'https://skillbuilder.aws/' },
  'az-900': { title: 'Microsoft Learn: Azure Fundamentals (AZ-900)', url: 'https://learn.microsoft.com/en-us/training/courses/az-900t00' },
  'gcp-skills': { title: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google/' },
  'aws-wa': { title: 'AWS Well-Architected Framework', url: 'https://aws.amazon.com/architecture/well-architected/' },
  'nist-800-145': { title: 'NIST SP 800-145: Definition of Cloud Computing', url: 'https://csrc.nist.gov/pubs/sp/800/145/final' },
  'csa': { title: 'Cloud Security Alliance research', url: 'https://cloudsecurityalliance.org/research' },
  'k8s-docs': { title: 'Kubernetes documentation & tutorials', url: 'https://kubernetes.io/docs/tutorials/' },
  // AI engineering
  'google-mlcc': { title: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
  'fastai': { title: 'fast.ai Practical Deep Learning', url: 'https://course.fast.ai/' },
  'hf-learn': { title: 'Hugging Face Learn (LLM, agents courses)', url: 'https://huggingface.co/learn' },
  'karpathy': { title: 'Andrej Karpathy: Neural Networks Zero to Hero', url: 'https://karpathy.ai/zero-to-hero.html' },
  'dlai': { title: 'DeepLearning.AI short courses', url: 'https://www.deeplearning.ai/short-courses/' },
  'claude-docs': { title: 'Claude developer documentation', url: 'https://docs.claude.com/' },
  'owasp-llm': { title: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/' },
  'nist-ai-rmf': { title: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
  // CISSP
  'cissp-outline': { title: 'ISC2 CISSP exam outline', url: 'https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline' },
  // Registered 2026-11-16 (educational audit): these ids were already cited by
  // decks but missing here, so the sources never rendered. URLs checked live
  // (ISO's page blocks scripted requests; it is the canonical standard page).
  'nist-sp800-30': { title: 'NIST SP 800-30 Rev. 1 — Guide for Conducting Risk Assessments', url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final' },
  'nist-sp800-34': { title: 'NIST SP 800-34 Rev. 1 — Contingency Planning Guide for Federal Information Systems', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final' },
  'nist-sp800-52': { title: 'NIST SP 800-52 Rev. 2 — Guidelines for TLS Implementations', url: 'https://csrc.nist.gov/pubs/sp/800/52/r2/final' },
  'nist-sp800-53': { title: 'NIST SP 800-53 Rev. 5 — Security and Privacy Controls', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
  'nist-sp800-210': { title: 'NIST SP 800-210 — General Access Control Guidance for Cloud Systems', url: 'https://csrc.nist.gov/pubs/sp/800/210/final' },
  'iso27001': { title: 'ISO/IEC 27001 — Information security management systems', url: 'https://www.iso.org/standard/27001' },
  'aws-saa': { title: 'AWS Certified Solutions Architect – Associate (exam page)', url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
  'aws-scs': { title: 'AWS Certified Security – Specialty (exam page)', url: 'https://aws.amazon.com/certification/certified-security-specialty/' },
  'comptia-cysa': { title: 'CompTIA CySA+ (exam page)', url: 'https://www.comptia.org/certifications/cybersecurity-analyst' },
  'isc2-ethics': { title: 'ISC2 Code of Ethics', url: 'https://www.isc2.org/ethics' },
  'nist-800-53': { title: 'NIST SP 800-53 security controls', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
  'nist-rmf': { title: 'NIST Risk Management Framework (SP 800-37)', url: 'https://csrc.nist.gov/projects/risk-management' },
  'destcert': { title: 'Destination Certification CISSP MindMaps (free videos + PDF)', url: 'https://destcert.com/cissp-mindmaps/' },
  'zerger': { title: 'Inside Cloud and Security: CISSP Exam Cram (free videos)', url: 'https://www.youtube.com/results?search_query=Inside+Cloud+and+Security+CISSP+Exam+Cram' },
  // Linux
  'linuxjourney': { title: 'Linux Journey (free interactive lessons)', url: 'https://linuxjourney.com/' },
  'tldr': { title: 'tldr-pages: community command examples', url: 'https://tldr.sh/' },
  'explainshell': { title: 'explainshell: dissect any command line', url: 'https://explainshell.com/' },
  'comptia-linux': { title: 'CompTIA Linux+ exam objectives', url: 'https://www.comptia.org/certifications/linux' },
  // Terraform
  'tf-docs': { title: 'Terraform documentation (HashiCorp)', url: 'https://developer.hashicorp.com/terraform/docs' },
  'tf-tutorials': { title: 'HashiCorp Terraform tutorials', url: 'https://developer.hashicorp.com/terraform/tutorials' },
  'tf-registry': { title: 'Terraform Registry (providers & modules)', url: 'https://registry.terraform.io/' },
  'tf-up-running': { title: 'Terraform: Up & Running (Gruntwork, sample chapters)', url: 'https://www.terraformupandrunning.com/' },
  'tf-associate': { title: 'HashiCorp Certified: Terraform Associate (study guide)', url: 'https://developer.hashicorp.com/terraform/tutorials/certification-003' },
  // C++
  'learncpp': { title: 'LearnCpp.com (free, modern C++ tutorials)', url: 'https://www.learncpp.com/' },
  'cpp-ref': { title: 'cppreference.com (the standard-library reference)', url: 'https://en.cppreference.com/' },
  'cpp-core': { title: 'C++ Core Guidelines (Stroustrup & Sutter)', url: 'https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines' },
  'cpp-tour': { title: 'A Tour of C++ / isocpp.org "Get Started"', url: 'https://isocpp.org/get-started' },
  // Go
  'go-tour': { title: 'A Tour of Go (interactive, official)', url: 'https://go.dev/tour/' },
  'go-docs': { title: 'Go documentation & package reference', url: 'https://go.dev/doc/' },
  'effective-go': { title: 'Effective Go (idiomatic style guide)', url: 'https://go.dev/doc/effective_go' },
  'go-by-example': { title: 'Go by Example (annotated programs)', url: 'https://gobyexample.com/' },
  // Rust
  'rust-book': { title: 'The Rust Programming Language ("the book")', url: 'https://doc.rust-lang.org/book/' },
  'rust-by-example': { title: 'Rust by Example (runnable snippets)', url: 'https://doc.rust-lang.org/rust-by-example/' },
  // SQL
  'sqlbolt': { title: 'SQLBolt (interactive SQL lessons)', url: 'https://sqlbolt.com/' },
  'mode-sql': { title: 'Mode SQL Tutorial (basic → advanced)', url: 'https://mode.com/sql-tutorial/' },
  'pgexercises': { title: 'PostgreSQL Exercises (hands-on practice)', url: 'https://pgexercises.com/' },
  'w3-sql': { title: 'W3Schools SQL Tutorial & reference', url: 'https://www.w3schools.com/sql/' },
  'use-the-index': { title: 'Use The Index, Luke! (SQL indexing & performance)', url: 'https://use-the-index-luke.com/' },
  // Docker
  'docker-docs': { title: 'Docker documentation', url: 'https://docs.docker.com/' },
  'docker-get-started': { title: 'Docker "Get Started" guide', url: 'https://docs.docker.com/get-started/' },
  'docker-curriculum': { title: 'Docker Curriculum (hands-on tutorial)', url: 'https://docker-curriculum.com/' },
  'play-with-docker': { title: 'Play with Docker (free in-browser labs)', url: 'https://labs.play-with-docker.com/' },
  // Kubernetes
  'k8s-docs': { title: 'Kubernetes documentation', url: 'https://kubernetes.io/docs/home/' },
  'k8s-basics': { title: 'Kubernetes Basics (interactive tutorial)', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
  'kube-by-example': { title: 'Kube by Example (hands-on learning)', url: 'https://kubebyexample.com/' },
  // Git
  'git-scm': { title: 'Pro Git (the official Git book, free online)', url: 'https://git-scm.com/book' },
  'learn-git-branching': { title: 'Learn Git Branching (interactive visual tutorial)', url: 'https://learngitbranching.js.org/' },
  'github-skills': { title: 'GitHub Skills (hands-on courses)', url: 'https://skills.github.com/' },
  'oh-shit-git': { title: 'Dangit, Git!? — recovering from common mistakes', url: 'https://dangitgit.com/' },
  'rfc1812': { title: 'RFC 1812 — Requirements for IP Version 4 Routers', url: 'https://www.rfc-editor.org/rfc/rfc1812' },
  'rfc2453': { title: 'RFC 2453 — RIP Version 2', url: 'https://www.rfc-editor.org/rfc/rfc2453' },
  'rfc2328': { title: 'RFC 2328 — OSPF Version 2', url: 'https://www.rfc-editor.org/rfc/rfc2328' },
  'rfc7868': { title: 'RFC 7868 — Cisco Enhanced Interior Gateway Routing Protocol (EIGRP)', url: 'https://www.rfc-editor.org/rfc/rfc7868' },
  'rfc1195': { title: 'RFC 1195 — Use of OSI IS-IS for Routing in TCP/IP and Dual Environments', url: 'https://www.rfc-editor.org/rfc/rfc1195' },
  'rfc4271': { title: 'RFC 4271 — A Border Gateway Protocol 4 (BGP-4)', url: 'https://www.rfc-editor.org/rfc/rfc4271' },
  'rfc7454': { title: 'RFC 7454 — BGP Operations and Security', url: 'https://www.rfc-editor.org/rfc/rfc7454' },
  'rfc6811': { title: 'RFC 6811 — BGP Prefix Origin Validation (RPKI)', url: 'https://www.rfc-editor.org/rfc/rfc6811' },
  'manrs': { title: 'MANRS — Mutually Agreed Norms for Routing Security', url: 'https://manrs.org/' },
  'nist-sp800-207': { title: 'NIST SP 800-207 — Zero Trust Architecture', url: 'https://csrc.nist.gov/pubs/sp/800/207/final' },
  'nist-sp800-161': { title: 'NIST SP 800-161 Rev. 1 — Cybersecurity Supply Chain Risk Management', url: 'https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final' },
  'nist-sp800-57': { title: 'NIST SP 800-57 Part 1 Rev. 5 — Recommendation for Key Management', url: 'https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final' },
};
