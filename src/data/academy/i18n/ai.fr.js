// Traduction fr-FR (français de France, registre « vous ») des decks
// AI Engineering ai-ml-basics … ai-llm-basics (3 decks, 34 cartes,
// 2 puzzles) — tranche cartes du 2026-12-22, qui accompagne les
// leçons AI traduites (3/9). SOURCE D'AUTEUR UNIQUEMENT : lue par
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
  }
};
