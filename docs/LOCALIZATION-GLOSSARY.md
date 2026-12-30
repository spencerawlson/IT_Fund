# Localization glossary — FR-FR / ES (phase 2C, 2026-12-17)

Companion to `docs/LOCALIZATION.md`. Phase 1 shipped core UI + spoken
SOC/missions in English, France French (`fr-FR`) and Spanish (`es`).
Phase 2 translates lesson bodies track by track, Security+ first. This
glossary is the terminology contract for that work: translators, the
content API, voice rendering and QA all use these forms. When a term is
not here, add it here in the same PR that first uses it — do not invent a
second rendering in a lesson.

## Locale decisions (settled, do not re-litigate per lesson)

- **French is France French (`fr-FR`)** in text and voice (Spencer,
  2026-12-17). Not Canadian French: `courriel` → `e-mail`, `magasinage`
  never, `fin de semaine` → `week-end`. Reviewed by Spencer (fluent).
- **Spanish is neutral international Spanish (`es`)**, Latin-America-safe:
  no `vosotros`, no Spain-only vocabulary (`ordenador` → `equipo` /
  `computadora`, `móvil` → `celular` only where a phone is meant,
  `coger` never). Phase 1 rendered voice with `--language es`; keep that
  tag so new lines match the shipped SOC audio. A native-speaker QA pass
  is required before marketing spend (`docs/LOCALIZATION.md` phase 2.6).
- **Register:** FR uses `vous` for the learner (phase 1 mission scripts
  already do: « Connectez-vous… »). ES uses `tú` (phase 1: « Inicia
  sesión… », « Tus objetivos »). Keep each language's existing register;
  do not mix `vous`/`tu` or `tú`/`usted` inside one surface.
- **Exam alignment beats purism.** Learners sit CompTIA/ISC2 exams whose
  objectives are published in English. First mention of a glossary term
  in a lesson gives the localized term with the English exam term in
  parentheses — « pare-feu (firewall) », « cortafuegos (firewall) » —
  later mentions use the localized term alone. Acronyms (below) stay
  English always, because that is what the exam prints.
- Numbers, units and prices: pricing stays CAD. FR number format uses a
  narrow no-break space as thousands separator and a comma decimal
  (`1 000,50 $ CA`); ES uses `.` thousands / `,` decimal in most locales
  — in product UI prefer `1000.50 CAD` style only where it is a literal
  value copied from a screen, otherwise localize.

