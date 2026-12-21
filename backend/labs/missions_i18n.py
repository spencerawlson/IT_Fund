"""FR/ES overlay for backend mission definitions (2026-12-19).

Spencer chose French and the CISSP decision-board missions served their
whole body in English: the mission API had no language parameter at all.
This is the mission analogue of labs/i18n.py — server-side overlay keyed
by stable mission/objective/evidence/decision/option ids, so progress
never forks by language and premium mission text never enters the public
bundle.

All-or-nothing per mission: title, callsign, every briefing line, both
debriefs, every mission objective label + hints, and (decision boards)
every evidence title/body and decision prompt/option must be present, or
the mission serves English whole and reports translations_pending.
Commands/code stay English. French is fr-FR (vous), Spanish tú, matching
src/data/missionsI18n.js. Lab objectives inside a lab mission are
localized by the lab overlay (labs/i18n.py), not here.
"""
from __future__ import annotations

MISSION_LANGS = ("fr", "es")

MISSION_I18N = {
    "fr": {
        "op-broken-shield": {
            "title": "Opération Bouclier brisé",
            "callsign": "OPÉRATION BOUCLIER BRISÉ",
            "briefing": [
                "Orion Technologies — trafic non autorisé détecté entre deux segments de réseau. Des ressources sensibles sont peut-être exposées.",
                "Enquêtez sur la topologie, inspectez les politiques du pare-feu et trouvez le chemin non autorisé.",
                "Corrigez la configuration avec le moindre privilège — bloquez l'intrus, gardez le trafic légitime en circulation — puis documentez l'incident et déposez votre rapport.",
                "Vérifiez où vous en êtes dans la console de mission ci-dessous : lancez `objectives` pour la liste, `progress` pour le compte, et `hint` quand vous êtes bloqué. Le terminal est le seul endroit où votre progression s'affiche — après avoir modifié le pare-feu, lancez `check` pour revalider d'abord.",
            ],
            "debrief_win": "Mission terminée, Agent. Le chemin non autorisé est fermé, le trafic légitime circule, et votre rapport est déposé. C'est le moindre privilège en pratique — refuser par défaut, autoriser explicitement seulement ce qui est requis.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — le réseau n'est sécurisé que lorsque l'invité est bloqué et que les hôtes de confiance passent toujours.",
            "objectives": {
                "topology": {"label": "Examiner la topologie du réseau", "hints": ["Ouvrez la vue SOC et cliquez sur chaque appareil : R1, PC1, GUEST, SRV"]},
                "firewall-inspect": {"label": "Inspecter les politiques du pare-feu", "hints": ["Ouvrez la console du pare-feu et passez les règles actuelles en revue — une ACL vide, c'est l'incident"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, le chemin non autorisé et la correction que vous avez appliquée"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
        },
        "op-packet-flood": {
            "title": "Opération Inondation de paquets",
            "callsign": "OPÉRATION INONDATION DE PAQUETS",
            "briefing": [
                "Orion Technologies — l'intranet répond à peine et le lien est saturé. Les utilisateurs signalent un réseau qui rampe, et personne ne sait encore pourquoi.",
                "Enquêtez sur le segment de réseau : capturez le trafic avec Wireshark ou tcpdump, et trouvez quel hôte l'inonde — et quel type d'inondation c'est.",
                "Une fois la source connue, corrigez la configuration pour arrêter l'inondation à sa source et garder le trafic légitime en circulation — puis documentez l'incident et déposez votre rapport.",
                "Vérifiez où vous en êtes dans la console de mission ci-dessous : lancez `objectives` pour la liste, `progress` pour le compte, et `hint` quand vous êtes bloqué. Le terminal est le seul endroit où votre progression s'affiche — après la capture, lancez `check` pour revalider d'abord.",
            ],
            "debrief_win": "Mission terminée, Agent. L'inondation est retracée jusqu'à sa source, le réseau respire de nouveau, et votre rapport est déposé. C'est le dépannage en pratique — identifier, théoriser, tester, puis documenter.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — l'inondation n'est trouvée que lorsque vous pouvez nommer l'hôte et le type d'inondation.",
            "objectives": {
                "flood-source": {"label": "Nommer l'hôte qui inonde et le type d'inondation", "hints": [
                    "Comptez les paquets par source : tshark -r flood.pcap -T fields -e ip.src | sort | uniq -c | sort -n",
                    "Une fois la source trouvée, regardez ce que ses paquets sont vraiment — drapeaux, ports, et si une poignée de main se termine",
                ]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, l'hôte qui inonde et le type d'inondation, et la correction que vous avez appliquée"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
        },
        "op-access-after-transfer": {
            "title": "Accès après la mutation",
            "callsign": "ACCÈS APRÈS LA MUTATION",
            "briefing": [
                "Orion Technologies — une mutation interne a eu lieu la semaine dernière, et la revue des accès vient de signaler ce qui l'a accompagnée.",
                "Examinez les preuves : le ticket de mutation, le rapport des droits et le journal des approbations. Décidez ensuite du sort des accès hérités, du nouveau rôle et des approbations déjà faites.",
                "Corrigez les accès avec le moindre privilège et la séparation des tâches — gardez le travail légitime en circulation — puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. Les approbations héritées ont disparu, le nouveau rôle ne contient que ce que son propriétaire a approuvé, et les approbations faites pendant l'écart sont comptabilisées. C'est le cycle de vie des identités en pratique — une mutation retire les accès de l'ancien poste avant d'ajouter ceux du nouveau.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — les accès ne sont corrects que lorsque l'ancien rôle est retiré, le nouveau est approuvé par son propriétaire, et l'écart est examiné.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "transfer-ticket": {"title": "Ticket de mutation", "body": "Maya R. est passée de la Paie aux Ventes lundi. Le ticket dit : « Ajouter le rôle d'approbation des remises des Ventes. » Rien sur le ticket ne retire son rôle d'approbation des paiements de la Paie, et aucun propriétaire de données n'a signé l'un ou l'autre côté du changement."},
                    "entitlement-report": {"title": "Rapport des droits", "body": "Maya détient actuellement À LA FOIS l'approbation des paiements de la paie et l'approbation des remises des ventes. Chaque rôle seul est légitime pour son équipe ; ensemble, ils permettent à une seule personne d'approuver une vente à prix réduit et d'approuver le paiement qui la règle."},
                    "approval-log": {"title": "Journal des approbations", "body": "Depuis la mutation, Maya a approuvé deux paiements de paie et une remise de vente. Les trois ressemblent à des opérations ordinaires, mais toutes ont été approuvées avec une combinaison de droits qu'elle n'aurait jamais dû détenir en même temps."},
                    "manager-note": {"title": "Note du manager", "body": "Le nouveau manager de Maya écrit : « Elle est de confiance et débordée — peut-on laisser les deux rôles jusqu'à la revue annuelle ? Les Ventes ont besoin de ses approbations de remises cette semaine. »"},
                },
                "decisions": {
                    "inherited-access": {"prompt": "Qu'arrive-t-il aux droits d'approbation des paiements de paie de Maya ?", "options": {
                        "keep-until-review": "Les laisser jusqu'à la revue annuelle des accès ; elle est de confiance",
                        "remove-now": "Les retirer maintenant — la mutation a mis fin aux accès de ce poste",
                        "manager-countersign": "Les conserver, mais exiger que son manager contresigne chaque approbation",
                    }},
                    "new-role": {"prompt": "Comment gérer son accès d'approbation des remises des Ventes ?", "options": {
                        "owner-approve-recertify": "Faire approuver par le propriétaire des données des Ventes seulement ce dont le rôle a besoin, puis recertifier ses droits",
                        "ticket-is-enough": "Le ticket de mutation l'a déjà accordé, rien de plus n'est nécessaire",
                        "remove-sales": "Retirer aussi le rôle des Ventes, puisque le ticket était défectueux",
                    }},
                    "gap-approvals": {"prompt": "Et les trois approbations que Maya a faites en détenant les deux rôles ?", "options": {
                        "ignore-ordinary": "Les ignorer — elles ressemblent à des opérations ordinaires",
                        "accuse-fraud": "Les traiter comme une fraude et suspendre Maya immédiatement",
                        "independent-review": "Les faire examiner de façon indépendante et documenter le résultat",
                    }},
                },
            },
        },
        "op-restore-before-signoff": {
            "title": "Restaurer avant de signer",
            "callsign": "RESTAURER AVANT DE SIGNER",
            "briefing": [
                "Orion Technologies — le tableau de bord des sauvegardes est au vert depuis 90 jours, et le comité d'audit veut une signature affirmant que les objectifs de reprise sont atteints.",
                "Examinez les preuves : le rapport de sauvegarde, l'historique des restaurations, les objectifs de reprise et le journal des changements. Décidez ensuite quelle preuve suffit, comment tester en sécurité, et ce que la signature peut honnêtement affirmer.",
                "Vérifiez avant d'assurer — une tâche au vert n'est pas un système restauré — puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. La reprise est prouvée par une restauration, pas par un tableau de bord : intégrité vérifiée, application de retour, RTO et RPO mesurés par rapport aux objectifs. C'est l'évaluation en pratique — les preuves d'abord, la signature ensuite.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — personne ne signe une reprise qui n'a jamais été restaurée.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "backup-report": {"title": "Rapport de sauvegarde", "body": "Chaque sauvegarde nocturne a réussi depuis 90 jours. Les journaux confirment que les données ont été écrites ; rien dans le rapport ne les relit ni ne vérifie leur intégrité."},
                    "restore-history": {"title": "Historique des restaurations", "body": "Aucune restauration du système de commandes n'a jamais été testée. La dernière restauration d'un système quelconque était un seul fichier, il y a deux ans, par un ingénieur depuis parti."},
                    "recovery-objectives": {"title": "Objectifs de reprise", "body": "L'entreprise exige le retour du système de commandes en 4 heures (RTO) avec au plus 24 heures de perte de données (RPO). Personne n'a mesuré combien de temps prend réellement une restauration complète."},
                    "change-log": {"title": "Journal des changements", "body": "Il y a six semaines, l'agent de sauvegarde a été mis à jour et les clés de chiffrement ont été renouvelées. Les sauvegardes depuis utilisent les nouvelles clés ; savoir si le chemin de restauration possède les bonnes clés n'a pas été testé."},
                },
                "decisions": {
                    "signoff-now": {"prompt": "Le comité veut la signature aujourd'hui. Que faites-vous ?", "options": {
                        "sign-green": "Signer — 90 jours de tâches au vert, c'est une preuve objective",
                        "sign-footnote": "Signer avec une note indiquant que les restaurations ne sont pas testées",
                        "decline-until-restore": "Refuser jusqu'à ce qu'un test de restauration prouve la reprise",
                    }},
                    "test-method": {"prompt": "Comment tester la reprise ?", "options": {
                        "isolated-restore": "Restaurer dans un environnement isolé ; vérifier l'intégrité, la reprise de l'application et les RTO/RPO réels",
                        "production-failover": "Basculer la production ce soir pour le prouver en conditions réelles",
                        "read-logs": "Relire attentivement les journaux de sauvegarde et les déposer comme preuve",
                    }},
                    "after-test": {"prompt": "La restauration isolée fonctionne mais prend 6 heures, au-delà du RTO de 4 heures. Qu'est-ce qui va dans le rapport ?", "options": {
                        "round-down": "Déclarer le RTO atteint — 6 heures, c'est assez proche",
                        "honest-gap": "Déclarer l'écart honnêtement, avec un plan de correction et une date de nouveau test",
                        "hide-result": "Omettre le temps ; la restauration a réussi, c'est ce qui compte",
                    }},
                },
            },
        },
        "op-risk-accepted-in-silence": {
            "title": "Risque accepté en silence",
            "callsign": "RISQUE ACCEPTÉ EN SILENCE",
            "briefing": [
                "Orion Technologies — une exception de sécurité pour le portail client a expiré il y a quatre mois, et le portail fonctionne toujours selon les termes de l'exception.",
                "Examinez les preuves : l'exception expirée, l'évaluation des risques, l'échéance commerciale et la politique. Décidez ensuite qui peut accepter ce risque, ce qui protège les clients entre-temps, et ce qui est signalé.",
                "Personne ne peut accepter un risque qui ne lui appartient pas — mettez la décision chez son propriétaire, protégez l'entreprise pendant qu'elle décide, puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. L'exception expirée est remontée au propriétaire du risque, les clients sont protégés par des contrôles provisoires avec une expiration ferme, et la décision est consignée. C'est la gestion des risques en pratique — la sécurité conseille, le propriétaire métier accepte.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — une exception expirée que personne n'a réapprouvée, c'est un risque accepté en silence.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "expired-exception": {"title": "Exception expirée", "body": "Le portail avait le droit de sauter l'authentification multifacteur pour les anciens clients pendant 90 jours, le temps d'une migration. L'exception a expiré il y a quatre mois ; la migration a calé et personne ne l'a renouvelée ni révoquée."},
                    "risk-assessment": {"title": "Évaluation des risques", "body": "Les attaques par bourrage d'identifiants contre le portail ont triplé. Une compromission des anciens comptes exposerait des données personnelles, déclencherait une notification au régulateur et coûterait bien plus que la migration que l'exception devait permettre."},
                    "business-deadline": {"title": "Échéance commerciale", "body": "Le propriétaire métier du portail dit qu'imposer la MFA maintenant bloquerait les anciens clients pendant le trimestre le plus chargé et demande à la sécurité de « simplement la prolonger en silence » jusqu'en janvier."},
                    "policy": {"title": "Politique", "body": "Politique : les exceptions exigent un propriétaire du risque nommé, des contrôles compensatoires et une date d'expiration. Seul le propriétaire métier de l'actif peut accepter un risque résiduel au-delà du seuil d'appétit ; la sécurité recommande, elle n'accepte pas."},
                },
                "decisions": {
                    "who-accepts": {"prompt": "L'exception est expirée et le risque dépasse l'appétit. Qui décide de la suite ?", "options": {
                        "security-extends": "La sécurité la prolonge en silence, comme le propriétaire métier l'a demandé",
                        "owner-decides": "Remonter au propriétaire métier du risque pour accepter, atténuer ou arrêter, au dossier",
                        "nobody-decides": "La laisser courir ; une exception expirée ne change rien en pratique",
                    }},
                    "meanwhile": {"prompt": "Pendant que cette décision se prend, qu'est-ce qui protège les anciens clients ?", "options": {
                        "wait-unprotected": "Rien de nouveau — des contrôles agaceraient les clients ce trimestre",
                        "force-mfa-tonight": "Imposer la MFA ce soir sans préavis, peu importe qui est bloqué",
                        "interim-controls": "Ajouter limitation de débit, filtrage des mots de passe compromis et surveillance, avec une expiration datée",
                    }},
                    "reporting": {"prompt": "Qu'est-ce qui va dans le registre des risques et le rapport à la direction ?", "options": {
                        "record-it": "L'exception expirée, l'impact évalué, la décision du propriétaire et l'expiration",
                        "omit-expiry": "Qu'une exception existe, sans mentionner qu'elle a expiré",
                        "blame-migration": "Que l'équipe de migration a manqué sa date, et rien sur le risque",
                    }},
                },
            },
        },
        "op-unlabelled-drive": {
            "title": "Le disque sans étiquette",
            "callsign": "LE DISQUE SANS ÉTIQUETTE",
            "briefing": [
                "Orion Technologies — pendant un tri de bureau, un disque amovible sans étiquette a été trouvé dans un tiroir, et personne ne sait à qui il est ni ce qu'il contient.",
                "Examinez les preuves : le disque, la politique de classification, l'avis de conservation légale et les options d'élimination. Décidez ensuite comment il est manipulé, qui classe son contenu, et s'il peut être détruit.",
                "Des données inconnues sont traitées comme sensibles jusqu'à ce que leur propriétaire dise le contraire — sécurisez-les, classez-les, respectez la conservation, puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. Le disque est en quarantaine avec sa chaîne de possession intacte, son contenu est classé par son propriétaire, et la conservation légale est respectée. C'est la sécurité des actifs en pratique — on ne peut ni protéger, ni conserver, ni détruire ce qu'on n'a pas identifié.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — un disque sans étiquette est sensible jusqu'à ce que son propriétaire prouve le contraire.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "the-drive": {"title": "Le disque", "body": "Un disque amovible de 2 To, sans étiquette d'actif, trouvé dans le bureau d'un ancien employé. Un post-it dessus dit seulement « sauvegardes — ne pas perdre ». Il n'a encore été branché à rien."},
                    "classification-policy": {"title": "Politique de classification", "body": "Politique : les supports sans étiquette sont traités comme Confidentiels jusqu'à ce que le propriétaire des données les classe. Seul le propriétaire des données peut abaisser une classification ; l'informatique et la sécurité manipulent et protègent, ils ne possèdent pas les données."},
                    "legal-hold": {"title": "Avis de conservation légale", "body": "Le service juridique a une conservation sur les dossiers de ce département couvrant les trois dernières années pour un litige en cours. Les dossiers conservés doivent être préservés inchangés, quoi que dise le calendrier de rétention."},
                    "disposal-options": {"title": "Options d'élimination", "body": "L'entrepreneur du tri offre de déchiqueter le disque aujourd'hui avec un certificat. Un stockage sécurisé dans le coffre à supports est disponible, et une image forensique peut être faite sans altérer l'original."},
                },
                "decisions": {
                    "first-move": {"prompt": "Qu'arrive-t-il au disque en premier ?", "options": {
                        "plug-in": "Le brancher à un poste de travail pour voir ce qu'il contient",
                        "quarantine": "Le mettre en quarantaine sans l'ouvrir, consigner la chaîne de possession, le ranger dans le coffre à supports",
                        "hand-back": "Le donner à l'entrepreneur du tri avec le reste du bureau",
                    }},
                    "classify": {"prompt": "Qui décide de la sensibilité du contenu ?", "options": {
                        "it-decides": "L'informatique, après avoir parcouru les dossiers pour juger par elle-même",
                        "finder-decides": "Celui qui l'a trouvé — la possession implique la propriété",
                        "owner-classifies": "Le propriétaire des données, avec une image forensique examinée dans des conditions contrôlées",
                    }},
                    "destroy-or-keep": {"prompt": "Le contenu tombe sous la conservation légale. L'entrepreneur attend. Que faites-vous ?", "options": {
                        "preserve-hold": "Le préserver inchangé en stockage sécurisé jusqu'à ce que le juridique lève la conservation",
                        "shred-now": "Le déchiqueter aujourd'hui — la destruction est la fin la plus sûre pour des données inconnues",
                        "wipe-reuse": "L'effacer et le remettre dans le parc de supports de réserve pour réutilisation",
                    }},
                },
            },
        },
        "op-shared-key": {
            "title": "Une clé, toutes les portes",
            "callsign": "UNE CLÉ, TOUTES LES PORTES",
            "briefing": [
                "Orion Technologies — une revue de conception vient de découvrir qu'une seule clé de chiffrement protège les données clients en production, en préproduction et en développement.",
                "Examinez les preuves : l'inventaire des clés, la liste d'accès des développeurs, la norme d'architecture et le comportement en cas d'échec. Décidez ensuite comment la clé est remplacée, comment les environnements sont séparés, et comment le système doit échouer.",
                "Une clé que tout le monde peut atteindre ne protège rien — séparez les environnements, gardez les clés, échouez en sécurité, puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. La production a sa propre clé gardée, le développement ne peut plus ouvrir les données de production, et le système échoue fermé plutôt qu'ouvert. C'est l'architecture de sécurité en pratique — séparation et échec en sécurité, dès la conception.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — une clé partagée signifie que chaque environnement n'est sûr qu'au niveau du plus faible.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "key-inventory": {"title": "Inventaire des clés", "body": "Une seule clé AES, créée il y a trois ans, chiffre les dossiers clients en production et les copies rafraîchies en préproduction et en développement. Elle se trouve dans un fichier de configuration du dépôt de déploiement."},
                    "developer-access": {"title": "Accès des développeurs", "body": "Chaque développeur peut lire le dépôt de déploiement, donc chaque développeur détient effectivement la clé de production. Deux contractuels partis l'an dernier avaient le même accès."},
                    "architecture-standard": {"title": "Norme d'architecture", "body": "Norme : des clés séparées par environnement, les clés de production dans un KMS/HSM géré avec accès audité, rotation lors des changements de personnel, et aucune donnée ni clé de production en développement."},
                    "failure-behaviour": {"title": "Comportement en cas d'échec", "body": "Quand le service de clés est injoignable, l'application stocke actuellement les nouveaux dossiers non chiffrés pour que « les écritures n'échouent jamais ». Personne ne se souvient d'avoir approuvé ce repli."},
                },
                "decisions": {
                    "replace-key": {"prompt": "Comment traiter la clé partagée ?", "options": {
                        "hide-file": "Déplacer le fichier de configuration dans un dossier moins évident du dépôt",
                        "rotate-per-env": "Passer à des clés séparées par environnement dans le KMS et rechiffrer les données de production",
                        "keep-key": "La garder — AES est fort, donc la clé elle-même n'est pas le problème",
                    }},
                    "dev-data": {"prompt": "Le développement a toujours besoin de données réalistes pour tester. Qu'obtient-il ?", "options": {
                        "masked-data": "Des données masquées ou synthétiques sous une clé réservée au développement",
                        "prod-copy": "Une copie fraîche de production, puisque les développeurs avaient déjà la clé",
                        "no-data": "Aucune donnée — les tests s'arrêtent jusqu'à ce que la production soit sûre",
                    }},
                    "fail-mode": {"prompt": "Le service de clés est injoignable à 2 h du matin. Que doit faire l'application ?", "options": {
                        "store-plain": "Stocker les dossiers non chiffrés et les chiffrer plus tard, comme aujourd'hui",
                        "drop-writes": "Accepter les écritures et les jeter en silence jusqu'au retour des clés",
                        "fail-closed": "Échouer fermé : refuser ou mettre les écritures en file, alerter, ne jamais stocker en clair",
                    }},
                },
            },
        },
        "op-alert-that-waited": {
            "title": "L'alerte qui a attendu",
            "callsign": "L'ALERTE QUI A ATTENDU",
            "briefing": [
                "Orion Technologies — un serveur émet des signaux vers une adresse externe inconnue depuis deux jours, et l'alerte est restée non assignée dans la file tout ce temps.",
                "Examinez les preuves : l'alerte, le rôle du serveur, le portrait des preuves et le plan de réponse. Décidez ensuite comment le contenir, quoi préserver, et comment il revient en service.",
                "Contenez d'abord, préservez les preuves, éradiquez la cause — dans cet ordre — puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. Le serveur a été contenu sans détruire les preuves, la cause a été éradiquée avant la reprise, et le retard de deux jours est corrigé dans la file, pas seulement dans le rapport. C'est les opérations de sécurité en pratique — l'ordre compte.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — confinement, preuves et éradication ont chacun leur place dans l'ordre.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "the-alert": {"title": "L'alerte", "body": "Le SIEM a signalé des signaux sortants réguliers d'un serveur de fichiers vers une adresse externe non reconnue il y a 48 heures. L'alerte était de faible gravité, non assignée, et personne ne l'a regardée jusqu'à ce qu'un utilisateur se plaigne que le serveur était lent."},
                    "server-role": {"title": "Rôle du serveur", "body": "Le serveur héberge les partages du département et est joignable depuis chaque poste de travail. Il n'est pas exposé à Internet, mais il peut initier des connexions sortantes, ce qui est la façon dont les signaux partent."},
                    "evidence-picture": {"title": "Portrait des preuves", "body": "La mémoire contient le processus de signal en cours et ses clés ; le disque contient des journaux qui tournent en 24 heures. Débrancher détruit les preuves en mémoire. Le juridique pourrait exiger une chaîne de possession défendable."},
                    "response-plan": {"title": "Plan de réponse", "body": "Le plan de réponse aux incidents : contenir, préserver d'abord les preuves volatiles, éradiquer, reprendre depuis un support sain connu, puis les leçons apprises. Il exige aussi d'aviser le gestionnaire d'incident pour toute compromission confirmée."},
                },
                "decisions": {
                    "contain": {"prompt": "Le signal fonctionne toujours. Quel est le premier geste ?", "options": {
                        "pull-plug": "Débrancher l'alimentation immédiatement — l'arrêt le plus rapide",
                        "isolate-preserve": "L'isoler du réseau, le garder sous tension, capturer mémoire et journaux",
                        "watch-week": "L'observer une semaine de plus pour apprendre les habitudes de l'attaquant",
                    }},
                    "notify": {"prompt": "Qui est avisé, et quand ?", "options": {
                        "quiet-fix": "Personne pour l'instant — le corriger en silence et le mentionner dans le rapport mensuel",
                        "all-staff": "Tout le personnel immédiatement, avec le nom du serveur et l'adresse externe",
                        "incident-manager": "Le gestionnaire d'incident maintenant, selon le plan ; avis plus large à mesure que les faits se confirment",
                    }},
                    "return-to-service": {"prompt": "Le processus de signal est tué. Comment le serveur revient-il en service ?", "options": {
                        "rebuild-known-good": "Le reconstruire depuis un support sain connu, corriger le point d'entrée, surveiller avant le retour complet",
                        "reconnect-now": "Le reconnecter — le processus malveillant est mort, donc il est propre",
                        "delete-process": "Supprimer le fichier du signal et laisser tout le reste tel quel",
                    }},
                },
            },
        },
        "op-release-under-pressure": {
            "title": "Livraison sous pression",
            "callsign": "LIVRAISON SOUS PRESSION",
            "briefing": [
                "Orion Technologies — quelques heures avant un lancement marketing, un scanner a signalé une faille critique, activement exploitée, dans une bibliothèque dont dépend le portail client.",
                "Examinez les preuves : le rapport du scanner, l'échéance du lancement, le processus de changement et le portrait des tests. Décidez ensuite comment la correction est livrée, quels contrôles elle passe encore, et ce qui se passe après le lancement.",
                "La pression n'est pas un processus — corrigez par le changement d'urgence, gardez les portes de sécurité, puis documentez l'incident et déposez votre rapport.",
                "Cette mission se joue sur le tableau de décisions ci-dessous, pas dans un terminal de labo : examinez d'abord chaque carte de preuve, puis prenez chaque décision. Vos objectifs sont listés sur le tableau.",
            ],
            "debrief_win": "Mission terminée, Agent. La bibliothèque exploitée a été corrigée par le changement d'urgence, la correction a quand même passé la revue et les tests, et le pipeline attrape maintenant la prochaine plus tôt. C'est la sécurité logicielle en pratique — la vitesse, portes intactes.",
            "debrief_fail": "La mission n'est pas encore terminée, Agent. Passez en revue les objectifs ouverts — une échéance de lancement ne corrige pas une faille exploitée connue.",
            "objectives": {
                "evidence": {"label": "Examiner chaque carte de preuve", "hints": ["Ouvrez chaque carte de preuve avant de décider — les décisions se débloquent une fois les preuves complètes"]},
                "decisions": {"label": "Prendre chaque décision correctement", "hints": ["Relisez les preuves : la bonne décision protège l'entreprise sans conserver un accès ou une assurance que personne n'a vérifiés"]},
                "document": {"label": "Documenter l'incident", "hints": ["Écrivez ce qui s'est passé, la cause racine et la correction que vous avez choisie"]},
                "report": {"label": "Soumettre le rapport de mission", "hints": ["Déposez le rapport une fois que tous les autres objectifs passent"]},
            },
            "board": {
                "evidence": {
                    "scanner-report": {"title": "Rapport du scanner", "body": "Une dépendance du portail a une faille critique d'exécution de code à distance avec un exploit public, déjà utilisée contre d'autres entreprises. Une version corrigée existe ; la mise à niveau est un changement de version d'une ligne plus des tests de régression."},
                    "launch-deadline": {"title": "Échéance du lancement", "body": "Le marketing lance une campagne dans six heures qui amènera un trafic lourd au portail. Le gestionnaire de produit demande de livrer le lancement d'abord et de corriger au prochain sprint."},
                    "change-process": {"title": "Processus de changement", "body": "Les changements normaux exigent deux approbations et une fenêtre de maintenance. Une voie de changement d'urgence existe pour les corrections de sécurité : un approbateur, des tests accélérés, une revue rétrospective sous deux jours."},
                    "test-picture": {"title": "Portrait des tests", "body": "Les tests unitaires et de régression automatisés tournent en 20 minutes. La revue de code et l'analyse statique sont des portes du pipeline ; la version corrigée de la bibliothèque passe les deux dans une branche d'essai."},
                },
                "decisions": {
                    "ship-or-patch": {"prompt": "Lancement dans six heures, faille exploitée en production. Qu'est-ce qui est livré ?", "options": {
                        "launch-first": "Le lancement d'abord ; corriger au prochain sprint comme le gestionnaire de produit l'a demandé",
                        "emergency-patch": "La correction d'abord, par le changement d'urgence, puis le lancement sur la version corrigée",
                        "hide-version": "Le lancement, avec la bannière de version de la bibliothèque cachée aux scanners",
                    }},
                    "gates": {"prompt": "Quels contrôles la correction d'urgence passe-t-elle encore avant la livraison ?", "options": {
                        "skip-all": "Aucun — urgence veut dire directement en production, sans revue",
                        "manual-click": "Un rapide parcours manuel par celui qui a écrit le changement",
                        "keep-gates": "Revue de code, analyse statique et suite de régression automatisée",
                    }},
                    "after-launch": {"prompt": "Le lancement réussit sur la version corrigée. Que se passe-t-il ensuite ?", "options": {
                        "retrospective": "Revue rétrospective, scan des dépendances dans le pipeline, alertes sur les nouvelles failles critiques",
                        "forget-it": "Rien — la faille est corrigée, donc l'incident est terminé",
                        "ban-libraries": "Interdire les bibliothèques tierces pour que cela ne se reproduise jamais",
                    }},
                },
            },
        },
    },
    "es": {
        "op-broken-shield": {
            "title": "Operación Escudo roto",
            "callsign": "OPERACIÓN ESCUDO ROTO",
            "briefing": [
                "Orion Technologies: tráfico no autorizado detectado entre dos segmentos de red. Los recursos sensibles pueden estar expuestos.",
                "Investiga la topología, inspecciona las políticas del firewall y encuentra la ruta no autorizada.",
                "Corrige la configuración con privilegio mínimo: bloquea al intruso, mantén fluyendo el tráfico legítimo, y luego documenta el incidente y presenta tu informe.",
                "Revisa dónde estás en la consola de la misión abajo: ejecuta `objectives` para la lista, `progress` para el conteo y `hint` cuando estés atascado. La terminal es el único lugar donde se muestra tu progreso; después de cambiar el firewall, ejecuta `check` para revalidar primero.",
            ],
            "debrief_win": "Misión completada, Agente. La ruta no autorizada está cerrada, el tráfico legítimo fluye y tu informe está presentado. Eso es el privilegio mínimo en la práctica: denegar por defecto, permitir explícitamente solo lo requerido.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: la red solo está segura cuando el invitado está bloqueado y los hosts de confianza siguen pasando.",
            "objectives": {
                "topology": {"label": "Examinar la topología de la red", "hints": ["Abre la vista SOC y haz clic en cada dispositivo: R1, PC1, GUEST, SRV"]},
                "firewall-inspect": {"label": "Inspeccionar las políticas del firewall", "hints": ["Abre la consola del firewall y revisa las reglas actuales: una ACL vacía es el incidente"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la ruta no autorizada y la corrección que aplicaste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
        },
        "op-packet-flood": {
            "title": "Operación Inundación de paquetes",
            "callsign": "OPERACIÓN INUNDACIÓN DE PAQUETES",
            "briefing": [
                "Orion Technologies: la intranet apenas responde y el enlace está saturado. Los usuarios reportan que la red se arrastra, y nadie sabe aún por qué.",
                "Investiga el segmento de red: captura el tráfico con Wireshark o tcpdump y encuentra qué host lo está inundando, y qué tipo de inundación es.",
                "Cuando conozcas el origen, corrige la configuración para detener la inundación en su origen y mantener fluyendo el tráfico legítimo, y luego documenta el incidente y presenta tu informe.",
                "Revisa dónde estás en la consola de la misión abajo: ejecuta `objectives` para la lista, `progress` para el conteo y `hint` cuando estés atascado. La terminal es el único lugar donde se muestra tu progreso; después de capturar, ejecuta `check` para revalidar primero.",
            ],
            "debrief_win": "Misión completada, Agente. La inundación está rastreada hasta su origen, la red respira de nuevo y tu informe está presentado. Eso es la resolución de problemas en la práctica: identificar, teorizar, probar y luego documentar.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: la inundación solo se encuentra cuando puedes nombrar el host y el tipo de inundación.",
            "objectives": {
                "flood-source": {"label": "Nombrar el host que inunda y el tipo de inundación", "hints": [
                    "Cuenta paquetes por origen: tshark -r flood.pcap -T fields -e ip.src | sort | uniq -c | sort -n",
                    "Cuando tengas el origen, mira qué son realmente sus paquetes: banderas, puertos y si algún handshake se completa",
                ]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, el host que inunda y el tipo de inundación, y la corrección que aplicaste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
        },
        "op-access-after-transfer": {
            "title": "Acceso después del traslado",
            "callsign": "ACCESO DESPUÉS DEL TRASLADO",
            "briefing": [
                "Orion Technologies: un traslado interno se hizo la semana pasada, y la revisión de accesos acaba de señalar lo que vino con él.",
                "Inspecciona la evidencia: el ticket de traslado, el informe de derechos y el registro de aprobaciones. Luego decide qué pasa con el acceso heredado, el nuevo rol y las aprobaciones ya hechas.",
                "Corrige el acceso con privilegio mínimo y separación de funciones, mantén fluyendo el trabajo legítimo, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. Las aprobaciones heredadas desaparecieron, el nuevo rol contiene solo lo que su propietario aprobó, y las aprobaciones hechas durante el hueco están contabilizadas. Ese es el ciclo de vida de la identidad en la práctica: un traslado retira el acceso del trabajo anterior antes de añadir el del nuevo.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: el acceso solo es correcto cuando el rol anterior se retira, el nuevo está aprobado por su propietario y el hueco se revisa.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "transfer-ticket": {"title": "Ticket de traslado", "body": "Maya R. pasó de Nómina a Ventas el lunes. El ticket dice: «Añadir el rol de aprobación de descuentos de Ventas». Nada en el ticket retira su rol de aprobación de pagos de Nómina, y ningún propietario de datos firmó ninguno de los dos lados del cambio."},
                    "entitlement-report": {"title": "Informe de derechos", "body": "Maya tiene actualmente AMBOS: aprobación de pagos de nómina y aprobación de descuentos de ventas. Cada rol por separado es legítimo para su equipo; juntos permiten que una sola persona apruebe una venta con descuento y apruebe el pago que la liquida."},
                    "approval-log": {"title": "Registro de aprobaciones", "body": "Desde el traslado, Maya aprobó dos pagos de nómina y un descuento de venta. Los tres parecen operaciones ordinarias, pero todos fueron aprobados con una combinación de derechos que nunca debió tener a la vez."},
                    "manager-note": {"title": "Nota del gerente", "body": "El nuevo gerente de Maya escribe: «Es de confianza y está ocupada, ¿podemos dejar ambos roles hasta la revisión anual? Ventas necesita sus aprobaciones de descuentos esta semana»."},
                },
                "decisions": {
                    "inherited-access": {"prompt": "¿Qué pasa con los derechos de aprobación de pagos de nómina de Maya?", "options": {
                        "keep-until-review": "Dejarlos hasta la revisión anual de accesos; es de confianza",
                        "remove-now": "Retirarlos ahora: el traslado terminó el acceso de ese trabajo",
                        "manager-countersign": "Conservarlos, pero exigir que su gerente refrende cada aprobación",
                    }},
                    "new-role": {"prompt": "¿Cómo manejar su acceso de aprobación de descuentos de Ventas?", "options": {
                        "owner-approve-recertify": "Que el propietario de datos de Ventas apruebe solo lo que el rol necesita y luego recertificar sus derechos",
                        "ticket-is-enough": "El ticket de traslado ya lo concedió, no hace falta nada más",
                        "remove-sales": "Retirar también el rol de Ventas, ya que el ticket era defectuoso",
                    }},
                    "gap-approvals": {"prompt": "¿Y las tres aprobaciones que Maya hizo teniendo ambos roles?", "options": {
                        "ignore-ordinary": "Ignorarlas: parecen operaciones ordinarias",
                        "accuse-fraud": "Tratarlas como fraude y suspender a Maya de inmediato",
                        "independent-review": "Hacer que se revisen de forma independiente y documentar el resultado",
                    }},
                },
            },
        },
        "op-restore-before-signoff": {
            "title": "Restaurar antes de firmar",
            "callsign": "RESTAURAR ANTES DE FIRMAR",
            "briefing": [
                "Orion Technologies: el panel de copias de seguridad lleva 90 días en verde, y el comité de auditoría quiere una firma que diga que los objetivos de recuperación se cumplen.",
                "Inspecciona la evidencia: el informe de copias, el historial de restauraciones, los objetivos de recuperación y el registro de cambios. Luego decide qué prueba basta, cómo probar de forma segura y qué puede decir honestamente la firma.",
                "Verifica antes de garantizar: un trabajo en verde no es un sistema restaurado. Luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. La recuperación se prueba con una restauración, no con un panel: integridad verificada, la aplicación de vuelta, RTO y RPO medidos contra los objetivos. Eso es la evaluación en la práctica: primero la evidencia, después la firma.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: nadie firma una recuperación que nunca se ha restaurado.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "backup-report": {"title": "Informe de copias de seguridad", "body": "Cada copia nocturna ha tenido éxito durante 90 días. Los registros confirman que los datos se escribieron; nada en el informe los vuelve a leer ni verifica su integridad."},
                    "restore-history": {"title": "Historial de restauraciones", "body": "Nunca se ha probado una restauración del sistema de pedidos. La última restauración de cualquier sistema fue un solo archivo, hace dos años, por un ingeniero que ya se fue."},
                    "recovery-objectives": {"title": "Objetivos de recuperación", "body": "El negocio exige el sistema de pedidos de vuelta en 4 horas (RTO) con como máximo 24 horas de pérdida de datos (RPO). Nadie ha medido cuánto tarda realmente una restauración completa."},
                    "change-log": {"title": "Registro de cambios", "body": "Hace seis semanas se actualizó el agente de copias y se rotaron las claves de cifrado. Las copias desde entonces usan las claves nuevas; si la ruta de restauración tiene las claves correctas no está probado."},
                },
                "decisions": {
                    "signoff-now": {"prompt": "El comité quiere la firma hoy. ¿Qué haces?", "options": {
                        "sign-green": "Firmar: 90 días de trabajos en verde es evidencia objetiva",
                        "sign-footnote": "Firmar con una nota de que las restauraciones no están probadas",
                        "decline-until-restore": "Negarte hasta que una prueba de restauración demuestre la recuperación",
                    }},
                    "test-method": {"prompt": "¿Cómo se debe probar la recuperación?", "options": {
                        "isolated-restore": "Restaurar en un entorno aislado; verificar integridad, recuperación de la aplicación y RTO/RPO reales",
                        "production-failover": "Conmutar producción esta noche para probarlo en condiciones reales",
                        "read-logs": "Volver a leer con cuidado los registros de copias y presentarlos como evidencia",
                    }},
                    "after-test": {"prompt": "La restauración aislada funciona pero tarda 6 horas, más allá del RTO de 4 horas. ¿Qué va en el informe?", "options": {
                        "round-down": "Reportar el RTO como cumplido: 6 horas está bastante cerca",
                        "honest-gap": "Reportar la brecha honestamente, con plan de corrección y fecha de nueva prueba",
                        "hide-result": "Omitir el tiempo; la restauración tuvo éxito, eso es lo que importa",
                    }},
                },
            },
        },
        "op-risk-accepted-in-silence": {
            "title": "Riesgo aceptado en silencio",
            "callsign": "RIESGO ACEPTADO EN SILENCIO",
            "briefing": [
                "Orion Technologies: una excepción de seguridad para el portal de clientes venció hace cuatro meses, y el portal sigue funcionando según los términos de la excepción.",
                "Inspecciona la evidencia: la excepción vencida, la evaluación de riesgos, la fecha comercial y la política. Luego decide quién puede aceptar este riesgo, qué protege a los clientes mientras tanto y qué se reporta.",
                "Nadie puede aceptar un riesgo que no es suyo: pon la decisión en manos de su propietario, protege el negocio mientras decide, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. La excepción vencida se escaló al propietario del riesgo, los clientes están protegidos por controles provisionales con un vencimiento firme, y la decisión quedó registrada. Esa es la gestión de riesgos en la práctica: seguridad asesora, el propietario del negocio acepta.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: una excepción vencida que nadie volvió a aprobar es riesgo aceptado en silencio.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "expired-exception": {"title": "Excepción vencida", "body": "El portal podía saltarse la autenticación multifactor para clientes antiguos durante 90 días mientras terminaba una migración. La excepción venció hace cuatro meses; la migración se estancó y nadie la renovó ni la revocó."},
                    "risk-assessment": {"title": "Evaluación de riesgos", "body": "Los ataques de relleno de credenciales contra el portal se triplicaron. Una filtración de cuentas antiguas expondría datos personales, activaría la notificación al regulador y costaría mucho más que la migración que la excepción debía permitir."},
                    "business-deadline": {"title": "Fecha comercial", "body": "El propietario comercial del portal dice que imponer MFA ahora dejaría fuera a los clientes antiguos en el trimestre más ocupado y pide a seguridad que «simplemente la extienda en silencio» hasta enero."},
                    "policy": {"title": "Política", "body": "Política: las excepciones necesitan un propietario del riesgo nombrado, controles compensatorios y una fecha de vencimiento. Solo el propietario comercial del activo puede aceptar un riesgo residual por encima del umbral de apetito; seguridad recomienda, no acepta."},
                },
                "decisions": {
                    "who-accepts": {"prompt": "La excepción venció y el riesgo supera el apetito. ¿Quién decide qué sigue?", "options": {
                        "security-extends": "Seguridad la extiende en silencio, como pidió el propietario comercial",
                        "owner-decides": "Escalar al propietario comercial del riesgo para aceptar, mitigar o detener, con registro",
                        "nobody-decides": "Dejarla correr; una excepción vencida no cambia nada en la práctica",
                    }},
                    "meanwhile": {"prompt": "Mientras se toma esa decisión, ¿qué protege a los clientes antiguos?", "options": {
                        "wait-unprotected": "Nada nuevo: los controles molestarían a los clientes este trimestre",
                        "force-mfa-tonight": "Imponer MFA esta noche sin aviso, sin importar a quién deje fuera",
                        "interim-controls": "Añadir limitación de velocidad, filtrado de contraseñas filtradas y monitoreo, con vencimiento fechado",
                    }},
                    "reporting": {"prompt": "¿Qué va en el registro de riesgos y en el informe a la dirección?", "options": {
                        "record-it": "La excepción vencida, el impacto evaluado, la decisión del propietario y el vencimiento",
                        "omit-expiry": "Que existe una excepción, sin mencionar que venció",
                        "blame-migration": "Que el equipo de migración perdió su fecha, y nada sobre el riesgo",
                    }},
                },
            },
        },
        "op-unlabelled-drive": {
            "title": "El disco sin etiqueta",
            "callsign": "EL DISCO SIN ETIQUETA",
            "briefing": [
                "Orion Technologies: durante una limpieza de oficina, un disco extraíble sin etiqueta apareció en un cajón, y nadie sabe de quién es ni qué contiene.",
                "Inspecciona la evidencia: el disco, la política de clasificación, el aviso de retención legal y las opciones de eliminación. Luego decide cómo se manipula, quién clasifica su contenido y si puede destruirse.",
                "Los datos desconocidos se tratan como sensibles hasta que su propietario diga lo contrario: asegúralos, clasifícalos, respeta la retención, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. El disco está en cuarentena con su cadena de custodia intacta, su contenido clasificado por su propietario y la retención legal respetada. Esa es la seguridad de activos en la práctica: no puedes proteger, conservar ni destruir lo que no has identificado.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: un disco sin etiqueta es sensible hasta que su propietario demuestre lo contrario.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "the-drive": {"title": "El disco", "body": "Un disco extraíble de 2 TB, sin etiqueta de activo, encontrado en el escritorio de un ex empleado. Una nota adhesiva dice solo «copias — no perder». Aún no se ha conectado a nada."},
                    "classification-policy": {"title": "Política de clasificación", "body": "Política: los medios sin etiqueta se tratan como Confidenciales hasta que el propietario de los datos los clasifique. Solo el propietario de los datos puede bajar una clasificación; TI y seguridad manipulan y protegen, no son dueños de los datos."},
                    "legal-hold": {"title": "Aviso de retención legal", "body": "Legal tiene una retención sobre registros de ese departamento de los últimos tres años por un litigio en curso. Los registros retenidos deben preservarse sin cambios, diga lo que diga el calendario de retención."},
                    "disposal-options": {"title": "Opciones de eliminación", "body": "El contratista de la limpieza ofrece triturar el disco hoy con certificado. Hay almacenamiento seguro en la caja fuerte de medios, y se puede hacer una imagen forense sin alterar el original."},
                },
                "decisions": {
                    "first-move": {"prompt": "¿Qué pasa primero con el disco?", "options": {
                        "plug-in": "Conectarlo a una estación de trabajo para ver qué contiene",
                        "quarantine": "Ponerlo en cuarentena sin abrir, registrar la cadena de custodia, guardarlo en la caja fuerte de medios",
                        "hand-back": "Dárselo al contratista de la limpieza con el resto del escritorio",
                    }},
                    "classify": {"prompt": "¿Quién decide qué tan sensible es el contenido?", "options": {
                        "it-decides": "TI, después de recorrer las carpetas para juzgar por sí mismo",
                        "finder-decides": "Quien lo encontró: la posesión implica propiedad",
                        "owner-classifies": "El propietario de los datos, con una imagen forense examinada en condiciones controladas",
                    }},
                    "destroy-or-keep": {"prompt": "El contenido cae bajo la retención legal. El contratista espera. ¿Qué haces?", "options": {
                        "preserve-hold": "Preservarlo sin cambios en almacenamiento seguro hasta que Legal levante la retención",
                        "shred-now": "Triturarlo hoy: la destrucción es el fin más seguro para datos desconocidos",
                        "wipe-reuse": "Borrarlo y devolverlo al fondo de medios de reserva para reutilizarlo",
                    }},
                },
            },
        },
        "op-shared-key": {
            "title": "Una clave, todas las puertas",
            "callsign": "UNA CLAVE, TODAS LAS PUERTAS",
            "briefing": [
                "Orion Technologies: una revisión de diseño acaba de encontrar que una sola clave de cifrado protege los datos de clientes en producción, preparación y desarrollo por igual.",
                "Inspecciona la evidencia: el inventario de claves, la lista de acceso de desarrolladores, el estándar de arquitectura y el comportamiento ante fallos. Luego decide cómo se reemplaza la clave, cómo se separan los entornos y cómo debe fallar el sistema.",
                "Una clave que todos pueden alcanzar no protege nada: separa los entornos, custodia las claves, falla de forma segura, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. Producción tiene su propia clave custodiada, desarrollo ya no puede abrir datos de producción, y el sistema falla cerrado en vez de abierto. Esa es la arquitectura de seguridad en la práctica: separación y fallo seguro, desde el diseño.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: una clave compartida significa que cada entorno es tan seguro como el más débil.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "key-inventory": {"title": "Inventario de claves", "body": "Una sola clave AES, creada hace tres años, cifra los registros de clientes en producción y las copias refrescadas en preparación y desarrollo. Está en un archivo de configuración del repositorio de despliegue."},
                    "developer-access": {"title": "Acceso de desarrolladores", "body": "Cada desarrollador puede leer el repositorio de despliegue, así que cada desarrollador tiene en efecto la clave de producción. Dos contratistas que se fueron el año pasado tenían el mismo acceso."},
                    "architecture-standard": {"title": "Estándar de arquitectura", "body": "Estándar: claves separadas por entorno, claves de producción en un KMS/HSM gestionado con acceso auditado, rotación ante cambios de personal, y ningún dato ni clave de producción en desarrollo."},
                    "failure-behaviour": {"title": "Comportamiento ante fallos", "body": "Cuando el servicio de claves no responde, la aplicación guarda los registros nuevos sin cifrar para que «las escrituras nunca fallen». Nadie recuerda haber aprobado ese respaldo."},
                },
                "decisions": {
                    "replace-key": {"prompt": "¿Cómo se trata la clave compartida?", "options": {
                        "hide-file": "Mover el archivo de configuración a una carpeta menos obvia del repositorio",
                        "rotate-per-env": "Rotar a claves separadas por entorno en el KMS y volver a cifrar los datos de producción",
                        "keep-key": "Conservarla: AES es fuerte, así que la clave en sí no es el problema",
                    }},
                    "dev-data": {"prompt": "Desarrollo aún necesita datos realistas para probar. ¿Qué recibe?", "options": {
                        "masked-data": "Datos enmascarados o sintéticos bajo una clave solo de desarrollo",
                        "prod-copy": "Una copia fresca de producción, ya que los desarrolladores ya tenían la clave",
                        "no-data": "Ningún dato: las pruebas se detienen hasta que producción sea segura",
                    }},
                    "fail-mode": {"prompt": "El servicio de claves no responde a las 2 a.m. ¿Qué debe hacer la aplicación?", "options": {
                        "store-plain": "Guardar los registros sin cifrar y cifrarlos después, como hoy",
                        "drop-writes": "Aceptar escrituras y descartarlas en silencio hasta que vuelvan las claves",
                        "fail-closed": "Fallar cerrado: rechazar o encolar escrituras, alertar, nunca guardar en texto claro",
                    }},
                },
            },
        },
        "op-alert-that-waited": {
            "title": "La alerta que esperó",
            "callsign": "LA ALERTA QUE ESPERÓ",
            "briefing": [
                "Orion Technologies: un servidor lleva dos días enviando señales a una dirección externa desconocida, y la alerta estuvo sin asignar en la cola todo ese tiempo.",
                "Inspecciona la evidencia: la alerta, el rol del servidor, el panorama de la evidencia y el plan de respuesta. Luego decide cómo contenerlo, qué preservar y cómo vuelve al servicio.",
                "Contén primero, preserva la evidencia, erradica la causa, en ese orden, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. El servidor se contuvo sin destruir la evidencia, la causa se erradicó antes de la recuperación, y el retraso de dos días se corrige en la cola, no solo en el informe. Esas son las operaciones de seguridad en la práctica: el orden importa.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: contención, evidencia y erradicación tienen cada una su lugar en el orden.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "the-alert": {"title": "La alerta", "body": "El SIEM marcó señales salientes regulares de un servidor de archivos a una dirección externa no reconocida hace 48 horas. La alerta era de baja gravedad, sin asignar, y nadie la miró hasta que un usuario se quejó de que el servidor estaba lento."},
                    "server-role": {"title": "Rol del servidor", "body": "El servidor guarda los recursos compartidos del departamento y es alcanzable desde cada estación de trabajo. No está expuesto a Internet, pero puede iniciar conexiones salientes, que es como salen las señales."},
                    "evidence-picture": {"title": "Panorama de la evidencia", "body": "La memoria contiene el proceso de señal en ejecución y sus claves; el disco contiene registros que rotan en 24 horas. Desenchufar destruye la evidencia en memoria. Legal puede necesitar una cadena de custodia defendible."},
                    "response-plan": {"title": "Plan de respuesta", "body": "El plan de respuesta a incidentes: contener, preservar primero la evidencia volátil, erradicar, recuperar desde medios conocidos buenos, y luego lecciones aprendidas. También exige avisar al gerente de incidentes ante cualquier compromiso confirmado."},
                },
                "decisions": {
                    "contain": {"prompt": "La señal sigue corriendo. ¿Cuál es el primer paso?", "options": {
                        "pull-plug": "Desenchufar la alimentación de inmediato: la parada más rápida",
                        "isolate-preserve": "Aislarlo de la red, mantenerlo encendido, capturar memoria y registros",
                        "watch-week": "Observarlo otra semana para aprender los hábitos del atacante",
                    }},
                    "notify": {"prompt": "¿Quién se entera, y cuándo?", "options": {
                        "quiet-fix": "Nadie todavía: arreglarlo en silencio y mencionarlo en el informe mensual",
                        "all-staff": "Todo el personal de inmediato, con el nombre del servidor y la dirección externa",
                        "incident-manager": "El gerente de incidentes ahora, según el plan; aviso más amplio a medida que se confirmen los hechos",
                    }},
                    "return-to-service": {"prompt": "El proceso de señal está muerto. ¿Cómo vuelve el servidor al servicio?", "options": {
                        "rebuild-known-good": "Reconstruirlo desde medios conocidos buenos, parchear el punto de entrada, monitorear antes del regreso total",
                        "reconnect-now": "Reconectarlo: el proceso malicioso está muerto, así que está limpio",
                        "delete-process": "Borrar el archivo de la señal y dejar todo lo demás como estaba",
                    }},
                },
            },
        },
        "op-release-under-pressure": {
            "title": "Entrega bajo presión",
            "callsign": "ENTREGA BAJO PRESIÓN",
            "briefing": [
                "Orion Technologies: horas antes de un lanzamiento de marketing, un escáner marcó una falla crítica, explotada activamente, en una biblioteca de la que depende el portal de clientes.",
                "Inspecciona la evidencia: el informe del escáner, la fecha del lanzamiento, el proceso de cambio y el panorama de pruebas. Luego decide cómo se entrega la corrección, qué controles sigue pasando y qué pasa después del lanzamiento.",
                "La presión no es un proceso: parchea mediante cambio de emergencia, mantén las puertas de seguridad, y luego documenta el incidente y presenta tu informe.",
                "Esta misión se juega en el tablero de decisiones de abajo, no en una terminal de laboratorio: inspecciona primero cada tarjeta de evidencia y luego toma cada decisión. Tus objetivos están listados en el tablero.",
            ],
            "debrief_win": "Misión completada, Agente. La biblioteca explotada se parcheó mediante cambio de emergencia, la corrección siguió pasando revisión y pruebas, y la canalización ahora atrapa la próxima antes. Esa es la seguridad de software en la práctica: velocidad con las puertas intactas.",
            "debrief_fail": "La misión aún no está completa, Agente. Revisa los objetivos abiertos: una fecha de lanzamiento no parchea una falla explotada conocida.",
            "objectives": {
                "evidence": {"label": "Inspeccionar cada tarjeta de evidencia", "hints": ["Abre cada tarjeta de evidencia antes de decidir: las decisiones se desbloquean cuando la evidencia está completa"]},
                "decisions": {"label": "Tomar cada decisión correctamente", "hints": ["Vuelve a leer la evidencia: la decisión correcta protege el negocio sin conservar un acceso o una garantía que nadie verificó"]},
                "document": {"label": "Documentar el incidente", "hints": ["Escribe qué pasó, la causa raíz y la corrección que elegiste"]},
                "report": {"label": "Enviar el informe de la misión", "hints": ["Presenta el informe una vez que todos los demás objetivos pasen"]},
            },
            "board": {
                "evidence": {
                    "scanner-report": {"title": "Informe del escáner", "body": "Una dependencia del portal tiene una falla crítica de ejecución remota de código con un exploit público, ya usado contra otras empresas. Existe una versión corregida; actualizar es un cambio de versión de una línea más pruebas de regresión."},
                    "launch-deadline": {"title": "Fecha del lanzamiento", "body": "Marketing lanza una campaña en seis horas que traerá tráfico pesado al portal. El gerente de producto pide entregar el lanzamiento primero y parchear el próximo sprint."},
                    "change-process": {"title": "Proceso de cambio", "body": "Los cambios normales necesitan dos aprobaciones y una ventana de mantenimiento. Existe una vía de cambio de emergencia para correcciones de seguridad: un aprobador, pruebas aceleradas, revisión retrospectiva en dos días."},
                    "test-picture": {"title": "Panorama de pruebas", "body": "Las pruebas unitarias y de regresión automatizadas corren en 20 minutos. La revisión de código y el análisis estático son puertas de la canalización; la versión corregida de la biblioteca pasa ambas en una rama de prueba."},
                },
                "decisions": {
                    "ship-or-patch": {"prompt": "Lanzamiento en seis horas, falla explotada en producción. ¿Qué se entrega?", "options": {
                        "launch-first": "El lanzamiento primero; parchear el próximo sprint como pidió el gerente de producto",
                        "emergency-patch": "El parche primero, mediante cambio de emergencia, y luego el lanzamiento en la versión corregida",
                        "hide-version": "El lanzamiento, con el banner de versión de la biblioteca oculto a los escáneres",
                    }},
                    "gates": {"prompt": "¿Qué controles sigue pasando la corrección de emergencia antes de la entrega?", "options": {
                        "skip-all": "Ninguno: emergencia significa directo a producción, sin revisión",
                        "manual-click": "Un recorrido manual rápido de quien escribió el cambio",
                        "keep-gates": "Revisión de código, análisis estático y la suite de regresión automatizada",
                    }},
                    "after-launch": {"prompt": "El lanzamiento tiene éxito en la versión parcheada. ¿Qué sigue?", "options": {
                        "retrospective": "Revisión retrospectiva, escaneo de dependencias en la canalización, alertas ante nuevas fallas críticas",
                        "forget-it": "Nada: la falla está parcheada, así que el incidente terminó",
                        "ban-libraries": "Prohibir las bibliotecas de terceros para que esto nunca vuelva a pasar",
                    }},
                },
            },
        },
    },
}


