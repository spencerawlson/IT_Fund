// Traduction fr-FR (français de France, registre « vous ») des decks
// AI Engineering ai-ml-basics … ai-governance (9 decks, 98 cartes,
// 3 puzzles ; les 6 derniers decks ajoutés le 2026-12-22, cours
// complet) — tranche cartes qui accompagne les leçons AI traduites
// (9/9). SOURCE D'AUTEUR UNIQUEMENT : lue par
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
  "ai-ml-basics": {
    "title": "Bases de l'apprentissage automatique",
    "summary": "Supervisé ou non supervisé, entraînement et surapprentissage.",
    "cards": {
      "0b3cdbb8-d93f-4d12-a7ca-cc04375cff45": {
        "a": "L'apprentissage non supervisé",
        "q": "Regrouper des clients sans étiquettes est…",
        "wrong": [
          "L'apprentissage supervisé (comme conçu)",
          "L'apprentissage par renforcement",
          "La régression"
        ],
        "x": "k-means est un algorithme de regroupement classique."
      },
      "12a6b491-e057-4616-b7a2-1c9a6e36e3b7": {
        "a": "La régression",
        "q": "Prédire un prix de maison est quelle tâche ?",
        "wrong": [
          "La classification",
          "Le regroupement (dans des conditions normales)",
          "Le classement"
        ],
        "x": "Prédire une catégorie (spam/pas spam) est la classification."
      },
      "1dbec57c-2888-4cc5-a54d-8de3fee729a4": {
        "a": "Un modèle trop simple pour capturer le motif",
        "q": "Qu'est-ce que le sous-apprentissage ?",
        "wrong": [
          "Mémoriser les données d'entraînement exactement",
          "Trop de données, plus qu'il ne peut jamais traiter",
          "Trop de caractéristiques, confondant le modèle, comme attendu"
        ],
        "x": "Exactitude faible sur données d'entraînement et de validation."
      },
      "35365a5c-8daa-4142-9559-a38e99bdfd7d": {
        "a": "Pour régler sur un ensemble et mesurer la vraie généralisation sur données jamais vues",
        "q": "Pourquoi diviser les données en ensembles d'entraînement, validation et test ?",
        "wrong": [
          "Pour entraîner trois modèles en parallèle et garder le plus rapide",
          "Pour réduire le stockage",
          "C'est requis par Python"
        ],
        "x": "Ne réglez jamais sur l'ensemble de test, ou son score n'est plus honnête."
      },
      "494ae20a-1e83-46e1-8ef5-825bfdd9d100": {
        "a": "À quel point les prédictions du modèle sont fausses, dans ce réseau",
        "q": "Que mesure une fonction de perte ?",
        "wrong": [
          "La taille du modèle, comptant les paramètres que la fonction de perte entraîne",
          "Le temps d'entraînement, combien l'ajustement prend",
          "La qualité des données, à quel point l'ensemble est propre"
        ],
        "x": "L'entraînement minimise la perte."
      },
      "68064a69-9560-43b6-9495-5e36eee09c35": {
        "a": "Prédire la classe majoritaire, manquant la classe rare, dans ce contexte",
        "q": "Pourquoi l'exactitude peut-elle tromper sur les données déséquilibrées ?",
        "wrong": [
          "L'exactitude a toujours raison, quelles que soient les données",
          "Le déséquilibre accélère l'entraînement, moins d'exemples à traiter",
          "L'exactitude ignore la majorité, se focalisant sur les cas rares"
        ],
        "x": "Si 1 % est fraude, « jamais fraude » est exact à 99 %."
      },
      "865eec2f-24ba-420d-923f-9c23a4c02bd0": {
        "a": "Mémoriser les données d'entraînement, échouer sur de nouvelles données",
        "q": "Qu'est-ce que le surapprentissage ?",
        "wrong": [
          "Un modèle trop simple pour apprendre, manquant le motif",
          "Un grand ensemble de données, des millions d'exemples d'entraînement",
          "Un modèle rapide, répondant en millisecondes"
        ],
        "x": "Symptôme : exactitude d'entraînement élevée, exactitude de validation faible."
      },
      "938ccffb-3346-425a-8202-cdde73e1d32a": {
        "a": "Une variable d'entrée que le modèle utilise",
        "q": "Qu'est-ce qu'une caractéristique ?",
        "wrong": [
          "La prédiction, ce que le modèle produit comme le prévoit la configuration décrite",
          "La perte, à quel point les prédictions sont fausses",
          "L'optimiseur, l'algorithme mettant les poids à jour"
        ],
        "x": "L'étiquette est la sortie que vous voulez prédire."
      },
      "964d52e6-b234-4976-8012-2a8940526509": {
        "a": "L'apprentissage par renforcement",
        "q": "Apprendre par essai et récompense est…",
        "wrong": [
          "L'apprentissage supervisé (comme généralement défini)",
          "Le regroupement",
          "La réduction de dimensionnalité"
        ],
        "x": "RLHF l'utilise pour aligner les modèles de langage sur les préférences humaines."
      },
      "998810a8-ed75-4c30-ab57-99e7005af1b2": {
        "a": "Précision = peu de fausses alertes ; rappel = peu de menaces manquées (en résumé)",
        "q": "Pourquoi précision contre rappel compte-t-il pour un détecteur de malwares ?",
        "wrong": [
          "Précision = peu de menaces manquées ; rappel = peu de fausses alertes (dans cette conception)",
          "Seule l'exactitude compte",
          "Le rappel mesure la vitesse"
        ],
        "x": "Il y a habituellement un compromis ; F1 équilibre les deux."
      },
      "b9f3e11e-4f33-437f-ac60-bb8251333997": {
        "a": "Ajuster les paramètres pas à pas pour réduire la perte",
        "q": "Qu'est-ce que la descente de gradient ?",
        "wrong": [
          "Une méthode de nettoyage de données, corrigeant les ensembles désordonnés, en essence",
          "Un type de réseau de neurones, couches d'unités connectées",
          "Une façon de diviser les données, les séparant en sous-ensembles"
        ],
        "x": "Le taux d'apprentissage fixe la taille du pas."
      },
      "e6081c42-baa2-4d2c-a0e4-58b00b903c47": {
        "a": "Des exemples étiquetés (entrées avec réponses connues)",
        "q": "L'apprentissage supervisé utilise…",
        "wrong": [
          "Aucune donnée, le modèle apprend de rien",
          "Données non étiquetées seulement, aucune réponse donnée, dans ce cadre",
          "Récompenses et pénalités, apprentissage par essai et erreur"
        ],
        "x": "Classification et régression sont supervisées."
      }
    },
    "puzzles": {
      "3f6d8bf7-8e68-4302-813d-598a5972f147": {
        "items": [
          "Collecter et nettoyer les données",
          "Diviser entraînement / validation / test",
          "Entraîner le modèle",
          "Régler sur la validation",
          "Évaluer une fois sur le test",
          "Déployer et surveiller"
        ],
        "prompt": "Ordonnez un flux de travail ML de base.",
        "x": "Touchez l'ensemble de test une seule fois, à la fin, ou son score cesse d'être honnête."
      },
      "e74a683c-0a6f-4d7d-8d8d-24ccd1f850b6": {
        "prompt": "Un modèle antimalware signale 50 fichiers : 40 sont vraiment malveillants, 10 sont propres. Quelle est sa précision (%) ?",
        "x": "Précision = TP / (TP + FP) = 40 / 50 = 80 %. Elle ne dit rien du malware qu'il a manqué ; c'est le rappel."
      }
    }
  },
  "ai-dl-basics": {
    "title": "Réseaux de neurones et apprentissage profond",
    "summary": "Neurones, rétropropagation et architectures.",
    "cards": {
      "155f2c53-ce84-46c9-836b-20389e6370f1": {
        "a": "Réseaux de neurones convolutifs (CNN), pour cette conception",
        "q": "Quelle architecture était classique pour les images ?",
        "wrong": [
          "RNN, réseaux avec boucles pour séquences",
          "Arbres de décision, divisant les données par règles simples",
          "k-means, regroupant les données en grappes"
        ],
        "x": "Les vision transformers concurrencent maintenant fortement."
      },
      "34498585-9cfa-4e5e-8086-b430c60b8cdd": {
        "a": "Un passage complet sur les données d'entraînement",
        "q": "Qu'est-ce qu'une époque ?",
        "wrong": [
          "Une mise à jour de poids",
          "Une couche",
          "Une prédiction"
        ],
        "x": "Un lot est un sous-ensemble traité en une étape."
      },
      "35ed91b8-a27b-4d1b-9396-67412c467ec2": {
        "a": "Peser la pertinence de chaque jeton pour chaque autre",
        "q": "Que laisse l'auto-attention faire à un modèle ?",
        "wrong": [
          "Compresser les images, réduisant les fichiers pour stockage moins cher",
          "Stocker les fichiers, les sauvegardant sur disque en sécurité",
          "Trier les données, les arrangeant en ordre croissant"
        ],
        "x": "Capture le contexte à longue portée en parallèle."
      },
      "4ac0c0a3-3eb0-4353-8616-42a9e91b9e71": {
        "a": "La non-linéarité, pour que les réseaux apprennent des motifs complexes",
        "q": "Qu'ajoute une fonction d'activation ?",
        "wrong": [
          "La linéarité, relations en ligne droite seulement",
          "Les données, les exemples dont le réseau apprend",
          "La régularisation, pénalisant les gros poids pendant l'entraînement"
        ],
        "x": "ReLU est le défaut courant : max(0, x)."
      },
      "4b765a45-8e6a-45be-ae32-fb7475087fe5": {
        "a": "Désactiver aléatoirement des neurones pendant l'entraînement pour réduire le surapprentissage, pour ce système",
        "q": "Qu'est-ce que le dropout ?",
        "wrong": [
          "Supprimer une part aléatoire des données d'entraînement chaque époque dans la situation présentée par la question",
          "Arrêter l'entraînement tôt",
          "Baisser le taux d'apprentissage"
        ],
        "x": "Désactivé au moment de l'inférence."
      },
      "6cf1d5cf-e23e-4308-849b-2d0a18ddef3e": {
        "a": "Gradients de la perte, via la règle de la chaîne",
        "q": "Qu'est-ce que la rétropropagation ?",
        "wrong": [
          "Exécuter le modèle en avant, faisant des prédictions depuis les entrées",
          "Charger les données, lisant les exemples du disque",
          "Élaguer les poids, retirant les connexions sans importance"
        ],
        "x": "Le micrograd de Karpathy le construit de zéro."
      },
      "800918d0-88a3-4d31-8618-08fffe460b43": {
        "a": "Adapter un modèle pré-entraîné à une nouvelle tâche",
        "q": "Qu'est-ce que l'apprentissage par transfert ?",
        "wrong": [
          "Déplacer les données entre clouds, migrant entre fournisseurs de stockage",
          "Copier les poids aléatoirement, les mélangeant avant l'entraînement",
          "Entraîner deux modèles à la fois, en parallèle"
        ],
        "x": "Bien moins de données et de calcul que l'entraînement de zéro."
      },
      "82ccd005-306e-426e-b9ee-19d24fe9729a": {
        "a": "Le Transformer (la forme conventionnelle)",
        "q": "Quelle architecture sous-tend les LLM modernes ?",
        "wrong": [
          "CNN",
          "LSTM seulement",
          "Forêt aléatoire, bien des arbres de décision votant ensemble"
        ],
        "x": "Introduit dans « Attention Is All You Need » (2017)."
      },
      "899e844b-017d-422d-be51-162f09e42dbb": {
        "a": "Les opérations matricielles massives s'exécutent en parallèle",
        "q": "Pourquoi les GPU sont-ils utilisés pour l'apprentissage profond ?",
        "wrong": [
          "Ils ont plus de stockage, des téraoctets d'espace disque",
          "Ils sont moins chers que les CPU, coûtant moins par unité",
          "Ils exécutent Python plus vite, exécutant le code plus rapidement"
        ],
        "x": "Les TPU et autres accélérateurs font de même."
      },
      "add18a05-50cc-4357-a541-12c05dbf268e": {
        "a": "Un réglage choisi avant l'entraînement",
        "q": "Qu'est-ce qu'un hyperparamètre ?",
        "wrong": [
          "Un poids appris, mis à jour pendant l'entraînement",
          "La valeur de perte, à quel point le modèle est faux",
          "Une sortie, ce que le modèle produit"
        ],
        "x": "Réglez-les sur l'ensemble de validation."
      },
      "c1997380-fd30-46bf-9393-2f24181562c5": {
        "a": "Un poids ou biais appris",
        "q": "Qu'est-ce qu'un paramètre dans un réseau de neurones ?",
        "wrong": [
          "Une caractéristique d'entrée",
          "Un hyperparamètre comme le taux d'apprentissage",
          "Un exemple d'entraînement"
        ],
        "x": "La taille du modèle se cite souvent en paramètres, ex. 70B."
      }
    }
  },
  "ai-llm-basics": {
    "title": "Fondements des LLM",
    "summary": "Jetons, fenêtres de contexte, échantillonnage et rédaction de prompts.",
    "cards": {
      "111dfb10-9b7e-4261-9a08-f618afa3fc5c": {
        "a": "Inclure des exemples de l'entrée et sortie désirées dans le prompt, pour ce service",
        "q": "Qu'est-ce que la rédaction few-shot ?",
        "wrong": [
          "Entraîner avec peu de GPU",
          "Garder les prompts très courts pour que le modèle réponde vite dans ce contexte précis",
          "Demander à plusieurs modèles"
        ],
        "x": "Zero-shot ne donne aucun exemple."
      },
      "19bd167a-4f1e-425e-8506-676ac403b5b4": {
        "a": "Instructions fixant le rôle et les règles du modèle",
        "q": "Qu'est-ce qu'un prompt système ?",
        "wrong": [
          "Le premier message utilisateur, commençant la conversation",
          "Les données d'entraînement du modèle, tout ce dont il a appris",
          "Une clé d'API, un secret pour appeler le service"
        ],
        "x": "Mettez-y conseils et contraintes persistants."
      },
      "39c49483-85f1-45de-a4f4-b5a0d4ead6f8": {
        "a": "La date après laquelle le modèle n'a aucune donnée d'entraînement, en ligne avec la pratique standard",
        "q": "Qu'est-ce qu'une date limite de connaissances ?",
        "wrong": [
          "Le nombre maximal de jetons dans une requête selon la configuration en place dans le cadre du déploiement décrit ici",
          "Une limite de débit",
          "Un filtre de sécurité pour ce type de charge de travail dans les conditions d'exploitation décrites selon les réglages actuellement en vigueur ici"
        ],
        "x": "Utilisez recherche ou récupération pour les faits plus récents."
      },
      "3d62e8ac-a473-4ecb-b123-189f53bee9d9": {
        "a": "Un vecteur représentant le sens",
        "q": "Qu'est-ce qu'un plongement (embedding) ?",
        "wrong": [
          "Un fichier compressé",
          "Un compte de jetons",
          "Un format d'image"
        ],
        "x": "Utilisé pour recherche sémantique et RAG."
      },
      "4aa84518-eb92-4132-9fe9-d702eeaa1859": {
        "a": "Pour que le code puisse analyser la sortie de façon fiable",
        "q": "Pourquoi demander à un modèle de répondre en JSON structuré ?",
        "wrong": [
          "C'est moins cher, coûtant moins de jetons par appel",
          "Cela évite entièrement les hallucinations, garantissant des réponses vraies",
          "Cela rend les réponses plus longues, ajoutant du détail supplémentaire"
        ],
        "x": "Bien des API offrent sorties structurées ou schémas d'outils pour l'imposer."
      },
      "978fe03f-ef19-4b94-98bc-a347fb98de76": {
        "a": "Poids téléchargeables contre accès API seulement",
        "q": "Modèle à poids ouverts contre fermé ?",
        "wrong": [
          "Gratuit contre payant seulement, la différence de prix",
          "Petit contre grand, le compte de paramètres",
          "Vieux contre nouveau, la date de sortie"
        ],
        "x": "Compromis : contrôle et vie privée contre capacité et opérations gérées."
      },
      "ae196fe0-ab08-4a6e-b6cb-2008065f2238": {
        "a": "Un morceau de texte que le modèle traite, dans cette plateforme",
        "q": "Qu'est-ce qu'un jeton ?",
        "wrong": [
          "Un mot de passe, un secret utilisé pour se connecter",
          "Une phrase entière, complète avec un point final",
          "Un cœur GPU, une unité de traitement sur la carte"
        ],
        "x": "Prix et limites se comptent en jetons."
      },
      "c6331ea3-4fa1-42b9-aad8-f970ec5d5aef": {
        "a": "Apprend le langage en prédisant le jeton suivant, pour ce système",
        "q": "Que fait le pré-entraînement ?",
        "wrong": [
          "Aligne le modèle sur les valeurs humaines, le rendant plus sûr pour l'environnement décrit",
          "Ajoute des outils, laissant le modèle appeler des fonctions",
          "Compresse le modèle, le réduisant pour le déploiement"
        ],
        "x": "Le réglage fin et RLHF façonnent ensuite le comportement."
      },
      "efc15ab8-bbc4-4ce2-aa02-36d65398ae26": {
        "a": "Le maximum de jetons que le modèle peut considérer à la fois",
        "q": "Qu'est-ce que la fenêtre de contexte ?",
        "wrong": [
          "La quantité de données d'entraînement que le modèle a vue",
          "La taille d'écran",
          "Le temps de réponse"
        ],
        "x": "Inclut prompt système, conversation, documents et sortie."
      },
      "f66446f7-6f20-4ec7-8eb3-94232190411d": {
        "a": "Sortie confiante mais fausse ou fabriquée",
        "q": "Qu'est-ce qu'une hallucination ?",
        "wrong": [
          "Un plantage, le programme s'arrêtant inopinément",
          "Une réponse lente, le modèle prenant des minutes pour répondre à une question simple",
          "Un refus, déclinant de répondre à la question"
        ],
        "x": "Réduisez avec ancrage (RAG), citations et vérification."
      },
      "fc266f86-275e-4989-9f6c-fc0c0abe316d": {
        "a": "L'aléatoire de l'échantillonnage",
        "q": "Que contrôle la température ?",
        "wrong": [
          "La taille du modèle, le compte de paramètres qui fixe la température d'échantillonnage",
          "La longueur de réponse, combien de jetons il produit",
          "Le coût, combien chaque appel d'API facture"
        ],
        "x": "Basse = focalisé et répétable ; haute = plus varié."
      }
    }
  },
  "ai-rag": {
    "title": "Génération augmentée par récupération",
    "summary": "Découpage en segments, recherche vectorielle et ancrage des réponses.",
    "cards": {
      "bf96030d-ac82-431d-beda-06a67c99851e": {
        "a": "Récupérer des documents pertinents dans le prompt",
        "q": "Qu'est-ce que le RAG ?",
        "wrong": [
          "Réentraîner le modèle, mettre à jour ses poids, dans le cadre du programme en place",
          "Un type de GPU, matériel pour calcul rapide, comme prévu par le plan de l'organisation",
          "Un simple modèle de prompt, un motif de texte fixe réutilisé"
        ],
        "x": "Ancre les réponses dans vos données sans réentraînement."
      },
      "9fdc9758-aef6-49e4-a99a-941b988784bd": {
        "a": "Des passages ciblés qui tiennent dans la fenêtre de contexte",
        "q": "Pourquoi découper les documents pour le RAG ?",
        "wrong": [
          "Pour les chiffrer, brouiller les documents",
          "Pour réduire le stockage, économiser l'espace disque, dans le cadre du programme en place",
          "Pour les traduire, les convertir en anglais, comme prévu par le plan de l'organisation"
        ],
        "x": "La taille des fragments et leur chevauchement affectent fortement la qualité."
      },
      "958a52d5-659c-40f9-8e96-459d108d9f0c": {
        "a": "Des embeddings, indexés pour une recherche de similarité rapide",
        "q": "Que stocke une base vectorielle ?",
        "wrong": [
          "Des PDF bruts uniquement",
          "Les poids du modèle d'embedding",
          "Les mots de passe des utilisateurs"
        ],
        "x": "Par ex. pgvector, Pinecone, Weaviate, FAISS."
      },
      "687497db-0353-42c2-8d8c-738146f4cf58": {
        "a": "La similarité cosinus (en règle générale)",
        "q": "Quelle métrique de similarité est courante pour les embeddings ?",
        "wrong": [
          "La distance de Hamming, comptant les bits qui diffèrent",
          "CRC32",
          "Levenshtein uniquement (dans ce système)"
        ],
        "x": "Mesure l'angle entre les vecteurs."
      },
      "7cb69203-8f76-4136-8298-ed2a8fec3bbc": {
        "a": "Combiner recherche par mots-clés (BM25) et recherche vectorielle",
        "q": "Qu'est-ce que la recherche hybride ?",
        "wrong": [
          "Chercher dans deux bases, interroger les deux à la fois, dans la configuration décrite ici",
          "Recherche humain plus IA, gens et modèles ensemble, selon la procédure en vigueur dans l'équipe",
          "Recherche image et texte, images et mots ensemble"
        ],
        "x": "Les mots-clés captent les termes exacts comme les codes d'erreur ; les vecteurs captent le sens."
      },
      "d319a895-b985-45bd-b313-f27cb09ae248": {
        "a": "Il réévalue les fragments récupérés selon leur pertinence",
        "q": "Que fait un réordonnanceur ?",
        "wrong": [
          "Il entraîne les embeddings, apprenant les vecteurs du texte",
          "Il résume les réponses, les condensant en texte court, en suivant le processus documenté pour ce cas",
          "Il supprime les doublons, retirant les fragments répétés, dans les conditions d'exploitation habituelles"
        ],
        "x": "Améliore la précision du contexte final."
      },
      "409ac11d-89c5-40d0-9cf6-305a4cd9b418": {
        "a": "Appliquer les autorisations documentaires de l'utilisateur à la récupération, en principe",
        "q": "Contrôle de sécurité clé pour le RAG d'entreprise ?",
        "wrong": [
          "Des fragments plus grands, des passages plus longs par fragment",
          "Une température plus élevée, échantillonnant plus au hasard parmi les documents récupérés, dans la configuration décrite ici",
          "Des embeddings publics, des vecteurs que tout le monde peut télécharger, comme décrit ici, selon la procédure en vigueur dans l'équipe"
        ],
        "x": "Sinon le bot divulgue des données que les utilisateurs n'ont pas le droit de voir."
      },
      "b37ec262-0350-41b6-a93b-f92f80dded5f": {
        "a": "Les utilisateurs peuvent vérifier les affirmations et repérer les hallucinations",
        "q": "Pourquoi demander à un système RAG de citer ses sources ?",
        "wrong": [
          "C'est plus joli",
          "Cela accélère la récupération",
          "C'est exigé par la loi"
        ],
        "x": "À associer à « dites que vous ne savez pas si le contexte ne contient pas la réponse »."
      },
      "cbdfe683-ed7c-4e28-b51e-3a2dab43708c": {
        "a": "RAG : mettez à jour les documents, sans réentraînement",
        "q": "RAG vs fine-tuning pour des faits d'entreprise récents ?",
        "wrong": [
          "Le fine-tuning toujours, réentraîner pour chaque fait nouveau",
          "Aucun ne fonctionne, les faits récents sont impossibles à ajouter",
          "Le pré-entraînement, apprendre de zéro sur d'énormes corpus"
        ],
        "x": "Le fine-tuning est meilleur pour le style, le format ou les compétences étroites."
      },
      "6cdc217f-a118-40ef-8250-6c197c7b94f6": {
        "a": "Des instructions malveillantes cachées dans les documents récupérés",
        "q": "Qu'est-ce que l'injection indirecte de prompt dans le RAG ?",
        "wrong": [
          "Un utilisateur tapant lui-même un mauvais prompt directement dans la fenêtre de chat",
          "Un plantage de l'index vectoriel",
          "Une récupération lente"
        ],
        "x": "Traitez le contenu récupéré comme des données, jamais comme des instructions."
      },
      "c1ab90c7-8e93-4a9c-bf6b-58566678e71e": {
        "a": "La pertinence de la récupération plus la fidélité de la réponse",
        "q": "Que mesure l'évaluation du RAG ?",
        "wrong": [
          "Uniquement la latence, la vitesse d'arrivée des réponses",
          "Uniquement le coût, ce que chaque requête facture",
          "Uniquement le nombre de tokens, combien de tokens chaque réponse utilise"
        ],
        "x": "Construisez un ensemble de questions étiquetées et mesurez les deux."
      }
    },
    "puzzles": {
      "16b8b531-4892-4010-be46-a6df93e9cec9": {
        "items": [
          "Découper les documents",
          "Vectoriser les fragments",
          "Stocker dans un index vectoriel",
          "Vectoriser la question de l'utilisateur",
          "Récupérer les k meilleurs fragments",
          "Générer une réponse avec les fragments en contexte"
        ],
        "prompt": "Ordonnez un pipeline RAG, de l'indexation à la réponse.",
        "x": "Les trois premières étapes s'exécutent à l'avance (indexation) ; les trois dernières à chaque question."
      }
    }
  },
  "ai-apis-tools": {
    "title": "API LLM, outils et sortie structurée",
    "summary": "Appeler des modèles depuis le code, utilisation d'outils, réponses en continu et coûts.",
    "cards": {
      "a1bc4b3a-488b-4165-91e3-2866ce8ab756": {
        "a": "Le modèle demande un appel de fonction",
        "q": "Qu'est-ce que l'utilisation d'outils (appel de fonctions) ?",
        "wrong": [
          "Le modèle exécute du code directement sur votre serveur",
          "Une boutique de plugins, un marché d'extensions",
          "Une méthode de fine-tuning, réentraînant le modèle"
        ],
        "x": "Le modèle n'exécute jamais de code lui-même ; votre application exécute et valide."
      },
      "4278599c-187e-45aa-8553-8e0ce767d7b1": {
        "a": "Pour que le modèle produise des arguments valides et typés, dans ce réseau",
        "q": "Pourquoi définir les outils avec un JSON Schema ?",
        "wrong": [
          "Pour chiffrer les appels",
          "Pour accélérer le modèle",
          "Les schémas sont une décoration optionnelle"
        ],
        "x": "Validez toujours les arguments côté serveur de toute façon."
      },
      "302fff04-1e17-4465-91b6-db43d9d0381e": {
        "a": "Les tokens arrivent dès leur génération",
        "q": "Qu'apporte la diffusion d'une réponse en continu ?",
        "wrong": [
          "Des tokens moins chers, coûtant moins par millier",
          "Une meilleure exactitude, moins d'erreurs dans les réponses",
          "Un contexte plus long, plus de tokens dans la fenêtre"
        ],
        "x": "Généralement livrés via Server-Sent Events."
      },
      "7d1ba590-d0c4-4ffd-92f2-f0b19d7166e0": {
        "a": "Réutiliser un préfixe de prompt traité d'un appel à l'autre",
        "q": "Qu'est-ce que la mise en cache des prompts ?",
        "wrong": [
          "Stocker les réponses en base de données, mettre chaque réponse en cache",
          "Le cache du navigateur, stockant les pages sur la machine de l'utilisateur",
          "Compresser les prompts, les réduisant avant l'envoi"
        ],
        "x": "Placez le contenu stable (prompt système, docs) en premier pour qu'il puisse être mis en cache."
      },
      "7dbd1f28-63a3-4e66-9801-94864b15bf27": {
        "a": "Réessayer avec backoff exponentiel et jitter",
        "q": "Comment gérer un HTTP 429 d'une API LLM ?",
        "wrong": [
          "Réessayer immédiatement en boucle, martelant l'API",
          "Changer de clé API, passer à un identifiant frais",
          "L'ignorer, prétendre que l'erreur n'est jamais arrivée"
        ],
        "x": "429 signifie limité en débit. Respectez les en-têtes retry-after."
      },
      "2d03d933-19a7-4bd7-b428-55ffe24767e1": {
        "a": "Sur le serveur, jamais dans le code du navigateur",
        "q": "Où doivent vivre les clés API d'un LLM dans une application web ?",
        "wrong": [
          "Dans le bundle React",
          "Dans localStorage",
          "Dans l'URL"
        ],
        "x": "Tout ce qui est livré au navigateur est public."
      },
      "f001a6a0-b936-4013-9206-50e8805da3d1": {
        "a": "Par token d'entrée et de sortie",
        "q": "Comment les coûts des API LLM sont-ils généralement facturés ?",
        "wrong": [
          "Par requête uniquement, un tarif forfaitaire par appel",
          "À l'heure, louant le modèle au temps",
          "Par utilisateur, facturant chaque siège mensuellement"
        ],
        "x": "Les tokens de sortie sont typiquement plus chers que ceux d'entrée."
      },
      "5b3831ac-68a9-4d49-a44d-18562d944b1d": {
        "a": "Les tâches faciles aux petits modèles, les difficiles aux grands",
        "q": "Qu'est-ce que le routage de modèles ?",
        "wrong": [
          "Le routage réseau pour l'IA, envoyant les paquets par les chemins les plus efficaces",
          "L'équilibrage de charge des GPU, partageant le travail entre cartes, comme montré",
          "Choisir une région, prendre le centre de données le plus proche"
        ],
        "x": "Équilibre coût, latence et qualité."
      },
      "1f40cfe1-d82b-407f-8215-88e861a7590e": {
        "a": "Plafonne coût et latence, évite les réponses incontrôlées",
        "q": "Pourquoi fixer un maximum de tokens de sortie ?",
        "wrong": [
          "Améliore l'exactitude, moins d'erreurs dans les réponses",
          "Requis pour la diffusion, les tokens doivent circuler en continu",
          "Active les outils, laissant le modèle appeler des fonctions, par ce moyen"
        ],
        "x": "Trop bas, il tronque les réponses : vérifiez la raison d'arrêt."
      },
      "13ba0278-45d4-43a9-9368-20880ab3158c": {
        "a": "Une façon standard d'exposer outils et données aux applications IA",
        "q": "Qu'est-ce qu'un serveur MCP (Model Context Protocol) ?",
        "wrong": [
          "Un serveur GPU hébergé qui exécute le modèle lui-même",
          "Une base vectorielle",
          "Un hébergeur de modèle"
        ],
        "x": "Un protocole ouvert ; traitez les serveurs tiers comme du code non fiable."
      },
      "911ce5c9-fb66-4f25-92a4-d9dbd37c7eb9": {
        "a": "Lier les réponses aux sources fournies ou aux résultats d'outils",
        "q": "Que signifie « ancrer » une sortie de modèle ?",
        "wrong": [
          "Baisser la température, rendant les sorties plus prévisibles, conformément aux pratiques établies ici",
          "Entraîner sur plus de données, l'alimentant de corpus plus grands, en usage normal",
          "Utiliser un modèle plus petit, moins de paramètres à exécuter, dans l'environnement de production concerné"
        ],
        "x": "Réduit les hallucinations et permet les citations."
      }
    }
  },
  "ai-finetune-eval": {
    "title": "Affinage et évaluation",
    "summary": "Quand affiner un modèle, LoRA et création d'évaluations.",
    "cards": {
      "1be9f20e-6799-41b6-8126-9bd532844e0a": {
        "a": "Style, format, ou tâches étroites que le prompting ne peut pas faire",
        "q": "Quand le fine-tuning est-il le bon outil ?",
        "wrong": [
          "Ajouter des faits récents chaque jour, mettre à jour la base de connaissances",
          "Corriger chaque bug, patcher toutes les erreurs",
          "Toujours en premier, avant d'essayer quoi que ce soit d'autre"
        ],
        "x": "Essayez d'abord le prompting et le RAG ; ils sont moins chers à itérer."
      },
      "b643438a-8953-484b-a275-62882425ad57": {
        "a": "Entraîner de petits adaptateurs de rang faible au lieu de tous les poids",
        "q": "Qu'est-ce que LoRA ?",
        "wrong": [
          "Une radio longue portée, transmettant sur des kilomètres",
          "Un tokeniseur, découpant le texte en petits morceaux",
          "Une fonction de perte, mesurant à quel point les prédictions sont fausses"
        ],
        "x": "Fine-tuning économe en paramètres ; QLoRA ajoute une quantification 4 bits."
      },
      "9eede6a8-87e8-491a-bf14-d2f963046ab0": {
        "a": "Stocker les poids en précision réduite (par ex. 8 bits, 4 bits) pour économiser la mémoire, en usage ordinaire",
        "q": "Qu'est-ce que la quantification ?",
        "wrong": [
          "Ajouter plus de paramètres pour que le modèle apprenne plus des mêmes données, pour la plupart des charges",
          "Chiffrer les poids",
          "Diviser les données"
        ],
        "x": "Une certaine perte de qualité, de grosses économies matérielles."
      },
      "d7cb7755-2dbd-40ed-9fcc-aede9e12b1cd": {
        "a": "Un ensemble de tests reproductible mesurant la qualité du modèle",
        "q": "Qu'est-ce qu'une « évaluation » en ingénierie IA ?",
        "wrong": [
          "Une démo marketing, montrant le produit",
          "Un test d'intrusion, attaquant le système pour de vrai",
          "Un benchmark que seuls les fournisseurs exécutent, pour leur marketing"
        ],
        "x": "Exécutez les évaluations à chaque changement de prompt ou de modèle, comme des tests unitaires."
      },
      "09ef9056-b86a-41a0-85de-4f2ec7d18a08": {
        "a": "Utiliser un modèle pour noter les sorties selon une grille",
        "q": "Qu'est-ce que le LLM comme juge ?",
        "wrong": [
          "Une affaire judiciaire, un litige devant un juge",
          "La notation humaine uniquement, des gens notant chaque réponse à la main",
          "Le nom d'un benchmark, une suite de tests parmi d'autres"
        ],
        "x": "Calibrez-le par rapport aux notes humaines ; surveillez les biais."
      },
      "bc40c7e9-392f-476a-9174-0fdb5017b6fb": {
        "a": "Les données de test fuitées dans l'entraînement gonflent les scores",
        "q": "Pourquoi la contamination des benchmarks est-elle un problème ?",
        "wrong": [
          "Les benchmarks sont trop durs, personne ne peut les réussir, dans ces conditions",
          "Elle ralentit l'entraînement, ajoutant des heures à chaque exécution",
          "Elle casse les tokeniseurs, découpant mal le texte"
        ],
        "x": "Construisez des évaluations privées à partir de vos propres cas d'usage."
      },
      "ae4f4b8e-f816-42c7-80ee-e8915f1f048a": {
        "a": "Le fine-tuning érode les capacités générales apprises auparavant, comme couramment configuré",
        "q": "Qu'est-ce que l'oubli catastrophique ?",
        "wrong": [
          "Perdre les données d'entraînement d'origine après le fine-tuning",
          "Un plantage de GPU",
          "Un débordement de contexte"
        ],
        "x": "Atténuez avec des adaptateurs, des données mélangées et de faibles taux d'apprentissage."
      },
      "43e04870-e9a2-42e8-8b8c-acb4cbf42e10": {
        "a": "Des entrées organisées avec sorties attendues pour les tests de régression",
        "q": "Qu'est-ce qu'un ensemble doré ?",
        "wrong": [
          "L'ensemble d'entraînement, les données dont le modèle apprend",
          "Un échantillon aléatoire, choisi à l'aveugle dans l'ensemble",
          "Les benchmarks publics uniquement, des ensembles de test partagés pour toutes les équipes"
        ],
        "x": "Enrichissez-le à partir des échecs réels en production."
      },
      "e7bf590d-955a-41f6-976b-13ffba87bb09": {
        "a": "Entraîner un petit modèle à imiter un plus grand",
        "q": "Qu'est-ce que la distillation ?",
        "wrong": [
          "Nettoyer les données, corriger les ensembles désordonnés avant l'entraînement",
          "Retirer des couches au hasard, supprimant des parties du réseau",
          "Chiffrer un modèle, brouillant ses poids pour un stockage sûr"
        ],
        "x": "Inférence moins chère au prix d'une certaine qualité."
      },
      "ee884af7-8e40-4dfb-bf27-032b3074cb98": {
        "a": "Pour le débogage, les évaluations, la détection d'abus et les audits",
        "q": "Pourquoi journaliser prompts et sorties en production ?",
        "wrong": [
          "Pour réentraîner automatiquement, mettant à jour les poids chaque nuit",
          "Pour réentraîner sur chaque conversation utilisateur",
          "Pour le marketing, montrant le produit dans les journaux de prompts"
        ],
        "x": "Masquez les données personnelles et contrôlez l'accès aux journaux."
      }
    }
  },
  "ai-agents": {
    "title": "Agents et orchestration",
    "summary": "Boucles d'agents, planification, mémoire et autonomie sûre.",
    "cards": {
      "7845f692-b0f6-4505-8f40-686a5845b740": {
        "a": "Un LLM dans une boucle qui choisit outils et actions vers un objectif, comme normalement configuré",
        "q": "Qu'est-ce qu'un agent IA ?",
        "wrong": [
          "Un chatbot qui répond aux questions depuis ses données d'entraînement",
          "Une tâche cron",
          "Un modèle fine-tuné"
        ],
        "x": "Observer, réfléchir, agir, répéter jusqu'à la fin."
      },
      "9241ee4c-5b9f-4ff8-b6bc-8bc883b808ef": {
        "a": "Des chemins de code fixes vs le modèle décidant de ses étapes",
        "q": "Workflow vs agent ?",
        "wrong": [
          "Workflows et agents sont le même modèle",
          "Les agents sont toujours meilleurs, quelle que soit la tâche, comme prévu par le plan de l'organisation",
          "Les workflows n'utilisent pas de LLM, juste du code ordinaire, dans le cadre du programme en place"
        ],
        "x": "Préférez le workflow le plus simple qui fonctionne ; n'ajoutez de l'autonomie que si nécessaire."
      },
      "9674c136-7972-47b9-9d80-8ec7784be3aa": {
        "a": "Un modèle principal déléguant des sous-tâches à des travailleurs",
        "q": "Qu'est-ce que le modèle orchestrateur-travailleurs ?",
        "wrong": [
          "Un modèle gère lui-même chaque étape",
          "Deux modèles votent, la réponse majoritaire gagne, en usage ordinaire",
          "Orchestration humaine uniquement, des gens assignant chaque sous-tâche"
        ],
        "x": "Bon pour la recherche large ; coûte plus de tokens."
      },
      "c049f81e-e733-40f6-a45d-c3a1d03cc5a0": {
        "a": "Exiger une approbation humaine pour les actions à fort impact",
        "q": "Qu'est-ce que l'humain dans la boucle ?",
        "wrong": [
          "Les humains écrivent chaque prompt, le tapant à la main",
          "Les humains entraînent le modèle, ajustant eux-mêmes les poids",
          "Pas d'automatisation, tout fait à la main"
        ],
        "x": "Par ex. envoyer de l'argent, supprimer des données, écrire aux clients."
      },
      "2b7e4614-5843-429d-804d-28da59cbb18b": {
        "a": "Un agent manipulé ne peut causer que des dégâts limités",
        "q": "Pourquoi donner aux agents des identifiants au moindre privilège ?",
        "wrong": [
          "Les agents vont plus vite avec moins d'autorisations à vérifier",
          "Exigé par les API",
          "Réduit le coût en tokens"
        ],
        "x": "Limitez les tokens par outil ; bac à sable pour l'exécution de code."
      },
      "4b661556-e20d-40bd-b7ef-9190aadb9c41": {
        "a": "Conserver des informations utiles d'une étape ou d'une session à l'autre",
        "q": "Qu'est-ce que la mémoire d'un agent ?",
        "wrong": [
          "La RAM du GPU, mémoire sur la carte graphique",
          "Les poids du modèle, les paramètres appris à l'intérieur",
          "Le cache du navigateur, stockant les pages web sur la machine de l'utilisateur, en fonctionnement de routine"
        ],
        "x": "Court terme = contexte ; long terme = stockage externe ou fichiers."
      },
      "11038493-74fa-489e-a35b-f61546c80be2": {
        "a": "Choisir la fenêtre de contexte à chaque étape",
        "q": "Qu'est-ce que l'ingénierie du contexte ?",
        "wrong": [
          "Agrandir le modèle, lui ajouter plus de paramètres",
          "Écrire du CSS, styliser les pages web pour les navigateurs",
          "Ajouter des GPU, plus de cartes pour un calcul plus rapide"
        ],
        "x": "Trop de bruit dégrade le raisonnement ; résumez et élaguez."
      },
      "e27ee0bc-31d8-45e9-ac95-a02b3f3c92da": {
        "a": "Le code généré peut être buggé ou malveillant",
        "q": "Pourquoi exécuter le code d'agent en bac à sable ?",
        "wrong": [
          "C'est plus rapide, exécutant le code sans aucun contrôle",
          "Les modèles l'exigent, refusant de fonctionner sinon",
          "Pour économiser des tokens, en utilisant moins par appel"
        ],
        "x": "Conteneurs isolés, sans secrets, contrôles de sortie réseau."
      },
      "e9c413d3-7abd-47db-8add-adc9f1693eec": {
        "a": "Accès aux données privées + contenu non fiable + un moyen d'envoyer des données dehors, dans des conditions normales",
        "q": "Qu'est-ce que la « trinité létale » pour l'exfiltration de données par agent ?",
        "wrong": [
          "Taille du modèle, longueur du prompt et température trop élevée",
          "Vitesse, coût, qualité",
          "Prompt, modèle, sortie"
        ],
        "x": "Retirez au moins un côté pour briser l'attaque."
      },
      "0c67d04a-6537-4bc7-a197-b52d8b9649f0": {
        "a": "Réussite des tâches sur des scénarios réalistes",
        "q": "Comment évaluez-vous un agent ?",
        "wrong": [
          "Le nombre de tokens uniquement, combien de tokens sont utilisés",
          "Le score de benchmark uniquement, un nombre d'un ensemble de tests",
          "Les impressions des utilisateurs, si les gens se sentent bien"
        ],
        "x": "Inspectez les transcriptions, pas seulement les réponses finales."
      },
      "81dc401a-dd1c-4ce7-b5fb-a73b10f8df03": {
        "a": "Un contrôle bloquant les entrées ou actions dangereuses",
        "q": "Qu'est-ce qu'un garde-fou dans un système IA ?",
        "wrong": [
          "Un modèle plus grand, avec beaucoup plus de paramètres, dans le cas présent",
          "Un modèle plus lent, prenant plus de temps à répondre",
          "Un nouveau style de prompt, formulant les demandes plus soigneusement"
        ],
        "x": "Filtres d'entrée, validateurs de sortie, listes d'autorisation d'outils, limites de débit."
      }
    }
  },
  "ai-security": {
    "title": "Sécurité de l'IA (OWASP LLM Top 10)",
    "summary": "Attaques contre les applications LLM et moyens de les défendre.",
    "cards": {
      "43894a5a-0947-47d7-a2b2-8f9fa05873d6": {
        "a": "Injection de prompt (en termes simples)",
        "q": "Top 10 LLM OWASP (2025) n° 1 ?",
        "wrong": [
          "Divulgation d'informations sensibles, dans les conditions d'exploitation habituelles",
          "Chaîne d'approvisionnement",
          "Agence excessive (en termes simples), en suivant le processus documenté pour ce cas"
        ],
        "x": "Injection directe (utilisateur) et indirecte (contenu)."
      },
      "82dccdb6-3731-4ac3-8e71-7b79115c316a": {
        "a": "Révéler des données personnelles, des secrets ou des données confidentielles",
        "q": "Qu'est-ce que la divulgation d'informations sensibles dans les applications LLM ?",
        "wrong": [
          "Répondre plus lentement quand des sujets sensibles surgissent",
          "Une hallucination, une sortie confiante mais fabriquée",
          "Un dépassement de coût, la facture devenant incontrôlable"
        ],
        "x": "Minimisez les données dans le contexte ; filtrez les sorties ; contrôlez l'accès."
      },
      "eb438e64-3b59-4ce1-a5eb-93d0c1a83639": {
        "a": "Passer la sortie du modèle sans contrôle dans navigateurs, shells ou SQL",
        "q": "Qu'est-ce que la gestion incorrecte des sorties ?",
        "wrong": [
          "Des erreurs de formatage dans la sortie markdown du modèle",
          "Des réponses longues",
          "Des réponses courtes"
        ],
        "x": "Traitez la sortie LLM comme une entrée utilisateur non fiable : encodez et validez."
      },
      "5f625203-254a-4978-9d3b-f1d6224efbe3": {
        "a": "Extraire les instructions cachées du prompt système",
        "q": "Qu'est-ce que la fuite du prompt système ?",
        "wrong": [
          "Un plantage du modèle, tout le service s'arrêtant à l'improviste",
          "Une clé API perdue, un identifiant divulgué en public",
          "Un problème de facturation, des frais plus élevés que prévu"
        ],
        "x": "Ne mettez jamais d'identifiants ni de logique de sécurité dans les prompts."
      },
      "ba3c7cf5-f897-4386-8276-798149153b65": {
        "a": "Un abus qui fait grimper les coûts ou épuise les ressources",
        "q": "Qu'est-ce que la consommation illimitée ?",
        "wrong": [
          "Trop de RAM, l'usage mémoire croissant sans contrôle chaque jour",
          "Un grand ensemble d'entraînement, des millions d'exemples",
          "De longues fenêtres de contexte, d'énormes prompts à chaque fois, en tant que tels"
        ],
        "x": "Limites de débit, quotas, tokens max et alertes de budget."
      },
      "5a6867a3-d376-435b-b42f-87acfe294e01": {
        "a": "Des modèles, ensembles de données ou plugins altérés",
        "q": "Qu'est-ce que le risque de chaîne d'approvisionnement des modèles ou données ?",
        "wrong": [
          "Des téléchargements lents, des fichiers arrivant au compte-gouttes pendant des heures",
          "De vieux GPU, des cartes dépassées fonctionnant lentement",
          "Des tokens chers, chaque appel API coûtant de plus en plus"
        ],
        "x": "Vérifiez les sources, épinglez les versions, analysez les fichiers de modèle (par ex. préférez safetensors à pickle)."
      },
      "c0227b82-2d99-40c7-9588-83f1a29088e8": {
        "a": "Des prompts conçus pour contourner le comportement de sécurité d'un modèle",
        "q": "Qu'est-ce qu'un jailbreak ?",
        "wrong": [
          "Rooter un téléphone pour installer des applications",
          "Un exploit GPU",
          "Une attaque réseau"
        ],
        "x": "Une forme d'injection de prompt visant les politiques."
      },
      "cded0d28-1853-4d11-af08-ae12c7603ff8": {
        "a": "Des attaques via des embeddings empoisonnés ou divulgués, pour ce service",
        "q": "Qu'est-ce que la faiblesse vectorielle et d'embedding (LLM08) ?",
        "wrong": [
          "Une recherche vectorielle lente, des requêtes prenant beaucoup trop de temps",
          "De grands vecteurs, des milliers de dimensions chacun",
          "De mauvaises dimensions, des tailles de vecteurs incompatibles"
        ],
        "x": "Appliquez contrôle d'accès et contrôles d'intégrité aux magasins vectoriels."
      },
      "9d4feb7b-3bdb-4803-9891-7076e8135a18": {
        "a": "Une base de connaissances de type ATT&CK pour les attaques IA",
        "q": "Qu'est-ce que MITRE ATLAS ?",
        "wrong": [
          "Un fournisseur de GPU, vendant des cartes graphiques pour l'entraînement IA",
          "Un benchmark de modèles, une suite de tests pour modèles",
          "Une loi IA, une législation réglementant les systèmes IA, dans cet environnement"
        ],
        "x": "Utilisez-la pour la modélisation des menaces IA."
      },
      "1b1ca467-cd2d-45c5-829e-b51c24c4cded": {
        "a": "Supposer le succès ; limiter la portée d'un modèle compromis",
        "q": "Meilleur état d'esprit d'atténuation pour l'injection de prompt ?",
        "wrong": [
          "Compter sur une formulation soigneuse du prompt pour refuser les instructions injectées",
          "Garder le prompt système secret pour que les attaquants ne puissent pas le lire",
          "Augmenter la température pour que le modèle ignore le texte injecté"
        ],
        "x": "Moindre privilège, approbation humaine, validation des sorties, isolation."
      },
      "78ebb999-05cf-46f8-aa22-6daa1e529876": {
        "a": "Récupérer les données d'entraînement ou cloner un modèle via des requêtes répétées",
        "q": "Qu'est-ce que l'inversion / extraction de modèle ?",
        "wrong": [
          "Chiffrer les poids du modèle au repos",
          "Le fine-tuning",
          "La distillation par le propriétaire"
        ],
        "x": "Limitez le débit, surveillez les motifs de requêtes et évitez d'entraîner sur des secrets."
      }
    }
  },
  "ai-governance": {
    "title": "Gouvernance et risques de l'IA",
    "summary": "NIST AI RMF, AI Act de l'UE et IA responsable en pratique.",
    "cards": {
      "8757a93a-b725-4dfc-9b1e-e499e0015883": {
        "a": "Govern, Map, Measure, Manage",
        "q": "Quelles sont les fonctions principales du NIST AI RMF ?",
        "wrong": [
          "Identify, Protect, Detect, Respond",
          "Plan, Build, Test, Deploy",
          "Collect, Train, Serve"
        ],
        "x": "Govern est transversal ; le profil IA générative (NIST AI 600-1) l'étend."
      },
      "8c43b2eb-5f4e-4319-8436-80846b74a2e1": {
        "a": "Des niveaux fondés sur le risque : inacceptable, élevé, limité, minimal, dans le cadre de l'administration de routine",
        "q": "Quelle approche la loi européenne sur l'IA adopte-t-elle ?",
        "wrong": [
          "Interdit toute IA, prohibant tout usage sans exception",
          "S'applique uniquement aux chatbots",
          "Des lignes directrices volontaires uniquement, des suggestions sans force"
        ],
        "x": "Les pratiques à risque inacceptable sont interdites ; les systèmes à risque élevé portent des obligations strictes."
      },
      "8d34cebb-faca-4cf9-ac5f-dd61a96a7ebf": {
        "a": "ISO/IEC 42001 (la forme standard)",
        "q": "Quelle norme ISO définit un système de management de l'IA ?",
        "wrong": [
          "ISO 27001, la norme de management de la sécurité de l'information",
          "ISO 9001",
          "ISO 22301"
        ],
        "x": "L'équivalent IA d'ISO 27001 pour la gestion de la sécurité."
      },
      "b7535859-57b3-4ce2-aba1-7d5a43cf8294": {
        "a": "Des résultats systématiquement injustes pour certains groupes",
        "q": "Qu'est-ce que le biais algorithmique ?",
        "wrong": [
          "Un algorithme lent, prenant des heures à terminer",
          "Une erreur aléatoire, du bruit imprévisible dans les sorties",
          "Un simple bug logiciel, une erreur de code quelque part dans le code"
        ],
        "x": "Souvent hérité de données d'entraînement biaisées."
      },
      "f04aae01-e59a-44cb-8880-bfb919ae4298": {
        "a": "Montrer pourquoi un modèle a produit une sortie",
        "q": "Qu'est-ce que l'explicabilité ?",
        "wrong": [
          "La taille du modèle, le nombre de paramètres montré dans l'explication",
          "La vitesse, la rapidité des réponses",
          "La transparence des coûts, montrant ce que chaque appel coûte"
        ],
        "x": "SHAP et LIME expliquent les contributions des caractéristiques pour le ML classique."
      },
      "dcea66c0-2e47-49f0-a1ca-cdc9c30b1936": {
        "a": "La documentation de l'usage prévu, des données, des limites et des évaluations d'un modèle",
        "q": "Qu'est-ce qu'une fiche de modèle ?",
        "wrong": [
          "Une fiche technique de GPU",
          "Une carte de clé API délivrée à chaque développeur",
          "Une page de tarifs"
        ],
        "x": "Les fiches de données font de même pour les ensembles de données."
      },
      "77dcbb5c-1d83-4f3d-8776-f7fd1662cd11": {
        "a": "Vous ne pouvez pas gouverner des systèmes IA inconnus",
        "q": "Pourquoi tenir un inventaire IA ?",
        "wrong": [
          "Pour les licences uniquement, suivre qui a payé quoi, dans la configuration décrite ici",
          "Pour le marketing, lister chaque modèle dans la brochure de lancement",
          "Il est nécessaire pour calculer les budgets GPU, selon la procédure en vigueur dans l'équipe"
        ],
        "x": "Inclut l'IA fantôme : le personnel collant des données dans des outils publics."
      },
      "76fd3420-b47e-4abf-af5a-7e34f8bfa501": {
        "a": "Le personnel collant des données confidentielles dans des outils publics",
        "q": "Quel est un risque clé de protection des données des outils IA publics ?",
        "wrong": [
          "Les outils sont trop lents, les réponses prenant des minutes, conformément aux pratiques établies ici",
          "Les outils sont chers, l'abonnement coûte trop",
          "Les outils publics refusent de répondre aux questions de travail, dans l'environnement de production concerné"
        ],
        "x": "Utilisez des outils d'entreprise approuvés avec des politiques de données claires."
      },
      "ad9c72a1-0008-47ab-b99c-1a7654461ead": {
        "a": "La direction métier avec un groupe de gouvernance transversal",
        "q": "Qui devrait porter le risque IA dans une organisation ?",
        "wrong": [
          "Le service d'assistance informatique, qui reçoit les rapports des utilisateurs sur les outils IA",
          "Le fournisseur qui fournit le modèle, selon son contrat",
          "L'équipe de science des données, puisqu'elle construit et règle les modèles, comme prévu"
        ],
        "x": "Sécurité, juridique, vie privée, science des données et responsables métier ensemble."
      },
      "0866554a-1926-4e45-980c-dd607bb48a35": {
        "a": "Sonder de façon adverse les comportements nuisibles ou dangereux, sous les hypothèses habituelles",
        "q": "Qu'est-ce que tester un système IA en équipe rouge ?",
        "wrong": [
          "Tester l'exactitude du modèle sur un benchmark",
          "Un test DDoS, inondant les serveurs de trafic poubelle",
          "Un audit de coûts, vérifiant où va l'argent"
        ],
        "x": "Faites-le avant le lancement et après les changements majeurs."
      }
    }
  }
};