## Core cybersecurity terminology

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| cybersecurity | cybersécurité | ciberseguridad | |
| information security | sécurité de l'information | seguridad de la información | |
| threat | menace | amenaza | |
| threat actor | acteur de la menace | actor de amenaza | |
| vulnerability | vulnérabilité | vulnerabilidad | |
| exploit (noun) | exploit | exploit | keep English; verb: exploiter / explotar |
| risk | risque | riesgo | |
| risk assessment | évaluation des risques | evaluación de riesgos | |
| control (security) | contrôle / mesure de sécurité | control | FR: `mesure` when it is a safeguard, `contrôle` when it is a check |
| preventive / detective / corrective | préventif / détectif / correctif | preventivo / detectivo / correctivo | SY0-701 control types |
| deterrent / compensating / directive | dissuasif / compensatoire / directif | disuasorio / compensatorio / directivo | |
| technical / managerial / operational / physical | technique / managérial / opérationnel / physique | técnico / gerencial / operativo / físico | control categories |
| confidentiality / integrity / availability | confidentialité / intégrité / disponibilité | confidencialidad / integridad / disponibilidad | CIA triad — acronym stays CIA |
| non-repudiation | non-répudiation | no repudio | |
| authentication | authentification | autenticación | |
| authorization | autorisation | autorización | |
| accounting (AAA) | journalisation / traçabilité | registro / contabilidad de accesos | never FR `comptabilité` here |
| identity and access management | gestion des identités et des accès | gestión de identidades y accesos | IAM stays IAM |
| least privilege | moindre privilège | privilegio mínimo | phase 1 scripts already use these |
| privilege escalation | élévation de privilèges | escalación de privilegios | |
| multi-factor authentication | authentification multifacteur | autenticación multifactor | MFA stays MFA |
| password | mot de passe | contraseña | |
| credential | identifiant / justificatif d'identité | credencial | FR plural `identifiants` for login pair |
| session | session | sesión | |
| token | jeton | token | FR `jeton d'accès`; ES keeps `token` |
| encryption | chiffrement | cifrado | FR never `cryptage` (rejected by usage/ANSSI) |
| decryption | déchiffrement | descifrado | |
| hash / hashing | empreinte / hachage | hash / hashing | FR `fonction de hachage`; ES keeps `hash` |
| digital signature | signature numérique | firma digital | |
| certificate | certificat | certificado | |
| public key infrastructure | infrastructure à clés publiques | infraestructura de clave pública | PKI stays PKI |
| firewall | pare-feu | cortafuegos | first mention + (firewall) |
| intrusion detection / prevention | détection / prévention d'intrusion | detección / prevención de intrusiones | IDS / IPS stay |
| malware | logiciel malveillant | malware | FR first mention + (malware); ES keeps `malware` |
| ransomware | rançongiciel | ransomware | FR also `rançonlogiciel` in some sources; pick `rançongiciel` |
| phishing | hameçonnage | phishing | FR first mention + (phishing); ES keeps `phishing` |
| social engineering | ingénierie sociale | ingeniería social | |
| patch (noun/verb) | correctif / appliquer un correctif | parche / aplicar un parche | character name Patch is do-not-translate |
| update | mise à jour | actualización | |
| backup | sauvegarde | copia de seguridad | ES `respaldo` acceptable in LatAm UI |
| restore | restauration | restauración | |
| incident | incident | incidente | |
| incident response | réponse aux incidents | respuesta a incidentes | |
| forensics | analyse forensique / criminalistique numérique | análisis forense | |
| log | journal | registro / log | verb: journaliser / registrar |
| alert | alerte | alerta | |
| audit | audit | auditoría | |
| compliance | conformité | cumplimiento | |
| governance | gouvernance | gobernanza | |
| policy | politique | política | |
| procedure | procédure | procedimiento | |
| framework | référentiel / cadre | marco de referencia | NIST CSF: FR `référentiel`, ES `marco` |
| zero trust | confiance zéro | confianza cero | first mention + (zero trust) |
| network segmentation | segmentation du réseau | segmentación de red | |
| access control list | liste de contrôle d'accès | lista de control de acceso | ACL stays ACL |
| reconnaissance | reconnaissance | reconocimiento | phase 1 scripts use these |
| payload | charge utile | carga útil | |
| shell | shell | shell | keep English (typed reality) |
| command execution | exécution de commandes | ejecución de comandos | |
| input validation | validation des entrées | validación de entradas | |
| SQL injection | injection SQL | inyección SQL | |
| cross-site scripting | cross-site scripting | cross-site scripting | XSS; do not calque |
| reflected / stored XSS | XSS réfléchi / stocké | XSS reflejado / almacenado | phase 1: « cross-site scripting réfléchi » |
| data exfiltration | exfiltration de données | exfiltración de datos | |
| denial of service | déni de service | denegación de servicio | DoS / DDoS stay |
| man-in-the-middle | homme du milieu | intermediario (man-in-the-middle) | ES prefer English term + gloss |
| endpoint | point de terminaison / poste | endpoint / equipo final | EDR context: keep `endpoint` both |
| hardening | durcissement | endurecimiento (hardening) | |
| vulnerability scan | analyse de vulnérabilités | escaneo de vulnerabilidades | |
| penetration test | test d'intrusion | prueba de penetración | `pentest` acceptable after first mention |
| red team / blue team | équipe rouge / équipe bleue | equipo rojo / equipo azul | keep English in mission flavour text |
| security operations center | centre des opérations de sécurité | centro de operaciones de seguridad | SOC stays SOC |
| lesson | leçon | lección | |
| flashcard | carte de révision | tarjeta de estudio | |
| practice exam | examen d'entraînement | examen de práctica | |
| lab | labo | laboratorio / lab | UI short form: FR `Labos`, ES `Labs` (shipped phase 1) |
| briefing | briefing | briefing | shipped phase 1; do not switch to `breffage` |
| mission | mission | misión | |
| objective | objectif | objetivo | |
| cheat sheet | fiche de synthèse | hoja de resumen | |
| account | compte | cuenta | |
| sign in / sign out | se connecter / se déconnecter | iniciar sesión / cerrar sesión | |
| settings | paramètres | configuración / ajustes | ES: `configuración` in product UI |
| search | rechercher | buscar | |
| download / upload | télécharger / téléverser | descargar / subir | FR `téléverser` is fr-FR-correct; `uploader` never in UI |