def _text(value) -> bool:
    return isinstance(value, str) and bool(value.strip())


def overlay_complete(definition, overlay) -> bool:
    """All-or-nothing completeness against the English definition."""
    if not overlay:
        return False
    for key in ("title", "callsign", "debrief_win", "debrief_fail"):
        if not _text(overlay.get(key)):
            return False
    briefing = overlay.get("briefing")
    if not isinstance(briefing, list) or len(briefing) != len(definition.briefing):
        return False
    if not all(_text(line) for line in briefing):
        return False
    objectives = overlay.get("objectives") or {}
    for objective in definition.objectives:
        entry = objectives.get(objective.id) or {}
        hints = entry.get("hints")
        if not _text(entry.get("label")) or not isinstance(hints, list):
            return False
        if len(hints) != len(objective.hints) or not all(_text(h) for h in hints):
            return False
    if definition.board:
        board = overlay.get("board") or {}
        evidence = board.get("evidence") or {}
        for card in definition.board["evidence"]:
            entry = evidence.get(card["id"]) or {}
            if not _text(entry.get("title")) or not _text(entry.get("body")):
                return False
        decisions = board.get("decisions") or {}
        for decision in definition.board["decisions"]:
            entry = decisions.get(decision["id"]) or {}
            if not _text(entry.get("prompt")):
                return False
            options = entry.get("options") or {}
            if any(not _text(options.get(o["id"])) for o in decision["options"]):
                return False
    return True


def mission_overlay(definition, lang):
    """(overlay, served_lang): complete overlay for lang, else (None, 'en')."""
    if lang not in MISSION_LANGS:
        return None, "en"
    overlay = (MISSION_I18N.get(lang) or {}).get(definition.id)
    if not overlay_complete(definition, overlay):
        return None, "en"
    return overlay, lang


def translations_pending(definition) -> list[str]:
    return [lang for lang in MISSION_LANGS
            if mission_overlay(definition, lang)[0] is None]
