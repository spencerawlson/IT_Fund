// Traduction fr-FR (français de France, registre « vous ») des 62 questions
// du diagnostic CISSP (src/data/academy/cisspPhase2.js, un par objectif officiel ISC2 (62), répartition 12/6/10/3/6/5/15/5).
// SOURCE D'AUTEUR UNIQUEMENT : lue par scripts/export-content-lib.mjs, qui
// la place dans backend/data/content.json (cisspPhase2.diagnosticI18n.fr)
// derrière l'API de contenu — ne jamais importer depuis le code de
// l'application, les questions du diagnostic ne doivent pas entrer dans le
// bundle public (même règle que cissp-judgment.fr.js).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais de la
// même question, options dans le même ordre (correctIndex inchangé), jamais
// un nouvel UUID. Commandes, code et acronymes d'examen (MFA, DLP, SSD,
// BIA, SIEM, SBOM…) restent en anglais. Longueurs d'options équilibrées :
// le rang de longueur de la bonne réponse est quasi uniforme sur
// l'ensemble et la plus courte vaut au moins 80 % de la plus longue
// (contrôlé par l'exporteur, audit B-011).
export default {
  "b2d4d0d6-cf03-46dc-bb42-097fc7493150": {
    "stem": "Une unité métier veut lancer une application client qui contredit la politique de sécurité approuvée. Qui doit décider si le lancement a lieu ?",
    "options": [
      { "text": "Le propriétaire métier responsable, via une exception encadrée avec un risque accepté par écrit", "rationale": "Correct : une exception à la politique est une décision de risque encadrée, prise par le propriétaire responsable, pas un contournement discret." },
      { "text": "L'équipe sécurité, en réécrivant discrètement la politique pour l'adapter au lancement prévu", "rationale": "Incorrect : réécrire la politique en silence supprime la gouvernance au lieu d'accepter le risque de façon formelle et traçable." },
      { "text": "Les développeurs, car ils connaissent l'application mieux que quiconque dans l'entreprise", "rationale": "Incorrect : l'expertise technique ne confère pas l'autorité d'accepter un risque métier au nom de l'organisation." },
      { "text": "Personne : on lance d'abord, puis on examine le conflit de politique lors d'une revue ultérieure", "rationale": "Incorrect : lancer avant de décider transforme la revue en constat d'un risque déjà pris sans autorisation." }
    ],
    "takeaway": "Les exceptions à la politique sont des décisions de risque encadrées du propriétaire responsable, pas des contournements discrets."
  },
  "1aa0a64f-e642-4f2d-9d20-64860628725a": {
    "stem": "Un registre des risques classe une menace à fort impact mais très improbable, et un contrôle coûterait plus que la perte attendue. Quelle est la meilleure réponse managériale ?",
    "options": [
      { "text": "Acheter le contrôle quand même, car un fort impact justifie toujours n'importe quel coût", "rationale": "Incorrect : l'impact seul ne justifie pas un contrôle plus cher que la perte attendue ; le traitement doit rester proportionné." },
      { "text": "Accepter ou surveiller le risque formellement, avec revue prévue si la probabilité évolue", "rationale": "Correct : le traitement du risque est proportionné — coût, probabilité et impact ensemble — et consigné formellement." },
      { "text": "Transférer le risque par une assurance sans analyser la couverture réellement obtenue", "rationale": "Incorrect : un transfert sans analyse de couverture peut laisser l'exposition intacte tout en donnant une fausse assurance." },
      { "text": "Ignorer le risque, car les risques improbables n'exigent jamais de décision consignée au registre", "rationale": "Incorrect : ignorer sans décision consignée n'est pas une acceptation du risque, c'est une absence de gouvernance." }
    ],
    "takeaway": "Le traitement du risque est proportionné : coût, probabilité et impact ensemble, consignés formellement."
  },
  "56ae2fcc-67b0-46cd-a4b4-11a223d0dff1": {
    "stem": "Des données clients collectées pour la facturation sont demandées par le marketing pour du profilage, sans consentement pour cette finalité. Qu'est-ce qui prime ?",
    "options": [
      { "text": "Savoir si le marketing peut chiffrer l'export avant son transfert vers ses propres outils", "rationale": "Incorrect : le chiffrement protège le transfert, mais ne crée pas le droit d'utiliser les données pour une autre finalité." },
      { "text": "Savoir si le système de facturation peut techniquement produire le fichier demandé par le marketing", "rationale": "Incorrect : la faisabilité technique ne dit rien de la licéité du traitement envisagé pour ces données." },
      { "text": "La limitation de finalité et la base légale du traitement de ces données personnelles, brièvement", "rationale": "Correct : la finalité licite passe avant la capacité technique de partager les données." },
      { "text": "Savoir si les concurrents profilent déjà leurs propres clients de cette manière précise", "rationale": "Incorrect : la pratique des concurrents ne constitue ni un consentement ni une base légale pour votre traitement." }
    ],
    "takeaway": "La finalité licite passe avant la capacité technique de partager les données."
  },
  "a9e9d0ef-20ef-4bc2-8c1a-f09dac60c448": {
    "stem": "Lors d'un sinistre majeur, quel document décide quels processus métier reprennent en premier, et à quelle vitesse ?",
    "options": [
      { "text": "Le guide de réponse aux incidents pour les malwares sur les postes de bureau des employés", "rationale": "Incorrect : un guide anti-malware traite un type d'incident, pas les priorités de reprise des processus métier." },
      { "text": "Le contrat de support du fournisseur pour l'appliance de sauvegarde installée dans la baie", "rationale": "Incorrect : un contrat de support décrit un service technique, pas l'ordre de reprise des activités de l'entreprise." },
      { "text": "La charte d'utilisation signée par les employés lors de leur arrivée dans l'entreprise", "rationale": "Incorrect : la charte d'utilisation encadre les comportements, elle ne fixe aucune priorité de reprise." },
      { "text": "L'analyse d'impact métier (BIA), avec les priorités de reprise et les objectifs de délai", "rationale": "Correct : la BIA fixe les priorités et les objectifs de reprise ; les plans techniques en découlent." }
    ],
    "takeaway": "La BIA fixe les priorités et les objectifs de reprise ; les plans techniques en découlent."
  },
  "495a575c-627e-4b72-8468-d81474ff6ba6": {
    "stem": "Un nouvel employé du service finance traitera des paiements. Quel contrôle lié au personnel compte le plus avant l'octroi des accès ?",
    "options": [
      { "text": "Une vérification des antécédents proportionnée au poste, plus la séparation des tâches", "rationale": "Correct : vérifiez la confiance que le poste exige, et concevez les tâches pour qu'une seule personne ne puisse pas agir seule." },
      { "text": "Une charte d'utilisation signée et une photographie pour le badge du personnel de l'entreprise", "rationale": "Incorrect : un badge et une signature ne vérifient pas l'adéquation de la personne à un poste de confiance financière." },
      { "text": "Un mot de passe plus long que celui exigé des autres employés de l'entreprise au quotidien", "rationale": "Incorrect : la longueur du mot de passe ne remplace ni la vérification des antécédents ni la séparation des tâches." },
      { "text": "Une période d'essai avec accès complet, pour ne pas retarder le travail de l'équipe finance", "rationale": "Incorrect : accorder d'abord l'accès complet inverse l'ordre des contrôles pour un poste sensible." }
    ],
    "takeaway": "Vérifiez la confiance que le poste exige, et concevez les tâches pour qu'une seule personne ne puisse pas agir seule."
  },
  "3ed81bfc-6747-4ef3-b74d-0eeb25e74daa": {
    "stem": "Personne ne peut lister où les dossiers clients sont stockés parmi les outils SaaS. Quelle est la première étape de sécurité des actifs ?",
    "options": [
      { "text": "Chiffrer chaque tenant SaaS avant de savoir quelles données chacun d'eux héberge réellement au quotidien", "rationale": "Incorrect : chiffrer sans inventaire protège au hasard ; vous ne savez ni où sont les données ni qui en répond." },
      { "text": "Inventorier et classifier les données et leurs emplacements, avec propriétaires responsables", "rationale": "Correct : vous ne pouvez ni protéger ni gouverner des données que vous n'avez pas inventoriées et classifiées." },
      { "text": "Interdire tous les outils SaaS jusqu'à ce que l'équipe sécurité approuve chacun d'eux", "rationale": "Incorrect : une interdiction générale sans inventaire ne dit toujours pas où se trouvent les dossiers clients." },
      { "text": "Demander aux fournisseurs de classifier à votre place les données qu'ils hébergent pour vous, en bref", "rationale": "Incorrect : la classification et la responsabilité restent chez le propriétaire des données, pas chez le fournisseur." }
    ],
    "takeaway": "Vous ne pouvez ni protéger ni gouverner des données que vous n'avez pas inventoriées et classifiées."
  },
  "d8c54b36-9f87-4d88-ae05-8358b9bebcd5": {
    "stem": "Une base de données clients a un propriétaire métier responsable, un intendant qui examine les demandes d’accès et une équipe informatique qui gère les sauvegardes. Qui décide de sa classification et de qui peut l’utiliser ?",
    "options": [
      { "text": "Les gardiens informatiques qui gèrent les sauvegardes, car ils exploitent chaque jour les systèmes qui la stockent", "rationale": "Incorrect : les gardiens exploitent et protègent les systèmes, mais ils appliquent les décisions du propriétaire ; ils ne fixent ni la classification ni les usages autorisés." },
      { "text": "L’intendant des données qui examine les demandes d’accès, car les décisions de traitement y sont prises au quotidien", "rationale": "Incorrect : l’intendant supervise la qualité du traitement quotidien et le circuit des accès, sous la classification et les approbations du propriétaire." },
      { "text": "Le propriétaire des données responsable, qui classe les données et approuve qui peut les utiliser et à quelle fin, dans ce service", "rationale": "Correct : la classification et les usages autorisés relèvent du propriétaire des données ; l’intendance et la garde technique les mettent en œuvre." },
      { "text": "Le personnel qui utilise le plus souvent la base de données, car l’usage quotidien en fait les propriétaires naturels", "rationale": "Incorrect : un usage fréquent ne confère aucune propriété ; les utilisateurs travaillent dans la classification et les accès approuvés par le propriétaire." }
    ],
    "takeaway": "Les propriétaires décident de la classification et des usages ; les intendants supervisent le traitement ; les gardiens exploitent les systèmes."
  },
  "968b0d7f-e11c-4c23-af19-94b715aae921": {
    "stem": "Un formulaire collecte date de naissance, revenus et notes de santé pour réserver une coupe de cheveux. Quel principe est violé ?",
    "options": [
      { "text": "La conservation des données : les dossiers doivent être gardés au moins sept années pleines", "rationale": "Incorrect : la durée de conservation n'est pas le problème ici ; c'est la quantité collectée pour la finalité qui l'est." },
      { "text": "La portabilité des données : les clients doivent exporter leurs dossiers en formats ouverts", "rationale": "Incorrect : la portabilité concerne l'export des données, pas l'excès de collecte au moment du formulaire." },
      { "text": "La minimisation des données : ne collecter que ce que la finalité exige réellement", "rationale": "Correct : collectez le minimum que la finalité exige ; l'excès de données est un excès de risque." },
      { "text": "La souveraineté des données : les dossiers doivent rester dans le pays de collecte initial", "rationale": "Incorrect : le lieu de stockage ne corrige pas une collecte disproportionnée par rapport à la réservation." }
    ],
    "takeaway": "Collectez le minimum que la finalité exige ; l'excès de données est un excès de risque."
  },
  "50388e88-6d2b-4f6d-a03a-05d0a43a967a": {
    "stem": "Le service juridique impose une conservation légale (legal hold) sur des messages qu'un traitement de rétention supprime ce soir, sauvegardes comprises. Que doit-il se passer ?",
    "options": [
      { "text": "Supprimer les sauvegardes comme prévu, car la conservation ne vise que les systèmes actifs", "rationale": "Incorrect : l'obligation suit les données jusque dans les sauvegardes et les archives qui les contiennent." },
      { "text": "Restaurer toutes les sauvegardes sur un nouveau serveur avant d'en parler au service juridique, en résumé", "rationale": "Incorrect : tout restaurer crée de nouvelles copies sensibles et agit avant de confirmer le périmètre avec le juridique." },
      { "text": "Chiffrer les sauvegardes et détruire les clés selon le calendrier de rétention initial prévu", "rationale": "Incorrect : détruire les clés détruit les preuves conservées aussi sûrement que supprimer les données." },
      { "text": "Suspendre la suppression de chaque copie visée et documenter la conservation réalisée, en usage normal", "rationale": "Correct : une obligation de conservation légale suit les données jusque dans les sauvegardes et les archives." }
    ],
    "takeaway": "Une obligation de conservation légale suit les données jusque dans les sauvegardes et les archives."
  },
  "031f75d4-e6ed-4d9f-b510-8e1bed1aaa08": {
    "stem": "Des fichiers confidentiels sont partagés à l'extérieur sans étiquettes, et le DLP n'agit que sur les fichiers étiquetés. Quelle est la meilleure première correction ?",
    "options": [
      { "text": "Étiquettes par défaut dans le flux et garde-fous au point de partage externe", "rationale": "Correct : les contrôles de manipulation doivent agir au moment du partage, pas reposer sur la mémoire." },
      { "text": "Sanctionner les employés qui ont partagé et rappeler à tous que l'étiquetage compte vraiment", "rationale": "Incorrect : la sanction après coup ne corrige pas un flux qui laisse partir des fichiers sans étiquette." },
      { "text": "Acheter davantage de licences DLP pour analyser chaque jour plus de fichiers non étiquetés", "rationale": "Incorrect : analyser plus de fichiers sans étiquette ne donne toujours pas au DLP le signal sur lequel il agit." },
      { "text": "Réétiqueter l'archive une seule fois et déclarer le programme terminé auprès de la direction", "rationale": "Incorrect : un réétiquetage ponctuel de l'archive ne change rien aux partages externes de demain." }
    ],
    "takeaway": "Les contrôles de manipulation doivent agir au moment du partage, pas reposer sur la mémoire."
  },
  "5344c916-4cc0-4f69-bb59-380559a18100": {
    "stem": "Des SSD en location ayant contenu des dossiers de patients doivent être rendus. Un simple écrasement est proposé. Quelle est la meilleure action ?",
    "options": [
      { "text": "Démagnétiser chaque SSD et consigner les numéros de série avant de rendre les disques au loueur", "rationale": "Incorrect : la démagnétisation ne fonctionne pas sur la mémoire flash des SSD ; le support exige une autre méthode." },
      { "text": "Effacement cryptographique ou assainissement vérifiable, destruction de ce qui n'est pas vérifiable", "rationale": "Correct : l'assainissement dépend du support — purger de façon vérifiable ou détruire, avec une preuve par numéro de série." },
      { "text": "Accepter l'écrasement et contrôler par échantillon quelques disques à la recherche de données lisibles", "rationale": "Incorrect : un écrasement unique sur SSD n'est pas fiable à cause du nivellement d'usure, et l'échantillon ne prouve rien." },
      { "text": "Conserver les disques pour toujours dans un coffre verrouillé au lieu de les rendre au loueur", "rationale": "Incorrect : garder indéfiniment des disques loués n'est ni un assainissement ni une disposition gouvernée des données." }
    ],
    "takeaway": "L'assainissement dépend du support : purger de façon vérifiable ou détruire, avec une preuve par numéro de série."
  },
  "ded67a78-d04b-4b22-b6c9-563cf5245e58": {
    "stem": "Un système accorde l'accès quand son service d'autorisation est injoignable, pour éviter l'indisponibilité. Quel principe de conception échoue ?",
    "options": [
      { "text": "La défense en profondeur : plusieurs couches indépendantes protègent le même actif sensible de l'entreprise", "rationale": "Incorrect : le problème n'est pas le nombre de couches, mais le comportement du système quand une couche tombe." },
      { "text": "Le moindre privilège : les utilisateurs ne reçoivent que l'accès exigé par leur rôle dans l'organisation", "rationale": "Incorrect : le moindre privilège dimensionne les droits ; ici, l'échec ouvre l'accès au lieu de le fermer." },
      { "text": "L'échec sécurisé (fail secure) : en cas de panne, le refus est le défaut pour les actifs protégés", "rationale": "Correct : échouer ouvert transforme une panne en contournement de l'autorisation." },
      { "text": "La séparation des tâches : aucune personne seule ne mène une action sensible à son terme", "rationale": "Incorrect : la séparation des tâches répartit les actions entre personnes ; elle ne régit pas le défaut en cas de panne." }
    ],
    "takeaway": "Échouer ouvert transforme une panne en contournement de l'autorisation."
  },
  "1dc3a68a-bbe0-4f42-ad3d-38fa489ca8c2": {
    "stem": "Les clés de chiffrement sont stockées à côté des sauvegardes de base de données chiffrées qu'elles protègent. Quel est le défaut central ?",
    "options": [
      { "text": "Les clés sont trop courtes pour résister aux attaques par force brute des criminels motivés", "rationale": "Incorrect : rien n'indique un problème de longueur de clé ; le défaut est leur emplacement, pas leur taille." },
      { "text": "Les sauvegardes ne devraient jamais être chiffrées, seules les bases de production le sont", "rationale": "Incorrect : les sauvegardes contiennent les mêmes données et exigent la même protection que la production." },
      { "text": "Les clés doivent être renouvelées chaque jour, sinon le chiffrement cesse d'être valide", "rationale": "Incorrect : la rotation quotidienne n'est pas requise et ne corrigerait pas la cohabitation des clés et des données." },
      { "text": "La compromission des clés et celle des données deviennent un seul et même événement, pour ce service", "rationale": "Correct : les clés exigent une garde séparée, idéalement un HSM ou un service de clés géré." }
    ],
    "takeaway": "Les clés exigent une garde séparée, idéalement un HSM ou un service de clés géré."
  },
  "e9c5b0b7-a83b-4ff4-9a15-238c3bca0cf3": {
    "stem": "La porte d'un centre de données doit se déverrouiller en cas d'alarme incendie, tout en protégeant les serveurs du vol. Comment concilier les deux ?",
    "options": [
      { "text": "Des portes qui restent verrouillées en cas de panne jusqu'à l'arrivée des pompiers sur les lieux du sinistre", "rationale": "Incorrect : bloquer l'évacuation met des vies en danger ; la sécurité des personnes prime à la porte." },
      { "text": "Évacuation libre pour les personnes, détection en couches, baies verrouillées pour les actifs", "rationale": "Correct : la sécurité des vies gagne à la porte ; la protection des actifs passe aux couches intérieures." },
      { "text": "Retirer entièrement les serrures et compter sur les caméras pour dissuader tout vol de serveur", "rationale": "Incorrect : les caméras constatent le vol, elles ne protègent pas les actifs une fois la porte ouverte." },
      { "text": "Donner à chaque employé une clé passe-partout réservée à l'évacuation d'urgence du bâtiment", "rationale": "Incorrect : distribuer des passe-partout détruit le contrôle d'accès en permanence pour un besoin d'évacuation." }
    ],
    "takeaway": "La sécurité des vies gagne à la porte ; la protection des actifs passe aux couches intérieures."
  },
  "a0780169-9cbc-4191-b88b-14bf16f0df9a": {
    "stem": "Une charge de travail cloud est joignable depuis Internet, avec un réseau plat derrière elle. Quelle est la meilleure correction d'architecture ?",
    "options": [
      { "text": "Ajouter un second pare-feu d'un autre fournisseur devant le premier déjà en place sur le périmètre", "rationale": "Incorrect : empiler les pare-feux au périmètre laisse le réseau plat intact derrière eux." },
      { "text": "Déplacer la charge vers une instance plus grande avec davantage de capacité réseau disponible", "rationale": "Incorrect : la capacité ne change rien à l'exposition ni à la propagation latérale dans un réseau plat." },
      { "text": "Segmenter par zone de confiance, refuser par défaut et médier l'accès entre les niveaux", "rationale": "Correct : la segmentation contient la compromission ; un réseau plat lui donne partout où aller." },
      { "text": "Renommer les hôtes pour que les attaquants ne devinent pas quels systèmes comptent le plus", "rationale": "Incorrect : l'obscurité des noms n'est pas une frontière ; les systèmes restent joignables et plats." }
    ],
    "takeaway": "La segmentation contient la compromission ; un réseau plat lui donne partout où aller."
  },
  "aa0b30d7-d97b-458a-bf5d-c0d677bf115f": {
    "stem": "Les utilisateurs du réseau local du bureau peuvent joindre directement les interfaces de gestion des serveurs. Que faut-il changer ?",
    "options": [
      { "text": "Plan de gestion sur réseau restreint séparé, accessible via un hôte de rebond (jump host), dans ce service", "rationale": "Correct : séparez le plan de gestion ; la joignabilité elle-même constitue l'exposition." },
      { "text": "Des interfaces de gestion renommées avec des noms d'hôte obscurs et impossibles à deviner", "rationale": "Incorrect : renommer ne retire pas la joignabilité ; un balayage du réseau retrouve les interfaces." },
      { "text": "Des mots de passe plus forts sur les mêmes interfaces de gestion toujours joignables par tous", "rationale": "Incorrect : des mots de passe plus forts laissent la surface d'attaque joignable par chaque poste du bureau." },
      { "text": "Une bannière d'avertissement demandant aux utilisateurs de ne pas ouvrir les pages de gestion", "rationale": "Incorrect : un avertissement ne contrôle rien ; l'accès technique reste ouvert à tout le réseau local." }
    ],
    "takeaway": "Séparez le plan de gestion ; la joignabilité elle-même constitue l'exposition."
  },
  "2e864309-f71c-41e7-9214-f1aad448cb27": {
    "stem": "Une application ancienne envoie des identifiants par Telnet à l'intérieur du réseau local. Quelle est la meilleure réponse managériale ?",
    "options": [
      { "text": "L'accepter, car les réseaux internes sont dignes de confiance par définition dans l'entreprise", "rationale": "Incorrect : interne ne veut pas dire sûr ; l'écoute et le déplacement latéral sont aussi internes." },
      { "text": "La remplacer ou la tunnelliser : identifiants en clair inacceptables, même en interne", "rationale": "Correct : interne ne veut pas dire sûr ; l'écoute et le déplacement latéral sont aussi internes." },
      { "text": "Changer le port Telnet pour que les scanners ne trouvent pas facilement le service exposé", "rationale": "Incorrect : changer de port cache le service aux balayages superficiels, mais les identifiants restent en clair." },
      { "text": "Exiger des mots de passe plus longs pour compenser la transmission en clair des identifiants", "rationale": "Incorrect : un mot de passe plus long intercepté en clair reste un mot de passe intercepté." }
    ],
    "takeaway": "Interne ne veut pas dire sûr ; l'écoute et le déplacement latéral sont aussi internes."
  },
  "c3759f41-5c4f-4dd3-9a94-56a0c5b6e0c4": {
    "stem": "Des courriels usurpant votre domaine circulent. Quels contrôles authentifient vos courriels sortants ?",
    "options": [
      { "text": "Des certificats TLS sur le serveur de messagerie et un nom de domaine plus long à deviner", "rationale": "Incorrect : TLS protège le transport entre serveurs ; il n'authentifie pas le domaine expéditeur auprès des destinataires." },
      { "text": "Une règle de pare-feu bloquant les courriels entrants en provenance de pays inconnus du service", "rationale": "Incorrect : filtrer l'entrant ne prouve rien aux destinataires sur l'authenticité de vos envois." },
      { "text": "SPF, la signature DKIM et une politique DMARC que les destinataires peuvent appliquer", "rationale": "Correct : SPF, DKIM et DMARC ensemble permettent aux destinataires de vérifier vos courriels." },
      { "text": "Archiver tous les courriels envoyés pour pouvoir désavouer les messages usurpés ultérieurement", "rationale": "Incorrect : l'archive aide après coup, mais n'empêche pas les destinataires d'accepter l'usurpation." }
    ],
    "takeaway": "SPF, DKIM et DMARC ensemble permettent aux destinataires de vérifier vos courriels."
  },
  "2f90a3e7-8b23-4b83-8a18-daa60fd2e944": {
    "stem": "Un employé change d'équipe et conserve les approbations de l'ancienne équipe plus celles de la nouvelle. Qu'est-ce que c'est, et quelle est la correction ?",
    "options": [
      { "text": "Accumulation de privilèges ; retirer l'ancien accès, faire approuver le nouveau, recertifier", "rationale": "Correct : un transfert est un retrait plus un octroi, pas un simple ajout de droits." },
      { "text": "Un compte dormant ; renouveler le mot de passe et revoir la situation lors de la revue de l'année prochaine", "rationale": "Incorrect : le compte est actif et sur-privilégié ; attendre un an laisse le conflit d'approbations ouvert." },
      { "text": "Une dérive de fédération ; réémettre les assertions depuis le fournisseur d'identité central de l'entreprise", "rationale": "Incorrect : la fédération n'est pas en cause ; ce sont les droits conservés après le transfert qui le sont." },
      { "text": "La séparation des tâches ; ajouter un second approbateur à chaque transaction de l'employé", "rationale": "Incorrect : ajouter un approbateur préserve la combinaison toxique au lieu de retirer l'ancien accès." }
    ],
    "takeaway": "Les transferts sont des événements de retrait plus octroi."
  },
  "8de98c61-72bc-4ccc-a6e1-5e7aee6eff47": {
    "stem": "Des attaquants inondent le personnel de demandes d'approbation MFA jusqu'à ce que quelqu'un approuve. Quelle correction vise l'attaque ?",
    "options": [
      { "text": "Des mots de passe plus longs, pour que les demandes apparaissent moins souvent dans la journée", "rationale": "Incorrect : la longueur du mot de passe ne change rien à une approbation MFA arrachée par lassitude." },
      { "text": "Correspondance de numéro ou MFA résistant à l'hameçonnage, plus limitation des demandes, en usage normal", "rationale": "Correct : la fatigue MFA est un défaut de conception ; liez l'approbation à la vraie connexion." },
      { "text": "Davantage de demandes push, pour que les employés s'entraînent à les approuver rapidement", "rationale": "Incorrect : entraîner l'approbation réflexe est exactement le comportement que l'attaque exploite." },
      { "text": "Retirer le MFA la nuit, quand les employés sont fatigués et moins vigilants face aux demandes", "rationale": "Incorrect : retirer le contrôle aux heures vulnérables ouvre la fenêtre que l'attaquant attend." }
    ],
    "takeaway": "La fatigue MFA est un défaut de conception ; liez l'approbation à la vraie connexion."
  },
  "c8617a87-9a98-4d2d-81ca-f03211b15cb4": {
    "stem": "L'accès dépend du service, de l'appareil géré, du lieu et du montant de la transaction. De quel modèle s'agit-il ?",
    "options": [
      { "text": "Le contrôle d'accès basé sur les rôles, accordé selon la seule fonction dans l'organisation", "rationale": "Incorrect : les rôles seuls ne tiennent compte ni de l'appareil, ni du lieu, ni du montant." },
      { "text": "Le contrôle d'accès discrétionnaire, où le propriétaire des données décide de chaque accès", "rationale": "Incorrect : la discrétion du propriétaire ne décrit pas une décision fondée sur le contexte de la demande." },
      { "text": "Le contrôle d'accès basé sur les attributs (ABAC), évaluant sujet, ressource et contexte, pour cette application", "rationale": "Correct : quand le contexte décide, l'ABAC convient ; les rôles seuls sont trop grossiers." },
      { "text": "Le contrôle d'accès obligatoire, où les étiquettes et les habilitations décident de l'accès", "rationale": "Incorrect : étiquettes et habilitations ne couvrent pas l'appareil, le lieu ni le montant de la transaction." }
    ],
    "takeaway": "Quand le contexte décide, l'ABAC convient ; les rôles seuls sont trop grossiers."
  },
  "c29e876b-728a-4cea-85b5-b0af590a2b27": {
    "stem": "Les administrateurs détiennent en permanence des droits d'administrateur de domaine, au cas où. Quel est le meilleur remplacement ?",
    "options": [
      { "text": "Un compte administrateur partagé, protégé par un mot de passe très long et gardé secret", "rationale": "Incorrect : un compte partagé détruit l'imputabilité et concentre le risque sur un seul secret." },
      { "text": "Des droits d'administrateur limités aux jours de semaine et aux heures de bureau seulement", "rationale": "Incorrect : limiter les heures laisse le privilège permanent pendant toutes les heures où l'on travaille." },
      { "text": "Des comptes administrateur renommés pour que les attaquants ne devinent pas leurs noms", "rationale": "Incorrect : renommer les comptes ne retire aucun privilège ; l'obscurité n'est pas un contrôle." },
      { "text": "Une élévation juste-à-temps : temporaire, liée à la tâche, approuvée et journalisée, pour ce système", "rationale": "Correct : un privilège permanent fait de tout compte volé un domaine volé." }
    ],
    "takeaway": "Un privilège permanent fait de tout compte volé un domaine volé."
  },
  "f8c71dec-8dbf-49ec-8110-42db421ad06c": {
    "stem": "Un test d'intrusion est limité au niveau web, tandis que la base de données de paiement derrière lui est exemptée. Quel est le défaut ?",
    "options": [
      { "text": "Le test devrait être en boîte noire, pour que les testeurs ne sachent rien à l'avance du système", "rationale": "Incorrect : le niveau de connaissance des testeurs ne corrige pas un périmètre qui exclut la cible réelle." },
      { "text": "Le périmètre exclut l'actif dont la compromission définit le risque de l'ensemble, en réalité", "rationale": "Correct : le périmètre suit le risque et les flux de données, pas la commodité." },
      { "text": "Le test a besoin de davantage de testeurs affectés au même niveau web déjà couvert", "rationale": "Incorrect : ajouter des testeurs au niveau web ne teste toujours pas le chemin vers les données de paiement." },
      { "text": "Les constats devraient être classés par score CVSS avant l'impact sur l'activité métier", "rationale": "Incorrect : l'ordre de classement des constats ne répare pas un périmètre qui exclut l'actif critique." }
    ],
    "takeaway": "Le périmètre suit le risque et les flux de données, pas la commodité."
  },
  "8cdbf2cc-68d7-47cc-a29b-a58be6cf578f": {
    "stem": "Les balayages externes semblent propres, mais des correctifs locaux manquent sur les mêmes serveurs. Quelle est la meilleure amélioration ?",
    "options": [
      { "text": "Balayer chaque jour au lieu de chaque mois, depuis l'extérieur du pare-feu uniquement", "rationale": "Incorrect : balayer plus souvent du même point de vue externe ne voit toujours pas l'état local des serveurs." },
      { "text": "Changer de fournisseur de scanner et relancer les mêmes contrôles externes qu'auparavant, en bref", "rationale": "Incorrect : un nouvel outil au même endroit hérite du même angle mort sur les correctifs locaux." },
      { "text": "Des balayages authentifiés qui lisent les logiciels installés et la configuration réelle", "rationale": "Correct : les contrôles authentifiés voient la vérité locale qu'une vue extérieure ne peut pas voir." },
      { "text": "Balayer uniquement pendant les fenêtres de maintenance pour éviter les faux positifs gênants", "rationale": "Incorrect : le calendrier des balayages ne change pas ce qu'un balayage non authentifié peut observer." }
    ],
    "takeaway": "Les contrôles authentifiés voient la vérité locale qu'une vue extérieure ne peut pas voir."
  },
  "46eb6349-f427-41fc-9e55-17e19ed0b8ba": {
    "stem": "Les journaux restent sur chaque serveur, écrasés en sept jours, et un incident apparaît le dixième jour. Quelle est la meilleure correction ?",
    "options": [
      { "text": "Des copies manuelles hebdomadaires vers un dossier partagé, par les administrateurs des serveurs", "rationale": "Incorrect : des copies manuelles par les administrateurs mêmes que les journaux peuvent incriminer ne sont pas une preuve protégée." },
      { "text": "Réduire la verbosité des journaux pour que la rotation locale s'étire plus longtemps", "rationale": "Incorrect : journaliser moins pour garder plus longtemps échange la preuve contre la durée, et reste local." },
      { "text": "Des disques plus grands sur chaque serveur pour que les journaux locaux survivent plus longtemps", "rationale": "Incorrect : des journaux locaux plus longs restent modifiables par qui contrôle le serveur compromis." },
      { "text": "Un dépôt de journaux central et protégé, une heure synchronisée, une rétention selon le besoin", "rationale": "Correct : la preuve doit survivre à l'incident et aux personnes qu'elle peut incriminer." }
    ],
    "takeaway": "La preuve doit survivre à l'incident et aux personnes qu'elle peut incriminer."
  },
  "60c6a7b3-abd2-4c2d-a969-f08467f7cd9e": {
    "stem": "Un constat critique ne peut pas être corrigé avant 90 jours. Qu'est-ce qui rend la position intérimaire défendable ?",
    "options": [
      { "text": "Exception limitée dans le temps, contrôles compensatoires, propriétaire et date de revue", "rationale": "Correct : les exceptions sont des décisions encadrées, pas un retard silencieux." },
      { "text": "Retirer l'actif du périmètre de balayage jusqu'à l'arrivée du correctif du fournisseur", "rationale": "Incorrect : retirer l'actif du balayage cache l'exposition au lieu de la gouverner." },
      { "text": "Le marquer comme faux positif pour que le tableau de bord reste au vert pour la direction", "rationale": "Incorrect : falsifier le statut détruit la confiance dans tous les autres constats du tableau de bord." },
      { "text": "Attendre en silence, car annoncer le constat attirerait l'attention des attaquants extérieurs", "rationale": "Incorrect : le silence interne ne réduit pas l'exposition et empêche les contrôles compensatoires." }
    ],
    "takeaway": "Les exceptions sont des décisions encadrées, pas un retard silencieux."
  },
  "41ea6842-7e96-471f-a0c0-073d1ccafde6": {
    "stem": "Un fournisseur offre un SOC 2 de type I alors que vous demandiez si les contrôles ont fonctionné toute l'année. Que manque-t-il ?",
    "options": [
      { "text": "Le SOC 2 ne couvre jamais les contrôles de sécurité, seulement l'information financière des entreprises", "rationale": "Incorrect : le SOC 2 couvre bien des contrôles de sécurité ; le problème est le type de rapport offert." },
      { "text": "Le type I vise la conception à un instant ; le type II teste le fonctionnement sur une période, dans l'ensemble", "rationale": "Correct : faites correspondre le type de rapport à la question d'assurance posée." },
      { "text": "Le type I est un brouillon jusqu'à ce que l'auditeur externe le signe formellement et le publie", "rationale": "Incorrect : un type I signé reste une photographie de la conception, pas une preuve de fonctionnement." },
      { "text": "La période est trop courte, car le type I ne couvre qu'un seul trimestre d'activité du fournisseur", "rationale": "Incorrect : le type I ne couvre aucune période de fonctionnement ; il vise un instant donné." }
    ],
    "takeaway": "Faites correspondre le type de rapport à la question d'assurance posée."
  },
  "c9c962b6-3a0d-495d-8866-834bc110d8b9": {
    "stem": "Un correctif d'urgence doit contourner le gel des changements. Qu'est-ce qui garde cela sous contrôle ?",
    "options": [
      { "text": "Déployer d'abord et documenter le changement à la prochaine réunion mensuelle de l'équipe", "rationale": "Incorrect : documenter un mois plus tard laisse le changement d'urgence sans approbation ni plan de retour arrière." },
      { "text": "Laisser le fournisseur l'appliquer à distance avec un compte administrateur permanent dédié", "rationale": "Incorrect : un accès fournisseur permanent contourne le contrôle des changements au lieu de l'accélérer." },
      { "text": "Processus accéléré : approbation, preuves de test, plan de retour arrière, revue après, pour ce service", "rationale": "Correct : les changements d'urgence sont plus rapides, pas incontrôlés." },
      { "text": "Sauter les tests, car les urgences sont exemptées de tous les contrôles habituels de l'entreprise", "rationale": "Incorrect : l'urgence justifie la vitesse, pas l'abandon des tests et du plan de retour arrière." }
    ],
    "takeaway": "Les changements d'urgence sont plus rapides, pas incontrôlés."
  },
  "5fa749ed-9c94-49be-a333-d44844664b71": {
    "stem": "Un poste de travail peut contenir des preuves de vol de données. Quelle est la première étape de manipulation correcte ?",
    "options": [
      { "text": "Lancer immédiatement un nettoyage antivirus pour arrêter toute perte de données supplémentaire", "rationale": "Incorrect : le nettoyage modifie le disque et détruit des preuves avant leur préservation." },
      { "text": "Redémarrer en mode sans échec et chercher les documents volés dans les fichiers du poste", "rationale": "Incorrect : redémarrer détruit la mémoire volatile et la recherche modifie les preuves sur le disque." },
      { "text": "Laisser l'utilisateur continuer à travailler pendant que l'informatique surveille le trafic réseau", "rationale": "Incorrect : continuer à utiliser le poste écrase les preuves et peut poursuivre l'exfiltration." },
      { "text": "Préserver les preuves volatiles et imager le disque avant que l'analyse ne le modifie, en général", "rationale": "Correct : ordre de volatilité — captez ce qui disparaît en premier, analysez des copies." }
    ],
    "takeaway": "Ordre de volatilité : captez ce qui disparaît en premier, analysez des copies."
  },
  "771fc8a3-c1aa-4bd1-a7a4-8af944554ab8": {
    "stem": "Quel test de reprise après sinistre est le plus perturbateur et devrait rester rare et soigneusement planifié ?",
    "options": [
      { "text": "Interruption complète : la production bascule réellement vers le site de reprise, dans ce service", "rationale": "Correct : l'interruption complète prouve le plus et risque le plus." },
      { "text": "L'exercice sur table du plan de reprise avec le personnel clé de l'entreprise concernée, de cette manière", "rationale": "Incorrect : un exercice sur table ne perturbe rien ; il discute le plan sans basculer la production." },
      { "text": "Le test parallèle qui fait tourner la reprise à côté des systèmes de production actifs", "rationale": "Incorrect : le test parallèle prouve la reprise sans interrompre la production, donc moins perturbateur." },
      { "text": "La revue de liste de contrôle de la documentation de reprise et des listes de contacts", "rationale": "Incorrect : relire la documentation est le test le moins perturbateur de tous." }
    ],
    "takeaway": "L'interruption complète prouve le plus et risque le plus."
  },
  "6588ee01-de62-4b6f-b398-39f6b41ba3dd": {
    "stem": "Des échecs de connexion, puis un succès depuis un nouveau pays, puis des téléchargements massifs. Que doit faire le SIEM ?",
    "options": [
      { "text": "Classer chaque événement séparément pour que les analystes les jugent un par un, isolément, en soi", "rationale": "Incorrect : jugés isolément, ces événements semblent anodins ; leur enchaînement est le signal." },
      { "text": "Corréler la séquence en un seul incident prioritaire à trier par les analystes de sécurité", "rationale": "Correct : la corrélation transforme des événements en un incident qui vaut la peine d'agir." },
      { "text": "Supprimer les alertes, puisque la connexion a fini par réussir après les échecs répétés", "rationale": "Incorrect : le succès après des échecs, depuis un nouveau pays, aggrave le signal au lieu de l'effacer." },
      { "text": "Écrire à l'utilisateur pour lui demander si cette activité était bien la sienne, en toute confiance", "rationale": "Incorrect : demander au compte peut-être compromis de se valider lui-même n'est pas un triage." }
    ],
    "takeaway": "La corrélation transforme des événements en un incident qui vaut la peine d'agir."
  },
  "aac7881c-9779-4c86-bb2a-bb7cf1944ec9": {
    "stem": "Le confinement d'un serveur compromis détruirait les preuves en mémoire volatile. Quel est le meilleur chemin de décision ?",
    "options": [
      { "text": "Toujours débrancher en premier, quelles que soient les preuves perdues dans la mémoire vive", "rationale": "Incorrect : débrancher systématiquement sacrifie la preuve même quand la propagation est déjà contenue." },
      { "text": "Ne jamais confiner avant la fin de l'analyse légale, quelle que soit l'ampleur de la propagation en cours", "rationale": "Incorrect : attendre systématiquement laisse l'attaque se propager pendant la préservation des preuves." },
      { "text": "Peser propagation continue contre perte de preuves, le responsable d'incident décidant, dans les faits", "rationale": "Correct : confinement contre préservation est un arbitrage dirigé et documenté." },
      { "text": "Demander au propriétaire du serveur de décider seul, selon le seul impact sur son activité", "rationale": "Incorrect : le propriétaire seul ne pèse ni la preuve ni la propagation au-delà de son serveur." }
    ],
    "takeaway": "Confinement contre préservation est un arbitrage dirigé et documenté."
  },
  "6e8c7db1-2066-4f93-9cf7-5da80b32d25c": {
    "stem": "La revue de sécurité n'a lieu que juste avant la livraison, et les défauts de conception continuent d'être livrés. Quel est le meilleur changement ?",
    "options": [
      { "text": "Un test d'intrusion final plus long avant chaque date de livraison majeure du produit", "rationale": "Incorrect : tester plus longtemps à la fin constate les défauts de conception sans les empêcher." },
      { "text": "Davantage de commentaires de code expliquant où les contrôles de sécurité devraient aller", "rationale": "Incorrect : des commentaires ne remplacent ni les exigences de sécurité ni la modélisation des menaces." },
      { "text": "Un programme de prime aux bogues après le lancement pour trouver ce que la revue a manqué", "rationale": "Incorrect : la prime aux bogues trouve les défauts après livraison, quand ils coûtent le plus cher." },
      { "text": "Modélisation des menaces et exigences dès la conception, testées à chaque itération, sur cette base", "rationale": "Correct : déplacez à gauche — les défauts coûtent le moins là où ils sont introduits." }
    ],
    "takeaway": "Déplacez à gauche : les défauts coûtent le moins là où ils sont introduits."
  },
  "b7a0b839-b9d9-4c45-b319-92acb3f238e0": {
    "stem": "Une API renvoie n'importe quel dossier client si l'identifiant dans l'URL est modifié. De quelle faille s'agit-il ?",
    "options": [
      { "text": "Autorisation au niveau objet défaillante : la propriété n'est jamais vérifiée par objet, pour ce système", "rationale": "Correct : authentifiez l'appelant, puis autorisez chaque objet qu'il touche." },
      { "text": "Une injection : l'entrée de l'utilisateur est exécutée dans une requête de base de données", "rationale": "Incorrect : rien n'est injecté ici ; l'API sert simplement l'objet d'un autre client sans vérifier la propriété." },
      { "text": "Un script intersite (XSS) : un script s'exécute dans le navigateur d'un autre utilisateur", "rationale": "Incorrect : aucun script ne s'exécute chez autrui ; c'est l'autorisation par objet qui manque." },
      { "text": "Une mauvaise configuration de sécurité : des identifiants par défaut sont restés activés", "rationale": "Incorrect : les identifiants par défaut n'expliquent pas l'accès au dossier d'un autre client authentifié." }
    ],
    "takeaway": "Authentifiez l'appelant, puis autorisez chaque objet qu'il touche."
  },
  "59ebf857-2997-4efc-8137-ee14bc741725": {
    "stem": "Les dépendances continuent d'être livrées avec des vulnérabilités connues que personne ne remarque. Quel contrôle convient ?",
    "options": [
      { "text": "L'analyse statique du code maison, uniquement à la recherche de failles d'injection déjà connues", "rationale": "Incorrect : analyser le code maison ne voit pas les vulnérabilités des composants tiers livrés." },
      { "text": "Analyse de composition logicielle (SCA), SBOM et politique de mise à jour en CI, comme prévu", "rationale": "Correct : sachez ce que vous livrez — SCA et SBOM rendent le risque des composants visible." },
      { "text": "La revue manuelle des notes de version quand les développeurs ont du temps libre", "rationale": "Incorrect : une revue opportuniste manque exactement les vulnérabilités que personne ne remarque." },
      { "text": "Épingler chaque dépendance pour toujours, afin que rien ne change jamais dans la livraison", "rationale": "Incorrect : épingler pour toujours conserve les vulnérabilités connues au lieu de les corriger." }
    ],
    "takeaway": "Sachez ce que vous livrez : SCA et SBOM rendent le risque des composants visible."
  },
  "08ceb1aa-0287-4698-b22e-1d8e2afea905": {
    "stem": "Un assistant de codage IA génère du code que les développeurs fusionnent sans relecture. Quel est le contrôle du risque ?",
    "options": [
      { "text": "Interdire l'assistant et revenir à un développement entièrement manuel pour toute l'équipe", "rationale": "Incorrect : l'interdiction totale renonce à l'outil au lieu de gouverner le code qu'il produit." },
      { "text": "Faire confiance au code généré, car le modèle a été entraîné sur du code de qualité reconnue", "rationale": "Incorrect : l'entraînement ne garantit ni la correction ni la sécurité du code produit ici." },
      { "text": "Ne relire que le code qui touche directement l'interface utilisateur de l'application livrée", "rationale": "Incorrect : les failles les plus graves vivent souvent loin de l'interface, dans la logique et les données." },
      { "text": "Relecture humaine plus SAST et SCA sur le code généré, comme pour le code humain", "rationale": "Correct : le code généré est une entrée non fiable jusqu'à relecture et tests." }
    ],
    "takeaway": "Le code généré est une entrée non fiable jusqu'à relecture et tests."
  },
  "bfa9026b-d72b-49e0-a741-c9573c8ef7c9": {
    "stem": "Un manager vous demande de cacher aux régulateurs une violation touchant la sécurité pour protéger le trimestre. Qu’est-ce qui gouverne d’abord votre réponse ?",
    "options": [
      { "text": "Protéger la société et agir honorablement, même sous pression de l’employeur", "rationale": "Correct : Les canons d’éthique s’appliquent dans l’ordre : société et honneur avant loyauté." },
      { "text": "Servir d’abord l’employeur, car la loyauté envers les mandants prime tout autre devoir", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Faire avancer d’abord la profession, en publiant les détails pour revue par les pairs", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Suivre d’abord l’instruction du manager, puis consigner votre désaccord en privé", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Les canons d’éthique s’appliquent dans l’ordre : société et honneur avant loyauté."
  },
  "153f812e-0662-4289-bdfa-f3f35205fba7": {
    "stem": "Une instruction de paiement signée est ensuite niée par son émetteur. Quel pilier de sécurité répond directement à ce déni ?",
    "options": [
      { "text": "La disponibilité, appuyée par des copies redondantes de l’instruction de paiement", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "La non-répudiation, appuyée par l’authenticité du signataire et du document, en pratique", "rationale": "Correct : La non-répudiation empêche le déni ; l’authenticité prouve l’origine." },
      { "text": "La confidentialité, appuyée par le chiffrement de l’instruction pendant le transit", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "L’intégrité seule, appuyée par une somme de contrôle stockée près de l’instruction", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La non-répudiation empêche le déni ; l’authenticité prouve l’origine."
  },
  "e7fa7852-709a-4d3c-946c-94fcb7ab05f6": {
    "stem": "Un conseil veut aligner la sécurité sur la stratégie, avec COBIT, SABSA, ISO et NIST cités. Quelle est la tâche de gouvernance ?",
    "options": [
      { "text": "Adopter tous les référentiels à la fois pour ne laisser aucun domaine sans couverture", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Choisir seulement le référentiel le plus récent, les anciens ne gouvernant plus le risque", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Relier chaque référentiel aux décisions, responsables et mesures du conseil", "rationale": "Correct : La gouvernance relie référentiels, stratégie, responsables et mesures." },
      { "text": "Laisser chaque équipe choisir son référentiel, sans rapport commun au conseil", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La gouvernance relie référentiels, stratégie, responsables et mesures."
  },
  "d8597c90-0de8-4038-ab1d-243792ea8f6b": {
    "stem": "Les RH enquêtent sur des frais, la police sur un vol, un régulateur sur des rapports. Qu’est-ce qui diffère d’abord ?",
    "options": [
      { "text": "Le type d’enquête ne change rien, les trois suivant des règles strictement identiques", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Seul le dossier pénal exige des preuves, les autres peuvent suivre l’avis du manager", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Seul le régulateur exige des dossiers, les autres doivent éviter les notes écrites, documenté pour revue", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Le type d’enquête fixe pouvoirs, preuve requise et notifications, avec responsables nommés", "rationale": "Correct : Enquêtes administrative, pénale, civile, réglementaire et sectorielle diffèrent." }
    ],
    "takeaway": "Enquêtes administrative, pénale, civile, réglementaire et sectorielle diffèrent."
  },
  "ddaff768-db96-40bb-a855-208329c5d330": {
    "stem": "Une équipe de conception liste usurpation, altération et élévation par flux avant de construire. Que fait-elle ?",
    "options": [
      { "text": "Elle modélise les menaces de la conception, mesures choisies tôt, documenté pour revue", "rationale": "Correct : La modélisation trouve les menaces de conception quand corriger coûte peu." },
      { "text": "Elle teste l’intrusion de la conception, exploits prouvés avant tout code écrit, documenté pour revue", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Elle accepte le risque de la conception, signature des responsables avant le code", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Elle scanne les vulnérabilités de la conception, niveaux de correctifs connus, suivi jusqu’à clôture", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La modélisation trouve les menaces de conception quand corriger coûte peu."
  },
  "5494edde-125e-4a7d-9132-2a1a875b8e17": {
    "stem": "Un fournisseur propose du matériel réseau bon marché sans provenance, sans SBOM ni droit d’audit. Quelle est la réponse SCRM ?",
    "options": [
      { "text": "Accepter si le prix est bas, le risque matériel prenant fin à l’installation même", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Refuser ou conditionner : provenance, SBOM et droits d’audit exigés, en général", "rationale": "Correct : Le SCRM gère altération, contrefaçons et implants avant leur entrée." },
      { "text": "Accepter après un seul scan, les contrefaçons ne pouvant cacher de micrologiciel", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Refuser tous les fournisseurs également, le risque supply chain étant ingérable", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Le SCRM gère altération, contrefaçons et implants avant leur entrée."
  },
  "03b24217-8cbf-48a1-a489-b015ba6bf984": {
    "stem": "Les clics d’hameçonnage baissent, mais les signalements réels aussi, par peur du blâme. Comment changer le programme ?",
    "options": [
      { "text": "Publier un classement nominatif des cliqueurs pour que la honte réduise les clics", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Retirer des bonus aux cliqueurs répétés pour rendre le clic personnellement coûteux", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Récompenser les signalements, accompagner en privé, mesurer la qualité", "rationale": "Correct : La sensibilisation marche quand signaler est sûr et mesuré." },
      { "text": "Arrêter toutes les simulations, tout clic signifiant l’échec de la formation", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La sensibilisation marche quand signaler est sûr et mesuré."
  },
  "d62195da-c926-4843-bbae-580b3328158b": {
    "stem": "Un système doit empêcher un utilisateur peu habilité de lire des données sensibles, sans rien dire des données altérées. Quel modèle convient ?",
    "options": [
      { "text": "Biba, conçu pour l’intégrité par interdiction d’écrire vers le haut et lire vers le bas", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Clark-Wilson, conçu pour les transactions commerciales et la séparation des tâches", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Brewer-Nash, conçu pour les murs de conflit d’intérêts selon l’historique d’accès", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Bell-LaPadula, conçu pour la confidentialité par interdiction de lire vers le haut", "rationale": "Correct : Nommez d’abord la propriété : confidentialité mène à Bell-LaPadula." }
    ],
    "takeaway": "Nommez d’abord la propriété : confidentialité mène à Bell-LaPadula."
  },
  "b39d7cc9-9190-49e2-822e-9f84c73d2c4c": {
    "stem": "Les exigences disent que les données patient restent au pays et reviennent en quatre heures. Quelle est l’étape suivante ?",
    "options": [
      { "text": "Choisir des mesures traçables vers ces exigences, puis tester chacune", "rationale": "Correct : Les mesures se choisissent depuis les exigences, jamais du catalogue." },
      { "text": "Acheter d’abord le lot produit standard, puis y mapper les exigences ensuite", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Copier les mesures d’un hôpital voisin, taille semblable signifiant besoins semblables", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Demander au fournisseur ce qu’il vend, puis écrire les exigences en conséquence", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Les mesures se choisissent depuis les exigences, jamais du catalogue."
  },
  "fb009288-c590-40d7-9a45-f4f37897d6a3": {
    "stem": "Un portable doit prouver que sa chaîne de démarrage est intacte avant de libérer les clés disque. Quelle capacité aide ?",
    "options": [
      { "text": "Un disque plus grand chiffrant les fichiers plus vite après le démarrage système", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Un TPM mesurant l’état de démarrage et scellant les clés aux valeurs attendues", "rationale": "Correct : Le démarrage mesuré avec TPM lie les clés à un état connu." },
      { "text": "Un verrouillage d’écran masquant le bureau pendant un démarrage non vérifié", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Une image de sauvegarde restaurant le système après altération du démarrage", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Le démarrage mesuré avec TPM lie les clés à un état connu."
  },
  "ccb2ae50-f3b8-45aa-a804-cb4aaf52baf0": {
    "stem": "Un attaquant pouvant soumettre des messages choisis et lire les chiffrés mène quelle classe d’attaque ?",
    "options": [
      { "text": "Cryptanalyse à chiffré seul, travaillant uniquement depuis la sortie interceptée", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Cryptanalyse par canal auxiliaire, mesurant temps ou puissance en fonctionnement", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Cryptanalyse à texte clair choisi, sondant le chiffrement avec ses entrées, dans ce système", "rationale": "Correct : Texte clair choisi : l’attaquant contrôle les entrées, observe les sorties." },
      { "text": "Cryptanalyse par injection de fautes, perturbant le matériel pour fuiter la clé", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Texte clair choisi : l’attaquant contrôle les entrées, observe les sorties."
  },
  "0b713b4d-0790-4368-8288-4dc335248477": {
    "stem": "Une salle serveur a un seul refroidissement, aucune détection de fuite et des sprinklers sur les baies. Quel est le manque de conception ?",
    "options": [
      { "text": "Mesures réseau : commutation plus rapide, bande passante et câblage plus propre", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Mesures d’identité : mots de passe plus forts, MFA et sessions plus courtes", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Mesures logicielles : correctifs, revue de code et scan des dépendances", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Mesures d’installation : HVAC, alimentation, détection et suppression", "rationale": "Correct : Les mesures de site couvrent HVAC, énergie, feu, eau et zones restreintes." }
    ],
    "takeaway": "Les mesures de site couvrent HVAC, énergie, feu, eau et zones restreintes."
  },
  "6a6eacee-7711-4bde-b11d-a4bde87bfd4f": {
    "stem": "Un système est retiré, mais ses données, licences et règles réseau demeurent. Quelle étape du cycle a échoué ?",
    "options": [
      { "text": "Retrait et élimination, étape finale du cycle de vie du système, documenté pour revue", "rationale": "Correct : Le cycle SI va des besoins des parties au retrait et à l’élimination." },
      { "text": "Analyse des exigences, première étape où les besoins des parties sont fixés, avec un responsable assigné", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Conception d’architecture, où composants et frontières de confiance sont dessinés, suivi jusqu’à clôture", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Vérification et validation, où le système construit est contrôlé à la spécification, documenté pour revue", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Le cycle SI va des besoins des parties au retrait et à l’élimination."
  },
  "84337d71-094f-4941-8603-35874b669201": {
    "stem": "Une entreprise partenaire doit laisser son personnel utiliser votre portail sans que vous stockiez leurs mots de passe. Qu’est-ce qui convient ?",
    "options": [
      { "text": "Mots de passe partagés, synchronisés chaque nuit entre les deux annuaires", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Identité fédérée, confiance aux assertions signées de leur fournisseur", "rationale": "Correct : La fédération fait confiance aux assertions du partenaire, sans mots de passe stockés." },
      { "text": "Un compte admin commun, délivré au partenaire pour ses besoins d’accès portail", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Réutilisation des mots de passe par le personnel, pour un sentiment de connexion unique", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La fédération fait confiance aux assertions du partenaire, sans mots de passe stockés."
  },
  "dc4bb756-3483-4bf9-a25a-7ae92e9792e5": {
    "stem": "Les utilisateurs approuvent des pushes MFA non demandés et les réinitialisations help-desk sont faibles. Qu’est-ce qui renforce l’authentification ?",
    "options": [
      { "text": "Mots de passe plus longs seulement, la fatigue push étant un problème de formation du personnel", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Plus de prompts push, les répétitions finissant par atteindre le vrai utilisateur", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Appariement de numéro ou facteurs anti-hameçonnage, réinitialisations vérifiées", "rationale": "Correct : L’authentification doit résister fatigue, hameçonnage et récupération faible." },
      { "text": "Liens de réinitialisation par e-mail seulement, les boîtes étant protégées par MFA", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "L’authentification doit résister fatigue, hameçonnage et récupération faible."
  },
  "61155742-b477-4b3c-819b-1eb3dba8982e": {
    "stem": "Les serveurs dérivent de la construction approuvée et nul ne sait quel changement l’a causé. Quelle discipline manque ?",
    "options": [
      { "text": "Gestion des incidents : déclaration, confinement et leçons apprises ensuite", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Formation sensibilisation : champions, simulations et mesures d’efficacité", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Modélisation des menaces : flux, frontières de confiance et cas d’abus", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Gestion des configurations : références et changements tracés", "rationale": "Correct : Références et automatisation empêchent la dérive silencieuse." }
    ],
    "takeaway": "Références et automatisation empêchent la dérive silencieuse."
  },
  "6a92f648-cfa7-46ae-9919-63dc028e7885": {
    "stem": "Un opérateur détient des droits admin permanents, ne tourne jamais et approuve son travail. Quels concepts sont violés ?",
    "options": [
      { "text": "Moindre privilège, séparation des tâches, contrôle des comptes privilégiés", "rationale": "Correct : Opérations fondamentales : moindre privilège, SoD, PAM, rotation, SLA." },
      { "text": "Défense en profondeur, conception fail-secure et vie privée dès la conception", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Classification des données, étiquettes de traitement et règles de rétention", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Codage sécurisé, revue de code et gestion des dépendances du pipeline", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Opérations fondamentales : moindre privilège, SoD, PAM, rotation, SLA."
  },
  "1693061b-3f0b-469d-96d1-c0ca5e1b5abd": {
    "stem": "Des bandes de sauvegarde avec données clients traînent sans étiquette dans un couloir public. Quelle protection manque ?",
    "options": [
      { "text": "Segmentation réseau séparant le trafic de sauvegarde du trafic des utilisateurs", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Gestion et protection des médias selon la classification des données", "rationale": "Correct : La protection des ressources suit les médias partout où ils vont." },
      { "text": "Identité fédérée laissant les partenaires atteindre les consoles sans délai", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Signature de code prouvant que le logiciel vient de l’éditeur approuvé", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La protection des ressources suit les médias partout où ils vont."
  },
  "7fe60fe0-af5b-43f1-b327-9263c1372919": {
    "stem": "Un malware est détoné en sandbox avant livraison au personnel. Quelle mesure est-ce ?",
    "options": [
      { "text": "Une mesure de reprise, avec sauvegardes, bascule et sites alternatifs", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Une mesure de gouvernance, avec politique, normes et rapports au conseil", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Une mesure de détection préventive, avec IDS, WAF et anti-malware, en usage normal", "rationale": "Correct : Sandbox, honeypots, IDS/IPS et NGFW sont des couches de détection." },
      { "text": "Une mesure personnel, avec vérification, rotation et congés obligatoires", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Sandbox, honeypots, IDS/IPS et NGFW sont des couches de détection."
  },
  "e6ffda00-c047-4304-85b1-f2b41cf27095": {
    "stem": "Une faille critique est exploitée activement, mais le correctif attend la fenêtre mensuelle. Que changer ?",
    "options": [
      { "text": "Priorisation alphabétique : corriger les fournisseurs par nom chaque mois", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Priorisation par âge : failles les plus anciennes d’abord, exploitation ignorée", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Priorisation par taille : plus petits correctifs d’abord pour les compteurs", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Priorisation par le risque : correctif d’urgence pour failles exploitées, pour ce service", "rationale": "Correct : La priorité suit exploitabilité et exposition, pas le calendrier." }
    ],
    "takeaway": "La priorité suit exploitabilité et exposition, pas le calendrier."
  },
  "c0c4d902-92ec-46f0-8046-e64c922ebc08": {
    "stem": "Un service doit survivre à la perte de son seul centre de données avec quelques minutes d’arrêt. Quelle stratégie convient ?",
    "options": [
      { "text": "Plusieurs sites de traitement, réplication et bascule testée, en bref", "rationale": "Correct : La stratégie suit RTO/RPO : HA et sites multiples pour des minutes." },
      { "text": "Sauvegardes nocturnes seules, restaurées sur matériel neuf après achat", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Contrat de site froid seul, équipement commandé après le sinistre survenu", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Limites d’assurance plus hautes seules, indemnisant après la panne", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "La stratégie suit RTO/RPO : HA et sites multiples pour des minutes."
  },
  "18c3d5a8-627c-4840-b7f1-db504746f430": {
    "stem": "Après une inondation, qui déclare le sinistre, qui communique, qui restaure d’abord ? Qu’est-ce qui doit déjà le définir ?",
    "options": [
      { "text": "Le programme de sensibilisation : champions, formation et simulations", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Le processus DR : réponse, personnel, communications, restauration", "rationale": "Correct : Les processus DR prédéfinissent personnes, communications et restauration." },
      { "text": "La norme de codage : validation d’entrée, encodage de sortie, journaux", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Le schéma de classification : étiquettes, traitement et rétention", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Les processus DR prédéfinissent personnes, communications et restauration."
  },
  "79429b5b-4716-4f49-a68d-507bacee3b18": {
    "stem": "L’IT répète la bascule chaque année, mais les métiers ne pratiquent jamais les contournements manuels. Que manque-t-il ?",
    "options": [
      { "text": "Plus de sauvegardes chaque nuit, points de restauration toujours récents", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Pare-feu périmétriques plus forts, sinistres gardés hors du réseau", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Exercices de continuité avec les métiers, pas seulement tests IT, dans l'ensemble", "rationale": "Correct : Les exercices BC testent personnes et processus, pas seulement systèmes." },
      { "text": "Rétentions plus longues, anciens dossiers survivant à tout sinistre", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Les exercices BC testent personnes et processus, pas seulement systèmes."
  },
  "aa64b0e4-9278-4db1-ae7e-8aaa2d8cf4d5": {
    "stem": "Le talonnage est fréquent, les badges visiteurs non vérifiés, la porte serveur calée ouverte. Qu’est-ce qui a échoué ?",
    "options": [
      { "text": "Contrôle d’accès logique : rôles, attributs et points de décision quotidiens", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Contrôle cryptographique : garde des clés, rotation et choix d’algorithme", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Contrôle logiciel : analyse statique, dépendances et revue de code", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Sécurité physique : contrôles périmétriques et internes en couches", "rationale": "Correct : Les couches physiques doivent travailler ensemble : périmètre, interne, restreint." }
    ],
    "takeaway": "Les couches physiques doivent travailler ensemble : périmètre, interne, restreint."
  },
  "1914b48c-bb40-469a-b30d-0017c5b9c331": {
    "stem": "Le personnel voyage en région à haut risque avec données clients sur portables et sans plan de contact. Qu’est-ce qui vient d’abord ?",
    "options": [
      { "text": "Sécurité du personnel : briefing voyage, minimisation, plan d’urgence", "rationale": "Correct : Les personnes d’abord : voyage, contrainte et urgence avant matériel." },
      { "text": "Valeur des actifs : assurer les portables au coût complet de remplacement", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Vitesse réseau : acheter des données roaming pour travailler partout", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Risque d’image : préparer un communiqué si un portable est perdu", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Les personnes d’abord : voyage, contrainte et urgence avant matériel."
  },
  "6fe43152-d7ca-45f6-a9a6-500abe9fccb2": {
    "stem": "Un composant acheté arrive en fin de support pendant que votre produit le livre encore. Quelle est la tâche d’impact sécurité ?",
    "options": [
      { "text": "Ignorer, le statut de support fournisseur n’affectant jamais votre produit, documenté pour revue", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Évaluer le risque du logiciel acquis : remplacer ou isoler, documenté pour revue, suivi jusqu’à clôture", "rationale": "Correct : Le logiciel acquis hérite du cycle fournisseur, fin de support incluse." },
      { "text": "Cacher aux clients, la divulgation créant plus de risque que le silence, suivi jusqu’à clôture", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." },
      { "text": "Forker en silence, maintenir du code inconnu ne créant aucun risque nouveau, avec un responsable assigné", "rationale": "Incorrect : ceci ne répond pas à l’objectif testé ; voir la leçon indiquée." }
    ],
    "takeaway": "Le logiciel acquis hérite du cycle fournisseur, fin de support incluse."
  },
};