## CISSP terminology (added with cissp-d1b..cissp-d5, 2026-12-17)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| business continuity / disaster recovery | continuité d'activité / reprise après sinistre | continuidad del negocio / recuperación ante desastres | BCP / DRP stay |
| maximum tolerable downtime | temps d'arrêt maximal tolérable | tiempo máximo de inactividad tolerable | MTD stays |
| data owner / steward / custodian | propriétaire / intendant / dépositaire des données | propietario / administrador (steward) / custodio de los datos | owner decides, steward oversees, custodian operates |
| sanitisation (media) | assainissement (des supports) | sanitización (de medios) | NIST SP 800-88 levels Clear/Purge/Destroy stay English |
| data remanence | rémanence des données | remanencia de datos | |
| pseudonymisation | pseudonymisation | seudonimización | GDPR: FR responsable du traitement / sous-traitant; ES responsable / encargado del tratamiento |
| legal hold | obligation de conservation légale (legal hold) | retención legal (legal hold) | |
| data loss prevention | prévention des pertes de données | prevención de pérdida de datos | DLP stays |
| trusted computing base / reference monitor | base de calcul de confiance / moniteur de référence | base de computación confiable / monitor de referencia | TCB stays |
| side-channel attack | attaque par canal auxiliaire | ataque de canal lateral | |
| bastion / jump host | hôte bastion / hôte de rebond | host bastión / host de salto | |
| blast radius | rayon d'impact | radio de impacto | |
| false rejection / false acceptance | faux rejet / fausse acceptation | falso rechazo / falsa aceptación | Type I / Type II, CER stay |
| just-in-time access | accès juste-à-temps | acceso justo a tiempo | JIT stays |
| privilege creep / orphaned account | accumulation de privilèges / compte orphelin | acumulación de privilegios / cuenta huérfana | |
| passkey | clé d'accès (passkey) | llave de acceso (passkey) | FIDO2 stays |

## CISSP terminology (added with cissp-d6..d8 + capstones, 2026-12-17)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| compensating control | mesure compensatoire | control compensatorio | |
| risk register / residual risk | registre des risques / risque résiduel | registro de riesgos / riesgo residual | |
| due care / due diligence | devoir de prudence / diligence raisonnable | cuidado debido / diligencia debida | English in parentheses at first lesson mention |
| spoliation | spoliation | expoliación | destroying data under legal hold |
| fail-secure (fail closed) / fail safe | échouer en sécurité (fail closed) / se déverrouiller en cas de défaillance (fail safe) | fallar de forma segura (fail closed) / desbloquearse ante una falla (fail safe) | life-safety doors fail safe |
| defence in depth | défense en profondeur | defensa en profundidad | layer different functions, not duplicates |
| complete mediation / economy of mechanism | médiation complète / économie de mécanisme | mediación completa / economía de mecanismo | Saltzer–Schroeder principles |
| chain of custody / order of volatility | chaîne de possession / ordre de volatilité | cadena de custodia / orden de volatilidad | |
| entrapment / enticement | provocation / appât | incitación / tentación | honeypot = pot de miel / honeypot |
| lessons learned | leçons apprises | lecciones aprendidas | |
| shift left / threat modelling | shift left / modélisation des menaces | shift left / modelado de amenazas | STRIDE / DREAD stay |
| software bill of materials | nomenclature logicielle | lista de materiales de software | SBOM stays |
| code escrow | séquestre de code | depósito de código en custodia | |
| breach and attack simulation | simulation de brèches et d'attaques | simulación de brechas y ataques | BAS stays |
| vulnerability assessment | évaluation de vulnérabilités | evaluación de vulnerabilidades | vs test d'intrusion / prueba de penetración |

