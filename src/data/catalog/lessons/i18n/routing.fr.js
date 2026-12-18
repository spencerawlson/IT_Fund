// Traduction fr-FR (français de France) de la leçon Sécurité du routage —
// source d'auteur uniquement, lue par scripts/export-content.mjs. Ne
// jamais importer depuis le code de l'application : les corps premium
// traduits passent par l'API de contenu avec droit d'accès, comme
// l'anglais. Structure strictement parallèle à ../routing.js — le test
// de parité src/i18n/lessonI18n.test.js le vérifie. Les commandes, le
// code et les acronymes restent en anglais.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'rt-routing-security': {
    overview: [
      "Les protocoles de routage ont été conçus pour des environnements de confiance, si bien que leur posture par défaut est dangereusement ouverte. Un attaquant capable de s'appairer, d'injecter ou d'usurper peut créer un trou noir, détourner ou intercepter le trafic d'un réseau entier — et Internet l'a vu à répétition avec les détournements et les fuites BGP.",
      "Cette leçon relie le routage au programme de sécurité de Road to CISSP : les menaces (routeurs pirates, injection de routes, détournement de préfixes, fuites de routes) et les défenses (authentification, interfaces passives, filtrage de préfixes, RPKI, protection du plan de contrôle et supervision).",
    ],
    learn: [
      {
        heading: 'Les menaces',
        body: [
          "Un routeur pirate qui forme une adjacence peut injecter de fausses routes pour créer un trou noir ou capturer le trafic. En BGP, le détournement de préfixe (prefix hijacking) consiste à annoncer un espace d'adressage qui ne vous appartient pas (l'incident YouTube/Pakistan de 2008 est le cas classique), et une fuite de routes (route leak) consiste à annoncer des routes en violation de la politique, attirant du transit par un réseau qui ne devrait pas le porter. OSPF et RIP peuvent être attaqués par l'injection de LSA ou de mises à jour forgés lorsque les adjacences ne sont pas authentifiées.",
        ],
      },
      {
        heading: 'Les défenses',
        body: [
          "Authentifiez cryptographiquement chaque adjacence (trousseaux de clés HMAC-SHA pour OSPF/EIGRP/IS-IS, TCP-AO ou MD5 pour BGP) afin que les pairs non autorisés ou usurpés ne puissent pas se joindre. Rendez passives les interfaces orientées vers les hôtes, pour qu'un appareil branché sur un port d'accès ne puisse jamais s'appairer. Aux bordures BGP, filtrez les préfixes à l'entrée et à la sortie (listes de préfixes, filtres AS_PATH, limites max-prefix) et validez les origines avec les ROA RPKI afin que les annonces invalides soient rejetées.",
          "Protégez le routeur lui-même avec le contrôle du plan de contrôle (control-plane policing, CoPP) pour limiter le débit du trafic qui atteint le processus de routage et atténuer les dénis de service contre le plan de contrôle.",
        ],
      },
      {
        heading: 'Détection et SIEM',
        body: [
          "La prévention n'est jamais parfaite, alors supervisez. Journalisez les changements de routage et envoyez-les à un SIEM : alertez sur les voisins inattendus, les changements d'origine de préfixe, les remous soudains de la table et les échecs d'authentification. Les services de supervision BGP et les flux d'origine de routes détectent les détournements que vos propres routeurs ne peuvent pas voir. C'est la même discipline de détection et d'investigation que les laboratoires de tri de journaux et de SIEM de la plateforme, appliquée au plan de contrôle.",
        ],
      },
      {
        heading: 'Une liste de durcissement pour les routeurs',
        body: [
          "Protégez d'abord le plan de contrôle. Authentifiez chaque adjacence de routage (authentification OSPF et IS-IS, mots de passe TCP-AO ou MD5 pour BGP), rendez passives les interfaces orientées vers les utilisateurs afin qu'elles ne forment jamais d'adjacences, et utilisez le contrôle du plan de contrôle pour limiter le débit du trafic visant le routeur lui-même. Pour BGP, définissez aussi des limites max-prefix et le contrôle TTL GTSM (RFC 5082) afin qu'une session ne puisse pas être usurpée depuis loin.",
          "Protégez ensuite ce que le routeur accepte et annonce. Filtrez les routes entrantes avec des listes de préfixes, rejetez les bogons et vos propres préfixes arrivant de l'extérieur, validez les origines avec RPKI, et filtrez la sortie pour n'annoncer que votre propre espace ; cette dernière règle est celle qui vous empêche de provoquer une fuite de routes. Enfin, administrez l'appareil uniquement en SSH depuis un réseau d'administration, avec AAA et journalisation vers un SIEM.",
        ],
      },
    ],
    examples: [
      {
        title: "Vérifier la validité RPKI d'une route",
        code: 'ROA:  prefix 203.0.113.0/24, max length /24, origin AS64500\n\nAnnouncement                 Origin    Result\n---------------------------  --------  ---------\n203.0.113.0/24               AS64500   Valid\n203.0.113.0/24               AS64666   Invalid (wrong origin) -> drop\n203.0.113.128/25             AS64500   Invalid (longer than max length)\n198.51.100.0/24              AS64510   NotFound (no ROA)',
        explanation: "La validation d'origine de route (RFC 6811) rejette les détournements provenant du mauvais AS et les annonces plus spécifiques ; MANRS demande aux réseaux de filtrer les routes Invalid.",
      },
    ],
    cheatSheet: [
      ['Routeur pirate', 'Pair non autorisé qui injecte des routes — authentification + interfaces passives'],
      ['Détournement de préfixe', "Annoncer un espace d'adressage qui ne vous appartient pas"],
      ['Fuite de routes', 'Annoncer des routes en violation de la politique'],
      ['Authentification', 'Trousseaux HMAC-SHA (IGP), TCP-AO/MD5 (BGP)'],
      ['Filtrage de préfixes', 'listes de préfixes, filtres AS_PATH, max-prefix'],
      ['RPKI', "Valide qu'un AS est autorisé à originer un préfixe"],
      ['CoPP', 'Limite le débit du trafic vers le plan de contrôle'],
      ['Supervision', 'Journaliser les changements de routage vers un SIEM ; alerter sur les anomalies'],
    ],
    further_reading: [
      { title: 'RFC 7454: BGP Operations and Security', url: 'https://www.rfc-editor.org/info/rfc7454/' },
      { title: 'RFC 6480: An Infrastructure to Support Secure Internet Routing', url: 'https://www.rfc-editor.org/info/rfc6480/' },
      { title: 'MANRS — Mutually Agreed Norms for Routing Security', url: 'https://www.manrs.org/' },
    ],
  },
};
