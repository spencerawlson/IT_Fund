// Traduction fr-FR (français de France, registre « vous ») des leçons
// AWS Solutions Architect – Associate (11/11 : saa-iam …
// saa-storage-cost en ordre de leçons, dernières 3 ajoutées le
// 2026-12-22) — source d'auteur uniquement, lue par
// scripts/export-content.mjs. Ne jamais importer depuis le code de
// l'application : les corps premium traduits passent par l'API de
// contenu avec droit d'accès, comme l'anglais. Structure strictement
// parallèle à ../aws-saa.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "saa-iam": {
    "cheatSheet": [
      [
        "Rôle IAM",
        "Identité avec identifiants STS temporaires ; préférée aux clés de longue durée."
      ],
      [
        "Profil d'instance",
        "Attache un rôle à EC2 pour que les applications reçoivent automatiquement des identifiants en rotation."
      ],
      [
        "Politique d'identité",
        "Attachée aux utilisateurs, groupes ou rôles ; déclare ce que l'identité peut faire."
      ],
      [
        "Politique de ressource",
        "Attachée à une ressource (compartiment S3, clé KMS) ; déclare qui peut l'utiliser."
      ],
      [
        "Refus explicite",
        "L'emporte sur tout Allow dans l'évaluation des politiques — sans exception."
      ],
      [
        "Limite d'autorisations",
        "Garde-fou d'autorisations maximales ; les droits effectifs sont l'intersection avec les politiques d'identité."
      ],
      [
        "SCP",
        "Politique de contrôle des services : garde-fou au niveau de l'organisation qui filtre les autorisations mais n'en accorde aucune."
      ],
      [
        "IAM Identity Center",
        "Authentification unique du personnel entre comptes et applications."
      ],
      [
        "Fédération OIDC",
        "Des fournisseurs d'identité externes (par ex. GitHub Actions) endossent des rôles — aucune clé AWS stockée."
      ],
      [
        "iam:PassRole",
        "Contrôle qui peut remettre un rôle à un service AWS ; voie d'escalade discrète si trop largement accordée."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": [\"s3:GetObject\", \"s3:PutObject\"],\n    \"Resource\": \"arn:aws:s3:::invoices-prod/uploads/*\"\n  }]\n}",
        "explanation": "N'accordez que les actions et le préfixe de ressource exact dont l'application a besoin. Attachez-la à un rôle que l'instance EC2 ou Lambda endosse, jamais à des clés d'accès de longue durée.",
        "title": "Politique IAM au moindre privilège"
      }
    ],
    "further_reading": [
      {
        "title": "Guide de l'utilisateur IAM — Introduction",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
      },
      {
        "title": "Politiques IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html"
      },
      {
        "title": "Rôles IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
      }
    ],
    "learn": [
      {
        "body": [
          "L'habitude IAM la plus importante est aussi la plus simple : n'utilisez jamais d'identifiants de longue durée là où un rôle suffit. Un rôle IAM est une identité sans mot de passe permanent et sans clé d'accès permanente. À la place, le Security Token Service émet des identifiants temporaires qui expirent — en quelques minutes ou quelques heures — et chaque service AWS sait les demander. Quand une question décrit des développeurs, des applications ou des pipelines ayant besoin d'accéder à AWS, la réponse attendue à l'examen est presque toujours un rôle.",
          "Pour les applications sur EC2, le mécanisme est le profil d'instance : un rôle attaché à l'instance, à partir duquel l'application reçoit de façon transparente des identifiants temporaires renouvelés en rotation. Rien n'est stocké sur disque, rien n'est intégré aux fichiers de configuration, et il n'y a rien à fuiter. Le même modèle couvre la session de débogage de deux heures — endosser un rôle au périmètre réduit via STS plutôt que créer un utilisateur — et le pipeline CI/CD, où la fédération OIDC permet à GitHub Actions ou à un serveur de build d'endosser un rôle sans aucune clé AWS stockée.",
          "Identity Center est la face « personnel » de la même idée : l'authentification unique pour les humains, entre comptes et applications, remplaçant la prolifération d'utilisateurs IAM créés par personne et par compte. Et le compte root se situe en dehors de tout cela — il ne peut pas être contraint par les politiques IAM, ce qui est exactement pourquoi il reçoit la MFA, des identifiants mis sous clé, et n'est jamais utilisé au quotidien."
        ],
        "heading": "Des rôles, pas des clés : le modèle d'identifiants"
      },
      {
        "body": [
          "Deux types de politiques régissent l'accès. Les politiques d'identité s'attachent aux utilisateurs, aux groupes et aux rôles et déclarent ce que cette identité peut faire. Les politiques de ressource s'attachent à la ressource elle-même — les politiques de compartiment S3 et les politiques de clé KMS en sont les exemples classiques — et déclarent qui peut l'utiliser. L'accès entre comptes exige l'accord des deux côtés : une politique de confiance sur le rôle du compte cible, plus une politique de ressource (ou d'identité) autorisant l'action. Un seul côté ne suffit jamais.",
          "L'évaluation suit des règles strictes. Un Deny explicite dans n'importe quelle politique applicable l'emporte sur tout Allow, partout — aucun contournement, aucune exception d'administrateur. Une limite d'autorisations fixe un maximum : les autorisations effectives sont l'intersection de la limite et des politiques d'identité, ce qui fait des limites l'outil adapté pour déléguer l'administration sans déléguer les joyaux de la couronne. Les politiques de contrôle des services jouent le même rôle un niveau au-dessus, comme garde-fous sur des comptes entiers ou des unités organisationnelles ; elles filtrent ce qui est possible mais n'accordent rien elles-mêmes.",
          "Les conditions affinent tout cela. Une seule clé de condition peut restreindre une action à une plage d'adresses IP source, exiger la MFA, ou limiter l'accès aux ressources portant une étiquette précise. L'examen adore la variante du point de terminaison VPC : une politique de compartiment qui refuse tout principal sauf les requêtes arrivant par un point de terminaison VPC nommé, appliquée avec la condition aws:sourceVpce — un accès S3 privé sans aucune surface publique."
        ],
        "heading": "Comment les autorisations sont réellement évaluées"
      },
      {
        "body": [
          "Le moindre privilège échoue en pratique pour une raison : les autorisations sont faciles à accorder et fastidieuses à réviser. L'examen attend de vous la connaissance des mécanismes qui rendent la révision faisable. Quand deux ingénieurs ont besoin d'autorisations identiques et fréquemment modifiées, vous ne clonez pas les politiques — vous placez les deux ingénieurs dans un groupe et gérez la politique une seule fois. Les groupes sont l'unité de l'accès humain partagé ; les rôles sont l'unité de l'accès temporaire et entre comptes.",
          "IAM Access Analyzer boucle la boucle en trouvant les autorisations inutilisées. Il analyse l'historique CloudTrail et produit des constats montrant quelles actions accordées n'ont jamais été exercées, afin de resserrer les politiques vers ce qui est réellement utilisé. Combiné aux limites d'autorisations pour les administrateurs délégués et aux SCP au niveau de l'organisation, voilà à quoi ressemble une architecture au moindre privilège en production : en couches, révisée, et se resserrant vers le nécessaire.",
          "Deux autorisations méritent une attention spéciale car elles sont faciles à mal juger. iam:PassRole n'accorde directement l'accès à rien — elle contrôle qui peut remettre un rôle à un service AWS, raison pour laquelle un utilisateur capable de passer un rôle surpuissant à EC2 peut en pratique escalader ses privilèges. Et les clés d'accès, là où elles existent encore, devraient être renouvelées selon un calendrier — mais la meilleure réponse, celle que l'examen récompense, est de les éliminer entièrement au profit des rôles."
        ],
        "heading": "Le moindre privilège comme pratique, pas comme slogan"
      }
    ],
    "overview": [
      "Toute architecture AWS repose sur l'identité. Avant qu'un seul paquet ne soit routé ou qu'un seul octet ne soit stocké, quelqu'un — une personne, une application, un pipeline de déploiement — doit prouver qui il est et ce qu'il a le droit de faire. IAM est ce gardien, et l'examen le traite comme le fondement de tout le domaine de la sécurité : environ un tiers de votre score repose sur la conception d'architectures sécurisées, et la plupart de ces questions commencent par une décision d'identité.",
      "Cette leçon couvre les briques IAM que l'examen attend de vous voir manier avec aisance : utilisateurs, groupes et rôles ; politiques d'identité et politiques de ressource ; la façon dont les refus explicites et les limites d'autorisations façonnent les autorisations effectives ; et les modèles modernes — identifiants de courte durée, fédération, Identity Center et garde-fous organisationnels — qui remplacent la vieille habitude de distribuer des clés d'accès."
    ]
  },
  "saa-network-security": {
    "cheatSheet": [
      [
        "Groupe de sécurité",
        "Avec état, Allow seulement, attaché aux ressources ; le trafic de retour est automatique."
      ],
      [
        "NACL",
        "Filtre de sous-réseau sans état ; règles numérotées évaluées de la plus basse à la plus haute ; prend en charge le Deny explicite."
      ],
      [
        "Ports éphémères",
        "Les NACL doivent autoriser explicitement le trafic de retour sur les ports hauts — elles sont sans état."
      ],
      [
        "Point de terminaison de passerelle",
        "Chemin privé par table de routage vers S3/DynamoDB ; pas de NAT, pas d'Internet."
      ],
      [
        "PrivateLink",
        "Point de terminaison d'interface exposant un service en privé dans votre VPC."
      ],
      [
        "aws:sourceVpce",
        "Condition de politique restreignant l'accès à un point de terminaison VPC précis."
      ],
      [
        "AWS WAF",
        "Pare-feu de couche 7 pour SQLi/XSS ; à attacher à ALB, CloudFront, API Gateway."
      ],
      [
        "Shield Standard",
        "Protection anti-DDoS de couche réseau gratuite et automatique pour tout le monde."
      ],
      [
        "Shield Advanced",
        "Payant : équipe d'intervention 24 h/24 et 7 j/7, télémétrie d'attaque, protection des coûts DDoS."
      ],
      [
        "S3 Block Public Access",
        "Écrasement au niveau du compte ou du compartiment bloquant toute exposition publique."
      ]
    ],
    "examples": [
      {
        "code": "sg-web  inbound: 443 from 0.0.0.0/0\nsg-app  inbound: 8080 from sg-web        <- la source est un groupe, pas une IP\nsg-db   inbound: 5432 from sg-app\n\nNACL (sous-réseau, sans état) : autoriser explicitement le trafic de retour 1024-65535",
        "explanation": "Référencer des groupes de sécurité garde les règles correctes à mesure que les instances entrent et sortent. Les groupes de sécurité sont avec état ; les NACL sont sans état et exigent des règles pour le trafic de retour.",
        "title": "Groupe de sécurité référençant un autre groupe"
      }
    ],
    "further_reading": [
      {
        "title": "Groupes de sécurité VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "title": "ACL réseau VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
      },
      {
        "title": "Guide du développeur AWS WAF",
        "url": "https://docs.aws.amazon.com/waf/latest/developerguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Les groupes de sécurité et les ACL réseau filtrent tous deux le trafic, et les confondre est l'un des pièges favoris de l'examen. Un groupe de sécurité est avec état et attaché aux ressources : il laisse entrer le trafic, et la réponse ressort automatiquement. Il ne parle qu'en Allow — il n'existe aucune règle de refus — et il évalue toutes les règles ensemble, si bien que la règle correspondante la plus permissive l'emporte. Quand un serveur web ne doit accepter HTTPS que depuis Internet, le groupe de sécurité porte une règle entrante pour le port 443 depuis 0.0.0.0/0 et rien d'autre.",
          "Une NACL est sans état et attachée au sous-réseau : chaque paquet est jugé isolément, en entrée et en sortie séparément, ce qui signifie que le trafic de retour a besoin de sa propre règle explicite — y compris les ports éphémères que les clients utilisent pour les réponses. Les règles sont numérotées et évaluées de la plus basse à la plus haute, la première correspondance décidant ; contrairement aux groupes de sécurité, les NACL prennent en charge le Deny explicite. Cela fait de la NACL l'outil adapté quand l'exigence dit « autorisation avec état plus refus explicite à la frontière du sous-réseau ».",
          "La défense en profondeur signifie utiliser les deux. Le groupe de sécurité exprime l'intention par charge de travail — cette base de données n'accepte le trafic que du groupe de sécurité du niveau applicatif, référencé par identifiant plutôt que par adresse — tandis que la NACL fournit un filet grossier au niveau du sous-réseau. Et quand une instance est compromise, le confinement réseau le plus rapide n'est pas un changement de règle de pare-feu : c'est échanger le groupe de sécurité de l'instance contre un groupe de quarantaine qui coupe instantanément sa connectivité."
        ],
        "heading": "Deux filtres, deux tempéraments"
      },
      {
        "body": [
          "Le trafic qui ne quitte jamais AWS ne peut pas être intercepté sur l'Internet public, et l'examen récompense les conceptions qui exploitent cela. Les instances dans des sous-réseaux privés atteignent S3 et DynamoDB via des points de terminaison de passerelle — une entrée de table de routage, pas une passerelle NAT, pas un saut par Internet. Pour les autres services AWS et pour les API privées, les points de terminaison d'interface (PrivateLink) placent une interface réseau élastique dans votre VPC, afin que les appels au service voyagent sur la dorsale AWS avec un nom DNS privé.",
          "La même logique s'étend à l'accès hybride. Les utilisateurs sur site atteignent un répartiteur de charge interne via VPN ou Direct Connect plutôt que par un point de terminaison public, et une entreprise qui inspecte centralement tout le trafic sortant de ses VPC construit un VPC d'inspection — typiquement précédé d'un Gateway Load Balancer enchaînant des flottes d'appliances — avec des VPC satellites routant leur sortie par lui. Centralisé, journalisé et cohérent.",
          "Une fonction Lambda placée dans un VPC perd son accès Internet par défaut, ce qui surprend les gens exactement une fois : pour appeler une API HTTPS tierce, il lui faut une route vers une passerelle NAT dans un sous-réseau public. Et l'accès S3 peut être clôturé à un seul VPC en combinant un point de terminaison de passerelle avec une politique de compartiment fondée sur la condition aws:sourceVpce — le même motif de condition qui sécurise l'accès privé entre services dans tout l'examen."
        ],
        "heading": "Garder le trafic hors d'Internet"
      },
      {
        "body": [
          "Ce qui ne peut pas être rendu privé doit être durci à la périphérie. AWS WAF est le pare-feu de couche 7 : il inspecte les requêtes HTTP à la recherche d'injections SQL, de scripts intersites et de motifs de robots, et il s'attache à l'Application Load Balancer, à CloudFront et à API Gateway. Ce n'est ni un service anti-DDoS ni un pare-feu réseau — c'est la couche application web, et l'examen vérifiera que vous le placez là.",
          "La protection anti-DDoS vient de Shield. Shield Standard est automatique et gratuit pour chaque client — une absorption aux couches réseau et transport que vous avez déjà. Shield Advanced est le niveau payant : équipe d'intervention jour et nuit, télémétrie d'attaque plus profonde, et protection des coûts contre le pic d'utilisation qu'une attaque provoque. Le jumelage canonique que l'examen demande — protection anti-DDoS plus pare-feu d'application web — est Shield Advanced devant WAF.",
          "Deux garde-fous supplémentaires complètent le tableau. S3 Block Public Access, activé au niveau du compte, écrase toute politique de compartiment ou ACL qui exposerait des données — le frein d'urgence contre la publicité accidentelle. Et pour la détection plutôt que la prévention, GuardDuty signale les clés d'accès exposées et l'activité API anormale tandis qu'IAM Access Analyzer fait remonter les accès entre comptes non voulus : les services qui vous disent que quelque chose a déjà mal tourné."
        ],
        "heading": "Protéger ce qui doit faire face au public"
      }
    ],
    "overview": [
      "Un VPC est un réseau privé que vous contrôlez entièrement, et la sécurité réseau sur AWS est la discipline qui consiste à décider, paquet par paquet, ce qui peut franchir ses frontières. L'examen la teste comme une défense en couches : aucun contrôle unique n'est digne de confiance à lui seul, et chaque niveau de l'architecture — périphérie, sous-réseau, instance — reçoit son propre filtrage.",
      "Cette leçon couvre les deux filtres de paquets et leurs différences, les options de connectivité privée qui gardent le trafic hors d'Internet, et les services de périphérie — WAF, Shield et GuardDuty — qui protègent ce qui doit faire face au public. Le fil conducteur est la défense en profondeur : des filtres avec et sans état, qui se recouvrent, afin qu'une seule erreur de configuration ne soit jamais toute l'histoire."
    ]
  },
  "saa-data-protection": {
    "cheatSheet": [
      [
        "Chiffrement par enveloppe",
        "La clé de données chiffre les données ; une clé KMS chiffre la clé de données."
      ],
      [
        "SSE-S3",
        "Clés AES-256 gérées par S3 ; le plus simple, aucun frais KMS."
      ],
      [
        "SSE-KMS",
        "Clés gérées par KMS avec piste d'audit et politiques de clé ; coût KMS par requête."
      ],
      [
        "SSE-C",
        "Vous fournissez la clé à chaque requête ; vous assumez son stockage et sa rotation."
      ],
      [
        "Politique de clé KMS",
        "Politique de ressource sur la clé ; chaque utilisation est journalisée dans CloudTrail."
      ],
      [
        "CloudHSM",
        "Stockage de clés matériel mono-locataire pour une conformité stricte."
      ],
      [
        "Secrets Manager",
        "Secrets chiffrés avec rotation automatique ; le foyer des identifiants de base de données."
      ],
      [
        "Parameter Store",
        "Magasin de configuration et de secrets moins cher ; à choisir quand la rotation est manuelle."
      ],
      [
        "ACM",
        "Certificats TLS publics gratuits avec renouvellement automatique ; terminer TLS à la périphérie."
      ],
      [
        "S3 Object Lock",
        "Immuabilité WORM ; le mode Conformité ne peut être raccourci par personne."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Effect\": \"Deny\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": [\"arn:aws:s3:::payroll\", \"arn:aws:s3:::payroll/*\"],\n  \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n}",
        "explanation": "Un Deny de politique de compartiment sur aws:SecureTransport=false rejette les requêtes HTTP en clair. Associez-le au chiffrement SSE-KMS par défaut pour les données au repos.",
        "title": "Imposer le chiffrement en transit sur S3"
      }
    ],
    "further_reading": [
      {
        "title": "Concepts AWS KMS",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
      },
      {
        "title": "Chiffrement des données S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "title": "Introduction à AWS Secrets Manager",
        "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
      }
    ],
    "learn": [
      {
        "body": [
          "AWS chiffre par enveloppe : une clé de données unique chiffre les données, et une clé KMS chiffre la clé de données. La clé de données chiffrée voyage avec les données ; la clé KMS ne quitte jamais KMS. Cette séparation rend la rotation et l'audit gérables — rechiffrer des pétaoctets n'est jamais nécessaire, car renouveler la clé KMS ne fait que réenvelopper les petites clés de données.",
          "Chaque clé KMS porte une politique de clé, qui est une politique de ressource : elle déclare qui peut utiliser et administrer la clé, et chaque utilisation est journalisée dans CloudTrail — qui l'a appelée, quand, d'où. Cette piste d'audit est la réponse de l'examen pour prouver l'usage des clés. Les clés gérées par le client peuvent activer la rotation annuelle automatique ; les clés gérées par AWS tournent selon leur propre calendrier. Quand la conformité exige des clés dans du matériel mono-locataire, la réponse est CloudHSM, et les charges exigeant une cryptographie validée FIPS 140-2 utilisent les points de terminaison KMS validés FIPS.",
          "Une règle opérationnelle compte plus que les autres : les clés KMS sont régionales. Les données répliquées entre régions ne restent déchiffrables que si une clé réplique y existe — les clés multi-régions existent précisément pour cela. Les conceptions de reprise après sinistre qui répliquent des données chiffrées par KMS sans planifier la réplication des clés échouent au pire moment possible."
        ],
        "heading": "Chiffrement par enveloppe et KMS"
      },
      {
        "body": [
          "S3 offre trois modes côté serveur, et l'examen teste directement le compromis. SSE-S3 utilise des clés AES-256 gérées par S3 : l'option la plus simple, aucune gestion de clés, aucun frais KMS par requête. SSE-KMS utilise des clés que vous contrôlez dans KMS : vous gagnez une piste d'audit de chaque déchiffrement, des politiques de clé granulaires et la possibilité de révoquer — au prix des frais d'API KMS et des quotas de requêtes. SSE-C vous laisse fournir votre propre clé à chaque requête : contrôle maximal, mais vous assumez le transport sécurisé, le stockage et la rotation de cette clé sans aide d'AWS.",
          "La posture par défaut s'est simplifiée : les nouveaux compartiments chiffrent automatiquement avec SSE-S3. Les exigences de conformité poussent vers SSE-KMS pour la piste d'audit, et vers SSE-C seulement quand un régulateur ou un contrat insiste pour que le fournisseur cloud ne détienne jamais la clé. Pour EBS, le chiffrement par défaut au niveau du compte supprime entièrement la décision ; une base RDS existante non chiffrée se corrige en la capturant, en copiant l'instantané avec le chiffrement activé, puis en restaurant — il n'existe aucun basculement sur place."
        ],
        "heading": "Choisir le chiffrement côté serveur pour S3"
      },
      {
        "body": [
          "Les identifiants de base de données appartiennent à Secrets Manager, pas au code, pas aux variables d'environnement, pas à un wiki. Secrets Manager les stocke chiffrés et — la fonction décisive — les renouvelle automatiquement selon un calendrier, y compris pour RDS. Systems Manager Parameter Store est l'alternative moins chère pour la configuration et les secrets qui tournent rarement ou manuellement ; l'examen le présente comme le choix soucieux des coûts quand la rotation automatique n'est pas requise.",
          "Les certificats TLS viennent d'ACM : certificats publics gratuits avec renouvellement automatique, attachés aux répartiteurs de charge, aux distributions CloudFront et à API Gateway. Terminez TLS à la périphérie — l'ALB ou CloudFront — plutôt que de laisser passer le trafic chiffré jusqu'à des instances sur lesquelles vous devrez ensuite gérer les certificats. Pour découvrir quelles données sensibles existent déjà, Macie applique l'apprentissage automatique aux compartiments S3 pour trouver les données personnelles à grande échelle.",
          "La résilience aux ransomwares est une conception de protection des données, pas seulement un plan de sauvegarde. Le versionnement S3 transforme les écrasements et suppressions en nouvelles versions plutôt qu'en destruction ; MFA Delete — activable seulement par le compte root — exige un jeton matériel pour supprimer définitivement des versions ; et S3 Object Lock en mode Conformité rend les objets immuables pendant la période de rétention, insupprimables par quiconque, y compris l'utilisateur root. Ensemble, ils signifient qu'un attaquant aux identifiants volés ne peut toujours pas détruire les données."
        ],
        "heading": "Secrets, certificats et survie aux ransomwares"
      }
    ],
    "overview": [
      "La protection des données sur AWS, c'est le chiffrement plus la gestion des clés plus la discipline opérationnelle autour des deux. L'examen ne vous demande pas de mettre en œuvre de la cryptographie ; il vous demande de choisir correctement entre les options managées — quel mode SSE, quel magasin de clés, quel magasin de secrets — et de savoir qui détient les clés et qui peut prouver qu'elles ont été utilisées correctement.",
      "Cette leçon couvre le chiffrement par enveloppe et KMS, les trois modes de chiffrement côté serveur de S3, l'endroit où vivent les secrets et les certificats, et les fonctions S3 qui protègent les données contre la suppression et les ransomwares. Le thème récurrent est le contrôle : AWS peut gérer la machinerie, mais c'est vous qui décidez de la frontière de confiance."
    ]
  },
  "saa-ha-compute": {
    "cheatSheet": [
      [
        "Base multi-AZ",
        "La production couvre 2 AZ ou plus ; les conceptions mono-AZ échouent au critère de résilience."
      ],
      [
        "ALB",
        "Répartiteur de couche 7 : routage par chemin/hôte pour les niveaux web HTTP(S)."
      ],
      [
        "NLB",
        "Répartiteur de couche 4 : IP statiques, latence ultra-faible, préserve l'IP source."
      ],
      [
        "GWLB",
        "Enchaîne des appliances virtuelles tierces (pare-feu, IDS) dans le trafic."
      ],
      [
        "Suivi de cible",
        "Politique ASG maintenant une métrique — par ex. les requêtes par cible — à une valeur fixée."
      ],
      [
        "Crochet de cycle de vie",
        "Met la croissance/réduction en pause pour des actions personnalisées de réchauffement ou de drainage."
      ],
      [
        "Délai de désinscription",
        "Laisse les requêtes en cours finir avant le retrait d'une cible."
      ],
      [
        "RDS Multi-AZ",
        "Secours synchrone avec basculement automatique ; ne prend aucune lecture."
      ],
      [
        "Réplica en lecture",
        "Copie asynchrone lisible pour la mise à l'échelle en lecture ; promouvable, pas automatique."
      ],
      [
        "Route 53 ARC",
        "Contrôles de préparation plus contrôles de routage pour un basculement discipliné."
      ]
    ],
    "examples": [
      {
        "code": "aws autoscaling create-auto-scaling-group \\\n  --auto-scaling-group-name web-asg \\\n  --launch-template LaunchTemplateName=web-lt \\\n  --min-size 2 --max-size 6 --desired-capacity 2 \\\n  --vpc-zone-identifier \"subnet-az1a,subnet-az1b\" \\\n  --target-group-arns arn:aws:elasticloadbalancing:...:targetgroup/web/abc \\\n  --health-check-type ELB --health-check-grace-period 120",
        "explanation": "Deux sous-réseaux dans des AZ différentes plus les contrôles de santé ELB signifient qu'une instance en panne ou la coupure d'une AZ entière est remplacée automatiquement.",
        "title": "Groupe Auto Scaling multi-AZ"
      }
    ],
    "further_reading": [
      {
        "title": "EC2 Auto Scaling — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
      },
      {
        "title": "Elastic Load Balancing — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
      },
      {
        "title": "Régions et zones de disponibilité",
        "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Le réseau résilient minimal viable couvre deux zones de disponibilité ; les VPC de production en couvrent couramment trois. Chaque niveau qui peut être multi-AZ devrait l'être : le calcul dans un groupe Auto Scaling entre zones, les données dans un magasin répliqué, et rien d'étatique piégé sur une seule instance. La question de résilience la plus brutale de l'examen — survivre à la panne d'une AZ sans intervention manuelle — reçoit cette forme comme réponse à chaque fois.",
          "L'état est l'ennemi de la mise à l'échelle horizontale. Une application web qui stocke les sessions sur le disque local casse dès que le répartiteur de charge envoie un utilisateur de retour vers une autre instance, donc les sessions déménagent vers ElastiCache ou DynamoDB et les instances deviennent interchangeables. Là où l'affinité est vraiment requise, elle se configure au répartiteur de charge comme persistance — un choix délibéré, pas un accident de disques locaux.",
          "Pour le niveau base de données, RDS Multi-AZ fournit un basculement automatique vers une instance de secours synchrone dans une autre zone ; la secours ne prend aucune lecture et n'existe que pour être promue. Les réplicas en lecture sont un outil différent : des copies asynchrones qui absorbent le trafic de lecture et peuvent être promues manuellement, y compris entre régions. L'examen teste la distinction sans relâche — basculement automatique signifie Multi-AZ, mise à l'échelle en lecture signifie réplicas — et pour Aurora, un point de terminaison lecteur répartit les lectures entre réplicas pendant que le cluster gère lui-même le basculement."
        ],
        "heading": "Concevoir pour la zone qui tombe"
      },
      {
        "body": [
          "Les répartiteurs de charge viennent en trois saveurs, choisies par couche. L'Application Load Balancer travaille à la couche 7 : routage par chemin et par hôte pour HTTP et HTTPS, le défaut pour les niveaux web. Le Network Load Balancer travaille à la couche 4 : adresses IP statiques, latence ultra-faible, préservation de l'IP source du client et des millions de requêtes par seconde — le choix pour les charges TCP et pour tout ce qui doit présenter une IP fixe. Le Gateway Load Balancer existe pour une tâche : enchaîner des appliances virtuelles tierces comme les pare-feu et la détection d'intrusion dans le chemin du trafic.",
          "Les groupes Auto Scaling gardent la flotte à la bonne taille et en bonne santé. Une politique de suivi de cible maintient une métrique à une valeur fixée — le nombre de requêtes par cible est l'exemple canonique — en grandissant sous charge et en rétrécissant au calme. Les contrôles de santé font le ménage : quand une instance échoue à ses contrôles, le groupe la termine et lance un remplacement sans qu'on le lui demande. Les crochets de cycle de vie mettent ces transitions en pause pour des actions personnalisées — réchauffer un cache au lancement, drainer les connexions à la terminaison.",
          "La réduction mérite le même soin que la croissance. Terminer une instance en pleine requête perd du travail, donc le délai de désinscription du répartiteur de charge laisse aux requêtes en cours le temps de finir avant le retrait de la cible. Et pour l'application héritée qui ne peut pas du tout évoluer, l'examen a encore une réponse : un groupe Auto Scaling avec minimum, maximum et capacité désirée tous à un, réparti entre zones — il ne peut pas grandir, mais il se rétablit tout seul."
        ],
        "heading": "Équilibrer et faire évoluer la flotte"
      },
      {
        "body": [
          "Route 53 est plus qu'un annuaire ; ses politiques de routage sont une machinerie de basculement. Le routage de basculement jumelle un enregistrement primaire avec un secondaire, basculant le trafic quand les contrôles de santé déclarent le primaire défaillant — la forme standard des conceptions multi-régions actif/passif. Le routage pondéré divise le trafic par proportion, ce qui en fait l'outil des déploiements bleu/vert et des versions canari. Le routage basé sur la latence envoie chaque utilisateur vers la région qui répond le plus vite.",
          "Les contrôles de santé sont les sens de ce système, et ils doivent surveiller ce que les utilisateurs vivent réellement : un contrôle contre le point de terminaison de l'application, pas seulement un ping de l'hôte. Les contrôles de santé de groupe cible et ceux de Route 53 servent des maîtres différents — les premiers décident si un répartiteur de charge envoie du trafic à une instance, les seconds si le DNS envoie du trafic à une région — et une conception résiliente utilise les deux.",
          "Pour un basculement discipliné à l'échelle de l'organisation, Route 53 Application Recovery Controller ajoute des contrôles de préparation — la vérification continue que l'environnement de reprise peut réellement prendre le relais — et des contrôles de routage, les interrupteurs faisant autorité que les opérateurs basculent pendant un événement. Le routage par géolocalisation répond selon l'emplacement de l'utilisateur pour la conformité et la localisation ; la géoproximité ajoute un bouton de biais pour orienter le trafic vers une région ou loin d'elle selon la distance."
        ],
        "heading": "Le DNS comme plan de contrôle"
      }
    ],
    "overview": [
      "Les architectures résilientes supposent la panne. Une zone de disponibilité aura tôt ou tard une mauvaise journée, et l'examen attend de vos conceptions qu'elles y survivent sans que personne soit alerté : le trafic se reroute, les instances défaillantes sont remplacées et la base de données bascule d'elle-même. Environ un quart de l'examen teste ce domaine, et presque chaque question est une variation sur un thème — aucun point de défaillance unique.",
      "Cette leçon couvre les trois piliers du calcul hautement disponible : répartir le travail entre zones, l'équilibrer et le faire évoluer automatiquement, et contourner les pannes avec le DNS. Les détails comptent — ALB contre NLB, Multi-AZ contre réplica en lecture, suivi de cible contre mise à l'échelle par étapes — car l'examen distingue les conceptions par exactement ces choix."
    ]
  },
  "saa-decoupling": {
    "cheatSheet": [
      [
        "SQS standard",
        "Au moins une fois, ordre au mieux, débit presque illimité."
      ],
      [
        "SQS FIFO",
        "Exactement une fois, ordonné par groupe de messages ; débit moindre."
      ],
      [
        "Délai de visibilité",
        "Combien de temps un message reçu se cache ; doit dépasser le temps de traitement."
      ],
      [
        "File de lettres mortes",
        "Isole les messages en échec répété ; à renvoyer après correction."
      ],
      [
        "SNS",
        "Diffusion pub/sub : un message poussé vers de nombreux abonnés."
      ],
      [
        "Motif de diffusion",
        "Sujet SNS alimentant une file SQS par équipe consommatrice."
      ],
      [
        "Step Functions",
        "Orchestre des flux séquentiels avec réessais et approbation humaine."
      ],
      [
        "EventBridge",
        "Bus d'événements avec règles selon le contenu, registre de schémas, sources SaaS."
      ],
      [
        "Idempotence",
        "Sûr à traiter deux fois ; requis car les files livrent au moins une fois."
      ],
      [
        "Kinesis Data Streams",
        "Flux ordonnés et rejouables ; à choisir plutôt que SQS à l'échelle du streaming."
      ]
    ],
    "examples": [
      {
        "code": "aws sqs create-queue --queue-name orders-dlq\naws sqs create-queue --queue-name orders --attributes '{\n  \"VisibilityTimeout\": \"60\",\n  \"RedrivePolicy\": \"{\\\"deadLetterTargetArn\\\":\\\"arn:aws:sqs:us-east-1:111122223333:orders-dlq\\\",\\\"maxReceiveCount\\\":\\\"5\\\"}\"\n}'",
        "explanation": "La file absorbe les pointes afin que le niveau web et les travailleurs évoluent indépendamment. Après cinq réceptions en échec, un message empoisonné passe dans la DLQ au lieu de bloquer le traitement.",
        "title": "File SQS avec file de lettres mortes"
      }
    ],
    "further_reading": [
      {
        "title": "Guide du développeur Amazon SQS",
        "url": "https://docs.aws.amazon.com/sqs/latest/dg/welcome.html"
      },
      {
        "title": "Guide du développeur Amazon SNS",
        "url": "https://docs.aws.amazon.com/sns/latest/dg/welcome.html"
      },
      {
        "title": "Amazon EventBridge — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"
      }
    ],
    "learn": [
      {
        "body": [
          "SQS est un tampon en mode tirage entre producteurs et consommateurs. Quand un niveau web connaît une pointe et que le backend ne suit pas, les messages attendent dans la file au lieu de submerger les travailleurs ; quand une API en aval vous limite en débit, la file cadence le travail à un rythme qu'elle peut accepter. Les consommateurs sondent, traitent et suppriment — et si le traitement échoue, le message redevient simplement visible pour une autre tentative.",
          "Deux types de files servent deux contrats. Les files standard offrent une livraison au moins une fois, un ordre au mieux et un débit presque illimité — le défaut pour le travail découplé. Les files FIFO offrent un traitement exactement une fois et un ordre strict au sein d'un groupe de messages, à débit moindre : le choix quand les messages doivent être traités dans l'ordre exact par client, avec l'identifiant client comme groupe de messages. La rétention s'étend à 14 jours, et le sondage long — attendre les messages plutôt que revenir vide — réduit à la fois le coût et la latence par rapport au sondage court.",
          "SNS est la forme complémentaire : publication/abonnement en mode poussée. Un message publié sur un sujet se diffuse à chaque abonné — files SQS, fonctions Lambda, points de terminaison courriel — simultanément. Le motif canonique de diffusion en éventail est un sujet SNS alimentant une file SQS par consommateur, afin que l'inventaire, la facturation et l'expédition traitent chacun le même événement de commande à leur rythme, dans leur file, avec leurs réessais."
        ],
        "heading": "Les files absorbent, les sujets diffusent"
      },
      {
        "body": [
          "Chaque file reçoit tôt ou tard un message qu'aucun consommateur ne peut traiter — des données mal formées, une pilule empoisonnée qui plante chaque travailleur qui la touche. Sans protection, ce message tourne pour toujours, consommant de la capacité. La file de lettres mortes est le pavillon d'isolement : après un nombre configuré de réceptions en échec, le message est mis de côté pour inspection, et une fois le bogue corrigé, il peut être renvoyé dans la file principale.",
          "Parce que les files standard livrent au moins une fois, les doublons sont un fait de la vie : un consommateur peut planter après le traitement mais avant la suppression, et le message revient. Les consommateurs doivent donc être idempotents — traiter le même message deux fois produit le même résultat qu'une fois. Les clés de déduplication, les écritures conditionnelles et les boîtes d'envoi transactionnelles sont la mise en œuvre ; l'examen teste le principe, qui est que les réessais ne sont sûrs que lorsque la répétition est inoffensive.",
          "Le délai de visibilité est le mécanisme qui fait fonctionner tout cela. Quand un consommateur reçoit un message, il devient invisible aux autres consommateurs pendant la période du délai — assez longtemps pour finir le traitement. Réglez-le trop court et le message d'un consommateur lent réapparaît en plein traitement, créant des doublons ; réglez-le généreusement par rapport au temps de traitement réel et le système reste calme."
        ],
        "heading": "Pilules empoisonnées et idempotence"
      },
      {
        "body": [
          "Certains flux ne sont pas une file mais une séquence : étape un, puis étape deux, avec réessais, branchements et parfois une approbation humaine au milieu. Step Functions orchestre ceux-ci — des machines à états qui coordonnent fonctions Lambda et services, réessaient les étapes en échec avec temporisation et se mettent en pause pour une saisie humaine via des rappels. Une saga entre microservices, où chaque étape exige une action compensatrice en cas d'échec, est le cas d'école.",
          "EventBridge est le bus d'événements des systèmes faiblement couplés : les producteurs émettent des événements, des règles les routent vers des cibles selon le contenu, et un registre de schémas garde tout le monde honnête sur la forme. Choisissez-le plutôt que SNS quand la logique de routage compte — événements filtrés par type, transformés en route ou provenant d'applications SaaS — et gardez SNS pour la diffusion simple. EventBridge Scheduler, le successeur des règles CloudWatch planifiées, déclenche des planifications ponctuelles ou récurrentes sans faire tourner aucune infrastructure.",
          "Deux motifs d'intégration relient la boîte à outils. Quand Lambda étrangle sous une rafale de téléversements S3, insérer une file SQS entre la notification d'événement S3 et la fonction absorbe la pointe — les données attendent au lieu d'être perdues. Et quand la charge est un vrai flux — ordonné, rejouable, consommé par de nombreuses applications analytiques à grande échelle — Kinesis Data Streams remplace la file par un journal fragmenté et rejouable. Les files portent des messages discrets ; les flux portent un historique ordonné."
        ],
        "heading": "Orchestration et événements"
      }
    ],
    "overview": [
      "Les architectures étroitement couplées tombent ensemble : un composant lent refoule dans le suivant jusqu'à ce que tout le système cale. Les architectures découplées tombent séparément — une file absorbe la pointe, un message en échec est isolé et réessayé, et chaque niveau évolue à son propre rythme. C'est le cœur du domaine de la résilience, et l'examen y revient constamment.",
      "Cette leçon couvre la boîte à outils du découplage : les files SQS qui tamponnent, les sujets SNS qui diffusent, EventBridge pour le routage événementiel et Step Functions pour les flux orchestrés. La compétence testée est la sélection — savoir quel service convient à quelle forme de problème — et les modes de défaillance que chacun existe pour contenir."
    ]
  },
  "saa-backup-dr": {
    "cheatSheet": [
      [
        "RTO / RPO",
        "Combien de temps la reprise peut prendre / combien de perte de données est tolérable."
      ],
      [
        "Sauvegarde et restauration",
        "Reprise la moins chère ; la plus lente — reconstruire depuis les sauvegardes en cas de panne."
      ],
      [
        "Veilleuse",
        "Cœur minimal au ralenti dans la région de reprise ; monter en charge au basculement."
      ],
      [
        "Veille chaude",
        "Copie vivante réduite ; bascule plus rapide que la veilleuse."
      ],
      [
        "Multi-site actif/actif",
        "Pleine capacité dans 2 régions ou plus ; reprise la plus rapide, coût le plus élevé."
      ],
      [
        "AWS Backup",
        "Politiques de sauvegarde centralisées entre EC2, RDS, EFS, DynamoDB."
      ],
      [
        "Vault Lock",
        "Verrou de conformité WORM ; les sauvegardes survivent même aux administrateurs compromis."
      ],
      [
        "Aurora Global Database",
        "Clusters entre régions, retard de réplication typiquement inférieur à la seconde."
      ],
      [
        "Sauvegarde automatique RDS",
        "Reprise à un instant donné ; conservée jusqu'à 35 jours."
      ],
      [
        "Instantané contre AMI",
        "Instantané = copie de disque. AMI = image lançable (instantanés + métadonnées de démarrage)."
      ]
    ],
    "examples": [
      {
        "code": "Stratégie          RTO          RPO          Coût\n-----------------  -----------  -----------  ------\nSauvegarde+restaur. heures       heures       $\nVeilleuse          dizaines min minutes      $$\nVeille chaude      minutes      secondes     $$$\nMulti-site actif   quasi nul    quasi nul    $$$$\n\nExigence : RTO 30 min, RPO 5 min  -> veilleuse ou veille chaude",
        "explanation": "Partez du RTO et du RPO métier et choisissez la stratégie la moins chère qui respecte les deux.",
        "title": "Choisir une stratégie de reprise depuis le RTO/RPO"
      }
    ],
    "further_reading": [
      {
        "title": "Guide du développeur AWS Backup",
        "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
      },
      {
        "title": "Reprise après sinistre des charges sur AWS",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
      },
      {
        "title": "Réplication S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Le RTO — objectif de temps de reprise — est le temps que l'entreprise peut attendre le retour du système. Le RPO — objectif de point de reprise — est la perte de données tolérable, mesurée comme l'âge de la sauvegarde restaurable la plus récente. Un RPO de quelques secondes exige une réplication continue ; un RPO de 24 heures est satisfait par des sauvegardes nocturnes. Chaque question de reprise de l'examen se répond en assortissant le coût et le profil de reprise de la stratégie à ces deux nombres.",
          "Les quatre stratégies forment une échelle. La sauvegarde et restauration est la moins chère et la plus lente : les données sont sauvegardées, l'infrastructure est reconstruite de zéro en cas de panne — très bien pour les environnements de développement et les charges tolérantes. La veilleuse garde un cœur minimal en marche dans la région de reprise — la base de données qui réplique, les services essentiels au ralenti — et monte à pleine capacité au basculement. La veille chaude fait tourner une copie réduite mais pleinement fonctionnelle, basculant plus vite. Le multi-site actif/actif sert le trafic depuis deux régions ou plus en continu : la reprise la plus rapide et la facture la plus élevée.",
          "Le piège classique de l'examen est de recommander l'actif/actif pour une charge dont le RTO tolère des heures. L'optimisation des coûts s'applique aussi à la résilience : achetez la vitesse de reprise que le cas d'affaires exige, et pas une minute plus vite."
        ],
        "heading": "RTO, RPO et le spectre des stratégies"
      },
      {
        "body": [
          "AWS Backup est le plan de contrôle centralisé : un seul endroit pour définir politiques, planifications et rétention de sauvegarde entre EC2, RDS, EFS et DynamoDB, au lieu de scripts par service qui dérivent. Pour la résistance aux ransomwares, Vault Lock met les sauvegardes en mode conformité WORM — immuables pendant la période de rétention, insupprimables même par un compte administrateur compromis. La règle 3-2-1 se traduit proprement : S3 versionné comme deuxième copie, la réplication entre régions comme troisième hors site, les sauvegardes verrouillées en coffre comme dernier recours immuable.",
          "RDS offre deux formes de sauvegarde aux tâches différentes. Les sauvegardes automatiques donnent une reprise à un instant donné dans la fenêtre de rétention — jusqu'à 35 jours — et disparaissent avec l'instance. Les instantanés manuels persistent jusqu'à suppression, sont l'unité de copie entre régions et servent à ensemencer de nouveaux environnements. Les instantanés EBS fonctionnent pareil : incrémentaux, stockés dans S3, copiés entre régions pour la reprise.",
          "Sachez la différence entre un instantané et une AMI, car l'examen la demande. Un instantané est une copie d'un disque à un instant donné. Une AMI est une image lançable — des instantanés plus les métadonnées décrivant comment les démarrer. Pour une reprise d'instance rapide, gardez les AMI à jour avec des pipelines EC2 Image Builder qui reconstruisent les images dorées selon un calendrier, afin que le basculement lance le logiciel d'aujourd'hui, pas celui du trimestre dernier."
        ],
        "heading": "Des sauvegardes qui survivent au pire jour"
      },
      {
        "body": [
          "La réplication des données fixe le plancher du RPO. La réplication S3 entre régions copie les objets — y compris, avec la bonne configuration, les objets existants et les marqueurs de suppression — vers une deuxième région, soutenant la reprise des sites statiques et des lacs de données. Pour les données relationnelles avec un RPO de quelques secondes, Aurora Global Database maintient des clusters entre régions avec un retard de réplication typiquement inférieur à la seconde et un basculement managé mesuré en secondes, pas en heures.",
          "Le basculement du trafic est la tâche de Route 53 : des contrôles de santé contre de vrais points de terminaison applicatifs pilotent le routage de basculement vers la région de reprise, ou les contrôles de routage d'Application Recovery Controller basculent le trafic sous commandement d'opérateur. Le runbook est la moitié humaine du système — il nomme qui décide, la séquence exacte des étapes, comment vérifier chacune et les critères de retour arrière — et il est testé, pas rangé.",
          "Tester sans impacter la production est une exigence de conception, pas un luxe. Basculez vers des environnements isolés, organisez des journées de jeu contre la région de reprise et utilisez les contrôles de préparation ARC pour vérifier continuellement que l'environnement de reprise pourrait prendre le relais aujourd'hui. Un plan de reprise non testé est une hypothèse ; l'examen traite la répétition comme partie de l'architecture."
        ],
        "heading": "Mécanique de basculement et répétition"
      }
    ],
    "overview": [
      "Chaque décision de reprise après sinistre est une négociation entre deux nombres : combien de temps vous pouvez être à l'arrêt, et combien de données vous pouvez vous permettre de perdre. L'examen cadre tout le paysage de la sauvegarde et de la reprise par le RTO et le RPO, et la conception gagnante est la moins chère qui respecte encore les deux — pas la plus élaborée que vous puissiez dessiner.",
      "Cette leçon couvre les quatre stratégies de reprise par ordre de coût, la machinerie de sauvegarde qui les rend réelles, et la discipline opérationnelle — tests, runbooks, répétition — qui sépare un plan d'un espoir. La reprise est un système que vous exploitez, pas un document que vous classez."
    ]
  },
  "saa-storage": {
    "cheatSheet": [
      [
        "EBS",
        "Stockage bloc persistant pour une instance dans une AZ."
      ],
      [
        "Stockage d'instance",
        "Disques attachés éphémères ; les plus rapides, mais les données meurent avec l'hôte."
      ],
      [
        "gp3",
        "SSD polyvalent ; IOPS et débit réglés indépendamment de la taille."
      ],
      [
        "io2",
        "SSD à IOPS provisionnées pour bases sensibles à la latence (jusqu'à 64 000 IOPS)."
      ],
      [
        "EFS",
        "Système de fichiers POSIX partagé entre AZ ; niveau IA pour fichiers froids."
      ],
      [
        "FSx",
        "Systèmes de fichiers managés : Windows (SMB), Lustre (HPC), ONTAP, OpenZFS."
      ],
      [
        "S3",
        "Stockage objet à forte cohérence ; le défaut du lac de données."
      ],
      [
        "EBS Multi-Attach",
        "Partager des volumes io1/io2 entre instances ; pour systèmes de fichiers en cluster seulement."
      ],
      [
        "Téléversement en plusieurs parties",
        "Téléversements parallèles et reprenables pour les grands objets."
      ],
      [
        "AWS Snowball",
        "Appareil de transfert massif hors ligne pour des dizaines de téraoctets."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Rules\": [{\n    \"ID\": \"logs-tiering\",\n    \"Filter\": { \"Prefix\": \"logs/\" },\n    \"Status\": \"Enabled\",\n    \"Transitions\": [\n      { \"Days\": 30,  \"StorageClass\": \"STANDARD_IA\" },\n      { \"Days\": 90,  \"StorageClass\": \"GLACIER\" }\n    ],\n    \"Expiration\": { \"Days\": 365 }\n  }]\n}",
        "explanation": "Les journaux sont lus souvent au début et rarement ensuite. Les règles de cycle de vie les déplacent automatiquement vers des classes moins chères et les suppriment quand la rétention se termine.",
        "title": "Règle de cycle de vie S3"
      }
    ],
    "further_reading": [
      {
        "title": "Guide de l'utilisateur Amazon S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
      },
      {
        "title": "Volumes Amazon EBS",
        "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html"
      },
      {
        "title": "Amazon EFS — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "EBS est un stockage bloc attaché par le réseau pour une seule instance dans une seule zone de disponibilité : le disque dur virtuel derrière EC2. Les volumes persistent indépendamment de l'instance, raison pour laquelle les bases de données et les applications étatiques y vivent. Dans EBS, gp3 est le défaut polyvalent — 3 000 IOPS de base avec débit et IOPS réglables indépendamment de la taille — tandis qu'io2 sert les bases sensibles à la latence exigeant jusqu'à 64 000 IOPS provisionnées. Le stockage d'instance est la forme opposée : des disques physiquement attachés et éphémères, rapides et gratuits mais qui perdent tout à l'arrêt ou à la terminaison — espace temporaire, caches, rien que vous ne puissiez reconstruire.",
          "EFS est l'option fichier partagée : un système de fichiers POSIX que des centaines d'instances montent simultanément entre zones de disponibilité, verrouillage de fichiers intact — la réponse pour le cluster CMS ou les cent serveurs web partageant des téléversements. La gestion du cycle de vie Accès peu fréquent déplace automatiquement les fichiers froids vers un niveau moins cher. Quand la charge exige des partages SMB Windows, c'est FSx for Windows File Server ; quand elle exige un débit brut pour une ferme de rendu ou du temporaire HPC, FSx for Lustre ; ONTAP et OpenZFS couvrent les formes fichier d'entreprise restantes.",
          "S3 est le stockage objet : plat, effectivement illimité, avec une forte cohérence lecture-après-écriture pour toutes les opérations. C'est le foyer du lac de données — Athena, EMR et Redshift Spectrum l'interrogent sur place — et le niveau durable vers lequel tout le reste archive. Les questions de sélection de stockage de l'examen se décident habituellement ici : POSIX partagé signifie EFS, SMB signifie FSx Windows, l'analytique sur un lac signifie S3, le disque d'une seule instance signifie EBS."
        ],
        "heading": "Trois formes de stockage"
      },
      {
        "body": [
          "Les volumes EBS s'attachent à une instance — à une exception près. Multi-Attach laisse les volumes io1 et io2 s'attacher à plusieurs instances dans la même AZ, ce qui permet aux systèmes de fichiers en cluster et aux clusters de bases étroitement couplés de partager du stockage bloc. C'est une fonction de spécialiste pour logiciels de spécialiste ; y recourir pour du partage ordinaire est une odeur de conception, et l'examen offrira EFS comme alternative correcte.",
          "Les instantanés EBS sont le mécanisme de copie : des copies incrémentales à un instant donné stockées dans S3, si bien que seuls les blocs modifiés sont facturés après le premier. Ils sont l'unité de sauvegarde, de reprise entre régions pour les instances étatiques et de migration de volume. Une AMI s'appuie sur eux — des instantanés plus les métadonnées de lancement qui transforment une copie de disque en image démarrable — raison pour laquelle les pipelines d'images dorées capturent, enregistrent et testent selon un calendrier.",
          "S3 a ses propres outils de sélection pour sortir les données sélectivement. S3 Select filtre et récupère un sous-ensemble des données d'un objet sans tout télécharger — idéal pour tirer quelques colonnes d'un grand CSV. Athena est l'instrument plus lourd : du SQL entre de nombreux objets et préfixes. La règle empirique est la portée : un objet, S3 Select ; un jeu de données, Athena."
        ],
        "heading": "Partager des disques et les copier"
      },
      {
        "body": [
          "Les grands téléversements depuis un seul hôte passent par le téléversement en plusieurs parties : l'objet est divisé, les parties se téléversent en parallèle et le transfert est reprenable — les téléversements interrompus reprennent où ils s'étaient arrêtés plutôt que de recommencer. Pour les clients loin de la région du compartiment, Transfer Acceleration route les téléversements par le point de présence CloudFront le plus proche sur la dorsale AWS, ce qui bat l'Internet public à travers les océans.",
          "Les architectures hybrides relient le stockage sur site avec Storage Gateway : des modes passerelle fichier, volume et bande qui présentent des interfaces familières localement tout en étageant vers S3 en coulisses. C'est la réponse pour la charge qui ne peut pas encore déménager mais doit cesser de croître sur site. Et pour la migration de 50 To sur un lien contraint, la réponse de l'examen est hors ligne : un appareil Snowball expédie les données physiquement, car aucun protocole astucieux ne bat un camion plein de disques quand la bande passante est la contrainte.",
          "S3 Object Lambda ajoute une dernière torsion : transformer les données à la récupération. Au lieu de stocker une copie expurgée, une copie miniature et une copie complète, stockez un objet et laissez Object Lambda dériver les variantes à mesure qu'elles sont demandées — moins de duplication, une source de vérité, des transformations appliquées à la lecture."
        ],
        "heading": "Déplacer des données vite et à grande échelle"
      }
    ],
    "overview": [
      "Les questions de stockage récompensent un modèle mental simple : le stockage bloc, fichier et objet résolvent des problèmes différents, et l'examen teste si vous pouvez assortir la charge à la forme. Une base de données veut du bloc. Cent serveurs web partageant des téléversements veulent du fichier. Un lac de données interrogé par Athena veut de l'objet. Trouvez la bonne forme et le choix du service suit habituellement.",
      "Cette leçon cartographie le portefeuille de stockage — EBS et stockage d'instance, EFS et FSx, S3 — et les outils de déplacement de données qui font entrer et sortir les octets à grande vitesse. Le fil conducteur est l'adéquation au but : chaque service a une charge pour laquelle il a été construit et plusieurs qu'il tolère à peine."
    ]
  },
  "saa-databases": {
    "cheatSheet": [
      [
        "RDS",
        "Moteurs relationnels managés ; AWS gère correctifs, sauvegardes, mécanique de basculement."
      ],
      [
        "Aurora",
        "Relationnel natif du cloud : basculement plus rapide, stockage qui grandit seul, clusters globaux."
      ],
      [
        "Réplica en lecture",
        "Copie asynchrone lisible pour l'échelle en lecture ; promouvable, pas de basculement automatique."
      ],
      [
        "DynamoDB",
        "NoSQL serverless ; millisecondes à un chiffre à toute échelle ; la conception de la clé de partition est la discipline."
      ],
      [
        "Partition chaude",
        "Clé à faible cardinalité entonnant le trafic ; corriger avec des clés à plus haute cardinalité."
      ],
      [
        "DAX",
        "Cache mémoire en microsecondes dédié à DynamoDB."
      ],
      [
        "ElastiCache Redis",
        "Structures riches (ensembles triés, pub/sub) avec options de persistance."
      ],
      [
        "ElastiCache Memcached",
        "Cache multithread simple ; pas de réplication, pas de persistance."
      ],
      [
        "RDS Proxy",
        "Mutualisation de connexions qui protège RDS des tempêtes de connexions Lambda."
      ],
      [
        "AWS DMS",
        "Migration à arrêt minimal via chargement complet plus capture continue des changements."
      ]
    ],
    "examples": [
      {
        "code": "                 Multi-AZ (instance)     Réplica en lecture\n---------------  ----------------------  --------------------------\nBut              haute disponibilité     échelle en lecture\nRéplication      synchrone               asynchrone\nSert des lectures ? non (secours)        oui\nBasculement      automatique, même point promotion manuelle\nEntre régions ?  non                     oui",
        "explanation": "Multi-AZ protège contre la panne d'une AZ ; les réplicas en lecture déchargent les lectures. Beaucoup de bases de production utilisent les deux.",
        "title": "Multi-AZ contre réplica en lecture"
      }
    ],
    "further_reading": [
      {
        "title": "Guide de l'utilisateur Amazon RDS",
        "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
      },
      {
        "title": "Guide du développeur DynamoDB — Introduction",
        "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
      },
      {
        "title": "ElastiCache pour Redis — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "RDS est un service de base de données relationnelle managée au sens direct : vous gardez votre moteur — PostgreSQL, MySQL, MariaDB, Oracle, SQL Server — et AWS gère les correctifs, les sauvegardes et la mécanique de basculement. Choisissez-le quand la charge est relationnelle mais ordinaire : débit modéré, besoins de disponibilité standard et un budget qui apprécie le prix moindre de RDS. Aurora est le frère natif du cloud : même compatibilité filaire avec PostgreSQL et MySQL, mais une couche de stockage distribuée qui offre un débit supérieur, un basculement plus rapide et un stockage qui grandit automatiquement.",
          "Mettre les lectures à l'échelle et survivre aux pannes sont des mécanismes séparés. Les réplicas en lecture sont des copies asynchrones qui absorbent le trafic de lecture — y compris entre régions — et peuvent être promues primaires autonomes ; ils ne fournissent pas de basculement automatique. La secours Multi-AZ est le mécanisme de basculement : une copie synchrone dans une autre zone qui prend le relais automatiquement mais ne sert aucune lecture. Aurora unifie davantage : un point de terminaison lecteur Aurora répartit les lectures entre réplicas pendant que le cluster gère le basculement en interne.",
          "Deux fonctions résolvent des douleurs précises que l'examen aime sonder. Aurora Serverless v2 fait évoluer la capacité en unités fines pour les charges variables ou imprévisibles — payez les ACU que vous utilisez, pas l'instance que vous avez dimensionnée. RDS Proxy se place entre les flottes d'applications et la base comme mutualisateur de connexions : des milliers d'invocations Lambda partagent un petit bassin de connexions à la base au lieu de submerger le moteur d'une tempête de connexions, exactement le mode de défaillance que les applications serverless rencontrent à grande échelle."
        ],
        "heading": "Relationnel : RDS et Aurora"
      },
      {
        "body": [
          "DynamoDB est la réponse NoSQL serverless pour l'accès clé-valeur à toute échelle : lectures et écritures en millisecondes à un chiffre, schéma flexible, débit qui évolue sans serveurs. La discipline de conception est la clé de partition — les clés à haute cardinalité répartissent la charge uniformément, tandis qu'une clé à faible cardinalité entonne le trafic dans une partition chaude qui étrangle. La facturation suit le motif d'accès : capacité provisionnée avec mise à l'échelle automatique pour les charges prévisibles, à la demande pour le trafic en pointes ou inconnu ; les tables globales répliquent entre régions pour les applications actif-actif.",
          "Les couches de cache se placent devant la base, pas à côté. DAX est le cache mémoire dédié de DynamoDB, ramenant les lectures aux microsecondes pour les clés les plus chaudes. ElastiCache est le cache général : choisissez Redis pour les structures de données riches — ensembles triés alimentant les classements, canaux pub/sub, options de persistance — et Memcached pour un cache clé-valeur simple et multithread sans besoin de réplication ni de persistance.",
          "Les moteurs restants possèdent chacun un motif. Neptune traverse les relations en millisecondes pour la détection de fraude et les graphes de recommandation. DocumentDB sert les charges documentaires compatibles MongoDB. Timestream est construit pour la télémétrie en séries temporelles. Redshift est l'entrepôt OLAP de pétaoctets pour les jointures analytiques complexes. La formulation de l'examen est l'indice : traversées de graphes en millisecondes signifient Neptune, jointures de pétaoctets signifient Redshift, lectures en millisecondes à schéma flexible signifient DynamoDB."
        ],
        "heading": "Moteurs spécialisés"
      },
      {
        "body": [
          "Déplacer une base de production est une migration, pas une copie, et l'examen se soucie de l'arrêt. AWS Database Migration Service effectue le chargement complet des données existantes puis réplique continuellement les changements — la capture de données modifiées — afin que la fenêtre de bascule rétrécisse à quelques minutes : la réponse classique pour migrer Oracle vers Aurora PostgreSQL sans coupure prolongée. L'outil de conversion de schéma gère la moitié hétérogène, traduisant les schémas et signalant les constructions qui exigent une attention humaine.",
          "La décision RDS contre DynamoDB mérite son propre cadrage car elle revient dans tout l'examen. Choisissez RDS quand la charge exige le modèle relationnel : jointures complexes, SQL ad hoc, transactions entre entités et un schéma que l'entreprise comprend déjà. Choisissez DynamoDB quand le motif d'accès est fondé sur les clés à grande échelle : formes de requêtes connues, latence en millisecondes à un chiffre, schéma flexible et trafic qui exigerait un refragmentation constante sur un moteur relationnel.",
          "Une dernière note opérationnelle : chiffrez la base, et planifiez-le tôt. Une instance RDS existante non chiffrée ne peut pas basculer sur place — le chemin est instantané, copie de l'instantané avec chiffrement activé, restauration — raison de plus pour que les nouvelles bases démarrent chiffrées par défaut et le restent."
        ],
        "heading": "Migration avec un minimum d'arrêt"
      }
    ],
    "overview": [
      "La sélection de base de données est le test le plus pur du jugement architectural à l'examen : une douzaine de moteurs managés, chacun avec une charge qu'il domine et plusieurs qu'il survit à peine. Les questions décrivent des motifs d'accès — recherches par clé en millisecondes à échelle planétaire, jointures de pétaoctets, traversées de graphes — et la réponse correcte est le moteur construit pour ce motif.",
      "Cette leçon couvre le cœur relationnel (RDS et Aurora), les moteurs spécialisés (DynamoDB, ElastiCache, Neptune, Redshift et les autres) et la migration avec un minimum d'arrêt. Le cadre de décision est constant partout : assortir d'abord le modèle de données et le motif d'accès, et laisser le coût et l'exploitation suivre."
    ]
  },
  "saa-caching-cdn": {
    "cheatSheet": [
      [
        "CloudFront",
        "CDN mondial mettant en cache aux points de présence pour une diffusion à faible latence."
      ],
      [
        "Origin Access Control",
        "Permet à CloudFront de servir en sécurité du contenu S3 privé."
      ],
      [
        "URL/cookies signés",
        "Jetons d'accès à durée limitée pour le contenu CloudFront privé."
      ],
      [
        "CloudFront Functions",
        "Code léger en périphérie sur la requête/réponse du visiteur."
      ],
      [
        "Lambda@Edge",
        "Lambda complet à davantage de déclencheurs en périphérie ; plus lourd que CF Functions."
      ],
      [
        "Global Accelerator",
        "IP anycast statiques pour TCP/UDP ; routage vers le point optimal hors Internet."
      ],
      [
        "Cache-aside",
        "L'application consulte le cache, retombe sur la base, remplit en cas d'absence ; idéal en forte lecture."
      ],
      [
        "ElastiCache Redis",
        "Structures riches (ensembles triés, pub/sub) avec options de persistance."
      ],
      [
        "ElastiCache Memcached",
        "Cache simple multithread ; ni réplication ni persistance."
      ],
      [
        "Classes de prix",
        "Restreignent les points de présence CloudFront pour réduire le coût pour les publics régionaux."
      ]
    ],
    "examples": [
      {
        "code": "def get_product(pid):\n    key = f'product:{pid}'\n    cached = redis.get(key)\n    if cached:\n        return json.loads(cached)          # succès du cache\n    row = db.query('SELECT * FROM products WHERE id=%s', (pid,))\n    redis.setex(key, 300, json.dumps(row))  # cache 5 min\n    return row",
        "explanation": "L'application consulte d'abord le cache et le remplit en cas d'absence. Le TTL borne la péremption des données ; les écritures doivent supprimer ou mettre à jour la clé.",
        "title": "Cache-aside avec ElastiCache"
      }
    ],
    "further_reading": [
      {
        "title": "Guide du développeur CloudFront — Introduction",
        "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
      },
      {
        "title": "ElastiCache pour Redis — Qu'est-ce que c'est ?",
        "url": "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html"
      },
      {
        "title": "Cache d'API Gateway",
        "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-caching.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudFront est le réseau de diffusion de contenu : un maillage mondial de points de présence en périphérie qui mettent les réponses en cache près des visiteurs, pour qu'un utilisateur à Sydney n'attende pas une origine en Virginie. Il sert les actifs statiques par défaut et accélère aussi le contenu dynamique, et les origines S3 privées restent privées grâce à Origin Access Control — la politique du compartiment accorde l'accès à la distribution CloudFront, jamais au public.",
          "Le contenu restreint utilise des URL signées ou des cookies signés : des jetons à durée limitée, éventuellement liés à une IP, qui accordent l'accès sans exposer l'origine. Quand les déploiements changent le contenu, l'invalidation purge le cache en périphérie — efficace mais facturée à l'usage, raison pour laquelle les noms de fichiers versionnés (app-v2.js plutôt que app.js) sont le modèle le plus propre : les nouveaux noms contournent naturellement le cache, sans purge. Le basculement d'origine ajoute de la résilience : un groupe d'origines primaire avec un secondaire qui prend le relais quand les contrôles de santé échouent.",
          "Le calcul en périphérie se répartit selon le poids. CloudFront Functions exécute du JavaScript léger sur la requête et la réponse du visiteur — réécritures d'en-têtes, redirections simples, vérifications de jetons. Lambda@Edge exécute des fonctions Lambda complètes à davantage de points de déclenchement, y compris la requête et la réponse d'origine, pour des travaux plus lourds comme les flux d'authentification et la transformation de contenu. La distinction de l'examen est la portée : simple et côté visiteur signifie CloudFront Functions ; complexe ou touchant l'origine signifie Lambda@Edge."
        ],
        "heading": "CloudFront comme porte d'entrée"
      },
      {
        "body": [
          "CloudFront parle HTTP et HTTPS. Pour tout le reste — protocoles de jeu, VoIP, TCP et UDP personnalisés — Global Accelerator fournit deux adresses IP anycast statiques qui acheminent chaque utilisateur vers le point de terminaison AWS optimal. Les IP statiques règlent de vrais problèmes d'exploitation : les pare-feu clients peuvent les autoriser, le délai de propagation DNS disparaît du basculement, et les utilisateurs obtiennent le réseau dorsal AWS plutôt que l'Internet public depuis la périphérie la plus proche.",
          "Le routage fondé sur la latence de Route 53 est le complément au niveau DNS : chaque utilisateur se résout vers la région à la latence mesurée la plus faible. Le cache d'API Gateway joue le même rôle une couche plus haut, en mettant les réponses d'API en cache à la passerelle pour que les appels identiques répétés n'atteignent jamais le backend. Le modèle est constant : identifier le travail répété, l'intercepter aussi près que possible du demandeur.",
          "Les classes de prix sont le levier de coût de CloudFront : restreindre la distribution à moins de points de présence — l'Amérique du Nord et l'Europe seulement, par exemple — quand le public est régional et que l'empreinte mondiale est une dépense gaspillée. La conception de la performance et celle des coûts sont le même exercice ici, raison pour laquelle l'examen place les questions de cache à la fois dans les domaines de la performance et des coûts."
        ],
        "heading": "Quand le CDN ne suffit pas"
      },
      {
        "body": [
          "Derrière la périphérie, les caches applicatifs protègent la base de données. Le cache-aside est la stratégie par défaut pour les charges à forte lecture : l'application consulte le cache, retombe sur la base de données en cas d'absence, et remplit le cache avec le résultat — la page de catalogue lue mille fois pour chaque écriture. Le write-through convient aux besoins de cohérence à forte écriture mais est plus rare dans les scénarios d'examen. ElastiCache met en œuvre les deux : Redis pour les structures de données et la persistance, Memcached pour la vitesse simple multithread.",
          "Chaque cache introduit deux modes de défaillance que l'examen sonde. Les données périmées : les TTL doivent refléter la fraîcheur requise de la réponse, et l'invalidation doit être un chemin conçu, pas une pensée après coup. La ruée de troupeau (thundering herd) : quand une clé populaire expire, mille absences simultanées martèlent la base de données — atténuée par des TTL avec gigue, des expirations échelonnées, la fusion des requêtes, ou le service de données légèrement périmées pendant l'actualisation en arrière-plan.",
          "Deux détails de coût se cachent dans les conceptions de cache. Le transfert de données entre AZ est facturé, donc les services bavards — des niveaux applicatifs martelant un cluster de cache — doivent se trouver dans la même AZ que leur cache, ou utiliser des points de terminaison zonaux pour garder le trafic local. Et DAX contre ElastiCache est une question de portée : DAX est le cache en microsecondes dédié de DynamoDB, tandis qu'ElastiCache sert n'importe quelle charge — choisissez le spécialiste quand la base est DynamoDB et le généraliste sinon."
        ],
        "heading": "Le cache à l'intérieur de l'architecture"
      }
    ],
    "overview": [
      "La performance sur AWS tient rarement à de plus grosses instances ; elle tient à rapprocher les données de la requête. Les caches en périphérie absorbent le trafic mondial, les caches en mémoire absorbent la charge des bases de données, et chaque couche que vous ajoutez multiplie la capacité des couches en dessous. L'examen teste le cache comme une architecture : où se trouve le cache, ce qu'il contient, et ce qui se passe quand il manque sa cible.",
      "Cette leçon couvre CloudFront et Global Accelerator en périphérie, les stratégies de cache à l'intérieur de l'architecture, et les compromis de coût et de cohérence que chaque cache introduit. Un cache est une décision de performance assortie d'une facture d'exactitude — la leçon consiste à lire les deux côtés."
    ]
  },
  "saa-compute-cost": {
    "cheatSheet": [
      [
        "On-Demand",
        "Aucun engagement ; pour les charges imprévisibles, en pics ou de courte durée."
      ],
      [
        "Spot",
        "Capacité de réserve jusqu'à ~90 % de remise ; pour le batch tolérant l'interruption."
      ],
      [
        "Compute Savings Plan",
        "Engagez des $/heure pour 1–3 ans ; flexible entre famille, région, Fargate, Lambda."
      ],
      [
        "EC2 Instance Savings Plan",
        "Remise plus profonde verrouillée sur une famille d'instances et une région."
      ],
      [
        "Compute Optimizer",
        "Recommandations de redimensionnement fondées sur le ML depuis l'historique CloudWatch."
      ],
      [
        "Graviton",
        "Instances ARM au rapport prix-performance sensiblement meilleur pour les charges compatibles."
      ],
      [
        "Instance Scheduler",
        "Arrête les ressources dev/test selon un horaire au lieu de 24/7."
      ],
      [
        "CUR",
        "Cost and Usage Report : détail ligne par ligne pour l'analyse profonde des coûts."
      ],
      [
        "Facturation consolidée",
        "Un compte payeur agrège les remises de volume entre comptes."
      ],
      [
        "Dedicated Hosts",
        "Serveurs physiques entiers pour les licences BYOL fondées sur les sockets."
      ]
    ],
    "examples": [
      {
        "code": "Charge                         Option              Économie typique vs On-Demand\n-----------------------------  ------------------  --------------------------\nBase web stable 24/7           Savings Plan (1-3a) jusqu'à ~72 %\nBatch pouvant redémarrer       Spot                jusqu'à ~90 %\nPics imprévisibles             On-Demand           0 %\nServeur lié par licence        Dedicated Host      (conformité, pas coût)",
        "explanation": "Couvrez la base prévisible par des engagements, exécutez le travail interruptible en Spot et laissez les pics en On-Demand.",
        "title": "Mélanger les options d'achat"
      }
    ],
    "further_reading": [
      {
        "title": "Cycle de vie des instances EC2",
        "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html"
      },
      {
        "title": "Guide du développeur AWS Lambda",
        "url": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
      },
      {
        "title": "Optimisation des coûts — Redimensionnement",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/cost-optimization-laying-the-foundation/right-size.html"
      }
    ],
    "learn": [
      {
        "body": [
          "On-Demand est le sommet de l'échelle : aucun engagement, prix le plus élevé, le bon choix pour les charges imprévisibles, en pics ou de courte durée — la startup dont le trafic ne peut pas être prévu achète ici sa flexibilité. Les instances Spot sont le bas : de la capacité EC2 de réserve avec des remises allant jusqu'à environ 90 %, récupérable avec deux minutes de préavis, parfaite pour les tâches batch tolérantes aux pannes qui tournent la nuit et tolèrent l'interruption. Les Spot Fleets améliorent les demandes uniques en diversifiant entre pools d'instances et en maintenant la capacité cible quand les prix bougent.",
          "Les charges stables s'engagent. Les Reserved Instances verrouillent une configuration pour un ou trois ans avec une forte remise ; les Savings Plans engagent plutôt une dépense en dollars par heure, raison pour laquelle l'examen les préfère — un Compute Savings Plan s'applique entre familles d'instances, régions, systèmes d'exploitation, Fargate et même Lambda, échangeant une remise légèrement plus petite contre bien plus de flexibilité. Un EC2 Instance Savings Plan va plus profond mais reste étroit : une famille, une région.",
          "Le niveau web tournant 24 h/24 et 7 j/7 pendant deux ans est le cas d'engagement des manuels : un Compute Savings Plan pour la flexibilité, ou un EC2 Instance Savings Plan si la famille est certaine. Le trafic imprévisible reste en On-Demand. Le batch nocturne interruptible va en Spot. Les questions de coût de l'examen sont presque toujours cet exercice d'appariement déguisé."
        ],
        "heading": "L'échelle de tarification"
      },
      {
        "body": [
          "L'instance la plus chère est celle qui ne fait rien. Compute Optimizer applique l'apprentissage automatique à l'historique CloudWatch et recommande des types d'instances plus petits, et l'examen attend que vous y recouriez chaque fois qu'une question mentionne des flottes surprovisionnées ou sous-utilisées. La version plus discrète du même gaspillage est le minimum Auto Scaling surprovisionné : une capacité qui ne se réduit jamais facture quand même 24 heures sur 24.",
          "La planification attaque la dimension temps. Un environnement de développement utilisé huit heures par jour en semaine n'a aucune raison de tourner les 128 autres heures — Instance Scheduler arrête et démarre les ressources selon un horaire, et la mise à l'échelle planifiée ajuste les minimums d'ASG pour les modèles connus. Les ressources inactives que personne ne se rappelle se trouvent via Cost Explorer et Trusted Advisor, qui signalent les volumes non attachés et les instances oubliées que chaque compte accumule.",
          "Graviton change le calcul prix-performance lui-même : des instances fondées sur ARM offrant un rapport prix-performance sensiblement meilleur — AWS cite jusqu'à 40 % — pour les charges compatibles, ce qui signifie de plus en plus la plupart d'entre elles. Et Lambda inverse la comparaison pour les API en pics : quand le trafic est intermittent, payer par requête bat payer par heure une instance qui attend entre les requêtes. Fargate se situe entre les deux : des conteneurs à l'usage sans gestion de serveur, moins chers qu'EC2 inactif à faible utilisation, plus chers qu'EC2 bien rempli à utilisation élevée soutenue."
        ],
        "heading": "Redimensionnement et planification"
      },
      {
        "body": [
          "Plusieurs comptes AWS sont un outil de gestion des coûts, pas seulement de sécurité. Des comptes séparés isolent la dépense de chaque équipe pour la refacturation, laissent les politiques de contrôle des services garder les actions coûteuses, et s'agrègent quand même sous la facturation consolidée pour que les remises de volume s'appliquent à toute l'organisation. Le Cost and Usage Report fournit le détail ligne par ligne — chaque heure de chaque ressource — qui alimente l'analyse sérieuse et la détection d'anomalies.",
          "La location dédiée a sa propre forme de tarification à connaître. Les Dedicated Instances tournent sur du matériel isolé facturé par instance — la réponse de conformité aux soucis de voisin bruyant. Les Dedicated Hosts allouent des serveurs physiques entiers, facturés par hôte, et existent pour les licences fondées sur les sockets : apportez vos propres licences Oracle ou Windows Server et la visibilité au niveau de l'hôte satisfait les auditeurs.",
          "Le Free Tier mérite un paragraphe d'avertissement parce que l'examen y pose des pièges. Le niveau couvre des quantités d'usage précises de services précis — et rien d'autre. Les ressources oubliées continuent de facturer après la fin du projet d'essai, et les services que le niveau ne couvre pas, comme les heures de passerelle NAT et le transfert de données, facturent dès le premier octet. Le piège est de supposer que « free tier » signifie « compte gratuit »."
        ],
        "heading": "Structure et visibilité"
      }
    ],
    "overview": [
      "Le calcul est habituellement la plus grosse ligne d'une facture AWS, et l'examen traite l'optimisation des coûts comme une discipline de conception, pas une pensée comptable après coup. La même charge peut coûter le triple ou le tiers selon trois décisions : quel modèle de tarification correspond à sa forme, si elle est correctement dimensionnée, et si elle ne tourne que quand c'est nécessaire.",
      "Cette leçon couvre l'échelle de tarification EC2, les instruments d'engagement, le redimensionnement et la planification, et les compromis du serverless. Le modèle mental est simple : payez pour la flexibilité là où vous en avez besoin, engagez-vous là où vous êtes certain, et ne payez jamais pour l'inactivité."
    ]
  },
  "saa-storage-cost": {
    "cheatSheet": [
      [
        "Politique de cycle de vie",
        "Automatise les transitions de niveau et l'expiration par âge, préfixe ou étiquette."
      ],
      [
        "S3 Intelligent-Tiering",
        "Déplace automatiquement les objets selon l'accès ; pour un accès inconnu ou changeant."
      ],
      [
        "Glacier Deep Archive",
        "Rétention à long terme la moins chère ; récupération 12–48 h, minimum 180 jours."
      ],
      [
        "One Zone-IA",
        "IA moins cher dans une seule AZ ; seulement pour les données reproductibles."
      ],
      [
        "Durées minimales",
        "IA 30 jours, Glacier Flexible 90, Deep Archive 180 — supprimer tôt facture le reste."
      ],
      [
        "Téléversements multipart incomplets",
        "Facturés jusqu'à l'abandon ; ajoutez une règle de cycle de vie pour les nettoyer."
      ],
      [
        "S3 Storage Lens",
        "Visibilité à l'échelle de l'organisation sur l'usage, l'activité et les moteurs de coût S3."
      ],
      [
        "Tarification Athena",
        "Par To balayé ; Parquet plus partitionnement réduit la facture de façon spectaculaire."
      ],
      [
        "Transfert de données SORTANT",
        "La sortie Internet est facturée ; AWS vers AWS dans la même région est généralement gratuit."
      ],
      [
        "Étiquettes d'allocation des coûts",
        "Activez-les dans Billing pour ventiler la dépense par équipe ou projet dans Cost Explorer."
      ]
    ],
    "examples": [
      {
        "code": "Modèle d'accès                   Classe\n--------------------------------  ----------------------------\nInconnu / changeant               S3 Intelligent-Tiering\nLu mensuellement, ms requis       S3 Standard-IA\nLu une fois par an, minutes OK    S3 Glacier Flexible Retrieval\nArchive de conformité, 12 h OK    S3 Glacier Deep Archive",
        "explanation": "Les classes moins chères facturent par récupération et ont des durées minimales de stockage, donc appariez la classe à la fréquence et à la vitesse de lecture des données.",
        "title": "Comparer les classes de stockage pour 10 To"
      }
    ],
    "further_reading": [
      {
        "title": "Classes de stockage S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
      },
      {
        "title": "Considérations sur les transitions de cycle de vie S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html"
      },
      {
        "title": "Guide du développeur AWS Backup",
        "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Les politiques de cycle de vie S3 automatisent la courbe de température : les journaux récents se trouvent en Standard, vieillissent en Infrequent Access après 30 jours, puis en Glacier Flexible et enfin en Deep Archive pour la queue de conformité de sept ans. Chaque niveau échange la vitesse de récupération contre le prix, et chacun porte une durée minimale de stockage — 30 jours pour IA, 90 pour Glacier Flexible, 180 pour Deep Archive — facturée au prorata si vous supprimez tôt. Hiérarchiser en Deep Archive des données que vous récupérerez la semaine prochaine n'est pas une économie ; c'est une pénalité avec des étapes en plus.",
          "Choisissez le niveau selon le modèle d'accès, pas selon la seule étiquette de prix. S3 Intelligent-Tiering surveille l'accès et déplace automatiquement les objets entre niveaux fréquent et peu fréquent — la réponse quand les modèles sont inconnus ou changeants, pour de petits frais de surveillance. Standard-IA contre One Zone-IA est une question de durabilité : One Zone-IA est moins cher parce qu'il stocke dans une seule AZ, convenant seulement aux données reproductibles comme les médias transcodés. Glacier Deep Archive, à environ un dollar par téraoctet-mois, est la rétention la moins chère pour l'ensemble de sauvegarde d'audit annuel — avec une récupération de 12 à 48 heures que les audits annuels tolèrent facilement.",
          "Deux subtilités attrapent les gens. Les petits objets dans les niveaux Glacier encourent des tailles minimales facturables, donc archiver des millions de minuscules fichiers coûte plus que les octets ne le suggèrent — agrégez d'abord. Et Object Lock en mode Compliance fait de la rétention un engagement de coût : les objets ne peuvent être supprimés tôt par personne, donc une période de rétention trop longue facture en entier sans échappatoire."
        ],
        "heading": "La hiérarchisation comme stratégie"
      },
      {
        "body": [
          "S3 facture par requête autant que par octet, et les charges à nombreuses requêtes peuvent dépenser plus en GET et LIST qu'en stockage. Les correctifs sont architecturaux : moins d'objets plus gros au lieu de millions de minuscules ; des règles de cycle de vie au lieu de transitions pilotées par l'application ; CloudFront devant les objets chauds pour que la périphérie absorbe les requêtes répétées. Une charge faisant dix millions de petites lectures par jour est un problème de coût de requêtes portant un costume de stockage.",
          "Les téléversements multipart incomplets sont du pur gaspillage : chaque partie téléversée jusqu'ici est facturée jusqu'à ce que le téléversement se termine ou soit abandonné. La réponse de l'examen est une règle de cycle de vie qui abandonne les téléversements incomplets après N jours — définissez-la sur chaque compartiment qui reçoit de gros téléversements. La réplication double la facture de stockage plus les frais de transfert inter-région, donc répliquez sélectivement avec des filtres par préfixe ou étiquette plutôt que des compartiments entiers.",
          "Le transfert de données a sa propre géographie. Le transfert vers AWS est gratuit ; le transfert sortant vers Internet est facturé ; le transfert entre AZ est facturé ; les transferts dans la même région entre services AWS — EC2 vers S3 dans la même région, par exemple — sont généralement gratuits. CloudFront réduit la facture de sortie de deux façons : le contenu en cache est servi depuis la périphérie, et les classes de prix réduisent l'empreinte en périphérie pour les publics régionaux. Les instantanés EBS facturent de façon incrémentale par gigaoctet-mois de blocs modifiés, raison pour laquelle les politiques de rétention des instantanés comptent autant que leurs calendriers."
        ],
        "heading": "Les compteurs cachés : requêtes et transfert"
      },
      {
        "body": [
          "Athena facture par téraoctet balayé, ce qui fait du format de données une décision de coût. Le partitionnement par date laisse les requêtes sauter des préfixes entiers ; les formats en colonnes comme Parquet laissent les requêtes ne lire que les colonnes dont elles ont besoin ; la compression réduit tout. La même requête sur CSV peut coûter des ordres de grandeur de plus que sur Parquet partitionné — la question de coût du lac de données à l'examen se répond toujours par le format et le partitionnement, jamais par un plus gros budget.",
          "Le redimensionnement EBS suit la même boucle « mesurer, puis régler » que le calcul : CloudWatch révèle les IOPS et le débit réels, gp3 vous laisse régler les IOPS et le débit provisionnés indépendamment de la taille du volume, et les IOPS provisionnées inutilisées sur les volumes io sont de l'argent pour rien. Réduire est sûr quand les métriques le soutiennent ; le gaspillage est dans les volumes que personne n'a mesurés.",
          "La visibilité ferme la boucle. S3 Storage Lens donne une vue à l'échelle de l'organisation de l'usage, des modèles d'accès et des moteurs de coût sur chaque compartiment — l'outil pour trouver les anomalies. Les étiquettes d'allocation des coûts, activées dans la console Billing, laissent Cost Explorer ventiler la dépense par équipe ou projet pour la refacturation. Et avant que quoi que ce soit ne soit construit, l'AWS Pricing Calculator modélise le coût de l'architecture pour que l'estimation existe avant la facture."
        ],
        "heading": "Économie des formats et des requêtes"
      }
    ],
    "overview": [
      "Les factures de stockage se cachent dans les détails : le niveau où se trouve un objet, les requêtes faites contre lui, les transferts qui le déplacent, et les requêtes qui le balayent. S3 est bon marché par gigaoctet et cher par erreur — les questions de coût de l'examen sondent exactement les erreurs : objets au mauvais niveau, modèles de requêtes bavards, téléversements multipart oubliés, et requêtes Athena balayant des téraoctets de CSV.",
      "Cette leçon couvre la hiérarchisation pilotée par le cycle de vie, les compteurs cachés des requêtes et du transfert, et l'économie des formats de données. La discipline est la pensée du cycle de vie : les données ont une température, et chaque température a un prix."
    ]
  }
};