## Introduction to IT + Networking terminology (added 2026-12-17)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| byte | octet | byte | FR never `byte` in lesson prose; `octet` |
| nibble | quartet | nibble | FR first mention + (nibble) |
| motherboard | carte mère | placa base | |
| chipset | chipset | chipset | keep English |
| hot-swap | échange à chaud (hot-swap) | intercambio en caliente (hot-swap) | |
| switch | commutateur | switch | FR localized; ES keeps `switch` |
| hub | concentrateur (hub) | hub | |
| load balancer | répartiteur de charge (load balancer) | balanceador de carga | |
| broadcast / collision domain | domaine de diffusion / de collision | dominio de difusión / de colisión | |
| patch panel | panneau de brassage | panel de parcheo | |
| screened subnet (DMZ) | sous-réseau filtré (DMZ) | subred filtrada (DMZ) | |
| evil twin | jumeau maléfique (evil twin) | gemelo malvado (evil twin) | |
| VLAN hopping | saut de VLAN (VLAN hopping) | salto de VLAN (VLAN hopping) | |
| trunk (port) | trunk | trunk | keep English; access port = port d'accès / puerto de acceso |
| OSI layer names | Physique, Liaison de données, Réseau, Transport, Session, Présentation, Application | Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación | mnemonic FR « Pour Le Réseau, Tout Se Passe Automatiquement », ES « Física Enlaza Redes, Transporta Sesiones, Presenta Aplicaciones » |
| frame / packet / segment | trame / paquet / segment | trama / paquete / segmento | PDU names |
| header / trailer | en-tête / fin de trame (trailer) | encabezado / final de trama (trailer) | |
| troubleshooting | diagnostic | diagnóstico | CompTIA seven steps localized in-lesson |
| baseline | référence de base (baseline) | línea base (baseline) | |
| screened / quarantine VLAN | VLAN de quarantaine | VLAN de cuarentena | NAC context |

## Do-not-translate list

These stay byte-identical in FR and ES. QA (`scripts/locale-qa.mjs`)
treats a string that is only do-not-translate content as legitimately
identical to English; anything else identical is flagged untranslated.

- **Brands and products:** Road to CISSP, CompTIA, Security+, CySA+,
  CISSP, ISC2, NIST, ISO/IEC 27001, AWS, Microsoft, Linux, Wireshark,
  Docker, Kubernetes, Git, Python.
- **Acronyms the exam prints:** CIA, AAA, IAM, MFA, SSO, PKI, TLS, SSL,
  VPN, ACL, IDS, IPS, SIEM, SOAR, EDR, XDR, SOC, DoS, DDoS, XSS, CSRF,
  IDOR, SQL, DNS, DHCP, TCP, UDP, IP, IPv4, IPv6, OSI, NAT, VLAN, RAID,
  BIOS, UEFI, CPU, RAM, SSD, API, URL, HTTP, HTTPS, SSH, FTP, RDP, SMB.
  Expand once in the localized language on first lesson mention, then
  use the acronym.
- **Character names:** Cypher, Sentinel, Patch stay as-is. Mission
  titles/callsigns translate (Spencer, 2026-12-17): Operation Glasshouse
  → FR « Opération Maison de verre » / ES « Operación Casa de cristal »;
  Operation Broken Shield → FR « Opération Bouclier brisé » / ES
  « Operación Escudo roto »; Operation Packet Flood → FR « Opération
  Inondation de paquets » / ES « Operación Inundación de paquetes ».
- **Typed reality:** terminal/lab commands (`objectives`, `progress`,
  `hint`, `check`), shell commands, flags, file paths, hostnames
  (`target.lab`), code, config keys, HTTP status text, log lines shown
  verbatim. The spoken script says commands stay English.
- **Identifiers:** lesson/deck ids (`sec-malware`), card UUIDs (shared
  across languages so progress carries over), URLs, e-mail addresses,
  prices in CAD with the amount unchanged.
- **Voice names in credits/metadata:** Helio, Magnus, Ronan (see casting).

## Voice casting — native fr-FR / es

Phase 1 rendered FR/ES mission lines in the existing character voices
(Cypher: Helio, friendly; Sentinel: Magnus, deep British; Patch: Ronan,
casual) with `--language fr-FR` / `es`, registered in
`src/data/briefingAudio.js` as `<speaker>-<lang>-<hash>.mp3`. That keeps
one cast across languages — the character is the same person speaking
French or Spanish. Casting rules for phase 2:

| Role | EN voice | FR requirement | ES requirement | Direction |
| --- | --- | --- | --- | --- |
| Cypher (lead, briefings + Ask Cypher) | Helio | native fr-FR delivery, warm, mid-pace | native neutral-ES delivery, warm, mid-pace | friendly guide; never rushed; objectives read as a numbered list with a beat between items |
| Sentinel (authority, closing) | Magnus | native fr-FR, deep, measured | native neutral-ES, deep, measured | command presence without shouting; slower than Cypher |
| Patch (hands-on, casual) | Ronan | native fr-FR, relaxed, younger energy | native neutral-ES, relaxed | conversational; contractions natural in ES, FR spoken forms OK in dialogue only, never in lesson narration |
| Lesson narrator (video queue) | existing EN narrator | native fr-FR, clear instructional pace | native neutral-ES, clear instructional pace | one narrator per language for the whole Security+ track; verbatim script (see video queue doc); no character voices inside lesson narration |

