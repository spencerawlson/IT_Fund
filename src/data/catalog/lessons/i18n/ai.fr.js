// Traduction fr-FR (français de France, registre « vous ») des leçons
// AI Engineering (3/9 : ai-ml-basics … ai-llm-basics en ordre de
// leçons, ajoutées le 2026-12-22 ; ai-rag … ai-governance restent)
// — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure
// strictement parallèle à ../ai.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "ai-ml-basics": {
    "cheatSheet": [
      [
        "Supervisé",
        "Données étiquetées : régression, classification"
      ],
      [
        "Non supervisé",
        "Pas d'étiquettes : regroupement (k-means)"
      ],
      [
        "Renforcement",
        "Essai et récompense (RLHF)"
      ],
      [
        "Caractéristique / étiquette",
        "Variable d'entrée / sortie cible"
      ],
      [
        "Perte",
        "À quel point les prédictions sont fausses"
      ],
      [
        "Descente de gradient",
        "Pas en descente ; taux d'apprentissage = taille du pas"
      ],
      [
        "Surapprentissage",
        "Exactitude entraînement élevée, validation faible"
      ],
      [
        "Entraînement / val / test",
        "Ajuster / régler / score honnête final"
      ],
      [
        "Précision",
        "Peu de fausses alertes"
      ],
      [
        "Rappel",
        "Peu de menaces manquées"
      ],
      [
        "Données déséquilibrées",
        "L'exactitude trompe ; utilisez précision/rappel/F1"
      ]
    ],
    "examples": [
      {
        "code": "from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\n\nmodel = RandomForestClassifier(n_estimators=200)\nmodel.fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test)))   # précision, rappel, F1",
        "explanation": "`stratify=y` garde la proportion de la classe rare la même dans les deux divisions, ce qui compte pour les données de sécurité déséquilibrées.",
        "title": "Entraîner et évaluer un classificateur honnêtement (scikit-learn)"
      }
    ],
    "further_reading": [
      {
        "title": "Cours intensif d'apprentissage automatique — Google Developers",
        "url": "https://developers.google.com/machine-learning/crash-course"
      },
      {
        "title": "Guide de l'utilisateur scikit-learn",
        "url": "https://scikit-learn.org/stable/user_guide.html"
      },
      {
        "title": "Apprentissage supervisé — scikit-learn",
        "url": "https://scikit-learn.org/stable/supervised_learning.html"
      }
    ],
    "learn": [
      {
        "body": [
          "L'apprentissage supervisé utilise des exemples étiquetés, des entrées avec réponses connues. Prédire un nombre (un prix de maison) est la régression ; prédire une catégorie (spam ou pas spam) est la classification. L'apprentissage non supervisé trouve une structure sans étiquettes, comme regrouper des clients avec k-means. L'apprentissage par renforcement apprend par essai et récompense ; RLHF (apprentissage par renforcement à partir de retours humains) l'utilise pour aligner les modèles de langage sur les préférences humaines.",
          "Une caractéristique est une variable d'entrée que le modèle utilise ; l'étiquette est la sortie que vous voulez prédire."
        ],
        "heading": "Trois façons d'apprendre"
      },
      {
        "body": [
          "Une fonction de perte mesure à quel point les prédictions du modèle sont fausses, et l'entraînement la minimise. La descente de gradient ajuste les paramètres pas à pas dans la direction qui réduit la perte, avec le taux d'apprentissage réglant la taille du pas : trop grand et l'entraînement diverge, trop petit et il rampe."
        ],
        "heading": "Comment l'entraînement fonctionne"
      },
      {
        "body": [
          "Le surapprentissage est mémoriser les données d'entraînement et échouer sur de nouvelles données : exactitude d'entraînement élevée, exactitude de validation faible. Le sous-apprentissage est un modèle trop simple pour capturer le motif, marquant mal sur les deux.",
          "Divisez les données en ensembles d'entraînement, de validation et de test. Entraînez sur le premier, réglez les choix sur le deuxième, et mesurez la vraie généralisation une fois sur le troisième. Ne réglez jamais sur l'ensemble de test, ou son score n'est plus honnête."
        ],
        "heading": "Généralisation"
      },
      {
        "body": [
          "L'exactitude trompe sur les données déséquilibrées. Si 1 % des transactions sont de la fraude, un modèle qui dit toujours « pas fraude » est exact à 99 % et inutile.",
          "Pour un détecteur de malwares, la précision signifie peu de fausses alertes (de tout ce qui est signalé, combien était vraiment malveillant), et le rappel signifie peu de menaces manquées (de tout le malware, combien a été attrapé). Il y a habituellement un compromis, réglé par le seuil de décision ; F1 équilibre les deux."
        ],
        "heading": "Mesurer ce qui compte"
      }
    ],
    "overview": [
      "L'apprentissage automatique construit des programmes à partir d'exemples au lieu de règles écrites à la main. Les filtres antispam, scores de fraude et classificateurs de malwares fonctionnent tous ainsi, et comprendre comment ils sont entraînés et mesurés vous dit quand leur faire confiance.",
      "Cette leçon couvre les trois types d'apprentissage, la régression et la classification, les caractéristiques et étiquettes, l'entraînement avec perte et descente de gradient, le surapprentissage et les divisions de données, et les métriques qui comptent pour les cas d'usage de sécurité."
    ]
  },
  "ai-dl-basics": {
    "cheatSheet": [
      [
        "Activation (ReLU)",
        "Ajoute la non-linéarité : max(0, x)"
      ],
      [
        "Rétropropagation",
        "Gradients via la règle de la chaîne"
      ],
      [
        "Paramètre",
        "Poids ou biais appris (ex. 70B)"
      ],
      [
        "Hyperparamètre",
        "Choisi avant l'entraînement (taux d'apprentissage)"
      ],
      [
        "Époque / lot",
        "Passage complet / sous-ensemble d'une étape"
      ],
      [
        "Dropout",
        "Désactivation aléatoire pour réduire le surapprentissage"
      ],
      [
        "CNN",
        "Architecture d'image classique"
      ],
      [
        "Transformer",
        "2017 ; base des LLM"
      ],
      [
        "Auto-attention",
        "Chaque jeton pèse chaque autre jeton"
      ],
      [
        "Apprentissage par transfert",
        "Adapter un modèle pré-entraîné"
      ],
      [
        "GPU",
        "Maths matricielles parallèles"
      ]
    ],
    "examples": [
      {
        "code": "import torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))\nloss_fn = nn.CrossEntropyLoss()\nopt = torch.optim.Adam(model.parameters(), lr=1e-3)\n\nfor x, y in loader:\n    opt.zero_grad()\n    loss = loss_fn(model(x), y)   # passage avant\n    loss.backward()               # rétropropagation\n    opt.step()                    # mettre les poids à jour",
        "explanation": "Chaque boucle d'entraînement a les mêmes quatre étapes : passage avant, perte, rétropropager les gradients, mettre les poids à jour. Surveillez la perte de validation pour attraper le surapprentissage.",
        "title": "Un minuscule réseau de neurones en PyTorch"
      }
    ],
    "further_reading": [
      {
        "title": "Introduction — Tutoriels PyTorch",
        "url": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html"
      },
      {
        "title": "Entraîner un classificateur — Tutoriels PyTorch",
        "url": "https://docs.pytorch.org/tutorials/beginner/blitz/neural_networks_tutorial.html"
      },
      {
        "title": "Classification de base avec Keras — tutoriels TensorFlow",
        "url": "https://www.tensorflow.org/tutorials/keras/classification"
      }
    ],
    "learn": [
      {
        "body": [
          "Chaque neurone calcule une somme pondérée de ses entrées plus un biais, puis applique une fonction d'activation. L'activation ajoute la non-linéarité, sans laquelle un réseau profond s'effondrerait en une seule équation linéaire. ReLU, `max(0, x)`, est le défaut courant.",
          "Les paramètres sont les poids et biais appris ; la taille du modèle se cite en paramètres, comme 70B. Les hyperparamètres sont des réglages choisis avant l'entraînement, comme le taux d'apprentissage et la taille de lot, et sont réglés sur l'ensemble de validation.",
          "La rétropropagation calcule le gradient de la perte pour chaque poids en utilisant la règle de la chaîne, en travaillant à rebours depuis la sortie ; la descente de gradient met ensuite les poids à jour. Le micrograd d'Andrej Karpathy le construit de zéro en une centaine de lignes et est la meilleure façon de le voir cliquer."
        ],
        "heading": "Neurones et apprentissage"
      },
      {
        "body": [
          "Une époque est un passage complet sur les données d'entraînement ; un lot est le sous-ensemble traité en une étape. Le dropout désactive aléatoirement des neurones pendant l'entraînement pour que le réseau ne puisse s'appuyer sur aucun chemin unique, réduisant le surapprentissage ; il est éteint au moment de l'inférence.",
          "Les GPU exécutent des nombres massifs d'opérations matricielles en parallèle, ce qui est exactement ce dont les réseaux de neurones ont besoin. Les TPU et autres accélérateurs font de même."
        ],
        "heading": "Vocabulaire d'entraînement"
      },
      {
        "body": [
          "Les réseaux de neurones convolutifs (CNN) étaient l'architecture classique pour les images, apprenant des filtres qui détectent les motifs locaux ; les vision transformers concurrencent maintenant fortement.",
          "Le Transformer, introduit dans « Attention Is All You Need » (2017), sous-tend les LLM modernes. Son mécanisme d'auto-attention laisse chaque jeton peser à quel point chaque autre jeton est pertinent, capturant le contexte à longue portée et traitant les séquences en parallèle.",
          "L'apprentissage par transfert part d'un modèle pré-entraîné et l'adapte à une nouvelle tâche, exigeant bien moins de données et de calcul que l'entraînement de zéro."
        ],
        "heading": "Architectures"
      }
    ],
    "overview": [
      "L'apprentissage profond empile de nombreuses unités simples en réseaux qui apprennent leurs propres caractéristiques : contours et formes dans les images, grammaire et sens dans le texte. C'est ce qui a rendu possibles la vision, la parole et les modèles de langage modernes.",
      "Cette leçon couvre les neurones et fonctions d'activation, la rétropropagation, le vocabulaire d'entraînement, les principales architectures des CNN au Transformer, l'auto-attention, l'apprentissage par transfert, le dropout, et pourquoi les GPU comptent."
    ]
  },
  "ai-llm-basics": {
    "cheatSheet": [
      [
        "Jeton",
        "Morceau de texte ; unité de prix et limites"
      ],
      [
        "Fenêtre de contexte",
        "Jetons max entrée + sortie à la fois"
      ],
      [
        "Pré-entraînement",
        "Prédiction du jeton suivant sur d'énormes corpus"
      ],
      [
        "Température",
        "Basse = focalisé ; haute = varié"
      ],
      [
        "Prompt système",
        "Rôle et règles persistants"
      ],
      [
        "Few-shot / zero-shot",
        "Avec / sans exemples"
      ],
      [
        "Hallucination",
        "Fausseté confiante ; ancrez et vérifiez"
      ],
      [
        "Date limite de connaissances",
        "Aucune donnée après cette date"
      ],
      [
        "Plongement",
        "Le sens comme vecteur"
      ],
      [
        "Sortie structurée",
        "JSON que le code peut valider"
      ],
      [
        "Poids ouverts contre fermé",
        "Contrôle auto-hébergé contre capacité API"
      ]
    ],
    "examples": [
      {
        "code": "Système : Vous êtes un assistant SOC. Classez chaque alerte. Répondez en JSON seulement,\n        correspondant à {\"severity\": \"low|medium|high\", \"reason\": string}.\n\nUtilisateur :   Alerte exemple : 5 connexions échouées pour un utilisateur en 10 minutes\nAssistant : {\"severity\": \"low\", \"reason\": \"Mot de passe mal tapé typique\"}\n\nUtilisateur :   Alerte : 400 connexions échouées à travers 380 comptes depuis une IP en 5 minutes",
        "explanation": "Rôle et format dans le prompt système, un exemple (few-shot), puis la vraie entrée. Une température basse garde la sortie cohérente.",
        "title": "Un prompt qui obtient une sortie fiable et analysable"
      }
    ],
    "further_reading": [
      {
        "title": "Génération de texte — docs OpenAI",
        "url": "https://developers.openai.com/api/docs/guides/text"
      },
      {
        "title": "Tutoriel LLM — Hugging Face Transformers",
        "url": "https://huggingface.co/docs/transformers/en/llm_tutorial"
      },
      {
        "title": "Attention Is All You Need (arXiv:1706.03762)",
        "url": "https://arxiv.org/abs/1706.03762"
      }
    ],
    "learn": [
      {
        "body": [
          "Un jeton est un morceau de texte, souvent une partie de mot, et c'est l'unité que les modèles traitent. Les prix et limites se comptent en jetons. La fenêtre de contexte est le nombre maximal de jetons que le modèle peut considérer à la fois, et elle inclut tout : prompt système, conversation, documents et la sortie elle-même.",
          "Le pré-entraînement enseigne le langage général en prédisant le jeton suivant à travers d'énormes corpus de texte. Le réglage fin et RLHF façonnent ensuite le comportement en assistant utile. Un modèle ne sait rien après sa date limite de connaissances, alors utilisez la recherche ou la récupération pour les faits plus récents."
        ],
        "heading": "Jetons, contexte et entraînement"
      },
      {
        "body": [
          "La température contrôle l'aléatoire de l'échantillonnage : les valeurs basses donnent une sortie focalisée et répétable ; les valeurs hautes donnent une sortie plus variée.",
          "Un prompt système fixe le rôle et les règles du modèle pour toute la conversation, alors mettez-y les conseils et contraintes persistants. La rédaction few-shot inclut des exemples de l'entrée et sortie désirées ; zero-shot n'en donne aucun. Demander du JSON structuré laisse le code analyser et valider la réponse de façon fiable, et bien des API peuvent imposer un schéma par les sorties structurées ou définitions d'outils."
        ],
        "heading": "Contrôler la sortie"
      },
      {
        "body": [
          "Une hallucination est une sortie confiante mais fausse ou fabriquée, résultat naturel de générer du texte plausible. Réduisez-la par l'ancrage (RAG), en demandant des citations, et en vérifiant les affirmations qui comptent.",
          "Un plongement (embedding) est un vecteur représentant le sens, si bien que les textes similaires atterrissent proches dans l'espace vectoriel. Les plongements alimentent la recherche sémantique et la génération augmentée par récupération."
        ],
        "heading": "Hallucinations et plongements"
      },
      {
        "body": [
          "Les modèles à poids ouverts peuvent être téléchargés et auto-hébergés ; les modèles fermés ne s'accèdent que par une API. Le compromis est contrôle et vie privée contre capacité et opérations gérées."
        ],
        "heading": "Choisir un modèle"
      }
    ],
    "overview": [
      "Les grands modèles de langage prédisent le texte un jeton à la fois, et ce mécanisme simple explique la plupart de leurs forces et modes d'échec. Savoir comment les jetons, le contexte et l'échantillonnage fonctionnent vous rend bien meilleur à les utiliser et à construire dessus.",
      "Cette leçon couvre les jetons et fenêtres de contexte, le pré-entraînement, l'échantillonnage et la température, les techniques de rédaction de prompts, les hallucinations et dates limites de connaissances, les plongements (embeddings), la sortie structurée, et les modèles à poids ouverts contre fermés."
    ]
  }
};
