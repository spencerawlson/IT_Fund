// FR/ES mission scripts (Spencer, 2026-12-17): the SOC introduction and
// conclusion are spoken, so the speech itself is translated — brief,
// summary (with objectives read in order), closing explain, beats.
// Every line here is pre-rendered in its speaker's voice and registered
// in briefingAudio.js; a text edit without a re-render falls back silent,
// never to the wrong words. Mission titles/callsigns are translated too
// (Spencer, 2026-12-17: "Title not translated") — only commands/code stay English.
// Mission titles per language (Spencer, 2026-12-17). Keyed by lab id;
// localizedMissionTitle() in missions.js also resolves route ids,
// English titles and ALL-CAPS callsigns to these.
export const MISSION_TITLES = {
  'sec-pentest-web-001': { en: 'Operation Glasshouse', fr: 'Opération Maison de verre', es: 'Operación Casa de cristal' },
  'net-acl-001': { en: 'Operation Broken Shield', fr: 'Opération Bouclier brisé', es: 'Operación Escudo roto' },
  'tools-wireshark-001': { en: 'Operation Packet Flood', fr: 'Opération Inondation de paquets', es: 'Operación Inundación de paquetes' },
  'op-access-after-transfer': { en: 'Access After the Transfer', fr: 'Accès après la mutation', es: 'Acceso después del traslado' },
  'op-restore-before-signoff': { en: 'Restore Before You Sign Off', fr: 'Restaurer avant de signer', es: 'Restaurar antes de firmar' },
  'op-risk-accepted-in-silence': { en: 'Risk Accepted in Silence', fr: 'Risque accepté en silence', es: 'Riesgo aceptado en silencio' },
  'op-unlabelled-drive': { en: 'The Unlabelled Drive', fr: 'Le disque sans étiquette', es: 'El disco sin etiqueta' },
  'op-shared-key': { en: 'One Key, Every Door', fr: 'Une clé, toutes les portes', es: 'Una clave, todas las puertas' },
  'op-alert-that-waited': { en: 'The Alert That Waited', fr: "L'alerte qui a attendu", es: 'La alerta que esperó' },
  'op-release-under-pressure': { en: 'Release Under Pressure', fr: 'Livraison sous pression', es: 'Entrega bajo presión' },
};

export const GENERIC_CLOSING_EXPLAIN_I18N = {
  fr: "Dans cet incident, vous avez traité le problème étape par étape. Vous avez enquêté avant de changer quoi que ce soit, appliqué la correction avec le moindre privilège, et vérifié que le résultat tenait vraiment. Ensuite, vous avez documenté ce qui s'est passé et déposé votre rapport, pour que la prochaine personne de garde voie exactement ce qui a été fait et pourquoi. C'est tout le métier en miniature : comprendre d'abord, changer avec soin, prouver que ça marche, et l'écrire.",
  es: "En este incidente, trabajaste el problema paso a paso. Investigaste antes de cambiar nada, aplicaste la corrección con privilegio mínimo y verificaste que el resultado realmente se mantenía. Después documentaste lo ocurrido y presentaste tu informe, para que la siguiente persona de guardia vea exactamente qué se hizo y por qué. Ese es todo el trabajo en miniatura: entender primero, cambiar con cuidado, probar que funcionó y dejarlo por escrito.",
};

