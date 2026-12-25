"""CISSP Exam Cram Kit content (EN / fr-FR / ES) - pure data, no side effects.

The paid one-time-download kit for Road to CISSP, rendered to PDF
server-side behind the purchase gate (the renderer is coded against the
schema below; this module only holds the words).

Schema:
    CONTENT_VERSION = "1.0"
    KIT_CONTENT = {"en": {...}, "fr": {...}, "es": {...}}
    Each language: {"title", "subtitle", "sections": [...]} with the same
    12 section ids in the same order in every language.
    Blocks: paragraph / bullets / table / checklist / flashcards, shaped
    exactly as the renderer expects (table col_widths sum to 1.0 or None).

Sources and derivation:
    - Objective checklist: the 62 objective ids and short EN titles come
      from the objective map in src/data/academy/cisspPhase2.js (short
      paraphrases of the ISC2 outline effective 15 April 2024, already in
      this repo; no outline text beyond ids/short titles is reproduced).
      FR/ES domain titles reuse the existing deck titles in
      src/data/academy/i18n/cissp.fr.js / cissp.es.js. The diagnostic i18n
      files hold questions only, so FR/ES objective titles and every
      "you can explain..." self-test prompt were translated/written for
      this kit.
    - Flashcards: the 64 terms and definitions are taken from
      src/data/cisspGlossary.js (EN/fr-FR/ES), extracted programmatically
      and normalised to WinAnsi-safe punctuation (curly apostrophes and
      em dashes become straight quotes and hyphens).
    - Everything else (cheat sheets, plans, traps, mnemonics) is original
      wording written for this kit. Ports, formulas and model names are
      facts; protocol names, commands and acronyms stay in English in
      every language. No pass, job or readiness guarantee appears anywhere,
      and no price is printed, so a price change cannot stale the PDF.

Public-repo tradeoff (accepted, Spencer, Dec 25 2026): this repo is
public, so the kit text is readable here. The underlying facts are
already public in the repo (objective map, glossary); what the buyer pays
for is the packaging - curated, translated, print-ready PDFs generated
server-side behind the purchase gate - not secrecy of the facts.
"""

CONTENT_VERSION = "1.0"

