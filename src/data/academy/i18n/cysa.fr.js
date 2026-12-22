// Traduction fr-FR (français de France, registre « vous ») des decks
// CySA+ cysa-soc-foundations … cysa-reporting (8 decks, 199 cartes,
// aucun puzzle ; les 3 derniers decks ajoutés le 2026-12-22, cours
// complet) — tranche cartes qui accompagne les leçons CySA+
// traduites (8/8). SOURCE D'AUTEUR UNIQUEMENT : lue par
// scripts/export-content.mjs via cardsI18n.js ; ne jamais importer
// depuis le code de l'application (les réponses premium ne doivent
// pas entrer dans le bundle public). Règle de l'UUID partagé :
// chaque traduction recouvre l'UUID anglais de la même carte (la
// progression est clé par UUID), jamais un nouvel UUID ni un rev
// augmenté. Commandes, code et acronymes restent en anglais. Rangs
// de longueur de la bonne réponse quasi uniformes, dans le
// garde-fou 20–30 % de l'exportateur. Titres et résumés repris de
// la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cysa-soc-foundations": {
    "cards": {
      "91a94d5e-038a-4d18-b198-4de9937fc593": {
        "a": "Trier les alertes entrantes et escalader les incidents confirmés",
        "q": "Quel est le rôle principal d'un analyste SOC de niveau 1 ?",
        "wrong": [
          "Écrire et régler les règles de corrélation du SIEM, dans ce cadre",
          "Rétroconcevoir les échantillons de logiciels malveillants tirés des incidents escaladés",
          "Mener des chasses aux menaces fondées sur le nouveau renseignement, en usage normal"
        ],
        "x": "Le niveau 1 filtre le bruit et fait l'investigation initiale ; le niveau 2 fait l'analyse approfondie et le niveau 3 la chasse aux menaces."
      },
      "2b2ec984-c12b-40aa-9ef1-36ff4f58e7e9": {
        "a": "Un vrai positif est une alerte pour un événement malveillant réel",
        "q": "Qu'est-ce qui distingue un vrai positif d'un faux positif ?",
        "wrong": [
          "Un vrai positif est toute alerte notée gravité critique, dans ce système",
          "Un vrai positif est une alerte que le SOAR a fermée automatiquement",
          "Un vrai positif est une vraie attaque que le SIEM n'a pas alertée"
        ],
        "x": "Un faux négatif — une attaque manquée — est le résultat le plus dangereux."
      },
      "31e52646-16b4-43ca-8d21-ec37d1dd6cf2": {
        "a": "Les analystes deviennent désensibilisés par l'excès de faux positifs et risquent de manquer de vraies menaces",
        "q": "Qu'est-ce que la fatigue des alertes ?",
        "wrong": [
          "Le SIEM abandonne les événements une fois le volume sous licence dépassé",
          "Les analystes sont usés par de longs quarts de nuit, quelle que soit la qualité des alertes qu'ils voient",
          "Les attaquants inondent le SOC d'alertes pour couvrir une vraie intrusion, dans un environnement de production typique, dans bien des cas"
        ],
        "x": "Résolue par le réglage, la corrélation et l'automatisation SOAR."
      },
      "e72fcb5d-e427-4f69-871b-2a716f84c978": {
        "a": "Collecte, normalise et corrèle les journaux pour détecter les événements de sécurité, dans ce service",
        "q": "Que fait un SIEM ?",
        "wrong": [
          "Inspecte le trafic en ligne au périmètre et abandonne les paquets malveillants avant leur arrivée",
          "Stocke les journaux chiffrés pour la conformité seulement, dans les conditions décrites ici, dans l'ensemble",
          "Remplace les agents EDR sur les terminaux"
        ],
        "x": "Il fournit une visibilité centrale ; il ne bloque pas le trafic en ligne."
      },
      "ca9ade68-ac56-4924-aa12-b26dcddd548c": {
        "a": "Pare-feu, IDS/IPS, EDR, serveurs, systèmes d'identité et journaux d'audit du cloud",
        "q": "Quelles sources de données alimentent typiquement un SIEM ?",
        "wrong": [
          "Détections antivirus seulement, car ce sont les événements de plus haute fidélité, sur cette base",
          "Journaux de passerelle d'e-mail et de proxy web seulement",
          "Enregistrements NetFlow seulement, parce qu'ils couvrent chaque hôte, comme de règle"
        ],
        "x": "L'ampleur de la télémétrie détermine la qualité de détection."
      },
      "ac3857d9-9d70-4341-8077-38a1e3fa53e1": {
        "a": "Convertir les journaux de différents formats en un schéma commun",
        "q": "Qu'est-ce que la normalisation des journaux ?",
        "wrong": [
          "Compresser les anciens journaux pour que plus de mois d'historique tiennent sur le même disque",
          "Chiffrer les journaux en transit vers le collecteur, pour ce déploiement",
          "Supprimer les événements en double avant le stockage, dans un environnement typique"
        ],
        "x": "La normalisation permet la corrélation entre fournisseurs et produits."
      },
      "1e9b855b-6373-4da5-aadf-edc716bc1e3f": {
        "a": "Un événement est toute occurrence observable ; un incident est une violation de politique ou de sécurité confirmée, dans la plupart des installations",
        "q": "Quelle est la différence entre un événement et un incident ?",
        "wrong": [
          "Ce sont des synonymes dans la terminologie du NIST",
          "Un incident est toute occurrence observable ; un événement est une violation confirmée",
          "Un événement exige toujours une notification de brèche"
        ],
        "x": "Seuls les incidents déclenchent le processus formel de réponse aux incidents."
      },
      "93fb51eb-5a82-43ad-9b86-b2da80221b78": {
        "a": "La liste priorisée d'alertes que les analystes traitent, pour ce réseau",
        "q": "Qu'est-ce que la file d'alertes dans le flux de travail du SOC ?",
        "wrong": [
          "La liste des demandes de changement de pare-feu attendant l'approbation de l'équipe de sécurité",
          "Le calendrier des analyses et des tâches de sauvegarde, comme typiquement mis en œuvre en pratique",
          "La liste des systèmes attendant des correctifs, dans des conditions de production typiques"
        ],
        "x": "Priorisée par gravité, criticité de l'actif et contexte de renseignement sur les menaces."
      },
      "35632d64-9cd3-421d-827f-522f5a2491f1": {
        "a": "Le temps moyen entre la compromission et la détection",
        "q": "Qu'est-ce que le temps moyen de détection (MTTD) ?",
        "wrong": [
          "Le temps moyen entre la publication du correctif et le déploiement",
          "Le temps moyen entre la détection et le confinement",
          "Le temps moyen pour restaurer depuis une sauvegarde, en tant que tel"
        ],
        "x": "Un MTTD plus bas limite le temps de présence de l'attaquant."
      },
      "20e6dc33-045e-438d-be3a-82489879ac81": {
        "a": "Le temps moyen entre la détection et le confinement ou la remédiation",
        "q": "Qu'est-ce que le temps moyen de réponse (MTTR) ?",
        "wrong": [
          "Le temps moyen entre la compromission initiale et la première détection par le SOC",
          "Le temps moyen pour provisionner un nouveau compte, dans le cadre des pratiques d'exploitation standard",
          "Le temps moyen qu'un ticket attend dans la file, dans le cas présent"
        ],
        "x": "Un indicateur clé d'efficacité du SOC suivi dans le temps."
      },
      "4c68d754-7a86-4220-bd6d-ed45f487171b": {
        "a": "Combien de temps un attaquant reste non détecté dans l'environnement",
        "q": "Qu'est-ce que le temps de présence ?",
        "wrong": [
          "Combien de temps la session d'un utilisateur reste active avant que le fournisseur d'identité l'expire",
          "Combien de temps le SIEM garde les journaux cherchables, comme typiquement mis en œuvre",
          "Combien de temps une alerte attend avant le tri, dans cette configuration"
        ],
        "x": "Les moyennes du secteur se mesurent en jours à semaines ; la chasse le réduit."
      },
      "22c06984-5e32-4dfb-8e77-94018cb0aec4": {
        "a": "Une procédure documentée étape par étape pour traiter un type d'alerte précis",
        "q": "Qu'est-ce qu'un runbook ?",
        "wrong": [
          "Un inventaire des comptes privilégiés, leurs propriétaires et quand chacun a été revu pour la dernière fois",
          "Un diagramme de la topologie et des zones du réseau, comme couramment configuré en production, sur cette base",
          "Un rapport de la dernière analyse de vulnérabilités"
        ],
        "x": "Les runbooks assurent une réponse cohérente du niveau 1."
      },
      "6d821a53-910c-4f0f-89dc-b73bd84dfcea": {
        "a": "Un plan de réponse conditionnel plus large reliant plusieurs runbooks, outils et décisions",
        "q": "Qu'est-ce qu'un playbook ?",
        "wrong": [
          "Une seule liste de contrôle fixe pour un type d'alerte",
          "Un catalogue des règles de détection du SOC",
          "Un roulement de quels analystes sont en quart et qui est de garde pour chaque niveau d'escalade"
        ],
        "x": "Les plateformes SOAR automatisent les playbooks."
      },
      "13447ab7-16f1-49c7-bbad-c2ceaef3723e": {
        "a": "Ajouter automatiquement du contexte à un ticket",
        "q": "Qu'est-ce que l'enrichissement de ticket ?",
        "wrong": [
          "Fusionner les tickets en double en un, en effet",
          "Acheminer les tickets vers le prochain analyste libre, dans l'ensemble",
          "Fermer les tickets qui correspondent à un faux positif connu"
        ],
        "x": "L'enrichissement accélère les décisions de tri."
      },
      "91e20345-6b65-40f9-ace8-a1d7a5a76c5e": {
        "a": "La gravité est l'impact technique de l'événement ; la priorité est l'ordre de réponse, sous les hypothèses habituelles",
        "q": "Comment la gravité et la priorité diffèrent-elles dans le tri ?",
        "wrong": [
          "Ce sont des étiquettes identiques dans la plupart des SIEM",
          "La priorité est l'impact technique ; la gravité est l'ordre de réponse",
          "La gravité ne s'applique qu'aux alertes de logiciels malveillants"
        ],
        "x": "Un contrôleur de domaine compromis passe avant un serveur d'impression compromis."
      },
      "361adec1-5218-4086-b062-be981f00ad00": {
        "a": "Tri niveau 1 → investigation niveau 2 → chasse et réponse niveau 3 → direction, dans la plupart des environnements",
        "q": "Quel est le chemin d'escalade typique du SOC ?",
        "wrong": [
          "Chasse niveau 3 → tri niveau 1 → investigation niveau 2 → direction",
          "Analyste → direction → juridique, en sautant les niveaux",
          "Chaque analyste escalade directement au RSSI"
        ],
        "x": "Le chemin est défini dans le plan de réponse aux incidents."
      },
      "5ac8c3db-4097-4d00-9be3-5d8248c2cbab": {
        "a": "Un profil de comportement normal utilisé pour repérer les anomalies",
        "q": "Qu'est-ce qu'une ligne de base dans la surveillance de sécurité ?",
        "wrong": [
          "La configuration minimale que chaque serveur doit respecter, comme conçu",
          "Une copie de sauvegarde d'une image système connue bonne, en principe",
          "La règle de refus par défaut à la fin d'une politique de pare-feu"
        ],
        "x": "Les écarts par rapport à la ligne de base déclenchent l'investigation."
      },
      "2e8b701e-2649-41a8-bc93-80e2a3d3c1bf": {
        "a": "Les systèmes plus importants élèvent la priorité de réponse d'une alerte",
        "q": "Pourquoi la criticité de l'actif compte-t-elle dans le tri des alertes ?",
        "wrong": [
          "Elle définit le coût de licence SIEM par actif, dans une configuration standard",
          "Elle décide quel niveau d'analyste traite l'alerte, dans ce cas",
          "Rien, parce que la gravité seule décide l'ordre de réponse pour chaque alerte"
        ],
        "x": "Une alerte de contrôleur de domaine passe avant une alerte de serveur d'impression."
      },
      "c7af978f-7906-4281-bf6e-d47b20b15cad": {
        "a": "Un IDS alerte pour revue par l'analyste ; un IPS bloque en ligne",
        "q": "Comment IDS et IPS diffèrent-ils dans le flux de travail du SOC ?",
        "wrong": [
          "C'est le même appareil tournant dans deux modes de licence différents",
          "Un IDS bloque en ligne ; un IPS ne fait qu'alerter, comme énoncé ici",
          "Un IPS ne peut pas générer de journaux pour le SIEM, dans la plupart des installations"
        ],
        "x": "Des règles IPS mal réglées peuvent perturber le trafic d'affaires légitime."
      },
      "a29e05e8-a777-4e1f-925b-5be3609a1bb5": {
        "a": "La collecte et l'analyse continues de la télémétrie de sécurité",
        "q": "Qu'est-ce que la surveillance continue ?",
        "wrong": [
          "Un test d'intrusion annuel des systèmes critiques par une firme externe",
          "Une revue trimestrielle des droits d'accès des utilisateurs, dans un environnement de production typique",
          "Un audit annuel contre un cadre de contrôle, avec cette approche"
        ],
        "x": "Exigée par des cadres comme le NIST CSF ; pas un audit une fois par an."
      },
      "592d9b70-c2b6-4aee-a6e6-20e3554f05e5": {
        "a": "Accès accordé par utilisateur, appareil et application après vérification, au lieu de faire confiance à tout dans le réseau",
        "q": "Qu'est-ce que l'architecture réseau Zero Trust (ZTNA) ?",
        "wrong": [
          "Une règle de pare-feu qui bloque tout le trafic entrant par défaut, pour que rien de l'extérieur du réseau ne puisse jamais atteindre un système interne",
          "Un VPN qui donne aux utilisateurs à distance un accès complet au réseau interne",
          "Une conception de réseau qui fait confiance à tous les appareils déjà connectés au LAN d'entreprise"
        ],
        "x": "ZTNA remplace la confiance implicite par une vérification explicite à chaque demande d'accès."
      },
      "4086846a-74a4-4112-b50e-70460dfbd7d8": {
        "a": "Fonctions de réseau et de sécurité comme SWG, CASB et ZTNA livrées depuis le cloud",
        "q": "Qu'est-ce que le secure access service edge (SASE) ?",
        "wrong": [
          "Un appareil matériel qui inspecte le trafic au périmètre du centre de données seulement, en règle générale",
          "Un service de sauvegarde qui réplique les données cloud vers le stockage sur site, comme habituellement déployé",
          "Un protocole pour chiffrer le trafic entre deux bureaux de succursale, conformément à la pratique standard"
        ],
        "x": "Les travailleurs à distance obtiennent les mêmes contrôles que les travailleurs au bureau."
      },
      "a0058e18-af72-4f21-bc4d-c9d2cffb21f9": {
        "a": "Met en coffre et fait tourner les identifiants d'administrateur et contrôle les sessions privilégiées",
        "q": "Que fait la gestion des accès privilégiés (PAM) ?",
        "wrong": [
          "Accorde à chaque utilisateur des droits d'administrateur pour que le travail ne soit jamais bloqué, pour la charge décrite",
          "Stocke les mots de passe dans un tableur partagé auquel l'équipe peut accéder, d'après les conditions données",
          "Désactive l'authentification multifacteur pour les comptes de service, pour l'environnement visé, selon le cas présenté"
        ],
        "x": "Les identifiants d'administrateur volés sont le chemin le plus rapide vers la compromission du domaine."
      },
      "46c013bd-77f7-45d1-b941-83ed5d0912d6": {
        "a": "Ingestion, configuration, intégrité et sécurité, synchronisation du temps et rétention, dans des circonstances ordinaires",
        "q": "Quels concepts de journalisation comptent pour un analyste SOC ?",
        "wrong": [
          "Compression, déduplication et codage couleur des fichiers journaux",
          "Combien d'analystes sont en quart et quelle file chacun travaille",
          "La marque du SIEM et la taille de sa licence"
        ],
        "x": "Une horloge fausse ou un journal falsifié rend les preuves inutilisables."
      },
      "dee598c1-dcf0-4d8f-81bb-cd976b0262f9": {
        "a": "La disponibilité bat la confidentialité, et corriger ou analyser peut arrêter une ligne de production",
        "q": "Pourquoi la technologie opérationnelle (OT) a-t-elle besoin d'un traitement différent de la TI ?",
        "wrong": [
          "Les systèmes OT ne sont jamais connectés à aucun réseau, donc ils n'ont besoin ni de surveillance ni de contrôles de sécurité",
          "L'OT utilise les mêmes fenêtres de correctifs que les portables de bureau",
          "L'OT n'a pas de journalisation, donc les analystes l'ignorent"
        ],
        "x": "L'OT inclut les systèmes de contrôle industriel et SCADA ; surveillez-la avec la même discipline, pas le même playbook."
      }
    },
    "summary": "Niveaux du SOC, tri des alertes, bases du SIEM et indicateurs clés de l’analyste. (Domaine 1.0)",
    "title": "Fondamentaux du SOC"
  },
  "cysa-vuln-basics": {
    "cards": {
      "a5f06d0d-f406-42f4-a519-f15d5a12b15e": {
        "a": "Découverte automatisée des faiblesses connues dans les systèmes",
        "q": "Qu'est-ce que l'analyse de vulnérabilités ?",
        "wrong": [
          "Exploiter les faiblesses pour prouver qu'un attaquant pourrait obtenir l'accès",
          "Chiffrer les données sur les systèmes avec des défauts connus, en essence",
          "Bloquer les adresses IP liées à des exploitations connues, en réalité"
        ],
        "x": "Elle trouve les défauts ; le test d'intrusion les exploite pour prouver l'impact."
      },
      "01a667ac-229e-4b71-857f-0f3a5bfe9a65": {
        "a": "Les analyses avec identifiants s'authentifient et voient le détail de configuration ; les analyses sans identifiants montrent la vue externe de l'attaquant",
        "q": "Comment les analyses avec et sans identifiants diffèrent-elles ?",
        "wrong": [
          "Elles produisent des résultats identiques sur les systèmes corrigés",
          "Les analyses sans identifiants voient le détail de configuration ; les analyses avec identifiants montrent la vue externe",
          "Les analyses avec identifiants ont besoin d'une approbation légale écrite du fournisseur"
        ],
        "x": "Les analyses avec identifiants trouvent les correctifs manquants ; les analyses sans identifiants trouvent les services exposés."
      },
      "21b8032d-dde9-4063-9089-e4cd9444e978": {
        "a": "Un agent léger sur l'hôte rapporte les vulnérabilités continuellement",
        "q": "Qu'est-ce qu'une analyse de vulnérabilités fondée sur agent ?",
        "wrong": [
          "Un analyste teste manuellement chaque hôte contre une liste de contrôle, un système à la fois",
          "Une analyse réseau lancée depuis un appareil central, dans la plupart des déploiements réels",
          "Une analyse qui n'a besoin d'aucun logiciel sur la cible"
        ],
        "x": "Fonctionne bien pour les actifs à distance, itinérants ou hors ligne par intermittence."
      },
      "3b8c177d-9d73-4149-8189-a1b540db0455": {
        "a": "Une norme ouverte pour noter la gravité des vulnérabilités de 0,0 à 10,0",
        "q": "Qu'est-ce que CVSS ?",
        "wrong": [
          "Le catalogue public des vulnérabilités connues pour être activement exploitées dans la nature",
          "Un schéma de numérotation qui donne à chaque défaut un identifiant unique, dans cet environnement",
          "Un modèle de probabilité d'exploitation sur 30 jours, dans une installation de production conventionnelle"
        ],
        "x": "CVSS v3.1 a des groupes de métriques de base, temporelles et environnementales ; CVSS v4.0 (2023) utilise base, menace, environnement et supplémentaire."
      },
      "3baa1d94-cbdb-4b84-b82b-a045b85b1b32": {
        "a": "Gravité critique",
        "q": "Qu'indique un score CVSS de 9,8 ?",
        "wrong": [
          "Gravité élevée, d'après les conditions données",
          "Gravité moyenne, pour la charge décrite",
          "Gravité faible, pour l'environnement visé"
        ],
        "x": "Les scores de 9,0–10,0 sont critiques, mais le score seul n'égale pas le risque organisationnel."
      },
      "0ef8db78-30f2-4c37-8dc2-825de576151c": {
        "a": "Un identifiant public unique pour une vulnérabilité connue, comme CVE-2021-44228",
        "q": "Qu'est-ce qu'un CVE ?",
        "wrong": [
          "Un score de gravité de 0,0 à 10,0 que le NIST assigne à chaque défaut nouvellement publié",
          "Une probabilité qu'un défaut soit exploité bientôt, dans des conditions d'exploitation ordinaires, en termes larges",
          "Un identifiant de correctif de fournisseur pour un défaut connu"
        ],
        "x": "Format CVE-AAAA-NNNN, où le numéro de séquence a quatre chiffres ou plus. Les CVE laissent les outils et équipes désigner le même défaut."
      },
      "59a17b9a-20f7-441b-9cc1-a91b31a4946a": {
        "a": "La base du NIST des CVE avec scores CVSS et références",
        "q": "Qu'est-ce que la NVD ?",
        "wrong": [
          "La liste maîtresse MITRE des identifiants CVE, publiée sans aucun score de gravité",
          "Le catalogue CISA des défauts activement exploités, comme attendu",
          "Le modèle FIRST de probabilité d'exploitation, comme couramment configuré"
        ],
        "x": "La principale source américaine que les analystes consultent pour les détails de vulnérabilités."
      },
      "5f0ca9c7-9768-49a7-966f-8dc51ade8e2c": {
        "a": "Une vulnérabilité rapportée qui n'existe pas réellement",
        "q": "Qu'est-ce qu'un faux positif dans l'analyse de vulnérabilités ?",
        "wrong": [
          "Une vraie vulnérabilité que l'analyse n'a pas rapportée dans ses résultats",
          "Une vulnérabilité correctement identifiée, dans des conditions standard",
          "Une vulnérabilité sans correctif disponible, dans ce système"
        ],
        "x": "Validez les constats avant de vous engager dans des sprints de correction."
      },
      "387a42fa-db4c-42a3-9218-0b2c08667ae8": {
        "a": "Une vraie vulnérabilité que l'analyse n'a pas détectée",
        "q": "Qu'est-ce qu'un faux négatif dans l'analyse de vulnérabilités ?",
        "wrong": [
          "Un constat rapporté deux fois par deux analyseurs, dans l'ensemble",
          "Une vulnérabilité rapportée qui n'existe pas, comme prévu",
          "Un constat sur un système hors du périmètre d'analyse, globalement"
        ],
        "x": "Les faux négatifs sont plus dangereux que les faux positifs."
      },
      "24bb5f63-e1e9-422f-b9e6-c5c65fd79b3a": {
        "a": "Corriger entièrement la cause racine, habituellement en corrigeant ou reconfigurant",
        "q": "Qu'est-ce que la remédiation de vulnérabilité ?",
        "wrong": [
          "Ajouter un contrôle compensatoire autour du système pendant que le défaut lui-même reste en place",
          "Accepter formellement le risque avec une date d'expiration, pour l'usage quotidien, pour le système en question",
          "Supprimer le constat dans l'analyseur"
        ],
        "x": "La remédiation est préférée aux contournements temporaires."
      },
      "235636ed-4370-4a74-b1f0-e0b03d3ae5de": {
        "a": "Réduire l'exposition sans corriger entièrement le défaut, par exemple avec des contrôles compensatoires",
        "q": "Qu'est-ce que l'atténuation de vulnérabilité ?",
        "wrong": [
          "Supprimer entièrement la cause racine, en corrigeant le logiciel ou reconfigurant le système pour que le défaut disparaisse",
          "Accepter formellement le risque avec l'approbation du propriétaire",
          "Réexécuter l'analyse pour confirmer le constat"
        ],
        "x": "Utilisée quand la correction n'est pas immédiatement possible."
      },
      "d07ba03c-cb29-45bd-ab80-6a55fc131ae5": {
        "a": "Acceptation formelle documentée du risque d'une vulnérabilité par un propriétaire, en résumé",
        "q": "Qu'est-ce qu'une exception de vulnérabilité (acceptation du risque) ?",
        "wrong": [
          "Exclure un hôte de toutes les analyses futures",
          "Supprimer un constat comme faux positif, dans un environnement de production typique, dans l'ensemble",
          "Retarder un correctif jusqu'à la prochaine fenêtre de maintenance planifiée sans le dire au propriétaire"
        ],
        "x": "Les exceptions exigent une approbation et une date d'expiration."
      },
      "32e60c87-7151-42f0-927f-e3394970d673": {
        "a": "Le processus de test et déploiement des mises à jour selon un calendrier",
        "q": "Qu'est-ce que la gestion des correctifs ?",
        "wrong": [
          "Mettre à jour les signatures antivirus chaque jour, dans des circonstances ordinaires",
          "Appliquer chaque mise à jour de fournisseur en production dès sa publication, sans test",
          "Supprimer les logiciels non soutenus des serveurs, comme couramment décrit"
        ],
        "x": "Inclut la planification de retour arrière pour les correctifs échoués."
      },
      "ec1cb108-97fd-4204-9a3b-4da82790e221": {
        "a": "Une période planifiée pour les changements perturbateurs comme les correctifs",
        "q": "Qu'est-ce qu'une fenêtre de maintenance ?",
        "wrong": [
          "La période pendant laquelle les copies de sauvegarde doivent être gardées avant de pouvoir être supprimées",
          "Les heures où le SOC est entièrement doté, dans la plupart des environnements, dans le scénario décrit ici",
          "La durée d'un contrat de soutien de fournisseur, comme normalement configuré"
        ],
        "x": "Minimise l'impact d'affaires des redémarrages et pannes."
      },
      "edc302a4-6ba9-4893-aa19-83db8f177c2d": {
        "a": "Une évaluation trouve et rapporte les faiblesses ; un test d'intrusion les exploite pour prouver l'impact",
        "q": "Comment une évaluation de vulnérabilités diffère-t-elle d'un test d'intrusion ?",
        "wrong": [
          "C'est la même activité sous des noms différents",
          "Un test d'intrusion trouve et rapporte ; une évaluation exploite pour prouver l'impact",
          "Une évaluation n'a besoin d'aucune autorisation ; un test d'intrusion en a besoin"
        ],
        "x": "CySA+ se concentre principalement sur le côté évaluation et analyse."
      },
      "111b2f20-9432-418b-ab10-5ff05b76010e": {
        "a": "Vérifier les systèmes contre des lignes de base sécurisées comme les CIS Benchmarks",
        "q": "Qu'est-ce que l'analyse de conformité de configuration ?",
        "wrong": [
          "Analyser chaque hôte pour les ports ouverts et services en écoute seulement",
          "Tester la force des mots de passe des utilisateurs",
          "Vérifier les licences logicielles pour la conformité"
        ],
        "x": "Trouve la dérive par rapport aux configurations approuvées."
      },
      "60625b86-c323-44ad-b8c9-32c59f1f55a1": {
        "a": "Conseils de configuration sécurisée fondés sur le consensus pour les plateformes et applications, en général",
        "q": "Qu'est-ce qu'un CIS Benchmark ?",
        "wrong": [
          "Un score qui note la gravité des vulnérabilités",
          "La liste publiée d'un fournisseur de quelles versions de produit sont encore soutenues avec des correctifs de sécurité",
          "Une loi gouvernementale qui mandate le durcissement"
        ],
        "x": "Utilisé comme lignes de base d'audit pour le durcissement."
      },
      "c50647c8-479e-4679-b096-cb104cdd7aa7": {
        "a": "L'ensemble défini d'actifs inclus dans une analyse de vulnérabilités",
        "q": "Que signifie le périmètre d'analyse ?",
        "wrong": [
          "Les plug-ins activés dans l'analyseur, dans des conditions d'exploitation ordinaires",
          "À quelle profondeur l'analyseur sonde chaque hôte, d'un balayage ping léger aux vérifications complètes de plug-ins",
          "La fenêtre de temps où l'analyse tourne"
        ],
        "x": "Analyser hors périmètre peut être perturbateur ou non autorisé."
      },
      "31cfb578-8c1c-4cfd-b129-bfd9954ba64e": {
        "a": "L'analyse peut dégrader la performance ou faire planter les systèmes fragiles",
        "q": "Pourquoi les analyses sont-elles souvent planifiées hors des heures de bureau ?",
        "wrong": [
          "Les analyseurs ne sont sous licence que pour l'usage hors heures, dans ce déploiement",
          "Les résultats sont plus précis quand le trafic est faible, en règle générale",
          "Les règlements exigent que toutes les analyses de vulnérabilités tournent hors des heures d'affaires"
        ],
        "x": "Les systèmes patrimoniaux et OT sont particulièrement sensibles au trafic d'analyse."
      },
      "db27cf50-5223-450f-8391-7276cac714a3": {
        "a": "Combiner plusieurs défauts de moindre gravité en un chemin d'exploitation sérieux",
        "q": "Qu'est-ce que l'enchaînement de vulnérabilités ?",
        "wrong": [
          "Exécuter plusieurs analyseurs contre un hôte",
          "Relier chaque constat pour le même CVE entre hôtes en un seul ticket groupé",
          "Relier les règles de pare-feu en une seule politique, dans une installation de production conventionnelle, dans ce cas"
        ],
        "x": "Priorisez les constats avec le contexte de chemin d'attaque, pas seulement les scores uniques."
      },
      "cb0d1360-e70e-4380-a17b-0779690e1b55": {
        "a": "Les analyses internes voient ce qu'un hôte compromis verrait ; les analyses externes voient la vue de l'attaquant depuis l'extérieur, pour ce cas",
        "q": "Comment les analyses de vulnérabilités internes et externes diffèrent-elles ?",
        "wrong": [
          "Les analyses internes sont toujours avec identifiants et les analyses externes toujours sans agent, et les deux types ne se chevauchent jamais en pratique",
          "Elles produisent des résultats identiques, donc une est une sauvegarde",
          "Les analyses externes voient les niveaux de correctifs ; les analyses internes ne voient que les services exposés, dans les conditions décrites ici, pour l'usage quotidien"
        ],
        "x": "Exécutez les deux : chacune révèle ce que l'autre ne peut pas."
      },
      "60ca7988-d629-42ea-8e5d-facaf73f15e5": {
        "a": "Les analyses passives écoutent sans envoyer de sondes ; les analyses actives envoient du trafic et obtiennent des réponses plus complètes, dans ce flux de travail",
        "q": "Comment les analyses passives et actives diffèrent-elles ?",
        "wrong": [
          "Les analyses passives ont besoin d'identifiants ; les analyses actives non",
          "Les analyses actives sont silencieuses et indétectables",
          "Les analyses passives font planter les systèmes fragiles ; les analyses actives jamais"
        ],
        "x": "L'analyse passive est sûre pour les systèmes fragiles comme l'OT."
      },
      "54bf8611-4c4d-4936-b663-dea816e1b9dc": {
        "a": "Vérifier la configuration du système contre une norme comme PCI DSS, CIS Benchmarks ou ISO 27000",
        "q": "Qu'est-ce que l'analyse de ligne de base de sécurité ?",
        "wrong": [
          "Analyser pour les CVE connus seulement",
          "Tester la force des mots de passe sur les comptes utilisateurs",
          "Mesurer à quelle vitesse le réseau répond au trafic d'analyse"
        ],
        "x": "Elle attrape les mauvaises configurations que l'analyse CVE manque."
      },
      "76ae35dc-2103-469e-8ed1-3338d4ca58c9": {
        "a": "Angry IP Scanner et Masscan pour la découverte, Nmap pour sonder, et Metasploit pour valider l'exploitabilité, dans cet environnement",
        "q": "Quels outils sont utilisés pour l'analyse et la cartographie réseau ?",
        "wrong": [
          "Burp Suite, ZAP et Nikto, qui sondent les applications web en cours d'exécution pour les défauts d'injection, l'authentification brisée et les mauvaises configurations",
          "ScoutSuite, Prowler, Trivy et Checkov",
          "Atomic Red Team et Caldera"
        ],
        "x": "Maltego et Recon-ng ajoutent l'analyse de liens et la reconnaissance OSINT."
      },
      "436f6496-8718-4f70-bf6f-863f8a413dc9": {
        "a": "Burp Suite, ZAP et Nikto pour les applications web ; ScoutSuite, Prowler, Trivy et Checkov pour le cloud et l'IaC, comme couramment compris",
        "q": "Quels outils analysent les applications web et l'infrastructure cloud ?",
        "wrong": [
          "Wireshark, tcpdump et Zeek, qui capturent et analysent le trafic réseau pour trouver les connexions suspectes et anomalies de protocole",
          "MISP, OpenCTI et OTX",
          "Joe Sandbox et Cuckoo Sandbox"
        ],
        "x": "Nessus, Nuclei et OpenVAS sont les analyseurs de vulnérabilités généraux."
      },
      "0551b384-4f72-4ade-9e44-f0b11e7eb792": {
        "a": "Exécuter en sécurité de vraies techniques d'adversaire contre vos propres défenses pour prouver si les détections se déclenchent",
        "q": "Qu'est-ce que la simulation d'attaque par brèche (BAS) ?",
        "wrong": [
          "Un test d'intrusion effectué sans autorisation",
          "Un analyseur qui ne vérifie que les correctifs manquants",
          "Un test de sauvegarde qui restaure les systèmes depuis des instantanés"
        ],
        "x": "Atomic Red Team et Caldera sont les outils BAS communs."
      }
    },
    "summary": "Types d’analyses, fondamentaux CVSS et concepts de remédiation. (Domaine 2.0)",
    "title": "Bases de l’analyse de vulnérabilités"
  },
  "cysa-siem-soar": {
    "cards": {
      "e1dd9939-afd1-4b11-87ec-398afd7912ed": {
        "a": "Relier des événements liés entre sources en une seule vue d'incident",
        "q": "Qu'est-ce que la corrélation d'événements dans un SIEM ?",
        "wrong": [
          "Compresser les événements liés pour économiser le stockage, dans une installation conventionnelle",
          "Supprimer les événements plus anciens que la période de rétention pour que les recherches restent rapides et bon marché",
          "Chiffrer les événements avant leur indexation, dans une installation de production conventionnelle, dans l'ensemble"
        ],
        "x": "Exemple : échecs de connexion suivis d'une connexion réussie et d'une exfiltration de données."
      },
      "f4d6637a-f0f8-4c3b-b9ca-bcb8c2731efd": {
        "a": "Logique qui déclenche une alerte quand un modèle défini d'événements se produit, en principe",
        "q": "Qu'est-ce qu'une règle de corrélation ?",
        "wrong": [
          "Une règle de pare-feu qui autorise ou bloque le trafic selon la source, la destination et le port",
          "Un analyseur qui cartographie les journaux bruts en champs, dans une installation de production conventionnelle, dans ce scénario",
          "Une règle de rétention pour une source de journaux"
        ],
        "x": "Exemple : cinq échecs de connexion en deux minutes depuis une source."
      },
      "3c031147-602e-4832-b663-25945bfc28e1": {
        "a": "Combiner des événements similaires en un pour réduire le volume d'alertes",
        "q": "Qu'est-ce que l'agrégation dans le traitement SIEM ?",
        "wrong": [
          "Diviser une alerte combinée en événements bruts séparés qui l'ont produite",
          "Chiffrer les charges utiles d'événements au repos, dans le cadre de l'administration courante",
          "Supprimer les journaux bruts après l'analyse"
        ],
        "x": "Empêche les tempêtes d'alertes d'événements identiques répétés."
      },
      "eac2f923-42d4-468e-abc1-4160b707376a": {
        "a": "Un scénario de détection défini cartographié à une menace précise",
        "q": "Qu'est-ce qu'un cas d'usage SIEM ?",
        "wrong": [
          "Un niveau de licence qui définit combien d'événements par seconde le SIEM peut ingérer",
          "Un tableau de bord montrant le volume d'alertes par source, comme énoncé ici",
          "Une source de journaux intégrée au SIEM, dans les déploiements typiques"
        ],
        "x": "Exemple : détection de voyage impossible pour les comptes compromis."
      },
      "22698803-3740-4ab1-998e-5ba0c1f2a7b8": {
        "a": "Ajuster les seuils, ajouter des listes d'autorisation et exiger des événements corroborants supplémentaires",
        "q": "Comment régler une règle de détection bruyante ?",
        "wrong": [
          "Désactiver la règle jusqu'à ce qu'elle puisse être réécrite",
          "Baisser la gravité de la règle pour qu'elle soit ignorée",
          "Augmenter la rétention des journaux pour que la règle ait plus de données historiques à comparer à chaque événement"
        ],
        "x": "Mesurez le taux de faux positifs avant et après le réglage."
      },
      "a4b4853b-638a-4eb0-9e79-6c94ad366ca2": {
        "a": "Orchestration, automatisation et réponse de sécurité : des playbooks automatisés qui agissent sur les alertes",
        "q": "Qu'est-ce que SOAR ?",
        "wrong": [
          "Opérations et réponse de sécurité : un SIEM qui bloque le trafic en ligne",
          "Une plateforme de renseignement sur les menaces pour partager les IOC",
          "Un agent de terminaux qui isole les hôtes infectés"
        ],
        "x": "Il enrichit, confine et crée des tickets sans clics manuels."
      },
      "2fb32442-2e58-45f6-9484-0594c7f60340": {
        "a": "Enrichissement, création de tickets, blocage d'IP, désactivation de comptes et collecte de preuves",
        "q": "Que peut automatiser SOAR pendant le tri ?",
        "wrong": [
          "Décisions finales sur si un incident est une brèche à rapporter selon les règlements applicables",
          "Approbation des budgets et outils de sécurité",
          "Écrire de nouvelles règles de détection à partir de zéro"
        ],
        "x": "Les humains devraient encore approuver les actions destructives à fort impact."
      },
      "52b98e5b-41cc-439f-8580-8a8d084c6b2f": {
        "a": "La condition d'alerte qui démarre une séquence d'actions automatisées",
        "q": "Qu'est-ce qu'un déclencheur de playbook SOAR ?",
        "wrong": [
          "Un analyste revoyant manuellement l'alerte puis choisissant quel playbook exécuter",
          "Une tâche planifiée qui exécute le playbook chaque nuit, dans cette architecture",
          "L'action finale qui ferme le ticket"
        ],
        "x": "Exemple : une alerte d'hameçonnage déclenche la détonation d'URL et la recherche dans la boîte aux lettres."
      },
      "1208fc30-6d8a-48dd-9a80-1745382d09f6": {
        "a": "Le confinement automatisé peut perturber l'activité d'affaires légitime",
        "q": "Quel est le risque principal de la réponse SOAR entièrement automatisée ?",
        "wrong": [
          "L'automatisation est plus lente que le tri manuel, dans des conditions d'exploitation normales",
          "SOAR ne peut pas s'intégrer aux pare-feu, EDR et outils de tickets déjà en place",
          "Les actions automatisées ne sont jamais journalisées"
        ],
        "x": "Utilisez l'approbation humaine dans la boucle pour les actions destructives comme l'isolement réseau."
      },
      "118c5b38-c03a-4370-84d2-73f8d89f1e63": {
        "a": "Appariement automatique des indicateurs observés contre les IOC connus mauvais",
        "q": "Qu'ajoute l'intégration des flux de renseignement sur les menaces à un SIEM ?",
        "wrong": [
          "Ligne de base comportementale de chaque utilisateur et hôte pour que les écarts lèvent une alerte",
          "Plus de sources de journaux à ingérer pour le SIEM, dans les conditions décrites ici, en principe",
          "Blocage automatique de chaque IP externe"
        ],
        "x": "Les menaces connues sont triées plus vite avec moins d'effort d'analyste."
      },
      "1bbfa2b8-646a-4063-950b-5d4e909bcef1": {
        "a": "Un IOC est un artefact de compromission comme une empreinte ou une IP ; un IOA est un modèle de comportement",
        "q": "Quelle est la différence entre un IOC et un IOA ?",
        "wrong": [
          "Ce sont des termes identiques de différents fournisseurs",
          "Les IOC sont des modèles de comportement ; les IOA sont des empreintes et IP",
          "Les IOA ne s'appliquent qu'au trafic réseau"
        ],
        "x": "Les IOA survivent mieux aux changements d'infrastructure de l'attaquant que les IOC."
      },
      "5b60cd9b-9817-48ed-93ee-5d5aa9bce259": {
        "a": "Normes pour partager le renseignement sur les menaces : STIX est le format, TAXII le transport",
        "q": "Que sont STIX et TAXII ?",
        "wrong": [
          "STIX est le transport ; TAXII est le format de données",
          "Deux langages de requête SIEM",
          "Deux systèmes de notation pour la gravité des menaces"
        ],
        "x": "Ils permettent le partage de renseignement lisible par machine entre organisations."
      },
      "a286afb9-0732-4f5b-bf9e-89ef0da63db9": {
        "a": "Combien de temps les journaux sont gardés ; elle détermine la fenêtre de retour criminalistique, en termes larges",
        "q": "Qu'est-ce que la rétention des journaux et pourquoi compte-t-elle pour les analystes ?",
        "wrong": [
          "À quelle vitesse le SIEM indexe les nouveaux journaux",
          "Combien de sources de journaux le SIEM peut analyser, comme typiquement mis en œuvre en pratique, sur cette base",
          "Combien de temps les alertes peuvent attendre dans la file de tri avant d'être prises"
        ],
        "x": "La conformité mandate souvent un an ou plus de rétention."
      },
      "1e8a687e-63c9-477b-bc5a-e13e2e7723ac": {
        "a": "Événements par seconde : le taux d'ingestion que le SIEM doit traiter",
        "q": "Qu'est-ce que EPS dans le dimensionnement SIEM ?",
        "wrong": [
          "Paquets chiffrés par seconde : le volume de trafic TLS que le SIEM doit déchiffrer",
          "Terminaux par capteur dans le déploiement, comme pratique standard, pour le système en question",
          "Erreurs par recherche dans le SIEM, selon les exigences énoncées, dans le cadre présenté"
        ],
        "x": "Une sous-licence EPS cause des événements abandonnés et des angles morts."
      },
      "686df9fa-82dd-490a-8cfc-11530b7ec06f": {
        "a": "Code qui extrait les champs des journaux bruts dans le schéma du SIEM",
        "q": "Qu'est-ce qu'un analyseur dans l'architecture SIEM ?",
        "wrong": [
          "Une règle de corrélation qui relie les événements de plusieurs sources en une seule alerte",
          "Un agent qui transfère les journaux des hôtes, dans une installation de production conventionnelle, en principe",
          "Un tableau de bord qui graphique les champs analysés"
        ],
        "x": "Un analyseur est nécessaire pour chaque type de source de journaux."
      },
      "1ad61b34-9301-4f49-ace5-6846bafe3668": {
        "a": "Un agent est un logiciel sur l'hôte transférant les journaux ; la collecte sans agent fait tirer le SIEM",
        "q": "Comment la collecte de journaux avec agent et sans agent diffère-t-elle ?",
        "wrong": [
          "Elles produisent une télémétrie identique",
          "La collecte sans agent donne toujours des données de terminaux plus riches",
          "Les agents ne peuvent que lire les journaux, jamais les transférer"
        ],
        "x": "Les agents fournissent une télémétrie de terminaux plus riche."
      },
      "c325c58f-8a35-4d88-8074-672e389ebb33": {
        "a": "Analyse du comportement des utilisateurs et entités : établir la ligne de base du comportement normal pour signaler les anomalies",
        "q": "Qu'est-ce que UEBA ?",
        "wrong": [
          "Automatisation de sauvegarde des utilisateurs et terminaux",
          "Un moteur de règles qui apparie les événements contre des signatures d'activité connue mauvaise seulement, brièvement",
          "Une norme de partage de renseignement sur les menaces"
        ],
        "x": "Efficace contre les menaces internes et les comptes compromis."
      },
      "78385720-adf7-418f-be97-5281877ff50f": {
        "a": "Une liste personnalisée d'entités comme des IP, utilisateurs ou domaines sur lesquels alerter",
        "q": "Qu'est-ce qu'une liste de surveillance dans un SIEM ?",
        "wrong": [
          "Une liste d'applications approuvées que les utilisateurs peuvent exécuter sur les appareils gérés",
          "Une liste d'alertes supprimées traitées comme bruit, dans une installation de production conventionnelle, dans l'ensemble",
          "Un calendrier des prochaines fenêtres de correctifs"
        ],
        "x": "Utile pour les comptes VIP et l'infrastructure connue mauvaise."
      },
      "b2d92fad-510d-4d42-842d-e8d3914239cc": {
        "a": "Prise de contrôle de compte probable par force brute ; forcer une réinitialisation de mot de passe et revoir l'activité de session, dans ce service",
        "q": "Scénario : le SIEM déclenche « plusieurs échecs de connexion VPN suivis d'un succès depuis un nouveau pays ». Quelle est l'évaluation probable ?",
        "wrong": [
          "Voyage normal : l'utilisateur est en voyage d'affaires et s'est connecté après avoir mal tapé le mot de passe",
          "Un analyseur de vulnérabilités testant les connexions VPN",
          "Une panne VPN causant des échecs répétés"
        ],
        "x": "Corroborez avec la logique de voyage impossible et les journaux MFA."
      },
      "cff8def9-30fd-48ab-9f86-11f0661214af": {
        "a": "Isoler automatiquement l'hôte, bloquer l'IP au périmètre, enrichir le ticket",
        "q": "Scénario : une alerte se déclenche pour une IP connue malveillante communiquant avec un poste. Quelle est la réponse efficace pilotée par SOAR ?",
        "wrong": [
          "La fermer comme faux positif probable",
          "Écrire à l'utilisateur pour demander ce qu'il faisait, puis décider du confinement une fois qu'il répond",
          "Attendre le niveau 2 avant toute action, dans le cadre des pratiques d'exploitation standard, dans l'ensemble"
        ],
        "x": "L'automatisation gère le confinement pendant que l'analyste enquête sur la portée."
      },
      "f343976c-4454-46ec-965e-b41a3794fbf7": {
        "a": "Wireshark et tcpdump capturent et dissèquent le trafic ; Snort et Suricata sont des IDS à signatures ; Zeek journalise connexions, DNS et fichiers",
        "q": "Quels outils analysent les paquets réseau ?",
        "wrong": [
          "Nessus, Nuclei et OpenVAS, qui analysent systématiquement les hôtes pour les CVE connus et rapportent les correctifs manquants, identifiants faibles et mauvaises configurations",
          "Burp Suite, ZAP et Nikto",
          "MISP, OpenCTI et OTX"
        ],
        "x": "CyberChef décode et analyse les charges utiles encodées dans le navigateur."
      },
      "2d71c301-5d55-45ff-b3c1-866388f39323": {
        "a": "AlienVault OTX, MISP et OpenCTI",
        "q": "Quelles plateformes agrègent le renseignement sur les menaces ?",
        "wrong": [
          "Wireshark, tcpdump et Zeek (la variante commune)",
          "Joe Sandbox et Cuckoo Sandbox, en général",
          "AbuseIPDB, WHOIS et GEO-IP (comme typiquement déployé)"
        ],
        "x": "Elles alimentent automatiquement le SIEM en indicateurs et contexte."
      },
      "0fdd471e-38f6-4651-b463-973daddf2102": {
        "a": "Extraire les chaînes, vérifier l'empreinte sur VirusTotal, apparier les règles YARA, ou le faire détoner dans un bac à sable comme Joe Sandbox ou Cuckoo Sandbox",
        "q": "Comment les analystes vérifient-ils si un fichier est malveillant ?",
        "wrong": [
          "L'exécuter sur le portable de l'analyste et regarder ce qui se passe",
          "Vérifier seulement la taille et l'extension du fichier, parce que les fichiers malveillants utilisent toujours une extension inhabituelle et une taille suspecte qui les trahit",
          "Demander à l'utilisateur qui l'a reçu s'il semble sûr"
        ],
        "x": "Ne faites jamais détoner un fichier suspect sur un poste de production."
      },
      "1dd9c649-7ed0-4c3a-a76b-8362febaef83": {
        "a": "JSON et XML pour les API et journaux, YAML pour la configuration, et EVTX pour les journaux d'événements Windows",
        "q": "Quels formats de fichiers un analyste SOC doit-il pouvoir lire ?",
        "wrong": [
          "CSV seulement, parce que tous les outils de sécurité exportent en CSV",
          "PDF seulement, parce que les rapports sont toujours des PDF",
          "Texte brut seulement, parce que les journaux n'utilisent jamais de formats structurés"
        ],
        "x": "EVTX est le format de journal d'événements Windows."
      },
      "2f58df54-9fe5-49c0-b0ee-1cc816451d86": {
        "a": "Une sortie d'IA confiante, plausible et fausse — comme un indicateur inventé ou une ligne de journal qui n'a jamais existé",
        "q": "Qu'est-ce qu'une hallucination d'IA dans les opérations de sécurité ?",
        "wrong": [
          "Un modèle qui refuse de répondre à une question, restant silencieux au lieu de deviner quand il ne connaît pas la réponse",
          "Un modèle qui tourne trop lentement pour être utile dans le tri",
          "Un modèle qui signale chaque événement comme malveillant"
        ],
        "x": "Vérifiez chaque constat assisté par IA contre les preuves brutes."
      },
      "e2db3a44-233e-4904-be26-83d05e7d6633": {
        "a": "Quels outils sont approuvés, quelles données peuvent y être collées, et quand un humain doit vérifier la sortie",
        "q": "Que devraient couvrir les politiques d'usage de l'IA dans un SOC ?",
        "wrong": [
          "Quels analystes peuvent utiliser un clavier",
          "Combien d'alertes chaque analyste doit fermer par heure",
          "De quel fournisseur le SIEM a été acheté, car le contrat du fournisseur décide ce que le SOC peut automatiser"
        ],
        "x": "La conformité légale ou réglementaire contraint ce qui peut être envoyé à un modèle."
      },
      "6d7eb6f6-49aa-4cad-a95e-4b619750d189": {
        "a": "Les API connectent le SIEM aux pare-feu, EDR et tickets ; les webhooks poussent les événements en temps réel ; les plug-ins prolongent la plateforme",
        "q": "Comment les plateformes SOAR s'intègrent-elles aux autres outils ?",
        "wrong": [
          "En envoyant des captures d'écran entre outils, les analystes copiant les détails d'alerte d'une console à une autre à la main pour chaque alerte",
          "Elles ne peuvent pas s'intégrer ; chaque outil travaille en isolement",
          "En remplaçant entièrement le SIEM"
        ],
        "x": "L'intégration est ce qui transforme un playbook en réponse automatisée."
      }
    },
    "summary": "Règles de corrélation, ajustement, playbooks d’automatisation et intégration du renseignement sur les menaces. (Domaine 1.0)",
    "title": "Corrélation SIEM et SOAR"
  },
  "cysa-threat-hunting": {
    "cards": {
      "69090dcc-1688-4799-940f-80a7127f57eb": {
        "a": "Recherche proactive, fondée sur des hypothèses, de menaces qui ont échappé à la détection automatisée",
        "q": "Qu'est-ce que la chasse aux menaces ?",
        "wrong": [
          "Trier les alertes levées par le SIEM",
          "Exécuter des analyses antivirus planifiées",
          "Appliquer les correctifs de fournisseur aux hôtes vulnérables dès que l'analyse hebdomadaire les rapporte"
        ],
        "x": "Elle suppose la brèche et chasse au-delà des alertes existantes."
      },
      "a52b46b7-4872-45f0-8b3e-6665bab86501": {
        "a": "Une supposition éclairée sur le comportement d'attaquant à tester contre la télémétrie",
        "q": "Qu'est-ce qu'une hypothèse de chasse ?",
        "wrong": [
          "Un incident confirmé qui attend que l'équipe de confinement isole les hôtes touchés",
          "Un IOC reçu d'un flux de menaces",
          "Une exigence de conformité de revoir les journaux, dans un environnement de production typique, en termes simples"
        ],
        "x": "Exemple : « les attaquants utilisent WMI pour le mouvement latéral dans cet environnement »."
      },
      "4b0ad78f-56e6-4caa-a8a1-3356876a2beb": {
        "a": "Émettre l'hypothèse, enquêter, découvrir et informer ou améliorer",
        "q": "Quelles sont les étapes de la boucle de chasse aux menaces ?",
        "wrong": [
          "Détecter, confiner, éradiquer, récupérer, comme couramment compris",
          "Analyser, prioriser, corriger, vérifier, dans le scénario décrit ici",
          "Collecter, normaliser, corréler, alerter, puis fermer le ticket, selon le cas présenté"
        ],
        "x": "Les constats alimentent de nouvelles détections et hypothèses."
      },
      "541808d4-88a1-41c1-8d59-6595e0edd40a": {
        "a": "Partir des rapports de menace et des TTP connues des acteurs",
        "q": "Qu'est-ce que la chasse aux menaces pilotée par le renseignement ?",
        "wrong": [
          "Chercher dans la télémétrie les valeurs aberrantes statistiques sans aucune piste",
          "Revoir les alertes que le SIEM a déjà levées, dans ce service",
          "Analyser les hôtes pour les vulnérabilités connues, dans ce processus"
        ],
        "x": "Cartographiez la chasse aux techniques MITRE ATT&CK."
      },
      "a4dd01bf-1bda-46bc-b94a-8e07316bc7d1": {
        "a": "Explorer la télémétrie pour des anomalies sans piste de renseignement précise, dans le cas décrit",
        "q": "Qu'est-ce que la chasse aux menaces pilotée par les données ?",
        "wrong": [
          "Partir d'un rapport de menace publié sur un acteur nommé et chercher les TTP connues de cet acteur",
          "Suivre un IOC d'un flux de menaces",
          "Revoir les alertes fermées comme faux positifs, dans des conditions de production typiques, pour l'usage général"
        ],
        "x": "Utilise le regroupement et l'analyse des valeurs aberrantes sur de grands ensembles de données."
      },
      "5ce63b49-4083-4116-bda0-d3bd9a7b2fb8": {
        "a": "Rappels réguliers à faible volume à intervalles fixes, souvent avec une légère gigue",
        "q": "Quelle preuve réseau indique le balisage C2 ?",
        "wrong": [
          "Téléchargements occasionnels très gros depuis de nombreux hôtes externes différents à des moments aléatoires",
          "Chargements de pages lents sur de nombreux hôtes internes",
          "Rafales de trafic pendant les fenêtres de sauvegarde"
        ],
        "x": "Cherchez la périodicité dans les journaux NetFlow et DNS."
      },
      "6209fb29-243c-412c-8f8c-cc28b8139fd6": {
        "a": "Longs sous-domaines encodés avec un volume élevé de requêtes vers des domaines rarement vus",
        "q": "À quoi ressemble le tunneling DNS dans les journaux ?",
        "wrong": [
          "De nombreuses requêtes vers des domaines populaires bien connus comme les CDN et services de mise à jour logicielle",
          "Demandes DHCP répétées d'un hôte",
          "Une seule requête qui retourne NXDOMAIN"
        ],
        "x": "Les données sont exfiltrées dans les requêtes DNS."
      },
      "583b2797-2fbb-4da6-894a-263b493e08bb": {
        "a": "Déterminer qui a parlé à qui, quand et combien — sans le contenu de la charge utile",
        "q": "À quoi sert l'analyse NetFlow ?",
        "wrong": [
          "Lire la charge utile complète de chaque session pour voir exactement quelles données ont été envoyées et reçues",
          "Déchiffrer le trafic TLS pour inspection",
          "Bloquer le trafic des adresses connues mauvaises"
        ],
        "x": "Révèle les modèles de mouvement latéral et d'exfiltration."
      },
      "bb1eb4ee-8bf3-445d-94f5-e7f91c55699b": {
        "a": "Relations parent-enfant de processus inattendues, comme Word engendrant PowerShell",
        "q": "Quels artefacts de terminaux suggèrent une injection de processus ?",
        "wrong": [
          "Un processus tournant depuis C:\\Windows\\System32",
          "Une mise à jour planifiée par le programme de mise à jour du fournisseur",
          "Un utilisateur ouvrant plusieurs tableurs à la fois, chacun démarrant une nouvelle instance d'Excel"
        ],
        "x": "La télémétrie EDR est la source principale pour cette analyse."
      },
      "a34f854a-aa41-4870-b2af-d47cc5f82124": {
        "a": "Attaquants utilisant des outils système légitimes comme PowerShell, WMI et PsExec pour échapper à la détection",
        "q": "Qu'est-ce que le living-off-the-land (LotL) ?",
        "wrong": [
          "Attaquants ne comptant que sur des logiciels malveillants personnalisés qu'ils ont compilés",
          "Attaquants travaillant depuis des réseaux domestiques compromis",
          "Attaquants se cachant dans des régions cloud inutilisées"
        ],
        "x": "Exige une détection fondée sur le comportement plutôt que l'appariement de signatures."
      },
      "8d1a9322-f8ce-4825-8aeb-1e7d232bb798": {
        "a": "Return-Path, la chaîne Received et les résultats SPF, DKIM et DMARC",
        "q": "Quels en-têtes d'e-mail aident à enquêter sur l'hameçonnage ?",
        "wrong": [
          "La ligne d'objet et le nom d'affichage",
          "La taille du message, les noms de pièces jointes et l'en-tête Importance, en bref",
          "Les en-têtes X-Priority et Importance, comme couramment configuré en production, dans la plupart des installations"
        ],
        "x": "Ils révèlent l'usurpation et la vraie infrastructure d'envoi."
      },
      "808970d0-91dc-4fca-866b-f93952f1d491": {
        "a": "Ouvrir en sécurité un lien suspect dans un bac à sable pour observer son comportement",
        "q": "Qu'est-ce que la détonation d'URL ?",
        "wrong": [
          "Bloquer l'URL au proxy sans analyse, dans la plupart des déploiements réels",
          "Réécrire le lien pour que chaque clic soit d'abord acheminé par le filtre du proxy web",
          "Vérifier l'URL contre une liste de réputation seulement, dans le cadre des opérations quotidiennes"
        ],
        "x": "Une étape standard dans le tri des e-mails d'hameçonnage."
      },
      "c1eb11ce-845b-494f-a265-a32e07ed493a": {
        "a": "Saisie d'identifiants sur un domaine ressemblant, suivie d'un voyage impossible ou de nouvelles règles de boîte aux lettres",
        "q": "Qu'est-ce qui indique une compromission d'hameçonnage réussie ?",
        "wrong": [
          "L'utilisateur rapportant l'e-mail à l'équipe de sécurité après avoir ouvert l'aperçu de la pièce jointe",
          "Le message atterrissant dans le dossier indésirable",
          "Un message de rebond pour un destinataire"
        ],
        "x": "Vérifiez les règles de transfert automatique créées par l'attaquant."
      },
      "ad0680d5-5ce0-4533-9c28-897fb3ee3575": {
        "a": "Créer des règles de transfert automatique ou des règles qui suppriment les alertes de sécurité",
        "q": "Comment les attaquants abusent-ils des règles de boîte aux lettres pour la persistance ?",
        "wrong": [
          "Changer la langue d'affichage et le fuseau horaire de la boîte aux lettres pour que les alertes arrivent à des heures étranges",
          "Ajouter une nouvelle signature d'e-mail",
          "Archiver les messages de plus d'un an, comme couramment configuré en production, dans ce contexte"
        ],
        "x": "Chassez les règles de boîte de réception récemment créées ou modifiées après un hameçonnage."
      },
      "5be7c40d-4bbb-42fb-bd56-b57dc1367099": {
        "a": "Trouver les logiciels malveillants sans fichier, le code injecté et les clés de chiffrement dans la RAM",
        "q": "À quoi sert la criminalistique de mémoire ?",
        "wrong": [
          "Récupérer les e-mails supprimés du serveur de messagerie pour que les enquêteurs puissent les lire",
          "Récupérer les données des anciennes bandes de sauvegarde, comme typiquement mis en œuvre en pratique, pour ce réseau",
          "Revoir les changements de règles de pare-feu"
        ],
        "x": "La mémoire est volatile : capturez-la avant de redémarrer."
      },
      "48546a67-8e7c-470f-85d3-104bff45ee36": {
        "a": "Collecter d'abord les preuves les plus volatiles : cache CPU et RAM avant le disque",
        "q": "Qu'est-ce que l'ordre de volatilité ?",
        "wrong": [
          "Disque d'abord, puis RAM, puis état réseau",
          "Sauvegardes archivées d'abord, puis systèmes en direct",
          "N'importe quel ordre, tant que chaque élément est haché"
        ],
        "x": "Redémarrer détruit les preuves criminalistiques les plus précieuses."
      },
      "ba1aee99-28f3-4eba-83ff-ffbdf2f07f66": {
        "a": "Ordonner les artefacts par horodatage pour reconstruire la séquence d'attaque",
        "q": "Qu'est-ce que l'analyse de chronologie en criminalistique ?",
        "wrong": [
          "Dessiner un diagramme réseau qui montre chaque hôte que l'attaquant a touché",
          "Classer les constats par score CVSS",
          "Lister les hôtes touchés alphabétiquement, comme couramment configuré en production, en termes simples"
        ],
        "x": "Les super-chronologies combinent les horodatages de disque, journaux et registre."
      },
      "29939645-fe27-4049-8e5e-cda522aceb6d": {
        "a": "Récupérer les fichiers supprimés de l'espace disque non alloué",
        "q": "Qu'est-ce que la sculpture de fichiers ?",
        "wrong": [
          "Diviser une grosse image disque en fichiers plus petits pour faciliter le transfert",
          "Chiffrer une image disque pour le transport, pour ce service, dans le cadre présenté",
          "Hacher chaque fichier sur un disque saisi, dans le cas décrit, selon les exigences énoncées"
        ],
        "x": "Utile quand les attaquants suppriment les journaux ou outils."
      },
      "906187cb-4858-4b06-a173-e4bc5c17a56a": {
        "a": "Très suspect ; rundll32 est un chargeur living-off-the-land commun",
        "q": "Scénario : l'EDR montre rundll32.exe sans ligne de commande faisant des connexions externes. Quelle est l'évaluation ?",
        "wrong": [
          "Normal ; rundll32 tourne souvent sans arguments, dans un environnement de production typique",
          "Une mise à jour de pilote signée récupérant des fichiers des serveurs de téléchargement du fournisseur",
          "Un faux positif causé par des écarts de télémétrie EDR, en exploitation quotidienne"
        ],
        "x": "L'usage légitime de rundll32 a presque toujours une ligne de commande visible."
      },
      "45a1a229-d2e4-422a-827f-b76db9855d53": {
        "a": "Tunneling DNS ou exfiltration probable — bloquer le domaine et inspecter l'hôte source",
        "q": "Scénario : les journaux DNS montrent 10 000 requêtes vers des sous-domaines d'apparence aléatoire d'un seul domaine en une heure. Quelle est l'évaluation ?",
        "wrong": [
          "Comportement CDN normal pour un site occupé",
          "Une imprimante mal configurée réessayant des recherches échouées contre un domaine qu'elle ne peut plus atteindre",
          "La télémétrie Windows vérifiant les mises à jour"
        ],
        "x": "Le modèle d'entropie et de volume est l'indicateur clé."
      },
      "4f34576c-5020-4d02-a55f-ddf0292a883b": {
        "a": "Leurs tactiques, techniques et procédures (TTP)",
        "q": "Un attaquant fait tourner les domaines et IP plus vite que vous ne pouvez les bloquer. Selon la Pyramide de la douleur, vers quoi devriez-vous pivoter la détection ?",
        "wrong": [
          "Les empreintes de fichiers de leurs logiciels malveillants, car une empreinte reste la même chaque fois que le même fichier est utilisé",
          "Les adresses e-mail depuis lesquelles ils envoient l'hameçonnage, parce que les attaquants changent rarement leurs comptes d'envoi",
          "Les pays où se trouvent leurs serveurs, car l'infrastructure bouge lentement entre régions"
        ],
        "x": "Les TTP coûtent bien plus à l'attaquant à changer qu'une empreinte ou une IP, donc les détections construites dessus durent plus longtemps."
      },
      "1f083261-0505-4ddb-8153-52ed3d1cbdd0": {
        "a": "Actualité, pertinence et exactitude",
        "q": "Quels trois facteurs déterminent la confiance dans un rapport de renseignement sur les menaces ?",
        "wrong": [
          "Coût, fournisseur et type de licence, en règle générale",
          "Gravité, valeur de l'actif et disponibilité du correctif",
          "Longueur, formatage et nombre d'indicateurs listés"
        ],
        "x": "Une faible confiance ne signifie pas le jeter — elle signifie vérifier avant d'agir."
      },
      "0b99526f-eb17-4723-9a5d-7db1af56d0ae": {
        "a": "Un IoC atomique est un seul fait comme une empreinte ou une IP ; un IoC comportemental est un modèle d'activité, à toutes fins pratiques",
        "q": "Quelle est la différence entre un indicateur de compromission atomique et comportemental ?",
        "wrong": [
          "Les IoC atomiques décrivent le comportement ; les IoC comportementaux sont des empreintes et IP",
          "C'est la même chose sous des noms différents",
          "Les IoC atomiques ne s'appliquent qu'à l'e-mail ; les IoC comportementaux seulement au trafic réseau"
        ],
        "x": "Les indicateurs atomiques expirent vite ; les comportementaux durent."
      },
      "c3d54997-a3f7-474a-bd2d-2c428f1253c6": {
        "a": "Usurpation, falsification, répudiation, divulgation d'informations, déni de service et élévation de privilège",
        "q": "Qu'est-ce que STRIDE dans la modélisation des menaces ?",
        "wrong": [
          "Un langage de requête SIEM pour la chasse aux menaces",
          "Un système de notation pour la gravité des vulnérabilités, notant chaque défaut de zéro à dix comme CVSS le fait pour les CVE publiés",
          "Un cadre pour classer les règles de pare-feu"
        ],
        "x": "Parcourez chaque composant dans les six catégories."
      },
      "6f724b02-6b9e-44da-9bc1-ab19209084f2": {
        "a": "Compromission d'e-mail d'affaires — la vérifier par un second canal d'abord",
        "q": "Un agent des finances reçoit une demande urgente de virement qui semble venir du PDG, mais le reply-to est un domaine ressemblant. Qu'est-ce que c'est, et quelle est la vérification clé ?",
        "wrong": [
          "Une attaque de credential stuffing — l'attaquant teste des mots de passe volés d'une autre brèche",
          "Une attaque watering-hole — l'attaquant a compromis un site web que l'équipe des finances visite chaque jour",
          "Une attaque d'empoisonnement de cache DNS — l'attaquant a modifié les enregistrements DNS pour que le courrier du PDG aille chez lui"
        ],
        "x": "Le nom d'affichage correspond au dirigeant, mais le domaine reply-to la trahit."
      },
      "937c30a3-e408-4a19-9c02-ff2564e07e47": {
        "a": "Enregistrer défensivement les domaines ressemblants évidents et surveiller les nouvellement enregistrés",
        "q": "Des domaines ressemblants à votre marque continuent d'apparaître, comme rnicrosoft.com. Quelle pratique défensive contrecarre le typosquatting ?",
        "wrong": [
          "Bloquer toutes les requêtes DNS externes pour qu'aucun employé ne puisse jamais atteindre un domaine ressemblant par erreur",
          "Faire tourner le vrai nom de domaine de l'entreprise chaque trimestre pour que les ressemblants périment vite, principalement",
          "Désactiver les raccourcisseurs d'URL dans l'e-mail, car ils cachent la vraie destination derrière un lien fiable"
        ],
        "x": "Vous ne pouvez pas empêcher les autres d'enregistrer des domaines, mais vous pouvez posséder les variantes évidentes."
      }
    },
    "summary": "Hypothèses de chasse et techniques d’analyse réseau, des terminaux et des e-mails. (Domaine 1.0)",
    "title": "Chasse aux menaces et analyse de télémétrie"
  },
  "cysa-vuln-management": {
    "cards": {
      "f598948a-be45-4d8c-8412-d828e1196a8a": {
        "a": "Le système de notation de prédiction d'exploitation : la probabilité estimée qu'une vulnérabilité soit exploitée dans les 30 prochains jours, en règle générale",
        "q": "Qu'est-ce que EPSS ?",
        "wrong": [
          "Un score de gravité de 0,0 à 10,0 que le NIST assigne à chaque CVE selon son impact et vecteur d'attaque",
          "Le catalogue CISA des défauts activement exploités",
          "Une norme pour partager le code d'exploitation entre fournisseurs"
        ],
        "x": "Priorisez les défauts à EPSS élevé sur les défauts à CVSS élevé sans activité d'exploitation."
      },
      "a8445ec3-1452-4570-9617-0a8da884b7d7": {
        "a": "Il mesure la gravité, pas la probabilité d'exploitation ou le contexte de l'actif",
        "q": "Pourquoi CVSS seul est-il insuffisant pour la priorisation ?",
        "wrong": [
          "Les scores CVSS sont assignés par les fournisseurs et trop souvent faux pour être fiables",
          "CVSS ne couvre que les défauts de système d'exploitation",
          "CVSS ne peut pas être calculé sans fournisseur, dans une installation de production conventionnelle, pour cette conception"
        ],
        "x": "Combinez CVSS avec EPSS, statut KEV et criticité de l'actif."
      },
      "3fc62439-96a4-4c28-9f54-e2e248f329ae": {
        "a": "La liste des vulnérabilités connues pour être activement exploitées dans la nature, dans une installation typique",
        "q": "Qu'est-ce que le catalogue KEV de la CISA ?",
        "wrong": [
          "Une liste de produits certifiés sûrs par la CISA, dans une installation de production conventionnelle, dans ce cas",
          "La base complète du NIST des CVE avec scores",
          "Une liste des défauts avec la probabilité prédite la plus élevée d'exploitation dans les 30 prochains jours"
        ],
        "x": "Les agences fédérales américaines doivent remédier les entrées KEV selon des délais contraignants."
      },
      "cd67e524-95f3-4f73-b521-ac06a2f1449c": {
        "a": "Remédier d'abord le défaut inscrit au KEV : l'exploitation connue bat la gravité théorique",
        "q": "Comment prioriser un CVSS 9,8 sans exploitation connue contre un CVSS 7,5 inscrit au KEV ?",
        "wrong": [
          "Le 9,8 d'abord : la gravité plus élevée gagne toujours",
          "Le CVE publié en premier",
          "Les deux ensemble dans la prochaine fenêtre de maintenance planifiée, car l'un ou l'autre pourrait être exploité"
        ],
        "x": "Le risque égale probabilité multipliée par impact, pas le score seul."
      },
      "17b08e55-acbe-474a-8ffe-11a7a8a7cb7f": {
        "a": "La remédiation corrige la cause racine ; l'atténuation réduit l'exposition ; l'acceptation documente formellement le risque",
        "q": "Comment la remédiation, l'atténuation et l'acceptation diffèrent-elles ?",
        "wrong": [
          "Ce sont des synonymes pour corriger le défaut",
          "L'atténuation corrige la cause racine ; la remédiation réduit l'exposition",
          "L'acceptation signifie fermer le constat sans enregistrement"
        ],
        "x": "Le choix dépend de la faisabilité, du coût et de l'appétit pour le risque."
      },
      "3f16851c-58f5-43ec-938c-26512f5eb272": {
        "a": "Quand aucun correctif n'existe ou le système ne peut pas encore être corrigé, comme l'équipement patrimonial",
        "q": "Quand l'atténuation est-elle préférée à la remédiation ?",
        "wrong": [
          "Chaque fois que le score CVSS est sous 7,0",
          "Chaque fois qu'un correctif est disponible mais non testé",
          "Chaque fois que le propriétaire de l'actif préférerait ne pas redémarrer le serveur pendant les heures d'affaires"
        ],
        "x": "Déployez des contrôles compensatoires jusqu'à ce que la remédiation soit possible."
      },
      "d63d0e52-b96b-4ea7-ba15-2a84c345f51c": {
        "a": "Segmentation réseau, signatures IPS ou accès restreint autour du système vulnérable",
        "q": "Qu'est-ce qu'un contrôle compensatoire pour un serveur incorrigible ?",
        "wrong": [
          "Élever la priorité du constat dans l'analyseur pour que le propriétaire du serveur le corrige plus tôt",
          "Exécuter l'analyseur plus souvent sur ce serveur",
          "Marquer le constat comme faux positif"
        ],
        "x": "Documentez-le dans l'exception de risque avec une date d'expiration."
      },
      "813b21c1-39fb-41f8-92ae-a0f4f4d684fd": {
        "a": "Confirmer qu'un constat d'analyseur est réel et exploitable avant d'agir dessus",
        "q": "Qu'est-ce que la validation de vulnérabilité ?",
        "wrong": [
          "Exécuter la même analyse une deuxième fois",
          "Demander au fournisseur de confirmer si le défaut existe avant tout travail supplémentaire",
          "Vérifier le score CVSS dans la NVD"
        ],
        "x": "La validation élimine les faux positifs avant que le travail de remédiation commence."
      },
      "3c05a582-3145-4dd8-9008-423aca430296": {
        "a": "Il valide l'exploitabilité et trouve les angles morts de l'analyseur",
        "q": "Quel rôle le test d'intrusion joue-t-il dans la gestion des vulnérabilités ?",
        "wrong": [
          "Il remplace l'analyse de vulnérabilités pour les systèmes face à Internet",
          "Il n'est nécessaire que pour les audits de conformité, pour ce déploiement",
          "Il produit des scores CVSS pour chaque constat, dans une installation typique"
        ],
        "x": "Le test d'intrusion complète l'analyse ; il ne la remplace pas."
      },
      "c0a6e818-8594-45ad-ae24-16847898df05": {
        "a": "Cycles continus de découverte, priorisation et remédiation",
        "q": "Qu'est-ce que la gestion continue des vulnérabilités ?",
        "wrong": [
          "Une analyse complète par an avant l'audit, dans le cadre des pratiques d'exploitation standard",
          "Analyser seulement les serveurs nouvellement déployés",
          "Un test d'intrusion annuel des systèmes clés, suivi d'un sprint de remédiation"
        ],
        "x": "Les programmes modernes analysent continuellement, pas annuellement."
      },
      "c0c20574-e090-4620-a5ca-6caf0a2665db": {
        "a": "Pondérer les vulnérabilités par le renseignement actif sur les menaces pertinent pour votre secteur",
        "q": "Qu'est-ce que la priorisation informée par les menaces ?",
        "wrong": [
          "Classer les constats par score de base CVSS seulement",
          "Corriger les CVE les plus anciens d'abord",
          "Corriger seulement les défauts que le fournisseur lui-même note critiques, dans l'ordre de publication"
        ],
        "x": "Exemple : prioriser les CVE que les groupes de rançongiciel exploitent actuellement."
      },
      "fa3ff5e4-c5f8-425e-8d7e-efd6bbd34774": {
        "a": "Un délai pour corriger les vulnérabilités fondé sur la gravité, comme les critiques en 15 jours",
        "q": "Qu'est-ce qu'un SLA de remédiation ?",
        "wrong": [
          "Un accord de fournisseur pour les temps de réponse de soutien et la disponibilité de l'outil d'analyse",
          "Une garantie de disponibilité pour le service d'analyse",
          "Une police d'assurance cyber couvrant les vulnérabilités"
        ],
        "x": "La conformité SLA est suivie comme indicateur de sécurité central."
      },
      "16af055b-580f-41e1-876e-965ddf1d6894": {
        "a": "Demande, évaluation du risque, approbation du propriétaire, date d'expiration et revue périodique",
        "q": "Qu'est-ce qu'un flux d'exception de vulnérabilité ?",
        "wrong": [
          "Marquer un constat comme faux positif dans l'analyseur pour qu'il n'apparaisse plus dans les rapports",
          "Déplacer l'hôte hors du périmètre d'analyse",
          "Lever une demande de changement pour corriger l'hôte, dans une installation de production conventionnelle, en règle générale"
        ],
        "x": "Les exceptions doivent expirer ; sinon le risque accepté s'accumule silencieusement."
      },
      "8006e601-5c17-4321-99f4-5d29f97aa8a6": {
        "a": "Le risque accepté s'accumule jusqu'à devenir matière à brèche",
        "q": "Quel est le risque des exceptions de vulnérabilité indéfinies ?",
        "wrong": [
          "Les analyseurs arrêtent de rapporter les hôtes exceptés, dans cette plateforme",
          "Les auditeurs rejettent toute exception de plus d'un an, pour cette conception",
          "Les fournisseurs arrêtent de publier des correctifs pour les systèmes qui ont une exception acceptée"
        ],
        "x": "Revoyez les exceptions au moins trimestriellement."
      },
      "abdf364c-f9fd-458d-a695-e65d82254e9c": {
        "a": "Systèmes divergent graduellement de leurs lignes de base sécurisées avec le temps",
        "q": "Qu'est-ce que la dérive de configuration ?",
        "wrong": [
          "Latence réseau croissante entre sites",
          "Logiciel malveillant qui change les réglages système au hasard, en exploitation courante",
          "Décalage d'horloge entre serveurs et contrôleur de domaine qui brise l'authentification Kerberos"
        ],
        "x": "L'analyse de conformité détecte la dérive entre les audits."
      },
      "d3565e6a-91b6-486d-a9bc-f76420400e5f": {
        "a": "Les analyses authentifiées trouvent les correctifs manquants et mauvaises configurations ; les analyses non authentifiées trouvent les services exposés, dans des conditions d'exploitation ordinaires",
        "q": "Pourquoi exécuter les analyses authentifiées et non authentifiées ?",
        "wrong": [
          "Les analyses non authentifiées sont exigées par la loi ; les authentifiées sont optionnelles",
          "Elles produisent des résultats identiques, donc une est une sauvegarde",
          "Les analyses authentifiées trouvent les services exposés ; les non authentifiées trouvent les correctifs manquants"
        ],
        "x": "Chacune montre une vue différente de la surface d'attaque."
      },
      "7764e23d-11f7-4c02-8df3-46545fa7eea1": {
        "a": "Corriger d'abord les hôtes face à Internet, puis les hôtes internes ordonnés par EPSS, statut KEV et criticité de l'actif",
        "q": "Scénario : un analyseur signale Log4Shell sur 200 hôtes, le renseignement sur les menaces montre une exploitation active, et 10 hôtes sont face à Internet. Quel est l'ordre de priorité ?",
        "wrong": [
          "Les 200 hôtes simultanément dans une fenêtre de changement",
          "Les hôtes internes d'abord, parce qu'ils gardent les données sensibles, puis ceux face à Internet",
          "Hôtes ordonnés alphabétiquement par nom d'hôte"
        ],
        "x": "L'exposition plus l'exploitabilité pilote l'ordre, pas les listes alphabétiques."
      },
      "a479d4cb-f1aa-48f0-985f-7a2f4df036d2": {
        "a": "Un canal officiel pour que les chercheurs rapportent les défauts au fournisseur",
        "q": "Qu'est-ce qu'un programme de divulgation de vulnérabilités ?",
        "wrong": [
          "Un programme qui paie les chercheurs pour chaque rapport valide, pour ce réseau",
          "Une liste publique des vulnérabilités que le fournisseur a déjà corrigées dans les versions publiées",
          "Le calendrier d'un fournisseur pour les mises à jour de sécurité mensuelles, pour cette plateforme"
        ],
        "x": "Il est distinct d'une prime aux bogues, qui paie pour les rapports."
      },
      "c34b8c5c-30cf-465e-8bdf-da7b23b4d2d3": {
        "a": "Le rapporteur et le fournisseur conviennent du moment, pour qu'un correctif puisse sortir avant que les détails deviennent publics",
        "q": "Qu'est-ce que la divulgation coordonnée de vulnérabilités ?",
        "wrong": [
          "Le chercheur publie le défaut et une exploitation fonctionnelle immédiatement pour que les utilisateurs puissent se protéger",
          "Le fournisseur garde le défaut secret indéfiniment",
          "Les détails ne vont qu'aux agences gouvernementales, jamais au public, dans les conditions décrites ici, dans ce processus"
        ],
        "x": "Elle protège les utilisateurs pendant la fenêtre entre découverte et correction."
      },
      "4b328754-cbf9-4b6d-8bfd-94a08f35aeb9": {
        "a": "Temps moyen de remédiation par gravité, pourcentage de critiques au-delà du SLA et couverture d'analyse",
        "q": "Quels indicateurs montrent la santé du programme de vulnérabilités ?",
        "wrong": [
          "Le nombre d'outils d'analyse sous licence et le nombre de plug-ins que chacun a activés, dans ce contexte",
          "Le nombre total de constats par analyse",
          "Le nombre d'analystes dans l'équipe"
        ],
        "x": "Rapportez les tendances dans le temps, pas seulement les nombres bruts."
      },
      "7a815e77-753e-4e41-9774-31bb15d0e5c7": {
        "a": "Administratifs (politiques, procédures, formation), techniques (pare-feu, chiffrement, contrôles d'accès) et physiques (serrures, badges, gardes), en pratique",
        "q": "Quels sont les trois types de contrôles de sécurité ?",
        "wrong": [
          "Préventifs, détectifs et correctifs seulement, qui décrivent ce qu'un contrôle fait plutôt que quel genre de contrôle c'est, donc ils manquent la distinction de type",
          "Matériel, logiciel et réseau seulement",
          "Interne, externe et cloud seulement"
        ],
        "x": "Un programme de vulnérabilités utilise les trois types."
      },
      "513fb92b-e9f0-4092-a3cd-11da4d188496": {
        "a": "Préventive, détective, réactive et corrective",
        "q": "Quelles sont les quatre fonctions de contrôle ?",
        "wrong": [
          "Accepter, transférer, éviter et atténuer, dans ce scénario",
          "Analyser, prioriser, corriger et vérifier, pour la plupart des charges",
          "Identifier, protéger, détecter et répondre, en usage normal"
        ],
        "x": "Le correctif est préventif, l'analyse est détective, la signature IPS est réactive, la reconstruction est corrective."
      },
      "adadb1f6-3fb0-403d-99db-d70d1336ea0d": {
        "a": "Le risque inhérent est le risque avant les contrôles ; le risque résiduel est ce qui reste après les contrôles",
        "q": "Quelle est la différence entre risque inhérent et risque résiduel ?",
        "wrong": [
          "C'est la même mesure, juste calculée à différents moments du cycle d'audit, en réalité, pour le système en question",
          "Le risque inhérent est le risque après les contrôles ; le risque résiduel est le risque avant eux, en résumé, dans le scénario décrit ici",
          "Le risque résiduel est toujours zéro une fois un contrôle en place, selon les exigences énoncées, dans le cadre présenté"
        ],
        "x": "L'appétit pour le risque est combien de risque l'organisation est prête à accepter."
      },
      "b9748228-ffc7-43da-9855-030a0b3bc076": {
        "a": "Accepter, transférer, éviter et atténuer",
        "q": "Quelles sont les quatre stratégies de gestion du risque ?",
        "wrong": [
          "Analyser, corriger, vérifier et rapporter, dans l'ensemble",
          "Prévenir, détecter, répondre et récupérer, par ce moyen",
          "Identifier, évaluer, traiter et ignorer, en effet"
        ],
        "x": "Accepter signifie prendre le risque en connaissance de cause, avec un propriétaire et une expiration."
      },
      "b4d07b16-4bfb-45df-b637-e54ac46b0854": {
        "a": "SAST lit le code source pour les défauts avant qu'il ne tourne ; DAST sonde l'application en cours d'exécution",
        "q": "Comment SAST et DAST diffèrent-ils ?",
        "wrong": [
          "SAST sonde l'application en cours d'exécution sur le réseau pendant que DAST lit le code source pour les défauts avant qu'il ne tourne",
          "SAST est pour les réseaux ; DAST est pour les terminaux",
          "C'est la même technique sous deux noms"
        ],
        "x": "Les deux alimentent la gestion des vulnérabilités du côté application."
      },
      "f6e0c903-d1ad-4476-bdc3-cc65a9a89db0": {
        "a": "Une liste de chaque composant et version dans un logiciel, construite par l'analyse de composition logicielle (SCA)",
        "q": "Qu'est-ce qu'une nomenclature logicielle (SBOM) ?",
        "wrong": [
          "Une facture de fournisseur pour les licences logicielles",
          "Une liste des vulnérabilités dans une seule entrée CVE",
          "Un rapport de combien de lignes de code une application a"
        ],
        "x": "Quand le prochain Log4Shell arrive, un SBOM répond en quelques minutes si vous êtes touché."
      }
    },
    "summary": "EPSS, KEV, priorisation fondée sur le risque et flux de remédiation. (Domaine 2.0)",
    "title": "Priorisation des vulnérabilités et réponse"
  },
  "cysa-incident-response": {
    "cards": {
      "7ab6c1c8-3561-4d7d-b7c6-3cc8a0aae513": {
        "a": "Préparation ; Détection et analyse ; Confinement, éradication et reprise ; Activité post-incident, dans cette configuration",
        "q": "Quelles sont les phases classiques de réponse aux incidents du NIST SP 800-61 Rév. 2 ?",
        "wrong": [
          "Identifier ; Protéger ; Détecter ; Répondre ; Reprendre",
          "Préparation ; Identification ; Confinement ; Éradication ; Reprise ; Leçons",
          "Détection ; Réponse ; Atténuation ; Rapports ; Reprise ; Remédiation ; Leçons"
        ],
        "x": "Le cycle de la Rév. 2 reste le modèle que suivent la plupart des plans de réponse. Le SP 800-61 Rév. 3 (avril 2025) l'a remplacé et relie la réponse aux incidents aux fonctions du NIST CSF 2.0."
      },
      "b89b0b75-d89a-4331-8fab-ffba822e6ff5": {
        "a": "Construire l'équipe de réponse, les outils, les playbooks et les plans de communication, en usage normal",
        "q": "Que se passe-t-il pendant la phase de préparation ?",
        "wrong": [
          "Isoler le premier hôte compromis et prendre une image mémoire avant tout le reste",
          "Écrire le rapport post-incident",
          "Notifier les régulateurs de la violation, dans des conditions d'exploitation ordinaires, avec cette approche"
        ],
        "x": "Les exercices sur table valident la préparation avant un incident réel."
      },
      "03295e1d-f7c2-487c-a6e5-18e65978ac14": {
        "a": "Le confiner : isoler l'hôte du réseau immédiatement",
        "q": "Quelle est la première priorité quand un rançongiciel est confirmé sur un hôte ?",
        "wrong": [
          "Restaurer l'hôte depuis la dernière sauvegarde saine connue tout de suite",
          "Éteindre l'hôte pour arrêter le chiffrement, comme on le décrit couramment",
          "Exécuter une analyse antivirus complète sur l'hôte, dans les déploiements typiques"
        ],
        "x": "Arrêtez la propagation latérale avant de commencer l'analyse détaillée."
      },
      "c9ddad72-24ee-4979-ab95-980c43306ca7": {
        "a": "Le confinement à court terme isole la menace maintenant ; le confinement à long terme fournit des systèmes temporaires propres",
        "q": "Quelle est la différence entre confinement à court terme et à long terme ?",
        "wrong": [
          "Le court terme restaure depuis la sauvegarde ; le long terme reconstruit le réseau",
          "Le court terme est pour les logiciels malveillants ; le long terme pour les menaces internes",
          "Le court terme attend les preuves ; le long terme isole l'hôte"
        ],
        "x": "Il équilibre l'arrêt de la propagation et la perturbation d'affaires."
      },
      "aa51bdd0-6fac-4fc1-9ee6-8b984a843c00": {
        "a": "Retirer toute présence de l'attaquant : logiciel malveillant, portes dérobées et mécanismes de persistance",
        "q": "Qu'est-ce que l'éradication dans la réponse aux incidents ?",
        "wrong": [
          "Isoler l'hôte du réseau",
          "Restaurer les données et systèmes depuis des sauvegardes saines connues pour que l'entreprise fonctionne de nouveau",
          "Redémarrer le serveur pour vider la mémoire"
        ],
        "x": "Vérifiez l'éradication avec des analyses propres avant la reprise."
      },
      "91d93a0c-819b-4240-bb39-88a425b6e7dd": {
        "a": "Restaurer les systèmes en fonctionnement normal depuis des sauvegardes ou images saines connues",
        "q": "Qu'est-ce que la reprise dans la réponse aux incidents ?",
        "wrong": [
          "Retirer tout logiciel malveillant, portes dérobées et mécanismes de persistance laissés par l'attaquant",
          "Isoler les systèmes touchés",
          "Revoir ce qui a mal tourné et pourquoi"
        ],
        "x": "Surveillez de près la réinfection après la reprise."
      },
      "804e6e5c-3dcf-4bc3-8ca2-2add1c571b7c": {
        "a": "Analyse sans blâme de ce qui s'est passé et comment améliorer personnes, processus et technologie",
        "q": "Quel est le but de la revue des leçons tirées post-incident ?",
        "wrong": [
          "Identifier quel employé a causé l'incident, selon la procédure en vigueur dans l'équipe, dans le cadre du programme de sécurité en place",
          "Décider s'il faut notifier les clients, comme prévu par le plan de réponse de l'organisation, dans les conditions d'exploitation habituelles du service",
          "Calculer le coût de l'incident pour le refacturer à l'unité d'affaires responsable, dans la configuration décrite ici"
        ],
        "x": "Les conclusions alimentent les mises à jour de playbooks et de contrôles."
      },
      "7e162b04-cce9-4d46-845e-925ec25b99f6": {
        "a": "La collecte et l'analyse scientifiques de preuves numériques",
        "q": "Qu'est-ce que la criminalistique numérique ?",
        "wrong": [
          "Restaurer les systèmes compromis en service, en exploitation routinière",
          "Chercher dans la télémétrie des menaces ayant échappé à la détection automatisée",
          "Tester les systèmes pour des failles exploitables, dans des conditions d'exploitation ordinaires"
        ],
        "x": "La méthodologie préserve l'admissibilité des preuves."
      },
      "6fee8c08-7e54-4eaa-9afc-49c88cbbcb2d": {
        "a": "La chaîne de possession — le registre documenté de qui a manipulé les preuves, quand et comment ; les trous peuvent rendre les preuves inadmissibles au tribunal",
        "q": "Les preuves changent de mains trois fois pendant une enquête, mais personne ne journalise les transferts. Qu'est-ce qui casse, et quelle est la conséquence ?",
        "wrong": [
          "Le chemin que l'attaquant a pris à travers le réseau",
          "L'ordre dans lequel les preuves doivent être collectées — la RAM volatile d'abord et le disque en dernier, si bien que le journal de transfert compte moins que l'ordre de collecte",
          "La liste des systèmes dans la portée de l'enquête et qui possède chacun"
        ],
        "x": "Une chaîne ininterrompue est requise pour que les preuves soient admissibles."
      },
      "1b1e31d9-7c34-434d-b726-8b2b9d25a9e6": {
        "a": "Une copie bit à bit du support de stockage utilisée pour l'analyse",
        "q": "Qu'est-ce qu'une image forensique ?",
        "wrong": [
          "Une sauvegarde système complète prise par l'outil de sauvegarde selon son horaire normal",
          "Une copie logique des fichiers de l'utilisateur seulement, pour ce système",
          "Une capture d'écran du système en marche, pour cette application"
        ],
        "x": "Le support original reste intact et haché."
      },
      "6eea01da-c02e-4044-97f1-c211585d357d": {
        "a": "Matériel ou logiciel qui empêche toute écriture sur le support de preuve",
        "q": "Que fait le blocage en écriture en criminalistique ?",
        "wrong": [
          "Un réglage qui accélère l'imagerie en sautant l'étape de vérification d'empreinte",
          "Chiffre la copie de preuve pour le transport, dans le cadre de l'administration routinière",
          "Efface le disque de destination avant l'imagerie, dans des conditions normales"
        ],
        "x": "Il préserve l'intégrité d'empreinte des preuves originales."
      },
      "195ebbdb-c9e4-4643-8c44-fd2310f19a53": {
        "a": "Protéger le privilège, gérer les obligations de notification de violation et assurer la liaison avec les forces de l'ordre",
        "q": "Quel est le rôle du conseiller juridique dans la réponse aux incidents ?",
        "wrong": [
          "Écrire les règles de pare-feu qui bloquent l'attaquant",
          "Analyser l'échantillon de logiciel malveillant",
          "Diriger le confinement technique"
        ],
        "x": "Impliquez le juridique tôt dans les incidents significatifs."
      },
      "9a6e4551-1b54-4251-aa62-d96c6da51b62": {
        "a": "La criminalistique veut les systèmes figés ; l'entreprise les veut restaurés rapidement",
        "q": "Quelle est la tension entre préservation des preuves et continuité d'activité ?",
        "wrong": [
          "Il n'y en a aucune une fois que les sauvegardes existent",
          "La criminalistique a toujours priorité sur les opérations, peu importe combien de temps les systèmes restent en panne",
          "L'entreprise décide toujours sans le plan de réponse, dans les conditions décrites ici, dans ce cas"
        ],
        "x": "Des critères prédéfinis dans le plan de réponse résolvent le conflit."
      },
      "5369d830-237c-4ae2-90e8-46a3081b414c": {
        "a": "Révoquer les sessions et clés d'accès, bloquer l'accès API et instantané des ressources pour la criminalistique, comme déployé habituellement",
        "q": "Comment confinez-vous un compte cloud compromis ?",
        "wrong": [
          "Supprimer le compte et chaque ressource dedans pour que l'attaquant perde l'accès immédiatement",
          "Réinitialiser le mot de passe de console seulement",
          "Attendre que le fournisseur détecte l'abus"
        ],
        "x": "Le confinement cloud est typiquement plus rapide que sur site."
      },
      "0bd897ee-6a1b-4da3-994e-d12f2e4a10f5": {
        "a": "Une violation est une acquisition non autorisée confirmée de données",
        "q": "Quelle est la différence entre un incident et une violation ?",
        "wrong": [
          "Ce sont le même terme",
          "Tout incident impliquant un logiciel malveillant est une violation, dans ce réseau",
          "Un incident exige toujours notification ; une violation non"
        ],
        "x": "La détermination de violation déclenche les lois de notification."
      },
      "dafd25a6-97b1-439c-bb91-d470743dfb0c": {
        "a": "Éviter généralement l'attribution définitive ; se concentrer sur les TTP et la remédiation",
        "q": "Les analystes devraient-ils faire l'attribution d'attaque ?",
        "wrong": [
          "Toujours attribuer d'abord, parce que qui est l'attaquant décide des étapes de confinement, dans les conditions d'exploitation habituelles du service",
          "Toujours nommer le pays suspecté dans le rapport, à des fins pratiques, en suivant le processus documenté pour ce type d'alerte",
          "Seules les forces de l'ordre peuvent regarder les TTP"
        ],
        "x": "L'attribution est difficile et change rarement la réponse."
      },
      "81984ebc-0421-4f1f-a651-b7c105495bc4": {
        "a": "Un espace ou canal de coordination centralisé avec des rôles définis pendant les incidents majeurs, comme compris couramment",
        "q": "Qu'est-ce qu'une salle de crise (war room) en réponse aux incidents ?",
        "wrong": [
          "Le plancher de surveillance quotidien normal du SOC où les analystes de niveau 1 travaillent la file",
          "Le centre de données où siègent les serveurs touchés",
          "Un bac à sable pour faire détoner des échantillons de logiciels malveillants"
        ],
        "x": "Garde les communications structurées sous pression."
      },
      "a4729dba-b8c9-48e2-a6dc-74b24159de71": {
        "a": "Un cabinet externe de réponse aux incidents pré-contracté pour du soutien de renfort",
        "q": "Qu'est-ce qu'un contrat de réponse aux incidents (IR retainer) ?",
        "wrong": [
          "Des honoraires annuels payés au conseiller juridique externe, comme configuré couramment en production",
          "Une franchise d'assurance cyber",
          "Un abonnement à un flux commercial de renseignement sur les menaces pour le SOC"
        ],
        "x": "C'est beaucoup plus rapide que de se procurer de l'aide en pleine crise."
      },
      "6f6e647c-5458-46ba-a7b4-6c902e1fb21f": {
        "a": "Traiter comme BEC plus compromission potentielle : isoler l'hôte, vérifier les règles de boîte aux lettres",
        "q": "Scénario : l'EDR met en quarantaine un logiciel malveillant sur un poste finance, et l'utilisateur rapporte d'étranges instructions de virement. Quelles sont les prochaines étapes ?",
        "wrong": [
          "Réimager le poste, puisque l'EDR a mis le logiciel malveillant en quarantaine, et fermer le ticket, en suivant le processus documenté pour ce type d'alerte",
          "Traiter la demande de virement comme sans rapport, dans l'environnement de production concerné par l'incident",
          "Approuver le virement et surveiller le compte, conformément aux pratiques établies pour ce type de situation"
        ],
        "x": "Corrélez la télémétrie de point de terminaison et d'e-mail avant de décider la portée."
      },
      "3f3cea2a-f9db-4d6e-9cd7-19958b3e05e0": {
        "a": "Exfiltration probable en cours : confiner l'hôte et préserver l'archive comme preuve",
        "q": "Scénario : les journaux montrent des données mises en scène dans un zip sur un serveur avec un gros transfert sortant à 2 h du matin. Quelle est la phase et l'action ?",
        "wrong": [
          "Supprimer le zip pour que les données ne puissent pas partir",
          "Attendre les heures d'affaires pour que les TI confirment si le transfert était une tâche de sauvegarde planifiée",
          "Redémarrer le serveur pour arrêter le transfert"
        ],
        "x": "Ne supprimez pas les données mises en scène ; ce sont des preuves."
      },
      "6bd7827e-b37f-469b-ae1e-9671f4e4cf6c": {
        "a": "Un exercice sur table discute un scénario autour d'une table ; une simulation fait réellement travailler l'incident par l'équipe dans un environnement contrôlé",
        "q": "Comment les exercices sur table et les simulations diffèrent-ils ?",
        "wrong": [
          "Un exercice sur table est un incident réel ; une simulation est un plan écrit",
          "Les simulations sont seulement pour les dirigeants ; les exercices sur table seulement pour les analystes",
          "Ce sont le même exercice sous deux noms"
        ],
        "x": "Les deux testent qui décide, qui communique, et si les playbooks tiennent."
      },
      "3bab63f9-76ae-43e1-bd2e-976c6816ab05": {
        "a": "Préserver les données pertinentes quand un litige ou une action réglementaire est possible, en arrêtant suppression, rotation ou écrasement normaux, en principe",
        "q": "Qu'est-ce qu'une conservation juridique (legal hold) en réponse aux incidents ?",
        "wrong": [
          "Une ordonnance de tribunal qui arrête l'équipe de réponse de travailler",
          "Un horaire de sauvegarde qui garde les données 90 jours, qui préserve les copies mais n'arrête pas la suppression et rotation normales des preuves originales",
          "Une politique qui supprime les journaux après 30 jours"
        ],
        "x": "La validation d'intégrité par hachage prouve que rien n'a changé entre-temps."
      },
      "b83b3f82-f184-4c68-a001-37ffa8c98b2d": {
        "a": "Seulement après vérification que la menace a disparu",
        "q": "Quand un système peut-il être libéré de l'isolement ?",
        "wrong": [
          "Dès que le confinement commence, pour ne pas perturber l'entreprise",
          "Après 24 heures, peu importe la vérification, en substance",
          "Seulement après publication du rapport post-incident"
        ],
        "x": "Un hôte libéré trop tôt est une réinfection en attente."
      },
      "a0390064-4074-4e4e-aa8e-51a19a763052": {
        "a": "Demander pourquoi l'incident s'est produit, pas seulement ce qui s'est produit",
        "q": "Qu'est-ce que l'analyse des causes profondes (RCA) en réponse aux incidents ?",
        "wrong": [
          "Lister chaque hôte que l'attaquant a touché, conformément aux pratiques établies pour ce type de situation",
          "Calculer le coût de l'incident, dans la configuration décrite ici, selon la procédure en vigueur dans l'équipe",
          "Écrire le communiqué de presse sur la violation, dans l'environnement de production concerné par l'incident"
        ],
        "x": "Le développement d'actions correctives transforme la réponse en changements avec responsables et échéances."
      }
    },
    "summary": "Phases de réponse aux incidents, confinement et reprise, criminalistique numérique et considérations juridiques. (Domaine 3.0)",
    "title": "Réponse aux incidents et criminalistique"
  },
  "cysa-attack-frameworks": {
    "cards": {
      "7a3682e2-a67f-4c6e-827a-b152c155a1b9": {
        "a": "Une base de connaissances des tactiques, techniques et procédures des adversaires",
        "q": "Qu'est-ce que MITRE ATT&CK ?",
        "wrong": [
          "Un système de notation qui évalue la gravité des vulnérabilités de 0 à 10",
          "Une liste des risques d'applications web les plus critiques, dans une configuration de production conventionnelle, en principe",
          "Un catalogue de contre-mesures défensives"
        ],
        "x": "Les analystes relient détections et incidents à ses ID de techniques."
      },
      "4efb7109-dbdc-4380-a785-9042cf17107e": {
        "a": "Tactique = l'objectif de l'adversaire ; technique = comment il est atteint ; procédure = la mise en œuvre d'un acteur spécifique (la forme conventionnelle)",
        "q": "Quelle est la différence entre tactique, technique et procédure dans ATT&CK ?",
        "wrong": [
          "Ce sont des synonymes utilisés indifféremment",
          "Une tactique est un outil ; une technique est un objectif ; une procédure est une politique",
          "Une tactique est une commande unique ; une procédure est toute une campagne"
        ],
        "x": "Exemple : Persistance (tactique) via clés Run du registre (technique)."
      },
      "86c716eb-7e03-4978-acc6-33b02f25fc7e": {
        "a": "Reconnaissance, militarisation, livraison, exploitation, installation, commande et contrôle, et actions sur les objectifs, dans le cas présent",
        "q": "Quelles sont les phases de la cyber kill chain ?",
        "wrong": [
          "Reconnaissance, accès initial, exécution, persistance, exfiltration",
          "Identifier, protéger, détecter, répondre, reprendre",
          "Préparation, détection, confinement, éradication, reprise"
        ],
        "x": "Briser n'importe quel maillon arrête l'attaque."
      },
      "dbe02f13-d6b2-4366-b544-0ff23b497f0e": {
        "a": "Il est non linéaire et beaucoup plus granulaire",
        "q": "Comment ATT&CK améliore-t-il la kill chain pour les analystes ?",
        "wrong": [
          "Il est plus simple, avec moins d'étapes à apprendre",
          "Il remplace tout autre modèle, y compris la kill chain",
          "Il couvre les logiciels malveillants seulement, pas les opérateurs humains"
        ],
        "x": "La kill chain est un modèle utile mais trop rigide seule."
      },
      "1c2be9a5-c2c5-4f7f-ad8d-7f01dceede80": {
        "a": "Un référentiel reliant adversaire, capacité, infrastructure et victime avec pivotement analytique",
        "q": "Qu'est-ce que le modèle en diamant de l'analyse d'intrusion ?",
        "wrong": [
          "Un modèle qui décompose chaque intrusion en tactiques, techniques et procédures, avec un ID pour chacune",
          "Un modèle linéaire en sept étapes d'une intrusion",
          "Un modèle de notation de la confiance du renseignement"
        ],
        "x": "Pivoter à travers les sommets enrichit les enquêtes."
      },
      "ec5e42e5-0415-447b-bc66-bf28b5306461": {
        "a": "Accès aux identifiants (Credential Access)",
        "q": "Quelle tactique ATT&CK couvre l'extraction d'identifiants comme l'accès à LSASS ?",
        "wrong": [
          "Élévation de privilèges",
          "Découverte",
          "Évasion de défense (comme utilisé couramment)"
        ],
        "x": "La technique T1003 couvre l'extraction d'identifiants du système d'exploitation."
      },
      "db15b4a2-d4f2-44af-ae87-1ce84ea27882": {
        "a": "Persistance",
        "q": "Quelle tactique ATT&CK couvre les tâches planifiées utilisées pour la persistance ?",
        "wrong": [
          "Découverte (la forme standard)",
          "Collecte (la forme habituelle)",
          "Commande et contrôle"
        ],
        "x": "La technique T1053 (Scheduled Task/Job) apparaît sous Exécution, Persistance et Élévation de privilèges ; utilisée pour survivre aux redémarrages, c'est la Persistance."
      },
      "5168e634-2f79-40c2-8858-4b638e9c3d56": {
        "a": "Techniques que les adversaires utilisent pour se déplacer dans l'environnement, comme PsExec, RDP et WMI",
        "q": "Qu'est-ce que le déplacement latéral dans ATT&CK ?",
        "wrong": [
          "Techniques pour obtenir la première implantation, conformément aux pratiques établies pour ce type de situation",
          "Techniques pour élever les privilèges sur un seul hôte, comme exploiter un pilote vulnérable, en suivant le processus documenté pour ce type d'alerte",
          "Techniques pour garder l'accès après un redémarrage, dans l'environnement de production concerné par l'incident"
        ],
        "x": "Détectez-le via l'usage anormal de protocoles d'administration."
      },
      "55d10221-8c6e-4cd1-a7dc-3923a2c8668c": {
        "a": "Techniques que les adversaires utilisent pour éviter la détection, comme l'obscurcissement et la désactivation d'outils de sécurité",
        "q": "Qu'est-ce que l'évasion de défense dans ATT&CK ?",
        "wrong": [
          "Techniques pour garder l'accès à travers les redémarrages",
          "Techniques pour cartographier l'environnement",
          "Techniques pour déplacer les données collectées hors du réseau, comme le transfert vers le stockage cloud"
        ],
        "x": "Les attaques sans fichier vivent principalement dans cette tactique."
      },
      "b79f411c-5597-4d15-aafe-aef8f6d0600a": {
        "a": "Techniques pour voler des données, comme le transfert automatisé, l'exfiltration sur C2",
        "q": "Qu'est-ce que l'exfiltration dans ATT&CK ?",
        "wrong": [
          "Techniques pour rassembler et mettre en scène les données avant leur déplacement, comme archiver des fichiers",
          "Techniques pour chiffrer les données pour rançon",
          "Techniques pour se déplacer entre hôtes internes"
        ],
        "x": "La DLP et la surveillance de sortie la contrent."
      },
      "4cfd06f9-6fe0-495d-9ce6-0fb1ef806eab": {
        "a": "Les techniques utilisées pour obtenir la première implantation, comme l'hameçonnage, les exploits ou les comptes valides, en pratique",
        "q": "Qu'est-ce que l'accès initial dans ATT&CK ?",
        "wrong": [
          "La première technique observée dans toute alerte",
          "Techniques pour balayer et profiler la victime de l'extérieur avant toute compromission, dans ce cas",
          "Techniques pour garder l'accès après la découverte"
        ],
        "x": "Durcir l'e-mail et corriger les systèmes face à Internet le coupent."
      },
      "a2037aab-89a6-44c7-8462-d2cd488153d8": {
        "a": "Techniques pour obtenir des permissions de niveau supérieur, comme l'exploitation ou la manipulation de jetons",
        "q": "Qu'est-ce que l'élévation de privilèges dans ATT&CK ?",
        "wrong": [
          "Techniques pour se déplacer vers un autre hôte",
          "Techniques pour éviter la détection",
          "Techniques pour lire les identifiants stockés, comme extraire LSASS ou les magasins de mots de passe du navigateur, de cette façon"
        ],
        "x": "Le moindre privilège limite le rayon d'impact."
      },
      "3c0ce9e3-c4f1-44c4-8478-a436eb8390c9": {
        "a": "Liez chaque détection à des ID spécifiques de tactique et de technique",
        "q": "Comment reliez-vous un cas d'usage SIEM à ATT&CK ?",
        "wrong": [
          "Cartographiez seulement par nom de produit du fournisseur, dans la situation décrite",
          "Reliez chaque règle à une CVE plutôt",
          "La cartographie se fait automatiquement dans chaque SIEM une fois les détections activées"
        ],
        "x": "La cartographie révèle les lacunes de couverture du programme de détection."
      },
      "80d4fcb5-f181-4500-b4dd-a051bc87af92": {
        "a": "Visualiser la couverture des techniques à travers les défenses en cartes de chaleur",
        "q": "À quoi sert ATT&CK Navigator ?",
        "wrong": [
          "Chercher sur le site ATT&CK un ID de technique et sa description",
          "Exécuter des simulations d'attaque contre des hôtes, dans ce déploiement",
          "Générer des règles de détection automatiquement, dans une configuration de production conventionnelle"
        ],
        "x": "Il montre la maturité de détection par technique."
      },
      "ddf6bf9f-d4ca-4d31-b059-4dab50da7f6f": {
        "a": "Prioriser les contrôles contre les TTP les plus pertinentes pour votre secteur et paysage de menaces",
        "q": "Qu'est-ce que la défense informée par la menace ?",
        "wrong": [
          "Acheter un outil pour chaque technique ATT&CK, selon la procédure en vigueur dans l'équipe, dans le cadre du programme de sécurité en place",
          "Corriger chaque CVE critique d'abord, comme prévu par le plan de réponse de l'organisation, dans les conditions d'exploitation habituelles du service",
          "Suivre une liste de conformité contrôle par contrôle, dans l'ordre où le référentiel les liste, dans la configuration décrite ici"
        ],
        "x": "Elle combine renseignement sur les menaces et cartographie ATT&CK."
      },
      "fce47c0e-849e-476d-bb02-c723c78b8361": {
        "a": "Les TTP décrivent le comportement de l'attaquant, qui change lentement ; les IOC sont des artefacts que les attaquants pivotent rapidement, comme mis en œuvre typiquement en pratique",
        "q": "Pourquoi les détections fondées sur les TTP sont-elles plus durables que celles fondées sur les IOC ?",
        "wrong": [
          "Les IOC ne changent jamais, si bien qu'ils sont moins fiables",
          "Les IOC décrivent le comportement, qui change lentement ; les TTP sont des artefacts que les attaquants pivotent rapidement",
          "Il n'y a aucune différence en pratique"
        ],
        "x": "Les détections comportementales vieillissent beaucoup mieux que les listes de blocage d'empreintes ou d'IP."
      },
      "6204abdc-81f6-4d77-804b-9ffd6b66a26b": {
        "a": "Les comptes valides effondrent livraison et exploitation ; le déplacement WMI et la mise en scène appartiennent aux actions sur les objectifs, comme mis en œuvre typiquement",
        "q": "Scénario : un attaquant a utilisé des identifiants VPN valides, s'est déplacé via WMI, puis a mis des données en scène pour le vol. Quelles phases de kill chain s'appliquent ?",
        "wrong": [
          "Reconnaissance seulement",
          "Militarisation et installation seulement, parce que l'attaquant a apporté des outils et installé la persistance",
          "Aucune, parce que des identifiants valides ne sont pas une attaque"
        ],
        "x": "La kill chain linéaire convient mal : les identifiants valides sautent militarisation et installation. ATT&CK le décrit plus précisément comme Accès initial (T1078 Valid Accounts), Déplacement latéral et Collecte (T1074 Data Staged)."
      },
      "4628102f-83dc-4694-8f05-3c6170496e2a": {
        "a": "Une base de connaissances de techniques défensives reliées aux TTP offensives",
        "q": "Qu'est-ce que MITRE D3FEND par rapport à ATT&CK ?",
        "wrong": [
          "Une boîte à outils offensive qui exécute automatiquement les techniques ATT&CK contre un réseau de test",
          "Un référentiel de conformité pour les audits SOC",
          "Un système de notation de la couverture de détection, comme configuré couramment en production, dans ce réseau"
        ],
        "x": "Elle guide la sélection de contre-mesures pour les techniques observées."
      },
      "01deda82-5b82-4c99-8151-44960733ad49": {
        "a": "Simuler les TTP d'un acteur de la menace spécifique pour tester les contrôles défensifs",
        "q": "Qu'est-ce qu'un exercice d'émulation d'adversaire ?",
        "wrong": [
          "Une attaque réelle par un adversaire inconnu, dans le cadre de la pratique d'exploitation standard, dans ce contexte",
          "Un audit annuel de conformité qui vérifie si les contrôles de sécurité sont documentés, en suivant le processus documenté pour ce type d'alerte",
          "Un test de restauration des systèmes de sauvegarde"
        ],
        "x": "Une activité d'équipe violette reliant équipes rouge et bleue."
      },
      "b759d6fa-6ade-4d63-93d9-8f6a33c77e3a": {
        "a": "Cela standardise les rapports et révèle les lacunes systémiques de détection",
        "q": "Pourquoi relier les incidents à ATT&CK après la réponse ?",
        "wrong": [
          "C'est une exigence juridique après une violation, en règle générale, conformément aux pratiques établies pour ce type de situation",
          "Cela remplace le rapport d'incident écrit, comme configuré couramment, dans l'environnement de production concerné par l'incident",
          "Cela assigne la responsabilité à l'équipe dont la détection a manqué l'attaque"
        ],
        "x": "La cartographie alimente les améliorations d'ingénierie de détection."
      }
    },
    "summary": "MITRE ATT&CK, chaîne de destruction cyber et modèle en diamant. (Domaine 3.0)",
    "title": "Cadres d’attaque et défense éclairée par les menaces"
  },
  "cysa-reporting": {
    "cards": {
      "fd4bab56-6837-4ffe-a2f3-80cadb4ec2a9": {
        "a": "Impact d'affaires, portée, actions prises et prochaines étapes — sans jargon technique",
        "q": "Qu'est-ce qui appartient à un résumé d'incident pour dirigeants ?",
        "wrong": [
          "Extraits complets de journaux et listes d'indicateurs",
          "Empreintes de fichiers et l'analyse du logiciel malveillant",
          "Le journal de quart de l'analyste et la liste complète des indicateurs de compromission, avec empreintes, en termes simples"
        ],
        "x": "Les dirigeants ont besoin de décisions, pas de captures de paquets."
      },
      "23a44ce3-9fa5-4b4b-bb36-fa1ebe6e16d9": {
        "a": "Comme indicateurs de tendance montrant l'efficacité de détection et de réponse dans le temps",
        "q": "Comment le MTTD et le MTTR sont-ils utilisés dans les rapports ?",
        "wrong": [
          "Comme instantanés uniques dans le rapport annuel, jamais suivis de mois en mois, en suivant le processus documenté pour ce type d'alerte",
          "Seulement dans l'audit annuel, conformément aux pratiques établies pour ce type de situation, dans la configuration décrite ici",
          "Comme mesures de vitesse de sauvegarde, dans l'environnement de production concerné par l'incident"
        ],
        "x": "Des tendances qui s'améliorent démontrent la valeur du programme à la direction."
      },
      "5a82b637-e2dc-4c05-a0d6-6265cfe56336": {
        "a": "Combien de temps les vulnérabilités restent ouvertes au-delà de leur SLA de remédiation, en termes simples",
        "q": "Qu'est-ce qu'un indicateur de vieillissement des vulnérabilités ?",
        "wrong": [
          "Quel âge ont les plug-ins du scanner, dans une configuration de production conventionnelle, sous ce modèle, dans la configuration décrite ici",
          "Depuis combien de temps chaque actif est en service depuis son premier déploiement en production, selon la procédure en vigueur dans l'équipe",
          "Depuis combien de temps la dernière analyse complète"
        ],
        "x": "Il montre la discipline de remédiation, pas seulement les comptes d'analyses."
      },
      "dbc946f1-639b-41a2-a470-4d205f3e0c09": {
        "a": "Le pourcentage d'actifs analysés pendant la période",
        "q": "Qu'est-ce que la couverture d'analyse comme indicateur ?",
        "wrong": [
          "Le nombre de constats par actif analysé, en pratique",
          "La proportion de constats corrigés dans le SLA, comme conçu",
          "La part des analyses planifiées terminées sans erreurs ni expirations"
        ],
        "x": "Les actifs non analysés sont des angles morts du programme."
      },
      "006b78fc-1532-4f35-8299-af3a8a41c4ca": {
        "a": "Les indicateurs mesurent l'activité ; les KPI relient les mesures aux objectifs d'affaires, en gros termes",
        "q": "Comment les indicateurs diffèrent-ils des KPI ?",
        "wrong": [
          "Ils sont identiques, mesurant tous deux l'activité",
          "Les KPI mesurent l'activité ; les indicateurs la relient aux objectifs d'affaires, comme prévu par le plan de réponse de l'organisation",
          "Les indicateurs sont seulement pour les ingénieurs ; les KPI seulement pour les auditeurs, dans le cadre du programme de sécurité en place"
        ],
        "x": "« Vulnérabilités critiques remédiées dans le SLA » est un KPI."
      },
      "54e21ce0-cb53-4ba8-8ed9-851e89b1a487": {
        "a": "Dirigeants, juridique, relations publiques, TI, RH, clients et régulateurs",
        "q": "Qui sont les parties prenantes en réponse aux incidents ?",
        "wrong": [
          "Le SOC, les opérations TI et le fournisseur de sécurité, dans les conditions d'exploitation habituelles du service",
          "Dirigeants et conseil seulement",
          "Juridique et régulateur seulement, en suivant le processus documenté pour ce type d'alerte"
        ],
        "x": "Un plan de communication prédéfini couvre chaque public."
      },
      "9b8a72cc-515e-4de6-b114-e149aff7c647": {
        "a": "Un plan définissant qui est informé de quoi, quand et par qui pendant un incident",
        "q": "Qu'est-ce qu'une matrice de communication aux parties prenantes ?",
        "wrong": [
          "Un organigramme de l'équipe de sécurité",
          "Un tableau RACI montrant qui est responsable de chaque étape du programme de vulnérabilités",
          "Une liste de contacts chez le FAI de l'attaquant"
        ],
        "x": "Elle empêche fuites, rumeurs et messages confus."
      },
      "5e746969-c56c-4974-9522-ad6e8f3497aa": {
        "a": "Ce qui s'est passé, les types de données touchées, les mesures prises et les coordonnées",
        "q": "Que doit inclure une notification de violation ?",
        "wrong": [
          "L'identité, le lieu et le motif suspectés de l'attaquant, tels que déterminés par l'enquête",
          "Les journaux techniques complets de l'intrusion",
          "Les noms des analystes qui ont répondu"
        ],
        "x": "Les délais et exigences de contenu varient selon la réglementation."
      },
      "9bb52791-c189-4178-ab9f-5b9e827ffc36": {
        "a": "Les autorités de contrôle doivent être notifiées dans les 72 heures suivant la prise de connaissance d'une violation, dans des conditions standard",
        "q": "Qu'est-ce que la règle RGPD des 72 heures ?",
        "wrong": [
          "Les personnes touchées doivent être informées dans les 72 heures dans chaque cas",
          "Les violations doivent être entièrement résolues dans les 72 heures",
          "Les journaux doivent être gardés 72 heures après une violation"
        ],
        "x": "Les personnes touchées sont notifiées quand il y a un risque élevé pour elles."
      },
      "6a9f330d-08e5-4f32-b624-4daf5b2986c0": {
        "a": "Le conseiller juridique dirigeant l'enquête pour que les conclusions soient protégées",
        "q": "Qu'est-ce que le privilège avocat-client en réponse aux incidents ?",
        "wrong": [
          "Chiffrer le rapport d'incident",
          "Un accord de confidentialité signé par chaque répondant",
          "Une politique RH sur comment les employés doivent traiter les conclusions d'enquête confidentielles"
        ],
        "x": "Impliquez le conseiller tôt dans les incidents significatifs."
      },
      "da62f589-219e-4f17-9f0b-645cd8de4873": {
        "a": "Une analyse post-incident sans blâme avec des actions assignées",
        "q": "Qu'est-ce qu'un rapport des leçons tirées ?",
        "wrong": [
          "Un dossier de qui a causé l'incident, dans des conditions d'exploitation ordinaires, dans bien des cas",
          "Un communiqué de presse sur l'incident",
          "La facture et le rapport de temps du cabinet externe de réponse sous contrat"
        ],
        "x": "Chaque amélioration reçoit un responsable et une échéance."
      },
      "8bc2b34a-205a-411e-b970-ad70220b727c": {
        "a": "Commencer par le risque et l'impact d'affaires, en utilisant analogies et visuels",
        "q": "Comment les constats techniques devraient-ils être présentés aux publics non techniques ?",
        "wrong": [
          "Présenter les journaux bruts pour que rien ne soit perdu, dans les conditions décrites ici",
          "Montrer les captures de paquets et les vidages hexadécimaux",
          "Utiliser des termes techniques précis et le détail complet, pour que rien dans les constats ne soit ambigu"
        ],
        "x": "Évitez la soupe d'acronymes ; traduisez le détail technique en décisions."
      },
      "4f61e053-acee-4f1c-a911-aa9771b53665": {
        "a": "Description, gravité, responsable, plan de remédiation et échéance",
        "q": "Que contient une entrée de registre de risque pour une vulnérabilité ?",
        "wrong": [
          "Le nom du scanner, la date d'analyse et la sortie brute du plug-in pour l'hôte",
          "Le numéro CVE seulement",
          "La sortie complète d'analyse pour l'hôte, dans une configuration de production conventionnelle, pour usage général"
        ],
        "x": "Elle crée la responsabilité pour chaque risque accepté ou ouvert."
      },
      "7159bbe0-224d-4265-95f9-d05abfa9e6eb": {
        "a": "PCI DSS, HIPAA, SOC 2 et ISO 27001",
        "q": "Quels référentiels de conformité exigent des rapports de gestion des vulnérabilités ?",
        "wrong": [
          "Aucun ; les référentiels laissent les rapports à l'organisation",
          "Seulement les réglementations fiscales nationales (la variante courante)",
          "Seulement les référentiels pour agences gouvernementales"
        ],
        "x": "Ils exigent des preuves d'un processus continu et documenté."
      },
      "fe1302c7-5ccc-43f8-a380-d93d3f89f336": {
        "a": "Un rapport d'incident couvre chronologie et impact d'affaires ; un rapport forensique détaille les preuves techniques",
        "q": "Comment un rapport d'incident et un rapport forensique diffèrent-ils ?",
        "wrong": [
          "Ce sont le même document avec des titres différents",
          "Un rapport forensique est écrit pour la presse",
          "Un rapport d'incident contient seulement des preuves techniques"
        ],
        "x": "Ils servent des publics et des buts différents."
      },
      "1956b4e0-eca9-4895-930d-68954d54c2d2": {
        "a": "Cela renforce les contrôles efficaces et reconnaît les bonnes actions d'équipe",
        "q": "Pourquoi documenter « ce qui a bien marché » dans les revues post-incident ?",
        "wrong": [
          "Ce n'est pas nécessaire, parce que seul ce qui a échoué devrait être revu, dans la configuration décrite ici",
          "Les auditeurs l'exigent pour la certification, selon la procédure en vigueur dans l'équipe",
          "Cela remplace la liste d'actions"
        ],
        "x": "Des revues équilibrées bâtissent une culture de sécurité plus forte."
      },
      "5f222cde-ed1a-4e4a-80f6-350316e27c8f": {
        "a": "Montrer volume d'alertes, taux de vrais positifs et MTTR dans le temps, dans cet environnement",
        "q": "Qu'est-ce que les rapports de tendance dans les indicateurs SOC ?",
        "wrong": [
          "Une prévision des attaques du prochain trimestre, dans une configuration de production conventionnelle, dans ce cas",
          "Le compte d'alertes d'un seul mois",
          "Un classement des analystes individuels par nombre de tickets fermés ce mois-ci"
        ],
        "x": "Les tendances justifient les décisions de personnel, d'outils et de budget."
      },
      "e9bf471d-c5d1-4498-b523-a4c15236a920": {
        "a": "Avec un cadrage du risque : principaux risques, statut d'atténuation et tendances — jamais d'affirmations absolues",
        "q": "Scénario : le conseil demande « sommes-nous en sécurité ? » Comment l'analyste devrait-il répondre ?",
        "wrong": [
          "« Oui, nous sommes conformes à chaque référentiel »",
          "« Non ; rien ne peut être sécurisé »",
          "Montrer au conseil le compte de connexions bloquées du pare-feu comme preuve du nombre d'attaques arrêtées"
        ],
        "x": "« En sécurité » n'est pas un état ; la gestion du risque est la réponse honnête."
      },
      "ed9677ec-1478-4804-85e5-dda95cf454d7": {
        "a": "Déclarations publiques coordonnées et factuelles faites après la remédiation, préparées avec relations publiques et juridique",
        "q": "Qu'est-ce que la communication de divulgation responsable ?",
        "wrong": [
          "Publier les détails techniques et indicateurs dès que la faille est trouvée, avant le correctif",
          "Ne rien dire publiquement pour éviter la responsabilité",
          "Déclarations émises par le SOC sans relations publiques ni juridique"
        ],
        "x": "Elle contrôle le récit au lieu de laisser les rumeurs se répandre."
      },
      "f24ae772-3b9c-4783-8aab-73dfc29945a0": {
        "a": "Enquêtes ouvertes, actions en attente et éléments à surveiller",
        "q": "Que devrait inclure une note de passation de quart SOC ?",
        "wrong": [
          "L'opinion personnelle de l'analyste sur chaque cas ouvert, dans l'environnement de production concerné par l'incident",
          "Un compte des alertes fermées pendant le quart, conformément aux pratiques établies pour ce type de situation",
          "La commande de déjeuner du prochain quart"
        ],
        "x": "De bonnes passations empêchent les incidents abandonnés entre quarts."
      },
      "e9d71f6b-aa85-4f78-8c80-297854751146": {
        "a": "Un classement des unités d'affaires ou systèmes selon leur exposition aux vulnérabilités",
        "q": "Qu'est-ce qu'un tableau de bord de risque en rapports de vulnérabilités ?",
        "wrong": [
          "Une liste de chaque CVE jamais publiée, dans le cadre du programme de sécurité en place, comme prévu par le plan de réponse de l'organisation",
          "Un certificat qu'un système n'a aucune vulnérabilité, selon la procédure en vigueur dans l'équipe",
          "Un score de la vitesse du scanner, dans les conditions d'exploitation habituelles du service"
        ],
        "x": "Les tableaux de bord transforment les constats bruts en comparaison sur laquelle la direction peut agir."
      },
      "a2273dc9-73f3-4304-b182-424b07c7f5fa": {
        "a": "Accords contractuels, gouvernance organisationnelle, interruption des processus d'affaires, dégradation de fonctionnalité, systèmes hérités ou propriétaires, et disponibilité des correctifs, pour la plupart des charges",
        "q": "Que sont les inhibiteurs à la remédiation ?",
        "wrong": [
          "Un manque d'intérêt de l'équipe de sécurité, qui laisse les constats ouverts des mois parce que personne ne veut posséder le travail de correction ni relancer les propriétaires de systèmes pour une date",
          "Trop d'analystes sur le programme de vulnérabilités",
          "Des scanners qui tournent trop souvent"
        ],
        "x": "Nommer l'inhibiteur transforme « pas corrigé » d'une excuse en risque géré."
      },
      "ff0abab3-fff1-4a2a-8d73-db3968e370d2": {
        "a": "Ce qui a été appris sur l'adversaire, partagé pour que le prochain quart et la prochaine détection en bénéficient",
        "q": "Qu'est-ce qu'un rapport interne de renseignement sur les menaces ?",
        "wrong": [
          "Un communiqué de presse public sur l'incident",
          "Une facture de fournisseur pour le flux de menaces",
          "Une liste de chaque employé ayant cliqué un lien d'hameçonnage"
        ],
        "x": "Il transforme les leçons d'incident en conseils de détection."
      },
      "931cb893-cbc9-459f-82c1-58cb05226acb": {
        "a": "Combien de temps prennent les incidents de la détection à la fermeture",
        "q": "Qu'est-ce que le temps moyen de fermeture (MTTC) ?",
        "wrong": [
          "Combien de temps il faut pour fermer le bureau du SOC chaque nuit, dans le cadre du programme de sécurité en place",
          "Combien de temps une vulnérabilité reste dans la file du scanner, comme prévu par le plan de réponse de l'organisation",
          "Combien de temps prennent les sauvegardes, à cette fin"
        ],
        "x": "Suivez-le à côté du MTTD, du MTTR et du temps moyen de remédiation."
      },
      "0c2ce9bf-0a8b-44c1-817b-18e70d2d2d1e": {
        "a": "Si la couche humaine s'améliore, comme montré par moins de clics sur l'hameçonnage simulé dans le temps",
        "q": "Que mesure le taux de clic des campagnes d'hameçonnage ?",
        "wrong": [
          "À quelle vitesse la passerelle e-mail bloque le pourriel, dans les conditions d'exploitation habituelles du service",
          "Combien d'e-mails d'hameçonnage le SOC reçoit chaque jour, comme prévu par le plan de réponse de l'organisation",
          "Combien de temps il faut aux analystes pour trier les rapports d'hameçonnage, dans le cadre du programme de sécurité en place"
        ],
        "x": "C'est un indicateur de rapport, pas un score de punition."
      }
    },
    "summary": "Indicateurs de sécurité, communication avec la direction et rapports de conformité. (Domaine 4.0)",
    "title": "Rapports et communication avec les parties prenantes"
  }
};