export const MISSIONS_I18N = {
  'sec-pentest-web-001': {
    fr: {
      closingExplain: "Dans cet incident, vous êtes entré dans l'intranet d'ACME comme le ferait un vrai attaquant. Vous avez commencé par la reconnaissance, puis contourné la connexion par injection SQL et utilisé une attaque UNION pour extraire la table des secrets. Vous avez prouvé le cross-site scripting réfléchi, utilisé l'IDOR pour lire le compte administrateur, et obtenu l'exécution de commandes. Chaque étape a enchaîné une petite faiblesse vers un accès plus profond, et c'est pourquoi la validation des entrées, les requêtes paramétrées et la vérification de l'autorisation à chaque requête comptent. Vous avez terminé par le rapport de conclusions, pour que l'équipe puisse corriger chaque faille trouvée.",
      summary: "Voici la mission en résumé : entrez dans l'intranet d'ACME à target point lab, prouvez jusqu'où vous pouvez aller, et rapportez les renseignements. Vos objectifs, dans l'ordre. Un : reconnaissance du service web de la cible. Deux : contourner la connexion par injection SQL. Trois : extraire la table des secrets avec une injection SQL UNION. Quatre : prouver le cross-site scripting réfléchi. Cinq : exploiter l'IDOR pour lire le compte administrateur. Six : obtenir l'exécution de commandes. Sept : écrire le rapport de conclusions.",
      brief: [
        "Cible : l'intranet d'ACME à target.lab — une application exposée à Internet, au centre fragile.",
        'Votre travail : entrer, prouver jusqu\'où ça va, et rapporter les renseignements. La reconnaissance d\'abord,',
        "puis faire en sorte que l'application se trahisse elle-même. Tout ce que vous exécutez est réel. Laissez un rapport.",
      ],
      beats: { recon: 'Cartographier le périmètre', 'auth-bypass': 'Passer par la porte principale', 'sqli-union': 'Ouvrir le coffre', xss: 'Poser un crochet', idor: "Usurper l'administrateur", cmdi: 'Prendre le shell', report: 'Exfiltrer le dossier' },
    },
    es: {
      closingExplain: "En este incidente, entraste en la intranet de ACME como lo haría un atacante real. Empezaste con reconocimiento, luego evadiste el inicio de sesión con inyección SQL y usaste un ataque UNION para extraer la tabla de secretos. Probaste el cross-site scripting reflejado, usaste IDOR para leer la cuenta de administrador y lograste ejecución de comandos. Cada paso encadenó una pequeña debilidad hacia un acceso más profundo, y por eso importan la validación de entradas, las consultas parametrizadas y verificar la autorización en cada solicitud. Terminaste escribiendo el informe de hallazgos, para que el equipo pueda corregir cada agujero que encontraste.",
      summary: "Esta es la misión en resumen: entra en la intranet de ACME en target punto lab, prueba hasta dónde puedes llegar y trae la información. Tus objetivos, en orden. Uno: reconocimiento del servicio web del objetivo. Dos: evadir el inicio de sesión con inyección SQL. Tres: extraer la tabla de secretos con inyección SQL UNION. Cuatro: probar el cross-site scripting reflejado. Cinco: explotar IDOR para leer la cuenta de administrador. Seis: lograr ejecución de comandos. Siete: escribir el informe de hallazgos.",
      brief: [
        'Objetivo: la intranet de ACME en target.lab, una aplicación expuesta a Internet con un centro blando.',
        'Tu trabajo: entrar, probar hasta dónde llega y traer la información. Primero el reconocimiento,',
        'luego hacer que la aplicación se traicione a sí misma. Todo lo que ejecutas es real. Deja un informe.',
      ],
      beats: { recon: 'Mapear el perímetro', 'auth-bypass': 'Entrar por la puerta principal', 'sqli-union': 'Abrir la bóveda', xss: 'Plantar un gancho', idor: 'Suplantar al administrador', cmdi: 'Tomar la shell', report: 'Exfiltrar el expediente' },
    },
  },
  'net-acl-001': {
    fr: {
      closingExplain: "Dans cet incident, un chemin d'accès non autorisé laissait un hôte invité entrer dans le réseau. Vous avez mis en place une liste de contrôle d'accès, une ACL, pour refuser le trafic de l'hôte invité tout en permettant tout le reste du trafic nécessaire. Ensuite, vous avez appliqué cette ACL au bon chemin dans le réseau, en vous assurant que l'invité était bien bloqué et ne pouvait plus atteindre les ressources. Vous avez confirmé que les hôtes de confiance communiquaient toujours librement, et vous avez examiné la topologie du réseau et les politiques du pare-feu pour comprendre comment l'ouverture s'était produite. Puis vous avez documenté l'incident et déposé votre rapport. C'est le moindre privilège en pratique : bloquer seulement ce qui doit l'être, et laisser le travail légitime circuler.",
      summary: "Voici la mission en résumé : du trafic non autorisé traverse deux segments de réseau chez Orion Technologies, et des ressources sensibles sont peut-être exposées. Vos objectifs, dans l'ordre. Un : refuser l'hôte invité dans une ACL. Deux : permettre tout le reste du trafic. Trois : appliquer l'ACL au chemin. Quatre : confirmer que l'invité est bloqué. Cinq : confirmer que les hôtes de confiance passent toujours. Six : examiner la topologie du réseau. Sept : inspecter les politiques du pare-feu. Huit : documenter l'incident. Neuf : soumettre le rapport de mission.",
      brief: [
        'Orion Technologies — trafic non autorisé détecté entre deux segments de réseau. Des ressources sensibles sont peut-être exposées.',
        'Enquêtez sur la topologie, inspectez les politiques du pare-feu et trouvez le chemin non autorisé.',
        "Corrigez la configuration avec le moindre privilège — bloquez l'intrus, gardez le trafic légitime en circulation — puis documentez l'incident et déposez votre rapport.",
        "Vérifiez où vous en êtes dans la console de mission : lancez `objectives` pour la liste, `progress` pour le compte, et `hint` quand vous êtes bloqué. Le terminal est le seul endroit où votre progression s'affiche.",
      ],
      beats: { topology: 'Cartographier le réseau', 'firewall-inspect': 'Lire les règles du pare-feu', 'deny-guest': "Bloquer l'intrus", 'permit-others': 'Garder la porte ouverte aux amis', apply: 'Appliquer la règle au bon endroit', 'guest-blocked': "Prouver que l'invité est exclu", 'trusted-allowed': 'Prouver que les amis entrent toujours', document: "Documenter l'incident", report: 'Déposer le rapport de mission' },
    },
    es: {
      closingExplain: "En este incidente, una ruta de acceso no autorizada permitía que un host invitado entrara en la red. Implementaste una lista de control de acceso, una ACL, para denegar el tráfico del host invitado permitiendo todo el demás tráfico necesario. Después aplicaste esta ACL a la ruta adecuada en la red, asegurándote de que el invitado quedara bloqueado y sin acceso a los recursos. Confirmaste que los hosts de confianza seguían comunicándose libremente, y revisaste la topología de la red y las políticas del firewall para entender cómo ocurrió la apertura. Luego documentaste el incidente y presentaste tu informe. Eso es el privilegio mínimo en la práctica: bloquear solo lo que debe bloquearse y mantener fluyendo el trabajo legítimo.",
      summary: "Esta es la misión en resumen: tráfico no autorizado está cruzando entre dos segmentos de red en Orion Technologies, y los recursos sensibles pueden estar expuestos. Tus objetivos, en orden. Uno: denegar al host invitado en una ACL. Dos: permitir todo el demás tráfico. Tres: aplicar la ACL a la ruta. Cuatro: confirmar que el invitado está bloqueado. Cinco: confirmar que los hosts de confianza siguen pasando. Seis: examinar la topología de la red. Siete: inspeccionar las políticas del firewall. Ocho: documentar el incidente. Nueve: enviar el informe de la misión.",
      brief: [
        'Orion Technologies: tráfico no autorizado detectado entre dos segmentos de red. Los recursos sensibles pueden estar expuestos.',
        'Investiga la topología, inspecciona las políticas del firewall y encuentra la ruta no autorizada.',
        'Corrige la configuración con privilegio mínimo: bloquea al intruso, mantén fluyendo el tráfico legítimo, y luego documenta el incidente y presenta tu informe.',
        'Revisa dónde estás en la consola de la misión: ejecuta `objectives` para la lista, `progress` para el conteo y `hint` cuando estés atascado. La terminal es el único lugar donde se muestra tu progreso.',
      ],
      beats: { topology: 'Mapear la red', 'firewall-inspect': 'Leer las reglas del firewall', 'deny-guest': 'Bloquear al intruso', 'permit-others': 'Mantener la puerta abierta a los amigos', apply: 'Aplicar la regla donde cuenta', 'guest-blocked': 'Probar que el invitado está fuera', 'trusted-allowed': 'Probar que los amigos aún entran', document: 'Documentar el incidente', report: 'Presentar el informe de la misión' },
    },
  },
  'tools-wireshark-001': {
    fr: {
      closingExplain: "Dans cet incident, l'intranet d'Orion Technologies répondait à peine parce qu'un hôte inondait le lien. Vous avez ouvert la capture, identifié les protocoles, et suivi le flux de connexion HTTP pour trouver des identifiants qui voyageaient en clair. Vous avez repéré des données exfiltrées par DNS, puis nommé l'hôte qui inondait et le type d'inondation. Arrêter l'inondation à sa source a ramené le réseau, et votre compte rendu et votre rapport ont donné à l'équipe les preuves pour éviter une répétition. C'est le dépannage en pratique : capturer d'abord, théoriser à partir des preuves, puis corriger et documenter.",
      summary: "Voici la mission en résumé : l'intranet d'Orion Technologies répond à peine parce que le lien est saturé, et personne ne sait encore pourquoi. Vos objectifs, dans l'ordre. Un : ouvrir la capture et lister ses paquets. Deux : identifier les protocoles dans la capture. Trois : suivre le flux TCP de connexion HTTP. Quatre : trouver les identifiants en clair. Cinq : repérer l'exfiltration DNS. Six : rédiger vos conclusions. Sept : nommer l'hôte qui inonde et le type d'inondation. Huit : documenter l'incident. Neuf : soumettre le rapport de mission.",
      brief: [
        "Orion Technologies — l'intranet répond à peine et le lien est saturé. Les utilisateurs signalent un réseau qui rampe, et personne ne sait encore pourquoi.",
        "Enquêtez sur le segment de réseau : capturez le trafic avec Wireshark ou tcpdump, et trouvez quel hôte l'inonde — et quel type d'inondation c'est.",
        "Une fois la source connue, corrigez la configuration pour arrêter l'inondation à sa source et garder le trafic légitime en circulation — puis documentez l'incident et déposez votre rapport.",
        "Vérifiez où vous en êtes dans la console de mission ci-dessous : lancez `objectives` pour la liste, `progress` pour le compte, et `hint` quand vous êtes bloqué. Le terminal est le seul endroit où votre progression s'affiche — après la capture, lancez `check` pour revalider d'abord.",
      ],
      beats: { open: "Ouvrir la capture d'inondation", protocols: 'Lire le mélange de protocoles', stream: 'Suivre le flux de connexion', creds: 'Trouver la connexion en clair', exfil: "Attraper l'exfiltration DNS", writeup: 'Rédiger les conclusions de la capture', 'flood-source': "Nommer l'hôte qui inonde", document: "Documenter l'incident", report: 'Déposer le rapport de mission' },
    },
    es: {
      closingExplain: "En este incidente, la intranet de Orion Technologies apenas respondía porque un host estaba inundando el enlace. Abriste la captura, identificaste los protocolos y seguiste el flujo de inicio de sesión HTTP para encontrar credenciales viajando en texto claro. Detectaste datos exfiltrados por DNS, y luego nombraste el host que inundaba y el tipo de inundación. Detener la inundación en su origen trajo la red de vuelta, y tu resumen e informe dieron al equipo la evidencia para evitar que se repita. Eso es la resolución de problemas en la práctica: capturar primero, teorizar desde la evidencia, luego corregir y documentar.",
      summary: "Esta es la misión en resumen: la intranet de Orion Technologies apenas responde porque el enlace está saturado, y nadie sabe aún por qué. Tus objetivos, en orden. Uno: abrir la captura y listar sus paquetes. Dos: identificar los protocolos en la captura. Tres: seguir el flujo TCP de inicio de sesión HTTP. Cuatro: encontrar las credenciales en texto claro. Cinco: detectar la exfiltración por DNS. Seis: redactar tus hallazgos. Siete: nombrar el host que inunda y el tipo de inundación. Ocho: documentar el incidente. Nueve: enviar el informe de la misión.",
      brief: [
        'Orion Technologies: la intranet apenas responde y el enlace está saturado. Los usuarios reportan que la red se arrastra, y nadie sabe aún por qué.',
        'Investiga el segmento de red: captura el tráfico con Wireshark o tcpdump y encuentra qué host lo está inundando, y qué tipo de inundación es.',
        'Cuando conozcas el origen, corrige la configuración para detener la inundación en su origen y mantener fluyendo el tráfico legítimo, y luego documenta el incidente y presenta tu informe.',
        'Revisa dónde estás en la consola de la misión abajo: ejecuta `objectives` para la lista, `progress` para el conteo y `hint` cuando estés atascado. La terminal es el único lugar donde se muestra tu progreso; después de capturar, ejecuta `check` para revalidar primero.',
      ],
      beats: { open: 'Abrir la captura de la inundación', protocols: 'Leer la mezcla de protocolos', stream: 'Seguir el flujo de inicio de sesión', creds: 'Encontrar el inicio de sesión en claro', exfil: 'Atrapar la exfiltración por DNS', writeup: 'Redactar los hallazgos de la captura', 'flood-source': 'Nombrar el host que inunda', document: 'Documentar el incidente', report: 'Presentar el informe de la misión' },
    },
  },
};

