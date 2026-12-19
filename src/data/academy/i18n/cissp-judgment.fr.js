// Traduction fr-FR (français de France, registre « vous ») des 24 questions
// de jugement CISSP révisées (src/data/academy/cisspPhase2.js, domaines
// 2/5/6, 8 chacune). SOURCE D'AUTEUR UNIQUEMENT : lue par
// scripts/export-content-lib.mjs, qui la place dans backend/data/content.json
// (cisspPhase2.judgmentI18n.fr) derrière l'API de contenu réservée aux
// abonnés — ne jamais importer depuis le code de l'application, les
// questions de jugement sont du contenu d'examen premium (même règle que
// cissp.fr.js / cardsI18n.js).
// Règle de l'UUID partagé : chaque traduction recouvre l'UUID anglais de la
// même question, options dans le même ordre (correctIndex inchangé), jamais
// un nouvel UUID. Commandes, code et acronymes d'examen (MFA, DLP, SSD,
// RTO, RPO, ABAC…) restent en anglais (docs/LOCALIZATION-GLOSSARY.md).
export default {
  "a9c6a9c2-aa81-4e05-8b5b-98d7e432b92d": {
    "stem": "Harborline Insurance (assureur fictif) est soumis à une obligation de conservation légale (legal hold) couvrant les messages de sinistres des deux dernières années. Un traitement de rétention doit supprimer ce soir les jeux de sauvegarde de plus de 90 jours, dont certains contiennent des messages visés. L'équipe sauvegarde propose de suspendre la suppression uniquement pour la messagerie active. Quelle est la MEILLEURE action ?",
    "options": [
      { "text": "Laisser le traitement s'exécuter sur les sauvegardes et ne conserver que la messagerie active, car les sauvegardes sont des copies opérationnelles hors du périmètre de l'obligation.", "rationale": "Incorrect : l'obligation s'étend aux sauvegardes et archives contenant des données visées. Les supprimer peut constituer une destruction de preuves, même si la copie active survit." },
      { "text": "Restaurer ce soir chaque jeu de sauvegarde sur un nouveau serveur isolé, puis informer le service juridique et le propriétaire des données une fois la conservation terminée.", "rationale": "Incorrect : tout restaurer est disproportionné, crée de nouvelles copies sensibles et agit avant de confirmer le périmètre avec le service juridique et le propriétaire." },
      { "text": "Suspendre la suppression des jeux de sauvegarde visés, confirmer le périmètre avec le service juridique et le propriétaire des données, et documenter ce qui a été conservé.", "rationale": "Correct : la conservation doit couvrir chaque copie visée, la décision de périmètre revient au service juridique et au propriétaire, et le registre prouve la diligence." },
      { "text": "Chiffrer les jeux de sauvegarde, garder les bandes en rotation dans le parc, et laisser la rétention détruire les clés de chiffrement selon le calendrier initial ce soir.", "rationale": "Incorrect : détruire les clés détruit les preuves conservées aussi sûrement que supprimer les données elles-mêmes." }
    ],
    "takeaway": "Une obligation de conservation suit les données jusque dans les sauvegardes et les archives : suspendez la destruction de chaque copie visée et documentez le périmètre avec le service juridique."
  },
  "13b3bc35-a1fa-45f8-9076-3e3f475a4200": {
    "stem": "Chez le détaillant fictif Northgate Outfitters, l'équipe QA demande une copie complète de la base clients de production — noms, adresses, jetons de paiement et historique de commandes — pour tester une modification du paiement. Le propriétaire des données n'a pas été consulté. Que doit recommander le responsable sécurité EN PREMIER ?",
    "options": [
      { "text": "Fournir un sous-ensemble minimisé, masqué ou synthétique approuvé par le propriétaire des données pour cet usage, avec une date d'expiration pour la copie.", "rationale": "Correct : la minimisation des données et la limitation de finalité passent d'abord ; le propriétaire approuve l'usage, et la copie expire au lieu de traîner en QA." },
      { "text": "Copier la base complète en QA, la restreindre au segment réseau QA, et rappeler aux testeurs que les données clients restent internes à l'entreprise, sans exception.", "rationale": "Incorrect : l'emplacement réseau ne réduit pas la sensibilité des données et ne remplace ni l'approbation du propriétaire ni la minimisation." },
      { "text": "Ne copier que les noms, adresses et jetons de paiement, car les jetons ne sont pas de vrais numéros de carte et l'historique n'est pas nécessaire au test.", "rationale": "Incorrect : des jetons liés à des identités restent sensibles, et la demande portait sur bien plus que ce que le test exige." },
      { "text": "Refuser le test du paiement jusqu'à sa refonte complète, car tout usage de données issues de la production en QA est un risque inacceptable.", "rationale": "Incorrect : le besoin métier est légitime ; la réponse managériale est une mesure proportionnée, pas un blocage pur et simple du travail." }
    ],
    "takeaway": "Minimisez d'abord : sous-ensembles synthétiques ou masqués, approbation du propriétaire pour la finalité, et expiration — jamais une copie complète de production par défaut."
  },
  "f6117d1b-3ab1-4651-8bef-284e1a15885a": {
    "stem": "Maya, employée fictive, passe de la Paie aux Ventes. Sa revue d'accès montre qu'elle a conservé ses droits d'approbation des paiements de paie et reçu aussi des droits d'approbation des remises commerciales, car le ticket de transfert n'a fait qu'ajouter le nouveau rôle. Quelle est la MEILLEURE action corrective ?",
    "options": [
      { "text": "Laisser les deux rôles d'approbation en place jusqu'à la revue d'accès annuelle, car Maya est de confiance et le chevauchement peut aider la passation.", "rationale": "Incorrect : la confiance ne corrige pas un conflit de séparation des tâches, et attendre un an laisse l'exposition ouverte." },
      { "text": "Retirer l'approbation paie, faire approuver par le propriétaire Ventes uniquement ce qu'exige le nouveau rôle, et recertifier ses droits d'accès.", "rationale": "Correct : un transfert est un retrait plus un octroi. Les approbations héritées doivent partir, le nouvel accès exige l'approbation du propriétaire, et la recertification prouve le résultat." },
      { "text": "Retirer l'approbation des remises commerciales et garder l'approbation paie, car cet accès a été accordé en premier et est plus difficile à remplacer.", "rationale": "Incorrect : l'ancienneté de l'octroi est sans importance ; son poste actuel définit l'accès qu'elle doit détenir." },
      { "text": "Garder les deux rôles un trimestre, mais exiger que son manager contresigne chaque approbation de paie et de remise qu'elle effectue pendant ce temps.", "rationale": "Incorrect : un contournement par contresignature préserve la combinaison toxique au lieu de la retirer, et dépend d'une conformité humaine parfaite." }
    ],
    "takeaway": "Les transferts accumulent les accès si vous ne retirez pas l'ancien rôle : retirez les approbations héritées, faites approuver le nouveau rôle, puis recertifiez."
  },
  "5f5d4f06-b353-4e45-a39a-e11a8f12182f": {
    "stem": "Un prestataire fictif, Brightpath Systems, a besoin d'un accès élevé pour appliquer un correctif sur un serveur de production et estime le travail à deux heures. Il demande un compte administrateur permanent « pour éviter les délais la prochaine fois ». Quelle est la MEILLEURE réponse ?",
    "options": [
      { "text": "Créer le compte permanent, le désactiver entre les visites, et le réactiver chaque fois que le prestataire téléphone au centre de services pour intervenir.", "rationale": "Incorrect : un compte privilégié permanent que n'importe qui peut réactiver sur un appel est un risque permanent avec des étapes en plus." },
      { "text": "Partager un compte administrateur existant pour la fenêtre de deux heures, enregistrer la session, puis changer ce mot de passe juste après l'intervention.", "rationale": "Incorrect : des identifiants partagés détruisent la traçabilité de tout ce qui est fait pendant la session, même avec un changement de mot de passe ensuite." },
      { "text": "Refuser le correctif jusqu'au renouvellement du contrat, quand les conditions d'accès permanent, la responsabilité et les droits d'audit pourront être renégociés.", "rationale": "Incorrect : retarder un correctif nécessaire échange un risque d'accès gérable contre une exposition de production non corrigée." },
      { "text": "Accorder une élévation juste-à-temps limitée au correctif, avec MFA, journalisation de session et expiration automatique après la fenêtre prévue.", "rationale": "Correct : un accès limité dans le temps et la tâche, fortement authentifié et enregistré, donne au prestataire ce qu'exige le travail et rien qui lui survive." }
    ],
    "takeaway": "L'élévation d'un prestataire doit être juste-à-temps, limitée, protégée par MFA, journalisée et auto-expirante — jamais un compte permanent."
  },
  "366f9e28-e544-4413-9a1c-450d6b49ad78": {
    "stem": "Chez le logisticien fictif Cedarline Freight, le tableau de bord des sauvegardes est au vert depuis 90 jours. Aucune restauration n'a jamais été testée, et le comité d'audit demande au responsable sécurité de valider que les objectifs de reprise sont atteints. Que doit faire le responsable ?",
    "options": [
      { "text": "Valider pour le comité, car quatre-vingt-dix jours de tâches de sauvegarde réussies sont une preuve objective que la reprise fonctionne correctement.", "rationale": "Incorrect : des sauvegardes au vert prouvent que des données ont été écrites, pas qu'elles peuvent être restaurées, sont intactes, ou respectent les objectifs de temps de reprise." },
      { "text": "Refuser la validation jusqu'à ce qu'une restauration isolée vérifie l'intégrité des données, la reprise applicative et les RTO et RPO réels.", "rationale": "Correct : la reprise ne se prouve qu'en restaurant. Un test isolé valide l'intégrité et les délais sans risquer la production." },
      { "text": "Valider avec une note écrite indiquant que les restaurations restent non testées, afin que le comité d'audit porte formellement ce risque résiduel.", "rationale": "Incorrect : une note ne transforme pas une mesure non testée en preuve ; la validation déformerait le niveau d'assurance réel." },
      { "text": "Lancer ce soir un basculement complet de production en conditions réelles, puis valider une fois les services restaurés avec succès pour les utilisateurs.", "rationale": "Incorrect : un basculement de production non planifié comme premier test risque de causer la panne qu'il est censé prévenir." }
    ],
    "takeaway": "Les sauvegardes ne sont pas la reprise : seule une restauration testée — intégrité, application, RTO/RPO — mérite une validation."
  },
  "45a27a77-f49a-4b3f-8a81-6ada60987a72": {
    "stem": "Une entreprise de paiement fictive, Valebridge Pay, exige deux approbateurs différents pour les remboursements au-dessus d'un seuil. Votre échantillon de 25 remboursements en trouve 4 où les deux approbations venaient d'un même compte superviseur partagé. Le propriétaire de la mesure dit que les montants étaient faibles. Quelle est la MEILLEURE étape suivante ?",
    "options": [
      { "text": "Accepter le résultat de l'échantillon, car les montants remboursés étaient faibles et chaque transaction échantillonnée semble légitime et correctement documentée.", "rationale": "Incorrect : la mesure a échoué par conception dans l'échantillon ; de faibles montants échantillonnés ne bornent pas l'exposition hors échantillon." },
      { "text": "Tirer un nouvel échantillon de vingt-cinq remboursements, et déclarer la mesure efficace si ce deuxième échantillon est complètement propre et sans exception.", "rationale": "Incorrect : échantillonner jusqu'à réussir est une manipulation de preuves, pas une évaluation." },
      { "text": "Élargir l'échantillon, enregistrer une déficience de la mesure, et exiger des identités d'approbateur uniques avec une remédiation suivie.", "rationale": "Correct : un taux d'échec de 4 sur 25 exige un examen plus large, une notation honnête de la déficience, et la correction de la cause racine : le compte partagé." },
      { "text": "Signaler immédiatement le superviseur aux RH pour fraude présumée, car la double approbation a été contournée dans quatre cas échantillonnés ici.", "rationale": "Incorrect : les preuves montrent une faiblesse de mesure, pas encore une fraude ; accuser avant d'enquêter n'est ni juste ni efficace." }
    ],
    "takeaway": "Les échecs d'échantillon sont des constats, pas du bruit : élargissez l'échantillon, notez la déficience honnêtement, et corrigez la cause racine du compte partagé."
  }
,
  "e2cf0bad-2905-49af-904a-beacdb0717af": {
    "stem": "Le fabricant fictif Aldergrove Components est en cours d'acquisition. Pour accélérer la diligence raisonnable, l'équipe transaction verse contrats clients, code source produit, dossiers de paie et procès-verbaux du conseil dans une salle de données et donne à chaque enchérisseur un accès complet en téléchargement sans expiration. Les propriétaires des données n'ont pas été consultés. Quelle est la MEILLEURE action ?",
    "options": [
      { "text": "Laisser l'accès des enchérisseurs complètement inchangé, car chaque enchérisseur a signé un accord de non-divulgation avant d'entrer dans la salle de données dès son ouverture.", "rationale": "Incorrect : un accord de non-divulgation est un recours juridique après divulgation, pas une mesure préventive. Il ne limite ni ce que chaque enchérisseur peut emporter ni la durée de vie des copies." },
      { "text": "Classifier le contenu, retirer ce dont la diligence n'a pas besoin, et donner un accès approuvé par le propriétaire, expirant et journalisé, par enchérisseur.", "rationale": "Correct : la classification et l'approbation du propriétaire précèdent le partage. Un accès au moindre privilège, limité dans le temps et par enchérisseur, fait avancer la transaction sans tout donner à chacun." },
      { "text": "Chiffrer la salle de données au repos, activer le filigrane des téléchargements, et garder le même accès complet pour chaque enchérisseur participant.", "rationale": "Incorrect : le chiffrement au repos n'empêche pas un enchérisseur autorisé de télécharger et de mésuser le texte en clair auquel on lui a donné accès." },
      { "text": "Fermer la salle de données jusqu'à la conclusion, et répondre aux questions des enchérisseurs via l'équipe transaction plutôt que par fichiers partagés.", "rationale": "Incorrect : la diligence raisonnable est un besoin métier légitime. La réponse managériale est un contrôle proportionné du partage, pas le blocage de la transaction." }
    ],
    "takeaway": "Une salle de données est une décision de divulgation : classifiez d'abord, minimisez ce qui est partagé, et laissez les propriétaires approuver un accès expirant et journalisé par destinataire."
  },
  "da414560-3894-4a69-8d00-49cfee10546b": {
    "stem": "Chez le groupe de cliniques fictif Merrivale Health, une politique de classification existe mais le personnel applique rarement les étiquettes, et l'outil de prévention des pertes de données (DLP) n'agit que sur les fichiers étiquetés. Un audit trouve des documents confidentiels non étiquetés dans des dossiers partagés en externe. Que doit faire le responsable sécurité EN PREMIER ?",
    "options": [
      { "text": "Sanctionner les employés qui ont partagé des documents non étiquetés, publier les sanctions, et rappeler aux équipes que l'étiquetage est obligatoire partout dans tous les services.", "rationale": "Incorrect : punir après coup ne corrige pas un flux de travail où l'étiquetage est facultatif, facile à oublier et invisible jusqu'à l'audit." },
      { "text": "Acheter des licences DLP supplémentaires et de la capacité d'inspection de contenu pour qu'une plus grande part des fichiers soit analysée chaque jour.", "rationale": "Incorrect : analyser plus largement une mesure dépendante des étiquettes manquera toujours exactement le matériel non étiqueté trouvé par l'audit." },
      { "text": "Lancer un réétiquetage ponctuel scripté de l'archive, puis déclarer le programme de classification terminé auprès de l'audit interne de l'organisation.", "rationale": "Incorrect : un nettoyage ponctuel se dégrade immédiatement pendant que de nouveaux documents sont encore créés et partagés sans étiquettes." },
      { "text": "Étiquettes par défaut dans tout le flux, attestation du propriétaire pour les partages externes, et avertissement ou blocage des fichiers confidentiels non étiquetés.", "rationale": "Correct : les mesures de manipulation doivent agir au moment du partage, pas reposer sur la mémoire. Valeurs par défaut, automatisation et garde-fou sur le partage externe corrigent la cause racine." }
    ],
    "takeaway": "Une étiquette que personne n'applique ne protège rien : intégrez la classification au flux de travail avec valeurs par défaut, automatisation et garde-fous au point de partage."
  },
  "edb83919-4cbd-4bc0-aaa3-ac189586baf7": {
    "stem": "Une banque fictive, Corvid Financial, trouve 40 comptes de service inutilisés depuis plus de 180 jours. Plusieurs détiennent des droits privilégiés, leurs propriétaires d'origine sont partis, et les équipes applicatives craignent que les désactiver casse des tâches de production. Quelle est la MEILLEURE approche ?",
    "options": [
      { "text": "Assigner des propriétaires responsables, surveiller l'usage, puis désactiver par fenêtres réversibles échelonnées avec alertes et retour arrière avant suppression.", "rationale": "Correct : la propriété et la preuve de non-usage d'abord ; une désactivation échelonnée et réversible gère la crainte de casse sans laisser un privilège dormant en place indéfiniment." },
      { "text": "Supprimer ce soir les quarante comptes dormants sans fenêtre échelonnée, car cent quatre-vingts jours de non-usage prouvent que rien n'en dépend dans l'ensemble du parc applicatif.", "rationale": "Incorrect : le non-usage est une preuve forte, pas une certitude — une tâche trimestrielle ou annuelle peut encore en dépendre. Une suppression non échelonnée risque une panne évitable." },
      { "text": "Exempter les comptes de service des revues d'accès, mais les inscrire à un registre formel revu par les équipes applicatives chaque année civile.", "rationale": "Incorrect : des comptes privilégiés dormants sans propriétaire sont exactement ce que les revues d'accès existent pour détecter ; ce sont des cibles de choix pour un mésusage." },
      { "text": "Faire tourner chaque mot de passe de compte vers le coffre de l'équipe, garder tous les comptes activés, et revoir le registre au prochain trimestre.", "rationale": "Incorrect : faire tourner les secrets de comptes que personne ne possède ni n'utilise préserve le privilège dormant au lieu de le retirer." }
    ],
    "takeaway": "Les comptes de service dormants exigent un propriétaire, une preuve de non-usage et une désactivation échelonnée réversible — pas une exemption indéfinie ni une suppression massive risquée."
  },
  "7df8add4-44bd-461d-9365-728b27108b04": {
    "stem": "Chez l'assureur fictif Pellinore Mutual, des attaquants inondent les employés de demandes d'approbation MFA push jusqu'à ce que l'un approuve, et le centre d'assistance réinitialise le MFA pour des appelants qui connaissent un identifiant d'employé et le nom du manager. Quelle est la MEILLEURE réponse ?",
    "options": [
      { "text": "Former les employés à ne jamais approuver de demandes inattendues, suivre la présence aux sessions, et clore le constat une fois la formation terminée.", "rationale": "Incorrect : la formation aide, mais une mesure qui échoue quand un employé fatigué tape une fois — et une réinitialisation que n'importe qui peut négocier — exige de l'ingénierie, pas seulement de la sensibilisation." },
      { "text": "Désactiver le MFA push dans toute l'entreprise et compter sur des mots de passe plus longs jusqu'à ce qu'un authentificateur de remplacement soit budgété l'an prochain au budget annuel.", "rationale": "Incorrect : retirer le second facteur échange une faiblesse corrigeable contre une exposition beaucoup plus grande." },
      { "text": "Utiliser la correspondance de nombres ou un MFA résistant à l'hameçonnage, limiter les demandes, et exiger une preuve d'identité forte pour les réinitialisations d'accès.", "rationale": "Correct : la correspondance de nombres et la limitation brisent l'attaque par fatigue, les facteurs résistants à l'hameçonnage résistent au relais, et la voie de réinitialisation — la vraie porte dérobée — reçoit une preuve aussi forte que l'inscription." },
      { "text": "Ajouter des questions de sécurité au script de réinitialisation, afin que les appelants fournissent plus de détails personnels avant la réémission du MFA.", "rationale": "Incorrect : les détails personnels sont largement disponibles ou devinables ; les questions de connaissance ne prouvent pas que l'appelant est l'employé." }
    ],
    "takeaway": "La fatigue MFA et les réinitialisations faibles sont des défauts de conception : correspondance de nombres ou facteurs résistants à l'hameçonnage, demandes limitées, et preuve de réinitialisation aussi forte que l'inscription."
  },
  "f4e21d98-c879-452a-9ad0-d620a2b855a5": {
    "stem": "Pendant un test d'intrusion autorisé chez le détaillant fictif Sable & Fern, le testeur découvre une faille critique dans un système de paiement adjacent explicitement hors périmètre. Le chef de test veut l'exploiter pour prouver l'impact avant la rédaction du rapport. Quelle est la MEILLEURE action ?",
    "options": [
      { "text": "Exploiter la faille discrètement, capturer une preuve d'impact, et inclure cette preuve dans le rapport final du test d'intrusion pour la direction sans délai.", "rationale": "Incorrect : l'autorisation définit la limite légale du test. Exploiter un système de paiement hors périmètre peut causer un tort et une responsabilité réels, quelle que soit l'intention." },
      { "text": "Supprimer les notes sur le système de paiement adjacent, car les constats hors périmètre n'ont pas leur place dans le rapport de test final.", "rationale": "Incorrect : supprimer une exposition critique connue laisse l'organisation aveugle à un risque réel que le test a légitimement observé." },
      { "text": "Accepter une extension verbale du périmètre par le chef de test, la documenter après coup, et continuer à tester le système de paiement adjacent.", "rationale": "Incorrect : seul le propriétaire de l'actif peut autoriser le test de son système, et les changements de périmètre se font par écrit avant le test, pas en aparté verbal." },
      { "text": "S'arrêter à l'observation, conserver une preuve minimale, informer les propriétaires, et ne tester davantage que sous amendement écrit du périmètre.", "rationale": "Correct : le constat est signalé et pris en charge, la suite des tests attend une autorisation en règle, et personne ne franchit la limite légale pour prouver un point." }
    ],
    "takeaway": "Le périmètre est une autorisation, pas de la paperasse : observez, conservez, informez, et obtenez un amendement écrit avant de tester un système hors périmètre."
  },
  "e9e8d2c7-5491-4235-9a11-93fd93097821": {
    "stem": "Chez le logisticien fictif Harrowgate Freight, le tableau de bord du conseil montre un temps de détection qui s'améliore chaque trimestre. Vous apprenez que la métrique ne compte que les tickets d'incident fermés, que les cas graves reclassés en « événements » sont exclus, et qu'un cas exclu était une violation. Quelle est la MEILLEURE étape suivante ?",
    "options": [
      { "text": "Garder la définition actuelle inchangée, car la changer briserait la comparabilité des tendances d'un trimestre à l'autre pour le conseil d'administration.", "rationale": "Incorrect : une métrique constamment fausse reste fausse, et la comparabilité avec un historique trompeur vaut moins qu'une image vraie." },
      { "text": "Corriger la définition, échantillonner les classifications de façon indépendante, retraiter la tendance, et signaler la violation exclue au conseil.", "rationale": "Correct : l'évaluation doit faire surgir la vérité inconfortable. Corriger la définition, vérifier les classifications de façon indépendante et retraiter la tendance restaure la capacité de gouvernance du conseil." },
      { "text": "Ajouter plusieurs nouvelles métriques au tableau de bord autour du temps de détection, afin que le conseil puisse équilibrer cette mesure avec d'autres.", "rationale": "Incorrect : plus de métriques autour d'une métrique trompeuse diluent l'attention sans corriger la fausse assurance." },
      { "text": "Retirer entièrement le tableau de bord jusqu'à ce que le SOC puisse garantir une classification parfaite des incidents pour chaque cas grave traité.", "rationale": "Incorrect : la perfection n'est pas la norme ; une métrique honnête et bien définie, aux limites connues, sert mieux la gouvernance qu'aucun rapport." }
    ],
    "takeaway": "Les métriques qui excluent les mauvais cas fabriquent de l'assurance : corrigez la définition, échantillonnez de façon indépendante, retraitez la tendance, et informez la gouvernance."
  },
  "cd131039-6477-4c70-9c48-2765ff69bc25": {
    "stem": "Le groupe de cliniques fictif Marlow Health retire des SSD loués qui contenaient des dossiers de patients ; les disques doivent quitter le contrôle de la clinique cette semaine, et la société de location offre un certificat disant que chaque disque a été effacé par un simple écrasement. Quelle est la MEILLEURE action avant le retour des disques ?",
    "options": [
      { "text": "Démagnétiser chaque SSD dans le démagnétiseur de la clinique, journaliser les numéros de série dans le registre d'actifs, et retourner les disques avec le certificat de location.", "rationale": "Incorrect : les SSD stockent les données dans des cellules flash, pas magnétiquement, donc la démagnétisation laisse les dossiers de patients intacts, si bien journalisée soit-elle." },
      { "text": "Garder les disques dans un coffre verrouillé, les ajouter au registre d'actifs, et renégocier le bail pour que les disques ne quittent jamais le contrôle de la clinique.", "rationale": "Incorrect : la conservation indéfinie de supports retirés crée son propre risque de violation, de divulgation et de bail ; les dossiers exigent toujours une décision de disposition." },
      { "text": "Accepter l'écrasement unique, vérifier par échantillon quelques disques pour des secteurs lisibles avant le retour, et classer le certificat par numéro de série.", "rationale": "Incorrect : la répartition d'usure et le sur-provisionnement des SSD font qu'un écrasement peut ne jamais atteindre chaque cellule, et l'échantillonnage ne prouve pas que les disques non échantillonnés sont propres." },
      { "text": "Effacer cryptographiquement ou assainir chaque disque, vérifier le résultat, et détruire tout disque invérifiable, en enregistrant les numéros de série.", "rationale": "Correct : l'assainissement est spécifique au support — purgez de façon vérifiable ou détruisez — avec des registres par numéro de série prouvant le sort de chaque disque." }
    ],
    "takeaway": "L'assainissement suit le type de support et la classification : purgez de façon vérifiable ou détruisez, avec preuve par numéro de série."
  },
  "0e47fcf4-f069-4aa7-a642-6ba9aaebccd8": {
    "stem": "Chez l'éditeur fictif Fenwick Media, chaque département garde sa propre liste de clients et personne ne peut dire qui possède le dossier client combiné. Le marketing veut vendre à un partenaire l'accès à ce dossier combiné. Que doit-il se passer EN PREMIER, avant toute vente d'accès ?",
    "options": [
      { "text": "Assigner un propriétaire des données responsable, classifier le dossier combiné, et exiger l'approbation du propriétaire avant tout partage externe de ces données.", "rationale": "Correct : la propriété et la classification précèdent les décisions de partage ; seul le propriétaire peut accepter le risque de divulgation au nom de l'organisation." },
      { "text": "Chiffrer chaque liste départementale, placer le partenaire sous un contrat de traitement des données, et procéder à la vente sous ces garanties contractuelles.", "rationale": "Incorrect : le chiffrement et les contrats contrôlent la façon dont les données partagées sont traitées, mais ni l'un ni l'autre ne dit qui est autorisé à les divulguer au départ." },
      { "text": "Fusionner et dédupliquer les listes départementales en une copie gouvernée, auditer le consentement client sur cette copie, puis vendre l'accès à cette copie.", "rationale": "Incorrect : une copie unique plus propre est utile, mais la déduplication et les contrôles de consentement laissent encore l'autorité de divulguer indéfinie." },
      { "text": "Laisser le marketing décider avec le service juridique relisant le contrat partenaire, car le marketing utilise le plus les données clients et possède l'objectif de revenu.", "rationale": "Incorrect : un usage intensif et la propriété du revenu ne confèrent pas la propriété des données ; la relecture juridique d'un contrat n'est pas une décision de risque du propriétaire." }
    ],
    "takeaway": "Pas de propriétaire, pas de décision de partage : assignez la responsabilité et classifiez avant toute divulgation externe."
  },
  "5a80cacd-068b-472c-9685-d40f07218ab3": {
    "stem": "La banque fictive Corvid Financial découvre qu'un analyste peut créer un bénéficiaire, approuver des paiements vers lui et rapprocher le compte. Les effectifs sont réduits, donc le manager propose une journalisation renforcée au lieu de séparer les tâches. Quelle est la MEILLEURE réponse à cette proposition ?",
    "options": [
      { "text": "Faire tourner le rôle d'analyste chaque mois entre les membres de l'équipe, ajouter des audits surprises des changements de bénéficiaire, et faire relire les rapprochements par le manager.", "rationale": "Incorrect : la rotation et les audits réduisent la fenêtre, mais dans chaque fenêtre une personne peut encore créer, payer et dissimuler un bénéficiaire frauduleux." },
      { "text": "Accepter la journalisation renforcée comme mesure compensatoire, alerter en temps réel sur les paiements à un nouveau bénéficiaire, et relire les journaux de façon indépendante chaque mois.", "rationale": "Incorrect : la journalisation et l'alerte sont détectives ; quand une relecture voit le paiement, l'argent est parti et le rapprochement le dissimule." },
      { "text": "Séparer la création de bénéficiaire, l'approbation de paiement et le rapprochement entre des personnes différentes, avec des remplacements imposés par le système en cas d'absence.", "rationale": "Correct : la séparation des tâches est préventive. Les effectifs réduits se règlent en concevant des remplacements, pas en combinant une autorité incompatible chez une personne." },
      { "text": "Exiger une authentification renforcée et une seconde saisie du mot de passe avant que l'analyste puisse libérer tout paiement au-dessus d'un seuil de valeur fixé.", "rationale": "Incorrect : une authentification plus forte prouve qui a agi ; elle ne change rien au fait que cette personne détient une autorisation excessive et conflictuelle." }
    ],
    "takeaway": "Les combinaisons toxiques se retirent, elles ne se journalisent pas : séparez création, approbation et rapprochement."
  },
  "f7a5ff5c-fa4d-436e-98ec-f94a29190472": {
    "stem": "Une revue d'accès chez l'assureur fictif Pellinore Mutual montre 300 droits approuvés par les managers en moins de dix minutes, y compris des droits d'administrateur dormants que personne n'a utilisés depuis un an. Quelle est la MEILLEURE étape suivante pour le responsable sécurité ?",
    "options": [
      { "text": "Sensibiliser les managers à une revue attentive, exiger une attestation signée au prochain cycle, et contrôler par échantillon la qualité des approbations données.", "rationale": "Incorrect : la formation et l'attestation ne corrigent pas une revue qui ne donne aux managers aucune donnée d'usage et aucune conséquence à tout approuver." },
      { "text": "Retirer immédiatement les 300 droits, informer les équipes concernées, et restaurer l'accès par un processus de demande accéléré si le travail casse.", "rationale": "Incorrect : un retrait indiscriminé casse les opérations, inonde le centre d'assistance, et apprend aux managers à tout approuver la prochaine fois pour éviter la douleur." },
      { "text": "Accepter la revue comme terminée, car les managers sont responsables de leurs approbations, et rapporter le taux d'achèvement au comité des risques.", "rationale": "Incorrect : 300 approbations en dix minutes prouvent que la mesure de revue ne fonctionne pas ; le taux d'achèvement mesure la paperasse, pas l'assurance." },
      { "text": "Relancer la revue avec données d'usage et classement par risque, et retirer le privilège dormant sauf si un manager le justifie avec des preuves.", "rationale": "Correct : les revues exigent des données et des conséquences — le privilège dormant doit expirer par défaut sauf si quelqu'un justifie activement de le garder." }
    ],
    "takeaway": "Une revue que personne ne lit n'est pas une mesure : données d'usage, classement par risque, le privilège dormant expire."
  },
  "5ff928db-212b-48c5-9fa8-9d4592760628": {
    "stem": "Le détaillant fictif Sable & Fern doit choisir une évaluation pour un nouveau service de paiement lancé dans six semaines. Le prestataire offre son propre rapport de test d'intrusion, mais pour un produit différent. Quelle est la MEILLEURE approche pour évaluer ce lancement ?",
    "options": [
      { "text": "Accepter le rapport du prestataire, ajouter des garanties contractuelles de sécurité et un droit d'audit, et planifier un nouveau test après la première année d'exploitation.", "rationale": "Incorrect : le périmètre d'évaluation compte — un rapport sur un produit différent ne prouve rien sur ce service, et les garanties ne trouvent pas les failles." },
      { "text": "Évaluer ce service et ses flux de données — modèle de menace, revue de configuration, tests ciblés — et suivre les constats jusqu'à leur remédiation complète.", "rationale": "Correct : l'évaluation suit l'actif et ses risques, limitée à ce qui est lancé, avec une responsabilité de remédiation avant la mise en service." },
      { "text": "Retarder le lancement pour un exercice red team complet contre tout le parc, puis lancer une fois le rapport de l'exercice entièrement clos et accepté.", "rationale": "Incorrect : un exercice à l'échelle d'un an sur tout le parc est disproportionné ; un périmètre fondé sur le risque peut évaluer ce service dans la fenêtre de lancement." },
      { "text": "Lancer des analyses de vulnérabilités automatisées chaque nuit jusqu'au lancement, placer un pare-feu applicatif web devant le service, et le surveiller de près.", "rationale": "Incorrect : une analyse tardive trouve des problèmes de surface sans temps pour corriger les défauts de conception, et un pare-feu compense au lieu d'évaluer." }
    ],
    "takeaway": "Le périmètre d'évaluation suit le service lancé, pas le rapport disponible."
  },
  "f9dd6a41-d4b1-46f0-9e25-fdb84fe365d7": {
    "stem": "Les journaux du logisticien fictif Cedarline Freight sont gardés sur chaque serveur et écrasés tous les sept jours. Un incident est découvert le dixième jour, après la rotation des preuves les plus anciennes. Quelle est la MEILLEURE amélioration à apporter ?",
    "options": [
      { "text": "Centraliser les journaux dans un magasin protégé et synchronisé en temps, avec une rétention fixée par les besoins de détection, d'enquête et juridiques.", "rationale": "Correct : des journaux centraux, protégés en intégrité et synchronisés, avec une rétention délibérée, font survivre les preuves assez longtemps pour être utilisables." },
      { "text": "Faire copier chaque journal de serveur par les administrateurs vers un dossier partagé chaque vendredi, hacher les copies, et enregistrer les empreintes dans un registre.", "rationale": "Incorrect : une collecte manuelle hebdomadaire manque des événements, dépend des personnes visées par l'enquête, et brise la chaîne de conservation." },
      { "text": "Réduire la verbosité des journaux aux seuls événements de sécurité, afin que la rotation locale de sept jours couvre une période calendaire beaucoup plus longue.", "rationale": "Incorrect : jeter des preuves pour faire de la place n'est pas une stratégie de rétention ; le détail jeté est souvent ce qu'une enquête exige." },
      { "text": "Installer des disques plus grands et du RAID sur chaque serveur pour que les journaux locaux survivent plus longtemps, et transmettre des résumés quotidiens à la boîte de l'équipe sécurité.", "rationale": "Incorrect : les journaux locaux restent falsifiables par quiconque compromet le serveur, et des résumés ne sont pas des preuves interrogeables." }
    ],
    "takeaway": "Les preuves doivent survivre à l'incident : centralisées, protégées, synchronisées, conservées selon le besoin."
  },
  "f9798796-9031-48ef-a102-835bcc4359cf": {
    "stem": "Le détaillant fictif Fenwick Media a gardé six ans de transcriptions d'assistance pour l'analytique. Certaines contiennent des fragments de paiement et des détails de santé que les clients ont livrés spontanément. Le produit veut maintenant entraîner un chatbot sur l'ensemble complet. Quelle est la MEILLEURE action ?",
    "options": [
      { "text": "Mettre l'entraînement en pause, faire relire rétention et finalité par le propriétaire responsable, supprimer ou minimiser l'inutile, puis utiliser un ensemble sélectionné.", "rationale": "Correct : la rétention et la limitation de finalité précèdent la réutilisation ; le propriétaire décide ce qui peut être gardé et pour quoi." },
      { "text": "Chiffrer tout le lac de transcriptions avec des clés gérées, restreindre tout entraînement à l'équipe science des données, et procéder sous l'étiquette Interne existante dès maintenant.", "rationale": "Incorrect : le chiffrement et les limites d'accès ne corrigent ni la sur-rétention ni une nouvelle finalité pour laquelle les données n'ont jamais été collectées." },
      { "text": "Anonymiser les noms et numéros de compte dans les transcriptions, garder tout le texte restant, et entraîner le chatbot sur cette version ainsi préparée.", "rationale": "Incorrect : retirer les identifiants directs laisse des fragments de paiement, des détails de santé et un risque de réidentification dans le texte libre." },
      { "text": "Déplacer les transcriptions vers un stockage d'archive moins cher, prolonger la rétention pour de futurs modèles, et revoir la classification l'an prochain.", "rationale": "Incorrect : un stockage moins cher préserve la responsabilité plus longtemps et reporte la décision de classification déjà en retard." }
    ],
    "takeaway": "Collecté pour l'assistance ne veut pas dire gardé pour l'entraînement : rétention, finalité et approbation du propriétaire précèdent la réutilisation."
  },
  "6d5484af-d00a-4a37-baa0-ac100254146b": {
    "stem": "Chez l'assureur fictif Harborline, le marketing exporte chaque semaine la liste des clients vers un outil tableur personnel pour construire des segments de campagne. Les données sont classifiées Confidentiel et aucun propriétaire n'a approuvé l'outil. Que doit-il se passer EN PREMIER ?",
    "options": [
      { "text": "Demander au marketing de protéger chaque export tableur par mot de passe et de supprimer les copies locales après chaque campagne hebdomadaire terminée.", "rationale": "Incorrect : des mots de passe sur les exports n'autorisent pas un sous-traitant non approuvé et ne restaurent pas le contrôle du propriétaire sur la divulgation." },
      { "text": "Acheter une licence d'entreprise pour le même outil tableur, puis activer l'authentification unique et la journalisation d'audit, et laisser le marketing continuer d'exporter.", "rationale": "Incorrect : la licence et l'authentification unique améliorent l'outil, mais personne n'a approuvé ces données, cette finalité ni cette rétention dedans." },
      { "text": "Arrêter immédiatement l'export, faire évaluer l'outil et la finalité par le propriétaire des données, et fournir plutôt une voie de segmentation approuvée.", "rationale": "Correct : la manipulation selon la classification et l'approbation du propriétaire encadrent le traitement externe ; donnez à l'entreprise une voie sanctionnée." },
      { "text": "Laisser les exports continuer jusqu'à la revue annuelle des prestataires, car les campagnes sont critiques pour le revenu et l'outil est populaire.", "rationale": "Incorrect : la pression du revenu ne suspend pas les règles de manipulation, et un an d'exports hebdomadaires multiplie l'exposition." }
    ],
    "takeaway": "Les données confidentielles ne sortent que par des outils et des finalités approuvés par le propriétaire, si utile soit le contournement."
  },
  "2a3abb67-e258-499c-839f-6da3804e04fe": {
    "stem": "Le groupe de cliniques fictif Marlow Health fédère son portail patients au fournisseur d'identité du personnel pour économiser. Le MFA du personnel est fort, mais les comptes patients utilisent des réinitialisations par e-mail et partagent la politique de session. Quelle est la MEILLEURE réponse de conception ?",
    "options": [
      { "text": "Séparer les domaines patients et personnel, avec des politiques distinctes de preuve d'identité, de récupération, de session et de surveillance pour chacun.", "rationale": "Correct : des populations différentes portent des risques de preuve et de récupération différents ; partager un domaine laisse la voie la plus faible mettre les deux en danger." },
      { "text": "Garder un domaine partagé, exiger aussi pour les patients un MFA de niveau personnel, et accepter un abandon plus élevé du portail comme prix d'une sécurité plus forte.", "rationale": "Incorrect : un MFA patient plus fort aide, mais la récupération, les sessions et le rayon d'impact partagés restent un défaut de conception." },
      { "text": "Garder un seul domaine, raccourcir toutes les sessions à quinze minutes, et ajouter des bannières d'avertissement sur la page de connexion du portail patients.", "rationale": "Incorrect : des sessions courtes et des bannières ne séparent ni la confiance, ni la preuve d'identité, ni l'impact d'une compromission entre populations." },
      { "text": "Fédérer plutôt les patients par connexion sociale, afin que la clinique n'exploite plus ni mots de passe patients ni réinitialisations par e-mail.", "rationale": "Incorrect : externaliser l'identité patient vers des fournisseurs sociaux échange le contrôle et l'assurance de preuve contre de la commodité." }
    ],
    "takeaway": "Les domaines de fédération suivent le risque de population : preuve d'identité, récupération et sessions ne doivent pas être partagés par défaut."
  },
  "18cb6d9b-09c1-40e4-9651-301c1ab6ce64": {
    "stem": "Une banque fictive veut que les agents de crédit ne voient les dossiers clients que pour les clients qu'ils servent, uniquement depuis des appareils gérés, et jamais au-dessus d'une limite de valeur sans un second agent. Quelle approche d'autorisation convient le MIEUX ?",
    "options": [
      { "text": "Un accès basé sur les rôles avec un rôle d'agent de crédit accordant chaque dossier client, plus des revues d'accès trimestrielles par les managers de la banque.", "rationale": "Incorrect : le rôle seul ne peut exprimer ni la relation, ni l'appareil, ni les conditions de valeur, et les revues détectent après l'accès." },
      { "text": "Un accès discrétionnaire où chaque agent de crédit partage les dossiers clients avec les collègues qu'il juge en avoir besoin pour leur travail.", "rationale": "Incorrect : une discrétion de type propriétaire par le personnel de première ligne invite au sur-partage et à des décisions incohérentes et inauditables." },
      { "text": "Des étiquettes obligatoires sur les dossiers clients, les agents de crédit étant habilités au niveau confidentiel pour tous les clients de la banque.", "rationale": "Incorrect : les étiquettes expriment la classification, pas la relation client, la posture de l'appareil ni les limites de valeur de transaction." },
      { "text": "Une politique basée sur les attributs (ABAC) utilisant la relation, la santé de l'appareil et la valeur, avec approbation renforcée au-dessus de la limite.", "rationale": "Correct : les facteurs décisifs sont des attributs et du contexte, exactement ce qu'ABAC évalue au moment de l'accès." }
    ],
    "takeaway": "Quand la relation, l'appareil et la valeur décident, la politique basée sur les attributs convient ; les rôles seuls sont trop grossiers."
  },
  "f22bcac9-3462-4635-be81-51bde7e24f74": {
    "stem": "Un scanner signale une faille critique et exploitable sur la passerelle de paiement du détaillant fictif Sable & Fern, mais le constat n'est pas validé et la passerelle ne peut être arrêtée pendant le pic commercial. Quelle est la MEILLEURE étape suivante ?",
    "options": [
      { "text": "Appliquer immédiatement le correctif à la passerelle de paiement pendant le pic commercial, en acceptant l'arrêt du paiement car un constat critique du scanner prime sur le revenu.", "rationale": "Incorrect : agir sur un constat non validé avec une panne peut nuire à l'entreprise pour un faux positif." },
      { "text": "Valider d'abord le constat en sécurité, appliquer des mesures compensatoires et une surveillance, et corriger dans la première fenêtre contrôlée possible.", "rationale": "Correct : confirmez l'exploitabilité, réduisez l'exposition entre-temps, et remédiez selon un calendrier fondé sur le risque et pris en charge." },
      { "text": "Supprimer le constat jusqu'après le pic commercial, car les résultats non validés d'un scanner sont de toute façon habituellement des faux positifs.", "rationale": "Incorrect : écarter sans valider laisse une exposition de paiement possiblement critique sans propriétaire et sans surveillance." },
      { "text": "Demander au fournisseur du scanner de relancer l'analyse authentifiée le mois prochain et fermer le ticket si le constat ne réapparaît pas alors.", "rationale": "Incorrect : une nouvelle analyse plus tard n'est ni une validation, ni une remédiation, ni une acceptation du risque par le propriétaire responsable." }
    ],
    "takeaway": "Validez, compensez, puis corrigez selon un calendrier pris en charge — ni panique ni suppression ne sont une évaluation."
  },
  "863d9680-0723-4a97-b464-d738d8d532ef": {
    "stem": "Le logisticien fictif Cedarline Freight exclut son concentrateur VPN hérité de chaque test d'intrusion parce qu'il est fragile, mais le personnel distant s'authentifie encore par lui chaque jour. Quelle est la MEILLEURE décision d'évaluation ?",
    "options": [
      { "text": "Continuer à l'exclure, documenter la fragilité, et compter sur le contrat de support du fournisseur si l'appareil est un jour compromis par un attaquant.", "rationale": "Incorrect : une voie d'authentification exposée à Internet exclue pour toujours est un risque non évalué, pas un risque géré." },
      { "text": "Lancer un test intrusif complet contre le concentrateur en production, car la fragilité est exactement la raison pour laquelle il doit être prouvé.", "rationale": "Incorrect : prouver la fragilité en causant une panne nuit aux opérations ; la méthode d'évaluation doit convenir à l'actif." },
      { "text": "L'évaluer par des moyens plus sûrs — revue de configuration, analyse passive, avis du fournisseur — et planifier son remplacement avec des dates.", "rationale": "Correct : le périmètre reste honnête, la méthode s'adapte à la fragilité, et le remplacement retire l'exposition racine." },
      { "text": "Déplacer le concentrateur derrière le pare-feu, le garder en service, et le retirer de l'inventaire des actifs comme équipement hérité ancien.", "rationale": "Incorrect : cacher une voie d'authentification encore utilisée hors de l'inventaire réduit la visibilité sans réduire le risque." }
    ],
    "takeaway": "Fragile ne veut pas dire hors périmètre : adaptez la méthode, gardez l'actif évalué, planifiez le remplacement."
  }
};
