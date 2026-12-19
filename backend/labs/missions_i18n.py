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