KIT_CONTENT = {'en': {'title': 'CISSP Exam Cram Kit',
        'subtitle': 'One-time download - EN / FR / ES - Road to CISSP',
        'sections': [{'id': 'how-to-use',
                      'title': 'How to use this kit',
                      'intro': 'A short, printable companion for the final stretch - not a course '
                               'and not a promise. It works best after you have studied the '
                               'material once and need to find, fast, what is still shaky.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Start with evidence, not with page one. Take the free '
                                          '62-question diagnostic at '
                                          'road2cissp.com/academy/cissp/diagnostic - one question '
                                          'per official objective - and note which domains come '
                                          'back weakest. Then work the objective checklist in this '
                                          'kit for those domains first, and use the cheat sheets '
                                          'to repair the specific facts you missed.'},
                                 {'type': 'bullets',
                                  'items': ['7-day plan: for a final review when the exam is close '
                                            'and the material is already familiar. It revisits '
                                            'every domain, heaviest first, and protects the last '
                                            '48 hours.',
                                            '30-day plan: for a structured month when you still '
                                            'have real gaps. It spreads the domains by exam weight '
                                            'and builds in judgment-question practice and rest.',
                                            'Either way, tick checklist items only when you can '
                                            'explain them out loud. A tick you cannot defend is '
                                            'worse than an honest blank, because it hides exactly '
                                            'what to study next.',
                                            'Print the flashcards double-sided, or cut the pages '
                                            'into cards. Say the definition before you flip; the '
                                            'effort of recalling is where the learning happens.']},
                                 {'type': 'paragraph',
                                  'text': 'Nothing in this kit guarantees a result. It organises '
                                          'revision so your remaining hours go to your weakest '
                                          'objectives instead of your favourite topics. Pair it '
                                          'with timed practice questions and the Road to CISSP '
                                          'lessons and labs for anything the checklist exposes.'}]},
                     {'id': 'objective-checklist',
                      'title': 'The 62-objective checklist',
                      'intro': 'Tick an objective only when you can say the prompt out loud, '
                               'without notes, and give an example. Anything you hesitate on goes '
                               'back into your study plan - that hesitation is the useful signal, '
                               'not the tick.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Domain 1 - Security and Risk Management (16% of the '
                                          'exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '1.1 - Professional ethics',
                                             'detail': 'You can explain why protecting people and '
                                                       'the public outranks protecting systems or '
                                                       'an employer.'},
                                            {'label': '1.2 - Security concepts: the five pillars',
                                             'detail': 'You can explain confidentiality, '
                                                       'integrity, availability, authenticity and '
                                                       'non-repudiation with one example each.'},
                                            {'label': '1.3 - Security governance principles',
                                             'detail': 'You can explain why senior management owns '
                                                       'security outcomes and how governance '
                                                       'aligns security with business goals.'},
                                            {'label': '1.4 - Legal, regulatory and privacy issues',
                                             'detail': 'You can explain the difference between '
                                                       'criminal, civil and administrative law, '
                                                       'and name common privacy duties.'},
                                            {'label': '1.5 - Investigation types and requirements',
                                             'detail': 'You can explain how administrative, '
                                                       'criminal, civil and regulatory '
                                                       'investigations differ in evidence '
                                                       'standard.'},
                                            {'label': '1.6 - Policy, standards, procedures and '
                                                      'guidelines',
                                             'detail': 'You can explain which of these documents '
                                                       'is mandatory, which is a recommendation, '
                                                       'and who approves each.'},
                                            {'label': '1.7 - Business continuity requirements and '
                                                      'BIA',
                                             'detail': 'You can explain how a BIA ranks processes '
                                                       'and sets MTD, RTO and RPO before any '
                                                       'recovery plan is written.'},
                                            {'label': '1.8 - Personnel security policies and '
                                                      'procedures',
                                             'detail': 'You can explain screening, onboarding, '
                                                       'role change and termination controls, '
                                                       'including why access ends first.'},
                                            {'label': '1.9 - Risk management concepts',
                                             'detail': 'You can explain threat, vulnerability, '
                                                       'impact, likelihood, residual risk and the '
                                                       'four risk responses.'},
                                            {'label': '1.10 - Threat modelling concepts and '
                                                      'methods',
                                             'detail': 'You can explain STRIDE and attack trees, '
                                                       'and when modelling happens in a project '
                                                       'lifecycle.'},
                                            {'label': '1.11 - Supply chain risk management (SCRM)',
                                             'detail': 'You can explain why supplier risk is '
                                                       'assessed before purchase and monitored '
                                                       'after it, not checked once.'},
                                            {'label': '1.12 - Security awareness, education and '
                                                      'training',
                                             'detail': 'You can explain the difference between '
                                                       'awareness, training and education, and how '
                                                       'each is measured.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 2 - Asset Security (10% of the exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '2.1 - Identify and classify information and '
                                                      'assets',
                                             'detail': 'You can explain who classifies data, who '
                                                       'owns the decision, and why classification '
                                                       'drives every later control.'},
                                            {'label': '2.2 - Information and asset handling '
                                                      'requirements',
                                             'detail': 'You can explain labelling, storage, '
                                                       'transport and sharing rules that follow '
                                                       'from a classification level.'},
                                            {'label': '2.3 - Provision information and assets '
                                                      'securely',
                                             'detail': 'You can explain secure provisioning for '
                                                       'accounts, devices and data access, '
                                                       'including least-privilege defaults.'},
                                            {'label': '2.4 - Data lifecycle management',
                                             'detail': 'You can explain create, store, use, share, '
                                                       'archive and destroy, and which control '
                                                       'matters most at each stage.'},
                                            {'label': '2.5 - Asset retention: end of life and end '
                                                      'of support',
                                             'detail': 'You can explain retention schedules, legal '
                                                       'hold, and the risk of running unsupported '
                                                       'systems.'},
                                            {'label': '2.6 - Data security controls and compliance',
                                             'detail': 'You can explain encryption at rest, in '
                                                       'transit and in use, plus DLP, masking, '
                                                       'tokenisation and rights management.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 3 - Security Architecture and Engineering (13% '
                                          'of the exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '3.1 - Secure design principles',
                                             'detail': 'You can explain least privilege, defence '
                                                       'in depth, fail secure, separation of '
                                                       'duties and zero trust as design choices.'},
                                            {'label': '3.2 - Security models',
                                             'detail': 'You can explain Bell-LaPadula, Biba, '
                                                       'Clark-Wilson and Brewer-Nash by what each '
                                                       'one protects.'},
                                            {'label': '3.3 - Select controls from system security '
                                                      'requirements',
                                             'detail': 'You can explain how requirements, not '
                                                       'product features, decide which controls '
                                                       'get selected.'},
                                            {'label': '3.4 - Security capabilities of information '
                                                      'systems',
                                             'detail': 'You can explain memory protection, TPM, '
                                                       'secure enclaves, virtualisation and '
                                                       'trusted computing base in plain terms.'},
                                            {'label': '3.5 - Architecture, design and solution '
                                                      'vulnerabilities',
                                             'detail': 'You can explain common weaknesses in '
                                                       'clients, servers, databases, cloud, IoT, '
                                                       'ICS and embedded systems.'},
                                            {'label': '3.6 - Cryptographic solutions',
                                             'detail': 'You can explain when to use symmetric, '
                                                       'asymmetric, hashing and digital '
                                                       'signatures, and how PKI ties them '
                                                       'together.'},
                                            {'label': '3.7 - Cryptanalytic attack methods',
                                             'detail': 'You can explain brute force, dictionary, '
                                                       'rainbow table, birthday, side-channel and '
                                                       'downgrade attacks.'},
                                            {'label': '3.8 - Site and facility design principles',
                                             'detail': 'You can explain CPTED, layered perimeters '
                                                       'and why site choice is a security '
                                                       'decision, not only a real-estate one.'},
                                            {'label': '3.9 - Site and facility security controls',
                                             'detail': 'You can explain power, HVAC, fire '
                                                       'suppression, locks, mantraps and '
                                                       'monitoring as one physical control set.'},
                                            {'label': '3.10 - Information system lifecycle',
                                             'detail': 'You can explain initiation, development, '
                                                       'implementation, operations and disposal, '
                                                       'with security tasks in each phase.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 4 - Communication and Network Security (13% of '
                                          'the exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '4.1 - Secure network architecture design',
                                             'detail': 'You can explain OSI and TCP/IP, '
                                                       'segmentation, DMZ design and where each '
                                                       'control sits in the stack.'},
                                            {'label': '4.2 - Secure network components',
                                             'detail': 'You can explain firewalls, proxies, load '
                                                       'balancers, NAC, IDS/IPS and how each '
                                                       'differs from the others.'},
                                            {'label': '4.3 - Secure communication channels',
                                             'detail': 'You can explain TLS, IPsec, VPN types, '
                                                       'email authentication and voice/video '
                                                       'channel risks.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 5 - Identity and Access Management (13% of the '
                                          'exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '5.1 - Control physical and logical access '
                                                      'to assets',
                                             'detail': 'You can explain how physical and logical '
                                                       'access controls reinforce each other '
                                                       'instead of substituting.'},
                                            {'label': '5.2 - Identification and authentication '
                                                      'strategy',
                                             'detail': 'You can explain identification vs '
                                                       'authentication vs authorisation, and the '
                                                       'three factor types.'},
                                            {'label': '5.3 - Federated identity with third-party '
                                                      'services',
                                             'detail': 'You can explain SAML, OAuth 2.0 and OpenID '
                                                       'Connect by the job each one actually '
                                                       'does.'},
                                            {'label': '5.4 - Authorisation mechanisms',
                                             'detail': 'You can explain DAC, MAC, RBAC, ABAC and '
                                                       'rule-based access, and pick the right one '
                                                       'for a scenario.'},
                                            {'label': '5.5 - Identity and access provisioning '
                                                      'lifecycle',
                                             'detail': 'You can explain joiner, mover and leaver '
                                                       'processes, access reviews and why orphan '
                                                       'accounts are a finding.'},
                                            {'label': '5.6 - Authentication systems',
                                             'detail': 'You can explain Kerberos, RADIUS, TACACS+, '
                                                       'certificates, biometrics errors and '
                                                       'credential management.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 6 - Security Assessment and Testing (12% of the '
                                          'exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '6.1 - Assessment, test and audit strategies',
                                             'detail': 'You can explain vulnerability assessment '
                                                       'vs penetration test vs audit, and what '
                                                       'each can and cannot prove.'},
                                            {'label': '6.2 - Security control testing',
                                             'detail': "You can explain how to test a control's "
                                                       'design and its operating effectiveness '
                                                       'over time.'},
                                            {'label': '6.3 - Collect security process data',
                                             'detail': 'You can explain account reviews, log '
                                                       'review, metrics and KPIs as evidence, not '
                                                       'paperwork.'},
                                            {'label': '6.4 - Analyse test output and report',
                                             'detail': 'You can explain false positives, exception '
                                                       'handling and how findings become a tracked '
                                                       'action plan.'},
                                            {'label': '6.5 - Security audits',
                                             'detail': 'You can explain internal vs external '
                                                       'audits, SOC reports and why auditor '
                                                       'independence matters.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 7 - Security Operations (13% of the exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '7.1 - Investigations: evidence and '
                                                      'forensics',
                                             'detail': 'You can explain order of volatility, chain '
                                                       'of custody and why you image before you '
                                                       'analyse.'},
                                            {'label': '7.2 - Logging and monitoring',
                                             'detail': 'You can explain log sources, SIEM '
                                                       'correlation, alert tuning and protecting '
                                                       'logs from the attacker.'},
                                            {'label': '7.3 - Configuration management',
                                             'detail': 'You can explain baselines, gold images, '
                                                       'drift detection and why undocumented '
                                                       'change is an incident risk.'},
                                            {'label': '7.4 - Foundational security operations '
                                                      'concepts',
                                             'detail': 'You can explain need-to-know, least '
                                                       'privilege, separation of duties, job '
                                                       'rotation and mandatory vacation in '
                                                       'operations.'},
                                            {'label': '7.5 - Resource protection',
                                             'detail': 'You can explain media handling, asset '
                                                       'inventory, and protecting hardware, '
                                                       'software and data in daily operations.'},
                                            {'label': '7.6 - Incident management',
                                             'detail': 'You can explain preparation, detection, '
                                                       'analysis, containment, eradication, '
                                                       'recovery and lessons learned, in order.'},
                                            {'label': '7.7 - Detection and preventative measures',
                                             'detail': 'You can explain IDS vs IPS, honeypots, '
                                                       'anti-malware, sandboxing and allowlisting '
                                                       'by their placement and action.'},
                                            {'label': '7.8 - Patch and vulnerability management',
                                             'detail': 'You can explain prioritising by '
                                                       'exploitability and exposure, testing '
                                                       'patches, and handling what cannot be '
                                                       'patched.'},
                                            {'label': '7.9 - Change management',
                                             'detail': 'You can explain request, impact analysis, '
                                                       'approval, testing, rollback and the '
                                                       'emergency change path.'},
                                            {'label': '7.10 - Recovery strategies',
                                             'detail': 'You can explain backup types, RAID, '
                                                       'clustering, and hot, warm and cold sites '
                                                       'by cost and speed.'},
                                            {'label': '7.11 - Disaster recovery processes',
                                             'detail': 'You can explain DR plan activation, roles, '
                                                       'communications and the order systems come '
                                                       'back in.'},
                                            {'label': '7.12 - Test disaster recovery plans',
                                             'detail': 'You can explain tabletop, walkthrough, '
                                                       'simulation, parallel and full-interruption '
                                                       'tests by risk and realism.'},
                                            {'label': '7.13 - Business continuity planning and '
                                                      'exercises',
                                             'detail': 'You can explain how BCP keeps the business '
                                                       'running while DR restores the technology '
                                                       'underneath it.'},
                                            {'label': '7.14 - Physical security',
                                             'detail': 'You can explain perimeter, building, floor '
                                                       'and room controls, and how they layer with '
                                                       'logical controls.'},
                                            {'label': '7.15 - Personnel safety and security',
                                             'detail': 'You can explain duress alarms, travel '
                                                       'safety, emergency procedures and why '
                                                       'people safety beats asset protection.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domain 8 - Software Development Security (10% of the '
                                          'exam)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '8.1 - Security in the software development '
                                                      'lifecycle',
                                             'detail': 'You can explain security tasks in '
                                                       'requirements, design, coding, testing, '
                                                       'release and maintenance phases.'},
                                            {'label': '8.2 - Security controls in development '
                                                      'ecosystems',
                                             'detail': 'You can explain environment segregation, '
                                                       'code repositories, CI/CD pipeline security '
                                                       'and secrets handling.'},
                                            {'label': '8.3 - Assess software security '
                                                      'effectiveness',
                                             'detail': 'You can explain SAST, DAST, SCA, fuzzing '
                                                       'and code review, and what each one '
                                                       'misses.'},
                                            {'label': '8.4 - Security impact of acquired software',
                                             'detail': 'You can explain evaluating COTS, open '
                                                       'source and SaaS, including SBOM and '
                                                       'licence risk.'},
                                            {'label': '8.5 - Secure coding guidelines and '
                                                      'standards',
                                             'detail': 'You can explain input validation, output '
                                                       'encoding, parameterised queries and safe '
                                                       'error handling.'}]}]},
                     {'id': 'cheat-ports',
                      'title': 'Cheat sheet: ports and protocols',
                      'intro': 'Protocol names and numbers are the same in every language. Learn '
                               'the secure replacement next to each legacy protocol - that pairing '
                               'is what the exam tests.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Port', 'Protocol', 'Use / exam trap'],
                                  'rows': [['20/21',
                                            'FTP',
                                            'File transfer; 21 is control, 20 is active-mode data. '
                                            'Cleartext - replace with SFTP (22) or FTPS.'],
                                           ['22',
                                            'SSH / SFTP / SCP',
                                            'Secure shell and file transfer. The secure answer to '
                                            'Telnet and FTP questions.'],
                                           ['23',
                                            'Telnet',
                                            'Cleartext remote login. If an option offers Telnet '
                                            'for administration, it is almost always wrong.'],
                                           ['25',
                                            'SMTP',
                                            'Mail transfer between servers. 587 is authenticated '
                                            'submission; 465 is implicit TLS.'],
                                           ['53',
                                            'DNS',
                                            'Name resolution, UDP for queries, TCP for zone '
                                            'transfers and large answers. DNSSEC signs answers.'],
                                           ['67/68',
                                            'DHCP',
                                            'Address assignment; server 67, client 68. Rogue DHCP '
                                            'and starvation are the classic attacks.'],
                                           ['69',
                                            'TFTP',
                                            'Trivial file transfer, UDP, no authentication. Fine '
                                            'for boot images on a closed network, nowhere else.'],
                                           ['80',
                                            'HTTP',
                                            'Cleartext web. Redirect to HTTPS; never send '
                                            'credentials or session cookies over it.'],
                                           ['88',
                                            'Kerberos',
                                            'Ticket-based authentication. Needs synchronised '
                                            'clocks - time skew breaks it.'],
                                           ['110',
                                            'POP3',
                                            'Mail retrieval, cleartext. Secure form is POP3S on '
                                            '995.'],
                                           ['123',
                                            'NTP',
                                            'Time synchronisation. Small protocol, big blast '
                                            'radius: logs, Kerberos and certificates depend on '
                                            'it.'],
                                           ['143',
                                            'IMAP',
                                            'Mail access with server-side folders, cleartext. '
                                            'Secure form is IMAPS on 993.'],
                                           ['161/162',
                                            'SNMP',
                                            '161 polls agents, 162 receives traps. v1/v2c '
                                            'community strings are cleartext; use v3.'],
                                           ['389',
                                            'LDAP',
                                            'Directory queries, cleartext. Secure form is LDAPS on '
                                            '636.'],
                                           ['443',
                                            'HTTPS',
                                            'HTTP over TLS. The default answer for protecting web '
                                            'traffic in transit.'],
                                           ['445',
                                            'SMB',
                                            'Windows file sharing. Block at the perimeter; lateral '
                                            'movement loves this port.'],
                                           ['514',
                                            'Syslog',
                                            'Log forwarding, traditionally UDP. Protect the '
                                            'channel and the collector, or logs can be forged.'],
                                           ['636',
                                            'LDAPS',
                                            'LDAP over TLS. Directory traffic carries credentials '
                                            '- it must not travel in clear.'],
                                           ['993', 'IMAPS', 'IMAP over TLS.'],
                                           ['995', 'POP3S', 'POP3 over TLS.'],
                                           ['1433',
                                            'Microsoft SQL Server',
                                            'Database port. Databases belong on segmented '
                                            'networks, never internet-facing.'],
                                           ['1812/1813',
                                            'RADIUS',
                                            '1812 authentication, 1813 accounting. Encrypts only '
                                            'the password field, unlike TACACS+.'],
                                           ['3306',
                                            'MySQL',
                                            'Database port. Same rule: segment it, patch it, never '
                                            'expose it.'],
                                           ['3389',
                                            'RDP',
                                            'Remote desktop. Put it behind a VPN or gateway with '
                                            'MFA; exposed RDP is scanned constantly.'],
                                           ['49',
                                            'TACACS+',
                                            'Device administration AAA; encrypts the whole payload '
                                            'and separates authentication, authorisation, '
                                            'accounting.'],
                                           ['500 / 4500',
                                            'IPsec IKE / NAT-T',
                                            'Key exchange for IPsec tunnels; 4500 wraps it for NAT '
                                            'traversal. ESP is IP protocol 50, not a port.'],
                                           ['1194',
                                            'OpenVPN',
                                            'Common VPN port, UDP by default. A fact to recognise, '
                                            'not a standard to defend.'],
                                           ['5060/5061',
                                            'SIP / SIPS',
                                            'Voice signalling; 5061 is the TLS form. Media (RTP) '
                                            'uses separate dynamic ports.'],
                                           ['8080 / 8443',
                                            'HTTP / HTTPS alternate',
                                            'Common for proxies and admin consoles. Alternate '
                                            'ports are obscurity, not security.'],
                                           ['53/853',
                                            'DoT',
                                            'DNS over TLS on 853; DNS over HTTPS rides 443. '
                                            'Encrypted DNS limits passive snooping of queries.']],
                                  'col_widths': [0.16, 0.26, 0.58]}]},
                     {'id': 'cheat-osi',
                      'title': 'Cheat sheet: the OSI model',
                      'intro': 'Most network questions are really asking: at which layer does this '
                               'device or attack operate, and therefore which control can see it?',
                      'blocks': [{'type': 'table',
                                  'headers': ['Layer', 'Name', 'PDU', 'Examples', 'Exam trap'],
                                  'rows': [['7',
                                            'Application',
                                            'Data',
                                            'HTTP, DNS, SMTP, FTP',
                                            'Users see layer 7; a WAF inspects here, a packet '
                                            'filter cannot.'],
                                           ['6',
                                            'Presentation',
                                            'Data',
                                            'TLS, JPEG, ASCII, compression',
                                            'Encryption and encoding live here in the model, even '
                                            'when TLS rides on TCP.'],
                                           ['5',
                                            'Session',
                                            'Data',
                                            'RPC, NetBIOS sessions, SQL sessions',
                                            'Rarely the answer alone; know it manages dialogue '
                                            'setup and teardown.'],
                                           ['4',
                                            'Transport',
                                            'Segment (TCP) / datagram (UDP)',
                                            'TCP, UDP, port numbers',
                                            'Ports live here. A stateful firewall tracks layer 4 '
                                            'connections.'],
                                           ['3',
                                            'Network',
                                            'Packet',
                                            'IP, ICMP, routers, IPsec',
                                            'Routers and packet-filtering firewalls decide here, '
                                            'on addresses.'],
                                           ['2',
                                            'Data link',
                                            'Frame',
                                            'Ethernet, MAC addresses, switches, WPA2',
                                            'Switches forward on MAC; ARP spoofing is a layer 2 '
                                            'attack.'],
                                           ['1',
                                            'Physical',
                                            'Bits',
                                            'Cables, hubs, radio, fibre',
                                            'Cut cable, jamming and tapping are layer 1 - no '
                                            'software control fixes them.']],
                                  'col_widths': [0.08, 0.16, 0.2, 0.28, 0.28]},
                                 {'type': 'paragraph',
                                  'text': 'TCP/IP mapping: the four-layer TCP/IP model folds OSI '
                                          'layers 5-7 into one Application layer, keeps Transport '
                                          '(4) as Transport, renames Network (3) to Internet, and '
                                          'folds Data Link (2) and Physical (1) into Network '
                                          'Access. When a question names a protocol, place it in '
                                          'OSI first, then answer about the control that can '
                                          'inspect that layer.'},
                                 {'type': 'paragraph',
                                  'text': 'Troubleshooting ladder: work one layer at a time and '
                                          'change one thing at a time. Bottom-up (physical to '
                                          'application) suits total outages; top-down suits '
                                          'application errors on a healthy network; '
                                          'divide-and-conquer starts at layer 3 - can you ping the '
                                          'gateway? - and moves toward the fault. The exam rewards '
                                          'the methodical ladder over random reboots, because each '
                                          'test eliminates a whole layer of causes.'}]},
                     {'id': 'cheat-crypto',
                      'title': 'Cheat sheet: cryptography',
                      'intro': 'The exam rarely asks you to do maths. It asks which tool fits the '
                               'job, which algorithm is broken, and who holds which key.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Algorithm',
                                              'Type',
                                              'Key size',
                                              'Used for',
                                              'Status / trap'],
                                  'rows': [['DES',
                                            'Symmetric block',
                                            '56-bit effective',
                                            'Legacy only',
                                            'Broken by brute force. Never the right answer for new '
                                            'systems.'],
                                           ['3DES',
                                            'Symmetric block',
                                            '112/168-bit',
                                            'Legacy migration',
                                            'Deprecated and slow. Acceptable only as a migration '
                                            'step away from DES.'],
                                           ['AES',
                                            'Symmetric block',
                                            '128/192/256-bit',
                                            'Bulk data encryption',
                                            'The default symmetric answer. Mode matters: GCM '
                                            'authenticates, ECB leaks patterns.'],
                                           ['ChaCha20',
                                            'Symmetric stream',
                                            '256-bit',
                                            'TLS on mobile devices',
                                            'Fast in software without AES hardware. A sound modern '
                                            'choice.'],
                                           ['RSA',
                                            'Asymmetric',
                                            '2048-bit minimum, 3072+ preferred',
                                            'Key exchange, signatures',
                                            'Slow, so it protects a session key - never bulk data '
                                            'directly.'],
                                           ['ECC',
                                            'Asymmetric',
                                            '256-bit approx. equals RSA 3072',
                                            'TLS, mobile, IoT',
                                            'Smaller keys, same strength. Curve choice and '
                                            'implementation quality matter.'],
                                           ['Diffie-Hellman',
                                            'Key agreement',
                                            '2048-bit+ groups / ECDH',
                                            'Agreeing a shared secret',
                                            'Alone it authenticates nobody - pair it with '
                                            'certificates or signatures.'],
                                           ['SHA-2 (SHA-256/384/512)',
                                            'Hash',
                                            '256/384/512-bit output',
                                            'Integrity, signatures',
                                            'Current standard family. A hash is not encryption - '
                                            'there is no key and no reverse.'],
                                           ['SHA-3',
                                            'Hash',
                                            'Variable output',
                                            'Integrity, signatures',
                                            'Different construction from SHA-2; a valid '
                                            'alternative, not a replacement mandate.'],
                                           ['MD5 / SHA-1',
                                            'Hash',
                                            '128 / 160-bit output',
                                            'Legacy checksums only',
                                            'Collision-broken. Wrong for signatures and '
                                            'certificates; tolerable only for non-security '
                                            'checksums.'],
                                           ['HMAC',
                                            'Keyed hash',
                                            'Key plus hash output',
                                            'Message authentication',
                                            'Proves integrity and origin with a shared key, but '
                                            'gives no non-repudiation.'],
                                           ['Digital signature',
                                            'Asymmetric process',
                                            "Signer's private key",
                                            'Authenticity, integrity, non-repudiation',
                                            'Sign the hash, not the document. Verify with the '
                                            'public key.']],
                                  'col_widths': [0.2, 0.18, 0.2, 0.2, 0.22]},
                                 {'type': 'bullets',
                                  'items': ['Digital signature, step by step: hash the message; '
                                            'encrypt the hash with your private key; send message '
                                            'plus signature; the receiver hashes the message again '
                                            'and decrypts the signature with your public key; '
                                            'matching hashes prove integrity and origin.',
                                            'PKI roles: a CA issues and signs certificates; an RA '
                                            'verifies identity before the CA issues; a CRL is the '
                                            "signed list of revoked certificates; OCSP answers 'is "
                                            "this certificate still valid?' in real time. "
                                            'Short-lived certificates reduce dependence on both.',
                                            'TLS handshake in brief: client offers versions and '
                                            'ciphers; server presents its certificate; client '
                                            'validates the chain to a trusted root; both sides '
                                            'derive session keys (modern TLS uses ephemeral '
                                            'Diffie-Hellman, giving forward secrecy); bulk data '
                                            'then flows under symmetric encryption.',
                                            'Key management is the real exam topic: generation, '
                                            'storage (HSM for high-value keys), rotation, '
                                            'revocation and destruction. A strong algorithm with a '
                                            'leaked key protects nothing.']}]},
                     {'id': 'cheat-risk',
                      'title': 'Cheat sheet: risk formulas and BIA',
                      'intro': 'Quantitative risk questions are arithmetic with vocabulary. Learn '
                               'the five formulas and the order of the BIA, and these become free '
                               'marks.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Term', 'Formula / definition', 'Watch out'],
                                  'rows': [['AV (asset value)',
                                            'What the asset is worth to the organisation',
                                            'Include replacement, revenue and reputation, not only '
                                            'purchase price.'],
                                           ['EF (exposure factor)',
                                            'Percentage of the asset lost in one event',
                                            'A percentage, so 40% enters the maths as 0.40.'],
                                           ['SLE (single loss expectancy)',
                                            'SLE = AV x EF',
                                            'Loss from one occurrence, before frequency.'],
                                           ['ARO (annualised rate of occurrence)',
                                            'Expected occurrences per year',
                                            'Once in five years is an ARO of 0.2, not 5.'],
                                           ['ALE (annualised loss expectancy)',
                                            'ALE = SLE x ARO',
                                            'Compare ALE with control cost: a control costing more '
                                            'than the ALE needs another justification.'],
                                           ['Residual risk',
                                            'Risk remaining after controls are applied',
                                            'It must be formally accepted by the risk owner, with '
                                            'a review date.'],
                                           ['MTD (maximum tolerable downtime)',
                                            'MTD = RTO + WRT',
                                            'WRT is work recovery time: verifying data and '
                                            'resuming normal operations after systems return.'],
                                           ['RTO (recovery time objective)',
                                            'Longest acceptable time to restore a process',
                                            'Set by the BIA, not by IT preference. Must stay well '
                                            'inside MTD.'],
                                           ['RPO (recovery point objective)',
                                            'Acceptable data loss, measured in time',
                                            'Drives backup frequency: a 1-hour RPO needs at least '
                                            'hourly protection.']],
                                  'col_widths': [0.28, 0.36, 0.36]},
                                 {'type': 'paragraph',
                                  'text': 'Worked example: a billing server is worth 200,000 (AV). '
                                          'A ransomware event would destroy 50% of its value (EF '
                                          '0.50), so SLE = 200,000 x 0.50 = 100,000. If such an '
                                          'event is expected once every four years, ARO = 0.25 and '
                                          'ALE = 100,000 x 0.25 = 25,000 per year. A control '
                                          'costing 8,000 a year that halves the likelihood cuts '
                                          'ALE to 12,500 - worth it on the numbers. A control '
                                          'costing 40,000 a year needs a regulatory or safety '
                                          'justification, because it costs more than the expected '
                                          'loss.'},
                                 {'type': 'bullets',
                                  'items': ['BIA order: identify critical processes; determine '
                                            'outage impact over time; set MTD, RTO and RPO per '
                                            'process; identify dependencies and resources; report '
                                            'priorities to management for approval.',
                                            'Risk responses: avoid (stop the activity), mitigate '
                                            '(apply controls), transfer (insurance, contracts - '
                                            'accountability stays with you), accept (formally, '
                                            'within appetite).',
                                            'Qualitative analysis ranks risk with words and '
                                            'matrices - fast, subjective. Quantitative analysis '
                                            'puts currency on it with SLE and ALE - slower, needs '
                                            'data. Mature programmes use qualitative first, '
                                            'quantitative for the decisions that cost real '
                                            'money.']}]},
                     {'id': 'cheat-access',
                      'title': 'Cheat sheet: access models and identity',
                      'intro': 'Access questions reward matching the model to the goal: '
                               'confidentiality, integrity, or business rules.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Model', 'Principle', 'Exam trap'],
                                  'rows': [['DAC (discretionary)',
                                            'The data owner decides who gets access, via ACLs',
                                            'Flexible but inconsistent; owners can share too '
                                            'widely.'],
                                           ['MAC (mandatory)',
                                            'System enforces labels and clearances; users cannot '
                                            'override',
                                            'Strongest for classified data; rigid and expensive to '
                                            'administer.'],
                                           ['RBAC (role-based)',
                                            'Permissions attach to job roles, people inherit them',
                                            'Role explosion and stale roles are the failure mode - '
                                            'review membership.'],
                                           ['ABAC (attribute-based)',
                                            'Policy evaluates user, resource and environment '
                                            'attributes',
                                            'Most flexible and context-aware; policy complexity is '
                                            'the cost.'],
                                           ['Rule-based',
                                            'System-wide if/then rules, such as firewall rules or '
                                            'time-of-day limits',
                                            'Often confused with RBAC; rules apply to everyone, '
                                            'roles to job functions.'],
                                           ['Bell-LaPadula',
                                            'Confidentiality: no read up, no write down',
                                            'Protects secrecy, says nothing about integrity.'],
                                           ['Biba',
                                            'Integrity: no read down, no write up',
                                            'The mirror image of Bell-LaPadula - do not swap them '
                                            'under pressure.'],
                                           ['Clark-Wilson',
                                            'Integrity through well-formed transactions and '
                                            'separation of duties',
                                            'Commercial integrity model; certified transactions, '
                                            'not labels.'],
                                           ['Brewer-Nash (Chinese Wall)',
                                            'Access depends on history: no access to conflicting '
                                            'interests',
                                            'Built for conflicts of interest, e.g. consulting for '
                                            'competing clients.']],
                                  'col_widths': [0.26, 0.4, 0.34]},
                                 {'type': 'bullets',
                                  'items': ['Authentication factors: something you know (password, '
                                            'PIN), something you have (token, smart card, phone), '
                                            'something you are (fingerprint, face), plus somewhere '
                                            'you are and something you do. Two passwords are still '
                                            'one factor.',
                                            'SSO and federation: SAML carries XML assertions, '
                                            'common for enterprise web SSO; OAuth 2.0 delegates '
                                            'authorisation (access tokens), it does not '
                                            'authenticate by itself; OpenID Connect adds an '
                                            'identity layer on OAuth 2.0; Kerberos uses tickets '
                                            'inside a realm and depends on synchronised time.',
                                            'Least privilege: the minimum access to do the job, '
                                            'reviewed and removed when the job changes. Separation '
                                            'of duties: no one person completes a sensitive '
                                            'transaction alone. Need-to-know: even cleared people '
                                            'see only what their task requires.']}]},
                     {'id': 'cram-plan-7',
                      'title': 'The 7-day cram plan',
                      'intro': 'For a final review when the material is familiar and the exam is '
                               'near. Roughly 3-4 focused hours a day; quality of recall beats '
                               'hours at the desk.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Day', 'Focus', 'Kit + practice', 'Hours'],
                                  'rows': [['1',
                                            'Diagnostic + Domain 1 (16%)',
                                            '62-question diagnostic; checklist 1.1-1.12; risk '
                                            'cheat sheet',
                                            '3-4'],
                                           ['2',
                                            'Domains 3 and 4 (13% each)',
                                            'Checklists 3 and 4; OSI, ports and crypto cheat '
                                            'sheets',
                                            '3-4'],
                                           ['3',
                                            'Domains 5 and 7 (13% each)',
                                            'Checklists 5 and 7; access cheat sheet; flashcards '
                                            '1-32',
                                            '3-4'],
                                           ['4',
                                            'Domains 6, 2 and 8 (12/10/10%)',
                                            'Checklists 6, 2, 8; flashcards 33-64',
                                            '3-4'],
                                           ['5',
                                            'Weak domains from day 1',
                                            'Re-tick failed objectives; timed judgment questions; '
                                            'exam traps',
                                            '3-4'],
                                           ['6',
                                            'Full mixed review',
                                            'Mnemonics; every cheat sheet; one timed mixed set; '
                                            'review misses only',
                                            '2-3'],
                                           ['7',
                                            'Light review, then stop',
                                            'Flashcards you still miss; checklist blanks; early '
                                            'night',
                                            '1-2']],
                                  'col_widths': [0.1, 0.3, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'Protect the last 48 hours: no new material, no '
                                          'all-night session. Sleep consolidates memory better '
                                          'than one more chapter, and a calm candidate reads '
                                          "'BEST' and 'FIRST' more carefully than an exhausted "
                                          'one.'}]},
                     {'id': 'cram-plan-30',
                      'title': 'The 30-day cram plan',
                      'intro': 'For a structured month with real gaps to close. Domains are '
                               'ordered by exam weight, with review and judgment practice built in '
                               'rather than bolted on.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Days', 'Focus', 'Work', 'Hours/day'],
                                  'rows': [['1',
                                            'Baseline',
                                            '62-question diagnostic; mark every checklist blank '
                                            'honestly',
                                            '2'],
                                           ['2-5',
                                            'Domain 1 (16%)',
                                            'Lessons for missed objectives; risk cheat sheet; 20 '
                                            'questions/day',
                                            '2-3'],
                                           ['6-8',
                                            'Domain 3 (13%)',
                                            'Crypto and OSI cheat sheets; checklist 3; labs if '
                                            'available',
                                            '2-3'],
                                           ['9-11',
                                            'Domain 4 (13%)',
                                            'Ports cheat sheet; checklist 4; network scenarios',
                                            '2-3'],
                                           ['12-14',
                                            'Domain 5 (13%)',
                                            'Access cheat sheet; checklist 5; identity scenarios',
                                            '2-3'],
                                           ['15-17',
                                            'Domain 7 (13%)',
                                            'Checklist 7; incident and recovery order drills',
                                            '2-3'],
                                           ['18-19',
                                            'Domain 6 (12%)',
                                            'Checklist 6; audit and testing vocabulary',
                                            '2'],
                                           ['20-21',
                                            'Domain 2 (10%)',
                                            'Checklist 2; data lifecycle and classification drills',
                                            '2'],
                                           ['22-23',
                                            'Domain 8 (10%)',
                                            'Checklist 8; secure coding and SDLC order drills',
                                            '2'],
                                           ['24-25',
                                            'Judgment practice',
                                            'Timed manager-mindset sets; exam traps section; '
                                            'review every miss',
                                            '2-3'],
                                           ['26-27',
                                            'Weak-domain repair',
                                            'Re-take the diagnostic; study only what still fails',
                                            '2-3'],
                                           ['28',
                                            'Full mixed review',
                                            'All cheat sheets and mnemonics; flashcards end to end',
                                            '2'],
                                           ['29',
                                            'Light review',
                                            'Missed flashcards and checklist blanks only',
                                            '1'],
                                           ['30 / exam eve',
                                            'Stop',
                                            'Logistics, documents, sleep. No new material in the '
                                            'final 48 hours.',
                                            '0-1']],
                                  'col_widths': [0.16, 0.24, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'If a day slips, cut practice volume, not sleep, and '
                                          'never cut the review days to add more new material. The '
                                          'plan assumes steady recall practice; cramming '
                                          'everything into the final weekend is the 7-day plan '
                                          'with worse odds.'}]},
                     {'id': 'exam-traps',
                      'title': 'Exam traps: reading the question like a manager',
                      'intro': 'Most wrong answers on this exam are technically true and '
                               'managerially wrong. These are the patterns that separate them.',
                      'blocks': [{'type': 'bullets',
                                  'items': ['Think manager, not technician: the best answer '
                                            'protects the business, follows policy and manages '
                                            'risk. The clever technical fix is often the '
                                            'distractor.',
                                            'Safety of people first, always. Any option that risks '
                                            'human life to save data or systems is wrong, however '
                                            'efficient it sounds.',
                                            'Read MOST, BEST, FIRST and PRIMARY literally: several '
                                            'options may be correct actions; only one is the first '
                                            'or best. Sequence is the question.',
                                            'Beware absolutes - always, never, all, none. Security '
                                            'rarely deals in absolutes, and absolute options are '
                                            'usually wrong.',
                                            'Due care is doing the reasonable thing; due diligence '
                                            'is researching before deciding. Questions swap them '
                                            'deliberately.',
                                            'Senior management is accountable; the CISO and teams '
                                            'are responsible. Delegating tasks never delegates '
                                            'accountability.',
                                            'Policy before technology: if no policy exists, '
                                            'creating or invoking policy beats buying a tool.',
                                            'Assess before acting: understand the risk, the '
                                            'requirement or the impact before choosing a control, '
                                            'a vendor or a fix.',
                                            'Transferring risk (insurance, outsourcing) never '
                                            'transfers accountability. You still own the outcome.',
                                            'Accepting risk is a formal, documented decision by '
                                            'the risk owner - not ignoring it, and not an '
                                            "engineer's call.",
                                            'Least privilege and separation of duties beat '
                                            'convenience. Options that grant broad standing access '
                                            "to 'reduce tickets' are wrong.",
                                            'Detective is not preventive: logs, alarms and audits '
                                            'find events; they do not stop them. Match the control '
                                            'type asked for.',
                                            'Encryption protects confidentiality; hashing protects '
                                            'integrity; signatures add authenticity and '
                                            'non-repudiation. Do not let options swap jobs.',
                                            'A control that costs more than the ALE needs a '
                                            'non-financial justification - safety, law or contract '
                                            '- or it is the wrong purchase.',
                                            'Backups are not a recovery plan. Restore testing, '
                                            'RTO/RPO and roles turn backups into recovery.',
                                            'Containment before eradication, and evidence '
                                            'preservation before rebuilding - unless safety '
                                            'demands immediate action.',
                                            'Change management applies during incidents too, via '
                                            'the emergency path: dual approval, logging, '
                                            'retrospective review.',
                                            'Vulnerability scans find known weaknesses; '
                                            'penetration tests prove exploitability; audits check '
                                            'controls against criteria. Each proves a different '
                                            'thing.',
                                            'Classification drives handling. If data is '
                                            'unclassified, classifying it comes before choosing '
                                            'encryption products.',
                                            'Privacy is about lawful, minimal, purpose-bound use - '
                                            'not only about keeping data secret.',
                                            'Training changes behaviour; awareness reminds; '
                                            'education builds understanding. Match the '
                                            'intervention to the audience.',
                                            'Physical and logical controls layer; neither replaces '
                                            'the other. A locked door does not fix weak passwords.',
                                            'When two answers look equal, pick the one that is '
                                            'documented, approved and reviewable over the informal '
                                            'workaround.',
                                            'If an option mentions shutting down the business to '
                                            'be safe, it is almost certainly wrong: security '
                                            'enables the mission, proportionately.']}]},
                     {'id': 'mnemonics',
                      'title': 'Mnemonics that earn their keep',
                      'intro': 'Short hooks for ordered lists the exam loves. Say the expansion, '
                               'not just the hook, or the hook will not save you under pressure.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Topic', 'Mnemonic', 'Expansion'],
                                  'rows': [['OSI, bottom-up',
                                            'Please Do Not Throw Sausage Pizza Away',
                                            'Physical, Data link, Network, Transport, Session, '
                                            'Presentation, Application'],
                                           ['OSI, top-down',
                                            'All People Seem To Need Data Processing',
                                            'Application, Presentation, Session, Transport, '
                                            'Network, Data link, Physical'],
                                           ['Incident response',
                                            'Prepare, Detect, Contain, Eradicate, Recover, Learn',
                                            'Preparation; detection and analysis; containment; '
                                            'eradication; recovery; lessons learned'],
                                           ['BCP order',
                                            'BIA before plans, plans before tests',
                                            'Business impact analysis, then strategy and plan, '
                                            'then exercises and maintenance'],
                                           ['Risk responses',
                                            'Avoid, Mitigate, Transfer, Accept - AMTA',
                                            'Stop it, control it, share it financially, or '
                                            'formally live with it'],
                                           ['Bell-LaPadula vs Biba',
                                            'LaPadula locks lips (secrecy); Biba guards the book '
                                            '(integrity)',
                                            'No read up / no write down for confidentiality; no '
                                            'read down / no write up for integrity'],
                                           ['Access models',
                                            'DAC = owner decides; MAC = system mandates; RBAC = '
                                            'role; ABAC = attributes',
                                            'The first letter tells you who or what decides'],
                                           ['Crypto jobs',
                                            'Symmetric for speed, asymmetric for strangers, hash '
                                            'for fingerprints',
                                            'Bulk data, key exchange and signatures, integrity '
                                            'checks'],
                                           ['SLE / ALE',
                                            'Single, then Annual: SLE x ARO = ALE',
                                            "One event's loss, times how often, equals the yearly "
                                            'expectation'],
                                           ['MTD',
                                            'MTD = RTO + WRT: restore, then resume',
                                            'Systems back (RTO) plus work verified and normal '
                                            'operations resumed (WRT)'],
                                           ['Forensics',
                                            'Volatile first: registers, RAM, network, disk, '
                                            'backups',
                                            'Collect in order of volatility; image before '
                                            'analysis'],
                                           ['SDLC security',
                                            'Requirements, Design, Code, Test, Release, Maintain - '
                                            'secure every step',
                                            'Security tasks belong in each phase, not only before '
                                            'release']],
                                  'col_widths': [0.24, 0.38, 0.38]}]},
                     {'id': 'flashcards',
                      'title': 'Printable flashcards: 64 glossary terms',
                      'intro': 'From the Road to CISSP glossary: 64 terms across the 8 domains. '
                               'Print double-sided or cut into cards; say the definition out loud '
                               'before you flip. Terms you miss go back into the pile - that '
                               'sorting is the study method.',
                      'blocks': [{'type': 'flashcards',
                                  'cards': [{'front': 'Due care',
                                             'back': 'Acting as a prudent organisation would: '
                                                     'putting reasonable safeguards in place and '
                                                     'being able to show you did.'},
                                            {'front': 'Due diligence',
                                             'back': 'The research done before a decision - '
                                                     'checking risks, vendors or partners before '
                                                     'you commit.'},
                                            {'front': 'Risk appetite',
                                             'back': 'How much risk leadership is willing to '
                                                     'accept in pursuit of its goals; it sets the '
                                                     'bar for every treatment decision.'},
                                            {'front': 'Residual risk',
                                             'back': 'The risk that remains after controls are '
                                                     'applied; it must be accepted formally, not '
                                                     'just left over.'},
                                            {'front': 'Business impact analysis (BIA)',
                                             'back': 'The study that ranks business processes by '
                                                     'how badly an outage hurts, and how fast each '
                                                     'must recover.'},
                                            {'front': 'Recovery time objective (RTO)',
                                             'back': 'The longest acceptable time to restore a '
                                                     'process after a disruption, set by the BIA.'},
                                            {'front': 'Maximum tolerable downtime (MTD)',
                                             'back': 'The point where an outage becomes '
                                                     'unsurvivable for the business; recovery must '
                                                     'finish well before it.'},
                                            {'front': 'Mandatory vacation',
                                             'back': 'Forcing staff in sensitive roles to take '
                                                     'leave so someone else does their work and '
                                                     'hidden fraud surfaces.'},
                                            {'front': 'Data owner',
                                             'back': 'The accountable business role that '
                                                     'classifies data and decides who may use it '
                                                     'and for what.'},
                                            {'front': 'Data steward',
                                             'back': 'The role that oversees day-to-day handling '
                                                     'quality: labels, access requests and '
                                                     'lifecycle rules in practice.'},
                                            {'front': 'Data custodian',
                                             'back': 'The technical role that stores, backs up and '
                                                     'protects data exactly as the owner '
                                                     'specifies.'},
                                            {'front': 'Data classification',
                                             'back': 'Labelling data by sensitivity so handling, '
                                                     'encryption and sharing rules can follow the '
                                                     'label.'},
                                            {'front': 'Data minimisation',
                                             'back': 'Collecting and keeping only the personal '
                                                     'data a stated purpose actually requires - no '
                                                     'more.'},
                                            {'front': 'Legal hold',
                                             'back': 'A duty to preserve relevant data, including '
                                                     'backups, once litigation is reasonably '
                                                     'expected; deletion stops.'},
                                            {'front': 'Data remanence',
                                             'back': 'Residual data left on media after deletion '
                                                     'or formatting, recoverable until the media '
                                                     'is properly sanitised.'},
                                            {'front': 'Sanitisation',
                                             'back': "Making data unrecoverable for a medium's "
                                                     'next use: clear for internal reuse, purge or '
                                                     'destroy before it leaves control.'},
                                            {'front': 'Trusted computing base (TCB)',
                                             'back': 'Every hardware, firmware and software part a '
                                                     "system's security depends on; keep it small "
                                                     'and verified.'},
                                            {'front': 'Reference monitor',
                                             'back': 'The always-invoked, tamper-resistant checker '
                                                     'that mediates every access to an object.'},
                                            {'front': 'Fail secure',
                                             'back': 'Designing failure to default to denial, so '
                                                     'an outage never becomes an authorisation '
                                                     'bypass.'},
                                            {'front': 'Defence in depth',
                                             'back': 'Layering independent controls so one failure '
                                                     'does not expose the asset on its own.'},
                                            {'front': 'Symmetric encryption',
                                             'back': 'Encryption where one shared secret key both '
                                                     'locks and unlocks; fast, but the key must be '
                                                     'exchanged safely.'},
                                            {'front': 'Public key infrastructure (PKI)',
                                             'back': 'The authorities, certificates and processes '
                                                     'that bind public keys to identities people '
                                                     'can trust.'},
                                            {'front': 'Zero trust architecture',
                                             'back': 'Never trusting by network location: every '
                                                     'request is authenticated, authorised and '
                                                     'encrypted on its own merits.'},
                                            {'front': 'Side-channel attack',
                                             'back': 'Extracting secrets from how a system behaves '
                                                     '- timing, power, sound - rather than '
                                                     'breaking its maths.'},
                                            {'front': 'Network segmentation',
                                             'back': 'Splitting a network into zones with '
                                                     'controlled crossings, so a breach in one '
                                                     'zone cannot roam freely.'},
                                            {'front': 'Demilitarised zone (DMZ)',
                                             'back': 'A buffer segment hosting public-facing '
                                                     'services, separated from both the internet '
                                                     'and the internal network.'},
                                            {'front': 'Transport Layer Security (TLS)',
                                             'back': 'The protocol that encrypts and authenticates '
                                                     'traffic between a client and a server, as in '
                                                     'HTTPS.'},
                                            {'front': 'DNSSEC',
                                             'back': 'Signed DNS records that let resolvers detect '
                                                     'forged answers instead of trusting them '
                                                     'blindly.'},
                                            {'front': 'Virtual private network (VPN)',
                                             'back': 'An encrypted tunnel over an untrusted '
                                                     'network that makes a remote device act as if '
                                                     'it were on site.'},
                                            {'front': 'Zero trust network access (ZTNA)',
                                             'back': 'Granting a verified user access to one '
                                                     'application at a time, never to the whole '
                                                     'network.'},
                                            {'front': 'Email authentication (SPF, DKIM, DMARC)',
                                             'back': 'DNS-based checks that prove a message really '
                                                     'comes from your domain and tell receivers '
                                                     'what to do with fakes.'},
                                            {'front': 'IPsec',
                                             'back': 'A suite that encrypts and authenticates IP '
                                                     'packets, commonly building site-to-site '
                                                     'tunnels.'},
                                            {'front': 'Multifactor authentication (MFA)',
                                             'back': 'Proving identity with two or more factor '
                                                     'types - know, have, are - so one stolen '
                                                     'secret is not enough.'},
                                            {'front': 'Single sign-on (SSO)',
                                             'back': 'Signing in once to reach many applications, '
                                                     'with one place to enforce policy and cut '
                                                     'access.'},
                                            {'front': 'Federation',
                                             'back': "Trusting another organisation's identity "
                                                     'provider to vouch for its users, under an '
                                                     'agreed standard.'},
                                            {'front': 'Role-based access control (RBAC)',
                                             'back': 'Granting permissions to job roles instead of '
                                                     'people, so access follows the role, not the '
                                                     'individual.'},
                                            {'front': 'Attribute-based access control (ABAC)',
                                             'back': 'Deciding access from attributes - '
                                                     'department, device, location, value - '
                                                     'evaluated by policy at request time.'},
                                            {'front': 'Privileged access management (PAM)',
                                             'back': 'Vaulting, brokering and recording '
                                                     'administrator access so powerful rights are '
                                                     'borrowed, never owned.'},
                                            {'front': 'Identity proofing',
                                             'back': 'Checking evidence that a person is who they '
                                                     'claim before an account or credential is '
                                                     'issued.'},
                                            {'front': 'Access recertification',
                                             'back': 'Periodically making managers re-approve each '
                                                     'entitlement, and removing whatever nobody '
                                                     'can justify.'},
                                            {'front': 'Vulnerability assessment',
                                             'back': 'Scanning and reviewing systems to find known '
                                                     'weaknesses, then ranking them for repair.'},
                                            {'front': 'Penetration test',
                                             'back': 'An authorised simulated attack that proves '
                                                     'how far a real intruder could get, within '
                                                     'agreed rules.'},
                                            {'front': 'Audit',
                                             'back': 'An independent check that controls exist, '
                                                     'operate as claimed, and leave evidence a '
                                                     'third party can test.'},
                                            {'front': 'Control testing',
                                             'back': 'Exercising a control to see whether it '
                                                     'actually prevents or detects what it claims '
                                                     'to.'},
                                            {'front': 'Log review',
                                             'back': 'Examining event logs for anomalies and '
                                                     'evidence, ideally centralised before local '
                                                     'copies rotate away.'},
                                            {'front': 'Sampling',
                                             'back': 'Testing a representative subset instead of '
                                                     'everything, with the sample size matched to '
                                                     'the confidence needed.'},
                                            {'front': 'SOC 2 Type II',
                                             'back': "A report on whether a provider's controls "
                                                     'operated effectively over a period, not just '
                                                     'on one day.'},
                                            {'front': 'Plan of action and milestones (POA&M)',
                                             'back': 'The tracked list of findings with owners, '
                                                     'fixes and dates, so accepted weaknesses '
                                                     'never become forgotten ones.'},
                                            {'front': 'Incident response',
                                             'back': 'The rehearsed cycle of preparing, detecting, '
                                                     'containing, eradicating, recovering and '
                                                     'learning from an incident.'},
                                            {'front': 'Containment',
                                             'back': "Limiting an incident's spread while "
                                                     'preserving evidence - a decision, not a '
                                                     'reflex to pull every plug.'},
                                            {'front': 'Chain of custody',
                                             'back': 'The documented trail of who held evidence, '
                                                     'when and how, so it stays admissible and '
                                                     'believable.'},
                                            {'front': 'Recovery point objective (RPO)',
                                             'back': 'How much data loss, measured in time, is '
                                                     'acceptable; it dictates backup frequency.'},
                                            {'front': 'Hot site',
                                             'back': 'A fully equipped alternate site, staffed and '
                                                     'synchronised, ready to take over within '
                                                     'hours.'},
                                            {'front': 'Security information and event management '
                                                      '(SIEM)',
                                             'back': 'The platform that collects logs everywhere, '
                                                     'correlates them and raises alerts worth a '
                                                     "human's attention."},
                                            {'front': 'Emergency change',
                                             'back': 'A pre-approved fast path for urgent fixes: '
                                                     'dual approval, full logging and '
                                                     'retrospective review - never a silent '
                                                     'bypass.'},
                                            {'front': 'Detective control',
                                             'back': 'A control that finds and reports bad events '
                                                     'after they happen, like alarms, audits and '
                                                     'log alerts.'},
                                            {'front': 'Secure software development lifecycle '
                                                      '(SDLC)',
                                             'back': 'Building security into every phase - '
                                                     'requirements, design, code, test, release - '
                                                     'instead of bolting it on last.'},
                                            {'front': 'Threat modelling',
                                             'back': 'Mapping what you are building, what can go '
                                                     'wrong and which threats matter, before code '
                                                     'hardens the design.'},
                                            {'front': 'Static analysis (SAST)',
                                             'back': 'Scanning source code without running it to '
                                                     'find insecure patterns early, while fixes '
                                                     'are cheap.'},
                                            {'front': 'Dynamic analysis (DAST)',
                                             'back': 'Probing a running application from outside, '
                                                     'as an attacker would, to find flaws code '
                                                     'review cannot see.'},
                                            {'front': 'Software composition analysis (SCA)',
                                             'back': 'Inventorying third-party components and '
                                                     'flagging the ones with known vulnerabilities '
                                                     'or risky licences.'},
                                            {'front': 'Input validation',
                                             'back': 'Checking every input against what is '
                                                     'expected - type, length, range - and '
                                                     'rejecting the rest, server-side.'},
                                            {'front': 'Code signing',
                                             'back': 'Cryptographically signing releases so users '
                                                     'can verify who published them and that '
                                                     'nothing changed since.'},
                                            {'front': 'Environment segregation',
                                             'back': 'Keeping development, test and production '
                                                     'apart, with controlled promotion, so '
                                                     'experiments never touch live data.'}]}]}]},
 'fr': {'title': 'Kit de révision express CISSP',
        'subtitle': 'Téléchargement unique - EN / FR / ES - Road to CISSP',
        'sections': [{'id': 'how-to-use',
                      'title': 'Comment utiliser ce kit',
                      'intro': 'Un compagnon court et imprimable pour la dernière ligne droite : '
                               "ce n'est ni un cours ni une promesse. Il sert surtout après une "
                               'première étude complète, pour repérer vite ce qui reste fragile.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Commencez par des preuves, pas par la première page. '
                                          'Faites le diagnostic gratuit de 62 questions sur '
                                          'road2cissp.com/academy/cissp/diagnostic - une question '
                                          'par objectif officiel - et notez les domaines les plus '
                                          'faibles. Travaillez ensuite la liste des objectifs de '
                                          'ces domaines en priorité, et servez-vous des fiches '
                                          'pour réparer les faits précis que vous avez manqués.'},
                                 {'type': 'bullets',
                                  'items': ['Plan 7 jours : pour une révision finale quand '
                                            "l'examen approche et que la matière est déjà "
                                            'familière. Il repasse chaque domaine, les plus lourds '
                                            "d'abord, et protège les dernières 48 heures.",
                                            'Plan 30 jours : pour un mois structuré quand il reste '
                                            'de vraies lacunes. Il répartit les domaines selon '
                                            "leur poids à l'examen et intègre l'entraînement au "
                                            'jugement et le repos.',
                                            'Dans les deux cas, ne cochez un objectif que si vous '
                                            "pouvez l'expliquer à voix haute. Une coche "
                                            "indéfendable est pire qu'un blanc honnête : elle "
                                            "cache exactement ce qu'il faut étudier ensuite.",
                                            'Imprimez les cartes mémoire recto verso, ou découpez '
                                            'les pages en cartes. Dites la définition avant de '
                                            "retourner la carte : l'effort de rappel est là où "
                                            "l'apprentissage se fait."]},
                                 {'type': 'paragraph',
                                  'text': 'Rien dans ce kit ne garantit un résultat. Il organise '
                                          'la révision pour que vos heures restantes aillent à vos '
                                          "objectifs les plus faibles plutôt qu'à vos sujets "
                                          'favoris. Combinez-le avec des questions chronométrées '
                                          'et les leçons et laboratoires Road to CISSP pour tout '
                                          'ce que la liste révèle.'}]},
                     {'id': 'objective-checklist',
                      'title': 'La liste des 62 objectifs',
                      'intro': 'Ne cochez un objectif que si vous pouvez répondre à la consigne à '
                               'voix haute, sans notes, avec un exemple. Toute hésitation renvoie '
                               "l'objectif dans votre plan d'étude : c'est l'hésitation qui est le "
                               'signal utile, pas la coche.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Domaine 1 - Sécurité et gestion des risques (16 % de '
                                          "l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': '1.1 - Éthique professionnelle',
                                             'detail': 'Vous pouvez expliquer pourquoi protéger '
                                                       'les personnes et le public passe avant les '
                                                       "systèmes ou l'employeur."},
                                            {'label': '1.2 - Concepts de sécurité : les cinq '
                                                      'piliers',
                                             'detail': 'Vous pouvez expliquer confidentialité, '
                                                       'intégrité, disponibilité, authenticité et '
                                                       'non-répudiation avec un exemple chacun.'},
                                            {'label': '1.3 - Principes de gouvernance de la '
                                                      'sécurité',
                                             'detail': 'Vous pouvez expliquer pourquoi la '
                                                       'direction est responsable des résultats de '
                                                       'sécurité et comment la gouvernance les '
                                                       'aligne sur les objectifs métier.'},
                                            {'label': '1.4 - Questions juridiques, réglementaires '
                                                      'et de vie privée',
                                             'detail': 'Vous pouvez expliquer la différence entre '
                                                       'droit pénal, civil et administratif et '
                                                       'citer les obligations courantes de vie '
                                                       'privée.'},
                                            {'label': "1.5 - Types d'enquêtes et exigences",
                                             'detail': 'Vous pouvez expliquer comment les enquêtes '
                                                       'administratives, pénales, civiles et '
                                                       'réglementaires diffèrent en niveau de '
                                                       'preuve.'},
                                            {'label': '1.6 - Politiques, normes, procédures et '
                                                      'lignes directrices',
                                             'detail': 'Vous pouvez expliquer lesquels de ces '
                                                       'documents sont obligatoires, lesquels sont '
                                                       'des recommandations, et qui approuve '
                                                       'chacun.'},
                                            {'label': "1.7 - Exigences de continuité d'activité et "
                                                      'BIA',
                                             'detail': 'Vous pouvez expliquer comment une BIA '
                                                       'classe les processus et fixe MTD, RTO et '
                                                       'RPO avant tout plan de reprise.'},
                                            {'label': '1.8 - Politiques et procédures de sécurité '
                                                      'du personnel',
                                             'detail': 'Vous pouvez expliquer les contrôles '
                                                       "d'embauche, d'arrivée, de changement de "
                                                       "poste et de départ, et pourquoi l'accès "
                                                       'est coupé en premier.'},
                                            {'label': '1.9 - Concepts de gestion des risques',
                                             'detail': 'Vous pouvez expliquer menace, '
                                                       'vulnérabilité, impact, probabilité, risque '
                                                       'résiduel et les quatre réponses au '
                                                       'risque.'},
                                            {'label': '1.10 - Concepts et méthodes de modélisation '
                                                      'des menaces',
                                             'detail': 'Vous pouvez expliquer STRIDE et les arbres '
                                                       "d'attaque, et à quel moment la "
                                                       'modélisation intervient dans un projet.'},
                                            {'label': '1.11 - Gestion des risques de la chaîne '
                                                      "d'approvisionnement (SCRM)",
                                             'detail': 'Vous pouvez expliquer pourquoi le risque '
                                                       "fournisseur s'évalue avant l'achat et se "
                                                       'surveille après, pas une seule fois.'},
                                            {'label': '1.12 - Sensibilisation, éducation et '
                                                      'formation à la sécurité',
                                             'detail': 'Vous pouvez expliquer la différence entre '
                                                       'sensibilisation, formation et éducation, '
                                                       'et comment chacune se mesure.'}]},
                                 {'type': 'paragraph',
                                  'text': "Domaine 2 - Sécurité des actifs (10 % de l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': '2.1 - Identifier et classer les '
                                                      'informations et les actifs',
                                             'detail': 'Vous pouvez expliquer qui classe les '
                                                       'données, qui décide, et pourquoi la '
                                                       'classification guide tous les contrôles '
                                                       'ensuite.'},
                                            {'label': '2.2 - Exigences de manipulation des '
                                                      'informations et des actifs',
                                             'detail': 'Vous pouvez expliquer les règles '
                                                       "d'étiquetage, de stockage, de transport et "
                                                       'de partage liées à un niveau de '
                                                       'classification.'},
                                            {'label': '2.3 - Fournir les informations et les '
                                                      'actifs en sécurité',
                                             'detail': 'Vous pouvez expliquer la fourniture '
                                                       'sécurisée des comptes, appareils et accès '
                                                       'aux données, avec le moindre privilège par '
                                                       'défaut.'},
                                            {'label': '2.4 - Gestion du cycle de vie des données',
                                             'detail': 'Vous pouvez expliquer créer, stocker, '
                                                       'utiliser, partager, archiver et détruire, '
                                                       'et le contrôle clé à chaque étape.'},
                                            {'label': '2.5 - Rétention des actifs : fin de vie et '
                                                      'fin de support',
                                             'detail': 'Vous pouvez expliquer les durées de '
                                                       'conservation, la conservation légale et le '
                                                       'risque des systèmes non supportés.'},
                                            {'label': '2.6 - Contrôles de sécurité des données et '
                                                      'conformité',
                                             'detail': 'Vous pouvez expliquer le chiffrement au '
                                                       'repos, en transit et en cours '
                                                       "d'utilisation, plus DLP, masquage, "
                                                       'jetonisation et gestion des droits.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domaine 3 - Architecture et ingénierie de sécurité (13 '
                                          "% de l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': '3.1 - Principes de conception sécurisée',
                                             'detail': 'Vous pouvez expliquer moindre privilège, '
                                                       'défense en profondeur, échec sécurisé, '
                                                       'séparation des tâches et zéro confiance '
                                                       'comme choix de conception.'},
                                            {'label': '3.2 - Modèles de sécurité',
                                             'detail': 'Vous pouvez expliquer Bell-LaPadula, Biba, '
                                                       'Clark-Wilson et Brewer-Nash selon ce que '
                                                       'chacun protège.'},
                                            {'label': '3.3 - Choisir les contrôles selon les '
                                                      'exigences de sécurité du système',
                                             'detail': 'Vous pouvez expliquer comment les '
                                                       "exigences, et non les fonctions d'un "
                                                       'produit, décident des contrôles choisis.'},
                                            {'label': '3.4 - Capacités de sécurité des systèmes '
                                                      "d'information",
                                             'detail': 'Vous pouvez expliquer protection mémoire, '
                                                       'TPM, enclaves sécurisées, virtualisation '
                                                       'et base de confiance en termes simples.'},
                                            {'label': "3.5 - Vulnérabilités d'architecture, de "
                                                      'conception et de solutions',
                                             'detail': 'Vous pouvez expliquer les faiblesses '
                                                       'courantes des clients, serveurs, bases de '
                                                       'données, cloud, IoT, ICS et systèmes '
                                                       'embarqués.'},
                                            {'label': '3.6 - Solutions cryptographiques',
                                             'detail': 'Vous pouvez expliquer quand utiliser '
                                                       'symétrique, asymétrique, hachage et '
                                                       'signatures numériques, et le rôle de la '
                                                       'PKI.'},
                                            {'label': "3.7 - Méthodes d'attaques cryptanalytiques",
                                             'detail': 'Vous pouvez expliquer force brute, '
                                                       'dictionnaire, tables arc-en-ciel, '
                                                       'anniversaire, canal auxiliaire et '
                                                       'rétrogradation.'},
                                            {'label': '3.8 - Principes de conception des sites et '
                                                      'installations',
                                             'detail': 'Vous pouvez expliquer la CPTED, les '
                                                       'périmètres en couches et pourquoi le choix '
                                                       'du site est une décision de sécurité.'},
                                            {'label': '3.9 - Contrôles de sécurité des sites et '
                                                      'installations',
                                             'detail': 'Vous pouvez expliquer alimentation, '
                                                       "climatisation, extinction d'incendie, "
                                                       'serrures, sas et surveillance comme un '
                                                       'ensemble de contrôles physiques.'},
                                            {'label': '3.10 - Cycle de vie des systèmes '
                                                      "d'information",
                                             'detail': 'Vous pouvez expliquer initiation, '
                                                       'développement, mise en oeuvre, '
                                                       'exploitation et retrait, avec les tâches '
                                                       'de sécurité de chaque phase.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domaine 4 - Sécurité des communications et des réseaux '
                                          "(13 % de l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': "4.1 - Conception d'architecture réseau "
                                                      'sécurisée',
                                             'detail': 'Vous pouvez expliquer OSI et TCP/IP, la '
                                                       'segmentation, la DMZ et la place de chaque '
                                                       'contrôle dans la pile.'},
                                            {'label': '4.2 - Composants réseau sécurisés',
                                             'detail': 'Vous pouvez expliquer pare-feu, proxys, '
                                                       'répartiteurs de charge, NAC et IDS/IPS, et '
                                                       'ce qui les distingue.'},
                                            {'label': '4.3 - Canaux de communication sécurisés',
                                             'detail': 'Vous pouvez expliquer TLS, IPsec, les '
                                                       "types de VPN, l'authentification du "
                                                       'courriel et les risques voix/vidéo.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domaine 5 - Gestion des identités et des accès (13 % de '
                                          "l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': "5.1 - Contrôler l'accès physique et logique "
                                                      'aux actifs',
                                             'detail': 'Vous pouvez expliquer comment les '
                                                       "contrôles d'accès physiques et logiques se "
                                                       'renforcent au lieu de se remplacer.'},
                                            {'label': "5.2 - Stratégie d'identification et "
                                                      "d'authentification",
                                             'detail': 'Vous pouvez expliquer identification, '
                                                       'authentification et autorisation, ainsi '
                                                       'que les trois types de facteurs.'},
                                            {'label': '5.3 - Identité fédérée avec des services '
                                                      'tiers',
                                             'detail': 'Vous pouvez expliquer SAML, OAuth 2.0 et '
                                                       'OpenID Connect selon le rôle réel de '
                                                       'chacun.'},
                                            {'label': "5.4 - Mécanismes d'autorisation",
                                             'detail': 'Vous pouvez expliquer DAC, MAC, RBAC, ABAC '
                                                       "et l'accès basé sur des règles, et choisir "
                                                       'le bon selon le scénario.'},
                                            {'label': '5.5 - Cycle de vie de la fourniture des '
                                                      'identités et des accès',
                                             'detail': 'Vous pouvez expliquer arrivée, mobilité et '
                                                       "départ, les revues d'accès et pourquoi les "
                                                       'comptes orphelins sont un constat.'},
                                            {'label': "5.6 - Systèmes d'authentification",
                                             'detail': 'Vous pouvez expliquer Kerberos, RADIUS, '
                                                       'TACACS+, les certificats, les erreurs '
                                                       'biométriques et la gestion des '
                                                       'identifiants.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domaine 6 - Évaluation et tests de sécurité (12 % de '
                                          "l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': "6.1 - Stratégies d'évaluation, de test et "
                                                      "d'audit",
                                             'detail': 'Vous pouvez expliquer évaluation des '
                                                       "vulnérabilités, test d'intrusion et audit, "
                                                       'et ce que chacun peut prouver.'},
                                            {'label': '6.2 - Test des contrôles de sécurité',
                                             'detail': 'Vous pouvez expliquer comment tester la '
                                                       "conception d'un contrôle et son efficacité "
                                                       'réelle dans le temps.'},
                                            {'label': '6.3 - Collecter les données des processus '
                                                      'de sécurité',
                                             'detail': 'Vous pouvez expliquer revues de comptes, '
                                                       'revue des journaux, métriques et KPI comme '
                                                       'des preuves, pas de la paperasse.'},
                                            {'label': '6.4 - Analyser les résultats des tests et '
                                                      'rapporter',
                                             'detail': 'Vous pouvez expliquer les faux positifs, '
                                                       'la gestion des exceptions et comment les '
                                                       "constats deviennent un plan d'action "
                                                       'suivi.'},
                                            {'label': '6.5 - Audits de sécurité',
                                             'detail': 'Vous pouvez expliquer audits internes et '
                                                       'externes, les rapports SOC et pourquoi '
                                                       "l'indépendance de l'auditeur compte."}]},
                                 {'type': 'paragraph',
                                  'text': "Domaine 7 - Opérations de sécurité (13 % de l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': '7.1 - Enquêtes : preuves et criminalistique',
                                             'detail': "Vous pouvez expliquer l'ordre de "
                                                       'volatilité, la chaîne de conservation et '
                                                       "pourquoi on image avant d'analyser."},
                                            {'label': '7.2 - Journalisation et surveillance',
                                             'detail': 'Vous pouvez expliquer les sources de '
                                                       'journaux, la corrélation SIEM, le réglage '
                                                       'des alertes et la protection des '
                                                       'journaux.'},
                                            {'label': '7.3 - Gestion de la configuration',
                                             'detail': 'Vous pouvez expliquer les références, les '
                                                       'images de référence, la détection de '
                                                       'dérive et le risque des changements non '
                                                       'documentés.'},
                                            {'label': '7.4 - Concepts fondamentaux des opérations '
                                                      'de sécurité',
                                             'detail': "Vous pouvez expliquer besoin d'en "
                                                       'connaître, moindre privilège, séparation '
                                                       'des tâches, rotation et congé obligatoire '
                                                       'en exploitation.'},
                                            {'label': '7.5 - Protection des ressources',
                                             'detail': 'Vous pouvez expliquer la manipulation des '
                                                       "supports, l'inventaire des actifs et la "
                                                       'protection quotidienne du matériel, des '
                                                       'logiciels et des données.'},
                                            {'label': '7.6 - Gestion des incidents',
                                             'detail': 'Vous pouvez expliquer préparation, '
                                                       'détection, analyse, confinement, '
                                                       'éradication, reprise et leçons apprises, '
                                                       "dans l'ordre."},
                                            {'label': '7.7 - Mesures de détection et de prévention',
                                             'detail': 'Vous pouvez expliquer IDS et IPS, pots de '
                                                       'miel, anti-logiciels malveillants, bac à '
                                                       'sable et listes blanches selon leur place '
                                                       'et leur action.'},
                                            {'label': '7.8 - Gestion des correctifs et des '
                                                      'vulnérabilités',
                                             'detail': 'Vous pouvez expliquer la priorisation par '
                                                       'exploitabilité et exposition, le test des '
                                                       'correctifs et le traitement de '
                                                       "l'incorrigible."},
                                            {'label': '7.9 - Gestion des changements',
                                             'detail': 'Vous pouvez expliquer demande, analyse '
                                                       "d'impact, approbation, tests, retour "
                                                       "arrière et la voie d'urgence."},
                                            {'label': '7.10 - Stratégies de reprise',
                                             'detail': 'Vous pouvez expliquer les types de '
                                                       'sauvegarde, RAID, les grappes et les sites '
                                                       'chaud, tiède et froid selon coût et '
                                                       'vitesse.'},
                                            {'label': '7.11 - Processus de reprise après sinistre',
                                             'detail': "Vous pouvez expliquer l'activation du plan "
                                                       'de reprise, les rôles, les communications '
                                                       "et l'ordre de redémarrage des systèmes."},
                                            {'label': '7.12 - Tester les plans de reprise après '
                                                      'sinistre',
                                             'detail': 'Vous pouvez expliquer exercices sur table, '
                                                       'revues guidées, simulations, tests '
                                                       'parallèles et interruptions complètes '
                                                       'selon risque et réalisme.'},
                                            {'label': '7.13 - Planification de la continuité '
                                                      "d'activité et exercices",
                                             'detail': 'Vous pouvez expliquer comment le BCP fait '
                                                       "tourner l'activité pendant que la reprise "
                                                       'restaure la technologie.'},
                                            {'label': '7.14 - Sécurité physique',
                                             'detail': 'Vous pouvez expliquer les contrôles de '
                                                       "périmètre, de bâtiment, d'étage et de "
                                                       'salle, et leur combinaison avec les '
                                                       'contrôles logiques.'},
                                            {'label': '7.15 - Sûreté et sécurité du personnel',
                                             'detail': 'Vous pouvez expliquer alarmes de '
                                                       'contrainte, sécurité en déplacement, '
                                                       "procédures d'urgence et la priorité des "
                                                       'personnes sur les actifs.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Domaine 8 - Sécurité du développement logiciel (10 % de '
                                          "l'examen)"},
                                 {'type': 'checklist',
                                  'items': [{'label': '8.1 - La sécurité dans le cycle de '
                                                      'développement logiciel',
                                             'detail': 'Vous pouvez expliquer les tâches de '
                                                       'sécurité dans les exigences, la '
                                                       'conception, le code, les tests, la '
                                                       'livraison et la maintenance.'},
                                            {'label': '8.2 - Contrôles de sécurité dans les '
                                                      'écosystèmes de développement',
                                             'detail': 'Vous pouvez expliquer la séparation des '
                                                       'environnements, les dépôts de code, la '
                                                       'sécurité CI/CD et la gestion des secrets.'},
                                            {'label': "8.3 - Évaluer l'efficacité de la sécurité "
                                                      'logicielle',
                                             'detail': 'Vous pouvez expliquer SAST, DAST, SCA, le '
                                                       'fuzzing et la revue de code, et ce que '
                                                       'chacun laisse passer.'},
                                            {'label': '8.4 - Impact de sécurité des logiciels '
                                                      'acquis',
                                             'detail': "Vous pouvez expliquer l'évaluation des "
                                                       'logiciels commerciaux, open source et '
                                                       'SaaS, y compris SBOM et risque de '
                                                       'licence.'},
                                            {'label': '8.5 - Lignes directrices et normes de '
                                                      'codage sécurisé',
                                             'detail': 'Vous pouvez expliquer validation des '
                                                       'entrées, encodage des sorties, requêtes '
                                                       'paramétrées et gestion sûre des '
                                                       'erreurs.'}]}]},
                     {'id': 'cheat-ports',
                      'title': 'Fiche : ports et protocoles',
                      'intro': 'Les noms de protocoles et les numéros sont identiques dans toutes '
                               'les langues. Apprenez le remplaçant sécurisé à côté de chaque '
                               "protocole hérité : c'est cet appariement que l'examen teste.",
                      'blocks': [{'type': 'table',
                                  'headers': ['Port', 'Protocole', "Usage / piège d'examen"],
                                  'rows': [['20/21',
                                            'FTP',
                                            'Transfert de fichiers ; 21 pour le contrôle, 20 pour '
                                            'les données en mode actif. En clair : remplacez par '
                                            'SFTP (22) ou FTPS.'],
                                           ['22',
                                            'SSH / SFTP / SCP',
                                            'Shell et transfert de fichiers sécurisés. La réponse '
                                            'sécurisée face à Telnet et FTP.'],
                                           ['23',
                                            'Telnet',
                                            'Connexion distante en clair. Si une option propose '
                                            'Telnet pour administrer, elle est presque toujours '
                                            'fausse.'],
                                           ['25',
                                            'SMTP',
                                            'Transfert de courriel entre serveurs. 587 pour la '
                                            'soumission authentifiée, 465 pour TLS implicite.'],
                                           ['53',
                                            'DNS',
                                            'Résolution de noms, UDP pour les requêtes, TCP pour '
                                            'les transferts de zone et grandes réponses. DNSSEC '
                                            'signe les réponses.'],
                                           ['67/68',
                                            'DHCP',
                                            "Attribution d'adresses ; serveur 67, client 68. DHCP "
                                            'pirate et épuisement sont les attaques classiques.'],
                                           ['69',
                                            'TFTP',
                                            'Transfert trivial, UDP, sans authentification. '
                                            'Acceptable pour des images de démarrage sur réseau '
                                            'fermé, nulle part ailleurs.'],
                                           ['80',
                                            'HTTP',
                                            "Web en clair. Redirigez vers HTTPS ; n'envoyez jamais "
                                            'identifiants ni cookies de session dessus.'],
                                           ['88',
                                            'Kerberos',
                                            'Authentification par tickets. Exige des horloges '
                                            'synchronisées : un décalage le casse.'],
                                           ['110',
                                            'POP3',
                                            'Relève de courriel, en clair. Forme sécurisée : POP3S '
                                            'sur 995.'],
                                           ['123',
                                            'NTP',
                                            "Synchronisation de l'heure. Petit protocole, grand "
                                            'impact : journaux, Kerberos et certificats en '
                                            'dépendent.'],
                                           ['143',
                                            'IMAP',
                                            'Accès au courriel avec dossiers côté serveur, en '
                                            'clair. Forme sécurisée : IMAPS sur 993.'],
                                           ['161/162',
                                            'SNMP',
                                            '161 interroge les agents, 162 reçoit les alertes. Les '
                                            'chaînes de communauté v1/v2c sont en clair ; utilisez '
                                            'v3.'],
                                           ['389',
                                            'LDAP',
                                            "Requêtes d'annuaire, en clair. Forme sécurisée : "
                                            'LDAPS sur 636.'],
                                           ['443',
                                            'HTTPS',
                                            'HTTP sur TLS. La réponse par défaut pour protéger le '
                                            'trafic web en transit.'],
                                           ['445',
                                            'SMB',
                                            'Partage de fichiers Windows. Bloquez au périmètre ; '
                                            'le déplacement latéral adore ce port.'],
                                           ['514',
                                            'Syslog',
                                            'Envoi de journaux, traditionnellement UDP. Protégez '
                                            'le canal et le collecteur, sinon les journaux peuvent '
                                            'être forgés.'],
                                           ['636',
                                            'LDAPS',
                                            "LDAP sur TLS. Le trafic d'annuaire transporte des "
                                            'identifiants : il ne doit pas circuler en clair.'],
                                           ['993', 'IMAPS', 'IMAP sur TLS.'],
                                           ['995', 'POP3S', 'POP3 sur TLS.'],
                                           ['1433',
                                            'Microsoft SQL Server',
                                            'Port de base de données. Les bases vivent sur des '
                                            'réseaux segmentés, jamais exposées à Internet.'],
                                           ['1812/1813',
                                            'RADIUS',
                                            '1812 authentification, 1813 comptabilité. Ne chiffre '
                                            'que le mot de passe, contrairement à TACACS+.'],
                                           ['3306',
                                            'MySQL',
                                            'Port de base de données. Même règle : segmentez, '
                                            "corrigez, n'exposez jamais."],
                                           ['3389',
                                            'RDP',
                                            'Bureau distant. Placez-le derrière un VPN ou une '
                                            'passerelle avec MFA ; le RDP exposé est scanné en '
                                            'permanence.'],
                                           ['49',
                                            'TACACS+',
                                            "AAA d'administration des équipements ; chiffre tout "
                                            'le contenu et sépare authentification, autorisation, '
                                            'comptabilité.'],
                                           ['500 / 4500',
                                            'IPsec IKE / NAT-T',
                                            'Échange de clés pour tunnels IPsec ; 4500 traverse le '
                                            'NAT. ESP est le protocole IP 50, pas un port.'],
                                           ['1194',
                                            'OpenVPN',
                                            'Port VPN courant, UDP par défaut. Un fait à '
                                            'reconnaître, pas une norme à défendre.'],
                                           ['5060/5061',
                                            'SIP / SIPS',
                                            'Signalisation voix ; 5061 est la forme TLS. Les '
                                            'médias (RTP) utilisent des ports dynamiques séparés.'],
                                           ['8080 / 8443',
                                            'HTTP / HTTPS alternatifs',
                                            "Courants pour proxys et consoles d'administration. Un "
                                            "port alternatif est de l'obscurité, pas de la "
                                            'sécurité.'],
                                           ['53/853',
                                            'DoT',
                                            'DNS sur TLS sur 853 ; DNS sur HTTPS passe par 443. Le '
                                            "DNS chiffré limite l'écoute passive des requêtes."]],
                                  'col_widths': [0.16, 0.26, 0.58]}]},
                     {'id': 'cheat-osi',
                      'title': 'Fiche : le modèle OSI',
                      'intro': 'La plupart des questions réseau demandent en réalité : à quelle '
                               'couche opère cet équipement ou cette attaque, et donc quel '
                               'contrôle peut le voir ?',
                      'blocks': [{'type': 'table',
                                  'headers': ['Couche', 'Nom', 'PDU', 'Exemples', "Piège d'examen"],
                                  'rows': [['7',
                                            'Application',
                                            'Données',
                                            'HTTP, DNS, SMTP, FTP',
                                            "L'utilisateur voit la couche 7 ; un WAF inspecte ici, "
                                            'un filtre de paquets non.'],
                                           ['6',
                                            'Présentation',
                                            'Données',
                                            'TLS, JPEG, ASCII, compression',
                                            'Chiffrement et encodage vivent ici dans le modèle, '
                                            'même si TLS repose sur TCP.'],
                                           ['5',
                                            'Session',
                                            'Données',
                                            'RPC, sessions NetBIOS, sessions SQL',
                                            "Rarement la réponse seule ; sachez qu'elle gère "
                                            "l'ouverture et la fermeture du dialogue."],
                                           ['4',
                                            'Transport',
                                            'Segment (TCP) / datagramme (UDP)',
                                            'TCP, UDP, numéros de port',
                                            'Les ports vivent ici. Un pare-feu à état suit les '
                                            'connexions de couche 4.'],
                                           ['3',
                                            'Réseau',
                                            'Paquet',
                                            'IP, ICMP, routeurs, IPsec',
                                            'Routeurs et pare-feu filtrants décident ici, sur les '
                                            'adresses.'],
                                           ['2',
                                            'Liaison de données',
                                            'Trame',
                                            'Ethernet, adresses MAC, commutateurs, WPA2',
                                            'Les commutateurs transmettent selon MAC ; '
                                            "l'usurpation ARP est une attaque de couche 2."],
                                           ['1',
                                            'Physique',
                                            'Bits',
                                            'Câbles, concentrateurs, radio, fibre',
                                            'Câble coupé, brouillage et écoute sont de couche 1 : '
                                            'aucun logiciel ne les répare.']],
                                  'col_widths': [0.08, 0.16, 0.2, 0.28, 0.28]},
                                 {'type': 'paragraph',
                                  'text': 'Correspondance TCP/IP : le modèle TCP/IP en quatre '
                                          'couches fusionne les couches OSI 5 à 7 en une couche '
                                          'Application, conserve Transport (4), renomme Réseau (3) '
                                          'en Internet et fusionne Liaison (2) et Physique (1) en '
                                          'Accès réseau. Quand une question nomme un protocole, '
                                          "placez-le d'abord dans OSI, puis répondez sur le "
                                          "contrôle capable d'inspecter cette couche."},
                                 {'type': 'paragraph',
                                  'text': 'Échelle de dépannage : avancez couche par couche et ne '
                                          "changez qu'une chose à la fois. De bas en haut "
                                          '(physique vers application) pour les pannes totales ; '
                                          'de haut en bas pour les erreurs applicatives sur réseau '
                                          'sain ; diviser pour régner part de la couche 3 - la '
                                          'passerelle répond-elle au ping ? - et progresse vers la '
                                          "panne. L'examen récompense l'échelle méthodique plutôt "
                                          'que les redémarrages au hasard, car chaque test élimine '
                                          'une couche entière de causes.'}]},
                     {'id': 'cheat-crypto',
                      'title': 'Fiche : cryptographie',
                      'intro': "L'examen demande rarement des calculs. Il demande quel outil "
                               'convient à la tâche, quel algorithme est cassé et qui détient '
                               'quelle clé.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Algorithme',
                                              'Type',
                                              'Taille de clé',
                                              'Usage',
                                              'Statut / piège'],
                                  'rows': [['DES',
                                            'Bloc symétrique',
                                            '56 bits effectifs',
                                            'Hérité seulement',
                                            'Cassé par force brute. Jamais la bonne réponse pour '
                                            'un nouveau système.'],
                                           ['3DES',
                                            'Bloc symétrique',
                                            '112/168 bits',
                                            'Migration héritée',
                                            'Déprécié et lent. Acceptable seulement comme étape de '
                                            'sortie de DES.'],
                                           ['AES',
                                            'Bloc symétrique',
                                            '128/192/256 bits',
                                            'Chiffrement de masse',
                                            'La réponse symétrique par défaut. Le mode compte : '
                                            'GCM authentifie, ECB fuit les motifs.'],
                                           ['ChaCha20',
                                            'Flux symétrique',
                                            '256 bits',
                                            'TLS sur mobiles',
                                            'Rapide en logiciel sans matériel AES. Un choix '
                                            'moderne sain.'],
                                           ['RSA',
                                            'Asymétrique',
                                            '2048 bits minimum, 3072+ préféré',
                                            'Échange de clés, signatures',
                                            'Lent : il protège une clé de session, jamais les '
                                            'données en masse directement.'],
                                           ['ECC',
                                            'Asymétrique',
                                            '256 bits environ égale RSA 3072',
                                            'TLS, mobile, IoT',
                                            'Clés plus petites, même force. Le choix de courbe et '
                                            "l'implémentation comptent."],
                                           ['Diffie-Hellman',
                                            'Accord de clé',
                                            'Groupes 2048 bits+ / ECDH',
                                            "Convenir d'un secret partagé",
                                            "Seul, il n'authentifie personne : associez-le à des "
                                            'certificats ou signatures.'],
                                           ['SHA-2 (SHA-256/384/512)',
                                            'Hachage',
                                            'Sortie 256/384/512 bits',
                                            'Intégrité, signatures',
                                            "Famille standard actuelle. Un hachage n'est pas un "
                                            'chiffrement : ni clé, ni retour.'],
                                           ['SHA-3',
                                            'Hachage',
                                            'Sortie variable',
                                            'Intégrité, signatures',
                                            'Construction différente de SHA-2 ; alternative '
                                            'valable, pas un remplacement imposé.'],
                                           ['MD5 / SHA-1',
                                            'Hachage',
                                            'Sortie 128 / 160 bits',
                                            'Sommes de contrôle héritées',
                                            'Collisions cassées. Faux pour signatures et '
                                            'certificats ; tolérable hors sécurité seulement.'],
                                           ['HMAC',
                                            'Hachage à clé',
                                            'Clé plus sortie de hachage',
                                            'Authentification de message',
                                            'Prouve intégrité et origine avec une clé partagée, '
                                            'sans non-répudiation.'],
                                           ['Signature numérique',
                                            'Processus asymétrique',
                                            'Clé privée du signataire',
                                            'Authenticité, intégrité, non-répudiation',
                                            'Signez le hachage, pas le document. Vérifiez avec la '
                                            'clé publique.']],
                                  'col_widths': [0.2, 0.18, 0.2, 0.2, 0.22]},
                                 {'type': 'bullets',
                                  'items': ['Signature numérique, étape par étape : hachez le '
                                            'message ; chiffrez le hachage avec votre clé privée ; '
                                            'envoyez message et signature ; le destinataire '
                                            'rehache le message et déchiffre la signature avec '
                                            'votre clé publique ; des hachages égaux prouvent '
                                            'intégrité et origine.',
                                            'Rôles PKI : une CA émet et signe les certificats ; '
                                            "une RA vérifie l'identité avant l'émission ; une CRL "
                                            'est la liste signée des certificats révoqués ; OCSP '
                                            'répond en temps réel à « ce certificat est-il encore '
                                            'valable ? ». Des certificats à courte durée réduisent '
                                            'la dépendance aux deux.',
                                            'Poignée de main TLS en bref : le client propose '
                                            'versions et chiffrements ; le serveur présente son '
                                            "certificat ; le client valide la chaîne jusqu'à une "
                                            'racine de confiance ; les deux dérivent les clés de '
                                            'session (le TLS moderne utilise Diffie-Hellman '
                                            "éphémère, d'où la confidentialité persistante) ; les "
                                            'données circulent ensuite en chiffrement symétrique.',
                                            "La gestion des clés est le vrai sujet d'examen : "
                                            'génération, stockage (HSM pour les clés de grande '
                                            'valeur), rotation, révocation et destruction. Un '
                                            'algorithme fort avec une clé divulguée ne protège '
                                            'rien.']}]},
                     {'id': 'cheat-risk',
                      'title': 'Fiche : formules de risque et BIA',
                      'intro': "Les questions de risque quantitatif sont de l'arithmétique avec du "
                               "vocabulaire. Apprenez les cinq formules et l'ordre de la BIA, et "
                               'ce sont des points gratuits.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Terme', 'Formule / définition', 'Attention'],
                                  'rows': [["AV (valeur de l'actif)",
                                            "Ce que l'actif vaut pour l'organisation",
                                            'Incluez remplacement, revenus et réputation, pas '
                                            "seulement le prix d'achat."],
                                           ["EF (facteur d'exposition)",
                                            "Pourcentage de l'actif perdu en un événement",
                                            'Un pourcentage : 40 % entre dans le calcul comme '
                                            '0,40.'],
                                           ['SLE (perte unitaire attendue)',
                                            'SLE = AV x EF',
                                            "Perte d'une seule occurrence, avant la fréquence."],
                                           ["ARO (taux d'occurrence annuel)",
                                            'Occurrences attendues par an',
                                            'Une fois en cinq ans donne un ARO de 0,2, pas 5.'],
                                           ['ALE (perte annuelle attendue)',
                                            'ALE = SLE x ARO',
                                            "Comparez l'ALE au coût du contrôle : au-delà, il faut "
                                            'une autre justification.'],
                                           ['Risque résiduel',
                                            'Risque restant après les contrôles',
                                            'Il doit être formellement accepté par le propriétaire '
                                            'du risque, avec date de revue.'],
                                           ['MTD (interruption maximale tolérée)',
                                            'MTD = RTO + WRT',
                                            'WRT : temps de reprise du travail, vérification des '
                                            'données et retour aux opérations normales.'],
                                           ['RTO (objectif de délai de reprise)',
                                            'Délai maximal acceptable pour rétablir un processus',
                                            'Fixé par la BIA, pas par la préférence informatique. '
                                            'Bien en deçà du MTD.'],
                                           ['RPO (objectif de point de reprise)',
                                            'Perte de données acceptable, mesurée en temps',
                                            "Dicte la fréquence de sauvegarde : un RPO d'une heure "
                                            'exige une protection au moins horaire.']],
                                  'col_widths': [0.28, 0.36, 0.36]},
                                 {'type': 'paragraph',
                                  'text': 'Exemple chiffré : un serveur de facturation vaut 200 '
                                          '000 (AV). Un rançongiciel détruirait 50 % de sa valeur '
                                          '(EF 0,50), donc SLE = 200 000 x 0,50 = 100 000. Si un '
                                          'tel événement est attendu une fois tous les quatre ans, '
                                          'ARO = 0,25 et ALE = 100 000 x 0,25 = 25 000 par an. Un '
                                          'contrôle de 8 000 par an qui divise la probabilité par '
                                          "deux ramène l'ALE à 12 500 : rentable sur les chiffres. "
                                          'Un contrôle de 40 000 par an exige une justification '
                                          'réglementaire ou de sûreté, car il coûte plus que la '
                                          'perte attendue.'},
                                 {'type': 'bullets',
                                  'items': ['Ordre de la BIA : identifier les processus critiques '
                                            "; déterminer l'impact d'une interruption dans le "
                                            'temps ; fixer MTD, RTO et RPO par processus ; '
                                            'identifier dépendances et ressources ; rapporter les '
                                            'priorités à la direction pour approbation.',
                                            "Réponses au risque : éviter (arrêter l'activité), "
                                            'atténuer (appliquer des contrôles), transférer '
                                            '(assurance, contrats - la redevabilité reste vôtre), '
                                            "accepter (formellement, dans l'appétence).",
                                            "L'analyse qualitative classe le risque avec des mots "
                                            "et des matrices : rapide, subjective. L'analyse "
                                            'quantitative le chiffre en monnaie avec SLE et ALE : '
                                            'plus lente, exige des données. Les programmes matures '
                                            "font le qualitatif d'abord, le quantitatif pour les "
                                            'décisions qui coûtent vraiment.']}]},
                     {'id': 'cheat-access',
                      'title': "Fiche : modèles d'accès et identité",
                      'intro': "Les questions d'accès récompensent l'appariement du modèle au but "
                               ': confidentialité, intégrité ou règles métier.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Modèle', 'Principe', "Piège d'examen"],
                                  'rows': [['DAC (discrétionnaire)',
                                            'Le propriétaire des données décide des accès, via des '
                                            'ACL',
                                            'Souple mais incohérent ; les propriétaires peuvent '
                                            'partager trop largement.'],
                                           ['MAC (obligatoire)',
                                            'Le système impose étiquettes et habilitations ; '
                                            "l'utilisateur ne peut pas passer outre",
                                            'Le plus fort pour les données classifiées ; rigide et '
                                            'coûteux à administrer.'],
                                           ['RBAC (basé sur les rôles)',
                                            "Les autorisations s'attachent aux rôles, les "
                                            'personnes en héritent',
                                            'Explosion et vieillissement des rôles sont le mode '
                                            "d'échec : revoyez les membres."],
                                           ['ABAC (basé sur les attributs)',
                                            "La politique évalue les attributs de l'utilisateur, "
                                            'de la ressource et du contexte',
                                            'Le plus souple et contextuel ; la complexité des '
                                            'politiques est le coût.'],
                                           ['Basé sur des règles',
                                            "Règles si/alors à l'échelle du système, comme un "
                                            'pare-feu ou des horaires',
                                            "Souvent confondu avec RBAC ; les règles s'appliquent "
                                            'à tous, les rôles aux fonctions.'],
                                           ['Bell-LaPadula',
                                            'Confidentialité : pas de lecture vers le haut, pas '
                                            "d'écriture vers le bas",
                                            "Protège le secret, ne dit rien de l'intégrité."],
                                           ['Biba',
                                            'Intégrité : pas de lecture vers le bas, pas '
                                            "d'écriture vers le haut",
                                            "L'image miroir de Bell-LaPadula : ne les inversez pas "
                                            'sous pression.'],
                                           ['Clark-Wilson',
                                            'Intégrité par transactions bien formées et séparation '
                                            'des tâches',
                                            "Modèle d'intégrité commercial ; transactions "
                                            "certifiées, pas d'étiquettes."],
                                           ['Brewer-Nash (muraille de Chine)',
                                            "L'accès dépend de l'historique : pas d'accès aux "
                                            'intérêts en conflit',
                                            "Conçu pour les conflits d'intérêts, par exemple "
                                            'conseiller des clients concurrents.']],
                                  'col_widths': [0.26, 0.4, 0.34]},
                                 {'type': 'bullets',
                                  'items': ["Facteurs d'authentification : ce que vous savez (mot "
                                            'de passe, NIP), ce que vous possédez (jeton, carte à '
                                            'puce, téléphone), ce que vous êtes (empreinte, '
                                            'visage), plus où vous êtes et ce que vous faites. '
                                            'Deux mots de passe restent un seul facteur.',
                                            'SSO et fédération : SAML transporte des assertions '
                                            "XML, courant pour le SSO web d'entreprise ; OAuth 2.0 "
                                            "délègue l'autorisation (jetons d'accès) et "
                                            "n'authentifie pas à lui seul ; OpenID Connect ajoute "
                                            "une couche d'identité sur OAuth 2.0 ; Kerberos "
                                            'utilise des tickets dans un royaume et dépend '
                                            "d'horloges synchronisées.",
                                            "Moindre privilège : l'accès minimal pour faire le "
                                            'travail, revu et retiré quand le poste change. '
                                            'Séparation des tâches : personne ne termine seul une '
                                            "transaction sensible. Besoin d'en connaître : même "
                                            'les personnes habilitées ne voient que ce que leur '
                                            'tâche exige.']}]},
                     {'id': 'cram-plan-7',
                      'title': 'Le plan express de 7 jours',
                      'intro': 'Pour une révision finale quand la matière est familière et '
                               "l'examen proche. Environ 3 à 4 heures concentrées par jour ; la "
                               'qualité du rappel vaut mieux que les heures au bureau.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Jour', 'Priorité', 'Kit + entraînement', 'Heures'],
                                  'rows': [['1',
                                            'Diagnostic + Domaine 1 (16 %)',
                                            'Diagnostic de 62 questions ; objectifs 1.1 à 1.12 ; '
                                            'fiche risque',
                                            '3-4'],
                                           ['2',
                                            'Domaines 3 et 4 (13 % chacun)',
                                            'Listes 3 et 4 ; fiches OSI, ports et cryptographie',
                                            '3-4'],
                                           ['3',
                                            'Domaines 5 et 7 (13 % chacun)',
                                            'Listes 5 et 7 ; fiche accès ; cartes mémoire 1 à 32',
                                            '3-4'],
                                           ['4',
                                            'Domaines 6, 2 et 8 (12/10/10 %)',
                                            'Listes 6, 2, 8 ; cartes mémoire 33 à 64',
                                            '3-4'],
                                           ['5',
                                            'Domaines faibles du jour 1',
                                            'Recochez les objectifs ratés ; questions de jugement '
                                            "chronométrées ; pièges d'examen",
                                            '3-4'],
                                           ['6',
                                            'Révision mixte complète',
                                            'Moyens mnémotechniques ; toutes les fiches ; une '
                                            'série mixte chronométrée ; revoyez seulement les '
                                            'erreurs',
                                            '2-3'],
                                           ['7',
                                            'Révision légère, puis arrêt',
                                            'Cartes encore manquées ; blancs de la liste ; coucher '
                                            'tôt',
                                            '1-2']],
                                  'col_widths': [0.1, 0.3, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'Protégez les dernières 48 heures : pas de matière '
                                          'nouvelle, pas de nuit blanche. Le sommeil consolide la '
                                          "mémoire mieux qu'un chapitre de plus, et un candidat "
                                          'reposé lit « MEILLEUR » et « PREMIER » plus '
                                          "attentivement qu'un candidat épuisé."}]},
                     {'id': 'cram-plan-30',
                      'title': 'Le plan express de 30 jours',
                      'intro': 'Pour un mois structuré avec de vraies lacunes à combler. Les '
                               "domaines suivent leur poids à l'examen, avec révision et "
                               "entraînement au jugement intégrés plutôt qu'ajoutés après coup.",
                      'blocks': [{'type': 'table',
                                  'headers': ['Jours', 'Priorité', 'Travail', 'Heures/jour'],
                                  'rows': [['1',
                                            'Point de départ',
                                            'Diagnostic de 62 questions ; marquez honnêtement '
                                            'chaque blanc de la liste',
                                            '2'],
                                           ['2-5',
                                            'Domaine 1 (16 %)',
                                            'Leçons des objectifs manqués ; fiche risque ; 20 '
                                            'questions par jour',
                                            '2-3'],
                                           ['6-8',
                                            'Domaine 3 (13 %)',
                                            'Fiches cryptographie et OSI ; liste 3 ; laboratoires '
                                            'si disponibles',
                                            '2-3'],
                                           ['9-11',
                                            'Domaine 4 (13 %)',
                                            'Fiche ports ; liste 4 ; scénarios réseau',
                                            '2-3'],
                                           ['12-14',
                                            'Domaine 5 (13 %)',
                                            "Fiche accès ; liste 5 ; scénarios d'identité",
                                            '2-3'],
                                           ['15-17',
                                            'Domaine 7 (13 %)',
                                            'Liste 7 ; ordre des incidents et de la reprise en '
                                            'exercices',
                                            '2-3'],
                                           ['18-19',
                                            'Domaine 6 (12 %)',
                                            "Liste 6 ; vocabulaire d'audit et de tests",
                                            '2'],
                                           ['20-21',
                                            'Domaine 2 (10 %)',
                                            'Liste 2 ; cycle de vie et classification des données',
                                            '2'],
                                           ['22-23',
                                            'Domaine 8 (10 %)',
                                            'Liste 8 ; codage sécurisé et ordre du SDLC',
                                            '2'],
                                           ['24-25',
                                            'Entraînement au jugement',
                                            'Séries chronométrées esprit manager ; section pièges '
                                            '; revoyez chaque erreur',
                                            '2-3'],
                                           ['26-27',
                                            'Réparation des domaines faibles',
                                            'Refaites le diagnostic ; étudiez seulement ce qui '
                                            'échoue encore',
                                            '2-3'],
                                           ['28',
                                            'Révision mixte complète',
                                            'Toutes les fiches et moyens mnémotechniques ; cartes '
                                            "mémoire d'un bout à l'autre",
                                            '2'],
                                           ['29',
                                            'Révision légère',
                                            'Cartes manquées et blancs de la liste seulement',
                                            '1'],
                                           ['30 / veille',
                                            'Arrêt',
                                            'Logistique, documents, sommeil. Aucune matière '
                                            'nouvelle dans les dernières 48 heures.',
                                            '0-1']],
                                  'col_widths': [0.16, 0.24, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'Si une journée glisse, réduisez le volume '
                                          "d'entraînement, pas le sommeil, et ne coupez jamais les "
                                          'jours de révision pour ajouter de la matière nouvelle. '
                                          'Le plan suppose un rappel régulier ; tout entasser dans '
                                          "le dernier week-end, c'est le plan de 7 jours avec de "
                                          'moins bonnes chances.'}]},
                     {'id': 'exam-traps',
                      'title': "Pièges d'examen : lire la question en manager",
                      'intro': 'La plupart des mauvaises réponses à cet examen sont techniquement '
                               'vraies et managérialement fausses. Voici les motifs qui les '
                               'séparent.',
                      'blocks': [{'type': 'bullets',
                                  'items': ['Pensez manager, pas technicien : la meilleure réponse '
                                            "protège l'activité, suit la politique et gère le "
                                            'risque. La correction technique astucieuse est '
                                            'souvent le leurre.',
                                            "La sécurité des personnes d'abord, toujours. Toute "
                                            'option qui risque une vie pour sauver des données ou '
                                            'des systèmes est fausse, aussi efficace soit-elle.',
                                            'Lisez MEILLEUR, PREMIER et PRINCIPAL au pied de la '
                                            'lettre : plusieurs options peuvent être de bonnes '
                                            'actions ; une seule est la première ou la meilleure. '
                                            "L'ordre est la question.",
                                            'Méfiez-vous des absolus - toujours, jamais, tous, '
                                            'aucun. La sécurité connaît rarement les absolus, et '
                                            'les options absolues sont habituellement fausses.',
                                            "La diligence raisonnable (due care), c'est faire ce "
                                            'qui est raisonnable ; la vérification préalable (due '
                                            "diligence), c'est rechercher avant de décider. Les "
                                            'questions les échangent exprès.',
                                            'La direction générale est redevable ; le RSSI et les '
                                            'équipes sont responsables. Déléguer des tâches ne '
                                            'délègue jamais la redevabilité.',
                                            "La politique avant la technologie : s'il n'existe pas "
                                            "de politique, la créer ou l'invoquer vaut mieux "
                                            "qu'acheter un outil.",
                                            "Évaluez avant d'agir : comprenez le risque, "
                                            "l'exigence ou l'impact avant de choisir un contrôle, "
                                            'un fournisseur ou une correction.',
                                            'Transférer le risque (assurance, externalisation) ne '
                                            'transfère jamais la redevabilité. Le résultat reste '
                                            'le vôtre.',
                                            'Accepter un risque est une décision formelle et '
                                            "documentée du propriétaire du risque : ni l'ignorer, "
                                            "ni le choix d'un ingénieur.",
                                            'Moindre privilège et séparation des tâches battent la '
                                            'commodité. Les options qui accordent un accès large '
                                            'et permanent pour « réduire les tickets » sont '
                                            'fausses.',
                                            "Détecter n'est pas prévenir : journaux, alarmes et "
                                            'audits trouvent les événements ; ils ne les arrêtent '
                                            'pas. Respectez le type de contrôle demandé.',
                                            'Le chiffrement protège la confidentialité ; le '
                                            "hachage, l'intégrité ; les signatures ajoutent "
                                            'authenticité et non-répudiation. Ne laissez pas les '
                                            'options échanger les rôles.',
                                            "Un contrôle qui coûte plus que l'ALE exige une "
                                            'justification non financière - sûreté, loi ou contrat '
                                            "- sinon c'est le mauvais achat.",
                                            'Les sauvegardes ne sont pas un plan de reprise. Tests '
                                            'de restauration, RTO/RPO et rôles transforment des '
                                            'sauvegardes en reprise.',
                                            'Confinement avant éradication, et préservation des '
                                            'preuves avant reconstruction - sauf si la sûreté '
                                            'exige une action immédiate.',
                                            "La gestion des changements s'applique aussi pendant "
                                            "les incidents, par la voie d'urgence : double "
                                            'approbation, journalisation, revue rétrospective.',
                                            'Les scans de vulnérabilités trouvent les faiblesses '
                                            "connues ; les tests d'intrusion prouvent "
                                            "l'exploitabilité ; les audits vérifient les contrôles "
                                            'selon des critères. Chacun prouve autre chose.',
                                            'La classification guide la manipulation. Si les '
                                            'données ne sont pas classifiées, les classifier vient '
                                            'avant le choix des produits de chiffrement.',
                                            "La vie privée, c'est un usage licite, minimal et lié "
                                            'à une finalité : pas seulement garder des données '
                                            'secrètes.',
                                            'La formation change les comportements ; la '
                                            "sensibilisation rappelle ; l'éducation construit la "
                                            "compréhension. Adaptez l'intervention au public.",
                                            'Les contrôles physiques et logiques se superposent ; '
                                            "aucun ne remplace l'autre. Une porte verrouillée ne "
                                            'corrige pas des mots de passe faibles.',
                                            'Quand deux réponses se valent, choisissez celle qui '
                                            'est documentée, approuvée et vérifiable plutôt que le '
                                            'contournement informel.',
                                            "Si une option propose d'arrêter l'activité pour être "
                                            'en sécurité, elle est presque sûrement fausse : la '
                                            'sécurité permet la mission, avec proportion.']}]},
                     {'id': 'mnemonics',
                      'title': 'Moyens mnémotechniques qui valent leur place',
                      'intro': "Des crochets courts pour les listes ordonnées que l'examen adore. "
                               "Dites l'expansion, pas seulement le crochet, sinon il ne vous "
                               "sauvera pas sous pression. Quand aucun moyen naturel n'existe en "
                               'français, le crochet anglais est conservé avec une expansion '
                               'traduite.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Sujet', 'Moyen mnémotechnique', 'Expansion'],
                                  'rows': [['OSI, de bas en haut',
                                            'Please Do Not Throw Sausage Pizza Away (anglais '
                                            'conservé)',
                                            'Physique, Liaison de données, Réseau, Transport, '
                                            'Session, Présentation, Application'],
                                           ['OSI, de haut en bas',
                                            'All People Seem To Need Data Processing (anglais '
                                            'conservé)',
                                            'Application, Présentation, Session, Transport, '
                                            'Réseau, Liaison de données, Physique'],
                                           ['Réponse aux incidents',
                                            'Préparer, Détecter, Confiner, Éradiquer, Reprendre, '
                                            'Apprendre',
                                            'Préparation ; détection et analyse ; confinement ; '
                                            'éradication ; reprise ; leçons apprises'],
                                           ['Ordre du BCP',
                                            'La BIA avant les plans, les plans avant les tests',
                                            "Analyse d'impact, puis stratégie et plan, puis "
                                            'exercices et maintenance'],
                                           ['Réponses au risque',
                                            'Éviter, Atténuer, Transférer, Accepter',
                                            'Arrêter, contrôler, partager financièrement, ou vivre '
                                            'avec formellement'],
                                           ['Bell-LaPadula contre Biba',
                                            'LaPadula scelle les lèvres (secret) ; Biba garde le '
                                            'livre (intégrité)',
                                            'Pas de lecture vers le haut / écriture vers le bas '
                                            "pour la confidentialité ; l'inverse pour l'intégrité"],
                                           ["Modèles d'accès",
                                            'DAC = propriétaire décide ; MAC = système impose ; '
                                            'RBAC = rôle ; ABAC = attributs',
                                            'La première lettre dit qui ou quoi décide'],
                                           ['Rôles crypto',
                                            'Symétrique pour la vitesse, asymétrique pour les '
                                            "inconnus, hachage pour l'empreinte",
                                            'Données en masse, échange de clés et signatures, '
                                            "contrôles d'intégrité"],
                                           ['SLE / ALE',
                                            'Unitaire, puis Annuel : SLE x ARO = ALE',
                                            "La perte d'un événement, fois sa fréquence, égale "
                                            "l'attente annuelle"],
                                           ['MTD',
                                            'MTD = RTO + WRT : rétablir, puis reprendre',
                                            'Systèmes revenus (RTO) plus travail vérifié et '
                                            'opérations normales reprises (WRT)'],
                                           ['Criminalistique',
                                            "Le volatile d'abord : registres, RAM, réseau, disque, "
                                            'sauvegardes',
                                            'Collectez par ordre de volatilité ; imagez avant '
                                            "d'analyser"],
                                           ['Sécurité du SDLC',
                                            'Exigences, Conception, Code, Tests, Livraison, '
                                            'Maintenance - sécurisez chaque étape',
                                            'Les tâches de sécurité appartiennent à chaque phase, '
                                            'pas seulement avant la livraison']],
                                  'col_widths': [0.24, 0.38, 0.38]}]},
                     {'id': 'flashcards',
                      'title': 'Cartes mémoire imprimables : 64 termes du glossaire',
                      'intro': 'Issu du glossaire Road to CISSP : 64 termes couvrant les 8 '
                               'domaines. Imprimez recto verso ou découpez en cartes ; dites la '
                               'définition à voix haute avant de retourner. Les termes manqués '
                               "retournent dans la pile : ce tri est la méthode d'étude.",
                      'blocks': [{'type': 'flashcards',
                                  'cards': [{'front': 'Diligence raisonnable (due care)',
                                             'back': 'Agir comme une organisation prudente : '
                                                     'mettre en place des mesures raisonnables et '
                                                     'pouvoir le démontrer.'},
                                            {'front': 'Vérification préalable (due diligence)',
                                             'back': 'Les vérifications effectuées avant une '
                                                     'décision : examiner les risques, les '
                                                     'fournisseurs ou les partenaires avant de '
                                                     "s'engager."},
                                            {'front': 'Appétence au risque',
                                             'back': 'Le niveau de risque que la direction accepte '
                                                     'pour atteindre ses objectifs ; il fixe le '
                                                     'seuil de chaque décision de traitement.'},
                                            {'front': 'Risque résiduel',
                                             'back': "Le risque qui subsiste après l'application "
                                                     'des contrôles ; il doit être accepté '
                                                     'formellement, pas simplement laissé de '
                                                     'côté.'},
                                            {'front': "Analyse d'impact sur l'activité (BIA)",
                                             'back': "L'étude qui classe les processus métier "
                                                     "selon la gravité d'une interruption et la "
                                                     'rapidité de reprise requise.'},
                                            {'front': 'Objectif de délai de reprise (RTO)',
                                             'back': 'Le délai maximal acceptable pour rétablir un '
                                                     'processus après une perturbation, défini par '
                                                     'la BIA.'},
                                            {'front': "Durée maximale d'interruption tolérée (MTD)",
                                             'back': 'Le seuil au-delà duquel une interruption '
                                                     "devient fatale pour l'entreprise ; la "
                                                     "reprise doit s'achever bien avant."},
                                            {'front': 'Congé obligatoire',
                                             'back': 'Obliger le personnel des postes sensibles à '
                                                     "prendre des congés, afin qu'un remplaçant "
                                                     "révèle d'éventuelles fraudes cachées."},
                                            {'front': 'Propriétaire des données',
                                             'back': 'Le rôle métier responsable qui classe les '
                                                     'données et décide qui peut les utiliser et à '
                                                     'quelle fin.'},
                                            {'front': 'Intendant des données',
                                             'back': 'Le rôle qui supervise la qualité du '
                                                     'traitement au quotidien : étiquettes, '
                                                     "demandes d'accès et règles de cycle de vie "
                                                     'en pratique.'},
                                            {'front': 'Gardien technique des données',
                                             'back': 'Le rôle technique qui stocke, sauvegarde et '
                                                     'protège les données exactement comme le '
                                                     'propriétaire le précise.'},
                                            {'front': 'Classification des données',
                                             'back': 'Étiqueter les données selon leur sensibilité '
                                                     'afin que les règles de manipulation, de '
                                                     'chiffrement et de partage suivent '
                                                     "l'étiquette."},
                                            {'front': 'Minimisation des données',
                                             'back': 'Ne collecter et ne conserver que les données '
                                                     'personnelles réellement nécessaires à une '
                                                     'finalité déclarée, rien de plus.'},
                                            {'front': 'Conservation légale (legal hold)',
                                             'back': "L'obligation de conserver les données "
                                                     'pertinentes, sauvegardes comprises, dès '
                                                     "qu'un litige est raisonnablement prévisible "
                                                     '; les suppressions cessent.'},
                                            {'front': 'Rémanence des données',
                                             'back': 'Les données résiduelles restant sur un '
                                                     'support après suppression ou formatage, '
                                                     "récupérables tant que le support n'est pas "
                                                     'correctement assaini.'},
                                            {'front': 'Assainissement des supports',
                                             'back': 'Rendre les données irrécupérables pour le '
                                                     'prochain usage du support : effacer pour un '
                                                     'réemploi interne, purger ou détruire avant '
                                                     'toute sortie de contrôle.'},
                                            {'front': 'Base de confiance (TCB)',
                                             'back': "L'ensemble du matériel, du micrologiciel et "
                                                     'des logiciels dont dépend la sécurité du '
                                                     'système ; il doit rester réduit et vérifié.'},
                                            {'front': 'Moniteur de référence',
                                             'back': 'Le contrôleur toujours invoqué et résistant '
                                                     'à la falsification qui arbitre chaque accès '
                                                     'à un objet.'},
                                            {'front': 'Échec sécurisé (fail secure)',
                                             'back': "Concevoir l'échec pour refuser par défaut, "
                                                     "afin qu'une panne ne devienne jamais un "
                                                     "contournement d'autorisation."},
                                            {'front': 'Défense en profondeur',
                                             'back': 'Superposer des contrôles indépendants afin '
                                                     "qu'une seule défaillance n'expose pas "
                                                     "l'actif à elle seule."},
                                            {'front': 'Chiffrement symétrique',
                                             'back': 'Chiffrement où une seule clé secrète '
                                                     'partagée verrouille et déverrouille ; '
                                                     'rapide, mais la clé doit être échangée en '
                                                     'sécurité.'},
                                            {'front': 'Infrastructure à clés publiques (PKI)',
                                             'back': 'Les autorités, certificats et processus qui '
                                                     'lient les clés publiques à des identités '
                                                     'dignes de confiance.'},
                                            {'front': 'Architecture zéro confiance',
                                             'back': 'Ne jamais faire confiance selon '
                                                     "l'emplacement réseau : chaque demande est "
                                                     'authentifiée, autorisée et chiffrée pour '
                                                     'elle-même.'},
                                            {'front': 'Attaque par canal auxiliaire',
                                             'back': "Extraire des secrets du comportement d'un "
                                                     'système - temps, consommation, bruit - '
                                                     'plutôt que de casser ses mathématiques.'},
                                            {'front': 'Segmentation réseau',
                                             'back': 'Diviser un réseau en zones aux passages '
                                                     "contrôlés, afin qu'une intrusion dans une "
                                                     'zone ne puisse pas se propager librement.'},
                                            {'front': 'Zone démilitarisée (DMZ)',
                                             'back': 'Un segment tampon hébergeant les services '
                                                     "publics, séparé à la fois d'Internet et du "
                                                     'réseau interne.'},
                                            {'front': 'Sécurité de la couche transport (TLS)',
                                             'back': 'Le protocole qui chiffre et authentifie le '
                                                     'trafic entre un client et un serveur, comme '
                                                     'dans HTTPS.'},
                                            {'front': 'DNSSEC',
                                             'back': 'Des enregistrements DNS signés qui '
                                                     'permettent aux résolveurs de détecter les '
                                                     'réponses forgées au lieu de les croire '
                                                     'aveuglément.'},
                                            {'front': 'Réseau privé virtuel (VPN)',
                                             'back': 'Un tunnel chiffré sur un réseau non fiable '
                                                     "qui fait agir un appareil distant comme s'il "
                                                     'était sur place.'},
                                            {'front': 'Accès réseau zéro confiance (ZTNA)',
                                             'back': "Accorder à un utilisateur vérifié l'accès à "
                                                     'une application à la fois, jamais à tout le '
                                                     'réseau.'},
                                            {'front': 'Authentification du courriel (SPF, DKIM, '
                                                      'DMARC)',
                                             'back': 'Des contrôles basés sur le DNS qui prouvent '
                                                     "qu'un message vient bien de votre domaine et "
                                                     'indiquent quoi faire des faux.'},
                                            {'front': 'IPsec',
                                             'back': 'Une suite qui chiffre et authentifie les '
                                                     'paquets IP, couramment utilisée pour les '
                                                     'tunnels site à site.'},
                                            {'front': 'Authentification multifacteur (MFA)',
                                             'back': 'Prouver son identité avec au moins deux '
                                                     'types de facteurs - savoir, posséder, être - '
                                                     "afin qu'un secret volé ne suffise pas."},
                                            {'front': 'Authentification unique (SSO)',
                                             'back': 'Se connecter une fois pour accéder à de '
                                                     'nombreuses applications, avec un seul '
                                                     'endroit pour appliquer la politique et '
                                                     "couper l'accès."},
                                            {'front': "Fédération d'identité",
                                             'back': "Faire confiance au fournisseur d'identité "
                                                     "d'une autre organisation pour attester ses "
                                                     'utilisateurs, selon une norme convenue.'},
                                            {'front': "Contrôle d'accès basé sur les rôles (RBAC)",
                                             'back': 'Accorder les autorisations aux rôles '
                                                     "professionnels plutôt qu'aux personnes, afin "
                                                     "que l'accès suive le rôle et non "
                                                     "l'individu."},
                                            {'front': "Contrôle d'accès basé sur les attributs "
                                                      '(ABAC)',
                                             'back': "Décider l'accès à partir d'attributs - "
                                                     'service, appareil, lieu, valeur - évalués '
                                                     'par la politique au moment de la demande.'},
                                            {'front': 'Gestion des accès privilégiés (PAM)',
                                             'back': 'Mettre en coffre, intermédier et enregistrer '
                                                     'les accès administrateur afin que les droits '
                                                     'puissants soient empruntés, jamais '
                                                     'possédés.'},
                                            {'front': "Vérification d'identité (proofing)",
                                             'back': "Vérifier les preuves qu'une personne est "
                                                     'bien qui elle prétend être avant de délivrer '
                                                     'un compte ou un identifiant.'},
                                            {'front': 'Recertification des accès',
                                             'back': 'Faire réapprouver périodiquement chaque '
                                                     'droit par les gestionnaires et retirer tout '
                                                     'ce que personne ne peut justifier.'},
                                            {'front': 'Évaluation des vulnérabilités',
                                             'back': 'Analyser et examiner les systèmes pour '
                                                     'trouver les faiblesses connues, puis les '
                                                     'classer pour réparation.'},
                                            {'front': "Test d'intrusion",
                                             'back': 'Une attaque simulée autorisée qui prouve '
                                                     "jusqu'où un vrai intrus pourrait aller, dans "
                                                     'des règles convenues.'},
                                            {'front': 'Audit',
                                             'back': 'Un contrôle indépendant que les mesures '
                                                     'existent, fonctionnent comme annoncé et '
                                                     'laissent des preuves vérifiables par un '
                                                     'tiers.'},
                                            {'front': 'Test des contrôles',
                                             'back': "Mettre un contrôle à l'épreuve pour voir "
                                                     "s'il empêche ou détecte réellement ce qu'il "
                                                     'prétend.'},
                                            {'front': 'Revue des journaux',
                                             'back': "Examiner les journaux d'événements à la "
                                                     "recherche d'anomalies et de preuves, "
                                                     'idéalement centralisés avant la rotation des '
                                                     'copies locales.'},
                                            {'front': 'Échantillonnage',
                                             'back': 'Tester un sous-ensemble représentatif plutôt '
                                                     "que tout, avec une taille d'échantillon "
                                                     'adaptée à la confiance requise.'},
                                            {'front': 'SOC 2 type II',
                                             'back': "Un rapport sur l'efficacité réelle des "
                                                     "contrôles d'un fournisseur sur une période, "
                                                     'pas seulement un jour donné.'},
                                            {'front': "Plan d'action et jalons (POA&M)",
                                             'back': 'La liste suivie des constats avec '
                                                     'responsables, correctifs et dates, afin que '
                                                     'les faiblesses acceptées ne soient jamais '
                                                     'oubliées.'},
                                            {'front': 'Réponse aux incidents',
                                             'back': 'Le cycle répété de préparation, détection, '
                                                     'confinement, éradication, reprise et '
                                                     'apprentissage après un incident.'},
                                            {'front': 'Confinement',
                                             'back': "Limiter la propagation d'un incident tout en "
                                                     'préservant les preuves : une décision, pas '
                                                     'le réflexe de tout débrancher.'},
                                            {'front': 'Chaîne de conservation des preuves',
                                             'back': 'La trace documentée de qui a détenu une '
                                                     "preuve, quand et comment, afin qu'elle reste "
                                                     'recevable et crédible.'},
                                            {'front': 'Objectif de point de reprise (RPO)',
                                             'back': 'La perte de données acceptable, mesurée en '
                                                     'temps ; elle dicte la fréquence des '
                                                     'sauvegardes.'},
                                            {'front': 'Site chaud (hot site)',
                                             'back': 'Un site alternatif entièrement équipé, doté '
                                                     'de personnel et synchronisé, prêt à prendre '
                                                     'le relais en quelques heures.'},
                                            {'front': 'Gestion des informations et événements de '
                                                      'sécurité (SIEM)',
                                             'back': 'La plateforme qui collecte les journaux '
                                                     'partout, les corrèle et lève des alertes '
                                                     "dignes d'attention humaine."},
                                            {'front': "Changement d'urgence",
                                             'back': 'Une voie rapide préapprouvée pour les '
                                                     'correctifs urgents : double approbation, '
                                                     'journalisation complète et revue '
                                                     'rétrospective, jamais un contournement '
                                                     'silencieux.'},
                                            {'front': 'Contrôle de détection',
                                             'back': 'Un contrôle qui repère et signale les '
                                                     'événements indésirables après coup, comme '
                                                     'les alarmes, les audits et les alertes de '
                                                     'journaux.'},
                                            {'front': 'Cycle de développement logiciel sécurisé '
                                                      '(SDLC)',
                                             'back': 'Intégrer la sécurité à chaque phase - '
                                                     'exigences, conception, code, tests, '
                                                     "livraison - plutôt que de l'ajouter à la "
                                                     'fin.'},
                                            {'front': 'Modélisation des menaces',
                                             'back': "Cartographier ce que l'on construit, ce qui "
                                                     'peut mal tourner et quelles menaces '
                                                     'comptent, avant que le code ne fige la '
                                                     'conception.'},
                                            {'front': 'Analyse statique (SAST)',
                                             'back': "Analyser le code source sans l'exécuter pour "
                                                     'trouver tôt les motifs non sécurisés, quand '
                                                     'les correctifs coûtent peu.'},
                                            {'front': 'Analyse dynamique (DAST)',
                                             'back': "Sonder une application en cours d'exécution "
                                                     "de l'extérieur, comme un attaquant, pour "
                                                     'trouver les failles invisibles à la revue de '
                                                     'code.'},
                                            {'front': 'Analyse de composition logicielle (SCA)',
                                             'back': 'Inventorier les composants tiers et signaler '
                                                     'ceux qui présentent des vulnérabilités '
                                                     'connues ou des licences risquées.'},
                                            {'front': 'Validation des entrées',
                                             'back': 'Vérifier chaque entrée par rapport à ce qui '
                                                     'est attendu - type, longueur, plage - et '
                                                     'rejeter le reste, côté serveur.'},
                                            {'front': 'Signature de code',
                                             'back': 'Signer cryptographiquement les livraisons '
                                                     'afin que les utilisateurs vérifient qui les '
                                                     "a publiées et que rien n'a changé depuis."},
                                            {'front': 'Séparation des environnements',
                                             'back': 'Séparer développement, tests et production, '
                                                     'avec une promotion contrôlée, afin que les '
                                                     'expériences ne touchent jamais les données '
                                                     'réelles.'}]}]}]},
 'es': {'title': 'Kit de repaso exprés CISSP',
        'subtitle': 'Descarga única - EN / FR / ES - Road to CISSP',
        'sections': [{'id': 'how-to-use',
                      'title': 'Cómo usar este kit',
                      'intro': 'Un compañero corto e imprimible para el tramo final: no es un '
                               'curso ni una promesa. Funciona mejor después de haber estudiado el '
                               'material una vez y necesitar encontrar, rápido, lo que sigue '
                               'flojo.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Empieza con evidencia, no por la primera página. Haz el '
                                          'diagnóstico gratuito de 62 preguntas en '
                                          'road2cissp.com/academy/cissp/diagnostic - una pregunta '
                                          'por objetivo oficial - y anota qué dominios salen más '
                                          'débiles. Después trabaja la lista de objetivos de esos '
                                          'dominios primero y usa las hojas de repaso para reparar '
                                          'los hechos concretos que fallaste.'},
                                 {'type': 'bullets',
                                  'items': ['Plan de 7 días: para un repaso final cuando el examen '
                                            'está cerca y el material ya es familiar. Repasa cada '
                                            'dominio, los más pesados primero, y protege las '
                                            'últimas 48 horas.',
                                            'Plan de 30 días: para un mes estructurado cuando aún '
                                            'quedan huecos reales. Reparte los dominios según su '
                                            'peso en el examen e integra práctica de juicio y '
                                            'descanso.',
                                            'En ambos casos, marca un objetivo solo cuando puedas '
                                            'explicarlo en voz alta. Una marca indefendible es '
                                            'peor que un blanco honesto, porque oculta exactamente '
                                            'qué estudiar después.',
                                            'Imprime las tarjetas por ambas caras o corta las '
                                            'páginas en tarjetas. Di la definición antes de '
                                            'voltear la tarjeta: el esfuerzo de recordar es donde '
                                            'ocurre el aprendizaje.']},
                                 {'type': 'paragraph',
                                  'text': 'Nada en este kit garantiza un resultado. Organiza el '
                                          'repaso para que tus horas restantes vayan a tus '
                                          'objetivos más débiles y no a tus temas favoritos. '
                                          'Combínalo con preguntas cronometradas y con las '
                                          'lecciones y laboratorios de Road to CISSP para todo lo '
                                          'que la lista revele.'}]},
                     {'id': 'objective-checklist',
                      'title': 'La lista de los 62 objetivos',
                      'intro': 'Marca un objetivo solo cuando puedas responder la consigna en voz '
                               'alta, sin notas y con un ejemplo. Toda duda devuelve el objetivo a '
                               'tu plan de estudio: la duda es la señal útil, no la marca.',
                      'blocks': [{'type': 'paragraph',
                                  'text': 'Dominio 1: Seguridad y gestión de riesgos (16 % del '
                                          'examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '1.1 - Ética profesional',
                                             'detail': 'Puedes explicar por qué proteger a las '
                                                       'personas y al público va antes que los '
                                                       'sistemas o el empleador.'},
                                            {'label': '1.2 - Conceptos de seguridad: los cinco '
                                                      'pilares',
                                             'detail': 'Puedes explicar confidencialidad, '
                                                       'integridad, disponibilidad, autenticidad y '
                                                       'no repudio con un ejemplo de cada uno.'},
                                            {'label': '1.3 - Principios de gobernanza de la '
                                                      'seguridad',
                                             'detail': 'Puedes explicar por qué la alta dirección '
                                                       'es responsable de los resultados de '
                                                       'seguridad y cómo la gobernanza los alinea '
                                                       'con los objetivos del negocio.'},
                                            {'label': '1.4 - Cuestiones legales, regulatorias y de '
                                                      'privacidad',
                                             'detail': 'Puedes explicar la diferencia entre '
                                                       'derecho penal, civil y administrativo y '
                                                       'nombrar deberes comunes de privacidad.'},
                                            {'label': '1.5 - Tipos de investigación y requisitos',
                                             'detail': 'Puedes explicar cómo difieren las '
                                                       'investigaciones administrativas, penales, '
                                                       'civiles y regulatorias en estándar de '
                                                       'prueba.'},
                                            {'label': '1.6 - Políticas, estándares, procedimientos '
                                                      'y directrices',
                                             'detail': 'Puedes explicar cuáles de estos documentos '
                                                       'son obligatorios, cuáles son '
                                                       'recomendaciones y quién aprueba cada uno.'},
                                            {'label': '1.7 - Requisitos de continuidad del negocio '
                                                      'y BIA',
                                             'detail': 'Puedes explicar cómo un BIA ordena los '
                                                       'procesos y fija MTD, RTO y RPO antes de '
                                                       'escribir cualquier plan de recuperación.'},
                                            {'label': '1.8 - Políticas y procedimientos de '
                                                      'seguridad del personal',
                                             'detail': 'Puedes explicar los controles de '
                                                       'selección, incorporación, cambio de rol y '
                                                       'salida, y por qué el acceso se corta '
                                                       'primero.'},
                                            {'label': '1.9 - Conceptos de gestión de riesgos',
                                             'detail': 'Puedes explicar amenaza, vulnerabilidad, '
                                                       'impacto, probabilidad, riesgo residual y '
                                                       'las cuatro respuestas al riesgo.'},
                                            {'label': '1.10 - Conceptos y métodos de modelado de '
                                                      'amenazas',
                                             'detail': 'Puedes explicar STRIDE y los árboles de '
                                                       'ataque, y en qué momento del proyecto se '
                                                       'hace el modelado.'},
                                            {'label': '1.11 - Gestión de riesgos de la cadena de '
                                                      'suministro (SCRM)',
                                             'detail': 'Puedes explicar por qué el riesgo de '
                                                       'proveedores se evalúa antes de comprar y '
                                                       'se vigila después, no una sola vez.'},
                                            {'label': '1.12 - Concienciación, educación y '
                                                      'formación en seguridad',
                                             'detail': 'Puedes explicar la diferencia entre '
                                                       'concienciación, formación y educación, y '
                                                       'cómo se mide cada una.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 2: Seguridad de activos (10 % del examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '2.1 - Identificar y clasificar la '
                                                      'información y los activos',
                                             'detail': 'Puedes explicar quién clasifica los datos, '
                                                       'quién decide y por qué la clasificación '
                                                       'guía todos los controles posteriores.'},
                                            {'label': '2.2 - Requisitos de manejo de información y '
                                                      'activos',
                                             'detail': 'Puedes explicar las reglas de etiquetado, '
                                                       'almacenamiento, transporte y compartición '
                                                       'según el nivel de clasificación.'},
                                            {'label': '2.3 - Provisionar información y activos de '
                                                      'forma segura',
                                             'detail': 'Puedes explicar el aprovisionamiento '
                                                       'seguro de cuentas, dispositivos y acceso a '
                                                       'datos, con mínimo privilegio por defecto.'},
                                            {'label': '2.4 - Gestión del ciclo de vida de los '
                                                      'datos',
                                             'detail': 'Puedes explicar crear, almacenar, usar, '
                                                       'compartir, archivar y destruir, y el '
                                                       'control clave en cada etapa.'},
                                            {'label': '2.5 - Retención de activos: fin de vida y '
                                                      'fin de soporte',
                                             'detail': 'Puedes explicar los plazos de retención, '
                                                       'la retención legal y el riesgo de sistemas '
                                                       'sin soporte.'},
                                            {'label': '2.6 - Controles de seguridad de datos y '
                                                      'cumplimiento',
                                             'detail': 'Puedes explicar el cifrado en reposo, en '
                                                       'tránsito y en uso, además de DLP, '
                                                       'enmascaramiento, tokenización y gestión de '
                                                       'derechos.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 3: Arquitectura e ingeniería de seguridad (13 % '
                                          'del examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '3.1 - Principios de diseño seguro',
                                             'detail': 'Puedes explicar mínimo privilegio, defensa '
                                                       'en profundidad, fallo seguro, separación '
                                                       'de funciones y confianza cero como '
                                                       'decisiones de diseño.'},
                                            {'label': '3.2 - Modelos de seguridad',
                                             'detail': 'Puedes explicar Bell-LaPadula, Biba, '
                                                       'Clark-Wilson y Brewer-Nash según lo que '
                                                       'protege cada uno.'},
                                            {'label': '3.3 - Seleccionar controles según los '
                                                      'requisitos de seguridad del sistema',
                                             'detail': 'Puedes explicar cómo los requisitos, y no '
                                                       'las funciones de un producto, deciden qué '
                                                       'controles se eligen.'},
                                            {'label': '3.4 - Capacidades de seguridad de los '
                                                      'sistemas de información',
                                             'detail': 'Puedes explicar protección de memoria, '
                                                       'TPM, enclaves seguros, virtualización y '
                                                       'base informática confiable en términos '
                                                       'simples.'},
                                            {'label': '3.5 - Vulnerabilidades de arquitectura, '
                                                      'diseño y soluciones',
                                             'detail': 'Puedes explicar las debilidades comunes en '
                                                       'clientes, servidores, bases de datos, '
                                                       'nube, IoT, ICS y sistemas embebidos.'},
                                            {'label': '3.6 - Soluciones criptográficas',
                                             'detail': 'Puedes explicar cuándo usar simétrico, '
                                                       'asimétrico, hash y firmas digitales, y '
                                                       'cómo la PKI los une.'},
                                            {'label': '3.7 - Métodos de ataques criptoanalíticos',
                                             'detail': 'Puedes explicar fuerza bruta, diccionario, '
                                                       'tablas arcoíris, cumpleaños, canal lateral '
                                                       'y degradación.'},
                                            {'label': '3.8 - Principios de diseño de sitios e '
                                                      'instalaciones',
                                             'detail': 'Puedes explicar CPTED, los perímetros en '
                                                       'capas y por qué elegir el sitio es una '
                                                       'decisión de seguridad.'},
                                            {'label': '3.9 - Controles de seguridad de sitios e '
                                                      'instalaciones',
                                             'detail': 'Puedes explicar energía, climatización, '
                                                       'extinción de incendios, cerraduras, '
                                                       'esclusas y monitoreo como un conjunto de '
                                                       'controles físicos.'},
                                            {'label': '3.10 - Ciclo de vida de los sistemas de '
                                                      'información',
                                             'detail': 'Puedes explicar inicio, desarrollo, '
                                                       'implementación, operación y retiro, con '
                                                       'las tareas de seguridad de cada fase.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 4: Seguridad de comunicaciones y redes (13 % '
                                          'del examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '4.1 - Diseño de arquitectura de red segura',
                                             'detail': 'Puedes explicar OSI y TCP/IP, la '
                                                       'segmentación, la DMZ y dónde va cada '
                                                       'control en la pila.'},
                                            {'label': '4.2 - Componentes de red seguros',
                                             'detail': 'Puedes explicar cortafuegos, proxies, '
                                                       'balanceadores, NAC e IDS/IPS, y qué '
                                                       'distingue a cada uno.'},
                                            {'label': '4.3 - Canales de comunicación seguros',
                                             'detail': 'Puedes explicar TLS, IPsec, los tipos de '
                                                       'VPN, la autenticación de correo y los '
                                                       'riesgos de voz y video.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 5: Gestión de identidades y accesos (13 % del '
                                          'examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '5.1 - Controlar el acceso físico y lógico a '
                                                      'los activos',
                                             'detail': 'Puedes explicar cómo los controles de '
                                                       'acceso físicos y lógicos se refuerzan en '
                                                       'lugar de sustituirse.'},
                                            {'label': '5.2 - Estrategia de identificación y '
                                                      'autenticación',
                                             'detail': 'Puedes explicar identificación, '
                                                       'autenticación y autorización, y los tres '
                                                       'tipos de factores.'},
                                            {'label': '5.3 - Identidad federada con servicios de '
                                                      'terceros',
                                             'detail': 'Puedes explicar SAML, OAuth 2.0 y OpenID '
                                                       'Connect según el trabajo real de cada '
                                                       'uno.'},
                                            {'label': '5.4 - Mecanismos de autorización',
                                             'detail': 'Puedes explicar DAC, MAC, RBAC, ABAC y el '
                                                       'acceso basado en reglas, y elegir el '
                                                       'correcto según el escenario.'},
                                            {'label': '5.5 - Ciclo de vida del aprovisionamiento '
                                                      'de identidad y acceso',
                                             'detail': 'Puedes explicar incorporación, cambios y '
                                                       'salida, las revisiones de acceso y por qué '
                                                       'las cuentas huérfanas son un hallazgo.'},
                                            {'label': '5.6 - Sistemas de autenticación',
                                             'detail': 'Puedes explicar Kerberos, RADIUS, TACACS+, '
                                                       'los certificados, los errores biométricos '
                                                       'y la gestión de credenciales.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 6: Evaluación y pruebas de seguridad (12 % del '
                                          'examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '6.1 - Estrategias de evaluación, prueba y '
                                                      'auditoría',
                                             'detail': 'Puedes explicar evaluación de '
                                                       'vulnerabilidades, prueba de penetración y '
                                                       'auditoría, y qué puede probar cada una.'},
                                            {'label': '6.2 - Prueba de controles de seguridad',
                                             'detail': 'Puedes explicar cómo probar el diseño de '
                                                       'un control y su eficacia real en el '
                                                       'tiempo.'},
                                            {'label': '6.3 - Recopilar datos de procesos de '
                                                      'seguridad',
                                             'detail': 'Puedes explicar revisiones de cuentas, '
                                                       'revisión de registros, métricas y KPI como '
                                                       'evidencia, no como papeleo.'},
                                            {'label': '6.4 - Analizar resultados de pruebas e '
                                                      'informar',
                                             'detail': 'Puedes explicar los falsos positivos, el '
                                                       'manejo de excepciones y cómo los hallazgos '
                                                       'se vuelven un plan de acción seguido.'},
                                            {'label': '6.5 - Auditorías de seguridad',
                                             'detail': 'Puedes explicar auditorías internas y '
                                                       'externas, los informes SOC y por qué '
                                                       'importa la independencia del auditor.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 7: Operaciones de seguridad (13 % del examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '7.1 - Investigaciones: evidencia y forense',
                                             'detail': 'Puedes explicar el orden de volatilidad, '
                                                       'la cadena de custodia y por qué se crea la '
                                                       'imagen antes de analizar.'},
                                            {'label': '7.2 - Registro y monitoreo',
                                             'detail': 'Puedes explicar las fuentes de registros, '
                                                       'la correlación SIEM, el ajuste de alertas '
                                                       'y la protección de los registros.'},
                                            {'label': '7.3 - Gestión de la configuración',
                                             'detail': 'Puedes explicar las líneas base, las '
                                                       'imágenes doradas, la detección de '
                                                       'desviaciones y el riesgo de cambios no '
                                                       'documentados.'},
                                            {'label': '7.4 - Conceptos fundamentales de '
                                                      'operaciones de seguridad',
                                             'detail': 'Puedes explicar necesidad de conocer, '
                                                       'mínimo privilegio, separación de '
                                                       'funciones, rotación y vacaciones '
                                                       'obligatorias en operaciones.'},
                                            {'label': '7.5 - Protección de recursos',
                                             'detail': 'Puedes explicar el manejo de medios, el '
                                                       'inventario de activos y la protección '
                                                       'diaria de hardware, software y datos.'},
                                            {'label': '7.6 - Gestión de incidentes',
                                             'detail': 'Puedes explicar preparación, detección, '
                                                       'análisis, contención, erradicación, '
                                                       'recuperación y lecciones aprendidas, en '
                                                       'orden.'},
                                            {'label': '7.7 - Medidas de detección y prevención',
                                             'detail': 'Puedes explicar IDS e IPS, honeypots, '
                                                       'antimalware, sandbox y listas blancas '
                                                       'según su ubicación y acción.'},
                                            {'label': '7.8 - Gestión de parches y vulnerabilidades',
                                             'detail': 'Puedes explicar la priorización por '
                                                       'explotabilidad y exposición, la prueba de '
                                                       'parches y qué hacer con lo que no se puede '
                                                       'parchear.'},
                                            {'label': '7.9 - Gestión de cambios',
                                             'detail': 'Puedes explicar solicitud, análisis de '
                                                       'impacto, aprobación, pruebas, reversión y '
                                                       'la vía de emergencia.'},
                                            {'label': '7.10 - Estrategias de recuperación',
                                             'detail': 'Puedes explicar los tipos de copia, RAID, '
                                                       'los clústeres y los sitios caliente, tibio '
                                                       'y frío según costo y velocidad.'},
                                            {'label': '7.11 - Procesos de recuperación ante '
                                                      'desastres',
                                             'detail': 'Puedes explicar la activación del plan de '
                                                       'recuperación, los roles, las '
                                                       'comunicaciones y el orden de regreso de '
                                                       'los sistemas.'},
                                            {'label': '7.12 - Probar los planes de recuperación '
                                                      'ante desastres',
                                             'detail': 'Puedes explicar ejercicios de mesa, '
                                                       'recorridos, simulaciones, pruebas '
                                                       'paralelas e interrupción total según '
                                                       'riesgo y realismo.'},
                                            {'label': '7.13 - Planificación de continuidad del '
                                                      'negocio y ejercicios',
                                             'detail': 'Puedes explicar cómo el BCP mantiene el '
                                                       'negocio en marcha mientras la recuperación '
                                                       'restaura la tecnología.'},
                                            {'label': '7.14 - Seguridad física',
                                             'detail': 'Puedes explicar los controles de '
                                                       'perímetro, edificio, piso y sala, y cómo '
                                                       'se combinan con los controles lógicos.'},
                                            {'label': '7.15 - Seguridad y protección del personal',
                                             'detail': 'Puedes explicar alarmas de coacción, '
                                                       'seguridad en viajes, procedimientos de '
                                                       'emergencia y la prioridad de las personas '
                                                       'sobre los activos.'}]},
                                 {'type': 'paragraph',
                                  'text': 'Dominio 8: Seguridad del desarrollo de software (10 % '
                                          'del examen)'},
                                 {'type': 'checklist',
                                  'items': [{'label': '8.1 - La seguridad en el ciclo de vida de '
                                                      'desarrollo de software',
                                             'detail': 'Puedes explicar las tareas de seguridad en '
                                                       'requisitos, diseño, código, pruebas, '
                                                       'entrega y mantenimiento.'},
                                            {'label': '8.2 - Controles de seguridad en ecosistemas '
                                                      'de desarrollo',
                                             'detail': 'Puedes explicar la segregación de '
                                                       'entornos, los repositorios, la seguridad '
                                                       'CI/CD y el manejo de secretos.'},
                                            {'label': '8.3 - Evaluar la eficacia de la seguridad '
                                                      'del software',
                                             'detail': 'Puedes explicar SAST, DAST, SCA, fuzzing y '
                                                       'revisión de código, y qué deja pasar cada '
                                                       'uno.'},
                                            {'label': '8.4 - Impacto de seguridad del software '
                                                      'adquirido',
                                             'detail': 'Puedes explicar la evaluación de software '
                                                       'comercial, de código abierto y SaaS, '
                                                       'incluido SBOM y riesgo de licencias.'},
                                            {'label': '8.5 - Directrices y estándares de '
                                                      'codificación segura',
                                             'detail': 'Puedes explicar validación de entradas, '
                                                       'codificación de salidas, consultas '
                                                       'parametrizadas y manejo seguro de '
                                                       'errores.'}]}]},
                     {'id': 'cheat-ports',
                      'title': 'Hoja de repaso: puertos y protocolos',
                      'intro': 'Los nombres de protocolos y los números son iguales en todos los '
                               'idiomas. Aprende el reemplazo seguro junto a cada protocolo '
                               'heredado: ese emparejamiento es lo que evalúa el examen.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Puerto', 'Protocolo', 'Uso / trampa de examen'],
                                  'rows': [['20/21',
                                            'FTP',
                                            'Transferencia de archivos; 21 es control, 20 son '
                                            'datos en modo activo. En claro: reemplaza con SFTP '
                                            '(22) o FTPS.'],
                                           ['22',
                                            'SSH / SFTP / SCP',
                                            'Shell y transferencia de archivos seguros. La '
                                            'respuesta segura frente a Telnet y FTP.'],
                                           ['23',
                                            'Telnet',
                                            'Acceso remoto en claro. Si una opción ofrece Telnet '
                                            'para administrar, casi siempre es incorrecta.'],
                                           ['25',
                                            'SMTP',
                                            'Transferencia de correo entre servidores. 587 es '
                                            'envío autenticado; 465 es TLS implícito.'],
                                           ['53',
                                            'DNS',
                                            'Resolución de nombres, UDP para consultas, TCP para '
                                            'transferencias de zona y respuestas grandes. DNSSEC '
                                            'firma las respuestas.'],
                                           ['67/68',
                                            'DHCP',
                                            'Asignación de direcciones; servidor 67, cliente 68. '
                                            'DHCP pirata y agotamiento son los ataques clásicos.'],
                                           ['69',
                                            'TFTP',
                                            'Transferencia trivial, UDP, sin autenticación. '
                                            'Aceptable para imágenes de arranque en red cerrada, '
                                            'en ningún otro sitio.'],
                                           ['80',
                                            'HTTP',
                                            'Web en claro. Redirige a HTTPS; nunca envíes '
                                            'credenciales ni cookies de sesión por él.'],
                                           ['88',
                                            'Kerberos',
                                            'Autenticación por tickets. Necesita relojes '
                                            'sincronizados: la desviación horaria lo rompe.'],
                                           ['110',
                                            'POP3',
                                            'Descarga de correo, en claro. Forma segura: POP3S en '
                                            '995.'],
                                           ['123',
                                            'NTP',
                                            'Sincronización de hora. Protocolo pequeño, impacto '
                                            'grande: registros, Kerberos y certificados dependen '
                                            'de él.'],
                                           ['143',
                                            'IMAP',
                                            'Acceso al correo con carpetas en el servidor, en '
                                            'claro. Forma segura: IMAPS en 993.'],
                                           ['161/162',
                                            'SNMP',
                                            '161 consulta agentes, 162 recibe trampas. Las cadenas '
                                            'de comunidad v1/v2c van en claro; usa v3.'],
                                           ['389',
                                            'LDAP',
                                            'Consultas de directorio, en claro. Forma segura: '
                                            'LDAPS en 636.'],
                                           ['443',
                                            'HTTPS',
                                            'HTTP sobre TLS. La respuesta por defecto para '
                                            'proteger el tráfico web en tránsito.'],
                                           ['445',
                                            'SMB',
                                            'Compartición de archivos de Windows. Bloquéalo en el '
                                            'perímetro; el movimiento lateral ama este puerto.'],
                                           ['514',
                                            'Syslog',
                                            'Envío de registros, tradicionalmente UDP. Protege el '
                                            'canal y el colector, o los registros se pueden '
                                            'falsificar.'],
                                           ['636',
                                            'LDAPS',
                                            'LDAP sobre TLS. El tráfico de directorio lleva '
                                            'credenciales: no debe viajar en claro.'],
                                           ['993', 'IMAPS', 'IMAP sobre TLS.'],
                                           ['995', 'POP3S', 'POP3 sobre TLS.'],
                                           ['1433',
                                            'Microsoft SQL Server',
                                            'Puerto de base de datos. Las bases viven en redes '
                                            'segmentadas, nunca expuestas a Internet.'],
                                           ['1812/1813',
                                            'RADIUS',
                                            '1812 autenticación, 1813 contabilidad. Solo cifra la '
                                            'contraseña, a diferencia de TACACS+.'],
                                           ['3306',
                                            'MySQL',
                                            'Puerto de base de datos. Misma regla: segmenta, '
                                            'parchea, nunca expongas.'],
                                           ['3389',
                                            'RDP',
                                            'Escritorio remoto. Ponlo tras una VPN o pasarela con '
                                            'MFA; el RDP expuesto se escanea sin parar.'],
                                           ['49',
                                            'TACACS+',
                                            'AAA de administración de dispositivos; cifra todo el '
                                            'contenido y separa autenticación, autorización y '
                                            'contabilidad.'],
                                           ['500 / 4500',
                                            'IPsec IKE / NAT-T',
                                            'Intercambio de claves para túneles IPsec; 4500 '
                                            'atraviesa NAT. ESP es el protocolo IP 50, no un '
                                            'puerto.'],
                                           ['1194',
                                            'OpenVPN',
                                            'Puerto VPN común, UDP por defecto. Un dato para '
                                            'reconocer, no un estándar para defender.'],
                                           ['5060/5061',
                                            'SIP / SIPS',
                                            'Señalización de voz; 5061 es la forma TLS. Los medios '
                                            '(RTP) usan puertos dinámicos separados.'],
                                           ['8080 / 8443',
                                            'HTTP / HTTPS alternativos',
                                            'Comunes en proxies y consolas de administración. Un '
                                            'puerto alternativo es oscuridad, no seguridad.'],
                                           ['53/853',
                                            'DoT',
                                            'DNS sobre TLS en 853; DNS sobre HTTPS viaja por 443. '
                                            'El DNS cifrado limita la escucha pasiva de '
                                            'consultas.']],
                                  'col_widths': [0.16, 0.26, 0.58]}]},
                     {'id': 'cheat-osi',
                      'title': 'Hoja de repaso: el modelo OSI',
                      'intro': 'La mayoría de las preguntas de red preguntan en realidad: ¿en qué '
                               'capa opera este dispositivo o ataque, y por tanto qué control '
                               'puede verlo?',
                      'blocks': [{'type': 'table',
                                  'headers': ['Capa',
                                              'Nombre',
                                              'PDU',
                                              'Ejemplos',
                                              'Trampa de examen'],
                                  'rows': [['7',
                                            'Aplicación',
                                            'Datos',
                                            'HTTP, DNS, SMTP, FTP',
                                            'El usuario ve la capa 7; un WAF inspecciona aquí, un '
                                            'filtro de paquetes no.'],
                                           ['6',
                                            'Presentación',
                                            'Datos',
                                            'TLS, JPEG, ASCII, compresión',
                                            'Cifrado y codificación viven aquí en el modelo, '
                                            'aunque TLS viaje sobre TCP.'],
                                           ['5',
                                            'Sesión',
                                            'Datos',
                                            'RPC, sesiones NetBIOS, sesiones SQL',
                                            'Rara vez es la respuesta sola; sabe que gestiona la '
                                            'apertura y cierre del diálogo.'],
                                           ['4',
                                            'Transporte',
                                            'Segmento (TCP) / datagrama (UDP)',
                                            'TCP, UDP, números de puerto',
                                            'Los puertos viven aquí. Un cortafuegos con estado '
                                            'sigue conexiones de capa 4.'],
                                           ['3',
                                            'Red',
                                            'Paquete',
                                            'IP, ICMP, routers, IPsec',
                                            'Routers y cortafuegos de filtrado deciden aquí, por '
                                            'direcciones.'],
                                           ['2',
                                            'Enlace de datos',
                                            'Trama',
                                            'Ethernet, direcciones MAC, switches, WPA2',
                                            'Los switches reenvían por MAC; la suplantación ARP es '
                                            'un ataque de capa 2.'],
                                           ['1',
                                            'Física',
                                            'Bits',
                                            'Cables, hubs, radio, fibra',
                                            'Cable cortado, interferencia y escucha son de capa 1: '
                                            'ningún software los arregla.']],
                                  'col_widths': [0.08, 0.16, 0.2, 0.28, 0.28]},
                                 {'type': 'paragraph',
                                  'text': 'Equivalencia TCP/IP: el modelo TCP/IP de cuatro capas '
                                          'fusiona las capas OSI 5 a 7 en una capa de Aplicación, '
                                          'conserva Transporte (4), renombra Red (3) como Internet '
                                          'y fusiona Enlace (2) y Física (1) en Acceso a la red. '
                                          'Cuando una pregunta nombra un protocolo, ubícalo '
                                          'primero en OSI y luego responde sobre el control capaz '
                                          'de inspeccionar esa capa.'},
                                 {'type': 'paragraph',
                                  'text': 'Escalera de diagnóstico: avanza capa por capa y cambia '
                                          'una sola cosa cada vez. De abajo hacia arriba (física a '
                                          'aplicación) para caídas totales; de arriba hacia abajo '
                                          'para errores de aplicación con red sana; divide y '
                                          'vencerás empieza en la capa 3 - ¿responde la pasarela '
                                          'al ping? - y avanza hacia la falla. El examen premia la '
                                          'escalera metódica sobre los reinicios al azar, porque '
                                          'cada prueba elimina una capa entera de causas.'}]},
                     {'id': 'cheat-crypto',
                      'title': 'Hoja de repaso: criptografía',
                      'intro': 'El examen rara vez pide cálculos. Pregunta qué herramienta encaja '
                               'con la tarea, qué algoritmo está roto y quién guarda qué clave.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Algoritmo',
                                              'Tipo',
                                              'Tamaño de clave',
                                              'Uso',
                                              'Estado / trampa'],
                                  'rows': [['DES',
                                            'Bloque simétrico',
                                            '56 bits efectivos',
                                            'Solo heredado',
                                            'Roto por fuerza bruta. Nunca es la respuesta correcta '
                                            'para sistemas nuevos.'],
                                           ['3DES',
                                            'Bloque simétrico',
                                            '112/168 bits',
                                            'Migración heredada',
                                            'Obsoleto y lento. Aceptable solo como paso de salida '
                                            'de DES.'],
                                           ['AES',
                                            'Bloque simétrico',
                                            '128/192/256 bits',
                                            'Cifrado masivo de datos',
                                            'La respuesta simétrica por defecto. El modo importa: '
                                            'GCM autentica, ECB filtra patrones.'],
                                           ['ChaCha20',
                                            'Flujo simétrico',
                                            '256 bits',
                                            'TLS en móviles',
                                            'Rápido en software sin hardware AES. Una opción '
                                            'moderna sana.'],
                                           ['RSA',
                                            'Asimétrico',
                                            '2048 bits mínimo, 3072+ preferido',
                                            'Intercambio de claves, firmas',
                                            'Lento: protege una clave de sesión, nunca datos '
                                            'masivos directamente.'],
                                           ['ECC',
                                            'Asimétrico',
                                            '256 bits aprox. iguala RSA 3072',
                                            'TLS, móvil, IoT',
                                            'Claves más pequeñas, misma fuerza. La curva y la '
                                            'implementación importan.'],
                                           ['Diffie-Hellman',
                                            'Acuerdo de clave',
                                            'Grupos 2048 bits+ / ECDH',
                                            'Acordar un secreto compartido',
                                            'Solo no autentica a nadie: combínalo con certificados '
                                            'o firmas.'],
                                           ['SHA-2 (SHA-256/384/512)',
                                            'Hash',
                                            'Salida 256/384/512 bits',
                                            'Integridad, firmas',
                                            'Familia estándar actual. Un hash no es cifrado: no '
                                            'hay clave ni reverso.'],
                                           ['SHA-3',
                                            'Hash',
                                            'Salida variable',
                                            'Integridad, firmas',
                                            'Construcción distinta de SHA-2; alternativa válida, '
                                            'no reemplazo obligatorio.'],
                                           ['MD5 / SHA-1',
                                            'Hash',
                                            'Salida 128 / 160 bits',
                                            'Sumas heredadas solamente',
                                            'Colisiones rotas. Incorrecto para firmas y '
                                            'certificados; tolerable solo fuera de seguridad.'],
                                           ['HMAC',
                                            'Hash con clave',
                                            'Clave más salida hash',
                                            'Autenticación de mensajes',
                                            'Prueba integridad y origen con clave compartida, sin '
                                            'no repudio.'],
                                           ['Firma digital',
                                            'Proceso asimétrico',
                                            'Clave privada del firmante',
                                            'Autenticidad, integridad, no repudio',
                                            'Firma el hash, no el documento. Verifica con la clave '
                                            'pública.']],
                                  'col_widths': [0.2, 0.18, 0.2, 0.2, 0.22]},
                                 {'type': 'bullets',
                                  'items': ['Firma digital, paso a paso: calcula el hash del '
                                            'mensaje; cifra el hash con tu clave privada; envía '
                                            'mensaje y firma; el receptor recalcula el hash y '
                                            'descifra la firma con tu clave pública; hashes '
                                            'iguales prueban integridad y origen.',
                                            'Roles PKI: una CA emite y firma certificados; una RA '
                                            'verifica la identidad antes de emitir; una CRL es la '
                                            'lista firmada de certificados revocados; OCSP '
                                            'responde en tiempo real si un certificado sigue '
                                            'válido. Los certificados de corta vida reducen la '
                                            'dependencia de ambos.',
                                            'Apretón de manos TLS en breve: el cliente ofrece '
                                            'versiones y cifrados; el servidor presenta su '
                                            'certificado; el cliente valida la cadena hasta una '
                                            'raíz confiable; ambos derivan las claves de sesión '
                                            '(el TLS moderno usa Diffie-Hellman efímero, con '
                                            'secreto perfecto hacia adelante); los datos fluyen '
                                            'luego con cifrado simétrico.',
                                            'La gestión de claves es el verdadero tema de examen: '
                                            'generación, almacenamiento (HSM para claves de alto '
                                            'valor), rotación, revocación y destrucción. Un '
                                            'algoritmo fuerte con la clave filtrada no protege '
                                            'nada.']}]},
                     {'id': 'cheat-risk',
                      'title': 'Hoja de repaso: fórmulas de riesgo y BIA',
                      'intro': 'Las preguntas de riesgo cuantitativo son aritmética con '
                               'vocabulario. Aprende las cinco fórmulas y el orden del BIA, y son '
                               'puntos gratuitos.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Término', 'Fórmula / definición', 'Cuidado'],
                                  'rows': [['AV (valor del activo)',
                                            'Lo que el activo vale para la organización',
                                            'Incluye reemplazo, ingresos y reputación, no solo el '
                                            'precio de compra.'],
                                           ['EF (factor de exposición)',
                                            'Porcentaje del activo perdido en un evento',
                                            'Es un porcentaje: 40 % entra en el cálculo como '
                                            '0,40.'],
                                           ['SLE (pérdida única esperada)',
                                            'SLE = AV x EF',
                                            'Pérdida de una sola ocurrencia, antes de la '
                                            'frecuencia.'],
                                           ['ARO (tasa anual de ocurrencia)',
                                            'Ocurrencias esperadas por año',
                                            'Una vez en cinco años es un ARO de 0,2, no 5.'],
                                           ['ALE (pérdida anual esperada)',
                                            'ALE = SLE x ARO',
                                            'Compara el ALE con el costo del control: por encima, '
                                            'hace falta otra justificación.'],
                                           ['Riesgo residual',
                                            'Riesgo que queda tras aplicar controles',
                                            'Debe aceptarlo formalmente el propietario del riesgo, '
                                            'con fecha de revisión.'],
                                           ['MTD (inactividad máxima tolerable)',
                                            'MTD = RTO + WRT',
                                            'WRT: tiempo de recuperación del trabajo, verificar '
                                            'datos y reanudar operaciones normales.'],
                                           ['RTO (objetivo de tiempo de recuperación)',
                                            'Tiempo máximo aceptable para restablecer un proceso',
                                            'Lo fija el BIA, no la preferencia de TI. Muy por '
                                            'dentro del MTD.'],
                                           ['RPO (objetivo de punto de recuperación)',
                                            'Pérdida de datos aceptable, medida en tiempo',
                                            'Dicta la frecuencia de copias: un RPO de 1 hora exige '
                                            'protección al menos cada hora.']],
                                  'col_widths': [0.28, 0.36, 0.36]},
                                 {'type': 'paragraph',
                                  'text': 'Ejemplo numérico: un servidor de facturación vale '
                                          '200.000 (AV). Un ransomware destruiría el 50 % de su '
                                          'valor (EF 0,50), así que SLE = 200.000 x 0,50 = '
                                          '100.000. Si ese evento se espera una vez cada cuatro '
                                          'años, ARO = 0,25 y ALE = 100.000 x 0,25 = 25.000 por '
                                          'año. Un control de 8.000 al año que reduce la '
                                          'probabilidad a la mitad baja el ALE a 12.500: conviene '
                                          'en los números. Un control de 40.000 al año necesita '
                                          'justificación regulatoria o de seguridad, porque cuesta '
                                          'más que la pérdida esperada.'},
                                 {'type': 'bullets',
                                  'items': ['Orden del BIA: identificar procesos críticos; '
                                            'determinar el impacto de la interrupción en el '
                                            'tiempo; fijar MTD, RTO y RPO por proceso; identificar '
                                            'dependencias y recursos; reportar prioridades a la '
                                            'dirección para aprobación.',
                                            'Respuestas al riesgo: evitar (detener la actividad), '
                                            'mitigar (aplicar controles), transferir (seguros, '
                                            'contratos: la responsabilidad sigue siendo tuya), '
                                            'aceptar (formalmente, dentro del apetito).',
                                            'El análisis cualitativo ordena el riesgo con palabras '
                                            'y matrices: rápido, subjetivo. El cuantitativo lo '
                                            'pone en dinero con SLE y ALE: más lento, necesita '
                                            'datos. Los programas maduros hacen primero el '
                                            'cualitativo y el cuantitativo para las decisiones que '
                                            'cuestan dinero de verdad.']}]},
                     {'id': 'cheat-access',
                      'title': 'Hoja de repaso: modelos de acceso e identidad',
                      'intro': 'Las preguntas de acceso premian emparejar el modelo con la meta: '
                               'confidencialidad, integridad o reglas del negocio.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Modelo', 'Principio', 'Trampa de examen'],
                                  'rows': [['DAC (discrecional)',
                                            'El propietario de los datos decide el acceso, '
                                            'mediante ACL',
                                            'Flexible pero inconsistente; los propietarios pueden '
                                            'compartir demasiado.'],
                                           ['MAC (obligatorio)',
                                            'El sistema impone etiquetas y niveles; el usuario no '
                                            'puede anularlo',
                                            'El más fuerte para datos clasificados; rígido y '
                                            'costoso de administrar.'],
                                           ['RBAC (basado en roles)',
                                            'Los permisos se asignan a roles; las personas los '
                                            'heredan',
                                            'Explosión y envejecimiento de roles son el modo de '
                                            'falla: revisa la membresía.'],
                                           ['ABAC (basado en atributos)',
                                            'La política evalúa atributos de usuario, recurso y '
                                            'entorno',
                                            'El más flexible y contextual; la complejidad de '
                                            'políticas es el costo.'],
                                           ['Basado en reglas',
                                            'Reglas si/entonces para todo el sistema, como un '
                                            'cortafuegos u horarios',
                                            'Se confunde con RBAC; las reglas aplican a todos, los '
                                            'roles a funciones.'],
                                           ['Bell-LaPadula',
                                            'Confidencialidad: no leer hacia arriba, no escribir '
                                            'hacia abajo',
                                            'Protege el secreto; no dice nada de la integridad.'],
                                           ['Biba',
                                            'Integridad: no leer hacia abajo, no escribir hacia '
                                            'arriba',
                                            'La imagen espejo de Bell-LaPadula: no los '
                                            'intercambies bajo presión.'],
                                           ['Clark-Wilson',
                                            'Integridad mediante transacciones bien formadas y '
                                            'separación de funciones',
                                            'Modelo comercial de integridad; transacciones '
                                            'certificadas, no etiquetas.'],
                                           ['Brewer-Nash (muralla china)',
                                            'El acceso depende del historial: nada de intereses en '
                                            'conflicto',
                                            'Creado para conflictos de interés, por ejemplo '
                                            'asesorar a clientes rivales.']],
                                  'col_widths': [0.26, 0.4, 0.34]},
                                 {'type': 'bullets',
                                  'items': ['Factores de autenticación: algo que sabes '
                                            '(contraseña, PIN), algo que tienes (token, tarjeta '
                                            'inteligente, teléfono), algo que eres (huella, '
                                            'rostro), además de dónde estás y qué haces. Dos '
                                            'contraseñas siguen siendo un solo factor.',
                                            'SSO y federación: SAML transporta aserciones XML, '
                                            'común en SSO web empresarial; OAuth 2.0 delega '
                                            'autorización (tokens de acceso) y por sí solo no '
                                            'autentica; OpenID Connect añade una capa de identidad '
                                            'sobre OAuth 2.0; Kerberos usa tickets dentro de un '
                                            'reino y depende de relojes sincronizados.',
                                            'Mínimo privilegio: el acceso mínimo para hacer el '
                                            'trabajo, revisado y retirado cuando el puesto cambia. '
                                            'Separación de funciones: nadie completa solo una '
                                            'transacción sensible. Necesidad de conocer: incluso '
                                            'el personal autorizado ve solo lo que su tarea '
                                            'requiere.']}]},
                     {'id': 'cram-plan-7',
                      'title': 'El plan exprés de 7 días',
                      'intro': 'Para un repaso final cuando el material es familiar y el examen '
                               'está cerca. Unas 3 a 4 horas concentradas al día; la calidad del '
                               'recuerdo vale más que las horas en el escritorio.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Día', 'Enfoque', 'Kit + práctica', 'Horas'],
                                  'rows': [['1',
                                            'Diagnóstico + Dominio 1 (16 %)',
                                            'Diagnóstico de 62 preguntas; objetivos 1.1 a 1.12; '
                                            'hoja de riesgo',
                                            '3-4'],
                                           ['2',
                                            'Dominios 3 y 4 (13 % cada uno)',
                                            'Listas 3 y 4; hojas OSI, puertos y criptografía',
                                            '3-4'],
                                           ['3',
                                            'Dominios 5 y 7 (13 % cada uno)',
                                            'Listas 5 y 7; hoja de acceso; tarjetas 1 a 32',
                                            '3-4'],
                                           ['4',
                                            'Dominios 6, 2 y 8 (12/10/10 %)',
                                            'Listas 6, 2, 8; tarjetas 33 a 64',
                                            '3-4'],
                                           ['5',
                                            'Dominios débiles del día 1',
                                            'Vuelve a marcar los objetivos fallados; preguntas de '
                                            'juicio cronometradas; trampas de examen',
                                            '3-4'],
                                           ['6',
                                            'Repaso mixto completo',
                                            'Mnemotecnias; todas las hojas; una serie mixta '
                                            'cronometrada; revisa solo los errores',
                                            '2-3'],
                                           ['7',
                                            'Repaso ligero y parar',
                                            'Tarjetas que aún fallas; blancos de la lista; a '
                                            'dormir temprano',
                                            '1-2']],
                                  'col_widths': [0.1, 0.3, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'Protege las últimas 48 horas: nada de material nuevo, '
                                          'nada de noche en vela. El sueño consolida la memoria '
                                          'mejor que un capítulo más, y un candidato descansado '
                                          'lee MEJOR y PRIMERO con más cuidado que uno agotado.'}]},
                     {'id': 'cram-plan-30',
                      'title': 'El plan exprés de 30 días',
                      'intro': 'Para un mes estructurado con huecos reales que cerrar. Los '
                               'dominios van por peso en el examen, con repaso y práctica de '
                               'juicio integrados, no añadidos al final.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Días', 'Enfoque', 'Trabajo', 'Horas/día'],
                                  'rows': [['1',
                                            'Punto de partida',
                                            'Diagnóstico de 62 preguntas; marca con honestidad '
                                            'cada blanco de la lista',
                                            '2'],
                                           ['2-5',
                                            'Dominio 1 (16 %)',
                                            'Lecciones de los objetivos fallados; hoja de riesgo; '
                                            '20 preguntas al día',
                                            '2-3'],
                                           ['6-8',
                                            'Dominio 3 (13 %)',
                                            'Hojas de criptografía y OSI; lista 3; laboratorios si '
                                            'hay',
                                            '2-3'],
                                           ['9-11',
                                            'Dominio 4 (13 %)',
                                            'Hoja de puertos; lista 4; escenarios de red',
                                            '2-3'],
                                           ['12-14',
                                            'Dominio 5 (13 %)',
                                            'Hoja de acceso; lista 5; escenarios de identidad',
                                            '2-3'],
                                           ['15-17',
                                            'Dominio 7 (13 %)',
                                            'Lista 7; ejercicios de orden en incidentes y '
                                            'recuperación',
                                            '2-3'],
                                           ['18-19',
                                            'Dominio 6 (12 %)',
                                            'Lista 6; vocabulario de auditoría y pruebas',
                                            '2'],
                                           ['20-21',
                                            'Dominio 2 (10 %)',
                                            'Lista 2; ciclo de vida y clasificación de datos',
                                            '2'],
                                           ['22-23',
                                            'Dominio 8 (10 %)',
                                            'Lista 8; codificación segura y orden del SDLC',
                                            '2'],
                                           ['24-25',
                                            'Práctica de juicio',
                                            'Series cronometradas con mentalidad de gerente; '
                                            'sección de trampas; revisa cada error',
                                            '2-3'],
                                           ['26-27',
                                            'Reparación de dominios débiles',
                                            'Repite el diagnóstico; estudia solo lo que aún falla',
                                            '2-3'],
                                           ['28',
                                            'Repaso mixto completo',
                                            'Todas las hojas y mnemotecnias; tarjetas de principio '
                                            'a fin',
                                            '2'],
                                           ['29',
                                            'Repaso ligero',
                                            'Solo tarjetas falladas y blancos de la lista',
                                            '1'],
                                           ['30 / víspera',
                                            'Parar',
                                            'Logística, documentos, sueño. Nada de material nuevo '
                                            'en las últimas 48 horas.',
                                            '0-1']],
                                  'col_widths': [0.16, 0.24, 0.42, 0.18]},
                                 {'type': 'paragraph',
                                  'text': 'Si un día se desplaza, recorta volumen de práctica, no '
                                          'sueño, y nunca recortes los días de repaso para añadir '
                                          'material nuevo. El plan supone recuerdo constante; '
                                          'amontonarlo todo en el último fin de semana es el plan '
                                          'de 7 días con peores probabilidades.'}]},
                     {'id': 'exam-traps',
                      'title': 'Trampas de examen: leer la pregunta como gerente',
                      'intro': 'La mayoría de las respuestas incorrectas en este examen son '
                               'técnicamente ciertas y gerencialmente falsas. Estos son los '
                               'patrones que las separan.',
                      'blocks': [{'type': 'bullets',
                                  'items': ['Piensa como gerente, no como técnico: la mejor '
                                            'respuesta protege el negocio, sigue la política y '
                                            'gestiona el riesgo. La corrección técnica ingeniosa '
                                            'suele ser el distractor.',
                                            'La seguridad de las personas primero, siempre. Toda '
                                            'opción que arriesga una vida para salvar datos o '
                                            'sistemas es incorrecta, por eficiente que suene.',
                                            'Lee MEJOR, PRIMERO y PRINCIPAL literalmente: varias '
                                            'opciones pueden ser acciones correctas; solo una es '
                                            'la primera o la mejor. El orden es la pregunta.',
                                            'Cuidado con los absolutos: siempre, nunca, todo, '
                                            'ninguno. La seguridad rara vez trata con absolutos, y '
                                            'las opciones absolutas suelen ser falsas.',
                                            'Debida diligencia (due care) es hacer lo razonable; '
                                            'diligencia debida (due diligence) es investigar antes '
                                            'de decidir. Las preguntas los intercambian a '
                                            'propósito.',
                                            'La alta dirección es responsable final; el CISO y los '
                                            'equipos son responsables operativos. Delegar tareas '
                                            'nunca delega la responsabilidad final.',
                                            'Política antes que tecnología: si no existe política, '
                                            'crearla o invocarla gana a comprar una herramienta.',
                                            'Evalúa antes de actuar: entiende el riesgo, el '
                                            'requisito o el impacto antes de elegir un control, un '
                                            'proveedor o una corrección.',
                                            'Transferir el riesgo (seguro, externalización) nunca '
                                            'transfiere la responsabilidad final. El resultado '
                                            'sigue siendo tuyo.',
                                            'Aceptar un riesgo es una decisión formal y '
                                            'documentada del propietario del riesgo: ni ignorarlo, '
                                            'ni decisión de un ingeniero.',
                                            'Mínimo privilegio y separación de funciones ganan a '
                                            'la comodidad. Las opciones que dan acceso amplio y '
                                            'permanente para reducir tickets son incorrectas.',
                                            'Detectivo no es preventivo: registros, alarmas y '
                                            'auditorías encuentran eventos; no los detienen. '
                                            'Respeta el tipo de control pedido.',
                                            'El cifrado protege la confidencialidad; el hash, la '
                                            'integridad; las firmas añaden autenticidad y no '
                                            'repudio. No dejes que las opciones intercambien '
                                            'trabajos.',
                                            'Un control que cuesta más que el ALE necesita '
                                            'justificación no financiera - seguridad, ley o '
                                            'contrato - o es la compra equivocada.',
                                            'Las copias de seguridad no son un plan de '
                                            'recuperación. Pruebas de restauración, RTO/RPO y '
                                            'roles convierten copias en recuperación.',
                                            'Contención antes que erradicación, y preservación de '
                                            'evidencia antes que reconstruir, salvo que la '
                                            'seguridad exija acción inmediata.',
                                            'La gestión de cambios también aplica durante '
                                            'incidentes, por la vía de emergencia: doble '
                                            'aprobación, registro, revisión retrospectiva.',
                                            'Los escaneos de vulnerabilidades encuentran '
                                            'debilidades conocidas; las pruebas de penetración '
                                            'prueban explotabilidad; las auditorías verifican '
                                            'controles contra criterios. Cada uno prueba algo '
                                            'distinto.',
                                            'La clasificación guía el manejo. Si los datos no '
                                            'están clasificados, clasificarlos va antes de elegir '
                                            'productos de cifrado.',
                                            'La privacidad es uso lícito, mínimo y con finalidad: '
                                            'no solo mantener datos en secreto.',
                                            'La formación cambia conductas; la concienciación '
                                            'recuerda; la educación construye comprensión. Ajusta '
                                            'la intervención al público.',
                                            'Los controles físicos y lógicos se superponen; '
                                            'ninguno reemplaza al otro. Una puerta cerrada no '
                                            'arregla contraseñas débiles.',
                                            'Cuando dos respuestas parecen iguales, elige la '
                                            'documentada, aprobada y revisable sobre el atajo '
                                            'informal.',
                                            'Si una opción propone detener el negocio para estar '
                                            'seguro, casi seguro es incorrecta: la seguridad '
                                            'habilita la misión, con proporción.']}]},
                     {'id': 'mnemonics',
                      'title': 'Mnemotecnias que valen su lugar',
                      'intro': 'Ganchos cortos para las listas ordenadas que el examen adora. Di '
                               'la expansión, no solo el gancho, o no te salvará bajo presión. '
                               'Cuando no existe una mnemotecnia natural en español, se conserva '
                               'el gancho en inglés con la expansión traducida.',
                      'blocks': [{'type': 'table',
                                  'headers': ['Tema', 'Mnemotecnia', 'Expansión'],
                                  'rows': [['OSI, de abajo hacia arriba',
                                            'Please Do Not Throw Sausage Pizza Away (inglés '
                                            'conservado)',
                                            'Física, Enlace de datos, Red, Transporte, Sesión, '
                                            'Presentación, Aplicación'],
                                           ['OSI, de arriba hacia abajo',
                                            'All People Seem To Need Data Processing (inglés '
                                            'conservado)',
                                            'Aplicación, Presentación, Sesión, Transporte, Red, '
                                            'Enlace de datos, Física'],
                                           ['Respuesta a incidentes',
                                            'Preparar, Detectar, Contener, Erradicar, Recuperar, '
                                            'Aprender',
                                            'Preparación; detección y análisis; contención; '
                                            'erradicación; recuperación; lecciones aprendidas'],
                                           ['Orden del BCP',
                                            'El BIA antes que los planes, los planes antes que las '
                                            'pruebas',
                                            'Análisis de impacto, luego estrategia y plan, luego '
                                            'ejercicios y mantenimiento'],
                                           ['Respuestas al riesgo',
                                            'Evitar, Mitigar, Transferir, Aceptar',
                                            'Detenerlo, controlarlo, compartirlo financieramente o '
                                            'vivir con él formalmente'],
                                           ['Bell-LaPadula contra Biba',
                                            'LaPadula sella los labios (secreto); Biba guarda el '
                                            'libro (integridad)',
                                            'No leer hacia arriba / no escribir hacia abajo para '
                                            'confidencialidad; lo inverso para integridad'],
                                           ['Modelos de acceso',
                                            'DAC = decide el propietario; MAC = manda el sistema; '
                                            'RBAC = rol; ABAC = atributos',
                                            'La primera letra dice quién o qué decide'],
                                           ['Trabajos cripto',
                                            'Simétrico para velocidad, asimétrico para '
                                            'desconocidos, hash para huellas',
                                            'Datos masivos, intercambio de claves y firmas, '
                                            'controles de integridad'],
                                           ['SLE / ALE',
                                            'Única, luego Anual: SLE x ARO = ALE',
                                            'La pérdida de un evento, por su frecuencia, iguala la '
                                            'expectativa anual'],
                                           ['MTD',
                                            'MTD = RTO + WRT: restablecer, luego reanudar',
                                            'Sistemas de vuelta (RTO) más trabajo verificado y '
                                            'operaciones normales reanudadas (WRT)'],
                                           ['Forense',
                                            'Lo volátil primero: registros, RAM, red, disco, '
                                            'copias',
                                            'Recopila en orden de volatilidad; crea la imagen '
                                            'antes de analizar'],
                                           ['Seguridad del SDLC',
                                            'Requisitos, Diseño, Código, Pruebas, Entrega, '
                                            'Mantenimiento: asegura cada paso',
                                            'Las tareas de seguridad pertenecen a cada fase, no '
                                            'solo antes de entregar']],
                                  'col_widths': [0.24, 0.38, 0.38]}]},
                     {'id': 'flashcards',
                      'title': 'Tarjetas imprimibles: 64 términos del glosario',
                      'intro': 'Del glosario de Road to CISSP: 64 términos de los 8 dominios. '
                               'Imprime por ambas caras o corta en tarjetas; di la definición en '
                               'voz alta antes de voltear. Los términos que fallas vuelven al '
                               'montón: esa clasificación es el método de estudio.',
                      'blocks': [{'type': 'flashcards',
                                  'cards': [{'front': 'Debida diligencia (due care)',
                                             'back': 'Actuar como una organización prudente: '
                                                     'aplicar salvaguardas razonables y poder '
                                                     'demostrarlo.'},
                                            {'front': 'Diligencia debida (due diligence)',
                                             'back': 'La investigación previa a una decisión: '
                                                     'revisar riesgos, proveedores o socios antes '
                                                     'de comprometerse.'},
                                            {'front': 'Apetito de riesgo',
                                             'back': 'Cuánto riesgo acepta la dirección para '
                                                     'lograr sus objetivos; fija el umbral de cada '
                                                     'decisión de tratamiento.'},
                                            {'front': 'Riesgo residual',
                                             'back': 'El riesgo que queda tras aplicar los '
                                                     'controles; debe aceptarse formalmente, no '
                                                     'simplemente dejarse de lado.'},
                                            {'front': 'Análisis de impacto en el negocio (BIA)',
                                             'back': 'El estudio que ordena los procesos del '
                                                     'negocio según cuánto duele una interrupción '
                                                     'y qué tan rápido debe recuperarse cada uno.'},
                                            {'front': 'Objetivo de tiempo de recuperación (RTO)',
                                             'back': 'El tiempo máximo aceptable para restablecer '
                                                     'un proceso tras una interrupción, definido '
                                                     'por el BIA.'},
                                            {'front': 'Tiempo máximo de inactividad tolerable '
                                                      '(MTD)',
                                             'back': 'El punto en que una interrupción se vuelve '
                                                     'insuperable para el negocio; la recuperación '
                                                     'debe terminar mucho antes.'},
                                            {'front': 'Vacaciones obligatorias',
                                             'back': 'Obligar al personal en puestos sensibles a '
                                                     'tomar vacaciones para que otra persona haga '
                                                     'su trabajo y salga a la luz un fraude '
                                                     'oculto.'},
                                            {'front': 'Propietario de los datos',
                                             'back': 'El rol del negocio responsable que clasifica '
                                                     'los datos y decide quién puede usarlos y '
                                                     'para qué.'},
                                            {'front': 'Administrador de datos (steward)',
                                             'back': 'El rol que supervisa la calidad del manejo '
                                                     'diario: etiquetas, solicitudes de acceso y '
                                                     'reglas del ciclo de vida en la práctica.'},
                                            {'front': 'Custodio de los datos',
                                             'back': 'El rol técnico que almacena, respalda y '
                                                     'protege los datos tal como lo especifica el '
                                                     'propietario.'},
                                            {'front': 'Clasificación de datos',
                                             'back': 'Etiquetar los datos según su sensibilidad '
                                                     'para que las reglas de manejo, cifrado y '
                                                     'compartición sigan la etiqueta.'},
                                            {'front': 'Minimización de datos',
                                             'back': 'Recopilar y conservar solo los datos '
                                                     'personales que una finalidad declarada '
                                                     'realmente requiere, nada más.'},
                                            {'front': 'Retención legal (legal hold)',
                                             'back': 'La obligación de preservar los datos '
                                                     'relevantes, incluidas las copias de '
                                                     'seguridad, cuando un litigio es '
                                                     'razonablemente previsible; el borrado se '
                                                     'detiene.'},
                                            {'front': 'Remanencia de datos',
                                             'back': 'Los datos residuales que quedan en un medio '
                                                     'tras borrar o formatear, recuperables hasta '
                                                     'sanear el medio correctamente.'},
                                            {'front': 'Saneamiento de medios',
                                             'back': 'Hacer los datos irrecuperables para el '
                                                     'siguiente uso del medio: limpiar para '
                                                     'reutilizar internamente, purgar o destruir '
                                                     'antes de que salga de control.'},
                                            {'front': 'Base informática confiable (TCB)',
                                             'back': 'Todo el hardware, firmware y software del '
                                                     'que depende la seguridad del sistema; debe '
                                                     'mantenerse pequeño y verificado.'},
                                            {'front': 'Monitor de referencia',
                                             'back': 'El verificador siempre invocado y resistente '
                                                     'a manipulaciones que media en cada acceso a '
                                                     'un objeto.'},
                                            {'front': 'Fallo seguro (fail secure)',
                                             'back': 'Diseñar el fallo para denegar por defecto, '
                                                     'de modo que una caída nunca se convierta en '
                                                     'un bypass de autorización.'},
                                            {'front': 'Defensa en profundidad',
                                             'back': 'Superponer controles independientes para que '
                                                     'un solo fallo no exponga el activo por sí '
                                                     'mismo.'},
                                            {'front': 'Cifrado simétrico',
                                             'back': 'Cifrado donde una sola clave secreta '
                                                     'compartida bloquea y desbloquea; rápido, '
                                                     'pero la clave debe intercambiarse de forma '
                                                     'segura.'},
                                            {'front': 'Infraestructura de clave pública (PKI)',
                                             'back': 'Las autoridades, certificados y procesos que '
                                                     'vinculan las claves públicas a identidades '
                                                     'confiables.'},
                                            {'front': 'Arquitectura de confianza cero',
                                             'back': 'Nunca confiar por la ubicación en la red: '
                                                     'cada solicitud se autentica, autoriza y '
                                                     'cifra por sus propios méritos.'},
                                            {'front': 'Ataque de canal lateral',
                                             'back': 'Extraer secretos del comportamiento de un '
                                                     'sistema - tiempos, consumo, sonido - en '
                                                     'lugar de romper sus matemáticas.'},
                                            {'front': 'Segmentación de red',
                                             'back': 'Dividir una red en zonas con cruces '
                                                     'controlados, para que una brecha en una zona '
                                                     'no pueda moverse libremente.'},
                                            {'front': 'Zona desmilitarizada (DMZ)',
                                             'back': 'Un segmento intermedio que aloja servicios '
                                                     'públicos, separado tanto de Internet como de '
                                                     'la red interna.'},
                                            {'front': 'Seguridad de la capa de transporte (TLS)',
                                             'back': 'El protocolo que cifra y autentica el '
                                                     'tráfico entre un cliente y un servidor, como '
                                                     'en HTTPS.'},
                                            {'front': 'DNSSEC',
                                             'back': 'Registros DNS firmados que permiten a los '
                                                     'resolutores detectar respuestas falsificadas '
                                                     'en lugar de confiar ciegamente.'},
                                            {'front': 'Red privada virtual (VPN)',
                                             'back': 'Un túnel cifrado sobre una red no confiable '
                                                     'que hace que un dispositivo remoto actúe '
                                                     'como si estuviera en el sitio.'},
                                            {'front': 'Acceso a la red de confianza cero (ZTNA)',
                                             'back': 'Dar a un usuario verificado acceso a una '
                                                     'aplicación a la vez, nunca a toda la red.'},
                                            {'front': 'Autenticación de correo (SPF, DKIM, DMARC)',
                                             'back': 'Comprobaciones basadas en DNS que prueban '
                                                     'que un mensaje viene realmente de tu dominio '
                                                     'y dicen qué hacer con los falsos.'},
                                            {'front': 'IPsec',
                                             'back': 'Una suite que cifra y autentica paquetes IP, '
                                                     'usada comúnmente para túneles sitio a '
                                                     'sitio.'},
                                            {'front': 'Autenticación multifactor (MFA)',
                                             'back': 'Probar la identidad con dos o más tipos de '
                                                     'factores - saber, tener, ser - para que un '
                                                     'secreto robado no baste.'},
                                            {'front': 'Inicio de sesión único (SSO)',
                                             'back': 'Iniciar sesión una vez para llegar a muchas '
                                                     'aplicaciones, con un solo lugar para aplicar '
                                                     'políticas y cortar el acceso.'},
                                            {'front': 'Federación de identidad',
                                             'back': 'Confiar en el proveedor de identidad de otra '
                                                     'organización para avalar a sus usuarios, '
                                                     'bajo un estándar acordado.'},
                                            {'front': 'Control de acceso basado en roles (RBAC)',
                                             'back': 'Otorgar permisos a roles laborales en lugar '
                                                     'de personas, para que el acceso siga al rol '
                                                     'y no al individuo.'},
                                            {'front': 'Control de acceso basado en atributos '
                                                      '(ABAC)',
                                             'back': 'Decidir el acceso a partir de atributos - '
                                                     'departamento, dispositivo, ubicación, valor '
                                                     '- evaluados por la política al momento de la '
                                                     'solicitud.'},
                                            {'front': 'Gestión de acceso privilegiado (PAM)',
                                             'back': 'Guardar en bóveda, intermediar y grabar el '
                                                     'acceso de administrador para que los '
                                                     'derechos poderosos se presten, nunca se '
                                                     'posean.'},
                                            {'front': 'Comprobación de identidad (proofing)',
                                             'back': 'Verificar la evidencia de que una persona es '
                                                     'quien dice ser antes de emitir una cuenta o '
                                                     'credencial.'},
                                            {'front': 'Recertificación de accesos',
                                             'back': 'Hacer que los gerentes vuelvan a aprobar '
                                                     'periódicamente cada derecho y eliminar lo '
                                                     'que nadie pueda justificar.'},
                                            {'front': 'Evaluación de vulnerabilidades',
                                             'back': 'Escanear y revisar sistemas para encontrar '
                                                     'debilidades conocidas y luego ordenarlas '
                                                     'para su reparación.'},
                                            {'front': 'Prueba de penetración',
                                             'back': 'Un ataque simulado autorizado que prueba '
                                                     'hasta dónde podría llegar un intruso real, '
                                                     'dentro de reglas acordadas.'},
                                            {'front': 'Auditoría',
                                             'back': 'Una comprobación independiente de que los '
                                                     'controles existen, operan como se afirma y '
                                                     'dejan evidencia verificable por terceros.'},
                                            {'front': 'Prueba de controles',
                                             'back': 'Ejercitar un control para ver si realmente '
                                                     'previene o detecta lo que afirma.'},
                                            {'front': 'Revisión de registros',
                                             'back': 'Examinar los registros de eventos en busca '
                                                     'de anomalías y evidencia, idealmente '
                                                     'centralizados antes de que las copias '
                                                     'locales roten.'},
                                            {'front': 'Muestreo',
                                             'back': 'Probar un subconjunto representativo en '
                                                     'lugar de todo, con el tamaño de muestra '
                                                     'ajustado a la confianza necesaria.'},
                                            {'front': 'SOC 2 Tipo II',
                                             'back': 'Un informe sobre si los controles de un '
                                                     'proveedor operaron eficazmente durante un '
                                                     'periodo, no solo un día.'},
                                            {'front': 'Plan de acción e hitos (POA&M)',
                                             'back': 'La lista seguida de hallazgos con '
                                                     'responsables, correcciones y fechas, para '
                                                     'que las debilidades aceptadas nunca se '
                                                     'olviden.'},
                                            {'front': 'Respuesta a incidentes',
                                             'back': 'El ciclo ensayado de preparar, detectar, '
                                                     'contener, erradicar, recuperar y aprender de '
                                                     'un incidente.'},
                                            {'front': 'Contención',
                                             'back': 'Limitar la propagación de un incidente '
                                                     'preservando la evidencia: una decisión, no '
                                                     'el reflejo de desconectar todo.'},
                                            {'front': 'Cadena de custodia',
                                             'back': 'El registro documentado de quién tuvo la '
                                                     'evidencia, cuándo y cómo, para que siga '
                                                     'siendo admisible y creíble.'},
                                            {'front': 'Objetivo de punto de recuperación (RPO)',
                                             'back': 'Cuánta pérdida de datos, medida en tiempo, '
                                                     'es aceptable; dicta la frecuencia de las '
                                                     'copias de seguridad.'},
                                            {'front': 'Sitio caliente (hot site)',
                                             'back': 'Un sitio alternativo totalmente equipado, '
                                                     'con personal y sincronizado, listo para '
                                                     'asumir en horas.'},
                                            {'front': 'Gestión de información y eventos de '
                                                      'seguridad (SIEM)',
                                             'back': 'La plataforma que recopila registros en '
                                                     'todas partes, los correlaciona y levanta '
                                                     'alertas que merecen atención humana.'},
                                            {'front': 'Cambio de emergencia',
                                             'back': 'Una vía rápida preaprobada para correcciones '
                                                     'urgentes: doble aprobación, registro '
                                                     'completo y revisión retrospectiva, nunca un '
                                                     'bypass silencioso.'},
                                            {'front': 'Control detectivo',
                                             'back': 'Un control que encuentra y reporta eventos '
                                                     'malos después de que ocurren, como alarmas, '
                                                     'auditorías y alertas de registros.'},
                                            {'front': 'Ciclo de vida de desarrollo seguro (SDLC)',
                                             'back': 'Integrar la seguridad en cada fase - '
                                                     'requisitos, diseño, código, pruebas, entrega '
                                                     '- en lugar de añadirla al final.'},
                                            {'front': 'Modelado de amenazas',
                                             'back': 'Mapear lo que se construye, qué puede salir '
                                                     'mal y qué amenazas importan, antes de que el '
                                                     'código fije el diseño.'},
                                            {'front': 'Análisis estático (SAST)',
                                             'back': 'Escanear el código fuente sin ejecutarlo '
                                                     'para encontrar patrones inseguros temprano, '
                                                     'cuando corregir es barato.'},
                                            {'front': 'Análisis dinámico (DAST)',
                                             'back': 'Sondear una aplicación en ejecución desde '
                                                     'fuera, como un atacante, para encontrar '
                                                     'fallos que la revisión de código no ve.'},
                                            {'front': 'Análisis de composición de software (SCA)',
                                             'back': 'Inventariar componentes de terceros y marcar '
                                                     'los que tienen vulnerabilidades conocidas o '
                                                     'licencias riesgosas.'},
                                            {'front': 'Validación de entradas',
                                             'back': 'Comprobar cada entrada contra lo esperado - '
                                                     'tipo, longitud, rango - y rechazar el resto, '
                                                     'en el servidor.'},
                                            {'front': 'Firma de código',
                                             'back': 'Firmar criptográficamente las entregas para '
                                                     'que los usuarios verifiquen quién las '
                                                     'publicó y que nada cambió desde entonces.'},
                                            {'front': 'Segregación de entornos',
                                             'back': 'Mantener separados desarrollo, pruebas y '
                                                     'producción, con promoción controlada, para '
                                                     'que los experimentos nunca toquen datos '
                                                     'reales.'}]}]}]}}
