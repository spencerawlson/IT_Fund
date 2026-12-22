// Traduction fr-FR (français de France, registre « vous ») des decks
// AWS Solutions Architect – Associate saa-iam … saa-storage-cost
// (11 decks, 198 cartes, aucun puzzle) — tranche cartes du
// 2026-12-22 (derniers 3 decks), qui accompagne les leçons AWS SAA
// traduites (11/11). SOURCE D'AUTEUR UNIQUEMENT : lue par
// scripts/export-content.mjs via cardsI18n.js ; ne jamais importer
// depuis le code de l'application (les réponses premium ne doivent
// pas entrer dans le bundle public). Règle de l'UUID partagé :
// chaque traduction recouvre l'UUID anglais de la même carte (la
// progression est clé par UUID), jamais un nouvel UUID ni un rev
// augmenté. Commandes, code et acronymes restent en anglais. Rangs
// de longueur de la bonne réponse uniformes dans cette tranche,
// dans le garde-fou 20–30 % de l'exportateur. Titres et résumés
// repris de la tranche catalogue.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "saa-iam": {
    "cards": {
      "546ede8a-77c7-4cc9-acc3-63ce717a1dca": {
        "a": "Des rôles IAM avec des identifiants temporaires de courte durée, pour la charge de travail décrite dans le scénario présenté",
        "q": "Une entreprise veut que les développeurs accèdent à AWS, mais jamais avec des identifiants de longue durée. Que doivent-ils utiliser ?",
        "wrong": [
          "Des utilisateurs IAM avec des clés d'accès renouvelées chaque année",
          "Le compte root avec MFA",
          "Des groupes IAM avec des politiques en ligne"
        ],
        "x": "Les rôles émettent des identifiants temporaires via STS ; n'intégrez jamais de clés d'accès au code ni sur EC2."
      },
      "55c875ad-df79-4f48-88e6-7adf30cd3eb6": {
        "a": "Les politiques d'identité s'attachent aux utilisateurs, groupes et rôles ; les politiques de ressource s'attachent aux ressources comme les compartiments S3",
        "q": "Quelle est la différence entre une politique d'identité IAM et une politique de ressource ?",
        "wrong": [
          "Les politiques d'identité ne concernent que S3",
          "Les politiques de ressource s'attachent aux utilisateurs",
          "Les politiques d'identité s'attachent aux ressources comme les compartiments ; les politiques de ressource s'attachent aux utilisateurs, groupes et rôles, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Les politiques de compartiment S3 et de clé KMS sont des politiques de ressource ; la plupart des autres services utilisent des politiques d'identité."
      },
      "02b61685-76c0-4fdc-acd5-fe4c30c56613": {
        "a": "Un accès refusé, quel que soit tout Allow, pour la charge de travail décrite dans le scénario présenté",
        "q": "Un Deny explicite dans n'importe quelle politique IAM applicable entraîne…",
        "wrong": [
          "Un accès autorisé si une autre politique l'autorise, selon les exigences précises énoncées dans la question posée, dans le cadre du scénario décrit dans la question posée ici",
          "Un accès autorisé pour les administrateurs, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
          "Un avertissement, mais l'accès est accordé"
        ],
        "x": "Le refus explicite l'emporte toujours dans la logique d'évaluation des politiques."
      },
      "f4c05e97-9651-4f78-8f4d-a594b9f8b55a": {
        "a": "Un rôle IAM attaché via un profil d'instance, pour l'application précise dont il est question dans ce cas",
        "q": "Comment une application tournant sur EC2 doit-elle accéder à un compartiment S3 ?",
        "wrong": [
          "Intégrer une clé d'accès à la configuration de l'application",
          "Utiliser les identifiants du compte root",
          "Ouvrir le compartiment en lecture publique"
        ],
        "x": "L'instance reçoit automatiquement des identifiants temporaires ; aucune clé stockée sur disque."
      },
      "1deaf524-d526-494c-b346-bf59477c7168": {
        "a": "La suppression permanente, accidentelle ou malveillante, des versions d'objets",
        "q": "Que protège MFA Delete dans S3 ?",
        "wrong": [
          "La suppression d'objets non versionnés, qui n'ont aucune copie antérieure à restaurer une fois disparus",
          "L'accès en lecture publique au compartiment concerné",
          "Le retard de réplication entre régions"
        ],
        "x": "Exige la MFA pour supprimer des versions ou changer l'état du versionnement ; doit être activé par le compte root."
      },
      "7c330c9d-9ec0-49d3-b498-433ec5e5740f": {
        "a": "Endosser un rôle aux autorisations réduites à l'aide de STS, pour l'application précise dont il est question dans ce cas",
        "q": "Un développeur a besoin d'un accès en lecture à S3 pendant 2 heures pour déboguer la production. Bonne pratique ?",
        "wrong": [
          "Créer un utilisateur IAM avec S3FullAccess",
          "Partager temporairement les identifiants root",
          "Rendre le compartiment public pendant 2 heures, puis le refermer"
        ],
        "x": "Temporaire, au moindre privilège et auditable ; évite les autorisations permanentes."
      },
      "2cfed5a0-e669-47ff-a6c8-979340efbfac": {
        "a": "Un garde-fou d'autorisations maximales pour une entité IAM",
        "q": "Qu'est-ce qu'une limite d'autorisations IAM ?",
        "wrong": [
          "Une règle de pare-feu réseau, pour l'application précise dont il est question dans ce cas",
          "Un type de groupe de sécurité qui filtre le trafic réseau vers une instance",
          "Une limite de facturation, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Les autorisations effectives sont l'intersection de la limite et des politiques d'identité."
      },
      "a0d1eeb2-1666-42b9-a29f-5053681eaa6f": {
        "a": "IAM Access Analyzer avec les constats d'accès inutilisé",
        "q": "Comment trouver les autorisations IAM inutilisées pour resserrer vers le moindre privilège ?",
        "wrong": [
          "CloudWatch Logs Insights",
          "Les règles AWS Config seulement",
          "Une révision manuelle sur tableur"
        ],
        "x": "Il analyse CloudTrail pour suggérer des raffinements de politiques."
      },
      "aba21b4f-0f5d-4a68-a7e2-fb7ce95a1cdc": {
        "a": "Un rôle dans le compte B que le compte A peut endosser, plus une politique de compartiment qui l'autorise, dans le cadre du scénario décrit dans la question posée ici",
        "q": "Accès entre comptes : la Lambda du compte A doit lire le compartiment S3 du compte B. Qu'est-ce qui est requis ?",
        "wrong": [
          "Un utilisateur IAM dans le compte A avec S3FullAccess, puisqu'un utilisateur du même compte peut atteindre tout compartiment par son nom",
          "Un appairage VPC entre les comptes",
          "Copier le compartiment dans le compte A"
        ],
        "x": "Politique de confiance sur le rôle plus politique de ressource sur le compartiment ; les deux côtés doivent autoriser."
      },
      "cd44a10f-1ecd-4c67-845e-fff1c136b419": {
        "a": "Root ne peut pas être restreint par les politiques IAM et a pleins pouvoirs",
        "q": "Pourquoi l'utilisateur root AWS doit-il avoir la MFA activée et ses clés sous clé ?",
        "wrong": [
          "Root est plus lent sans MFA, pour la charge de travail décrite dans le scénario présenté",
          "La MFA est requise pour la facturation, dans le cadre du scénario décrit dans la question posée ici",
          "Root ne peut pas utiliser la console autrement, car la console elle-même refuse la connexion sans MFA"
        ],
        "x": "Les politiques IAM ne peuvent pas restreindre root (les SCP le peuvent, mais seulement dans les comptes membres). Activez la MFA, n'utilisez jamais root au quotidien et utilisez des rôles d'administrateur d'urgence."
      },
      "6fdc0600-ff5a-4ff8-8068-05b3398729b6": {
        "a": "L'accès central du personnel à plusieurs comptes AWS et applications",
        "q": "À quoi sert IAM Identity Center ?",
        "wrong": [
          "Gérer les paires de clés EC2, afin que les développeurs puissent se connecter en SSH aux instances de chaque compte",
          "Chiffrer les volumes EBS, pour l'application précise dont il est question dans ce cas",
          "Un concentrateur VPN, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Une identité, des jeux d'autorisations par compte ; remplace les utilisateurs IAM par compte."
      },
      "47536848-e027-4368-aa44-eb06de3e5637": {
        "a": "aws:SourceVpce (ou aws:SourceVpc)",
        "q": "Une politique de compartiment S3 refuse tous les principaux sauf un point de terminaison VPC précis. Quelle condition rend cela possible ?",
        "wrong": [
          "Un groupe de sécurité, pour la charge de travail décrite dans le scénario présenté",
          "Une NACL, dans le cadre du scénario décrit dans la question posée ici",
          "Une limite d'autorisations IAM, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Garde le trafic S3 hors de l'Internet public tout en restreignant les réseaux qui atteignent le compartiment."
      },
      "b50d886c-8a00-4858-bece-2d41d4b6253a": {
        "a": "Fixer les autorisations maximales entre comptes dans une organisation",
        "q": "Que font les politiques de contrôle des services (SCP) ?",
        "wrong": [
          "Accorder l'administration à tous les utilisateurs, dans le cadre du scénario décrit dans la question posée ici",
          "Remplacer les politiques IAM dans chaque compte membre, dans le compte concerné, pour la charge décrite dans ce cas",
          "Chiffrer les journaux CloudTrail"
        ],
        "x": "Les SCP n'accordent jamais d'autorisations ; elles filtrent ce que les politiques d'identité peuvent autoriser."
      },
      "55bb4b7e-a62e-4750-b4bc-5084b31fe775": {
        "a": "Fédération OIDC avec un rôle IAM (aucun secret stocké)",
        "q": "Un pipeline CI/CD dans GitHub Actions doit déployer sur AWS. Approche la plus sûre ?",
        "wrong": [
          "Une clé d'accès de longue durée dans les secrets du dépôt, renouvelée une fois par an et partagée par chaque exécution du pipeline",
          "La clé d'accès root",
          "Des identifiants codés en dur dans le flux de travail, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Jetons de courte durée via le fournisseur OIDC ; rien à renouveler ni à fuiter."
      },
      "87197014-2226-40e7-8302-438b50e6e423": {
        "a": "Restreindre quand, où et comment une autorisation s'applique (IP, MFA, heure, étiquettes), pour l'application précise dont il est question dans ce cas",
        "q": "Quel est le but des conditions de politique IAM ?",
        "wrong": [
          "Chiffrer le document de politique pour que personne sans la clé ne puisse lire ce qu'il autorise",
          "Accélérer l'évaluation des politiques",
          "Partager les politiques entre comptes"
        ],
        "x": "Par ex. les conditions aws:MultiFactorAuthPresent ou aws:SourceIp."
      },
      "0cf5abcf-ae42-4c54-ba07-a2d7859b4b01": {
        "a": "Un groupe IAM (ou un rôle) avec des politiques managées attachées une fois",
        "q": "Deux ingénieurs ont besoin d'autorisations identiques qui changent souvent. Comment gérer cela ?",
        "wrong": [
          "Copier des politiques en ligne à chaque utilisateur, en modifiant chaque copie à la main à chaque changement d'autorisations",
          "Partager un seul utilisateur IAM",
          "Utiliser le compte root"
        ],
        "x": "Changez la politique à un endroit ; les utilisateurs en héritent."
      },
      "229a006b-f94e-4884-9cc8-94b7b0fa340d": {
        "a": "Qui peut passer un rôle à un service AWS (par ex. EC2, Lambda)",
        "q": "Que contrôle l'autorisation iam:PassRole ?",
        "wrong": [
          "Passer des appareils MFA entre utilisateurs, afin que le nouvel ingénieur en hérite",
          "Partager des mots de passe",
          "La réplication entre régions"
        ],
        "x": "Sans elle, un utilisateur pourrait escalader en attachant un rôle privilégié à une ressource qu'il contrôle."
      },
      "c87694db-81b7-49e3-9113-45a79025d9d2": {
        "a": "Régulièrement (par ex. tous les 90 jours) — et préférez les rôles pour éliminer les clés",
        "q": "À quelle fréquence les clés d'accès IAM doivent-elles être renouvelées, selon les bonnes pratiques ?",
        "wrong": [
          "Jamais ; les clés n'expirent pas, donc une clé émise une fois reste valide toute la vie de l'utilisateur",
          "Tous les 5 ans",
          "Seulement après une brèche, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Supprimez les clés inutilisées ; renouvelez les clés actives selon un calendrier."
      }
    },
    "summary": "Utilisateurs, rôles, politiques, MFA et conception au moindre privilège. (Domaine 1)",
    "title": "IAM : identité et accès"
  },
  "saa-network-security": {
    "cards": {
      "0a58b919-2162-4fe9-acfe-616d2b8ea236": {
        "a": "Groupe de sécurité autorisant 443 en entrée depuis 0.0.0.0/0",
        "q": "Un serveur web dans un sous-réseau public ne doit accepter HTTPS que depuis Internet. Comment ?",
        "wrong": [
          "NACL refusant toute sortie",
          "Groupe de sécurité autorisant tous les ports, afin que HTTPS et chaque autre service répondent sur la même instance",
          "Aucun groupe de sécurité nécessaire, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Les groupes de sécurité sont avec état et au niveau de l'instance ; utilisez-les comme filtre principal."
      },
      "4f42f78c-c03c-42ce-9bf3-5e0a6c2ca37a": {
        "a": "Les groupes de sécurité sont avec état et s'attachent aux instances/ENI ; les NACL sont sans état et s'attachent aux sous-réseaux",
        "q": "Quelle est la différence clé entre groupes de sécurité et NACL ?",
        "wrong": [
          "Les NACL sont avec état, dans la région sélectionnée, pour le service décrit dans ce cas, pour l'application précise dont il est question dans ce cas",
          "Les groupes de sécurité s'attachent aux sous-réseaux, filtrant tout le trafic de chaque instance du sous-réseau à la fois, dans le compte concerné, pour la charge décrite dans ce cas",
          "Ils sont identiques, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Les groupes de sécurité n'évaluent que des règles Allow ; les NACL évaluent des règles Allow et Deny numérotées."
      },
      "94e40e02-7640-465f-aada-d7396b6fbfdb": {
        "a": "Groupe de sécurité de la base autorisant l'entrée seulement depuis le groupe de sécurité des serveurs applicatifs",
        "q": "Une base de données dans un sous-réseau privé ne doit être joignable que depuis les serveurs applicatifs. Meilleure conception ?",
        "wrong": [
          "Ouvrir le port de la base à 0.0.0.0/0, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté",
          "Mettre la base de données dans un sous-réseau public, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
          "Une NACL sur le sous-réseau de la base autorisant le CIDR du sous-réseau applicatif sur tous les ports, en environnement de production, pour le service concerné ici"
        ],
        "x": "Référencer les identifiants de groupe de sécurité est plus robuste que les plages d'adresses IP."
      },
      "4c6734f2-8966-4fdb-b87d-ec49eab67562": {
        "a": "Un point de terminaison de passerelle VPC pour S3, pour la charge de travail décrite dans le scénario présenté",
        "q": "Comment les instances EC2 dans des sous-réseaux privés peuvent-elles atteindre S3 sans traverser Internet ?",
        "wrong": [
          "Une passerelle Internet",
          "Une passerelle NAT est requise, routant le trafic vers Internet puis de retour dans S3",
          "Une connexion VPN"
        ],
        "x": "Les points de terminaison de passerelle sont gratuits et gardent le trafic sur le réseau AWS."
      },
      "46bdd647-7ac2-47c5-b6db-a1b174f2ef3b": {
        "a": "Les attaques de couche 7 comme l'injection SQL et le XSS",
        "q": "Contre quoi AWS WAF protège-t-il ?",
        "wrong": [
          "Les inondations DDoS volumétriques, absorbant des millions de requêtes par seconde avant qu'elles n'atteignent les serveurs",
          "Les courriels d'hameçonnage, pour l'application précise dont il est question dans ce cas",
          "Les logiciels malveillants sur EC2, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "À attacher à ALB, CloudFront ou API Gateway ; utilisez les règles managées AWS."
      },
      "caa438a0-d52f-4293-8bf2-f3c5bfc73456": {
        "a": "Standard est une protection anti-DDoS automatique gratuite ; Advanced ajoute l'assistance DRT 24 h/24 et la protection des coûts",
        "q": "Quelle est la différence entre AWS Shield Standard et Advanced ?",
        "wrong": [
          "Standard est payant",
          "Advanced est gratuit",
          "C'est le même service, donc le niveau gratuit inclut déjà l'équipe d'intervention et la protection des coûts, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Advanced apporte aussi des atténuations personnalisées pour les attaques plus grandes et sophistiquées."
      },
      "8a4097dc-6cb0-443d-b9a7-c1d430959d55": {
        "a": "Shield Advanced pour le DDoS L3/L4 plus WAF pour les règles L7",
        "q": "Une application a besoin d'une protection anti-DDoS plus un pare-feu d'application web. Quelle combinaison ?",
        "wrong": [
          "WAF seul pour tout, bloquant inondations et injections également",
          "Shield Standard pour la L7",
          "Les groupes de sécurité pour le DDoS"
        ],
        "x": "Ils se complètent à des couches différentes."
      },
      "51b94f41-a872-4d10-81aa-e9372ed8a2d2": {
        "a": "VPC de sortie avec appliances pare-feu derrière un Gateway Load Balancer",
        "q": "Une entreprise veut inspecter centralement tout le trafic VPC sortant. Quelle architecture ?",
        "wrong": [
          "Ouvrir toute sortie dans chaque VPC, laissant chaque charge atteindre Internet directement sans inspection",
          "Une passerelle NAT par sous-réseau, pour la charge de travail décrite dans le scénario présenté",
          "Des passerelles Internet partout, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Routez le trafic des VPC satellites par le VPC d'inspection via Transit Gateway."
      },
      "819569f2-4ce7-460b-8da2-429943cee3c2": {
        "a": "La connectivité privée vers les services AWS ou SaaS sans exposition à Internet",
        "q": "À quoi sert AWS PrivateLink (points de terminaison VPC d'interface) ?",
        "wrong": [
          "L'accès à l'Internet public, atteignant le service par son point de terminaison public depuis l'intérieur du VPC",
          "L'appairage entre régions, dans le cadre du scénario décrit dans la question posée ici",
          "Un type de VPN, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Le trafic reste sur le réseau AWS via les interfaces réseau du point de terminaison."
      },
      "a20e53b9-0e0d-4100-97cb-3fcd5f6317de": {
        "a": "Le numéro de règle le plus bas d'abord ; la première correspondance gagne, pour la charge de travail décrite dans le scénario présenté",
        "q": "Dans quel ordre les règles NACL sont-elles évaluées ?",
        "wrong": [
          "Le numéro le plus haut d'abord",
          "Ordre aléatoire",
          "Les règles Deny toujours d'abord, afin qu'un refus n'importe où batte tout Allow de la liste"
        ],
        "x": "Utilisez de petits incréments (100, 110) pour pouvoir insérer des règles plus tard."
      },
      "73f07dba-0adf-41d6-a9da-bfbd073858f1": {
        "a": "ACL réseau, dans le cadre du scénario décrit dans la question posée ici",
        "q": "Il vous faut des règles de refus explicites à la frontière du sous-réseau. Quel contrôle ?",
        "wrong": [
          "Groupe de sécurité, pour la charge de travail décrite dans le scénario présenté",
          "WAF",
          "Table de routage"
        ],
        "x": "Les NACL sont le filtre sans état au niveau du sous-réseau avec règles Allow et Deny numérotées ; les groupes de sécurité sont avec état et Allow seulement, donc ils ne peuvent pas refuser."
      },
      "44fb5110-b827-4ed9-b3bd-f8e0de547c7f": {
        "a": "AWS Client VPN ou VPN site à site vers le VPC",
        "q": "Comment les utilisateurs sur site obtiennent-ils un accès privé à un ALB interne ?",
        "wrong": [
          "Rendre l'ALB face à Internet, publiquement et définitivement",
          "Utiliser CloudFront",
          "Ouvrir l'ALB à 0.0.0.0/0, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Client VPN fournit un accès authentifié par TLS mutuel aux ressources du VPC."
      },
      "a0c49dda-3006-4d21-ab4c-68343b5e17a3": {
        "a": "Elle écrase toute politique de compartiment ou ACL qui rendrait les compartiments publics",
        "q": "Que fait l'activation de S3 Block Public Access au niveau du compte ?",
        "wrong": [
          "Elle chiffre tous les objets, afin que leur contenu reste secret même si une politique de compartiment les ouvre",
          "Elle active le versionnement",
          "Elle supprime les compartiments publics, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Un garde-fou préventif ; à activer par défaut dans chaque compte."
      },
      "8b3d3967-29a3-49a9-83b2-df07b040660a": {
        "a": "Changer son groupe de sécurité pour l'isoler (retirer entrée et sortie)",
        "q": "Une instance EC2 a été compromise. Quel est le confinement réseau le plus rapide ?",
        "wrong": [
          "Supprimer le VPC, mettant hors ligne chaque instance, base de données et répartiteur de charge qu'il contient à la fois",
          "Redémarrer l'instance, pour la charge de travail décrite dans le scénario présenté, dans le cadre du scénario décrit dans la question posée ici",
          "L'ignorer, pour les utilisateurs visés par le scénario présenté ici même, selon les exigences précises énoncées dans la question posée"
        ],
        "x": "Plus rapide et réversible que la terminaison ; préservez l'instance pour l'analyse forensique."
      },
      "693ed71d-b6e4-43a9-a01e-c0c2ec973e1e": {
        "a": "IAM Access Analyzer",
        "q": "Quel service signale les clés d'accès exposées et les accès entre comptes non voulus ?",
        "wrong": [
          "GuardDuty, pour l'application précise dont il est question dans ce cas",
          "Macie, pour la charge de travail décrite dans le scénario présenté",
          "Inspector, qui analyse les instances EC2 et les images de conteneurs à la recherche de vulnérabilités logicielles et de chemins réseau exposés"
        ],
        "x": "Il valide aussi les politiques par rapport aux bonnes pratiques."
      },
      "f05a4fd9-7e76-47ac-b5a6-db38c94c57c4": {
        "a": "À plusieurs couches : groupes de sécurité, NACL, WAF et pare-feu d'hôte",
        "q": "Pour la défense en profondeur, où le filtrage de paquets doit-il avoir lieu ?",
        "wrong": [
          "Seulement à la NACL",
          "Seulement dans WAF",
          "Le filtrage est inutile avec le chiffrement, puisque le chiffrement protège tout"
        ],
        "x": "Aucun contrôle unique ne devrait être la seule barrière."
      },
      "4dccc8d0-3126-45fa-8424-37426e364d17": {
        "a": "Une passerelle NAT (ou un point de terminaison VPC) pour la sortie Internet depuis les sous-réseaux privés",
        "q": "Une Lambda dans un VPC doit appeler une API HTTPS tierce. Qu'est-ce qui est requis ?",
        "wrong": [
          "Une passerelle Internet sur la Lambda, attachant la fonction directement à l'Internet public, pour la charge de travail décrite dans le scénario présenté",
          "Une IP publique sur la Lambda",
          "Rien ; Lambda a toujours Internet"
        ],
        "x": "Lambda dans un VPC perd l'accès Internet par défaut ; fournissez une route de sortie."
      },
      "ed47ae68-acc9-43b5-a843-90bb42e3636e": {
        "a": "Condition de politique de compartiment sur aws:SourceVpc ou aws:SourceVpce",
        "q": "Comment restreindre l'accès S3 pour qu'il ne fonctionne que depuis votre VPC ?",
        "wrong": [
          "Un groupe de sécurité sur le compartiment, filtrant les requêtes par IP source avant que S3 n'évalue l'appel",
          "Une NACL sur S3, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
          "Des utilisateurs IAM seulement, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Combiné à un point de terminaison VPC, S3 ne traverse jamais l'Internet public."
      }
    },
    "summary": "Groupes de sécurité et NACL, WAF, Shield, PrivateLink et connectivité privée. (Domaine 1)",
    "title": "VPC et sécurité réseau"
  },
  "saa-data-protection": {
    "cards": {
      "e268ebda-46e8-4688-91e3-47554d679baa": {
        "a": "SSE-S3 utilise des clés gérées par S3 ; SSE-KMS utilise des clés KMS que vous contrôlez avec des pistes d'audit",
        "q": "Quelle est la différence entre SSE-S3 et SSE-KMS ?",
        "wrong": [
          "SSE-S3 est côté client",
          "SSE-KMS est gratuit",
          "Ils sont identiques, tous deux utilisant des clés que S3 gère sans contrôle client ni piste d'audit"
        ],
        "x": "SSE-KMS ajoute la journalisation CloudTrail de l'usage des clés et des politiques de clé granulaires."
      },
      "6cfbd00a-5140-4fd7-97fa-54cc524f924a": {
        "a": "Quand vous devez fournir et gérer vos propres clés de chiffrement à chaque requête",
        "q": "Quand devez-vous utiliser SSE-C plutôt que SSE-S3 ?",
        "wrong": [
          "Quand vous voulez que S3 génère et renouvelle les clés pour vous, pour la charge de travail décrite dans le scénario présenté",
          "Pour la rotation automatique",
          "SSE-C est déprécié"
        ],
        "x": "Vous fournissez la clé à chaque requête ; S3 ne la stocke jamais."
      },
      "c50799a7-33c9-4af0-8cf8-4e061f913aa6": {
        "a": "Des données chiffrées avec une clé de données elle-même chiffrée par une clé maîtresse KMS",
        "q": "Qu'est-ce que le chiffrement par enveloppe ?",
        "wrong": [
          "Chiffrer les paquets réseau, en enveloppant la clé de chiffrement de chaque paquet dans la clé de session TLS qui protège la connexion",
          "Hacher les mots de passe deux fois, selon les exigences précises énoncées dans la question posée, pour l'application précise dont il est question dans ce cas",
          "La terminaison TLS, dans la région sélectionnée, pour le service décrit dans ce cas, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Les clés de données font le chiffrement de masse localement ; KMS protège les clés."
      },
      "e15ed8f6-1247-4037-9cca-0a07fb83f060": {
        "a": "La rotation automatique pour les clés symétriques gérées par le client",
        "q": "Une entreprise a besoin d'une rotation automatique et planifiée de ses clés de chiffrement. Quelle fonction KMS ?",
        "wrong": [
          "Le remplacement manuel des clés, en créant une nouvelle clé chaque année et en rechiffrant tout à la main",
          "SSE-S3 seulement, pour la charge de travail décrite dans le scénario présenté, pour l'application précise dont il est question dans ce cas",
          "CloudHSM exclusivement, selon les exigences précises énoncées dans la question posée"
        ],
        "x": "Activez-la sur la clé gérée par le client ; la période est configurable (90 à 2 560 jours, un an par défaut) et la rotation est transparente pour les applications."
      },
      "e363ce3a-ef4c-475c-8467-60f7dbf8ccfc": {
        "a": "AWS Secrets Manager avec rotation automatique",
        "q": "Où les identifiants de base de données d'une application doivent-ils être stockés ?",
        "wrong": [
          "Codés en dur dans le code source, dans le cadre du scénario décrit dans la question posée ici",
          "Dans un compartiment S3",
          "Dans des variables d'environnement en texte clair, lisibles par quiconque peut inspecter le processus en cours"
        ],
        "x": "Parameter Store SecureString est moins cher pour la configuration sans rotation ; Secrets Manager renouvelle."
      },
      "94634f30-da16-44c4-bf58-29bf7e434e47": {
        "a": "Secrets Manager ajoute la rotation automatique et le partage entre comptes ; Parameter Store est moins cher pour la configuration simple",
        "q": "Secrets Manager contre Systems Manager Parameter Store ?",
        "wrong": [
          "Parameter Store renouvelle les secrets",
          "Parameter Store ajoute la rotation automatique et le partage entre comptes ; Secrets Manager est moins cher pour la configuration simple, pour la charge de travail décrite dans le scénario présenté",
          "Secrets Manager est gratuit"
        ],
        "x": "Utilisez Parameter Store pour la configuration non secrète, Secrets Manager pour les identifiants."
      },
      "5cca4960-828e-4962-93d1-b54381d1259e": {
        "a": "CloudTrail journalise chaque appel d'API KMS (avec SSE-KMS, pas SSE-S3), dans le cadre du scénario décrit dans la question posée ici",
        "q": "Comment prouver qui a accédé à une clé KMS et quand ?",
        "wrong": [
          "Les métriques CloudWatch",
          "Les journaux d'accès S3",
          "Cela ne peut pas être audité, puisque l'usage des clés ne laisse aucune trace dans le compte"
        ],
        "x": "L'audit de l'usage des clés est une raison majeure de choisir SSE-KMS plutôt que SSE-S3."
      },
      "08d6fb5b-6429-44e4-846a-e87a65514cfd": {
        "a": "Des certificats TLS publics gratuits avec renouvellement automatique pour les services AWS",
        "q": "Que fournit ACM (Certificate Manager) ?",
        "wrong": [
          "Des certificats de signature de code, utilisés pour signer les binaires afin que les systèmes d'exploitation fassent confiance au logiciel",
          "Des clés SSH, dans la région sélectionnée, pour le service décrit dans ce cas, dans le cadre du scénario décrit dans la question posée ici",
          "Un service DNS, en environnement de production, pour le service concerné ici, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "À utiliser avec ALB, CloudFront et API Gateway ; autorité de certification privée disponible pour les certificats internes."
      },
      "4a28fa22-081e-486b-8ec8-d4b33a677d18": {
        "a": "Activer le chiffrement EBS par défaut dans la région (ou par volume avec une clé KMS)",
        "q": "Les volumes EBS doivent être chiffrés pour la conformité. Comment ?",
        "wrong": [
          "Chiffrer seulement après la création, puisqu'on ne peut pas changer le réglage de chiffrement d'un volume pendant qu'il existe",
          "EBS ne peut pas être chiffré, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté",
          "Utiliser le stockage d'instance à la place, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Les instantanés de volumes chiffrés sont chiffrés aussi."
      },
      "6427cf99-f4df-4b22-a53c-4bcd55791d63": {
        "a": "Conformité WORM : empêcher la suppression ou la modification d'objets pendant une période de rétention",
        "q": "À quoi sert S3 Object Lock ?",
        "wrong": [
          "Des téléversements plus rapides",
          "Un stockage moins cher pour les objets à conserver longtemps, dans le cadre du scénario décrit dans la question posée ici",
          "Le partage public"
        ],
        "x": "Le mode Gouvernance autorise les suppressions privilégiées ; le mode Conformité bloque même root."
      },
      "7cfec907-ac3a-4a62-bc18-4cd2d32a2df0": {
        "a": "Les objets supprimés ou écrasés restent récupérables comme versions antérieures",
        "q": "Comment le versionnement S3 aide-t-il contre les ransomwares ?",
        "wrong": [
          "Le versionnement chiffre les objets",
          "Il empêche toutes les suppressions",
          "Il ne sert qu'aux journaux, gardant les anciens fichiers journaux pendant que les autres objets sont écrasés"
        ],
        "x": "Combinez avec MFA Delete et Object Lock pour une protection forte."
      },
      "a245fcc2-5468-4004-9f17-2598f9631626": {
        "a": "Politique de ressource contrôlant qui peut utiliser et administrer la clé",
        "q": "Une politique de clé KMS est une…",
        "wrong": [
          "Politique d'identité, attachée à un utilisateur ou un rôle pour lui accorder l'autorisation d'utiliser la clé",
          "SCP, selon les exigences précises énoncées dans la question posée, pour l'application précise dont il est question dans ce cas",
          "Groupe de sécurité, pour les utilisateurs visés par le scénario présenté ici même, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Administrateurs de clé contre utilisateurs de clé ; l'usage entre comptes exige l'autorisation de la politique de clé."
      },
      "2adba537-c5ff-4325-82dc-113b519a58c4": {
        "a": "Découvrir et classifier les données sensibles (données personnelles, identifiants) dans S3, pour la charge de travail décrite dans le scénario présenté",
        "q": "Que fait AWS Macie ?",
        "wrong": [
          "Chiffrer EBS",
          "Gérer IAM, contrôlant quels utilisateurs et rôles peuvent lire les données sensibles dans S3",
          "Un pare-feu"
        ],
        "x": "Utilise l'apprentissage automatique ; alerte sur les données sensibles exposées."
      },
      "62528aa8-927e-4a3e-a4be-4c56dd568a46": {
        "a": "À l'ALB ou à CloudFront, avec HTTPS vers les backends au besoin",
        "q": "Où TLS doit-il être terminé pour une application face à Internet ?",
        "wrong": [
          "Sur chaque EC2 manuellement, dans le cadre du scénario décrit dans la question posée ici",
          "TLS est inutile en interne, puisque le trafic interne reste privé",
          "À la passerelle NAT"
        ],
        "x": "Décharge la cryptographie des instances ; ACM fournit des certificats gratuits."
      },
      "a419bcfe-7508-43da-94d7-910b07d88e0d": {
        "a": "Prendre un instantané, le copier avec le chiffrement activé, restaurer vers une nouvelle instance",
        "q": "Comment chiffrer une base RDS existante non chiffrée ?",
        "wrong": [
          "Activer une case sur la base en ligne, chiffrant l'instance en cours sur place sans redémarrage",
          "Redémarrer l'instance",
          "Elle se chiffre automatiquement"
        ],
        "x": "Vous ne pouvez pas chiffrer une instance existante sur place."
      },
      "d628cacc-ec19-4fdb-9590-461b107157cc": {
        "a": "CloudHSM (HSM dédié) ou KMS avec magasin de clés externe, pour l'application précise dont il est question dans ce cas",
        "q": "Une entreprise doit garder ses clés de chiffrement dans du matériel mono-locataire. Quelle option ?",
        "wrong": [
          "SSE-S3",
          "Les clés par défaut gérées par AWS, qui tournent sur du matériel mono-locataire dédié pour chaque client",
          "ACM"
        ],
        "x": "CloudHSM donne un contrôle matériel exclusif ; les magasins de clés personnalisés KMS peuvent s'appuyer sur CloudHSM."
      },
      "54ec26d3-e69c-44a4-bea5-f685cce581c6": {
        "a": "Elle chiffre automatiquement tous les nouveaux objets avec SSE-S3 ou SSE-KMS",
        "q": "Que fait l'activation du chiffrement par défaut d'un compartiment S3 ?",
        "wrong": [
          "Elle chiffre les objets existants rétroactivement, rechiffrant tout ce qui est déjà dans le compartiment d'un coup",
          "Elle désactive le versionnement, pour l'application précise dont il est question dans ce cas",
          "Elle rend le compartiment public, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Depuis janvier 2023, S3 applique SSE-S3 à tous les nouveaux objets par défaut ; régler le défaut du compartiment permet de choisir SSE-KMS à la place. Cela s'applique aux nouveaux téléversements, pas aux objets existants."
      },
      "7de83cf0-8992-4d6f-a988-571b430fbbf5": {
        "a": "Utiliser KMS avec des points de terminaison FIPS dans une région conforme",
        "q": "Une application a besoin d'une cryptographie validée FIPS. Quelle considération KMS ?",
        "wrong": [
          "SSE-S3 seulement",
          "Aucune action spéciale, puisque chaque point de terminaison est validé, pour l'application précise dont il est question dans ce cas",
          "Désactiver CloudTrail, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Les HSM KMS sont validés FIPS 140-3 niveau 3, et KMS offre des points de terminaison FIPS ; vérifiez la portée de conformité de la région."
      }
    },
    "summary": "KMS, options SSE, Secrets Manager, ACM et protection S3. (Domaine 1)",
    "title": "Chiffrement et protection des données"
  },
  "saa-ha-compute": {
    "cards": {
      "b300be4d-db54-40f6-a412-512a7c3e2078": {
        "a": "Déploiement multi-AZ : ALB entre AZ avec un groupe Auto Scaling couvrant les sous-réseaux",
        "q": "Une application doit survivre à la panne d'une AZ sans intervention manuelle. Quelle conception ?",
        "wrong": [
          "Une seule AZ avec sauvegardes, restaurant toute la pile depuis la sauvegarde si cette AZ tombe",
          "Une grande instance EC2",
          "Un runbook de basculement manuel"
        ],
        "x": "L'ALB route autour des AZ en panne ; l'ASG remplace les instances automatiquement."
      },
      "7397e4b5-e76d-4ee2-86de-3945294a6b2c": {
        "a": "Performance extrême, IP statiques ou trafic TCP/UDP non HTTP",
        "q": "ALB contre NLB : quand choisir le NLB ?",
        "wrong": [
          "Routage par chemin requis, dans le cadre du scénario décrit dans la question posée ici",
          "Routage par hôte requis",
          "Seulement pour les charges HTTP, puisqu'il inspecte chemins et en-têtes pour router chaque requête"
        ],
        "x": "Le NLB gère des millions de requêtes par seconde à la couche 4 avec une latence ultra-faible."
      },
      "d9da9fee-068c-4a8e-955f-b9a0a62ed938": {
        "a": "Les groupes cibles contrôlent la santé des instances pour le répartiteur de charge ; Route 53 contrôle les points de terminaison pour le basculement DNS",
        "q": "Quelle est la différence entre les contrôles de santé de groupe cible et ceux de Route 53 ?",
        "wrong": [
          "Ils sont identiques",
          "Route 53 ne contrôle que S3, sondant la santé de chaque compartiment avant de répondre à toute requête DNS du domaine, pour la charge de travail décrite dans le scénario présenté",
          "Les groupes cibles contrôlent le DNS, dans la région sélectionnée, pour le service décrit dans ce cas, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Les deux retirent les cibles défaillantes de la rotation à leur propre couche."
      },
      "1923e875-9398-44c3-bf08-c5158a1eafd4": {
        "a": "Mise à l'échelle par suivi de cible sur ALBRequestCountPerTarget",
        "q": "Un groupe Auto Scaling doit évoluer selon le nombre de requêtes par cible. Quelle politique ?",
        "wrong": [
          "Mise à l'échelle planifiée seulement",
          "Mise à l'échelle manuelle par l'équipe d'astreinte, pour l'application précise dont il est question dans ce cas",
          "Mise à l'échelle par étapes sur le CPU seulement, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Maintient une charge stable par instance en ajoutant ou retirant de la capacité."
      },
      "f1148afe-5707-4587-8378-ecd540a25b87": {
        "a": "Il la termine et lance un remplacement depuis le modèle de lancement",
        "q": "Comment un ASG remplace-t-il une instance défaillante ?",
        "wrong": [
          "Il répare le système d'exploitation sur place et le redémarre, pour la charge de travail décrite dans le scénario présenté",
          "Il redémarre pour toujours",
          "Il notifie mais n'agit pas"
        ],
        "x": "Les contrôles de santé combinent l'état EC2 avec les contrôles de santé ELB optionnels."
      },
      "773419be-942e-4183-8bfc-a37d02b6a286": {
        "a": "Le basculement DNS actif-passif vers un point de terminaison de secours",
        "q": "Le routage de basculement Route 53 sert à…",
        "wrong": [
          "Un équilibrage de charge égal entre chaque point de terminaison sain, dans le cadre du scénario décrit dans la question posée ici",
          "La restriction géographique, pour la charge de travail décrite dans le scénario présenté",
          "La latence la plus faible toujours, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Les contrôles de santé déterminent quand basculer vers le secondaire."
      },
      "3e58a425-69ef-4a2f-941b-285288e5f097": {
        "a": "Les déploiements bleu/vert et les versions canari via DNS",
        "q": "Le routage pondéré dans Route 53 est utile pour…",
        "wrong": [
          "Bloquer des pays, refusant les réponses DNS aux utilisateurs des régions que l'application ne sert pas",
          "Le basculement seulement",
          "Les sites web statiques"
        ],
        "x": "Déplacez 10 % du trafic vers la nouvelle version, puis augmentez."
      },
      "430657be-bc08-4aad-a7c3-b8b72f0d8069": {
        "a": "La géolocalisation route selon l'emplacement de l'utilisateur ; la géoproximité route selon la distance avec contrôle de biais",
        "q": "Routage par géolocalisation contre géoproximité ?",
        "wrong": [
          "Ils sont identiques",
          "La géolocalisation est plus rapide",
          "La géoproximité exige CloudFront, puisque seul le CDN sait à quelle distance chaque utilisateur se trouve d'un point de terminaison"
        ],
        "x": "La géoproximité peut déplacer le trafic graduellement entre régions."
      },
      "1c8ccb68-db2c-43fb-92b5-8a7b9093dfb1": {
        "a": "Les sessions sont perdues quand les requêtes touchent d'autres instances ou des remplacements",
        "q": "Une application web étatique stocke les sessions sur le disque local. Qu'est-ce qui casse à la mise à l'échelle ?",
        "wrong": [
          "Rien ne casse, car l'ALB copie les sessions entre instances, pour la charge de travail décrite dans le scénario présenté",
          "L'ALB tombe",
          "Les sessions se répliquent automatiquement"
        ],
        "x": "Correctif : stocker les sessions dans ElastiCache/DynamoDB, ou activer la persistance ALB."
      },
      "78c0ac00-3597-4582-a1f0-90c4341ecfef": {
        "a": "Mettre le lancement ou la terminaison d'instance en pause pour des actions personnalisées (réchauffement, drainage de journaux)",
        "q": "Quel est le but des crochets de cycle de vie ASG ?",
        "wrong": [
          "Des lancements plus rapides, sautant le réchauffement afin que les nouvelles instances servent le trafic dès leur démarrage, pour l'application précise dont il est question dans ce cas",
          "Des instances moins chères, dans la région sélectionnée, pour le service décrit dans ce cas, dans le cadre du scénario décrit dans la question posée ici",
          "Chiffrer les volumes"
        ],
        "x": "Par ex. finir les requêtes en cours avant la terminaison."
      },
      "f02cd9ae-64b7-4d07-8883-25fde89cdcfa": {
        "a": "La secours Multi-AZ (synchrone) bascule automatiquement ; les réplicas en lecture non",
        "q": "RDS Multi-AZ contre réplica en lecture : lequel fournit le basculement automatique ?",
        "wrong": [
          "Les réplicas en lecture basculent automatiquement, promouvant un réplica dès que le primaire cesse de répondre",
          "Aucun ne fournit la haute disponibilité, pour l'application précise dont il est question dans ce cas",
          "Les deux sont identiques, selon les exigences précises énoncées dans la question posée, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Les réplicas en lecture mettent les lectures à l'échelle et peuvent être promues manuellement."
      },
      "70966ed3-563a-4486-9245-5b34323a3f0c": {
        "a": "Au moins deux ; trois de préférence",
        "q": "Combien d'AZ un VPC de production doit-il couvrir au minimum ?",
        "wrong": [
          "Une suffit",
          "Toutes les AZ de la région",
          "Les AZ n'ont pas d'importance, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Deux AZ survivent à la panne d'une AZ ; trois tolère davantage et équilibre mieux l'ASG."
      },
      "c586326d-cb6d-4ec8-97ce-0c0cd1366f0b": {
        "a": "Déployer des appliances virtuelles tierces (pare-feu, IDS) de façon transparente",
        "q": "À quoi sert un Gateway Load Balancer ?",
        "wrong": [
          "Le routage du trafic web, envoyant les requêtes HTTP vers le bon backend selon le chemin et l'hôte",
          "La résolution DNS",
          "Le stockage objet"
        ],
        "x": "Encapsulation GENEVE ; fait évoluer les appliances selon la demande."
      },
      "3513bf79-d92a-48a5-a623-6476c459a0d8": {
        "a": "Persistance du groupe cible ALB (témoins basés sur la durée)",
        "q": "Une application a besoin d'affinité de session. Où se configure-t-elle ?",
        "wrong": [
          "Enregistrements pondérés Route 53 avec un TTL court, pour l'application précise dont il est question dans ce cas",
          "CloudFront seulement",
          "Les groupes de sécurité"
        ],
        "x": "Préférez une conception sans état ; n'utilisez la persistance que si requise."
      },
      "0bef487a-77f9-44ca-95c2-0b6aa43d3abb": {
        "a": "Le drainage des connexions (délai de désinscription) les laisse se terminer, pour l'application précise dont il est question dans ce cas",
        "q": "Qu'arrive-t-il aux requêtes en cours pendant une réduction ASG ?",
        "wrong": [
          "Elles sont tuées instantanément, coupant chaque connexion ouverte dès que l'instance quitte le groupe",
          "Elles réessaient automatiquement",
          "L'ASG se met en pause"
        ],
        "x": "300 s par défaut sur les groupes cibles ALB ; réglez selon les besoins de l'application."
      },
      "4a12e448-d616-4e3c-92af-d73a8de9ebfb": {
        "a": "La placer derrière un ALB dans un ASG avec min=1/max=1, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
        "q": "Une application héritée mono-instance ne peut pas évoluer mais doit se rétablir seule d'une panne d'AZ. Comment ?",
        "wrong": [
          "Une instance plus grande",
          "Plus d'EBS",
          "Rien ne peut être fait, puisqu'une seule instance n'a aucune secours pour prendre le relais quand son AZ tombe"
        ],
        "x": "L'ASG remplace l'instance automatiquement si l'AZ ou l'instance tombe."
      },
      "0a042660-0464-45c6-bdd7-98c84b6d125e": {
        "a": "Contrôles de préparation et contrôles de routage pour le basculement multi-régions",
        "q": "À quoi sert Route 53 Application Recovery Controller ?",
        "wrong": [
          "Un pare-feu DNS, bloquant les domaines malveillants avant que toute requête ne quitte le VPC",
          "Un CDN, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté",
          "Un service de sauvegarde, pour l'application précise dont il est question dans ce cas, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Le déplacement zonal éloigne rapidement le trafic d'une AZ dégradée."
      },
      "7983c578-5e6b-415a-8905-d9cffe8e192b": {
        "a": "Rétablissement automatique si une AZ a des problèmes, sans coût supplémentaire",
        "q": "Pourquoi répartir les instances ASG entre AZ même pour une charge de développement ?",
        "wrong": [
          "C'est plus cher, car chaque AZ est facturée séparément, dans le cadre du scénario décrit dans la question posée ici",
          "Le développement n'a jamais besoin de haute disponibilité, pour l'application précise dont il est question dans ce cas",
          "Les AZ sont plus lentes, pour les utilisateurs visés par le scénario présenté ici même, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Des AZ équilibrées sont la bonne pratique par défaut."
      }
    },
    "summary": "Multi-AZ, ALB/NLB, Auto Scaling et routage Route 53. (Domaine 2)",
    "title": "Calcul hautement disponible"
  },
  "saa-decoupling": {
    "cards": {
      "0d188eca-1ef4-45d5-9c98-bc9b1a491d38": {
        "a": "File SQS entre le niveau web et les travailleurs (tampon)",
        "q": "Un niveau web reçoit des pointes de trafic qui submergent le backend. Quel motif absorbe les rafales ?",
        "wrong": [
          "Des instances EC2 plus grandes",
          "Des appels API synchrones, laissant le niveau web attendre chaque réponse du backend avant de répondre à l'utilisateur",
          "Plus d'ALB"
        ],
        "x": "La file découple les producteurs des consommateurs ; les travailleurs évoluent indépendamment."
      },
      "b846c2c3-b190-482c-93fc-bc773ef56841": {
        "a": "Standard : ordre au mieux, au moins une fois ; FIFO : ordre strict et déduplication",
        "q": "Files SQS standard contre FIFO ?",
        "wrong": [
          "FIFO est moins cher, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté",
          "Standard garantit l'ordre, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
          "Ils sont identiques, livrant chacun chaque message exactement une fois dans l'ordre, en environnement de production, pour le service concerné ici"
        ],
        "x": "FIFO a un débit moindre (300 TPS par défaut, plus en mode par lots)."
      },
      "c5ce6742-b8e0-42bc-bd86-2bef0894ec6e": {
        "a": "Isoler les messages qui échouent au traitement après le nombre maximal de réceptions",
        "q": "À quoi sert une file de lettres mortes SQS ?",
        "wrong": [
          "Supprimer les anciens messages, effaçant tout ce qui est resté dans la file au-delà de sa période de rétention",
          "Une livraison plus rapide, dans la région sélectionnée, pour le service décrit dans ce cas, pour l'application précise dont il est question dans ce cas",
          "Le chiffrement, pour les utilisateurs visés par le scénario présenté ici même, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Vous alerte sur les messages empoisonnés sans bloquer la file."
      },
      "83ac9964-92c5-40bd-9ebb-efbd25b2db08": {
        "a": "Diffusion : un message vers de nombreux abonnés (modèle poussé), dans le cadre du scénario décrit dans la question posée ici",
        "q": "Quand devez-vous utiliser SNS plutôt que SQS ?",
        "wrong": [
          "Ordre strict requis",
          "Des travailleurs en mode tirage qui sondent les tâches à leur rythme",
          "Exactement une fois requis"
        ],
        "x": "Les sujets SNS poussent vers les files SQS, Lambda, le courriel, les SMS et les points de terminaison HTTP."
      },
      "d1dcdd31-265a-4bff-bbc5-d97014a324f6": {
        "a": "Un message reçu se cache pendant le délai ; s'il n'est pas supprimé, il réapparaît",
        "q": "Comment les délais de visibilité SQS empêchent-ils le traitement en double ?",
        "wrong": [
          "Ils suppriment les messages, pour l'application précise dont il est question dans ce cas, dans le compte concerné, pour la charge décrite dans ce cas",
          "Ils chiffrent les messages, dans le cadre du scénario décrit dans la question posée ici",
          "Ils ordonnent les messages, triant la file afin que chaque consommateur les reçoive en séquence"
        ],
        "x": "Réglez le délai plus long que le temps de traitement ; utilisez des battements de cœur pour les longues tâches."
      },
      "f60f004d-a880-4c78-a58e-8c596bf5a8db": {
        "a": "Step Functions (orchestration par machine à états), pour l'application précise dont il est question dans ce cas",
        "q": "Un flux de commandes a des étapes séquentielles avec réessais et approbation humaine. Quel service ?",
        "wrong": [
          "SQS seul, enchaînant des files afin que la sortie de chaque étape devienne l'entrée de la suivante",
          "SNS seul",
          "Cron EC2"
        ],
        "x": "Flux visuels avec gestion d'erreurs, réessais et états d'attente intégrés."
      },
      "517f96a6-fd7b-46d7-8621-b2875946f713": {
        "a": "Routage événementiel avec règles, filtrage et sources d'événements SaaS",
        "q": "EventBridge contre SNS : quand choisir EventBridge ?",
        "wrong": [
          "Diffusion simple seulement, copiant chaque événement à chaque abonné sans filtrage ni règles",
          "FIFO requis",
          "Livraison SMS"
        ],
        "x": "Les bus d'événements routent les événements vers des cibles selon des motifs ; excellents pour la chorégraphie."
      },
      "982a2231-613e-4875-a128-6947702fd020": {
        "a": "Gérer les livraisons en double en sécurité ; les files standard livrent au moins une fois",
        "q": "Qu'est-ce qui rend les consommateurs idempotents, et pourquoi SQS l'exige-t-il ?",
        "wrong": [
          "SQS ne duplique jamais",
          "Rejeter les messages en double à la file ; les files FIFO et standard livrent toutes deux exactement une fois",
          "Seul FIFO en a besoin"
        ],
        "x": "Concevez les travailleurs afin que retraiter le même message soit inoffensif."
      },
      "0f9e9e3c-6856-498e-93e3-cbbecb2b655c": {
        "a": "Événement S3 → file SQS → Lambda (tamponné, avec DLQ et réessais)",
        "q": "Une Lambda traite les téléversements S3 mais l'étranglement cause des pertes de données. Qu'est-ce qui corrige cela ?",
        "wrong": [
          "Plus de mémoire Lambda, laissant chaque invocation traiter de plus grands lots avant que l'étranglement ne s'enclenche",
          "Des compartiments S3 plus grands, pour l'application précise dont il est question dans ce cas",
          "Désactiver le versionnement"
        ],
        "x": "S3→Lambda direct a des réessais limités ; une file absorbe les pointes."
      },
      "476448bf-7c95-40ea-b71a-590fa1e997d0": {
        "a": "Le sondage long attend jusqu'à 20 s les messages, réduisant coût et latence",
        "q": "Sondage court contre sondage long dans SQS ?",
        "wrong": [
          "Le sondage court est moins cher, puisqu'il revient immédiatement au lieu de garder la connexion ouverte",
          "Aucune différence",
          "Le sondage long perd des messages, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Le sondage long est presque toujours le bon choix."
      },
      "1ac5e71d-2382-4944-af55-820818105fca": {
        "a": "Sujet SNS avec trois abonnements de files SQS",
        "q": "Comment diffuser un événement de commande aux travailleurs inventaire, facturation et expédition ?",
        "wrong": [
          "Une file SQS partagée, laissant inventaire, facturation et expédition tirer chacun les mêmes messages",
          "Invocations Lambda directes, dans le cadre du scénario décrit dans la question posée ici",
          "Notifications par courriel"
        ],
        "x": "Chaque équipe consomme indépendamment ; ajoutez ou retirez des abonnés librement."
      },
      "f492f4f6-0f88-4734-844d-596f91bdcbdf": {
        "a": "Step Functions avec capture/réessai et états compensateurs",
        "q": "Une saga entre microservices a besoin de compensation en cas d'échec. Quel service AWS ?",
        "wrong": [
          "SQS FIFO avec une file de lettres mortes pour les échecs",
          "RDS",
          "CloudFront"
        ],
        "x": "Orchestre les transactions distribuées avec logique de retour arrière."
      },
      "96722e8f-5d6c-441d-9400-14b91a7f3ba2": {
        "a": "Invocations planifiées de type cron de plus de 200 cibles AWS",
        "q": "À quoi sert EventBridge Scheduler ?",
        "wrong": [
          "Démarrer et arrêter les instances EC2 selon un horaire seulement",
          "Les mises à jour DNS",
          "Une file"
        ],
        "x": "Remplace les règles CloudWatch Events planifiées avec plus de flexibilité."
      },
      "bd059a7e-df84-4bab-9285-0b44bdf03d64": {
        "a": "SQS FIFO avec MessageGroupId par client",
        "q": "Les messages doivent être traités dans l'ordre exact par client. Quelle conception ?",
        "wrong": [
          "SQS standard, dans le cadre du scénario décrit dans la question posée ici",
          "SNS",
          "Kinesis est la seule option, puisque seul un flux peut garder les enregistrements d'un client en ordre"
        ],
        "x": "L'ordre est garanti au sein d'un groupe ; les groupes traitent en parallèle."
      },
      "46aba19d-a9b9-4107-8750-b5c1e009ea21": {
        "a": "SQS avec concurrence de consommateurs étranglée plus temporisation exponentielle, dans le cadre du scénario décrit dans la question posée ici",
        "q": "Comment gérer une API en aval qui limite le débit de vos travailleurs ?",
        "wrong": [
          "Plus de travailleurs, traitant les messages plus vite afin que l'API en aval ne soit jamais submergée",
          "Des instances plus grandes",
          "Ignorer les limites"
        ],
        "x": "La file lisse les rafales ; la temporisation respecte les limites de l'API."
      },
      "06f78a55-09e2-4f48-b694-a997adb96096": {
        "a": "14 jours, pour la charge de travail décrite dans le scénario présenté",
        "q": "Quelle est la période de rétention maximale des messages SQS ?",
        "wrong": [
          "1 jour",
          "Illimitée, pour les utilisateurs visés par le scénario présenté ici même, pour l'application précise dont il est question dans ce cas",
          "30 jours"
        ],
        "x": "Le défaut est de 4 jours ; les DLQ préservent les messages en échec pour analyse."
      },
      "43cc218a-e766-4e95-af7f-08e8f15c71c7": {
        "a": "Streaming ordonné, rejouable et à haut débit avec plusieurs consommateurs",
        "q": "Quand choisiriez-vous Kinesis Data Streams plutôt que SQS ?",
        "wrong": [
          "Des files de tâches simples où chaque message va à un travailleur",
          "Faible débit",
          "Sémantique exactement une fois"
        ],
        "x": "Kinesis conserve les enregistrements de 24 h à 365 jours et prend en charge l'analytique en temps réel."
      },
      "ee59b609-d5f3-49b7-8c3a-ce11d23fa196": {
        "a": "La panne ou la lenteur d'un composant ne se propage pas aux autres, dans le cadre du scénario décrit dans la question posée ici",
        "q": "Le principal bénéfice de résilience d'une architecture découplée ?",
        "wrong": [
          "C'est moins cher",
          "C'est plus simple",
          "Aucune surveillance nécessaire, puisque les composants découplés signalent leurs propres pannes sans tableaux de bord"
        ],
        "x": "Les files et les motifs asynchrones isolent les fautes et permettent une mise à l'échelle indépendante."
      }
    },
    "summary": "SQS, SNS, EventBridge et Step Functions pour des flux résilients. (Domaine 2)",
    "title": "Découplage avec files et événements"
  },
  "saa-backup-dr": {
    "cards": {
      "6c5f7ab4-c718-4b28-8337-cb55d7327601": {
        "a": "RTO : à quelle vitesse reprendre ; RPO : quelle perte de données est acceptable, pour la charge de travail décrite dans le scénario présenté",
        "q": "RTO contre RPO ?",
        "wrong": [
          "La même chose",
          "Le RTO concerne le coût, mesurant combien la reprise elle-même coûte à l'entreprise par heure",
          "Le RPO concerne la vitesse"
        ],
        "x": "RTO 4 h / RPO 1 h signifie de retour en ligne en 4 heures en perdant au plus 1 heure de données."
      },
      "e6e29700-b4db-4bee-a49c-b4509b1b9e87": {
        "a": "Sauvegarde et restauration, pour l'application précise dont il est question dans ce cas, dans le cadre du scénario décrit dans la question posée ici",
        "q": "Stratégie de reprise la moins chère — et la plus lente à reprendre ?",
        "wrong": [
          "Multi-site",
          "Veille chaude, avec une copie réduite déjà en marche et prête à prendre le trafic",
          "Veilleuse"
        ],
        "x": "Puis veilleuse, veille chaude et multi-site actif/actif par coût et vitesse croissants."
      },
      "e87dff4b-749e-4725-a799-3a62b58448c7": {
        "a": "Cœur minimal (par ex. base répliquée) toujours en marche ; monter en charge au basculement",
        "q": "Qu'est-ce que la reprise en veilleuse ?",
        "wrong": [
          "Un environnement dupliqué complet tournant à capacité de production dans une deuxième région",
          "Aucune réplication",
          "Sauvegardes sur bande, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Plus rapide que sauvegarde/restauration, moins chère que la veille chaude."
      },
      "c97c378c-4518-436b-8270-291963be10db": {
        "a": "La veille chaude tourne réduite ; l'actif/actif tourne à pleine capacité dans les deux",
        "q": "Veille chaude contre multi-site actif/actif ?",
        "wrong": [
          "Ils sont identiques",
          "La veille chaude est plus rapide, puisque sa copie réduite sert déjà le trafic réel, pour la charge de travail décrite dans le scénario présenté",
          "L'actif/actif est moins cher, pour les utilisateurs visés par le scénario présenté ici même, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "L'actif/actif a un RTO quasi nul mais environ le double du coût."
      },
      "a6f9930c-472d-434c-a2ac-c48095e5c09b": {
        "a": "Copie asynchrone d'objets vers une autre région pour le basculement régional",
        "q": "Comment la réplication S3 entre régions aide-t-elle la reprise ?",
        "wrong": [
          "Elle est synchrone, donc une région de basculement détient toujours une copie exacte de chaque objet",
          "Elle remplace les sauvegardes",
          "Même région seulement"
        ],
        "x": "Exige le versionnement ; peut répliquer vers plusieurs destinations."
      },
      "adb3fbbb-214a-4333-9324-2ab7ab58274c": {
        "a": "Automatiques : rétention de 1 à 35 jours avec reprise à un instant donné ; les instantanés manuels persistent jusqu'à suppression",
        "q": "Sauvegardes automatiques RDS contre instantanés manuels ?",
        "wrong": [
          "Le manuel est automatique",
          "Aucune différence",
          "L'automatique dure pour toujours, gardant chaque sauvegarde automatique jusqu'à ce que quelqu'un la supprime à la main, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Copiez les instantanés entre régions pour la reprise."
      },
      "c54a56c0-057b-4bd1-a15f-a2671f64242e": {
        "a": "Sauvegarde centralisée par politiques entre EC2, RDS, EFS, DynamoDB et S3",
        "q": "À quoi sert AWS Backup ?",
        "wrong": [
          "Sauvegarder les instances EC2 seulement, via les AMI, dans le cadre du scénario décrit dans la question posée ici",
          "S3 seulement",
          "Un outil de surveillance, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Une planification, une rétention et un rapport de conformité pour de nombreux services."
      },
      "7d099c5b-a417-48e8-912b-806dbcfc7f4f": {
        "a": "Exercices de basculement dans un environnement isolé",
        "q": "Comment tester un plan de reprise sans impacter la production ?",
        "wrong": [
          "Ne jamais tester, pour la charge de travail décrite dans le scénario présenté",
          "Tester en production, basculant le système réel pendant les heures de bureau pour prouver qu'il fonctionne",
          "Faire confiance à la documentation, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Testez les restaurations régulièrement ; des sauvegardes non testées ne sont pas des sauvegardes."
      },
      "b2211c19-51a7-4ea7-be08-809391ed628f": {
        "a": "Des réplicas en lecture entre régions avec retard inférieur à la seconde et basculement rapide",
        "q": "Aurora Global Database fournit…",
        "wrong": [
          "Une seule région seulement, gardant chaque réplica dans la même région que le cluster primaire, pour l'application précise dont il est question dans ce cas",
          "Aucun réplica, dans la région sélectionnée, pour le service décrit dans ce cas, dans le compte concerné, pour la charge décrite dans ce cas",
          "Sauvegarde sur bande, en environnement de production, pour le service concerné ici, selon les exigences précises énoncées dans la question posée"
        ],
        "x": "RPO d'environ 1 seconde, RTO d'environ 1 minute pour la reprise régionale."
      },
      "2b4af9a7-932b-46c2-8c2d-f81be155992a": {
        "a": "3 copies, 2 supports/types, 1 hors site (par ex. entre régions), pour la charge de travail décrite dans le scénario présenté",
        "q": "Qu'est-ce que la règle de sauvegarde 3-2-1 en termes AWS ?",
        "wrong": [
          "3 régions minimum",
          "2 comptes maximum",
          "1 sauvegarde par jour, gardant une seule copie quotidienne sans deuxième support ni copie hors site"
        ],
        "x": "Versionnement S3 + réplication entre régions + Backup Vault Lock."
      },
      "f5886df2-32ab-415e-aaf9-315a39404719": {
        "a": "WORM : empêche la suppression des sauvegardes avant l'expiration de la rétention",
        "q": "Comment AWS Backup Vault Lock aide-t-il contre les ransomwares ?",
        "wrong": [
          "Il chiffre les sauvegardes avec une clé que seul l'utilisateur root détient, dans le cadre du scénario décrit dans la question posée ici",
          "Il accélère les restaurations, selon les exigences précises énoncées dans la question posée, dans le compte concerné, pour la charge décrite dans ce cas",
          "Il ne concerne que S3"
        ],
        "x": "Même des identifiants administrateur compromis ne peuvent pas supprimer les points de reprise verrouillés."
      },
      "ce905785-c4d0-4c3c-997e-e770af5ad3db": {
        "a": "Aurora Global Database ou tables globales DynamoDB",
        "q": "Une application a besoin d'un RPO de quelques secondes entre régions pour sa base. Quelle option ?",
        "wrong": [
          "Instantanés quotidiens, restaurant la base à l'état d'hier après une coupure régionale",
          "Versionnement S3, pour la charge de travail décrite dans le scénario présenté",
          "Instantanés EBS"
        ],
        "x": "Les deux offrent une réplication multi-régions avec basculement rapide."
      },
      "a2dfa0a1-a171-4648-971f-490aa4daa89e": {
        "a": "Étapes exactes, contrôles de vérification, plan de retour arrière et liste de contacts",
        "q": "Que doit contenir un runbook de basculement ?",
        "wrong": [
          "Seulement des numéros de téléphone, dans le cadre du scénario décrit dans la question posée ici",
          "Aucun retour arrière nécessaire, puisqu'un basculement qui tourne mal peut simplement être laissé en marche",
          "Juste le RTO"
        ],
        "x": "Automatisez avec Systems Manager ou Step Functions quand possible."
      },
      "ffef05d1-8625-4cd4-bd38-0a0cd4ea597d": {
        "a": "Pipeline AMI automatisé (par ex. EC2 Image Builder) selon un calendrier",
        "q": "Comment garder les AMI à jour pour une reprise d'instance rapide ?",
        "wrong": [
          "Constructions manuelles annuelles, reconstruisant chaque image à la main une fois par an qu'elle ait changé ou non",
          "Aucune AMI nécessaire",
          "Utiliser le stockage d'instance"
        ],
        "x": "Des AMI périmées signifient de longs correctifs pendant la reprise."
      },
      "74f5d7fe-50d2-40c7-b277-9262ca9cae86": {
        "a": "Le vrai point de terminaison de l'application, pas seulement le serveur",
        "q": "Les contrôles de santé Route 53 pour le basculement de reprise doivent surveiller…",
        "wrong": [
          "Les métriques CPU et mémoire du serveur, dans le cadre du scénario décrit dans la question posée ici",
          "La facturation",
          "Rien"
        ],
        "x": "Ne basculez que quand l'application est vraiment défaillante ; utilisez des seuils pour éviter les oscillations."
      },
      "32b980a4-52eb-4bc7-bad5-e94daa7c6133": {
        "a": "Instantané : copie de disque à un instant donné ; AMI : instantané plus métadonnées de lancement, pour la charge de travail décrite dans le scénario présenté",
        "q": "Quelle est la différence entre un instantané et une AMI ?",
        "wrong": [
          "Ils sont identiques",
          "Les AMI sont moins chères",
          "Les instantanés lancent des instances, démarrant un nouveau serveur directement depuis une copie de disque à un instant donné"
        ],
        "x": "Les AMI lancent des instances ; les instantanés restaurent des volumes."
      },
      "6f9f4af6-9b1c-41a6-a828-6569d9b7ebbe": {
        "a": "Routage de basculement Route 53 avec contrôles de santé, pour la charge de travail décrite dans le scénario présenté",
        "q": "Pour une application web multi-régions actif/passif, comment le trafic bascule-t-il ?",
        "wrong": [
          "Modifications DNS manuelles, changeant les enregistrements à la main après que quelqu'un remarque la coupure",
          "Anycast BGP seulement",
          "CloudFront seul"
        ],
        "x": "Le TTL DNS contrôle la vitesse à laquelle les clients changent ; gardez les TTL bas."
      },
      "66e3a6c6-6c18-4040-869b-e680f3764440": {
        "a": "La région de destination a besoin d'accéder à une clé KMS valide",
        "q": "Pourquoi les données chiffrées par KMS répliquées entre régions doivent-elles être planifiées soigneusement ?",
        "wrong": [
          "Le chiffrement bloque la réplication, donc les objets chiffrés ne peuvent pas être répliqués entre régions",
          "KMS est global",
          "Aucune action nécessaire"
        ],
        "x": "Utilisez des clés multi-régions ou rechiffrez avec les clés de la région de destination."
      }
    },
    "summary": "RTO/RPO, stratégies DR, Aurora Global et automatisation des sauvegardes. (Domaine 2)",
    "title": "Sauvegarde et reprise après sinistre"
  },
  "saa-storage": {
    "cards": {
      "a7eca3c3-dca7-42b6-8f2a-3d9f378d1458": {
        "a": "Amazon EFS, le système de fichiers partagé managé",
        "q": "Une charge a besoin d'un stockage fichier partagé pour 100 instances EC2 entre AZ. Quel service ?",
        "wrong": [
          "EBS, le stockage bloc d'une instance, dans le cadre du scénario décrit dans la question posée ici",
          "Stockage d'instance éphémère, pour la charge de travail décrite dans le scénario présenté",
          "S3 seul, le stockage objet"
        ],
        "x": "Système de fichiers partagé NFS, évolue automatiquement, multi-AZ."
      },
      "e77fe7b9-72c1-4226-97ca-4e55642b16ab": {
        "a": "EBS persiste indépendamment de l'instance ; le stockage d'instance est éphémère",
        "q": "EBS contre stockage d'instance : la différence clé de durabilité ?",
        "wrong": [
          "Le stockage d'instance est répliqué, dans le cadre du scénario décrit dans la question posée ici",
          "EBS est éphémère, selon les exigences précises énoncées dans la question posée, pour la charge de travail décrite dans le scénario présenté",
          "Les deux persistent, mais le stockage d'instance est plus rapide et survit aux arrêts"
        ],
        "x": "Ne mettez jamais de données irremplaçables sur le stockage d'instance."
      },
      "33574013-2cc5-44fb-8dd0-ddd2febe2866": {
        "a": "io2 Block Express, le SSD à IOPS provisionnées",
        "q": "Quel volume EBS pour une base sensible à la latence exigeant 64 000 IOPS ?",
        "wrong": [
          "gp2, qui plafonne bien en dessous de 64 000 IOPS quelle que soit la taille du volume",
          "st1, le disque dur optimisé débit, pour la charge de travail décrite dans le scénario présenté",
          "sc1, le disque dur froid"
        ],
        "x": "Latence inférieure à la milliseconde et haute durabilité ; gp3 est le défaut polyvalent."
      },
      "7a421cba-b5be-4524-874b-9d5ad0b5bb62": {
        "a": "Des fichiers consultés rarement mais exigeant une récupération en millisecondes",
        "q": "Quand EFS Accès peu fréquent est-il le bon choix ?",
        "wrong": [
          "Des fichiers chauds, consultés constamment et exigeant la récupération la plus rapide qu'offre le système de fichiers",
          "Archivage seulement",
          "Stockage bloc"
        ],
        "x": "Les politiques de cycle de vie déplacent automatiquement les fichiers froids ; moins cher que Standard."
      },
      "af6b5b7a-e032-40b8-b5ac-d170dc32ae1c": {
        "a": "Amazon FSx for Windows File Server, le partage SMB managé",
        "q": "Une charge Windows a besoin d'un stockage partagé SMB sur AWS. Quel service ?",
        "wrong": [
          "EFS, qui sert les mêmes fichiers partagés aux clients Windows via le protocole SMB",
          "S3, le stockage objet, pour l'application précise dont il est question dans ce cas",
          "EBS, le stockage bloc"
        ],
        "x": "SMB natif avec intégration AD ; FSx for Lustre convient au HPC."
      },
      "76b6f5cf-b59c-46f2-912b-95e026aa48da": {
        "a": "S3, le stockage objet du lac de données",
        "q": "S3 contre EFS contre EBS : lequel pour un lac de données interrogé par Athena ?",
        "wrong": [
          "EBS, le disque d'une instance, pour la charge de travail décrite dans le scénario présenté",
          "EFS, le fichier partagé POSIX, pour l'application précise dont il est question dans ce cas",
          "Stockage d'instance éphémère, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Stockage objet à échelle illimitée ; Athena interroge S3 directement."
      },
      "03fe2aae-e0b4-40c2-9660-8b8b495d562f": {
        "a": "Des téléversements plus rapides sur de longues distances via les points de présence CloudFront",
        "q": "À quoi sert S3 Transfer Acceleration ?",
        "wrong": [
          "Des téléchargements plus rapides via un cache régional dans chaque AZ",
          "Un stockage moins cher",
          "Le chiffrement"
        ],
        "x": "Aide les téléverseurs distribués ; à combiner avec le téléversement en plusieurs parties."
      },
      "c59b00ed-9c57-4625-973c-ac422847c88a": {
        "a": "Téléversement en plusieurs parties (parties parallèles)",
        "q": "Comment accélérer les grands téléversements S3 depuis un hôte ?",
        "wrong": [
          "Une instance plus grande, poussant plus de débit réseau par un hôte plus gros pour téléverser plus vite",
          "Plus de compartiments, dans le cadre du scénario décrit dans la question posée ici",
          "Le versionnement, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Améliore le débit et la granularité de réessai pour les grands objets."
      },
      "6873fba3-edfa-4015-b1a6-db6d27c1a2b6": {
        "a": "gp3 découple IOPS et débit de la taille et coûte moins cher, pour l'application précise dont il est question dans ce cas",
        "q": "EBS gp3 contre gp2 : qu'est-ce qui a changé ?",
        "wrong": [
          "gp2 est moins cher, puisque son ancienne tarification donne la même performance pour moins d'argent",
          "Aucune différence",
          "gp3 est un disque dur"
        ],
        "x": "3 000 IOPS de base inclus ; provisionnez le surplus indépendamment."
      },
      "746eda96-b6c6-43bd-81d1-48de7ca12014": {
        "a": "EFS, le système de fichiers POSIX partagé",
        "q": "Un CMS a besoin d'un stockage POSIX partagé entre AZ avec verrouillage de fichiers. Lequel ?",
        "wrong": [
          "S3, le stockage objet",
          "EBS Multi-Attach (limité), pour la charge de travail décrite dans le scénario présenté",
          "Glacier, l'archive froide, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "NFSv4 avec forte cohérence ; se monte sur de nombreuses instances à la fois."
      },
      "3800fa59-7f8c-4a09-8ef6-0aed32555a82": {
        "a": "Transformer les objets S3 à la récupération (expurger les données personnelles, redimensionner les images)",
        "q": "À quoi sert S3 Object Lambda ?",
        "wrong": [
          "Des téléversements plus rapides, poussant les objets dans le compartiment en parties parallèles pour plus de vitesse",
          "Le chiffrement",
          "La réplication"
        ],
        "x": "Aucune duplication de données ; Lambda modifie la réponse GET."
      },
      "5c78fb7a-aaec-4648-85eb-5eab149925fc": {
        "a": "Hybride : les applications sur site ont besoin d'un stockage fichier, volume ou bande adossé au cloud",
        "q": "Quand devez-vous utiliser AWS Storage Gateway ?",
        "wrong": [
          "Des applications cloud seulement, pour les utilisateurs visés par le scénario présenté ici même, pour la charge de travail décrite dans le scénario présenté",
          "Jamais, en environnement de production, pour le service concerné ici, dans le cadre du scénario décrit dans la question posée ici",
          "Seulement pour migrer des bases sur site vers RDS, selon les exigences précises énoncées dans la question posée"
        ],
        "x": "File Gateway présente S3 comme NFS/SMB."
      },
      "2839f111-c3ed-41c6-88d4-c187ccc69988": {
        "a": "Des sauvegardes incrémentales au niveau bloc stockées dans S3",
        "q": "Les instantanés EBS sont…",
        "wrong": [
          "Des copies complètes chaque fois, copiant chaque bloc du volume dans S3 à chaque instantané",
          "Stockés sur le volume, dans le cadre du scénario décrit dans la question posée ici",
          "Jamais chiffrés"
        ],
        "x": "Le premier instantané est complet ; les suivants ne stockent que les blocs modifiés."
      },
      "b9f28df5-1d88-4581-8fd3-15a2fa291c95": {
        "a": "EBS Multi-Attach (io1/io2, instances Nitro, même AZ)",
        "q": "Comment deux instances peuvent-elles partager un volume EBS pour un système de fichiers en cluster ?",
        "wrong": [
          "Tout type EBS, attachant le même volume aux instances en cluster quel que soit le type ou l'hôte",
          "Entre AZ",
          "Avec S3"
        ],
        "x": "Le logiciel de cluster doit gérer les écritures concurrentes."
      },
      "673741ed-76f8-491c-90f8-56c010263114": {
        "a": "Récupérer un sous-ensemble de lignes ou colonnes d'un seul objet",
        "q": "S3 Select contre Athena : quand S3 Select est-il meilleur ?",
        "wrong": [
          "Des jointures entre compartiments, combinant des lignes de nombreux objets dans différents compartiments en un résultat",
          "Un lac de données complet, pour la charge de travail décrite dans le scénario présenté",
          "Aucun filtrage, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "S3 Select filtre un objet côté serveur ; Athena interroge de nombreux objets en SQL. Notez qu'AWS a fermé S3 Select aux nouveaux clients en juillet 2024 et recommande Athena ou S3 Object Lambda à la place."
      },
      "7652c10e-43a1-448e-9bb4-f86c1d3bef6a": {
        "a": "Des motifs sûrs de lecture immédiatement après écriture sans contournements",
        "q": "Que permet la forte cohérence lecture-après-écriture de S3 ?",
        "wrong": [
          "La cohérence éventuelle seulement",
          "Les objets ne peuvent plus être écrasés une fois écrits, pour l'application précise dont il est question dans ce cas",
          "Seulement pour les nouveaux compartiments, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "S'applique à toutes les opérations S3."
      },
      "4631e05f-4a48-415e-b726-e6be13461b2d": {
        "a": "FSx for Lustre, le système de fichiers HPC",
        "q": "Une ferme de rendu vidéo a besoin d'un espace temporaire partagé à haut débit. Quel FSx ?",
        "wrong": [
          "FSx for Windows, le partage SMB",
          "EFS, le fichier partagé POSIX",
          "S3 Standard, le stockage objet"
        ],
        "x": "Optimisé HPC, s'intègre à S3 comme magasin durable."
      },
      "a28ad018-56ad-480e-b4d8-ad134f6128fe": {
        "a": "AWS DataSync (en ligne) ou Snowball (expédition hors ligne)",
        "q": "Comment déplacer 50 To du site vers S3 avec une bande passante limitée ?",
        "wrong": [
          "Des téléversements manuels, dans le cadre du scénario décrit dans la question posée ici",
          "Le courriel",
          "Direct Connect seulement, déplaçant les 50 To entiers par le lien privé peu importe le temps que cela prend"
        ],
        "x": "DataSync automatise et valide ; Snowball expédie physiquement des pétaoctets."
      }
    },
    "summary": "S3, EBS, EFS ou stockage d’instance : choisir le bon stockage. (Domaine 3)",
    "title": "Choix du stockage"
  },
  "saa-databases": {
    "cards": {
      "a1c28a74-b53a-4176-87fe-dccc1e711062": {
        "a": "DynamoDB, le magasin NoSQL managé",
        "q": "Une charge a besoin de lectures en millisecondes à un chiffre à échelle massive avec un schéma flexible. Quelle base ?",
        "wrong": [
          "RDS MySQL relationnel",
          "Redshift, l'entrepôt analytique",
          "Aurora relationnel"
        ],
        "x": "Magasin clé-valeur/document NoSQL managé."
      },
      "8091565e-260a-46b0-a184-459d49373940": {
        "a": "Besoin d'un débit supérieur, d'un basculement en moins de 30 s ou de Global Database",
        "q": "RDS contre Aurora : quand Aurora vaut-il la prime ?",
        "wrong": [
          "Toujours moins cher, coûtant moins que RDS pour chaque charge à toute échelle",
          "Jamais",
          "Seulement pour NoSQL"
        ],
        "x": "Aurora réplique 6 fois entre 3 AZ avec sauvegarde continue vers S3."
      },
      "6c3e2b88-5651-4442-b5bf-197f32b4392e": {
        "a": "Redshift (entrepôt de données analytique)",
        "q": "Une charge de rapports exécute des jointures complexes sur des pétaoctets. Quel service ?",
        "wrong": [
          "DynamoDB, exécutant des jointures complexes sur des pétaoctets avec son moteur clé-valeur",
          "RDS relationnel",
          "ElastiCache, le cache mémoire"
        ],
        "x": "Stockage en colonnes et MPP pour l'analytique ; pas pour l'OLTP."
      },
      "836fe897-781f-434e-a40c-a88dbe045e00": {
        "a": "Les réplicas mettent les lectures à l'échelle (asynchrones, promouvables) ; la secours sert au basculement haute disponibilité (synchrone)",
        "q": "Comment les réplicas en lecture RDS diffèrent-ils d'une secours Multi-AZ ?",
        "wrong": [
          "Les réplicas servent au basculement haute disponibilité (synchrone) ; la secours met les lectures à l'échelle (asynchrone, promouvable), pour l'application précise dont il est question dans ce cas",
          "La secours met les lectures à l'échelle, dans la région sélectionnée, pour le service décrit dans ce cas, dans le cadre du scénario décrit dans la question posée ici",
          "Les réplicas basculent automatiquement, en environnement de production, pour le service concerné ici, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Buts différents : performance contre disponibilité."
      },
      "17783da4-e0f9-4d6a-a083-7fc0f3161720": {
        "a": "Un accès inégal concentré sur quelques valeurs de clé",
        "q": "Conception de la clé de partition DynamoDB : qu'est-ce qui cause les partitions chaudes ?",
        "wrong": [
          "Trop de clés, répartissant les requêtes si finement qu'aucune partition ne peut suivre",
          "De grands éléments, dans le cadre du scénario décrit dans la question posée ici",
          "Les GSI, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Utilisez des clés à haute cardinalité ; ajoutez la fragmentation en écriture pour les clés chaudes."
      },
      "0c3dd8b3-c798-4c96-8c6c-93087d555deb": {
        "a": "Cache mémoire pour DynamoDB (lectures en microsecondes)",
        "q": "Qu'est-ce que DynamoDB Accelerator (DAX) ?",
        "wrong": [
          "Un outil de sauvegarde, copiant les tables DynamoDB vers S3 selon un calendrier pour la reprise après sinistre",
          "Une couche SQL",
          "La réplication entre régions, pour l'application précise dont il est question dans ce cas"
        ],
        "x": "Écriture traversante ; aucun changement d'application au-delà du point de terminaison."
      },
      "47e7f3c2-6c54-4a0a-845b-e2a8fbe54e29": {
        "a": "Jointures complexes, transactions multi-tables ou application SQL existante",
        "q": "Quand devez-vous choisir RDS plutôt que DynamoDB ?",
        "wrong": [
          "Échelle imprévisible, puisqu'une base relationnelle absorbe les pointes soudaines de trafic mieux que DynamoDB",
          "Accès clé-valeur",
          "Serverless seulement, dans l'architecture décrite, pour les utilisateurs concernés, pour la charge de travail décrite dans le scénario présenté"
        ],
        "x": "Le modèle relationnel convient aux données structurées et relationnelles."
      },
      "663c4095-f815-4e92-8308-275d16b57012": {
        "a": "Capacité relationnelle à mise à l'échelle automatique pour les charges variables",
        "q": "À quoi sert Aurora Serverless v2 ?",
        "wrong": [
          "Des instances à capacité fixe pour les charges stables, pour l'application précise dont il est question dans ce cas",
          "NoSQL",
          "L'entreposage de données"
        ],
        "x": "Évolue par incréments fins ; payez par ACU-seconde."
      },
      "2c65c249-d069-4c08-8f65-6db92b6d3028": {
        "a": "AWS DMS avec réplication continue des changements, pour la charge de travail décrite dans le scénario présenté",
        "q": "Migrer Oracle vers Aurora PostgreSQL avec un minimum d'arrêt. Quel service ?",
        "wrong": [
          "Export manuel",
          "Synchronisation S3",
          "Sauvegarde/restauration seulement, exportant la base et la rechargeant après une fenêtre de maintenance"
        ],
        "x": "DMS migre et réplique les changements jusqu'à la bascule ; SCT convertit le schéma."
      },
      "b99b5194-f7ce-4937-ac46-7f2df8264d66": {
        "a": "Besoin de persistance, pub/sub, ensembles triés ou réplication",
        "q": "ElastiCache Redis contre Memcached : quand Redis ?",
        "wrong": [
          "Jamais",
          "Toujours Memcached, puisque son moteur plus simple gère aussi persistance et réplication",
          "Pour SQL, pour les utilisateurs visés par le scénario présenté ici même, dans le cadre du scénario décrit dans la question posée ici"
        ],
        "x": "Memcached est plus simple pour le cache pur ; Redis est plus riche."
      },
      "82f91503-a0bc-44d0-a334-0651270912ea": {
        "a": "Cache DAX plus capacité à la demande ou à mise à l'échelle automatique",
        "q": "Comment réduire les coûts DynamoDB pour un trafic de lecture en pointes ?",
        "wrong": [
          "Provisionner la capacité de lecture pour la pointe et la garder là, pour la charge de travail décrite dans le scénario présenté",
          "Ajouter plus d'index secondaires globaux pour répartir les lectures, dans le cadre du scénario décrit dans la question posée ici",
          "Déplacer la table vers une classe d'instance plus grande, selon les exigences précises énoncées dans la question posée"
        ],
        "x": "Le cache absorbe les pointes ; évitez les RCU sur-provisionnées."
      },
      "47fedc64-f4b3-4043-97c5-327a0d9bc4e3": {
        "a": "Répartir les lectures entre les réplicas du cluster",
        "q": "À quoi sert un point de terminaison lecteur Aurora ?",
        "wrong": [
          "Les écritures vers le primaire, pour la charge de travail décrite dans le scénario présenté",
          "Les sauvegardes du cluster, dans le compte concerné, pour la charge décrite dans ce cas",
          "Le basculement seulement"
        ],
        "x": "Le point de terminaison écrivain va au primaire ; le lecteur répartit les SELECT."
      },
      "8a8aa2c7-9dc0-4cda-9eb9-7fb3cdf1fa0a": {
        "a": "Neptune, la base de graphes spécialisée",
        "q": "Une charge de détection de fraude a besoin de traversées de graphes en millisecondes. Quelle base ?",
        "wrong": [
          "Redshift, l'entrepôt analytique",
          "DynamoDB, le magasin clé-valeur",
          "DocumentDB, le magasin documentaire"
        ],
        "x": "Base de graphes spécialisée ; les moteurs relationnels ne peuvent pas traverser efficacement."
      },
      "3522da3c-d220-4b91-a365-0d6e84af54aa": {
        "a": "Les charges documentaires compatibles MongoDB",
        "q": "DocumentDB est meilleur pour…",
        "wrong": [
          "Les jointures relationnelles, exécutant des jointures multi-tables entre tables normalisées dans le magasin documentaire",
          "L'entrepôt de données, pour la charge de travail décrite dans le scénario présenté",
          "Le cache"
        ],
        "x": "Documents JSON à schéma flexible sur infrastructure managée."
      },
      "f9d45b6f-27e3-4ed2-8226-f4883f167f02": {
        "a": "Mutualisation de connexions : réutilise les connexions à la base entre invocations, pour la charge de travail décrite dans le scénario présenté",
        "q": "Comment RDS Proxy aide-t-il les charges lourdes en Lambda ?",
        "wrong": [
          "Des requêtes plus rapides",
          "Des instances plus grandes",
          "Aucun bénéfice, puisque chaque invocation Lambda ouvre déjà sa propre connexion à peu de frais"
        ],
        "x": "Empêche l'épuisement des connexions par des milliers de fonctions concurrentes."
      },
      "b2da19c7-2858-437d-bd44-2b60270716a5": {
        "a": "Réplication actif-actif multi-régions avec latence inférieure à la seconde",
        "q": "Quel est le but des tables globales DynamoDB ?",
        "wrong": [
          "Les sauvegardes de table, dans le cadre du scénario décrit dans la question posée ici",
          "Une seule région, gardant chaque copie dans une région afin que les lectures ne franchissent jamais une frontière",
          "Le cache, pour les utilisateurs visés par le scénario présenté ici même, dans le compte concerné, pour la charge décrite dans ce cas"
        ],
        "x": "Pour les applications distribuées mondialement exigeant lectures et écritures locales."
      },
      "9afe8b62-c267-4a77-bb2d-132aeac33f1e": {
        "a": "Les données en séries temporelles (IoT, métriques) avec étagement automatique",
        "q": "Timestream est conçu pour…",
        "wrong": [
          "Les relations de graphes entre appareils connectés",
          "Les documents JSON",
          "Le relationnel"
        ],
        "x": "Spécialisé ; moins cher que le relationnel pour les données horodatées."
      },
      "36ebc99a-eef1-4dc6-96b6-663ab4e8b2d5": {
        "a": "À la demande pour l'imprévisible/en pointes ; provisionné (+ mise à l'échelle automatique) pour le stable prévisible",
        "q": "Choisir entre DynamoDB provisionné et à la demande ?",
        "wrong": [
          "Toujours à la demande",
          "Toujours provisionné",
          "Aucune différence, puisque les deux modes facturent le même prix par requête pour chaque lecture et écriture"
        ],
        "x": "À la demande coûte plus par requête mais n'exige aucune planification de capacité."
      }
    },
    "summary": "RDS, Aurora, DynamoDB ou Redshift : le bon moteur. (Domaine 3)",
    "title": "Choix de la base de données"
  },
  "saa-caching-cdn": {
    "cards": {
      "69dc2c4b-e7aa-46da-8aaf-2c18e5cc4499": {
        "a": "CDN CloudFront",
        "q": "Un public mondial a besoin de contenu statique à faible latence. Quel service ?",
        "wrong": [
          "S3 direct (en règle générale)",
          "ALB dans une seule région",
          "Route 53 seul (dans la pratique standard)"
        ],
        "x": "Met en cache aux points de présence ; s'intègre à S3, ALB et WAF."
      },
      "df98e1e6-2866-4110-bab4-aef344a527e6": {
        "a": "Protocoles non HTTP, IP statiques, ou chemin le plus rapide pour le contenu dynamique",
        "q": "CloudFront contre Global Accelerator : quand Global Accelerator ?",
        "wrong": [
          "Site web statique",
          "Cache HTTP",
          "Toujours CloudFront, car son réseau en périphérie accélère aussi le trafic TCP et UDP dans le monde entier"
        ],
        "x": "Les IP anycast acheminent vers la périphérie optimale ; CloudFront est du cache HTTP(S)."
      },
      "442f5b91-8d06-494f-8798-0089c1f7c132": {
        "a": "Des URL à durée limitée, éventuellement liées à une IP, pour le contenu privé, dans cette conception",
        "q": "Comment les URL/cookies signés CloudFront restreignent-ils le contenu ?",
        "wrong": [
          "Compartiments publics",
          "Politiques IAM, accordant un accès signé au contenu privé aux visiteurs anonymes",
          "Groupes de sécurité"
        ],
        "x": "Votre application les génère ; CloudFront valide la signature."
      },
      "8b925beb-1ab1-4be2-b127-5f86bfcaf3b6": {
        "a": "CloudFront Functions : logique légère en périphérie ; Lambda@Edge : calcul complet en périphérie",
        "q": "CloudFront Functions contre Lambda@Edge ?",
        "wrong": [
          "Lambda@Edge : logique légère d'en-têtes ; CloudFront Functions : calcul complet dans la région",
          "Lambda@Edge est moins cher, comme couramment configuré en production, dans une installation conventionnelle",
          "Functions tourne dans les régions, dans le cadre des pratiques d'exploitation standard, dans les déploiements typiques"
        ],
        "x": "Functions pour les réécritures d'en-têtes ; Lambda@Edge pour l'authentification et les transformations plus lourdes."
      },
      "8ade0bf0-0cd4-4072-9b53-26b6e5f0cd18": {
        "a": "Redis (ensembles triés)",
        "q": "ElastiCache pour un classement avec scores triés : Redis ou Memcached ?",
        "wrong": [
          "Memcached, qui garde ses propres ensembles triés pour classer les scores en mémoire",
          "DynamoDB (dans cette configuration)",
          "RDS"
        ],
        "x": "Les structures de données natives battent le tri au niveau de l'application."
      },
      "7dd61c1a-7b9e-4ba5-b716-29326a11b9fa": {
        "a": "ElastiCache avec chargement paresseux (cache-aside)",
        "q": "Comment mettre en cache les requêtes de base de données sans changer le code ?",
        "wrong": [
          "Un RDS plus gros",
          "Plus de réplicas, comme couramment configuré en production, pour cette conception",
          "Aucun cache possible, car les résultats de requêtes ne peuvent être mis en cache qu'en changeant le code de l'application"
        ],
        "x": "Consulter le cache, retomber sur la base, remplir le cache en cas d'absence."
      },
      "9664177f-deb2-4a6b-9a9a-d4dd7cf6c054": {
        "a": "Réduire la charge du backend en mettant les réponses en cache en périphérie, comme couramment décrit",
        "q": "À quoi sert le cache d'API Gateway ?",
        "wrong": [
          "Cache DNS",
          "Cache du navigateur",
          "Versionnement S3, gardant d'anciennes copies des réponses en cache pour que l'API puisse les resservir"
        ],
        "x": "TTL par méthode ; clé de cache sur les paramètres."
      },
      "267f7d7e-794f-48cc-be1d-8ef821adc4a1": {
        "a": "Origin Access Control (OAC) avec une politique de compartiment autorisant CloudFront",
        "q": "Une distribution CloudFront doit servir du contenu S3 privé. Comment ?",
        "wrong": [
          "Compartiment public",
          "Cookies signés seulement, laissant tout visiteur avec un cookie valide lire le compartiment directement",
          "WAF"
        ],
        "x": "OAC remplace l'ancien OAI ; le compartiment reste privé."
      },
      "b81a8e07-7152-45c6-aed1-4a0a5f187ded": {
        "a": "Créer une invalidation pour les chemins changés (ou versionner les noms de fichiers)",
        "q": "Comment invalider le cache CloudFront après un déploiement ?",
        "wrong": [
          "Attendre toujours 24 h",
          "Supprimer la distribution",
          "Les invalidations sont gratuites illimitées"
        ],
        "x": "Les invalidations coûtent au-delà du niveau gratuit ; les noms de fichiers versionnés les évitent."
      },
      "2dd2bee6-acbe-4de0-aa50-a0365390af33": {
        "a": "Les clients autorisent des IP fixes pendant que le trafic s'achemine de façon optimale, dans ce scénario",
        "q": "Quel problème les IP anycast statiques de Global Accelerator règlent-elles ?",
        "wrong": [
          "Cache DNS",
          "HTTP seulement",
          "Aucun avantage sur CloudFront, car CloudFront donne déjà à chaque client les mêmes IP fixes"
        ],
        "x": "Deux IP statiques avec basculement de point de terminaison contrôlé en santé."
      },
      "45fc5c42-4ebb-4394-b960-36f9c63df302": {
        "a": "Cache-aside (chargement paresseux)",
        "q": "Cache-aside contre write-through : lequel pour un catalogue à forte lecture ?",
        "wrong": [
          "Write-through toujours, chargeant le cache paresseusement seulement quand une lecture manque les données",
          "Aucun cache (la variante commune), dans le scénario décrit ici",
          "Write-behind (comme énoncé ici)"
        ],
        "x": "Remplir en cas d'absence ; simple et résilient à la défaillance du cache."
      },
      "f143b8d5-9819-40f6-afbf-79340ecdf4b5": {
        "a": "Garder le trafic dans l'AZ si possible ; utiliser des points de terminaison zonaux, comme attendu",
        "q": "Comment réduire les coûts de transfert de données entre AZ pour les services bavards ?",
        "wrong": [
          "Plus d'AZ",
          "Des instances plus grosses",
          "Ignorer les coûts, car le trafic entre AZ est gratuit et les points de terminaison zonaux n'ajoutent rien"
        ],
        "x": "Le trafic entre AZ est facturé ; concevez un routage conscient de la localité."
      },
      "81715479-7198-4c30-8111-1185e2a2d2fa": {
        "a": "Basculement automatique vers une origine de secours en cas d'erreurs",
        "q": "Quel est l'avantage du basculement d'origine CloudFront ?",
        "wrong": [
          "Téléversements plus rapides, poussant le contenu vers l'origine de secours plus vite pendant un déploiement",
          "Moins cher",
          "Aucun avantage, dans les conditions décrites ici, en exploitation quotidienne"
        ],
        "x": "Groupes d'origines : S3 primaire, secours secondaire."
      },
      "fefefd78-cc4b-4516-9bb6-44b5cf12fae4": {
        "a": "Cache spécifiquement pour DynamoDB sans aucun changement d'application, par ce moyen",
        "q": "DAX contre ElastiCache : quand DAX ?",
        "wrong": [
          "Toujours ElastiCache",
          "Jamais DAX",
          "Pour mettre en cache les résultats de requêtes RDS en mémoire"
        ],
        "x": "DAX parle l'API DynamoDB ; ElastiCache est à usage général."
      },
      "73218a1c-d127-43e8-84df-409622315c7e": {
        "a": "Dirige les utilisateurs vers la région à la latence la plus faible",
        "q": "Comment le routage fondé sur la latence de Route 53 améliore-t-il la performance ?",
        "wrong": [
          "Il met le contenu en cache, stockant les réponses en périphérie pour que les visiteurs répétés sautent l'origine",
          "Il chiffre le DNS (dans la plupart des déploiements réels)",
          "Géolocalisation seulement (dans des conditions d'exploitation normales)"
        ],
        "x": "Combinez avec les contrôles de santé pour un routage multirégion résilient."
      },
      "2fef0acd-cee3-41d6-8e23-ade9a48effe0": {
        "a": "DynamoDB Global Tables avec DAX",
        "q": "Un classement de jeu a besoin de lectures sous la milliseconde dans le monde. Quelle conception ?",
        "wrong": [
          "RDS dans une seule région, servant des lectures sous la milliseconde dans le monde depuis une base primaire",
          "S3",
          "Redshift (comme normalement configuré)"
        ],
        "x": "Lectures/écritures locales partout plus cache en microsecondes."
      },
      "c0bbd7a8-efc8-4353-80da-2dd5f4ebbab9": {
        "a": "Limiter les points de présence pour réduire le coût",
        "q": "À quoi sert l'option de classe de prix CloudFront ?",
        "wrong": [
          "Diffusion plus rapide, servant le contenu depuis plus de points de présence pour le même prix",
          "Plus de sécurité (dans un environnement typique)",
          "Aucun effet, dans des conditions de production typiques, pour ce cas"
        ],
        "x": "Classe de prix 100 : É.-U./UE seulement ; 200 ajoute l'Asie ; All est mondial."
      },
      "829d1863-1bf0-40d8-8ea3-5af36b6027f7": {
        "a": "TTL échelonnés, fusion des requêtes, ou actualisation anticipée probabiliste",
        "q": "Comment gérer la ruée de troupeau à l'expiration du cache ?",
        "wrong": [
          "Un nœud de cache plus gros pour que plus de clés tiennent en mémoire à la fois",
          "Aucun TTL, dans le cadre présenté, pour la charge décrite, d'après les conditions données",
          "Plus de réplicas de base, pour le système en question, selon les exigences énoncées"
        ],
        "x": "Empêche tous les clients de frapper la base de données simultanément."
      }
    },
    "summary": "CloudFront, Global Accelerator, ElastiCache et modèles en périphérie. (Domaine 3)",
    "title": "Cache et diffusion de contenu"
  },
  "saa-compute-cost": {
    "cards": {
      "1924bfef-1727-4158-815a-4a682e82d55f": {
        "a": "Compute Savings Plan ou Reserved Instances (engagement 1–3 ans)",
        "q": "Un niveau web stable tourne 24/7 pendant 2 ans. Option EC2 la moins chère ?",
        "wrong": [
          "Spot, pour le système en question, selon les exigences énoncées, dans le cadre présenté",
          "On-Demand, pour l'environnement visé, selon le cas présenté, dans le scénario décrit ici",
          "Dedicated Hosts, donnant le tarif le moins cher pour une charge stable sur matériel partagé"
        ],
        "x": "Jusqu'à ~72 % de moins qu'On-Demand ; les Savings Plans fléchissent entre types d'instances."
      },
      "87c055eb-bc81-457e-84db-8872055a40f6": {
        "a": "Instances Spot",
        "q": "Des tâches batch qui tolèrent l'interruption et tournent la nuit. Le moins cher ?",
        "wrong": [
          "On-Demand, qui coûte moins que Spot pour des tâches qui tournent chaque nuit",
          "Reserved (dans la plupart des environnements)",
          "Dedicated (en pratique)"
        ],
        "x": "Jusqu'à 90 % de moins ; concevez pour le préavis d'interruption de 2 minutes."
      },
      "d5416785-112b-44b5-98d6-34e317778741": {
        "a": "Compute : flexible entre famille, région, même Fargate/Lambda ; EC2 : remise plus profonde, verrouillé sur famille/région, comme typiquement mis en œuvre en pratique",
        "q": "EC2 Instance Savings Plan contre Compute Savings Plan ?",
        "wrong": [
          "Ils sont identiques",
          "Le plan EC2 est flexible, couvrant toute famille, région, et même les charges Fargate et Lambda",
          "Le plan Compute est restrictif"
        ],
        "x": "Choisissez la flexibilité contre la remise maximale."
      },
      "996c058c-70a2-4259-af82-b8d7562f95d4": {
        "a": "Redimensionnement : types d'instances optimaux depuis l'historique d'utilisation, comme conçu",
        "q": "Que recommande Compute Optimizer ?",
        "wrong": [
          "La région la moins chère pour chaque charge",
          "Les prix Spot",
          "Les conditions Reserved"
        ],
        "x": "Couvre aussi EBS, Lambda et ECS ; s'intègre à Cost Explorer."
      },
      "0bc487e2-7db7-47c8-ab62-e2aec820bec6": {
        "a": "Meilleur rapport prix-performance (jusqu'à 40 %) pour les charges compatibles",
        "q": "Comment les instances Graviton réduisent-elles le coût ?",
        "wrong": [
          "Elles sont plus lentes, échangeant la vitesse brute contre un coût plus bas sur chaque charge qu'elles exécutent",
          "Aucun avantage, pour l'environnement visé, selon le cas présenté, dans le scénario décrit ici",
          "Seulement pour Windows, pour la charge décrite, d'après les conditions données"
        ],
        "x": "Fondées sur ARM ; testez la compatibilité avant de migrer."
      },
      "1576b917-9eb4-441b-8352-dd875cfecd81": {
        "a": "Trafic en pics ou peu fréquent ; payer par invocation contre des serveurs inactifs, dans l'ensemble",
        "q": "Quand Lambda est-il moins cher qu'EC2 pour une API ?",
        "wrong": [
          "Toujours, parce que Lambda n'a aucun coût d'inactivité",
          "Jamais",
          "Seulement pour le batch"
        ],
        "x": "Le trafic élevé soutenu favorise souvent EC2 ou ECS."
      },
      "3a8cb0a7-0f83-4c73-9897-c39d00e031c0": {
        "a": "Payer pour de la capacité inactive 24/7",
        "q": "Quel est le risque des minimums ASG surprovisionnés ?",
        "wrong": [
          "Aucun risque",
          "Mise à l'échelle plus rapide, car des instances de réserve sont déjà chaudes et attendent le trafic",
          "Meilleure haute disponibilité (comme typiquement déployé)"
        ],
        "x": "Définissez le min à la vraie base ; utilisez la planification ou le suivi de cible pour les pics."
      },
      "78c78532-a5d3-4b24-9bac-5fdefc0b8c92": {
        "a": "Diversifier entre types d'instances et AZ avec une allocation optimisée en capacité",
        "q": "Comment les Spot Fleets améliorent-elles les demandes Spot uniques ?",
        "wrong": [
          "Elles coûtent plus, car la flotte paie une prime pour se répartir entre types et zones",
          "Aucune différence, pour l'environnement visé, selon le cas présenté, dans le scénario décrit ici",
          "Une seule AZ seulement, dans le cadre présenté, pour la charge décrite, d'après les conditions données"
        ],
        "x": "Réduit le taux d'interruption ; combinez avec une base On-Demand."
      },
      "1f32200b-1333-4a08-aabc-0f069bafb2c0": {
        "a": "Démarrage/arrêt planifié (Instance Scheduler)",
        "q": "Un environnement de développement tourne 8 h/jour en semaine. Comment éviter de payer 24/7 ?",
        "wrong": [
          "Des instances plus grosses (dans un environnement de production typique)",
          "Reserved 3 ans, dans le cadre des pratiques d'exploitation standard, par ce moyen",
          "Laisser tourner, car arrêter et démarrer les instances chaque jour coûte plus que l'inactivité"
        ],
        "x": "Nuits et week-ends éteints réduisent environ 70 % du coût."
      },
      "2e4cc053-7bf2-48a8-a4fe-ac8213c7917f": {
        "a": "Flexibilité : s'appliquent entre familles, tailles, régions et services de calcul, dans des circonstances ordinaires",
        "q": "Quel est l'avantage clé des Savings Plans sur les Reserved Instances ?",
        "wrong": [
          "Remises plus profondes que toute Reserved Instance, sans engagement",
          "Aucun engagement",
          "Ils sont identiques"
        ],
        "x": "Remise maximale légèrement plus basse que les RI standard en échange."
      },
      "c47ccaf4-a1e3-419f-87c8-13eb22e564ea": {
        "a": "Cost Explorer + Compute Optimizer ; cherchez moins de 5 % de CPU sur des semaines",
        "q": "Comment trouver les instances EC2 inactives qui gaspillent de l'argent ?",
        "wrong": [
          "Deviner",
          "CloudTrail",
          "Journaux WAF, qui enregistrent chaque requête bloquée et l'instance qui l'a servie"
        ],
        "x": "Vérifiez aussi les volumes EBS non attachés et les anciens instantanés."
      },
      "d9e9fee7-8494-4f1f-bee7-669793667620": {
        "a": "Fargate : aucun coût d'hôte inactif, payer par tâche ; EC2 : moins cher à utilisation stable élevée",
        "q": "Fargate contre EC2 pour les conteneurs : la considération de coût ?",
        "wrong": [
          "Fargate toujours moins cher, car payer par tâche bat un hôte même à pleine utilisation stable, pour le système en question",
          "EC2 toujours moins cher, dans le cadre des pratiques d'exploitation standard, dans une installation conventionnelle",
          "Aucune différence"
        ],
        "x": "Le seuil de rentabilité dépend de l'utilisation ; Fargate gagne pour les charges variables."
      },
      "ecede270-dccf-404d-8049-35b7a1489623": {
        "a": "Dépasser les limites ou crédits gratuits, ou laisser des ressources tourner après la fin de la période gratuite",
        "q": "Quel est le principal piège de coût du Free Tier AWS ?",
        "wrong": [
          "Il est illimité, couvrant chaque service à toute échelle aussi longtemps que le compte existe",
          "Aucun piège",
          "Seulement pour S3"
        ],
        "x": "Depuis juillet 2025, les nouveaux comptes reçoivent des crédits sur un plan gratuit jusqu'à six mois ; les anciens comptes gardent le Free Tier de 12 mois. Définissez budgets et alertes de facturation dès le premier jour."
      },
      "29d5586b-8bc4-4965-bdf4-c0b668ed667b": {
        "a": "Hosts : contrôle des licences par socket, coût le plus élevé ; Instances : matériel à locataire unique",
        "q": "Comment les Dedicated Hosts diffèrent-ils en coût des Dedicated Instances ?",
        "wrong": [
          "Les Hosts sont moins chers",
          "Instances : contrôle des licences par socket, coût le plus élevé ; Hosts : matériel partagé",
          "Les Instances partagent le matériel"
        ],
        "x": "Les Hosts conviennent à la conformité BYOL ; les instances aux besoins d'isolement."
      },
      "18b14531-56ec-49d4-87d4-e5beca9e5791": {
        "a": "Factures séparées, rayon d'impact et garde-fous SCP par équipe et environnement, dans l'ensemble",
        "q": "Pourquoi utiliser plusieurs comptes AWS pour la gestion des coûts ?",
        "wrong": [
          "Ça coûte plus",
          "Aucun avantage",
          "Un compte est le mieux, gardant la facture, le rayon d'impact et les garde-fous de chaque équipe au même endroit"
        ],
        "x": "Organizations avec facturation consolidée garde les remises de volume."
      },
      "cc8468f4-1ffa-4169-bccd-2111706ca94e": {
        "a": "Données de facturation horaires granulaires pour l'analyse dans Athena ou QuickSight, pour ce cas",
        "q": "Que fournit le Cost and Usage Report (CUR) ?",
        "wrong": [
          "Haut niveau seulement",
          "Alertes en temps réel, avisant l'équipe dès que la dépense franchit un seuil de budget",
          "Rien"
        ],
        "x": "La source de coût la plus détaillée ; alimente les tableaux de bord FinOps."
      },
      "1bb221a2-c167-43c3-98e3-dd89ccb1a012": {
        "a": "Compute Savings Plans (1 ou 3 ans)",
        "q": "Comment s'engager sur le calcul pour la meilleure remise avec flexibilité ?",
        "wrong": [
          "Spot seulement (dans des conditions d'exploitation normales)",
          "On-Demand (dans une installation de production conventionnelle)",
          "Aucun engagement, car la meilleure remise s'applique automatiquement"
        ],
        "x": "S'applique à EC2, Fargate et Lambda entre régions."
      },
      "53a58274-abfa-4256-a079-bc24752aa2e5": {
        "a": "On-Demand avec Auto Scaling, puis Savings Plans une fois les bases établies",
        "q": "Le trafic d'une startup est imprévisible. Quelle tarification évite le risque d'engagement ?",
        "wrong": [
          "Reserved Instances de 3 ans payées entièrement d'avance pour le pic attendu, pour l'environnement visé",
          "Dedicated Hosts, selon le cas présenté, dans le scénario décrit ici, pour le système en question",
          "Spot seulement, selon les exigences énoncées, dans le cadre présenté, pour la charge décrite"
        ],
        "x": "Ne vous engagez que sur la base stable que vous pouvez mesurer."
      }
    },
    "summary": "Modèles de tarification EC2, Savings Plans, dimensionnement et Graviton. (Domaine 4)",
    "title": "Optimisation des coûts de calcul"
  },
  "saa-storage-cost": {
    "cards": {
      "28a09d96-e27d-428a-b00f-e7ca9a08da3f": {
        "a": "Cycle de vie : Standard → Infrequent Access → Glacier Deep Archive",
        "q": "Les journaux sont rarement consultés après 30 jours mais gardés 7 ans. Stratégie S3 la moins chère ?",
        "wrong": [
          "Standard pour toujours, payant le plein prix pour sept ans de journaux rarement consultés",
          "Supprimer après 30 jours, dans des conditions de production typiques, dans des conditions standard",
          "EBS"
        ],
        "x": "Deep Archive coûte environ 1 $/To/mois ; la récupération prend 12–48 h."
      },
      "8373d5fe-e4b0-407c-9a42-8d04234a052b": {
        "a": "Les modèles d'accès sont inconnus ou imprévisibles",
        "q": "S3 Intelligent-Tiering est le mieux quand…",
        "wrong": [
          "Les modèles sont connus, donc le niveau peut prédire chaque accès et déplacer les objets à l'avance",
          "Toujours le moins cher, dans les conditions décrites ici, dans ce cas",
          "Ne jamais l'utiliser, dans les conditions décrites ici, dans ce processus"
        ],
        "x": "Déplace automatiquement entre niveaux fréquent, peu fréquent et archive ; petits frais de surveillance."
      },
      "b6f4d1ee-d8dd-4896-9756-5a6e05a57a85": {
        "a": "One Zone-IA est moins cher mais stocke dans une seule AZ (moins résilient), à toutes fins pratiques",
        "q": "S3 Standard-IA contre One Zone-IA ?",
        "wrong": [
          "Même durabilité",
          "One Zone est plus durable, car une zone garde trois copies pendant que Standard-IA les répartit finement",
          "Aucune différence"
        ],
        "x": "Utilisez One Zone-IA seulement pour les données facilement reproductibles."
      },
      "e9f9322f-9b04-4c57-8205-b44234d09eac": {
        "a": "Les petits objets encourent des frais généraux de métadonnées par objet, dans la situation décrite",
        "q": "Quelle est la préoccupation de taille minimale facturable avec Glacier ?",
        "wrong": [
          "Aucuns frais généraux, car les objets sont facturés par taille",
          "Minimum 1 Mo",
          "Seulement pour Deep Archive"
        ],
        "x": "Agrégez les minuscules fichiers avant d'archiver."
      },
      "a62e5ddd-f918-4ed5-9f76-6a7d8aad81d3": {
        "a": "Réduire les nombres de requêtes : objets plus gros, cache, moins d'opérations LIST",
        "q": "Comment éviter que les coûts de requêtes S3 dominent une charge à nombreuses requêtes ?",
        "wrong": [
          "Plus de requêtes, car chaque requête est si bon marché que le volume ne domine jamais la facture",
          "Des objets plus petits, d'après les conditions données, pour l'environnement visé, selon le cas présenté",
          "Désactiver le cache, dans le scénario décrit ici, pour le système en question, selon les exigences énoncées"
        ],
        "x": "Les requêtes sont facturées par millier ; les LIST s'additionnent vite."
      },
      "b6a0ed6b-11d6-43fd-8f28-20830b532287": {
        "a": "Par Go-mois de blocs modifiés stockés dans S3",
        "q": "Comment les coûts des instantanés EBS s'accumulent-ils ?",
        "wrong": [
          "Frais fixes par instantané, facturant le même montant peu importe combien de blocs ont changé",
          "Gratuit",
          "Par volume, dans un environnement de production typique, dans cette architecture"
        ],
        "x": "Supprimez les instantanés périmés ; utilisez les politiques de cycle de vie DLM."
      },
      "486d9dec-61ad-4bca-ab0d-aca41ebc7bf9": {
        "a": "Visibilité sur l'usage du stockage et les anomalies de coût entre comptes, dans ce scénario",
        "q": "À quoi sert S3 Storage Lens ?",
        "wrong": [
          "Chiffrement",
          "Réplication",
          "Un CDN, livrant les rapports de stockage depuis des points de présence plus proches de chaque compte"
        ],
        "x": "Trouve les téléversements multipart incomplets et les compartiments froids."
      },
      "e041cd7c-77b7-44d0-83c8-1ae6fa8e7ad2": {
        "a": "Sortie Internet ~0,09 $/Go ; entre AZ ~0,01 $/Go",
        "q": "Transfert de données SORTANT vers Internet contre entre AZ ?",
        "wrong": [
          "Les deux gratuits, dans le cadre présenté, pour la charge décrite",
          "Le transfert AZ est plus cher, selon les exigences énoncées",
          "Aucune différence, d'après les conditions données"
        ],
        "x": "Gardez le trafic dans l'AZ ou la région si possible."
      },
      "017af1af-01ef-429b-9dd8-202bf120ccf4": {
        "a": "Limites de classe de prix, TTL de cache plus longs, Origin Shield, compression, dans bien des cas",
        "q": "Comment réduire les coûts CloudFront pour un site à fort trafic ?",
        "wrong": [
          "Désactiver le cache",
          "Plus d'origines",
          "TTL plus courts, gardant les copies en cache fraîches pour que l'origine serve moins de requêtes répétées"
        ],
        "x": "La plupart des économies viennent de ratios de succès de cache plus élevés."
      },
      "e97a1e48-4ba5-4588-a042-1e5fc138ced6": {
        "a": "Des parties abandonnées facturées comme stockage Standard jusqu'à l'abandon, à cette fin",
        "q": "Que vous coûtent les téléversements multipart incomplets ?",
        "wrong": [
          "Rien",
          "Ils se suppriment automatiquement, nettoyant les téléversements incomplets du compartiment après quelques jours",
          "Seulement les métadonnées"
        ],
        "x": "Ajoutez une règle de cycle de vie pour abandonner les téléversements incomplets après N jours."
      },
      "8080833b-0fd5-4a42-9d2c-70820512cbc6": {
        "a": "Les objets ne peuvent pas être supprimés tôt ; vous payez la rétention entière, sous ce modèle",
        "q": "S3 Object Lock en mode Compliance affecte le coût comment ?",
        "wrong": [
          "C'est gratuit, ajoutant des verrous de rétention sans changer ce que le stockage lui-même coûte",
          "Réduit le coût",
          "Aucun impact"
        ],
        "x": "Planifiez la rétention soigneusement ; il n'y a pas de contournement de suppression anticipée."
      },
      "884e6c09-2f09-4794-9711-e26c920fde05": {
        "a": "La réplication inter-région double le stockage plus les frais de transfert, dans le cadre de l'administration courante",
        "q": "Quand la réplication S3 augmente-t-elle le coût ?",
        "wrong": [
          "Jamais, car le trafic de réplication entre régions est gratuit",
          "La réplication est gratuite",
          "Seulement les métadonnées"
        ],
        "x": "Répliquez sélectivement avec des filtres, pas des compartiments entiers."
      },
      "c8a546a9-f90c-4e0b-aa30-1a89cc853382": {
        "a": "Surveiller avec CloudWatch ; réduire gp3 et retirer les IOPS provisionnées inutilisées",
        "q": "Comment redimensionner les volumes EBS ?",
        "wrong": [
          "Plus gros est moins cher, car les volumes plus grands coûtent moins par gigaoctet que les petits",
          "Impossible de redimensionner",
          "Seulement io2"
        ],
        "x": "gp3 vous laisse régler les IOPS et le débit indépendamment de la taille."
      },
      "1bbf2181-f665-4c00-a164-4c084a853c9a": {
        "a": "S3 Glacier Deep Archive avec Object Lock",
        "q": "Façon la moins chère de garder 7 ans de journaux de conformité ?",
        "wrong": [
          "Standard, dans les conditions décrites ici, à cette fin",
          "EBS",
          "Bande sur site, stockant les journaux sur des bandes physiques au bureau pendant sept ans"
        ],
        "x": "Environ 1 $/To/mois ; Vault Lock pour le mode conformité."
      },
      "3a3fbd29-fcb9-4acc-8b2e-b509346501f1": {
        "a": "Cost Explorer ventile la dépense par étiquette pour la refacturation, comme décrit ici",
        "q": "Pourquoi étiqueter les compartiments S3 avec des étiquettes de centre de coûts ?",
        "wrong": [
          "Accès plus rapide",
          "Chiffrement",
          "Requis pour le versionnement, car un compartiment ne peut pas garder de versions sans étiquettes de centre de coûts"
        ],
        "x": "Activez les étiquettes d'allocation des coûts dans la console Billing."
      },
      "5b55083e-7ceb-4831-ac56-942530cb4725": {
        "a": "Partitionner, compresser (Parquet) et limiter les données balayées, comme couramment configuré",
        "q": "Les requêtes Athena d'un lac de données sont chères. Comment réduire le coût ?",
        "wrong": [
          "Exécuter plus de requêtes plus petites sur du CSV non compressé",
          "Format CSV",
          "Aucune partition"
        ],
        "x": "Athena facture par To balayé ; le format compte énormément."
      },
      "f9c05636-b2c3-4005-9837-7572f9a290d2": {
        "a": "Estimer le coût d'une architecture avant de la construire",
        "q": "À quoi sert l'AWS Pricing Calculator ?",
        "wrong": [
          "Facturation en direct, montrant les frais du mois en cours à mesure qu'ils s'accumulent en temps réel",
          "Remboursements",
          "Tickets de soutien, dans des conditions de production typiques, pour cette conception"
        ],
        "x": "Modélisez des alternatives ; exportez les estimations pour approbation."
      },
      "a0f4c8a0-4b30-4d6a-9a41-32d8170a1b79": {
        "a": "S3 Glacier Deep Archive",
        "q": "Une startup stocke 100 To de sauvegardes consultées une fois par an pour les audits. Niveau le moins cher ?",
        "wrong": [
          "Standard (dans cette architecture)",
          "Intelligent-Tiering (en bref)",
          "EBS Cold HDD, gardant 100 To de sauvegardes sur des volumes de disques durs bon marché pour les audits annuels"
        ],
        "x": "Coût de stockage le plus bas ; la récupération de 12–48 h convient aux audits annuels."
      }
    },
    "summary": "Niveaux S3, politiques de cycle de vie, coûts de transfert et Athena. (Domaine 4)",
    "title": "Optimisation des coûts de stockage et de données"
  }
};
