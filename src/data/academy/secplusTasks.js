// Hands-on tasks that open the Security+ practice exam (original scenarios).
// AUTHORING SOURCE ONLY: read by scripts/export-content-lib.mjs into
// backend/data/content.json, behind the subscriber API. Never import it from
// app code: the answers are premium exam content.
//
// Each task: `answers` holds the right choice index for each row. `choices` is
// one list shared by every row, or one list per row. en/fr/es must have the
// same rows and choices, in the same order. `exhibit` is shown as plain text.
export default [
  // ---------- Domain 1 ----------
  {
    id: '5cd7a030-90cd-415c-8cd9-08e487faeb07',
    domain: 1,
    answers: [3, 0, 5, 1, 4],
    en: {
      prompt: 'Choose the best cryptographic tool for each need.',
      rows: [
        'Check that a downloaded file was not changed',
        'Prove who approved a contract, so they cannot deny it later',
        'Encrypt a 2 TB disk quickly',
        'Agree on a shared key over an untrusted network',
        'Store user passwords in a database',
      ],
      choices: ['Digital signature', 'Diffie-Hellman key exchange', 'Steganography', 'SHA-256 hash', 'Salted, slow hash (Argon2)', 'AES-256 symmetric encryption', 'Tokenization'],
      x: 'A hash shows whether data changed. A signature made with a private key gives non-repudiation. Symmetric encryption is fast on large data. Diffie-Hellman creates a shared key without sending it. Passwords need a salt and a deliberately slow hash.',
    },
    fr: {
      prompt: 'Choisissez le meilleur outil cryptographique pour chaque besoin.',
      rows: [
        'Vérifier qu’un fichier téléchargé n’a pas été modifié',
        'Prouver qui a approuvé un contrat, sans que cette personne puisse le nier ensuite',
        'Chiffrer rapidement un disque de 2 To',
        'Convenir d’une clé partagée sur un réseau non fiable',
        'Stocker les mots de passe des utilisateurs dans une base de données',
      ],
      choices: ['Signature numérique', 'Échange de clés Diffie-Hellman', 'Stéganographie', 'Hachage SHA-256', 'Hachage lent avec sel (Argon2)', 'Chiffrement symétrique AES-256', 'Tokenisation'],
      x: 'Un hachage montre si des données ont changé. Une signature faite avec une clé privée assure la non-répudiation. Le chiffrement symétrique est rapide sur de gros volumes. Diffie-Hellman crée une clé partagée sans la transmettre. Les mots de passe exigent un sel et un hachage volontairement lent.',
    },
    es: {
      prompt: 'Elige la mejor herramienta criptográfica para cada necesidad.',
      rows: [
        'Comprobar que un archivo descargado no fue modificado',
        'Probar quién aprobó un contrato, sin que esa persona pueda negarlo después',
        'Cifrar rápidamente un disco de 2 TB',
        'Acordar una clave compartida en una red no confiable',
        'Guardar las contraseñas de los usuarios en una base de datos',
      ],
      choices: ['Firma digital', 'Intercambio de claves Diffie-Hellman', 'Esteganografía', 'Hash SHA-256', 'Hash lento con sal (Argon2)', 'Cifrado simétrico AES-256', 'Tokenización'],
      x: 'Un hash muestra si los datos cambiaron. Una firma hecha con una clave privada aporta no repudio. El cifrado simétrico es rápido con muchos datos. Diffie-Hellman crea una clave compartida sin enviarla. Las contraseñas necesitan una sal y un hash lento a propósito.',
    },
  },
  {
    id: '81103c38-a717-46b4-85e3-ef8ca9c74c56',
    domain: 1,
    answers: [2, 4, 0, 5, 1, 3],
    en: {
      prompt: 'Match each control to its type.',
      rows: [
        'A badge reader keeps the server room door locked',
        'A sign says “Area under video surveillance”',
        'An alert reports a login from a new country',
        'A written policy tells staff to lock their screens',
        'A damaged server is restored from backup',
        'An old system that cannot be patched is isolated and watched more closely',
      ],
      choices: ['Detective', 'Corrective', 'Preventive', 'Compensating', 'Deterrent', 'Directive'],
      x: 'Preventive controls stop an event, deterrent controls discourage it and detective controls notice it. Corrective controls repair the damage, directive controls tell people what to do, and compensating controls stand in when the normal control is not possible.',
    },
    fr: {
      prompt: 'Associez chaque mesure de sécurité à son type.',
      rows: [
        'Un lecteur de badge garde verrouillée la porte de la salle des serveurs',
        'Un panneau indique « Zone sous vidéosurveillance »',
        'Une alerte signale une connexion depuis un nouveau pays',
        'Une politique écrite demande au personnel de verrouiller son écran',
        'Un serveur endommagé est restauré depuis une sauvegarde',
        'Un ancien système impossible à corriger est isolé et surveillé de plus près',
      ],
      choices: ['Détective', 'Corrective', 'Préventive', 'Compensatoire', 'Dissuasive', 'Directive'],
      x: 'Une mesure préventive bloque un événement, une mesure dissuasive le décourage et une mesure détective le repère. Une mesure corrective répare les dégâts, une mesure directive dit quoi faire, et une mesure compensatoire remplace la mesure habituelle quand elle est impossible.',
    },
    es: {
      prompt: 'Relaciona cada control con su tipo.',
      rows: [
        'Un lector de credenciales mantiene cerrada la puerta de la sala de servidores',
        'Un cartel dice «Zona bajo videovigilancia»',
        'Una alerta avisa de un inicio de sesión desde un país nuevo',
        'Una política escrita pide al personal que bloquee su pantalla',
        'Un servidor dañado se restaura desde una copia de seguridad',
        'Un sistema antiguo que no se puede parchear se aísla y se vigila más de cerca',
      ],
      choices: ['Detectivo', 'Correctivo', 'Preventivo', 'Compensatorio', 'Disuasorio', 'Directivo'],
      x: 'Un control preventivo impide un evento, uno disuasorio lo desalienta y uno detectivo lo descubre. Un control correctivo repara el daño, uno directivo indica qué hacer, y uno compensatorio sustituye al control normal cuando este no es posible.',
    },
  },

  // ---------- Domain 2 ----------
  {
    id: '4be29b6a-c92a-49e6-a21d-2f5877e99cef',
    domain: 2,
    answers: [4, 1, 6, 0, 3],
    en: {
      prompt: 'Your team sees these signs. Name each attack.',
      rows: [
        'One common password is tried once on hundreds of accounts',
        'Thousands of passwords are tried on one account',
        'Logins and passwords leaked from another site are tried on yours',
        "A login form receives: ' OR 1=1 --",
        'A saved comment runs a script in every visitor’s browser',
      ],
      choices: ['SQL injection', 'Brute force', 'Directory traversal', 'Stored cross-site scripting (XSS)', 'Password spraying', 'On-path attack', 'Credential stuffing'],
      x: 'Spraying uses few passwords on many accounts to avoid lockouts; brute force uses many passwords on one account. Credential stuffing reuses leaked pairs. SQL injection changes a database query, while stored XSS runs in the visitors’ browsers.',
    },
    fr: {
      prompt: 'Votre équipe observe ces signes. Nommez chaque attaque.',
      rows: [
        'Un mot de passe courant est essayé une fois sur des centaines de comptes',
        'Des milliers de mots de passe sont essayés sur un seul compte',
        'Des identifiants et mots de passe volés sur un autre site sont essayés sur le vôtre',
        "Un formulaire de connexion reçoit : ' OR 1=1 --",
        'Un commentaire enregistré exécute un script dans le navigateur de chaque visiteur',
      ],
      choices: ['Injection SQL', 'Force brute', 'Traversée de répertoires', 'Script intersites stocké (XSS)', 'Pulvérisation de mots de passe (password spraying)', 'Attaque de l’intercepteur (on-path)', 'Bourrage d’identifiants (credential stuffing)'],
      x: 'La pulvérisation essaie peu de mots de passe sur beaucoup de comptes pour éviter le verrouillage ; la force brute en essaie beaucoup sur un seul compte. Le bourrage d’identifiants réutilise des paires volées. L’injection SQL modifie une requête de base de données, alors que le XSS stocké s’exécute dans le navigateur des visiteurs.',
    },
    es: {
      prompt: 'Tu equipo observa estas señales. Nombra cada ataque.',
      rows: [
        'Se prueba una contraseña común una vez en cientos de cuentas',
        'Se prueban miles de contraseñas en una sola cuenta',
        'Se prueban en tu sitio usuarios y contraseñas robados de otro sitio',
        "Un formulario de inicio de sesión recibe: ' OR 1=1 --",
        'Un comentario guardado ejecuta un script en el navegador de cada visitante',
      ],
      choices: ['Inyección SQL', 'Fuerza bruta', 'Salto de directorio', 'Secuencias de comandos entre sitios almacenadas (XSS)', 'Rociado de contraseñas (password spraying)', 'Ataque de intermediario (on-path)', 'Relleno de credenciales (credential stuffing)'],
      x: 'El rociado prueba pocas contraseñas en muchas cuentas para evitar bloqueos; la fuerza bruta prueba muchas en una sola cuenta. El relleno de credenciales reutiliza pares robados. La inyección SQL cambia una consulta de base de datos, mientras que el XSS almacenado se ejecuta en el navegador de los visitantes.',
    },
  },
  {
    id: '861d97f0-13ec-4409-8d59-5fa807b5892a',
    domain: 2,
    answers: [1, 2, 0, 3],
    en: {
      prompt: 'An employee of Harbor Bank (harbor-bank.example) received this email. Analyze it.',
      exhibit: 'From:      "IT Support" <support@harb0r-bank.example>\nReply-To:  helpdesk@mail-reset.example\nSubject:   Your password expires in 30 minutes\n\nKeep your access: https://portal.harbor-bank.example\n(real link: https://harb0r-bank.example/login)',
      rows: ['Trick used in the sender’s domain', 'Pressure used on the reader', 'Address that would receive a reply', 'What the employee should do'],
      choices: [
        ['DNS poisoning', 'Typosquatting (lookalike domain)', 'Domain hijacking', 'Watering hole'],
        ['Consensus', 'Familiarity', 'Urgency', 'Bribery'],
        ['helpdesk@mail-reset.example', 'support@harb0r-bank.example', 'support@harbor-bank.example', 'portal@harbor-bank.example'],
        ['Reply to ask if it is real', 'Open the link to check it', 'Forward it to colleagues as a warning', 'Report it to the security team and not click'],
      ],
      x: 'The domain uses a zero in place of the letter “o”. The 30-minute limit creates urgency. Replies follow the Reply-To address, not the From address. Reporting lets the security team block the message for everyone.',
    },
    fr: {
      prompt: 'Une personne employée par Harbor Bank (harbor-bank.example) a reçu ce courriel. Analysez-le.',
      exhibit: 'From:      "Support TI" <support@harb0r-bank.example>\nReply-To:  helpdesk@mail-reset.example\nSubject:   Votre mot de passe expire dans 30 minutes\n\nGardez votre accès : https://portal.harbor-bank.example\n(lien réel : https://harb0r-bank.example/login)',
      rows: ['Ruse utilisée dans le domaine de l’expéditeur', 'Pression exercée sur la personne qui lit', 'Adresse qui recevrait une réponse', 'Ce que cette personne doit faire'],
      choices: [
        ['Empoisonnement DNS', 'Typosquattage (domaine ressemblant)', 'Détournement de domaine', 'Point d’eau (watering hole)'],
        ['Consensus', 'Familiarité', 'Urgence', 'Corruption'],
        ['helpdesk@mail-reset.example', 'support@harb0r-bank.example', 'support@harbor-bank.example', 'portal@harbor-bank.example'],
        ['Répondre pour demander si c’est vrai', 'Ouvrir le lien pour vérifier', 'Le transférer aux collègues pour les avertir', 'Le signaler à l’équipe de sécurité sans cliquer'],
      ],
      x: 'Le domaine contient un zéro à la place de la lettre « o ». La limite de 30 minutes crée l’urgence. Les réponses partent vers l’adresse Reply-To, pas vers l’adresse From. Le signalement permet à l’équipe de sécurité de bloquer le message pour tout le monde.',
    },
    es: {
      prompt: 'Una persona empleada de Harbor Bank (harbor-bank.example) recibió este correo. Analízalo.',
      exhibit: 'From:      "Soporte TI" <support@harb0r-bank.example>\nReply-To:  helpdesk@mail-reset.example\nSubject:   Su contraseña vence en 30 minutos\n\nConserve su acceso: https://portal.harbor-bank.example\n(enlace real: https://harb0r-bank.example/login)',
      rows: ['Truco usado en el dominio del remitente', 'Presión ejercida sobre quien lee', 'Dirección que recibiría una respuesta', 'Lo que debe hacer esta persona'],
      choices: [
        ['Envenenamiento de DNS', 'Typosquatting (dominio parecido)', 'Secuestro de dominio', 'Abrevadero (watering hole)'],
        ['Consenso', 'Familiaridad', 'Urgencia', 'Soborno'],
        ['helpdesk@mail-reset.example', 'support@harb0r-bank.example', 'support@harbor-bank.example', 'portal@harbor-bank.example'],
        ['Responder para preguntar si es real', 'Abrir el enlace para comprobarlo', 'Reenviarlo a sus colegas como aviso', 'Informar al equipo de seguridad sin hacer clic'],
      ],
      x: 'El dominio usa un cero en lugar de la letra «o». El límite de 30 minutos crea urgencia. Las respuestas van a la dirección Reply-To, no a la dirección From. Informar permite al equipo de seguridad bloquear el mensaje para todos.',
    },
  },
  {
    id: 'a97f22a7-6f01-40e5-92d5-fc756ce2ec62',
    domain: 2,
    answers: [5, 2, 0, 6, 3],
    en: {
      prompt: 'Choose the best fix for each weakness.',
      rows: [
        'A web form puts user input straight into a database query',
        'A medical device no longer receives patches but must stay in use',
        'A new camera still uses the factory password',
        'Staff reuse passwords that were leaked elsewhere',
        'Laptops holding customer files are often stolen',
      ],
      choices: ['Change the default credentials', 'Load balancing', 'Network segmentation', 'Full disk encryption', 'Key escrow', 'Parameterized queries', 'Multifactor authentication'],
      x: 'Parameterized queries keep input separate from commands. Segmentation limits who can reach a device that cannot be patched. A second factor stops a stolen password from being enough. Disk encryption makes the files on a stolen laptop unreadable.',
    },
    fr: {
      prompt: 'Choisissez la meilleure correction pour chaque faiblesse.',
      rows: [
        'Un formulaire web place la saisie de l’utilisateur directement dans une requête de base de données',
        'Un appareil médical ne reçoit plus de correctifs mais doit rester en service',
        'Une nouvelle caméra utilise encore le mot de passe d’usine',
        'Le personnel réutilise des mots de passe divulgués ailleurs',
        'Des portables contenant des fichiers clients sont souvent volés',
      ],
      choices: ['Changer les identifiants par défaut', 'Répartition de charge', 'Segmentation du réseau', 'Chiffrement complet du disque', 'Séquestre de clés', 'Requêtes paramétrées', 'Authentification multifacteur'],
      x: 'Les requêtes paramétrées séparent la saisie des commandes. La segmentation limite l’accès à un appareil impossible à corriger. Avec un second facteur, un mot de passe volé ne suffit plus. Le chiffrement du disque rend illisibles les fichiers d’un portable volé.',
    },
    es: {
      prompt: 'Elige la mejor corrección para cada debilidad.',
      rows: [
        'Un formulario web pone los datos del usuario directamente en una consulta de base de datos',
        'Un dispositivo médico ya no recibe parches pero debe seguir en uso',
        'Una cámara nueva todavía usa la contraseña de fábrica',
        'El personal reutiliza contraseñas filtradas en otros sitios',
        'A menudo roban portátiles con archivos de clientes',
      ],
      choices: ['Cambiar las credenciales predeterminadas', 'Balanceo de carga', 'Segmentación de la red', 'Cifrado de disco completo', 'Custodia de claves', 'Consultas parametrizadas', 'Autenticación multifactor'],
      x: 'Las consultas parametrizadas separan los datos de los comandos. La segmentación limita quién llega a un dispositivo que no se puede parchear. Con un segundo factor, una contraseña robada no basta. El cifrado de disco hace ilegibles los archivos de un portátil robado.',
    },
  },

  // ---------- Domain 3 ----------
  {
    id: '706fc5d8-4eac-43c7-ab57-f16d7d4ae209',
    domain: 3,
    answers: [2, 0, 1, 2, 1],
    en: {
      prompt: 'Complete the firewall rules. The first matching rule wins. Anyone may reach the web server over HTTPS only. The admin PC (10.0.5.20) may also manage it over SSH. Internal users may browse the Internet over HTTPS only. Everything else is blocked.',
      exhibit: 'Rule  Source      Destination   Port   Action\n1     any         203.0.113.10  [A]    Permit\n2     10.0.5.20   203.0.113.10  [B]    Permit\n3     any         203.0.113.10  any    [C]\n4     10.0.0.0/8  any           [D]    Permit\n5     any         any           any    [E]',
      rows: ['[A] Port', '[B] Port', '[C] Action', '[D] Port', '[E] Action'],
      choices: [['22', '80', '443', '3389'], ['22', '80', '443', '3389'], ['Permit', 'Deny'], ['22', '80', '443', '3389'], ['Permit', 'Deny']],
      x: 'HTTPS uses port 443 and SSH uses port 22. Rule 3 blocks all other traffic to the web server. Rule 5 is the final “deny all”: whatever no rule allows is refused.',
    },
    fr: {
      prompt: 'Complétez les règles du pare-feu. La première règle qui correspond s’applique. Tout le monde peut joindre le serveur web, en HTTPS seulement. Le poste d’administration (10.0.5.20) peut aussi le gérer en SSH. Les utilisateurs internes peuvent naviguer sur Internet en HTTPS seulement. Tout le reste est bloqué.',
      exhibit: 'Règle  Source      Destination   Port   Action\n1      any         203.0.113.10  [A]    Autoriser\n2      10.0.5.20   203.0.113.10  [B]    Autoriser\n3      any         203.0.113.10  any    [C]\n4      10.0.0.0/8  any           [D]    Autoriser\n5      any         any           any    [E]',
      rows: ['[A] Port', '[B] Port', '[C] Action', '[D] Port', '[E] Action'],
      choices: [['22', '80', '443', '3389'], ['22', '80', '443', '3389'], ['Autoriser', 'Refuser'], ['22', '80', '443', '3389'], ['Autoriser', 'Refuser']],
      x: 'HTTPS utilise le port 443 et SSH le port 22. La règle 3 bloque tout autre trafic vers le serveur web. La règle 5 est le « tout refuser » final : ce qu’aucune règle n’autorise est refusé.',
    },
    es: {
      prompt: 'Completa las reglas del cortafuegos. Se aplica la primera regla que coincide. Cualquiera puede llegar al servidor web, solo por HTTPS. El equipo de administración (10.0.5.20) también puede gestionarlo por SSH. Los usuarios internos pueden navegar por Internet solo por HTTPS. Todo lo demás se bloquea.',
      exhibit: 'Regla  Origen      Destino       Puerto  Acción\n1      any         203.0.113.10  [A]     Permitir\n2      10.0.5.20   203.0.113.10  [B]     Permitir\n3      any         203.0.113.10  any     [C]\n4      10.0.0.0/8  any           [D]     Permitir\n5      any         any           any     [E]',
      rows: ['[A] Puerto', '[B] Puerto', '[C] Acción', '[D] Puerto', '[E] Acción'],
      choices: [['22', '80', '443', '3389'], ['22', '80', '443', '3389'], ['Permitir', 'Denegar'], ['22', '80', '443', '3389'], ['Permitir', 'Denegar']],
      x: 'HTTPS usa el puerto 443 y SSH el puerto 22. La regla 3 bloquea cualquier otro tráfico hacia el servidor web. La regla 5 es el «denegar todo» final: lo que ninguna regla permite se rechaza.',
    },
  },
  {
    id: '329aceb1-452d-4053-ad7d-d2bbb024cd93',
    domain: 3,
    answers: [4, 0, 2, 5, 1],
    en: {
      prompt: 'Choose the solution that meets each continuity need.',
      rows: [
        'A second site that takes over within minutes, with live data',
        'A second site with equipment, where recent data must still be restored',
        'The cheapest second site: space and power only',
        'Keep servers running for the few minutes before other power starts',
        'Keep servers running through a power cut that lasts all day',
      ],
      choices: ['Warm site', 'Generator', 'Cold site', 'RAID 1', 'Hot site', 'Uninterruptible power supply (UPS)'],
      x: 'Hot, warm and cold sites trade cost against recovery time. A UPS runs on batteries, so it only bridges a short gap. A generator with fuel covers long power cuts. RAID protects against a failed disk, not a lost site.',
    },
    fr: {
      prompt: 'Choisissez la solution qui répond à chaque besoin de continuité.',
      rows: [
        'Un second site qui prend le relais en quelques minutes, avec des données à jour',
        'Un second site équipé, où il faut encore restaurer les données récentes',
        'Le second site le moins cher : un local et l’électricité seulement',
        'Garder les serveurs en marche pendant les quelques minutes avant qu’une autre alimentation démarre',
        'Garder les serveurs en marche pendant une panne de courant qui dure toute la journée',
      ],
      choices: ['Site tiède (warm site)', 'Groupe électrogène', 'Site froid (cold site)', 'RAID 1', 'Site chaud (hot site)', 'Onduleur (UPS)'],
      x: 'Les sites chaud, tiède et froid opposent le coût au temps de reprise. Un onduleur fonctionne sur batterie : il ne couvre qu’une courte coupure. Un groupe électrogène avec du carburant couvre les longues pannes. Le RAID protège contre la panne d’un disque, pas contre la perte d’un site.',
    },
    es: {
      prompt: 'Elige la solución que cumple cada necesidad de continuidad.',
      rows: [
        'Un segundo sitio que toma el control en minutos, con datos al día',
        'Un segundo sitio con equipos, donde aún hay que restaurar los datos recientes',
        'El segundo sitio más barato: solo espacio y electricidad',
        'Mantener los servidores en marcha los pocos minutos antes de que arranque otra fuente de energía',
        'Mantener los servidores en marcha durante un corte de luz que dura todo el día',
      ],
      choices: ['Sitio templado (warm site)', 'Generador', 'Sitio frío (cold site)', 'RAID 1', 'Sitio caliente (hot site)', 'Sistema de alimentación ininterrumpida (UPS)'],
      x: 'Los sitios caliente, templado y frío equilibran costo y tiempo de recuperación. Un UPS funciona con baterías, así que solo cubre un corte breve. Un generador con combustible cubre cortes largos. RAID protege contra el fallo de un disco, no contra la pérdida de un sitio.',
    },
  },

  // ---------- Domain 4 ----------
  {
    id: 'e7b7c6bf-21b0-48d5-a850-001c0a52a4eb',
    domain: 4,
    answers: [3, 1, 2, 0],
    en: {
      prompt: 'Read the login log, then answer.',
      exhibit: '09:14:02 LOGIN_FAIL   user=amorin src=198.51.100.23\n09:14:03 LOGIN_FAIL   user=bchen  src=198.51.100.23\n09:14:05 LOGIN_FAIL   user=cdiaz  src=198.51.100.23\n09:14:06 LOGIN_FAIL   user=dlopez src=198.51.100.23\n09:14:08 LOGIN_OK     user=efaure src=198.51.100.23\n09:15:40 LOGIN_OK     user=bchen  src=10.0.4.18\n09:16:11 MFA_DISABLED user=efaure src=198.51.100.23\n09:17:30 DOWNLOAD     user=efaure file=payroll.xlsx',
      rows: ['Compromised account', 'Attacker’s address', 'Most likely attack', 'First action to contain it'],
      choices: [
        ['amorin', 'bchen', 'dlopez', 'efaure'],
        ['10.0.4.18', '198.51.100.23', '09:14:08', 'payroll.xlsx'],
        ['Brute force on one account', 'SQL injection', 'Password spraying', 'Denial of service'],
        ['Disable the account and end its sessions', 'Delete the log', 'Restore the payroll file from backup', 'Wait for the monthly review'],
      ],
      x: 'One address fails once on each of four accounts, then enters a fifth: that is password spraying. The successful login, the disabled MFA and the download point to efaure. Cutting the account’s access stops the damage; the log must be kept as evidence.',
    },
    fr: {
      prompt: 'Lisez le journal des connexions, puis répondez.',
      exhibit: '09:14:02 LOGIN_FAIL   user=amorin src=198.51.100.23\n09:14:03 LOGIN_FAIL   user=bchen  src=198.51.100.23\n09:14:05 LOGIN_FAIL   user=cdiaz  src=198.51.100.23\n09:14:06 LOGIN_FAIL   user=dlopez src=198.51.100.23\n09:14:08 LOGIN_OK     user=efaure src=198.51.100.23\n09:15:40 LOGIN_OK     user=bchen  src=10.0.4.18\n09:16:11 MFA_DISABLED user=efaure src=198.51.100.23\n09:17:30 DOWNLOAD     user=efaure file=payroll.xlsx',
      rows: ['Compte compromis', 'Adresse de l’attaquant', 'Attaque la plus probable', 'Première action pour la contenir'],
      choices: [
        ['amorin', 'bchen', 'dlopez', 'efaure'],
        ['10.0.4.18', '198.51.100.23', '09:14:08', 'payroll.xlsx'],
        ['Force brute sur un seul compte', 'Injection SQL', 'Pulvérisation de mots de passe (password spraying)', 'Déni de service'],
        ['Désactiver le compte et fermer ses sessions', 'Supprimer le journal', 'Restaurer le fichier de paie depuis une sauvegarde', 'Attendre la revue mensuelle'],
      ],
      x: 'Une même adresse échoue une fois sur quatre comptes, puis entre dans un cinquième : c’est une pulvérisation de mots de passe. La connexion réussie, la MFA désactivée et le téléchargement désignent efaure. Couper l’accès du compte arrête les dégâts ; le journal doit être conservé comme preuve.',
    },
    es: {
      prompt: 'Lee el registro de inicios de sesión y responde.',
      exhibit: '09:14:02 LOGIN_FAIL   user=amorin src=198.51.100.23\n09:14:03 LOGIN_FAIL   user=bchen  src=198.51.100.23\n09:14:05 LOGIN_FAIL   user=cdiaz  src=198.51.100.23\n09:14:06 LOGIN_FAIL   user=dlopez src=198.51.100.23\n09:14:08 LOGIN_OK     user=efaure src=198.51.100.23\n09:15:40 LOGIN_OK     user=bchen  src=10.0.4.18\n09:16:11 MFA_DISABLED user=efaure src=198.51.100.23\n09:17:30 DOWNLOAD     user=efaure file=payroll.xlsx',
      rows: ['Cuenta comprometida', 'Dirección del atacante', 'Ataque más probable', 'Primera acción para contenerlo'],
      choices: [
        ['amorin', 'bchen', 'dlopez', 'efaure'],
        ['10.0.4.18', '198.51.100.23', '09:14:08', 'payroll.xlsx'],
        ['Fuerza bruta sobre una cuenta', 'Inyección SQL', 'Rociado de contraseñas (password spraying)', 'Denegación de servicio'],
        ['Desactivar la cuenta y cerrar sus sesiones', 'Borrar el registro', 'Restaurar el archivo de nómina desde una copia', 'Esperar la revisión mensual'],
      ],
      x: 'Una misma dirección falla una vez en cuatro cuentas y luego entra en una quinta: es un rociado de contraseñas. El inicio de sesión correcto, la MFA desactivada y la descarga señalan a efaure. Cortar el acceso de la cuenta detiene el daño; el registro debe conservarse como prueba.',
    },
  },
  {
    id: 'a384580a-cea0-4a68-b5b6-dc207f799dcc',
    domain: 4,
    answers: [3, 5, 1, 0, 4],
    en: {
      prompt: 'Ransomware hits a laptop. Match each action to its incident response phase.',
      rows: [
        'Confirm the alert is real and find which machines are affected',
        'Disconnect the laptop from the network',
        'Remove the malware and close the hole it used',
        'Restore the files from a clean backup and return the laptop to work',
        'Hold a review meeting and update the playbook',
      ],
      choices: ['Recovery', 'Eradication', 'Preparation', 'Analysis', 'Lessons learned', 'Containment'],
      x: 'Analyze first, then contain so it cannot spread. Remove the cause before you restore, or the attack comes back. The review improves preparation for the next incident.',
    },
    fr: {
      prompt: 'Un rançongiciel touche un portable. Associez chaque action à sa phase de réponse aux incidents.',
      rows: [
        'Confirmer que l’alerte est réelle et trouver les machines touchées',
        'Déconnecter le portable du réseau',
        'Supprimer le logiciel malveillant et fermer la faille utilisée',
        'Restaurer les fichiers depuis une sauvegarde saine et remettre le portable en service',
        'Tenir une réunion de bilan et mettre à jour la procédure',
      ],
      choices: ['Rétablissement', 'Éradication', 'Préparation', 'Analyse', 'Retour d’expérience', 'Confinement'],
      x: 'Analysez d’abord, puis confinez pour empêcher la propagation. Supprimez la cause avant de restaurer, sinon l’attaque revient. Le bilan améliore la préparation au prochain incident.',
    },
    es: {
      prompt: 'Un ransomware afecta a un portátil. Relaciona cada acción con su fase de respuesta a incidentes.',
      rows: [
        'Confirmar que la alerta es real y encontrar los equipos afectados',
        'Desconectar el portátil de la red',
        'Eliminar el malware y cerrar la falla que usó',
        'Restaurar los archivos desde una copia limpia y devolver el portátil al trabajo',
        'Hacer una reunión de revisión y actualizar el procedimiento',
      ],
      choices: ['Recuperación', 'Erradicación', 'Preparación', 'Análisis', 'Lecciones aprendidas', 'Contención'],
      x: 'Primero analiza y luego contén para que no se propague. Elimina la causa antes de restaurar, o el ataque volverá. La revisión mejora la preparación para el próximo incidente.',
    },
  },
  {
    id: '90b86e79-2af4-416c-9713-dbc6045eaa29',
    domain: 4,
    answers: [2, 0, 3, 1],
    en: {
      prompt: 'Set up Wi-Fi for an office. Each employee signs in with their own identity, using certificates on both the device and the server. Visitors only need the Internet.',
      rows: ['Security mode for staff Wi-Fi', 'Server that checks staff identities', 'Authentication method for staff', 'Setup for visitors'],
      choices: [
        ['WEP', 'WPA3-Personal', 'WPA3-Enterprise', 'Open network'],
        ['RADIUS', 'DHCP', 'NTP', 'Syslog'],
        ['One shared password', 'MAC address filtering', 'WPS push button', 'EAP-TLS'],
        ['The staff network with a temporary password', 'A separate network with Internet access only', 'The staff network with a hidden name', 'A cable in the server room'],
      ],
      x: 'Enterprise mode gives each person their own login through a RADIUS server, using 802.1X. EAP-TLS uses certificates on both sides. A separate guest network keeps visitors away from internal systems.',
    },
    fr: {
      prompt: 'Configurez le Wi-Fi d’un bureau. Chaque membre du personnel se connecte avec sa propre identité, à l’aide de certificats sur l’appareil et sur le serveur. Les visiteurs ont seulement besoin d’Internet.',
      rows: ['Mode de sécurité du Wi-Fi du personnel', 'Serveur qui vérifie l’identité du personnel', 'Méthode d’authentification du personnel', 'Configuration pour les visiteurs'],
      choices: [
        ['WEP', 'WPA3-Personal', 'WPA3-Enterprise', 'Réseau ouvert'],
        ['RADIUS', 'DHCP', 'NTP', 'Syslog'],
        ['Un mot de passe partagé', 'Filtrage par adresse MAC', 'Bouton WPS', 'EAP-TLS'],
        ['Le réseau du personnel avec un mot de passe temporaire', 'Un réseau séparé avec accès à Internet seulement', 'Le réseau du personnel avec un nom masqué', 'Un câble dans la salle des serveurs'],
      ],
      x: 'Le mode Enterprise donne à chaque personne sa propre connexion par un serveur RADIUS, avec 802.1X. EAP-TLS utilise des certificats des deux côtés. Un réseau invité séparé tient les visiteurs loin des systèmes internes.',
    },
    es: {
      prompt: 'Configura el Wi-Fi de una oficina. Cada persona del equipo inicia sesión con su propia identidad, con certificados en el dispositivo y en el servidor. Los visitantes solo necesitan Internet.',
      rows: ['Modo de seguridad del Wi-Fi del personal', 'Servidor que comprueba la identidad del personal', 'Método de autenticación del personal', 'Configuración para los visitantes'],
      choices: [
        ['WEP', 'WPA3-Personal', 'WPA3-Enterprise', 'Red abierta'],
        ['RADIUS', 'DHCP', 'NTP', 'Syslog'],
        ['Una contraseña compartida', 'Filtrado por dirección MAC', 'Botón WPS', 'EAP-TLS'],
        ['La red del personal con una contraseña temporal', 'Una red separada con acceso solo a Internet', 'La red del personal con el nombre oculto', 'Un cable en la sala de servidores'],
      ],
      x: 'El modo Enterprise da a cada persona su propio acceso mediante un servidor RADIUS, con 802.1X. EAP-TLS usa certificados en ambos lados. Una red de invitados separada mantiene a los visitantes lejos de los sistemas internos.',
    },
  },

  // ---------- Domain 5 ----------
  {
    id: 'd61a08ef-9989-4adb-8753-7ab1ce70970c',
    domain: 5,
    answers: [1, 0, 3, 2],
    en: {
      prompt: 'Work out the risk, then decide whether to buy the control.',
      exhibit: 'Asset value:               $200,000\nLoss per flood:            25% of the value\nFloods today:              1 every 5 years\nFloods with the control:   1 every 10 years\nCost of the control:       $4,000 per year',
      rows: ['Single loss expectancy (SLE)', 'Annualized loss expectancy (ALE) today', 'ALE with the control', 'Decision'],
      choices: [
        ['$25,000', '$50,000', '$150,000', '$200,000'],
        ['$10,000', '$50,000', '$5,000', '$250,000'],
        ['$10,000', '$1,000', '$25,000', '$5,000'],
        ['Do not buy: it costs more than it saves', 'Buy: it saves $6,000 per year', 'Buy: it saves $1,000 per year', 'Do not buy: the risk does not change'],
      ],
      x: 'SLE = $200,000 × 25% = $50,000. ALE today = $50,000 × 0.2 = $10,000. With the control, ALE = $50,000 × 0.1 = $5,000. The loss falls by $5,000 a year and the control costs $4,000, so it saves $1,000 a year.',
    },
    fr: {
      prompt: 'Calculez le risque, puis décidez s’il faut acheter la mesure de sécurité.',
      exhibit: 'Valeur de l’actif :            200 000 $\nPerte par inondation :         25 % de la valeur\nInondations aujourd’hui :      1 tous les 5 ans\nInondations avec la mesure :   1 tous les 10 ans\nCoût de la mesure :            4 000 $ par an',
      rows: ['Perte unique attendue (SLE)', 'Perte annuelle attendue (ALE) aujourd’hui', 'ALE avec la mesure', 'Décision'],
      choices: [
        ['25 000 $', '50 000 $', '150 000 $', '200 000 $'],
        ['10 000 $', '50 000 $', '5 000 $', '250 000 $'],
        ['10 000 $', '1 000 $', '25 000 $', '5 000 $'],
        ['Ne pas acheter : elle coûte plus qu’elle ne rapporte', 'Acheter : elle économise 6 000 $ par an', 'Acheter : elle économise 1 000 $ par an', 'Ne pas acheter : le risque ne change pas'],
      ],
      x: 'SLE = 200 000 $ × 25 % = 50 000 $. ALE aujourd’hui = 50 000 $ × 0,2 = 10 000 $. Avec la mesure, ALE = 50 000 $ × 0,1 = 5 000 $. La perte baisse de 5 000 $ par an et la mesure coûte 4 000 $ : elle économise donc 1 000 $ par an.',
    },
    es: {
      prompt: 'Calcula el riesgo y decide si conviene comprar el control.',
      exhibit: 'Valor del activo:              $200,000\nPérdida por inundación:        25 % del valor\nInundaciones hoy:              1 cada 5 años\nInundaciones con el control:   1 cada 10 años\nCosto del control:             $4,000 al año',
      rows: ['Expectativa de pérdida única (SLE)', 'Expectativa de pérdida anual (ALE) hoy', 'ALE con el control', 'Decisión'],
      choices: [
        ['$25,000', '$50,000', '$150,000', '$200,000'],
        ['$10,000', '$50,000', '$5,000', '$250,000'],
        ['$10,000', '$1,000', '$25,000', '$5,000'],
        ['No comprar: cuesta más de lo que ahorra', 'Comprar: ahorra $6,000 al año', 'Comprar: ahorra $1,000 al año', 'No comprar: el riesgo no cambia'],
      ],
      x: 'SLE = $200,000 × 25 % = $50,000. ALE hoy = $50,000 × 0.2 = $10,000. Con el control, ALE = $50,000 × 0.1 = $5,000. La pérdida baja $5,000 al año y el control cuesta $4,000, así que ahorra $1,000 al año.',
    },
  },
  {
    id: 'b1495917-deb3-46a2-9fe2-e1eda404b457',
    domain: 5,
    answers: [2, 4, 0, 5, 1],
    en: {
      prompt: 'Choose the right agreement for each situation.',
      rows: [
        'A cloud provider promises 99.9% uptime, with a refund if it fails',
        'A supplier must keep your designs confidential',
        'General terms that will cover all future projects with a supplier',
        'The tasks, dates and price of one project',
        'Two companies share the ownership and profits of a joint business',
      ],
      choices: ['Master service agreement (MSA)', 'Business partners agreement (BPA)', 'Service-level agreement (SLA)', 'Memorandum of understanding (MOU)', 'Non-disclosure agreement (NDA)', 'Statement of work (SOW)'],
      x: 'An SLA sets measurable service levels. An NDA protects confidential information. An MSA sets the general terms, and a SOW describes each project under it. A BPA sets out how partners share ownership, profits and duties.',
    },
    fr: {
      prompt: 'Choisissez le bon accord pour chaque situation.',
      rows: [
        'Un fournisseur cloud promet 99,9 % de disponibilité, avec un remboursement en cas d’échec',
        'Un fournisseur doit garder vos plans confidentiels',
        'Des conditions générales qui couvriront tous les projets futurs avec un fournisseur',
        'Les tâches, les dates et le prix d’un projet',
        'Deux entreprises partagent la propriété et les profits d’une activité commune',
      ],
      choices: ['Contrat-cadre de services (MSA)', 'Accord de partenariat commercial (BPA)', 'Accord de niveau de service (SLA)', 'Protocole d’entente (MOU)', 'Accord de confidentialité (NDA)', 'Énoncé des travaux (SOW)'],
      x: 'Un SLA fixe des niveaux de service mesurables. Un NDA protège les informations confidentielles. Un MSA fixe les conditions générales, et un SOW décrit chaque projet qui en dépend. Un BPA précise comment les partenaires partagent la propriété, les profits et les tâches.',
    },
    es: {
      prompt: 'Elige el acuerdo correcto para cada situación.',
      rows: [
        'Un proveedor de nube promete 99.9 % de disponibilidad, con reembolso si no cumple',
        'Un proveedor debe mantener confidenciales tus diseños',
        'Condiciones generales que cubrirán todos los proyectos futuros con un proveedor',
        'Las tareas, las fechas y el precio de un proyecto',
        'Dos empresas comparten la propiedad y las ganancias de un negocio conjunto',
      ],
      choices: ['Acuerdo marco de servicios (MSA)', 'Acuerdo de socios comerciales (BPA)', 'Acuerdo de nivel de servicio (SLA)', 'Memorando de entendimiento (MOU)', 'Acuerdo de confidencialidad (NDA)', 'Declaración de trabajo (SOW)'],
      x: 'Un SLA fija niveles de servicio medibles. Un NDA protege la información confidencial. Un MSA fija las condiciones generales y un SOW describe cada proyecto bajo ese marco. Un BPA establece cómo los socios comparten la propiedad, las ganancias y las tareas.',
    },
  },
];
