"""Translated lab overlays (first content tranche, 2026-12-17).

Complete fr-FR + es overlays for the 14 cybersecurity-category labs
(including PortBlast, which the console merges into that track), the two
free labs (net-vlan-001, py-basics-001) and the four cloud-category labs
(cloud-aws-audit-001, cloud-terraform-001, aws-cli-001, aws-iam-001,
added 2026-12-17) — 20 labs, every title,
description, target role, objective label/description and hint, so each
lab passes overlay_lab's all-or-nothing completeness check and serves
whole in fr/es. Keyed by lab id / objective id / target hostname (the
shared-identity rule: progress never forks by language). Typed commands,
hostnames, paths and simulated output stay English per
docs/LOCALIZATION-GLOSSARY.md; FR uses « vous », ES uses « tú ».

Data only — the overlay/validation logic lives in labs/i18n.py, which
re-exports LAB_I18N from here. Remaining labs serve English and report it.
"""
from __future__ import annotations

LAB_I18N = {
    "fr": {
        "cyber-nmap-001": {
            "title": "Énumération de services avec Nmap",
            "description": "Découvrez les ports, identifiez les services et recueillez les informations de version d'une cible d'entraînement autorisée et isolée. Apprenez d'abord l'outil natif : commande, objectif, sortie, interprétation.",
            "targets": {
                "target.lab": {
                    "role": "Cible d'entraînement volontairement vulnérable"
                }
            },
            "objectives": {
                "discover-host": {
                    "label": "Confirmer que target.lab est joignable",
                    "hints": [
                        "Commencez par examiner la cible assignée.",
                        "Nmap peut effectuer la découverte d'hôtes."
                    ]
                },
                "discover-ports": {
                    "label": "Identifier les ports TCP exposés",
                    "hints": [
                        "Demandez-vous si le scan par défaut couvre tous les ports TCP (-p-)."
                    ]
                },
                "identify-services": {
                    "label": "Identifier les services",
                    "hints": [
                        "Nmap prend en charge la détection de service/version : renseignez-vous sur l'option -sV."
                    ]
                },
                "identify-versions": {
                    "label": "Identifier les versions de services pertinentes",
                    "hints": [
                        "-sV rapporte des chaînes de version que vous pourrez rechercher plus tard."
                    ]
                }
            }
        },
        "cyber-portblast-001": {
            "title": "PortBlast : flux d'évaluation complet",
            "description": "PortBlast est passé d'un scanner de ports à un flux d'évaluation complet. Énumérez manuellement une cible autorisée, lancez le scan orchestré de PortBlast et comparez, puis parcourez le reste du flux : recherche de vulnérabilités, test d'identifiants, cassage de hachage et exécution d'un seul module d'exploit. Chaque action réseau est limitée par le périmètre à target.lab — essayez d'en sortir et regardez PortBlast refuser.",
            "targets": {
                "target.lab": {
                    "role": "Cible d'entraînement vulnérable autorisée"
                }
            },
            "objectives": {
                "manual-enumeration": {
                    "label": "Énumérer la cible manuellement",
                    "hints": []
                },
                "service-identification": {
                    "label": "Identifier les services et versions exposés",
                    "hints": []
                },
                "vulnerability-research": {
                    "label": "Rechercher les logiciels découverts",
                    "hints": []
                },
                "portblast-run": {
                    "label": "Lancer le scan PortBlast contre la cible d'entraînement",
                    "hints": []
                },
                "compare-results": {
                    "label": "Comparer les résultats manuels avec PortBlast",
                    "hints": []
                },
                "portblast-vuln": {
                    "label": "Rechercher des vulnérabilités avec PortBlast",
                    "hints": [
                        "portblast vuln apache 2.4.52  (recherche passive dans Exploit-DB)"
                    ]
                },
                "portblast-scope": {
                    "label": "Confirmer que PortBlast applique le périmètre",
                    "hints": [
                        "Essayez une action réseau contre un hôte hors périmètre, par exemple portblast scan evil.example.com"
                    ]
                },
                "portblast-creds": {
                    "label": "Tester des identifiants avec PortBlast",
                    "hints": [
                        "portblast creds target.lab --service ssh"
                    ]
                },
                "portblast-crack": {
                    "label": "Casser un hachage capturé hors ligne",
                    "hints": [
                        "portblast crack hashes.txt  (local uniquement, aucun réseau)"
                    ]
                },
                "portblast-exploit": {
                    "label": "Exécuter un seul module d'exploit",
                    "hints": [
                        "portblast exploit --module exploit/linux/samba/is_known_pipename --target target.lab"
                    ]
                }
            }
        },
        "vuln-scanning-001": {
            "title": "Flux d'évaluation des vulnérabilités",
            "description": "Exécutez un cycle complet de gestion des vulnérabilités contre un réseau fictif : scannez, interprétez les vecteurs CVSS, croisez avec le catalogue CISA KEV, priorisez selon le RISQUE (CVSS + EPSS + KEV + criticité de l'actif — pas le CVSS seul), choisissez entre correction et atténuation, rescannez pour vérifier, et rédigez la synthèse pour la direction. Correspond au domaine CySA+ CS0-004 Gestion des vulnérabilités (26 %).",
            "targets": {
                "web01": {
                    "role": "Serveur web public (critique)"
                },
                "db01": {
                    "role": "Base de données clients (critique)"
                },
                "mail01": {
                    "role": "Passerelle de messagerie (élevée)"
                },
                "ws042": {
                    "role": "Poste de travail finance (moyen)"
                },
                "iot-cam03": {
                    "role": "Caméra IoT du hall (faible)"
                }
            },
            "objectives": {
                "run-scan": {
                    "label": "Lancer un scan de vulnérabilités du réseau",
                    "description": "Découvrez ce qui est vulnérable avant de décider ce qui compte.",
                    "hints": [
                        "scan 10.0.1.0/24"
                    ]
                },
                "interpret-cvss": {
                    "label": "Interpréter les vecteurs CVSS de deux constats",
                    "description": "Lisez la chaîne du vecteur : vecteur d'attaque, complexité, privilèges, périmètre, impact CIA.",
                    "hints": [
                        "vuln VULN-001  puis  vuln VULN-003 — comparez AV:N/PR:N/UI:N aux scores"
                    ]
                },
                "check-kev": {
                    "label": "Consulter le catalogue CISA KEV",
                    "description": "Les vulnérabilités connues comme exploitées passent devant, quel que soit leur CVSS.",
                    "hints": [
                        "kev"
                    ]
                },
                "prioritize-risk": {
                    "label": "Prioriser les 3 premiers selon le RISQUE, pas le CVSS",
                    "description": "La leçon clé : le CVSS seul ordonne mal la file. Pondérez l'EPSS (probabilité), le KEV (exploitation confirmée) et la criticité de l'actif.",
                    "hints": [
                        "prioritize  affiche le classement par risque ;  prioritize --by cvss  affiche le classement naïf",
                        "VULN-003 (CVSS 7.5) contre VULN-004 (CVSS 9.8) — lequel est vraiment le plus urgent ?",
                        "Soumettez : prioritize VULN-001 VULN-003 VULN-002"
                    ]
                },
                "plan-remediation": {
                    "label": "Recommander correction ou atténuation",
                    "description": "Corrigez ce qui a un correctif ; contenez ce qui n'en a pas. VULN-004 n'a pas de correctif du fournisseur.",
                    "hints": [
                        "remediate VULN-001  le corrige ;  mitigate VULN-004  le segmente"
                    ]
                },
                "fix-top3": {
                    "label": "Traiter les trois constats au risque le plus élevé",
                    "description": "Chacun des 3 premiers selon le risque doit être corrigé ou atténué.",
                    "hints": [
                        "vulns  affiche l'état — OPEN signifie non traité"
                    ]
                },
                "rescan-verify": {
                    "label": "Rescanner pour vérifier les corrections",
                    "description": "Une correction n'est terminée que lorsqu'un scan de suivi la confirme.",
                    "hints": [
                        "rescan"
                    ]
                },
                "exec-summary": {
                    "label": "Générer la synthèse pour la direction",
                    "description": "Les dirigeants ont besoin du risque, pas du nombre de CVE : risques principaux, actions, exposition résiduelle.",
                    "hints": [
                        "report"
                    ]
                }
            }
        },
        "pentest-methodology-001": {
            "title": "Méthodologie complète de test d'intrusion : de la reconnaissance au rapport",
            "description": "Exécutez un test d'intrusion complet contre un réseau de labo fictif : découvrez les hôtes, énumérez les services et les versions, recherchez les vulnérabilités, exploitez une cible simulée avec une console de type Metasploit, passez à la post-exploitation et rédigez le rapport de constats. Chaque outil est simulé — cela enseigne la méthodologie, pas l'exploitation réelle.",
            "targets": {
                "web01.example.local": {
                    "role": "Serveur web (Apache 2.4.49)"
                },
                "file01.example.local": {
                    "role": "Serveur de fichiers (session nulle SMB)"
                },
                "dc01.example.local": {
                    "role": "Contrôleur de domaine (RDP, identifiants faibles)"
                }
            },
            "objectives": {
                "host-discovery": {
                    "label": "Découvrir les hôtes actifs dans le périmètre",
                    "description": "Confirmez que les 3 hôtes de 10.10.10.0/24 sont joignables.",
                    "hints": [
                        "nmap -sn 10.10.10.0/24 — balayage de découverte d'hôtes (un ping est un bon contrôle préalable).",
                        "theharvester -d example.local nomme aussi les hôtes."
                    ]
                },
                "port-enum": {
                    "label": "Énumérer les ports ouverts sur chaque hôte",
                    "description": "Scannez les ports de 10.10.10.10, 10.10.10.20 et 10.10.10.30.",
                    "hints": [
                        "nmap 10.10.10.10 — le scan par défaut liste les ports TCP ouverts par hôte.",
                        "Répétez pour .20 et .30."
                    ]
                },
                "service-version": {
                    "label": "Identifier les services et les versions",
                    "description": "Empreintez ce qui écoute pour savoir quoi rechercher.",
                    "hints": [
                        "nmap -sV 10.10.10.10 — détection de version. La bannière du serveur web compte."
                    ]
                },
                "vuln-ident": {
                    "label": "Rechercher les vulnérabilités des deux surfaces d'attaque",
                    "description": "Associez les constats Apache et Samba à des exploits ou mauvaises configurations connus.",
                    "hints": [
                        "searchsploit apache 2.4.49 — cherchez une CVE avec un exploit prêt.",
                        "searchsploit samba — confirmez la mauvaise configuration de session nulle.",
                        "gobuster dir -u http://10.10.10.10 et enum4linux 10.10.10.20 sont de bons compléments d'énumération."
                    ]
                },
                "exploit": {
                    "label": "Exploiter le serveur web (simulé)",
                    "description": "Utilisez le msfconsole simulé pour lancer l'exploit Apache.",
                    "hints": [
                        "msfconsole — entrez dans la console simulée.",
                        "use exploit/multi/http/apache_normalize_path_rce",
                        "set RHOSTS 10.10.10.10 — puis `run`. Tout est simulé."
                    ]
                },
                "privesc": {
                    "label": "Post-exploitation : confirmer SYSTEM et extraire les identifiants",
                    "description": "À l'invite meterpreter, prouvez le niveau de privilège et capturez les preuves.",
                    "hints": [
                        "whoami (ou getuid) — confirmez que vous êtes SYSTEM.",
                        "hashdump — extrayez le matériel d'identification (simulé).",
                        "exit ferme la session quand vous avez terminé."
                    ]
                },
                "report": {
                    "label": "Générer le rapport de constats",
                    "description": "Résumez périmètre, hôtes, ports, vulnérabilités, exploitation et recommandations.",
                    "hints": [
                        "report generate — construit le rapport à partir de vos constats enregistrés.",
                        "Un vrai engagement n'est pas terminé tant que le rapport n'est pas rédigé."
                    ]
                }
            }
        },
        "sec-pentest-web-001": {
            "title": "Test d'intrusion d'application web : chaîne d'exploitation complète",
            "description": "Attaquez une vraie application web (volontairement vulnérable) avec de vrais outils. Reconnaissez la cible, contournez l'authentification par injection SQL, extrayez des secrets avec une requête UNION, prouvez un XSS réfléchi, parcourez un IDOR jusqu'à l'enregistrement admin et obtenez une exécution de commande à distance — puis rédigez le rapport. Tout s'exécute réellement dans un conteneur durci et isolé du réseau ; la cible n'est joignable que comme target.lab depuis votre propre shell.",
            "targets": {
                "target.lab": {
                    "role": "Application web vulnérable (SQLi, XSS, IDOR, injection de commande)"
                }
            },
            "objectives": {
                "recon": {
                    "label": "Reconnaître le service web de la cible",
                    "description": "Confirmez ce qui écoute sur target.lab.",
                    "hints": [
                        "nmap -Pn -sT target.lab — les capabilities sont retirées, utilisez donc un scan connect.",
                        "curl http://target.lab:8000/ liste les points de terminaison."
                    ]
                },
                "auth-bypass": {
                    "label": "Contourner la connexion par injection SQL",
                    "description": "Authentifiez-vous comme admin sans connaître le mot de passe.",
                    "hints": [
                        "POST /login envoie les champs de formulaire username et password.",
                        "Le nom d'utilisateur est interpolé dans le SQL — essayez `' OR '1'='1' -- ` comme nom d'utilisateur."
                    ]
                },
                "sqli-union": {
                    "label": "Extraire la table des secrets (SQLi UNION)",
                    "description": "Récupérez le jeton FLAG-SQLI dans la base de données.",
                    "hints": [
                        "GET /search?q= est injectable et renvoie deux colonnes.",
                        "sqlmap -u 'http://target.lab:8000/search?q=a' --dump fonctionne, ou construisez un UNION à la main.",
                        "Le drapeau est la ligne ctf_flag de la table secrets."
                    ]
                },
                "xss": {
                    "label": "Prouver le XSS réfléchi",
                    "description": "Montrez que /search reflète votre entrée sans échappement.",
                    "hints": [
                        "curl 'http://target.lab:8000/search?q=<script>alert(1)</script>' et inspectez le HTML."
                    ]
                },
                "idor": {
                    "label": "Exploiter l'IDOR pour lire le compte admin",
                    "description": "Atteignez l'enregistrement d'un autre utilisateur sans autorisation.",
                    "hints": [
                        "GET /api/account/<id> n'a aucun contrôle d'accès.",
                        "L'id de compte 1 est l'admin ; sa réponse contient un recovery_token (le drapeau)."
                    ]
                },
                "cmdi": {
                    "label": "Obtenir l'exécution de commande",
                    "description": "Injectez une commande système via le point de terminaison de diagnostic.",
                    "hints": [
                        "GET /diag?host= transmet host à un shell.",
                        "Essayez host=127.0.0.1;cat /home/student/flag_cmdi.txt (encodez le point-virgule en URL)."
                    ]
                },
                "report": {
                    "label": "Rédiger le rapport de constats",
                    "description": "Documentez chaque classe de vulnérabilité et sa correction.",
                    "hints": [
                        "report generate — un vrai engagement n'est pas terminé tant qu'il n'est pas rédigé."
                    ]
                }
            }
        },
        "sec-logtriage-001": {
            "title": "Triage de journaux : enquête sur une attaque par force brute",
            "description": "web01 montre des signes de force brute SSH. Enquêtez sur /var/log/auth.log avec de vrais cat, grep et tail : trouvez les tentatives échouées, identifiez l'IP de l'attaquant, localisez la connexion qui a réussi et nommez le compte compromis. Un exercice de détective blue team.",
            "targets": {
                "web01": {
                    "role": "Serveur SSH sous enquête"
                }
            },
            "objectives": {
                "view-log": {
                    "label": "Ouvrir le journal d'authentification",
                    "hints": [
                        "cat /var/log/auth.log  (ou tail -n 20 auth.log)"
                    ]
                },
                "find-failed": {
                    "label": "Trouver les tentatives de connexion échouées",
                    "hints": [
                        "grep \"Failed password\" auth.log"
                    ]
                },
                "identify-attacker": {
                    "label": "Identifier l'IP de l'attaquant",
                    "hints": [
                        "Une IP se répète dans les échecs — grep-la pour voir toute son activité (203.0.113.66)."
                    ]
                },
                "find-breach": {
                    "label": "Trouver la connexion réussie",
                    "hints": [
                        "grep \"Accepted password\" auth.log — quelle tentative a fini par fonctionner ?"
                    ]
                },
                "identify-account": {
                    "label": "Nommer le compte compromis",
                    "hints": [
                        "La ligne Accepted nomme l'utilisateur dans lequel l'attaquant est entré — grep ce nom d'utilisateur."
                    ]
                }
            }
        },
        "siem-hunting-001": {
            "title": "Chasse aux menaces dans le SIEM",
            "description": "Trois intrusions se cachent dans le SIEM : une force brute RDP devenue mouvement latéral, une exfiltration par tunneling DNS et un rappel de logiciel malveillant (malware) issu d'hameçonnage (phishing). Triez les alertes déclenchées, traquez l'infrastructure de l'attaquant, délimitez chaque compromission, contenez les hôtes et rédigez l'incident. Un exercice d'opérations de sécurité CySA+.",
            "targets": {
                "siem.corp.local": {
                    "role": "Magasin de journaux centralisé sous enquête"
                },
                "ws-finance01": {
                    "role": "Poste touché par la force brute RDP"
                },
                "ws-hr02": {
                    "role": "Poste exfiltrant via DNS"
                },
                "ws-sales03": {
                    "role": "Poste avec rappel de logiciel malveillant"
                }
            },
            "objectives": {
                "triage-alerts": {
                    "label": "Trier les alertes de détection déclenchées",
                    "hints": [
                        "alerts — puis examinez chacune avec alert <id> (notez A-105 : toutes les alertes ne sont pas malveillantes)."
                    ]
                },
                "identify-rdp-attacker": {
                    "label": "Identifier l'IP de l'attaquant par force brute RDP",
                    "hints": [
                        "L'alerte A-101 nomme le motif — recherchez les échecs, puis suivez la source : hunt ioc <ip>."
                    ]
                },
                "reconstruct-rdp": {
                    "label": "Reconstruire la chronologie de l'intrusion RDP, mouvement latéral compris",
                    "hints": [
                        "timeline ws-finance01 — suivez la chaîne au-delà du premier succès : où l'attaquant est-il allé ensuite ?"
                    ]
                },
                "identify-dns-tunnel": {
                    "label": "Identifier le domaine de tunneling DNS",
                    "hints": [
                        "Alerte A-102 — pour quel domaine sont les requêtes TXT ? Suivez-le : hunt ioc <domain>."
                    ]
                },
                "scope-exfil-host": {
                    "label": "Délimiter l'exfiltration jusqu'à son hôte source",
                    "hints": [
                        "Quel hôte interne envoie les requêtes de tunneling ? timeline <host> pour confirmer."
                    ]
                },
                "identify-malware-c2": {
                    "label": "Identifier l'IP du serveur C2 du logiciel malveillant",
                    "hints": [
                        "Alerte A-103 — les balises (beacons) vont quelque part toutes les ~5 minutes. Suivez la destination : hunt ioc <ip>."
                    ]
                },
                "contain": {
                    "label": "Isoler tous les hôtes compromis",
                    "hints": [
                        "isolate <host> pour chacun des quatre hôtes compromis (entrée RDP, cible latérale, exfiltration, logiciel malveillant)."
                    ]
                },
                "report": {
                    "label": "Générer le rapport d'incident",
                    "hints": [
                        "report — il reste bloqué tant que les IOC ne sont pas suivis et que chaque hôte compromis n'est pas isolé."
                    ]
                }
            }
        },
        "sec-docker-siem-001": {
            "title": "Docker + SIEM : surveillance de la sécurité des conteneurs",
            "description": "Montez un environnement conteneurisé (Nginx, un réseau, un volume, une pile Compose), puis passez côté blue team : centralisez la télémétrie et utilisez un SIEM pour trouver une alerte de force brute et reconstruire la chaîne d'attaque (kill chain) d'un attaquant. Apprenez les fondamentaux de Docker et la détection/enquête SIEM au même endroit. Tout est simulé — rien ne tourne sur un hôte réel.",
            "targets": {
                "docker-host": {
                    "role": "Hôte Docker Ubuntu"
                },
                "lab-nginx": {
                    "role": "Conteneur Nginx"
                },
                "lab-api": {
                    "role": "Conteneur FastAPI"
                },
                "lab-postgres": {
                    "role": "Conteneur PostgreSQL"
                }
            },
            "objectives": {
                "verify-docker": {
                    "label": "Vérifier le moteur Docker",
                    "hints": [
                        "docker info — montre le client/serveur, les versions, les nombres de conteneurs et d'images. (systemctl status docker fonctionne aussi.)"
                    ]
                },
                "run-nginx": {
                    "label": "Déployer le conteneur Nginx",
                    "hints": [
                        "docker run -d --name lab-nginx -p 8080:80 nginx — -d détache, -p publie les ports hôte:conteneur."
                    ]
                },
                "investigate": {
                    "label": "Examiner le conteneur",
                    "hints": [
                        "docker inspect lab-nginx (IP, état, ports) ou docker logs lab-nginx (journal d'accès)."
                    ]
                },
                "network": {
                    "label": "Créer un réseau Docker personnalisé",
                    "hints": [
                        "docker network create security-lab — isole le trafic du labo et active le DNS des conteneurs."
                    ]
                },
                "volume": {
                    "label": "Créer un volume pour la persistance",
                    "hints": [
                        "docker volume create pgdata — le stockage d'un conteneur est éphémère ; les bases de données ont besoin d'un volume."
                    ]
                },
                "compose": {
                    "label": "Démarrer la pile avec Compose",
                    "hints": [
                        "docker compose up -d — démarre nginx, api, postgres et le collecteur de journaux ensemble."
                    ]
                },
                "siem-search": {
                    "label": "Rechercher dans les événements centralisés (SIEM)",
                    "hints": [
                        "siem search — ou filtrez, par exemple siem search event_type=auth_failure. Les copies distantes des journaux survivent même si les journaux locaux sont altérés."
                    ]
                },
                "bruteforce": {
                    "label": "Trouver l'alerte de détection de force brute",
                    "hints": [
                        "siem alerts — quelles règles de détection se sont déclenchées, et depuis quelle source ? (Une règle : auth_failure >= 5 depuis une source en 2 minutes.)"
                    ]
                },
                "attacker": {
                    "label": "Reconstruire la chaîne d'attaque de l'attaquant",
                    "hints": [
                        "Trouvez l'IP sur chaque événement malveillant, puis pivotez : siem search src_ip=<cette IP> pour voir scan → échecs → succès → accès → privilégié."
                    ]
                }
            }
        },
        "sec-c2beacon-001": {
            "title": "Chasse aux balises C2",
            "description": "Un poste émet peut-être des balises vers un serveur de commande et contrôle à intervalle régulier. Traquez-le dans les journaux de connexion et HTTP avec grep : trouvez la destination, l'hôte infecté, ainsi que l'URI de balise révélatrice et le user-agent automatisé.",
            "targets": {
                "soc": {
                    "role": "Poste de travail d'analyste SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Examiner le journal de connexion",
                    "hints": [
                        "cat conn.log"
                    ]
                },
                "dst": {
                    "label": "Trouver la destination contactée de façon répétée",
                    "hints": [
                        "Une IP externe revient à intervalle régulier — grep 185.220.101.47 conn.log (et wc -l pour compter)."
                    ]
                },
                "host": {
                    "label": "Identifier l'hôte interne qui émet les balises",
                    "hints": [
                        "Quel hôte interne l'appelle sans cesse ? grep 10.0.0.23 conn.log."
                    ]
                },
                "uri": {
                    "label": "Trouver l'URI de balise C2",
                    "hints": [
                        "Pivotez vers http.log : grep /api/v1/beacon http.log."
                    ]
                },
                "ua": {
                    "label": "Repérer le user-agent automatisé",
                    "hints": [
                        "Les balises utilisent rarement un navigateur — grep Go-http-client http.log."
                    ]
                }
            }
        },
        "sec-dns-typo-001": {
            "title": "Tunneling DNS et typosquatting",
            "description": "Le domaine de l'entreprise est globocorp.com. Le journal DNS cache deux abus : un domaine sosie typosquatté et une exfiltration de données via des enregistrements TXT DNS. Utilisez grep pour faire ressortir le tunneling TXT, le typosquat, le domaine d'exfiltration et le client interne responsable.",
            "targets": {
                "soc": {
                    "role": "Poste de travail d'analyste SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Examiner le journal DNS",
                    "hints": [
                        "cat dns.log"
                    ]
                },
                "txt": {
                    "label": "Trouver les requêtes TXT inhabituelles",
                    "hints": [
                        "Le tunneling DNS abuse des enregistrements TXT — grep TXT dns.log."
                    ]
                },
                "typo": {
                    "label": "Trouver le domaine typosquatté",
                    "hints": [
                        "Cherchez un sosie de globocorp.com — grep g1obocorp dns.log."
                    ]
                },
                "tunnel": {
                    "label": "Identifier le domaine d'exfiltration",
                    "hints": [
                        "Un domaine étrange reçoit de nombreux sous-domaines d'allure base64 — grep dnsexfil dns.log."
                    ]
                },
                "client": {
                    "label": "Identifier le client qui exfiltre",
                    "hints": [
                        "Quel hôte interne envoie les requêtes de tunneling ? grep 10.0.0.88 dns.log."
                    ]
                }
            }
        },
        "sec-ransomware-001": {
            "title": "Rançongiciel via SMB",
            "description": "Un serveur de fichiers se comporte mal. Enquêtez sur le journal SMB à la recherche d'un rançongiciel (ransomware) : trouvez les extensions de fichiers chiffrés, l'hôte infecté, la note de rançon déposée, et évaluez combien de fichiers ont été touchés.",
            "targets": {
                "soc": {
                    "role": "Poste de travail d'analyste SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Examiner le journal SMB",
                    "hints": [
                        "cat smb.log"
                    ]
                },
                "ext": {
                    "label": "Trouver les extensions de fichiers du rançongiciel",
                    "hints": [
                        "grep .locked smb.log (essayez aussi .encrypted)."
                    ]
                },
                "host": {
                    "label": "Identifier l'hôte infecté",
                    "hints": [
                        "Quel hôte écrit tous ces fichiers ? grep win10-victim smb.log."
                    ]
                },
                "note": {
                    "label": "Trouver la note de rançon",
                    "hints": [
                        "Le rançongiciel dépose une note — grep DECRYPT smb.log."
                    ]
                },
                "scope": {
                    "label": "Évaluer l'ampleur des dégâts",
                    "hints": [
                        "Combien de fichiers ont été écrits ? grep write smb.log (et wc -l)."
                    ]
                }
            }
        },
        "tools-wireshark-001": {
            "title": "Analyse de paquets avec Wireshark / tshark",
            "description": "Une capture de paquets cache une histoire : une connexion intranet, des identifiants en clair et des données qui s'échappent via DNS. Découpez-la avec un vrai tshark — listez les protocoles, suivez le flux TCP, extrayez les identifiants en clair et attrapez l'exfiltration DNS.",
            "targets": {
                "analyst-ws": {
                    "role": "Poste d'analyste avec captures préchargées"
                }
            },
            "objectives": {
                "open": {
                    "label": "Ouvrir la capture et lister ses paquets",
                    "hints": [
                        "tshark -r capture.pcap",
                        "tshark -r capture.pcap -q -z io,phs pour un résumé des protocoles."
                    ]
                },
                "protocols": {
                    "label": "Identifier les protocoles de la capture",
                    "hints": [
                        "La hiérarchie des protocoles (-z io,phs) liste chaque dissecteur — attendez-vous à ARP, DNS, TCP, HTTP, TLS, ICMP."
                    ]
                },
                "stream": {
                    "label": "Suivre le flux TCP de la connexion HTTP",
                    "hints": [
                        "tshark -r capture.pcap -q -z follow,tcp,ascii,0 réassemble le flux 0."
                    ]
                },
                "creds": {
                    "label": "Trouver les identifiants en clair",
                    "hints": [
                        "Lisez le flux réassemblé : le corps du POST de connexion et un en-tête Authorization fuient tous deux des identifiants."
                    ]
                },
                "exfil": {
                    "label": "Repérer l'exfiltration DNS",
                    "hints": [
                        "tshark -r capture.pcap -Y dns — cherchez le domaine étrange avec de nombreuses requêtes TXT."
                    ]
                },
                "writeup": {
                    "label": "Rédiger vos constats",
                    "hints": [
                        "echo votre résumé > findings.txt : mélange de protocoles, où étaient les identifiants, comment l'exfiltration fonctionnait."
                    ]
                }
            }
        },
        "sec-webapp-001": {
            "title": "Test d'application web : SQLi et XSS",
            "description": "Une application d'entraînement délibérément vulnérable (construite en interne pour ce labo) tourne en loopback dans votre conteneur comme target.lab:5000. Énumérez-la, prouvez que le champ de recherche est injectable, extrayez des données avec une SQLi basée sur UNION, démontrez un XSS réfléchi dans le livre d'or — puis écrivez le correctif (requêtes paramétrées, encodage de sortie) et confirmez que l'application n'écoute qu'en loopback.",
            "targets": {
                "target.lab": {
                    "role": "Application de test vulnérable"
                }
            },
            "objectives": {
                "enum": {
                    "label": "Énumérer l'application",
                    "hints": [
                        "curl http://target.lab:5000/ puis visitez /search et /comment."
                    ]
                },
                "prove-sqli": {
                    "label": "Prouver que le champ de recherche est injectable",
                    "hints": [
                        "curl 'http://target.lab:5000/search?q=%27%20OR%20%271%27=%271' — tous les utilisateurs en retour signifie injectable."
                    ]
                },
                "extract": {
                    "label": "Extraire des données avec une SQLi basée sur UNION",
                    "hints": [
                        "La requête renvoie 4 colonnes : ' UNION SELECT 1,sql,2,3 FROM sqlite_master--  révèle le schéma."
                    ]
                },
                "xss": {
                    "label": "Démontrer le XSS réfléchi",
                    "hints": [
                        "curl 'http://target.lab:5000/comment?name=<script>alert(1)</script>' — votre charge utile est-elle échappée ?"
                    ]
                },
                "fix": {
                    "label": "Proposer le correctif",
                    "hints": [
                        "Écrivez FIX.md : requête paramétrée (db.execute('... WHERE username LIKE ?', (q,))) et html.escape() sur la réflexion."
                    ]
                },
                "loopback": {
                    "label": "Vérifier que l'application n'écoute qu'en loopback",
                    "hints": [
                        "ss -tlnp | grep 5000 — l'application doit écouter sur 127.0.0.1, jamais 0.0.0.0."
                    ]
                }
            }
        },
        "sec-gitleaks-001": {
            "title": "Analyse de secrets avec gitleaks",
            "description": "Un développeur a poussé des secrets dans git — une paire de clés AWS dans un .env (plus tard « supprimé »), une clé Stripe et un jeton Slack dans config.py, un jeton GitHub et une clé privée dans le README. Tous sont clairement de fausses données d'entraînement. Scannez le dépôt avec un vrai gitleaks, triez les constats, purgez l'historique et installez un hook pre-commit pour que cela ne se reproduise jamais.",
            "targets": {
                "dev-ws": {
                    "role": "Poste de développeur avec un dépôt qui fuit"
                }
            },
            "objectives": {
                "scan": {
                    "label": "Lancer gitleaks sur le dépôt",
                    "hints": [
                        "cd ~/leaky-repo && gitleaks detect --no-git -v"
                    ]
                },
                "triage": {
                    "label": "Identifier les types de secrets divulgués",
                    "hints": [
                        "Lisez le rapport : quelles règles se sont déclenchées ? Attendez-vous à des clés AWS, une clé Stripe, un jeton Slack, un PAT GitHub, une clé privée RSA."
                    ]
                },
                "history": {
                    "label": "Trouver les secrets cachés dans l'historique git",
                    "hints": [
                        "gitleaks detect -v (conscient de git) — le .env « supprimé » est toujours dans le premier commit."
                    ]
                },
                "remediate": {
                    "label": "Corriger : purger l'historique, faire tourner les secrets",
                    "hints": [
                        "git filter-repo / BFG purge les blobs ; puis documentez la règle : les secrets commités sont REMPLACÉS (rotation), pas seulement supprimés."
                    ]
                },
                "precommit": {
                    "label": "Ajouter un hook pre-commit gitleaks",
                    "hints": [
                        "Écrivez .git/hooks/pre-commit : #!/bin/sh + gitleaks protect --staged -v ; chmod +x ; testez-le avec un faux secret."
                    ]
                }
            }
        },
        "net-vlan-001": {
            "title": "VLAN et routage inter-VLAN",
            "description": "Configurez une vraie console Cisco IOS : créez des VLAN sur un commutateur, placez-y des hôtes, montez un trunk vers un routeur et configurez des sous-interfaces router-on-a-stick pour que les deux VLAN puissent communiquer. Puis prouvez-le avec ping. Topologie : PC1(VLAN10) et PC2(VLAN20) - SW1 =trunk= R1.",
            "targets": {
                "SW1": {
                    "role": "Commutateur d'accès/trunk"
                },
                "R1": {
                    "role": "Router-on-a-stick"
                },
                "PC1": {
                    "role": "Hôte dans le VLAN 10"
                },
                "PC2": {
                    "role": "Hôte dans le VLAN 20"
                }
            },
            "objectives": {
                "vlans": {
                    "label": "Créer le VLAN 10 et le VLAN 20 sur SW1",
                    "hints": [
                        "enable → configure terminal → vlan 10 → name SALES → exit → vlan 20 → name ENG"
                    ]
                },
                "access-ports": {
                    "label": "Assigner les ports d'accès des hôtes",
                    "hints": [
                        "interface gi0/1 → switchport mode access → switchport access vlan 10 (Gi0/2 → VLAN 20)"
                    ]
                },
                "trunk": {
                    "label": "Monter le trunk de SW1 vers le routeur",
                    "hints": [
                        "interface gi0/24 → switchport mode trunk"
                    ]
                },
                "router-subif": {
                    "label": "Configurer le router-on-a-stick sur R1",
                    "hints": [
                        "connect R1 → interface gi0/0 → no shutdown → interface gi0/0.10 → encapsulation dot1q 10 → ip address 192.168.10.1 255.255.255.0 (répétez .20 pour le VLAN 20)"
                    ]
                },
                "connectivity": {
                    "label": "Prouver que PC1 peut joindre PC2 à travers les VLAN",
                    "hints": [
                        "connect PC1 → ping 192.168.20.10"
                    ]
                }
            }
        },
        "py-basics-001": {
            "title": "Bases du scripting Python",
            "description": "Vos premières répétitions Python dans le terminal : affichez un message d'accueil depuis une variable, bouclez avec for et range(), écrivez un vrai fichier de script avec echo et exécutez-le pour compter les lignes de notes.txt. Tout ce que les labos d'automatisation supposent déjà connu, enseigné en pratiquant.",
            "targets": {
                "auto01": {
                    "role": "Votre poste de travail Python"
                }
            },
            "objectives": {
                "py-version": {
                    "label": "Vérifier que Python est disponible",
                    "hints": [
                        "python3 --version"
                    ]
                },
                "greeting": {
                    "label": "Afficher un message d'accueil construit depuis une variable",
                    "hints": [
                        "python3 -c \"name='ada'; print('hello, ' + name)\""
                    ]
                },
                "loop": {
                    "label": "Boucler avec for et range()",
                    "hints": [
                        "python3 -c \"for i in range(3): print('port', i)\""
                    ]
                },
                "write-script": {
                    "label": "Écrire un script qui compte les lignes de notes.txt",
                    "hints": [
                        "echo \"lines = open('notes.txt').read().splitlines()\" > count.py",
                        "puis echo \"print('lines:', len(lines))\" >> count.py (>> ajoute à la fin)"
                    ]
                },
                "run-script": {
                    "label": "Exécuter votre script",
                    "hints": [
                        "python3 count.py — il devrait afficher 5"
                    ]
                }
            }
        },
        "cloud-aws-audit-001": {
            "title": "Audit de sécurité cloud avec l'AWS CLI",
            "description": "Vous avez un accès en lecture seule pour auditer un compte AWS de dev à la recherche des erreurs de configuration cloud classiques. Utilisez l'AWS CLI pour trouver un bucket S3 exposé publiquement, un groupe de sécurité avec SSH ouvert au monde entier, un utilisateur IAM avec AdministratorAccess et une clé d'accès ancienne jamais renouvelée.",
            "targets": {
                "globomantics-dev": {
                    "role": "Compte AWS en cours d'audit"
                }
            },
            "objectives": {
                "list-buckets": {
                    "label": "Lister les buckets S3 du compte",
                    "hints": [
                        "aws s3 ls"
                    ]
                },
                "public-bucket": {
                    "label": "Trouver le bucket exposé publiquement",
                    "hints": [
                        "Vérifiez l'ACL de chaque bucket : aws s3api get-bucket-acl --bucket <name> — cherchez le groupe AllUsers."
                    ]
                },
                "open-ssh": {
                    "label": "Trouver le groupe de sécurité avec SSH ouvert au monde entier",
                    "hints": [
                        "aws ec2 describe-security-groups — quel groupe autorise 0.0.0.0/0 sur le port 22 ?"
                    ]
                },
                "admin-user": {
                    "label": "Trouver l'utilisateur IAM sur-privilégié",
                    "hints": [
                        "Listez les utilisateurs (aws iam list-users), puis leurs politiques : aws iam list-attached-user-policies --user-name <u>."
                    ]
                },
                "stale-key": {
                    "label": "Trouver la clé d'accès ancienne, jamais renouvelée",
                    "hints": [
                        "aws iam list-access-keys --user-name <u> — vérifiez la CreateDate ; une clé a plus d'un an."
                    ]
                }
            }
        },
        "cloud-terraform-001": {
            "title": "Terraform : provisionner et sécuriser l'infrastructure",
            "description": "Apprenez le flux de travail Terraform — init, validate, plan — sur une configuration AWS de départ, et attrapez le défaut non sécurisé (SSH ouvert à 0.0.0.0/0) avec une analyse tfsec avant même de l'appliquer. Le bac à sable n'a pas d'accès à l'API AWS, donc le flux s'arrête à un plan enregistré et revu : la dernière porte humaine avant un vrai apply. L'infrastructure en tant que code, avec un œil de sécurité cloud.",
            "targets": {
                "infra": {
                    "role": "Répertoire de travail Terraform"
                }
            },
            "objectives": {
                "review-config": {
                    "label": "Revoir la définition de l'infrastructure",
                    "hints": [
                        "cat main.tf — notez l'aws_security_group et ses règles ingress."
                    ]
                },
                "init": {
                    "label": "Initialiser le répertoire de travail",
                    "hints": [
                        "terraform init — télécharge le fournisseur AWS."
                    ]
                },
                "scan": {
                    "label": "Attraper le défaut non sécurisé avant d'appliquer",
                    "hints": [
                        "tfsec analyse la configuration statiquement et signale un problème HIGH (SSH ouvert à 0.0.0.0/0)."
                    ]
                },
                "plan": {
                    "label": "Prévisualiser le plan d'exécution",
                    "hints": [
                        "terraform plan (après init) — 3 ressources à ajouter."
                    ]
                },
                "apply": {
                    "label": "Verrouiller un plan prêt à déployer",
                    "description": "Pas d'API AWS ici, donc apply s'arrête à un plan enregistré — l'artefact qu'un vrai pipeline transmettrait à l'étape apply.",
                    "hints": [
                        "terraform plan -out=tfplan — le plan enregistré est l'artefact déployable.",
                        "terraform show tfplan — lisez ce qui serait créé avant de l'approuver."
                    ]
                }
            }
        },
        "aws-cli-001": {
            "title": "Fondamentaux de l'AWS CLI",
            "description": "Apprenez l'AWS CLI comme l'utilisent les architectes solutions : confirmez votre identité, inventoriez EC2, lancez une instance, créez un bucket S3 et téléversez-y un fichier, construisez un VPC avec un sous-réseau, inspectez la santé des cibles du répartiteur de charge applicatif, revoyez les alarmes CloudWatch et nettoyez ce que vous avez construit. Aligné sur l'examen AWS Solutions Architect Associate (SAA-C03). Tout est simulé.",
            "targets": {
                "aws-account": {
                    "role": "Compte AWS 123456789012 (simulé)"
                }
            },
            "objectives": {
                "whoami": {
                    "label": "Prouver votre identité",
                    "description": "Avant de toucher quoi que ce soit, confirmez qui vous êtes dans ce compte AWS.",
                    "hints": [
                        "aws sts get-caller-identity renvoie votre ARN et l'id du compte.",
                        "Les vrais architectes lancent ceci en premier dans chaque nouveau shell — cela attrape les mauvais profils."
                    ]
                },
                "list-instances": {
                    "label": "Inventorier le parc EC2",
                    "description": "Listez chaque instance EC2 du compte et notez leurs états.",
                    "hints": [
                        "aws ec2 describe-instances montre toutes les instances, types, états et sous-réseaux.",
                        "Une instance est arrêtée — les instances arrêtées coûtent encore pour EBS, pas pour le calcul."
                    ]
                },
                "launch-instance": {
                    "label": "Lancer une instance EC2",
                    "description": "Lancez une instance t3.micro dans le sous-réseau public.",
                    "hints": [
                        "aws ec2 run-instances --image-id ami-0abc123 --instance-type t3.micro --subnet-id subnet-pub1",
                        "La commande renvoie le nouvel id d'instance — gardez-le, il vous faudra pour le nettoyage."
                    ]
                },
                "s3-storage": {
                    "label": "Créer un bucket et téléverser",
                    "description": "Créez votre propre bucket S3 et téléversez-y un fichier.",
                    "hints": [
                        "aws s3 mb s3://<your-bucket-name> — les noms de bucket sont uniques au niveau mondial.",
                        "aws s3 cp notes.txt s3://<your-bucket-name> téléverse ; aws s3 ls s3://<name> liste les objets."
                    ]
                },
                "vpc-network": {
                    "label": "Construire un VPC avec un sous-réseau",
                    "description": "Créez un VPC, puis découpez-y un sous-réseau — le fondement de chaque réseau AWS.",
                    "hints": [
                        "aws ec2 create-vpc --cidr-block 10.1.0.0/16 renvoie un id vpc-.",
                        "aws ec2 create-subnet --vpc-id <vpc-id> --cidr-block 10.1.1.0/24 place un sous-réseau dedans."
                    ]
                },
                "alb-health": {
                    "label": "Inspecter le répartiteur de charge",
                    "description": "Trouvez le répartiteur de charge applicatif et vérifiez que ses cibles sont en bonne santé.",
                    "hints": [
                        "aws elbv2 describe-load-balancers montre l'ALB et son nom DNS.",
                        "aws elbv2 describe-target-groups donne l'ARN du groupe de cibles.",
                        "aws elbv2 describe-target-health --target-group-arn <arn> — les deux cibles devraient être en bonne santé."
                    ]
                },
                "cloudwatch-alarms": {
                    "label": "Revoir les alarmes CloudWatch",
                    "description": "Listez les alarmes CloudWatch et identifiez celle qui demande attention.",
                    "hints": [
                        "aws cloudwatch describe-alarms montre chaque alarme et son état.",
                        "Une alarme est en état ALARM — en production, cela appellerait quelqu'un."
                    ]
                },
                "cleanup": {
                    "label": "Nettoyer ce que vous avez construit",
                    "description": "Terminez l'instance que vous avez lancée. Les architectes nettoient : les ressources en marche coûtent de l'argent.",
                    "hints": [
                        "aws ec2 terminate-instances --instance-ids <your-instance-id>",
                        "aws ec2 describe-instances ensuite devrait la montrer comme terminée."
                    ]
                }
            }
        },
        "aws-iam-001": {
            "title": "Politiques IAM et moindre privilège",
            "description": "Travaillez dans l'atelier de politiques IAM : lisez les utilisateurs, rôles et politiques du compte, prouvez ce qu'ils autorisent avec le simulateur de politiques, trouvez le rôle de déploiement sur-privilégié, réécrivez sa politique au moindre privilège, verrouillez sa politique de confiance, plafonnez un utilisateur avec une limite de permissions et vérifiez le tout avec le simulateur. Aligné sur SCS-C03 (IAM vaut 20 % de l'examen).",
            "targets": {
                "iam-workbench": {
                    "role": "Atelier simulé de politiques IAM"
                }
            },
            "objectives": {
                "list-identities": {
                    "label": "Inventorier les utilisateurs et rôles IAM",
                    "description": "Voyez qui existe dans le compte avant de toucher une politique.",
                    "hints": [
                        "iam list-users montre les utilisateurs, politiques attachées et limites.",
                        "iam list-roles montre les deux rôles et leurs politiques."
                    ]
                },
                "read-policies": {
                    "label": "Lire les documents des politiques gérées",
                    "description": "Lisez le JSON d'au moins trois politiques gérées — les politiques sont du code, lisez-les.",
                    "hints": [
                        "iam get-policy <name> affiche le document complet.",
                        "Comparez DevS3Scoped (ciblée) avec PowerUserFlawed (suspecte)."
                    ]
                },
                "simulate-allow": {
                    "label": "Simuler : confirmer que dev peut lire le bucket",
                    "description": "Utilisez le simulateur de politiques pour prouver un chemin d'accès légitime.",
                    "hints": [
                        "iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv",
                        "Le simulateur montre ALLOW/DENY et exactement quelle déclaration a correspondu."
                    ]
                },
                "find-flaw": {
                    "label": "Trouver la politique sur-privilégiée",
                    "description": "Un rôle peut faire bien plus que ce que son travail demande. Prouvez-le avec le simulateur.",
                    "hints": [
                        "Quel rôle utiliserait un travail de déploiement ? Vérifiez d'abord le JSON de sa politique attachée.",
                        "iam simulate role/DeployRole iam:CreateUser * — un rôle de déploiement ne devrait jamais autoriser cela."
                    ]
                },
                "fix-policy": {
                    "label": "Réécrire la politique fautive (moindre privilège)",
                    "description": "Remplacez le joker de PowerUserFlawed par les actions de déploiement ciblées dont le rôle a besoin.",
                    "hints": [
                        "iam put-policy PowerUserFlawed '<json>' — gardez les actions de déploiement (ec2, s3 ciblée), retirez \"*\" et iam:*.",
                        "Les actions d'écriture doivent viser des ressources précises, pas \"*\". Les actions de lecture peuvent rester larges."
                    ]
                },
                "fix-trust": {
                    "label": "Verrouiller la politique de confiance du rôle",
                    "description": "La politique de confiance de DeployRole laisse n'importe quel compte AWS l'assumer. Limitez-la à un principal avec des conditions.",
                    "hints": [
                        "iam set-trust-policy DeployRole '<json>' avec Principal AWS = un ARN de rôle précis.",
                        "Ajoutez une Condition (par exemple Bool aws:MultiFactorAuthPresent true) comme l'a AnalyticsRole."
                    ]
                },
                "set-boundary": {
                    "label": "Plafonner l'utilisateur dev avec une limite de permissions",
                    "description": "Les limites fixent les permissions maximales — une défense en profondeur par-dessus les politiques d'identité.",
                    "hints": [
                        "iam set-boundary --user dev --policy <name> — choisissez une politique qui plafonne dev sensément.",
                        "Relancez le simulateur ensuite : même un Allow peut être refusé par la limite."
                    ]
                },
                "verify": {
                    "label": "Vérifier le moindre privilège avec le simulateur",
                    "description": "Prouvez l'état final : l'accès légitime marche, l'escalade est refusée.",
                    "hints": [
                        "iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv → ALLOW",
                        "iam simulate user/dev iam:CreateUser * → DENY"
                    ]
                }
            }
        }
    },
    "es": {
        "cyber-nmap-001": {
            "title": "Enumeración de servicios con Nmap",
            "description": "Descubre puertos, identifica servicios y recopila información de versiones de un objetivo de entrenamiento autorizado y aislado. Aprende primero la herramienta nativa: comando, propósito, salida, interpretación.",
            "targets": {
                "target.lab": {
                    "role": "Objetivo de entrenamiento intencionalmente vulnerable"
                }
            },
            "objectives": {
                "discover-host": {
                    "label": "Confirmar que target.lab es alcanzable",
                    "hints": [
                        "Empieza por investigar el objetivo asignado.",
                        "Nmap puede hacer descubrimiento de hosts."
                    ]
                },
                "discover-ports": {
                    "label": "Identificar los puertos TCP expuestos",
                    "hints": [
                        "Considera si el escaneo por defecto cubre todos los puertos TCP (-p-)."
                    ]
                },
                "identify-services": {
                    "label": "Identificar los servicios",
                    "hints": [
                        "Nmap admite detección de servicio/versión: investiga la opción -sV."
                    ]
                },
                "identify-versions": {
                    "label": "Identificar las versiones de servicios relevantes",
                    "hints": [
                        "-sV reporta cadenas de versión que puedes investigar después."
                    ]
                }
            }
        },
        "cyber-portblast-001": {
            "title": "PortBlast: flujo completo de evaluación",
            "description": "PortBlast creció de un escáner de puertos a un flujo completo de evaluación. Enumera manualmente un objetivo autorizado, ejecuta el escaneo orquestado de PortBlast y compara, y luego recorre el resto del flujo: búsqueda de vulnerabilidades, prueba de credenciales, crackeo de hash y una ejecución de un solo módulo de exploit. Cada acción de red está limitada por el alcance a target.lab: intenta salirte y mira cómo PortBlast se niega.",
            "targets": {
                "target.lab": {
                    "role": "Objetivo de entrenamiento vulnerable autorizado"
                }
            },
            "objectives": {
                "manual-enumeration": {
                    "label": "Enumerar el objetivo manualmente",
                    "hints": []
                },
                "service-identification": {
                    "label": "Identificar servicios y versiones expuestos",
                    "hints": []
                },
                "vulnerability-research": {
                    "label": "Investigar el software descubierto",
                    "hints": []
                },
                "portblast-run": {
                    "label": "Ejecutar el escaneo de PortBlast contra el objetivo de entrenamiento",
                    "hints": []
                },
                "compare-results": {
                    "label": "Comparar los hallazgos manuales con PortBlast",
                    "hints": []
                },
                "portblast-vuln": {
                    "label": "Buscar vulnerabilidades con PortBlast",
                    "hints": [
                        "portblast vuln apache 2.4.52  (búsqueda pasiva en Exploit-DB)"
                    ]
                },
                "portblast-scope": {
                    "label": "Confirmar que PortBlast aplica el alcance",
                    "hints": [
                        "Prueba una acción de red contra un host fuera de alcance, por ejemplo portblast scan evil.example.com"
                    ]
                },
                "portblast-creds": {
                    "label": "Probar credenciales con PortBlast",
                    "hints": [
                        "portblast creds target.lab --service ssh"
                    ]
                },
                "portblast-crack": {
                    "label": "Crackear un hash capturado sin conexión",
                    "hints": [
                        "portblast crack hashes.txt  (solo local, sin red)"
                    ]
                },
                "portblast-exploit": {
                    "label": "Ejecutar un solo módulo de exploit",
                    "hints": [
                        "portblast exploit --module exploit/linux/samba/is_known_pipename --target target.lab"
                    ]
                }
            }
        },
        "vuln-scanning-001": {
            "title": "Flujo de evaluación de vulnerabilidades",
            "description": "Ejecuta un ciclo completo de gestión de vulnerabilidades contra una red ficticia: escanea, interpreta vectores CVSS, cruza con el catálogo CISA KEV, prioriza por RIESGO (CVSS + EPSS + KEV + criticidad del activo, no solo CVSS), elige entre remediar o mitigar, reescanea para verificar y escribe el resumen ejecutivo. Corresponde a CySA+ CS0-004 Gestión de vulnerabilidades (26 %).",
            "targets": {
                "web01": {
                    "role": "Servidor web público (crítico)"
                },
                "db01": {
                    "role": "Base de datos de clientes (crítica)"
                },
                "mail01": {
                    "role": "Pasarela de correo (alta)"
                },
                "ws042": {
                    "role": "Estación de trabajo de finanzas (media)"
                },
                "iot-cam03": {
                    "role": "Cámara IoT del vestíbulo (baja)"
                }
            },
            "objectives": {
                "run-scan": {
                    "label": "Ejecutar un escaneo de vulnerabilidades de la red",
                    "description": "Descubre qué es vulnerable antes de decidir qué importa.",
                    "hints": [
                        "scan 10.0.1.0/24"
                    ]
                },
                "interpret-cvss": {
                    "label": "Interpretar los vectores CVSS de dos hallazgos",
                    "description": "Lee la cadena del vector: vector de ataque, complejidad, privilegios, alcance, impacto CIA.",
                    "hints": [
                        "vuln VULN-001  y luego  vuln VULN-003: compara AV:N/PR:N/UI:N con las puntuaciones"
                    ]
                },
                "check-kev": {
                    "label": "Consultar el catálogo CISA KEV",
                    "description": "Las vulnerabilidades explotadas conocidas saltan la fila sin importar el CVSS.",
                    "hints": [
                        "kev"
                    ]
                },
                "prioritize-risk": {
                    "label": "Priorizar las 3 principales por RIESGO, no por CVSS",
                    "description": "La lección clave: el CVSS solo ordena mal la fila. Pondera EPSS (probabilidad), KEV (explotación confirmada) y criticidad del activo.",
                    "hints": [
                        "prioritize  muestra el ranking por riesgo;  prioritize --by cvss  muestra el ingenuo",
                        "VULN-003 (CVSS 7.5) frente a VULN-004 (CVSS 9.8): ¿cuál es realmente más urgente?",
                        "Envía: prioritize VULN-001 VULN-003 VULN-002"
                    ]
                },
                "plan-remediation": {
                    "label": "Recomendar remediar frente a mitigar",
                    "description": "Parchea lo que tiene parche; contiene lo que no. VULN-004 no tiene corrección del proveedor.",
                    "hints": [
                        "remediate VULN-001  lo parchea;  mitigate VULN-004  lo segmenta"
                    ]
                },
                "fix-top3": {
                    "label": "Atender los tres hallazgos de mayor riesgo",
                    "description": "Cada uno de los 3 principales por riesgo debe remediarse o mitigarse.",
                    "hints": [
                        "vulns  muestra el estado: OPEN significa sin tratar"
                    ]
                },
                "rescan-verify": {
                    "label": "Reescanear para verificar las correcciones",
                    "description": "Una corrección no está terminada hasta que un escaneo posterior la confirma.",
                    "hints": [
                        "rescan"
                    ]
                },
                "exec-summary": {
                    "label": "Generar el resumen ejecutivo",
                    "description": "Los líderes necesitan riesgo, no conteos de CVE: riesgos principales, acciones, exposición residual.",
                    "hints": [
                        "report"
                    ]
                }
            }
        },
        "pentest-methodology-001": {
            "title": "Metodología completa de pentest: del reconocimiento al informe",
            "description": "Ejecuta una prueba de penetración completa contra una red de laboratorio ficticia: descubre hosts, enumera servicios y versiones, investiga vulnerabilidades, explota un objetivo simulado con una consola estilo Metasploit, pasa a la posexplotación y escribe el informe de hallazgos. Cada herramienta es simulada: esto enseña la metodología, no la explotación real.",
            "targets": {
                "web01.example.local": {
                    "role": "Servidor web (Apache 2.4.49)"
                },
                "file01.example.local": {
                    "role": "Servidor de archivos (sesión nula SMB)"
                },
                "dc01.example.local": {
                    "role": "Controlador de dominio (RDP, credenciales débiles)"
                }
            },
            "objectives": {
                "host-discovery": {
                    "label": "Descubrir los hosts activos en alcance",
                    "description": "Confirma que los 3 hosts de 10.10.10.0/24 son alcanzables.",
                    "hints": [
                        "nmap -sn 10.10.10.0/24: barrido de descubrimiento de hosts (ping es una buena comprobación previa).",
                        "theharvester -d example.local también nombra los hosts."
                    ]
                },
                "port-enum": {
                    "label": "Enumerar los puertos abiertos en cada host",
                    "description": "Escanea los puertos de 10.10.10.10, 10.10.10.20 y 10.10.10.30.",
                    "hints": [
                        "nmap 10.10.10.10: el escaneo por defecto lista los puertos TCP abiertos por host.",
                        "Repite para .20 y .30."
                    ]
                },
                "service-version": {
                    "label": "Identificar servicios y versiones",
                    "description": "Toma la huella de lo que escucha para saber qué investigar.",
                    "hints": [
                        "nmap -sV 10.10.10.10: detección de versión. El banner del servidor web importa."
                    ]
                },
                "vuln-ident": {
                    "label": "Investigar vulnerabilidades de ambas superficies de ataque",
                    "description": "Relaciona los hallazgos de Apache y Samba con exploits o malas configuraciones conocidos.",
                    "hints": [
                        "searchsploit apache 2.4.49: busca un CVE con exploit listo.",
                        "searchsploit samba: confirma la mala configuración de sesión nula.",
                        "gobuster dir -u http://10.10.10.10 y enum4linux 10.10.10.20 son buena enumeración de apoyo."
                    ]
                },
                "exploit": {
                    "label": "Explotar el servidor web (simulado)",
                    "description": "Usa el msfconsole simulado para ejecutar el exploit de Apache.",
                    "hints": [
                        "msfconsole: entra en la consola simulada.",
                        "use exploit/multi/http/apache_normalize_path_rce",
                        "set RHOSTS 10.10.10.10 y luego `run`. Todo es simulado."
                    ]
                },
                "privesc": {
                    "label": "Posexplotación: confirmar SYSTEM y volcar credenciales",
                    "description": "En el prompt de meterpreter, demuestra el nivel de privilegio y captura evidencia.",
                    "hints": [
                        "whoami (o getuid): confirma que eres SYSTEM.",
                        "hashdump: vuelca material de credenciales (simulado).",
                        "exit cierra la sesión cuando termines."
                    ]
                },
                "report": {
                    "label": "Generar el informe de hallazgos",
                    "description": "Resume alcance, hosts, puertos, vulnerabilidades, explotación y recomendaciones.",
                    "hints": [
                        "report generate: construye el informe desde tus hallazgos registrados.",
                        "Un compromiso real no termina hasta que se escribe el informe."
                    ]
                }
            }
        },
        "sec-pentest-web-001": {
            "title": "Pentest de aplicación web: cadena completa de explotación",
            "description": "Ataca una aplicación web real (intencionalmente vulnerable) con herramientas reales. Reconoce el objetivo, evita la autenticación con inyección SQL, extrae secretos con una consulta UNION, demuestra XSS reflejado, recorre un IDOR hasta el registro admin y logra ejecución remota de comandos; luego escríbelo. Todo se ejecuta de verdad dentro de un contenedor endurecido y aislado de la red; el objetivo solo es alcanzable como target.lab desde tu propio shell.",
            "targets": {
                "target.lab": {
                    "role": "Aplicación web vulnerable (SQLi, XSS, IDOR, inyección de comandos)"
                }
            },
            "objectives": {
                "recon": {
                    "label": "Reconocer el servicio web del objetivo",
                    "description": "Confirma qué escucha en target.lab.",
                    "hints": [
                        "nmap -Pn -sT target.lab: las capabilities están retiradas, así que usa un escaneo connect.",
                        "curl http://target.lab:8000/ lista los endpoints."
                    ]
                },
                "auth-bypass": {
                    "label": "Evitar el inicio de sesión con inyección SQL",
                    "description": "Autentícate como admin sin saber la contraseña.",
                    "hints": [
                        "POST /login envía los campos de formulario username y password.",
                        "El nombre de usuario se interpola en SQL: prueba `' OR '1'='1' -- ` como nombre de usuario."
                    ]
                },
                "sqli-union": {
                    "label": "Extraer la tabla de secretos (SQLi UNION)",
                    "description": "Recupera el token FLAG-SQLI de la base de datos.",
                    "hints": [
                        "GET /search?q= es inyectable y devuelve dos columnas.",
                        "sqlmap -u 'http://target.lab:8000/search?q=a' --dump funciona, o construye un UNION a mano.",
                        "La bandera es la fila ctf_flag en la tabla secrets."
                    ]
                },
                "xss": {
                    "label": "Demostrar XSS reflejado",
                    "description": "Muestra que /search refleja tu entrada sin escapar.",
                    "hints": [
                        "curl 'http://target.lab:8000/search?q=<script>alert(1)</script>' e inspecciona el HTML."
                    ]
                },
                "idor": {
                    "label": "Explotar IDOR para leer la cuenta admin",
                    "description": "Llega al registro de otro usuario sin autorización.",
                    "hints": [
                        "GET /api/account/<id> no tiene control de acceso.",
                        "El id de cuenta 1 es el admin; su respuesta lleva un recovery_token (la bandera)."
                    ]
                },
                "cmdi": {
                    "label": "Lograr ejecución de comandos",
                    "description": "Inyecta un comando del sistema operativo por el endpoint de diagnóstico.",
                    "hints": [
                        "GET /diag?host= pasa host a un shell.",
                        "Prueba host=127.0.0.1;cat /home/student/flag_cmdi.txt (codifica el punto y coma en la URL)."
                    ]
                },
                "report": {
                    "label": "Escribir el informe de hallazgos",
                    "description": "Documenta cada clase de vulnerabilidad y su remediación.",
                    "hints": [
                        "report generate: un compromiso real no termina hasta que se escribe."
                    ]
                }
            }
        },
        "sec-logtriage-001": {
            "title": "Triaje de registros: investigación de fuerza bruta",
            "description": "web01 muestra señales de fuerza bruta SSH. Investiga /var/log/auth.log con cat, grep y tail reales: encuentra los intentos fallidos, identifica la IP del atacante, localiza el inicio de sesión que funcionó y nombra la cuenta comprometida. Un ejercicio de detective blue team.",
            "targets": {
                "web01": {
                    "role": "Servidor SSH bajo investigación"
                }
            },
            "objectives": {
                "view-log": {
                    "label": "Abrir el registro de autenticación",
                    "hints": [
                        "cat /var/log/auth.log  (o tail -n 20 auth.log)"
                    ]
                },
                "find-failed": {
                    "label": "Encontrar los intentos de inicio de sesión fallidos",
                    "hints": [
                        "grep \"Failed password\" auth.log"
                    ]
                },
                "identify-attacker": {
                    "label": "Identificar la IP del atacante",
                    "hints": [
                        "Una IP se repite en los fallos: búscala con grep para ver toda su actividad (203.0.113.66)."
                    ]
                },
                "find-breach": {
                    "label": "Encontrar el inicio de sesión exitoso",
                    "hints": [
                        "grep \"Accepted password\" auth.log: ¿qué intento funcionó al final?"
                    ]
                },
                "identify-account": {
                    "label": "Nombrar la cuenta comprometida",
                    "hints": [
                        "La línea Accepted nombra el usuario al que entró el atacante: busca ese nombre con grep."
                    ]
                }
            }
        },
        "siem-hunting-001": {
            "title": "Caza de amenazas en el SIEM",
            "description": "Tres intrusiones se esconden en el SIEM: una fuerza bruta RDP que se convirtió en movimiento lateral, una exfiltración por túnel DNS y una llamada de malware de phishing. Haz triaje de las alertas disparadas, caza la infraestructura del atacante, delimita cada compromiso, contiene los hosts y escribe el incidente. Un ejercicio de operaciones de seguridad CySA+.",
            "targets": {
                "siem.corp.local": {
                    "role": "Almacén centralizado de registros bajo investigación"
                },
                "ws-finance01": {
                    "role": "Estación golpeada por fuerza bruta RDP"
                },
                "ws-hr02": {
                    "role": "Estación exfiltrando por DNS"
                },
                "ws-sales03": {
                    "role": "Estación con llamada de malware"
                }
            },
            "objectives": {
                "triage-alerts": {
                    "label": "Hacer triaje de las alertas de detección disparadas",
                    "hints": [
                        "alerts y luego profundiza en cada una con alert <id> (nota A-105: no toda alerta es maliciosa)."
                    ]
                },
                "identify-rdp-attacker": {
                    "label": "Identificar la IP del atacante de fuerza bruta RDP",
                    "hints": [
                        "La alerta A-101 nombra el patrón: busca los fallos y luego sigue la fuente: hunt ioc <ip>."
                    ]
                },
                "reconstruct-rdp": {
                    "label": "Reconstruir la línea de tiempo de la intrusión RDP, incluido el movimiento lateral",
                    "hints": [
                        "timeline ws-finance01: sigue la cadena más allá del primer éxito: ¿a dónde fue el atacante después?"
                    ]
                },
                "identify-dns-tunnel": {
                    "label": "Identificar el dominio del túnel DNS",
                    "hints": [
                        "Alerta A-102: ¿para qué dominio son las consultas TXT? Síguelo: hunt ioc <domain>."
                    ]
                },
                "scope-exfil-host": {
                    "label": "Delimitar la exfiltración a su host de origen",
                    "hints": [
                        "¿Qué host interno envía las consultas del túnel? timeline <host> para confirmar."
                    ]
                },
                "identify-malware-c2": {
                    "label": "Identificar la IP del servidor C2 del malware",
                    "hints": [
                        "Alerta A-103: las balizas (beacons) van a algún lugar cada ~5 minutos. Sigue el destino: hunt ioc <ip>."
                    ]
                },
                "contain": {
                    "label": "Aislar todos los hosts comprometidos",
                    "hints": [
                        "isolate <host> para cada uno de los cuatro hosts comprometidos (entrada RDP, objetivo lateral, exfiltración, malware)."
                    ]
                },
                "report": {
                    "label": "Generar el informe del incidente",
                    "hints": [
                        "report: sigue bloqueado hasta que los IOC estén rastreados y cada host comprometido esté aislado."
                    ]
                }
            }
        },
        "sec-docker-siem-001": {
            "title": "Docker + SIEM: monitoreo de seguridad de contenedores",
            "description": "Levanta un entorno en contenedores (Nginx, una red, un volumen, una pila Compose) y luego pasa al lado blue team: centraliza la telemetría y usa un SIEM para encontrar una alerta de fuerza bruta y reconstruir la cadena de ataque (kill chain) de un atacante. Aprende fundamentos de Docker y detección/investigación SIEM en un solo lugar. Todo es simulado: nada corre en un host real.",
            "targets": {
                "docker-host": {
                    "role": "Host Docker Ubuntu"
                },
                "lab-nginx": {
                    "role": "Contenedor Nginx"
                },
                "lab-api": {
                    "role": "Contenedor FastAPI"
                },
                "lab-postgres": {
                    "role": "Contenedor PostgreSQL"
                }
            },
            "objectives": {
                "verify-docker": {
                    "label": "Verificar el motor Docker",
                    "hints": [
                        "docker info: muestra cliente/servidor, versiones, conteos de contenedores e imágenes. (systemctl status docker también funciona.)"
                    ]
                },
                "run-nginx": {
                    "label": "Desplegar el contenedor Nginx",
                    "hints": [
                        "docker run -d --name lab-nginx -p 8080:80 nginx: -d desacopla, -p publica puertos host:contenedor."
                    ]
                },
                "investigate": {
                    "label": "Investigar el contenedor",
                    "hints": [
                        "docker inspect lab-nginx (IP, estado, puertos) o docker logs lab-nginx (registro de acceso)."
                    ]
                },
                "network": {
                    "label": "Crear una red Docker personalizada",
                    "hints": [
                        "docker network create security-lab: aísla el tráfico del laboratorio y habilita el DNS entre contenedores."
                    ]
                },
                "volume": {
                    "label": "Crear un volumen para persistencia",
                    "hints": [
                        "docker volume create pgdata: el almacenamiento del contenedor es efímero; las bases de datos necesitan un volumen."
                    ]
                },
                "compose": {
                    "label": "Levantar la pila con Compose",
                    "hints": [
                        "docker compose up -d: inicia nginx, api, postgres y el recolector de registros juntos."
                    ]
                },
                "siem-search": {
                    "label": "Buscar en los eventos centralizados (SIEM)",
                    "hints": [
                        "siem search, o filtra, por ejemplo siem search event_type=auth_failure. Las copias remotas de registros sobreviven aunque los locales se alteren."
                    ]
                },
                "bruteforce": {
                    "label": "Encontrar la alerta de detección de fuerza bruta",
                    "hints": [
                        "siem alerts: ¿qué reglas de detección se dispararon y desde qué fuente? (Una regla: auth_failure >= 5 desde una fuente en 2 minutos.)"
                    ]
                },
                "attacker": {
                    "label": "Reconstruir la cadena de ataque del atacante",
                    "hints": [
                        "Encuentra la IP en cada evento malicioso y luego pivota: siem search src_ip=<esa IP> para ver escaneo → fallos → éxito → acceso → privilegiado."
                    ]
                }
            }
        },
        "sec-c2beacon-001": {
            "title": "Caza de balizas C2",
            "description": "Una estación podría estar enviando balizas a un servidor de comando y control a intervalo constante. Cázala en los registros de conexión y HTTP con grep: encuentra el destino, el host infectado, y la URI de baliza reveladora y el user-agent automatizado.",
            "targets": {
                "soc": {
                    "role": "Estación de trabajo de analista SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Revisar el registro de conexiones",
                    "hints": [
                        "cat conn.log"
                    ]
                },
                "dst": {
                    "label": "Encontrar el destino contactado repetidamente",
                    "hints": [
                        "Una IP externa se repite a intervalo constante: grep 185.220.101.47 conn.log (y wc -l para contar)."
                    ]
                },
                "host": {
                    "label": "Identificar el host interno que envía balizas",
                    "hints": [
                        "¿Qué host interno lo llama una y otra vez? grep 10.0.0.23 conn.log."
                    ]
                },
                "uri": {
                    "label": "Encontrar la URI de baliza C2",
                    "hints": [
                        "Pivota a http.log: grep /api/v1/beacon http.log."
                    ]
                },
                "ua": {
                    "label": "Detectar el user-agent automatizado",
                    "hints": [
                        "Las balizas rara vez usan un navegador: grep Go-http-client http.log."
                    ]
                }
            }
        },
        "sec-dns-typo-001": {
            "title": "Túnel DNS y typosquatting",
            "description": "El dominio corporativo es globocorp.com. El registro DNS esconde dos abusos: un dominio parecido typosquateado y exfiltración de datos por registros TXT DNS. Usa grep para sacar a la luz el túnel TXT, el typosquat, el dominio de exfiltración y el cliente interno responsable.",
            "targets": {
                "soc": {
                    "role": "Estación de trabajo de analista SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Revisar el registro DNS",
                    "hints": [
                        "cat dns.log"
                    ]
                },
                "txt": {
                    "label": "Encontrar las consultas TXT inusuales",
                    "hints": [
                        "El túnel DNS abusa de los registros TXT: grep TXT dns.log."
                    ]
                },
                "typo": {
                    "label": "Encontrar el dominio typosquateado",
                    "hints": [
                        "Busca un parecido de globocorp.com: grep g1obocorp dns.log."
                    ]
                },
                "tunnel": {
                    "label": "Identificar el dominio de exfiltración",
                    "hints": [
                        "Un dominio raro recibe muchos subdominios con aspecto base64: grep dnsexfil dns.log."
                    ]
                },
                "client": {
                    "label": "Identificar el cliente que exfiltra",
                    "hints": [
                        "¿Qué host interno envía las consultas del túnel? grep 10.0.0.88 dns.log."
                    ]
                }
            }
        },
        "sec-ransomware-001": {
            "title": "Ransomware por SMB",
            "description": "Un servidor de archivos se comporta mal. Investiga el registro SMB en busca de ransomware: encuentra las extensiones de archivos cifrados, el host infectado, la nota de rescate que dejó, y evalúa cuántos archivos fueron golpeados.",
            "targets": {
                "soc": {
                    "role": "Estación de trabajo de analista SOC"
                }
            },
            "objectives": {
                "view": {
                    "label": "Revisar el registro SMB",
                    "hints": [
                        "cat smb.log"
                    ]
                },
                "ext": {
                    "label": "Encontrar las extensiones de archivos del ransomware",
                    "hints": [
                        "grep .locked smb.log (prueba también .encrypted)."
                    ]
                },
                "host": {
                    "label": "Identificar el host infectado",
                    "hints": [
                        "¿Qué host está escribiendo todos esos archivos? grep win10-victim smb.log."
                    ]
                },
                "note": {
                    "label": "Encontrar la nota de rescate",
                    "hints": [
                        "El ransomware deja una nota: grep DECRYPT smb.log."
                    ]
                },
                "scope": {
                    "label": "Evaluar el alcance del daño",
                    "hints": [
                        "¿Cuántos archivos se escribieron? grep write smb.log (y wc -l)."
                    ]
                }
            }
        },
        "tools-wireshark-001": {
            "title": "Análisis de paquetes con Wireshark / tshark",
            "description": "Una captura de paquetes esconde una historia: un inicio de sesión en la intranet, credenciales en claro y datos saliendo por DNS. Córtala con tshark real: lista los protocolos, sigue el flujo TCP, saca las credenciales en claro y atrapa la exfiltración DNS.",
            "targets": {
                "analyst-ws": {
                    "role": "Estación de analista con capturas precargadas"
                }
            },
            "objectives": {
                "open": {
                    "label": "Abrir la captura y listar sus paquetes",
                    "hints": [
                        "tshark -r capture.pcap",
                        "tshark -r capture.pcap -q -z io,phs para un resumen de protocolos."
                    ]
                },
                "protocols": {
                    "label": "Identificar los protocolos de la captura",
                    "hints": [
                        "La jerarquía de protocolos (-z io,phs) lista cada disector: espera ARP, DNS, TCP, HTTP, TLS, ICMP."
                    ]
                },
                "stream": {
                    "label": "Seguir el flujo TCP del inicio de sesión HTTP",
                    "hints": [
                        "tshark -r capture.pcap -q -z follow,tcp,ascii,0 reensambla el flujo 0."
                    ]
                },
                "creds": {
                    "label": "Encontrar las credenciales en claro",
                    "hints": [
                        "Lee el flujo reensamblado: el cuerpo del POST de inicio de sesión y un encabezado Authorization filtran credenciales."
                    ]
                },
                "exfil": {
                    "label": "Detectar la exfiltración DNS",
                    "hints": [
                        "tshark -r capture.pcap -Y dns: busca el dominio raro con muchas consultas TXT."
                    ]
                },
                "writeup": {
                    "label": "Escribir tus hallazgos",
                    "hints": [
                        "echo tu resumen > findings.txt: mezcla de protocolos, dónde estaban las credenciales, cómo funcionó la exfiltración."
                    ]
                }
            }
        },
        "sec-webapp-001": {
            "title": "Pruebas de aplicación web: SQLi y XSS",
            "description": "Una aplicación de entrenamiento deliberadamente vulnerable (hecha en casa para este laboratorio) corre en loopback dentro de tu contenedor como target.lab:5000. Enumérala, demuestra que el buscador es inyectable, extrae datos con SQLi basada en UNION, demuestra XSS reflejado en el libro de visitas y luego escribe la corrección (consultas parametrizadas, codificación de salida) y confirma que la aplicación solo escucha en loopback.",
            "targets": {
                "target.lab": {
                    "role": "Aplicación de prueba vulnerable"
                }
            },
            "objectives": {
                "enum": {
                    "label": "Enumerar la aplicación",
                    "hints": [
                        "curl http://target.lab:5000/ y luego visita /search y /comment."
                    ]
                },
                "prove-sqli": {
                    "label": "Demostrar que el buscador es inyectable",
                    "hints": [
                        "curl 'http://target.lab:5000/search?q=%27%20OR%20%271%27=%271': que vuelvan todos los usuarios significa inyectable."
                    ]
                },
                "extract": {
                    "label": "Extraer datos con SQLi basada en UNION",
                    "hints": [
                        "La consulta devuelve 4 columnas: ' UNION SELECT 1,sql,2,3 FROM sqlite_master--  revela el esquema."
                    ]
                },
                "xss": {
                    "label": "Demostrar XSS reflejado",
                    "hints": [
                        "curl 'http://target.lab:5000/comment?name=<script>alert(1)</script>': ¿tu carga útil está escapada?"
                    ]
                },
                "fix": {
                    "label": "Proponer la corrección",
                    "hints": [
                        "Escribe FIX.md: consulta parametrizada (db.execute('... WHERE username LIKE ?', (q,))) y html.escape() en la reflexión."
                    ]
                },
                "loopback": {
                    "label": "Verificar que la aplicación solo escucha en loopback",
                    "hints": [
                        "ss -tlnp | grep 5000: la aplicación debe escuchar en 127.0.0.1, nunca en 0.0.0.0."
                    ]
                }
            }
        },
        "sec-gitleaks-001": {
            "title": "Escaneo de secretos con gitleaks",
            "description": "Un desarrollador subió secretos a git: un par de claves AWS en un .env (luego «eliminado»), una clave Stripe y un token Slack en config.py, un token GitHub y una clave privada en el README. Todos son claramente datos falsos de entrenamiento. Escanea el repo con gitleaks real, haz triaje de los hallazgos, purga el historial e instala un hook pre-commit para que nunca vuelva a pasar.",
            "targets": {
                "dev-ws": {
                    "role": "Estación de desarrollador con un repo que filtra"
                }
            },
            "objectives": {
                "scan": {
                    "label": "Ejecutar gitleaks sobre el repo",
                    "hints": [
                        "cd ~/leaky-repo && gitleaks detect --no-git -v"
                    ]
                },
                "triage": {
                    "label": "Identificar los tipos de secretos filtrados",
                    "hints": [
                        "Lee el informe: ¿qué reglas se dispararon? Espera claves AWS, una clave Stripe, un token Slack, un PAT GitHub, una clave privada RSA."
                    ]
                },
                "history": {
                    "label": "Encontrar los secretos escondidos en el historial de git",
                    "hints": [
                        "gitleaks detect -v (consciente de git): el .env «eliminado» sigue en el primer commit."
                    ]
                },
                "remediate": {
                    "label": "Remediar: purgar el historial, rotar",
                    "hints": [
                        "git filter-repo / BFG purga los blobs; luego documenta la regla: los secretos commiteados se ROTAN, no solo se eliminan."
                    ]
                },
                "precommit": {
                    "label": "Agregar un hook pre-commit de gitleaks",
                    "hints": [
                        "Escribe .git/hooks/pre-commit: #!/bin/sh + gitleaks protect --staged -v; chmod +x; pruébalo con un secreto falso."
                    ]
                }
            }
        },
        "net-vlan-001": {
            "title": "VLAN y enrutamiento entre VLAN",
            "description": "Configura una consola Cisco IOS real: crea VLAN en un switch, coloca hosts en ellas, sube un trunk a un router y configura subinterfaces router-on-a-stick para que las dos VLAN puedan hablar. Luego demuéstralo con ping. Topología: PC1(VLAN10) y PC2(VLAN20) - SW1 =trunk= R1.",
            "targets": {
                "SW1": {
                    "role": "Switch de acceso/trunk"
                },
                "R1": {
                    "role": "Router-on-a-stick"
                },
                "PC1": {
                    "role": "Host en VLAN 10"
                },
                "PC2": {
                    "role": "Host en VLAN 20"
                }
            },
            "objectives": {
                "vlans": {
                    "label": "Crear VLAN 10 y VLAN 20 en SW1",
                    "hints": [
                        "enable → configure terminal → vlan 10 → name SALES → exit → vlan 20 → name ENG"
                    ]
                },
                "access-ports": {
                    "label": "Asignar los puertos de acceso de los hosts",
                    "hints": [
                        "interface gi0/1 → switchport mode access → switchport access vlan 10 (Gi0/2 → VLAN 20)"
                    ]
                },
                "trunk": {
                    "label": "Subir el trunk de SW1 al router",
                    "hints": [
                        "interface gi0/24 → switchport mode trunk"
                    ]
                },
                "router-subif": {
                    "label": "Configurar router-on-a-stick en R1",
                    "hints": [
                        "connect R1 → interface gi0/0 → no shutdown → interface gi0/0.10 → encapsulation dot1q 10 → ip address 192.168.10.1 255.255.255.0 (repite .20 para VLAN 20)"
                    ]
                },
                "connectivity": {
                    "label": "Demostrar que PC1 alcanza PC2 entre VLAN",
                    "hints": [
                        "connect PC1 → ping 192.168.20.10"
                    ]
                }
            }
        },
        "py-basics-001": {
            "title": "Fundamentos de scripting en Python",
            "description": "Tus primeras repeticiones de Python en la terminal: imprime un saludo desde una variable, itera con for y range(), escribe un archivo de script real con echo y ejecútalo para contar las líneas de notes.txt. Todo lo que los laboratorios de automatización asumen que ya sabes, enseñado haciendo.",
            "targets": {
                "auto01": {
                    "role": "Tu estación de trabajo Python"
                }
            },
            "objectives": {
                "py-version": {
                    "label": "Verificar que Python está disponible",
                    "hints": [
                        "python3 --version"
                    ]
                },
                "greeting": {
                    "label": "Imprimir un saludo construido desde una variable",
                    "hints": [
                        "python3 -c \"name='ada'; print('hello, ' + name)\""
                    ]
                },
                "loop": {
                    "label": "Iterar con for y range()",
                    "hints": [
                        "python3 -c \"for i in range(3): print('port', i)\""
                    ]
                },
                "write-script": {
                    "label": "Escribir un script que cuente las líneas de notes.txt",
                    "hints": [
                        "echo \"lines = open('notes.txt').read().splitlines()\" > count.py",
                        "luego echo \"print('lines:', len(lines))\" >> count.py (>> agrega al final)"
                    ]
                },
                "run-script": {
                    "label": "Ejecutar tu script",
                    "hints": [
                        "python3 count.py: debería imprimir 5"
                    ]
                }
            }
        },
        "cloud-aws-audit-001": {
            "title": "Auditoría de seguridad en la nube con AWS CLI",
            "description": "Tienes acceso de solo lectura para auditar una cuenta AWS de desarrollo en busca de las configuraciones incorrectas clásicas de la nube. Usa AWS CLI para encontrar un bucket S3 expuesto públicamente, un grupo de seguridad con SSH abierto al mundo, un usuario IAM con AdministratorAccess y una clave de acceso antigua que nunca se rotó.",
            "targets": {
                "globomantics-dev": {
                    "role": "Cuenta AWS bajo auditoría"
                }
            },
            "objectives": {
                "list-buckets": {
                    "label": "Enumerar los buckets S3 de la cuenta",
                    "hints": [
                        "aws s3 ls"
                    ]
                },
                "public-bucket": {
                    "label": "Encontrar el bucket expuesto públicamente",
                    "hints": [
                        "Revisa la ACL de cada bucket: aws s3api get-bucket-acl --bucket <name> — busca el grupo AllUsers."
                    ]
                },
                "open-ssh": {
                    "label": "Encontrar el grupo de seguridad con SSH abierto al mundo",
                    "hints": [
                        "aws ec2 describe-security-groups — ¿qué grupo permite 0.0.0.0/0 en el puerto 22?"
                    ]
                },
                "admin-user": {
                    "label": "Encontrar el usuario IAM con privilegios excesivos",
                    "hints": [
                        "Enumera los usuarios (aws iam list-users) y luego sus políticas: aws iam list-attached-user-policies --user-name <u>."
                    ]
                },
                "stale-key": {
                    "label": "Encontrar la clave de acceso antigua, nunca rotada",
                    "hints": [
                        "aws iam list-access-keys --user-name <u> — revisa CreateDate; una clave tiene más de un año."
                    ]
                }
            }
        },
        "cloud-terraform-001": {
            "title": "Terraform: aprovisionar y asegurar infraestructura",
            "description": "Aprende el flujo de trabajo de Terraform — init, validate, plan — en una configuración AWS inicial, y atrapa el valor inseguro por defecto (SSH abierto a 0.0.0.0/0) con un escaneo tfsec antes de aplicarlo. El entorno aislado no tiene acceso a la API de AWS, así que el flujo se detiene en un plan guardado y revisado: la última puerta humana antes de un apply real. Infraestructura como código, con ojo de seguridad en la nube.",
            "targets": {
                "infra": {
                    "role": "Directorio de trabajo de Terraform"
                }
            },
            "objectives": {
                "review-config": {
                    "label": "Revisar la definición de infraestructura",
                    "hints": [
                        "cat main.tf — nota el aws_security_group y sus reglas ingress."
                    ]
                },
                "init": {
                    "label": "Inicializar el directorio de trabajo",
                    "hints": [
                        "terraform init — descarga el proveedor de AWS."
                    ]
                },
                "scan": {
                    "label": "Atrapar el valor inseguro antes de aplicar",
                    "hints": [
                        "tfsec escanea la configuración estáticamente y marca un problema HIGH (SSH abierto a 0.0.0.0/0)."
                    ]
                },
                "plan": {
                    "label": "Previsualizar el plan de ejecución",
                    "hints": [
                        "terraform plan (después de init) — 3 recursos por agregar."
                    ]
                },
                "apply": {
                    "label": "Bloquear un plan listo para desplegar",
                    "description": "Aquí no hay API de AWS, así que apply se detiene en un plan guardado: el artefacto que un pipeline real entregaría a la etapa apply.",
                    "hints": [
                        "terraform plan -out=tfplan — el plan guardado es el artefacto desplegable.",
                        "terraform show tfplan — lee qué se crearía antes de aprobarlo."
                    ]
                }
            }
        },
        "aws-cli-001": {
            "title": "Fundamentos de AWS CLI",
            "description": "Aprende AWS CLI como lo usan los arquitectos de soluciones: confirma tu identidad, inventaría EC2, lanza una instancia, crea un bucket S3 y sube un archivo, construye una VPC con una subred, inspecciona la salud de los objetivos del balanceador de carga de aplicación, revisa las alarmas de CloudWatch y limpia lo que construiste. Alineado con el examen AWS Solutions Architect Associate (SAA-C03). Todo es simulado.",
            "targets": {
                "aws-account": {
                    "role": "Cuenta AWS 123456789012 (simulada)"
                }
            },
            "objectives": {
                "whoami": {
                    "label": "Probar tu identidad",
                    "description": "Antes de tocar nada, confirma quién eres en esta cuenta AWS.",
                    "hints": [
                        "aws sts get-caller-identity devuelve tu ARN y el id de la cuenta.",
                        "Los arquitectos reales ejecutan esto primero en cada shell nueva: atrapa perfiles equivocados."
                    ]
                },
                "list-instances": {
                    "label": "Inventariar la flota EC2",
                    "description": "Enumera cada instancia EC2 de la cuenta y nota sus estados.",
                    "hints": [
                        "aws ec2 describe-instances muestra todas las instancias, tipos, estados y subredes.",
                        "Una instancia está detenida: las instancias detenidas aún cuestan por EBS, no por cómputo."
                    ]
                },
                "launch-instance": {
                    "label": "Lanzar una instancia EC2",
                    "description": "Lanza una instancia t3.micro en la subred pública.",
                    "hints": [
                        "aws ec2 run-instances --image-id ami-0abc123 --instance-type t3.micro --subnet-id subnet-pub1",
                        "El comando devuelve el nuevo id de instancia: guárdalo, lo necesitarás para la limpieza."
                    ]
                },
                "s3-storage": {
                    "label": "Crear un bucket y subir",
                    "description": "Crea tu propio bucket S3 y sube un archivo a él.",
                    "hints": [
                        "aws s3 mb s3://<your-bucket-name> — los nombres de bucket son globalmente únicos.",
                        "aws s3 cp notes.txt s3://<your-bucket-name> sube; aws s3 ls s3://<name> enumera objetos."
                    ]
                },
                "vpc-network": {
                    "label": "Construir una VPC con una subred",
                    "description": "Crea una VPC y luego recorta una subred de ella: la base de cada red AWS.",
                    "hints": [
                        "aws ec2 create-vpc --cidr-block 10.1.0.0/16 devuelve un id vpc-.",
                        "aws ec2 create-subnet --vpc-id <vpc-id> --cidr-block 10.1.1.0/24 pone una subred dentro."
                    ]
                },
                "alb-health": {
                    "label": "Inspeccionar el balanceador de carga",
                    "description": "Encuentra el balanceador de carga de aplicación y verifica que sus objetivos estén sanos.",
                    "hints": [
                        "aws elbv2 describe-load-balancers muestra el ALB y su nombre DNS.",
                        "aws elbv2 describe-target-groups da el ARN del grupo de objetivos.",
                        "aws elbv2 describe-target-health --target-group-arn <arn> — ambos objetivos deberían estar sanos."
                    ]
                },
                "cloudwatch-alarms": {
                    "label": "Revisar alarmas de CloudWatch",
                    "description": "Enumera las alarmas de CloudWatch e identifica cuál necesita atención.",
                    "hints": [
                        "aws cloudwatch describe-alarms muestra cada alarma y su estado.",
                        "Una alarma está en estado ALARM: en producción eso llamaría a alguien."
                    ]
                },
                "cleanup": {
                    "label": "Limpiar lo que construiste",
                    "description": "Termina la instancia que lanzaste. Los arquitectos limpian: los recursos en ejecución cuestan dinero.",
                    "hints": [
                        "aws ec2 terminate-instances --instance-ids <your-instance-id>",
                        "aws ec2 describe-instances después debería mostrarla como terminada."
                    ]
                }
            }
        },
        "aws-iam-001": {
            "title": "Políticas IAM y privilegio mínimo",
            "description": "Trabaja en el banco de políticas IAM: lee los usuarios, roles y políticas de la cuenta, prueba lo que permiten con el simulador de políticas, encuentra el rol de despliegue con privilegios excesivos, reescribe su política a privilegio mínimo, bloquea su política de confianza, limita a un usuario con un límite de permisos y verifica todo con el simulador. Alineado con SCS-C03 (IAM es el 20 % del examen).",
            "targets": {
                "iam-workbench": {
                    "role": "Banco simulado de políticas IAM"
                }
            },
            "objectives": {
                "list-identities": {
                    "label": "Inventariar los usuarios y roles IAM",
                    "description": "Mira quién existe en la cuenta antes de tocar cualquier política.",
                    "hints": [
                        "iam list-users muestra usuarios, políticas adjuntas y límites.",
                        "iam list-roles muestra los dos roles y sus políticas."
                    ]
                },
                "read-policies": {
                    "label": "Leer los documentos de políticas administradas",
                    "description": "Lee el JSON de al menos tres políticas administradas: las políticas son código, léelas.",
                    "hints": [
                        "iam get-policy <name> imprime el documento completo.",
                        "Compara DevS3Scoped (acotada) con PowerUserFlawed (sospechosa)."
                    ]
                },
                "simulate-allow": {
                    "label": "Simular: confirmar que dev puede leer el bucket",
                    "description": "Usa el simulador de políticas para probar una ruta de acceso legítima.",
                    "hints": [
                        "iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv",
                        "El simulador muestra ALLOW/DENY y exactamente qué declaración coincidió."
                    ]
                },
                "find-flaw": {
                    "label": "Encontrar la política con privilegios excesivos",
                    "description": "Un rol puede hacer mucho más de lo que su trabajo necesita. Pruébalo con el simulador.",
                    "hints": [
                        "¿Qué rol usaría un trabajo de despliegue? Revisa primero el JSON de su política adjunta.",
                        "iam simulate role/DeployRole iam:CreateUser * — un rol de despliegue nunca debería permitir eso."
                    ]
                },
                "fix-policy": {
                    "label": "Reescribir la política defectuosa (privilegio mínimo)",
                    "description": "Reemplaza el comodín de PowerUserFlawed con las acciones de despliegue acotadas que el rol necesita.",
                    "hints": [
                        "iam put-policy PowerUserFlawed '<json>' — mantén acciones de despliegue (ec2, s3 acotado), elimina \"*\" e iam:*.",
                        "Las acciones de escritura deben apuntar a recursos específicos, no a \"*\". Las acciones de lectura pueden seguir amplias."
                    ]
                },
                "fix-trust": {
                    "label": "Bloquear la política de confianza del rol",
                    "description": "La política de confianza de DeployRole permite que cualquier cuenta AWS lo asuma. Acótala a un principal con condiciones.",
                    "hints": [
                        "iam set-trust-policy DeployRole '<json>' con Principal AWS = un ARN de rol específico.",
                        "Agrega una Condition (por ejemplo Bool aws:MultiFactorAuthPresent true) como tiene AnalyticsRole."
                    ]
                },
                "set-boundary": {
                    "label": "Limitar al usuario dev con un límite de permisos",
                    "description": "Los límites fijan los permisos máximos: defensa en profundidad sobre las políticas de identidad.",
                    "hints": [
                        "iam set-boundary --user dev --policy <name> — elige una política que limite a dev sensatamente.",
                        "Vuelve a ejecutar el simulador después: incluso un Allow puede ser denegado por el límite."
                    ]
                },
                "verify": {
                    "label": "Verificar privilegio mínimo con el simulador",
                    "description": "Prueba el estado final: el acceso legítimo funciona, la escalación se deniega.",
                    "hints": [
                        "iam simulate user/dev s3:GetObject arn:aws:s3:::dev-bucket/report.csv → ALLOW",
                        "iam simulate user/dev iam:CreateUser * → DENY"
                    ]
                }
            }
        }
    }
}