Rules:

1. **Native means native.** A voice that cannot pass a native listener
   as fr-FR / neutral-ES does not ship, however good the English voice
   is. If the current cast fails that bar in a language, recast that
   language only and record the new voice name here — do not quietly
   ship accented narration. (ES native QA is already a phase-2 gate.)
2. **Same cast, same file contract.** Scripted lines are pre-rendered
   static audio, never live TTS, never ElevenLabs for scripted lines.
   A text edit without a re-render falls back silent, never to the wrong
   words — the `briefingAudio` coverage test pins this.
3. **No captions for SOC speech** (Spencer, 2026-12-17): the voice is the
   content, so a line without audio is a bug. Lesson videos keep burned-in
   subtitles in the narration language (EN precedent).
4. Dynamic Ask Cypher voice passes the UI language to the backend voice
   route (phase 2.5); it must use the same Cypher casting per language.

## Pronunciation notes (for voice rendering)

Write the spoken form into the script where the written form would be
misread; the on-screen text keeps the correct spelling. Phase 1 already
does this (`target point lab` FR, `target punto lab` ES).

- **Hostnames / dots:** FR « target point lab », ES « target punto lab ».
  Slashes in paths: FR « slash », ES « barra ».
- **Acronyms, letter by letter:** FR pronounces letters in French
  (SQL → « esse-cu-elle », XSS → « ixe-esse-esse », IDOR → « i-dé-o-erre »,
  ACL → « a-cé-elle »); ES in Spanish (SQL → « ese-cu-ele », XSS →
  « equis-ese-ese », IDOR → « i-de-o-erre »). Acronyms read as words in
  English stay words only if natives do: SOC → FR « sock », ES « soc »;
  NAT, RAM, BIOS as words both languages.
- **English exam terms inside FR/ES sentences** (firewall, malware,
  phishing, shell, token ES): pronounce as a native professional would —
  lightly adapted, not stage-English. If the renderer mangles it, respell
  phonetically in the script only and note it in the PR.
- **Numbers:** objective lists are spoken as words (FR « Un : … Deux :
  … », ES « Uno: … Dos: … » — shipped phase 1 pattern). Ports, IPs and
  versions are spoken digit/group-wise as a native engineer would:
  FR « port quatre cent quarante-trois », ES « puerto cuatrocientos
  cuarenta y tres »; version `SY0-701` → FR « esse-y grec zéro, sept
  cent un », ES « ese-ye cero, setecientos uno ». Never let the renderer
  read `443` as a year or `701` as a quantity in an exam-code context.
- **Symbols:** `{placeholder}` values are never spoken literally; `→`
  is « donne » / « da » or silence; `%` is « pour cent » / « por ciento »;
  `+` in Security+ is « plus » / « plus » (ES professionals say
  « Security plus », not « seguridad más » — the product name is
  do-not-translate).
- **Punctuation drives prosody:** em-dashes and colons create the beats
  between briefing turns; keep them in translated scripts. FR typographic
  space before `:` `;` `!` `?` in on-screen text; strip it in the spoken
  script if the renderer pauses oddly.

## CISSP terminology (added with cissp-d3b/d5b/d6b deep dives, 2026-12-19)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| dual control / split knowledge | double contrôle / connaissance partagée | control dual / conocimiento dividido | key ceremonies |
| crypto-agility | agilité cryptographique | agilidad criptográfica | |
| harvest-now-decrypt-later | récolter maintenant, déchiffrer plus tard | cosechar ahora, descifrar después | English in parentheses at first lesson mention |
| key custody | garde des clés | custodia de claves | HSM/KMS/BYOK/HYOK stay |
| birthright access | accès de naissance | acceso de nacimiento | joiner–mover–leaver stays English |
| discretionary / mandatory / role-based / attribute-based access control | contrôle d'accès discrétionnaire / obligatoire / basé sur les rôles / basé sur les attributs | control de acceso discrecional / obligatorio / basado en roles / basado en atributos | DAC/MAC/RBAC/ABAC stay |
| credential stuffing / password spraying | credential stuffing / pulvérisation de mots de passe | credential stuffing / pulverización de contraseñas | |
| adversary-in-the-middle (AiTM) | adversaire au milieu | adversario en el medio | AiTM stays |
| breach-and-attack simulation | simulation de brèche et d'attaque | simulación de brecha y ataque | BAS stays |
| evaluation assurance level | niveau d'assurance d'évaluation | nivel de garantía de evaluación | EAL, Common Criteria stay |

