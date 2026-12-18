// Traducción al español neutro de la lección Seguridad del enrutamiento —
// fuente de autoría únicamente, leída por scripts/export-content.mjs.
// Nunca importar desde el código de la aplicación: los cuerpos premium
// traducidos pasan por la API de contenido con derecho de acceso, igual
// que el inglés. Estructura estrictamente paralela a ../routing.js — la
// prueba de paridad src/i18n/lessonI18n.test.js lo verifica. Los
// comandos, el código y las siglas permanecen en inglés.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'rt-routing-security': {
    overview: [
      'Los protocolos de enrutamiento se diseñaron para entornos de confianza, así que su postura predeterminada es peligrosamente abierta. Un atacante capaz de establecer una sesión, inyectar o suplantar puede crear un agujero negro, desviar o interceptar el tráfico de toda una red, e Internet lo ha visto repetidamente en secuestros y fugas de BGP.',
      'Esta lección conecta el enrutamiento con el plan de estudios de seguridad de Road to CISSP: las amenazas (routers no autorizados, inyección de rutas, secuestro de prefijos, fugas de rutas) y las defensas (autenticación, interfaces pasivas, filtrado de prefijos, RPKI, protección del plano de control y monitoreo).',
    ],
    learn: [
      {
        heading: 'Las amenazas',
        body: [
          'Un router no autorizado que forma una adyacencia puede inyectar rutas falsas para crear un agujero negro o capturar el tráfico. En BGP, el secuestro de prefijos (prefix hijacking) es anunciar espacio de direcciones que no te pertenece (el incidente de YouTube/Pakistán de 2008 es el caso clásico), y una fuga de rutas (route leak) es anunciar rutas en contra de la política, atrayendo tránsito por una red que no debería transportarlo. OSPF y RIP pueden atacarse inyectando LSA o actualizaciones manipuladas cuando las adyacencias no están autenticadas.',
        ],
      },
      {
        heading: 'Las defensas',
        body: [
          'Autentica criptográficamente cada adyacencia (llaveros de claves HMAC-SHA para OSPF/EIGRP/IS-IS, TCP-AO o MD5 para BGP) para que los pares no autorizados o suplantados no puedan unirse. Haz pasivas las interfaces orientadas a los hosts, para que un dispositivo en un puerto de acceso nunca pueda establecer una sesión. En los bordes BGP, filtra los prefijos de entrada y salida (listas de prefijos, filtros AS_PATH, límites max-prefix) y valida los orígenes con los ROA de RPKI para que los anuncios inválidos se descarten.',
          'Protege el propio router con la limitación del plano de control (control-plane policing, CoPP) para limitar la velocidad del tráfico que llega al proceso de enrutamiento y mitigar la denegación de servicio contra el plano de control.',
        ],
      },
      {
        heading: 'Detección y el SIEM',
        body: [
          'La prevención nunca es perfecta, así que monitorea. Registra los cambios de enrutamiento y envíalos a un SIEM: alerta sobre vecinos inesperados, cambios de origen de prefijos, agitación repentina de la tabla y fallos de autenticación. Los servicios de monitoreo BGP y las fuentes de origen de rutas detectan secuestros que tus propios routers no pueden ver. Es la misma disciplina de detección e investigación que los laboratorios de clasificación de registros y SIEM de la plataforma, aplicada al plano de control.',
        ],
      },
      {
        heading: 'Una lista de endurecimiento para routers',
        body: [
          'Protege primero el plano de control. Autentica cada adyacencia de enrutamiento (autenticación OSPF e IS-IS, contraseñas TCP-AO o MD5 para BGP), haz pasivas las interfaces orientadas a los usuarios para que nunca formen adyacencias y usa la limitación del plano de control para limitar la velocidad del tráfico dirigido al propio router. Para BGP, establece también límites max-prefix y la comprobación TTL de GTSM (RFC 5082) para que una sesión no pueda suplantarse desde lejos.',
          'Luego protege lo que el router acepta y anuncia. Filtra las rutas entrantes con listas de prefijos, descarta los bogons y tus propios prefijos que lleguen desde fuera, valida los orígenes con RPKI y filtra la salida para anunciar solo tu propio espacio; esa última regla es la que evita que causes una fuga de rutas. Por último, administra el dispositivo solo por SSH desde una red de administración, con AAA y registro en un SIEM.',
        ],
      },
    ],
    examples: [
      {
        title: 'Comprobar la validez RPKI de una ruta',
        code: 'ROA:  prefix 203.0.113.0/24, max length /24, origin AS64500\n\nAnnouncement                 Origin    Result\n---------------------------  --------  ---------\n203.0.113.0/24               AS64500   Valid\n203.0.113.0/24               AS64666   Invalid (wrong origin) -> drop\n203.0.113.128/25             AS64500   Invalid (longer than max length)\n198.51.100.0/24              AS64510   NotFound (no ROA)',
        explanation: 'La validación de origen de rutas (RFC 6811) rechaza los secuestros procedentes del AS equivocado y los anuncios más específicos; MANRS pide a las redes que filtren las rutas Invalid.',
      },
    ],
    cheatSheet: [
      ['Router no autorizado', 'Par no autorizado que inyecta rutas: autenticación + interfaces pasivas'],
      ['Secuestro de prefijos', 'Anunciar espacio de direcciones que no te pertenece'],
      ['Fuga de rutas', 'Anunciar rutas en contra de la política'],
      ['Autenticación', 'Llaveros HMAC-SHA (IGP), TCP-AO/MD5 (BGP)'],
      ['Filtrado de prefijos', 'listas de prefijos, filtros AS_PATH, max-prefix'],
      ['RPKI', 'Valida que un AS está autorizado a originar un prefijo'],
      ['CoPP', 'Limita la velocidad del tráfico hacia el plano de control'],
      ['Monitoreo', 'Registrar los cambios de enrutamiento en un SIEM; alertar sobre anomalías'],
    ],
    further_reading: [
      { title: 'RFC 7454: BGP Operations and Security', url: 'https://www.rfc-editor.org/info/rfc7454/' },
      { title: 'RFC 6480: An Infrastructure to Support Secure Internet Routing', url: 'https://www.rfc-editor.org/info/rfc6480/' },
      { title: 'MANRS — Mutually Agreed Norms for Routing Security', url: 'https://www.manrs.org/' },
    ],
  },
};