// Closing-scene templates + hand-off lines, per language. {name}/{next}
// are filled with the localized operation names (MISSION_TITLES).
export const CLOSING_I18N = {
  fr: {
    complete: 'Mission terminée ! Beau travail sur {name}. Laissez-moi vous expliquer ce que vous avez fait.',
    sentinel: 'Grâce à vous, le réseau est sécurisé et les journaux sont propres.',
    patch: 'Tout est réparé et fonctionne bien. Merci pour votre aide.',
    congratsNext: 'Félicitations, vous avez réussi, et vous nous avez aidés à résoudre le problème que nous avions. Votre prochaine mission est {next}. Nous espérons vous voir à la prochaine mission !',
    congratsMore: "Félicitations, vous avez réussi, et vous nous avez aidés à résoudre le problème que nous avions. D'autres missions arrivent. Nous espérons vous voir à la prochaine mission !",
    handoff: "Excellent travail, Agent. Maintenant que vous avez appris et pratiqué, j'ai une mission pour vous. Cliquez sur le bouton « Lancer la mission » à votre droite pour commencer.",
    debriefShield: "Mission terminée, Agent. Le chemin non autorisé est fermé, le trafic légitime circule, et votre rapport est déposé. C'est le moindre privilège en pratique — refuser par défaut, autoriser explicitement seulement ce qui est requis.",
    debriefFlood: "Mission terminée, Agent. L'inondation est retracée jusqu'à sa source, le réseau respire de nouveau, et votre rapport est déposé. C'est le dépannage en pratique — identifier, théoriser, tester, puis documenter.",
  },
  es: {
    complete: '¡Misión completada! Gran trabajo en {name}. Déjame explicarte lo que hiciste.',
    sentinel: 'Gracias a ti, la red está segura y los registros están limpios.',
    patch: 'Todo está reparado y funcionando bien. Gracias por la ayuda.',
    congratsNext: 'Felicidades, aprobaste, y nos ayudaste a resolver el problema que teníamos. Tu próxima misión es {next}. ¡Esperamos verte en la próxima misión!',
    congratsMore: 'Felicidades, aprobaste, y nos ayudaste a resolver el problema que teníamos. Vienen más misiones. ¡Esperamos verte en la próxima misión!',
    handoff: "Excelente trabajo, Agente. Ahora que aprendiste y practicaste, tengo una misión para ti. Haz clic en el botón «Iniciar misión» a tu derecha para comenzar.",
    debriefShield: 'Misión completada, Agente. La ruta no autorizada está cerrada, el tráfico legítimo fluye y tu informe está presentado. Eso es el privilegio mínimo en la práctica: denegar por defecto, permitir explícitamente solo lo requerido.',
    debriefFlood: 'Misión completada, Agente. La inundación está rastreada hasta su origen, la red respira de nuevo y tu informe está presentado. Eso es la resolución de problemas en la práctica: identificar, teorizar, probar y luego documentar.',
  },
};

export const OBJECTIVE_NUMBERS = {
  en: ['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve'],
  fr: ['Un','Deux','Trois','Quatre','Cinq','Six','Sept','Huit','Neuf','Dix','Onze','Douze'],
  es: ['Uno','Dos','Tres','Cuatro','Cinco','Seis','Siete','Ocho','Nueve','Diez','Once','Doce'],
};
export const OBJECTIVES_INTRO = {
  en: 'Your objectives, in order.',
  fr: "Vos objectifs, dans l'ordre.",
  es: 'Tus objetivos, en orden.',
};