## Git terminology (added with the Git track, 2026-12-19)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| repository / repo | dépôt | repositorio / repo | |
| working directory / working tree | répertoire de travail / arbre de travail | directorio de trabajo / árbol de trabajo | |
| staging area (index) | zone de préparation (index) | área de preparación (índice) | catalogue title FR keeps « Indexation » |
| commit (noun/verb) | commit / committer | commit / confirmar | ES verb `confirmar`, noun stays `commit` |
| branch | branche | rama | |
| merge (noun/verb) | fusion / fusionner | fusión / fusionar | |
| remote | dépôt distant (remote) | remoto | `origin`/`upstream` stay English |
| pull request | demande de tirage (pull request) | solicitud de extracción (pull request) | English in parentheses at first mention |
| fork | fork / forker | fork / bifurcar | |
| tag | étiquette (tag) | etiqueta (tag) | |
| snapshot | instantané | instantánea | |
| hash | empreinte (hash) | hash | FR first mention + (hash) |
| upstream / tracking branch | amont (upstream) / branche de suivi | upstream / rama de seguimiento | |
| fast-forward | avance rapide (fast-forward) | avance rápido (fast-forward) | |
| cherry-pick / squash / rebase / stash / reflog | cherry-pick / squash / rebase / stash / reflog | cherry-pick / squash / rebase / stash / reflog | typed Git vocabulary, keep English |

## Cyber scenario terminology (added with the Cyber finisher, 2026-12-22)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| microsegmentation | microsegmentation | microsegmentación | ZTNA/SASE/SD-WAN stay |
| data diode | diode de données | diodo de datos | OT boundary |
| tokenization / masking | tokénisation / masquage | tokenización / enmascaramiento | PAN stays PAN |
| honeytoken / honeypot | honeytoken / pot de miel | honeytoken / honeypot | deception |
| mantrap | sas | esclusa | physical access |
| key risk indicator | indicateur clé de risque | indicador clave de riesgo | KRI stays |
| fourth party / subprocessor | quatrième partie / sous-traitant ultérieur | cuarta parte / subencargado | MSA/SOW/SLA stay |

## SY0-801 terminology (added with the three SY0-801 lessons, 2026-12-30)

| English | Français (fr-FR) | Español (es) | Note |
| --- | --- | --- | --- |
| jailbreaking / quishing / passkey | jailbreaking / quishing / clé d'accès (passkey) | jailbreaking / quishing / passkey | |
| evasion (AI) | évasion | evasión | |
| hallucination | hallucination | alucinación | |
| bias / explainability | biais / explicabilité | sesgo / explicabilidad | |
| shadow AI | IA fantôme (shadow AI) | IA en la sombra (shadow AI) | |
| agentic AI | IA agentique | IA agéntica | |
| baseline | référence (baseline) | línea base (baseline) | |
| MFA fatigue | fatigue MFA | fatiga de MFA | |
| user enumeration | énumération d'utilisateurs | enumeración de usuarios | |
| hardcoded secret | secret codé en dur | secreto incrustado en el código | |
| secrets scanning | analyse des secrets | escaneo de secretos | |
| geofencing | géorepérage (geofencing) | geocercado (geofencing) | |
| autoscaling | mise à l'échelle automatique | autoescalado | |
| out-of-band management | administration hors bande | administración fuera de banda | |
| canary account | compte canari | cuenta canario | |
| break-glass account | compte d'accès d'urgence (break-glass) | cuenta de acceso de emergencia (break-glass) | |
| backup code | code de secours | código de respaldo | |
| memory dump / bit-level copy | image de la mémoire / copie bit à bit | volcado de memoria / copia bit a bit | |
| legal hold | gel juridique (legal hold) | retención legal (legal hold) | |
| vendor lock-in | dépendance au fournisseur | dependencia del proveedor | |
| Diamond Model | modèle en diamant | modelo de diamante | Kill Chain stays |
| captive portal | portail captif | portal cautivo | |
| rogue device | appareil non autorisé (rogue device) | dispositivo no autorizado (rogue device) | |
| multicloud | multicloud | multinube (multicloud) | |
| bug bounty | bug bounty | programa de recompensas (bug bounty) | |
| request for information / proposal | demande d'informations / appel d'offres | solicitud de información / de propuesta | RFI/RFP stay |
