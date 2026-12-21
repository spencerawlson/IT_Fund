// Traducción es (español neutro) de las lecciones de enrutamiento
// (10/10: rt-fundamentals … rt-routing-troubleshooting, recorrido
// completo desde el 2026-12-20) —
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
  "rt-fundamentals": {
    "cheatSheet": [
      [
        "Prefijo más largo",
        "La ruta más específica (máscara mayor) gana primero"
      ],
      [
        "Distancia administrativa",
        "Clasificación de confianza entre fuentes; gana la menor (Conn 0, Estática 1, EIGRP 90, OSPF 110, RIP 120)"
      ],
      [
        "Métrica",
        "Desempate solo dentro de un protocolo"
      ],
      [
        "Siguiente salto",
        "IP del router siguiente; puede necesitar una búsqueda recursiva a una interfaz de salida"
      ],
      [
        "Convergencia",
        "Todos los routers acuerdan rutas actuales, sin bucles"
      ],
      [
        "Plano de control frente a plano de datos",
        "Los protocolos construyen la tabla (RIB); la FIB reenvía paquetes"
      ],
      [
        "Sumarización",
        "Anunciar muchos prefijos como uno para reducir tablas y contener la inestabilidad"
      ]
    ],
    "examples": [
      {
        "code": "Router# show ip route\nO   10.1.0.0/16 [110/20] via 10.0.0.2\nS   10.1.5.0/24 [1/0]    via 10.0.0.9\nS*  0.0.0.0/0  [1/0]     via 203.0.113.1\n\nPaquete a 10.1.5.7  -> 10.1.5.0/24 (el más específico) -> 10.0.0.9\nPaquete a 10.1.9.7  -> 10.1.0.0/16                    -> 10.0.0.2\nPaquete a 8.8.8.8   -> ruta por defecto",
        "explanation": "Gana el prefijo coincidente más específico; la distancia administrativa solo decide entre el mismo prefijo aprendido de fuentes distintas.",
        "title": "Coincidencia del prefijo más largo"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1812: Requirements for IP Version 4 Routers",
        "url": "https://www.rfc-editor.org/info/rfc1812/"
      },
      {
        "title": "Documentación de FRRouting",
        "url": "https://docs.frrouting.org/en/latest/"
      },
      {
        "title": "Manual de Linux: ip-route(8)",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Cuando llega un paquete, el router busca la dirección de destino y elige la ruta con la coincidencia de prefijo más larga, la entrada más específica (la máscara mayor). Una ruta de host /32 vence a un /24, que vence a un predeterminado /0, sin importar qué protocolo o métrica los produjo. La especificidad se decide antes que todo lo demás.",
          "La ruta elegida da una IP de siguiente salto y/o una interfaz de salida. Una ruta solo con siguiente salto (recursiva) obliga a una segunda búsqueda para encontrar cómo llegar a ese siguiente salto; una ruta con interfaz de salida puede reenviar directamente."
        ],
        "heading": "La decisión de reenvío"
      },
      {
        "body": [
          "Las rutas son conectadas (una subred en una interfaz activa), estáticas (configuradas a mano) o dinámicas (aprendidas de un protocolo). Cuando el mismo prefijo se aprende de más de una fuente, la distancia administrativa (AD) desempata: la menor es la más confiable. Conectada 0, estática 1, eBGP 20, EIGRP 90, OSPF 110, RIP 120.",
          "Una métrica solo compara rutas del mismo protocolo: costo OSPF contra costo OSPF, conteo de saltos contra conteo de saltos. La AD decide entre protocolos; la métrica decide dentro de uno."
        ],
        "heading": "De dónde vienen las rutas, y en quién confiar"
      },
      {
        "body": [
          "El plano de control ejecuta los protocolos de enrutamiento y construye la tabla de enrutamiento (la RIB); el plano de datos reenvía paquetes usando la tabla de reenvío derivada (la FIB). Separarlos permite que el reenvío siga rápido mientras los protocolos piensan.",
          "Tras cualquier cambio de topología, la red está convergiendo hasta que cada router vuelve a tener una vista actualizada y sin bucles. La convergencia rápida y una buena sumarización (anunciar muchos prefijos como uno) son lo que mantiene estables las redes grandes."
        ],
        "heading": "Plano de control frente a plano de datos, y convergencia"
      },
      {
        "body": [
          "El router que toma estas decisiones es una caja de 1U: dos puertos WAN hacia Internet o la red siguiente, cuatro puertos LAN hacia adentro y un puerto de gestión separado para que el tráfico de administración nunca viaje por la ruta de datos. Un puerto de consola da acceso CLI serie para el día en que la propia red esté caída. Dentro, una CPU multinúcleo y RAM ECC guardan la tabla de enrutamiento y la tabla de reenvío que describe la lección: el plano de control y el plano de datos son software, pero se ejecutan en este hardware, y un router con una tabla completa de Internet necesita la memoria para contenerla."
        ],
        "heading": "La caja que enruta"
      },
      {
        "body": [
          "Todo protocolo dinámico es una respuesta a la misma pregunta —cómo acuerdan los routers las rutas sin que un humano dibuje el mapa—, pero las respuestas difieren en algoritmo, métrica y escala. El color agrupa las familias: los IGP (Interior Gateway Protocols) se ejecutan dentro de una organización; BGP, el único EGP (Exterior Gateway Protocol), cose las organizaciones entre sí.",
          {
            "stack": {
              "items": [
                {
                  "badge": "RIP",
                  "does": "El IGP clásico que enruta por rumores: los vecinos anuncian toda su tabla, y la mejor ruta es la de menos saltos. El conteo de saltos es la métrica, y 15 saltos es el máximo: 16 significa inalcanzable, lo que limita RIP a redes pequeñas.",
                  "examples": "15 saltos máx. — 16 es inalcanzable; AD 120",
                  "name": "RIP — Routing Information Protocol",
                  "tag": "vector distancia",
                  "tone": 3
                },
                {
                  "badge": "OSPF",
                  "does": "El IGP de estado de enlace de estándar abierto. Cada router aprende la topología completa y ejecuta el algoritmo de ruta más corta de Dijkstra. La métrica es el costo, derivado del ancho de banda (ancho de banda de referencia dividido por el ancho de banda de la interfaz); gana el costo menor. Las redes grandes se dividen en áreas para contener la inundación.",
                  "examples": "Costo desde el ancho de banda; AD 110; las áreas lo escalan",
                  "name": "OSPF — Open Shortest Path First",
                  "tag": "estado de enlace",
                  "tone": 2
                },
                {
                  "badge": "EIGRP",
                  "does": "IGP de origen Cisco que se comporta como un protocolo avanzado de vector distancia. Su métrica compuesta pondera por defecto el ancho de banda y el retardo. El algoritmo DUAL precalcula sucesores factibles, dando una convergencia muy rápida, y es el IGP dinámico más confiable, con AD 90.",
                  "examples": "AD 90 — el IGP dinámico más confiable",
                  "name": "EIGRP — Enhanced Interior Gateway Routing Protocol",
                  "tag": "híbrido",
                  "tone": 4
                },
                {
                  "badge": "IS-IS",
                  "does": "El otro IGP de estado de enlace, nacido en el mundo OSI y favorito de los grandes proveedores de servicios. En lugar de áreas estilo OSPF usa niveles: el nivel 1 enruta dentro de un área, el nivel 2 forma la columna vertebral entre áreas, y los routers L1/L2 hablan ambos.",
                  "examples": "Niveles, no áreas: L1 dentro, L2 entre áreas",
                  "name": "IS-IS — Intermediate System to Intermediate System",
                  "tag": "estado de enlace",
                  "tone": 2
                },
                {
                  "badge": "BGP",
                  "does": "El EGP que hace funcionar el propio Internet. BGP no mide enlaces: intercambia rutas como secuencias de números de sistema autónomo (el AS-path) y aplica políticas para elegir. Viaja sobre TCP 179, y su confianza difiere por lado: eBGP es AD 20, iBGP es AD 200.",
                  "examples": "Métrica AS-path; eBGP 20, iBGP 200; TCP 179",
                  "name": "BGP — Border Gateway Protocol",
                  "tag": "vector de ruta",
                  "tone": 7
                }
              ],
              "title": "Protocolos de enrutamiento comparados"
            }
          }
        ],
        "heading": "Los protocolos de enrutamiento de un vistazo"
      }
    ],
    "overview": [
      "El enrutamiento es cómo un router decide dónde enviar un paquete que no originó. Compara la IP de destino del paquete con su tabla de enrutamiento y lo reenvía por la mejor ruta coincidente, salto a salto, con cada router tomando su propia decisión independiente.",
      "Esta lección cubre los bloques básicos que comparte todo protocolo: la tabla de enrutamiento, cómo se originan las rutas (conectadas, estáticas, dinámicas), la coincidencia del prefijo más largo, la distancia administrativa, las métricas, la convergencia y la separación entre el plano de control y el plano de datos."
    ]
  },
  "rt-static": {
    "cheatSheet": [
      [
        "Ruta estática",
        "Configurada a mano; predecible, sin sobrecarga, sin autorreparación"
      ],
      [
        "Ruta por defecto",
        "0.0.0.0/0 — coincide con todo lo que no está enrutado más específicamente"
      ],
      [
        "Estática recursiva",
        "Solo IP de siguiente salto; necesita una segunda búsqueda"
      ],
      [
        "Estática directamente conectada",
        "Nombra la interfaz de salida; sin recursión"
      ],
      [
        "Estática flotante",
        "Respaldo con AD mayor; se instala solo si la principal falla"
      ],
      [
        "Verificar",
        "show ip route / show ipv6 route; vigila S*"
      ]
    ],
    "examples": [
      {
        "code": "! Estática directamente conectada a una LAN\nip route 192.168.20.0 255.255.255.0 GigabitEthernet0/1\n\n! Estática recursiva vía un siguiente salto\nip route 10.2.0.0 255.255.0.0 10.0.0.2\n\n! Ruta por defecto (puerta de enlace de último recurso)\nip route 0.0.0.0 0.0.0.0 203.0.113.1\n\n! Respaldo estático flotante (AD 200) por un enlace secundario\nip route 0.0.0.0 0.0.0.0 198.51.100.1 200",
        "title": "Estática, por defecto y estática flotante (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1812: Requirements for IP Version 4 Routers",
        "url": "https://www.rfc-editor.org/info/rfc1812/"
      },
      {
        "title": "ip-route(8) — página del manual de Linux",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "title": "Rutas estáticas — Documentación de FRRouting",
        "url": "https://docs.frrouting.org/en/latest/static.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Una ruta estática fija un destino a un siguiente salto o una interfaz de salida. Una ruta por defecto, `0.0.0.0/0` (o `::/0` para IPv6), es la puerta de enlace de último recurso: coincide con todo lo que ninguna ruta más específica cubre, y así es como los sitios stub llegan a Internet.",
          "Una estática recursiva nombra solo una IP de siguiente salto, así que el router debe resolver esa IP a una interfaz; una estática directamente conectada nombra la interfaz de salida y evita la segunda búsqueda."
        ],
        "heading": "Rutas estáticas y por defecto"
      },
      {
        "body": [
          "Una estática flotante es un respaldo con una distancia administrativa deliberadamente mayor que la ruta preferida. Mientras la ruta principal (AD menor) está activa, la ruta flotante se queda fuera de la tabla; cuando la principal desaparece, el respaldo se instala automáticamente. Por ejemplo, para respaldar una ruta OSPF (AD 110), configura la estática con AD 200: mientras OSPF está activo, su AD 110 gana y la estática se queda fuera de la tabla, y si OSPF pierde la ruta, la estática AD 200 se instala automáticamente. Una estática con una AD menor que la ruta dinámica —digamos AD 5— ganaría de inmediato y no es un respaldo en absoluto."
        ],
        "heading": "Rutas estáticas flotantes"
      },
      {
        "body": [
          "Una sola ruta por defecto equivocada puede crear un agujero negro o desviar cada paquete sin coincidencia de la red, así que verifica `show ip route` tras cualquier cambio. Las estáticas no pueden ser suplantadas por un vecino no autorizado, lo que las hace atractivas en enlaces pequeños, confiables y de una sola ruta, pero en cualquier cosa mayor, su falta de autorreparación es una desventaja."
        ],
        "heading": "Implicaciones de seguridad"
      },
      {
        "body": [
          "Las rutas estáticas no son un atajo de principiante; son el diseño correcto en varios lugares. Una red stub con una sola salida, como una sucursal con un solo enlace a la sede, solo necesita una ruta por defecto: no hay ruta alternativa que un protocolo pueda descubrir. Las rutas estáticas también son predecibles, no usan CPU ni ancho de banda en actualizaciones de protocolo y no puede manipularlas un dispositivo no autorizado que envíe actualizaciones de enrutamiento falsas.",
          "Su debilidad es que no reaccionan. Si el siguiente salto falla pero la interfaz sigue activa, el router sigue enviando tráfico a un agujero negro. Combina las rutas estáticas importantes con un mecanismo de seguimiento (una sonda IP SLA que retira la ruta cuando el siguiente salto deja de responder) o un respaldo estático flotante, y documenta cada ruta estática, porque nadie recuerda por qué existe una ruta a 10.99.0.0/16 tres años después."
        ],
        "heading": "Cuándo el enrutamiento estático es la elección correcta"
      }
    ],
    "overview": [
      "Las rutas estáticas son caminos que configuras a mano. No añaden sobrecarga de protocolo, son completamente predecibles y un vecino no puede manipularlas, pero no se adaptan cuando cambia la topología, así que no escalan.",
      "Esta lección cubre las rutas estáticas y por defecto, las estáticas recursivas frente a las directamente conectadas, las estáticas flotantes como respaldo y las implicaciones de seguridad de equivocarse con una ruta por defecto."
    ]
  },
  "rt-rip": {
    "cheatSheet": [
      [
        "Métrica",
        "Conteo de saltos (ignora el ancho de banda)"
      ],
      [
        "Saltos máx.",
        "15 utilizables; 16 = inalcanzable"
      ],
      [
        "Horizonte dividido",
        "No anunciar una ruta de vuelta por su interfaz de origen"
      ],
      [
        "Envenenamiento de ruta",
        "Anunciar una ruta muerta como métrica 16"
      ],
      [
        "Poison reverse",
        "Enviar la ruta envenenada de vuelta hacia la fuente"
      ],
      [
        "RIPv2 frente a v1",
        "Classless, multicast 224.0.0.9, autenticación"
      ],
      [
        "RIPng",
        "RIP para IPv6 (UDP 521)"
      ]
    ],
    "examples": [
      {
        "code": "router rip\n version 2\n no auto-summary\n network 192.168.1.0\n network 10.0.0.0\n passive-interface GigabitEthernet0/0   ! orientada a hosts: anunciar, no emparejar",
        "title": "RIPv2 con una interfaz pasiva (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 2453: RIP Version 2",
        "url": "https://www.rfc-editor.org/info/rfc2453/"
      },
      {
        "title": "RFC 2080: RIPng for IPv6",
        "url": "https://www.rfc-editor.org/info/rfc2080/"
      },
      {
        "title": "RFC 2091: Triggered Extensions to RIP to Support Demand Circuits",
        "url": "https://www.rfc-editor.org/info/rfc2091/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un router de vector distancia no construye un mapa de la red. Simplemente cree lo que le dicen sus vecinos («enrutamiento por rumores») y suma su propia distancia. La distancia de RIP es el conteo de saltos, así que ignora por completo el ancho de banda: una ruta de 3 saltos por enlaces gigabit pierde contra una de 2 saltos por un enlace serie lento.",
          "La métrica llega como máximo a 15; 16 significa inalcanzable. Ese techo bajo limita el tamaño de la red, pero también acota hasta dónde puede contar un bucle."
        ],
        "heading": "Vector distancia por rumores"
      },
      {
        "body": [
          "El horizonte dividido (split horizon) prohíbe anunciar una ruta de vuelta por la interfaz por la que se aprendió, matando el bucle más simple de dos routers. El envenenamiento de ruta anuncia una ruta muerta con métrica 16 para que los vecinos la descarten de inmediato en lugar de dejarla caducar. El poison reverse envía esa ruta envenenada de vuelta hacia la fuente como un «por mí no» explícito.",
          "Junto con las actualizaciones disparadas (enviar los cambios al instante en lugar de esperar el temporizador periódico), estos mecanismos doman el problema de la cuenta al infinito que aqueja a los diseños ingenuos de vector distancia."
        ],
        "heading": "Detener los bucles"
      },
      {
        "body": [
          "RIPv1 es classful y difunde actualizaciones por broadcast. RIPv2 es classless (admite VLSM/CIDR), envía multicast a 224.0.0.9 y admite autenticación. RIPng lleva IPv6 sobre UDP 521. En cualquier versión, marca pasivas las interfaces orientadas a hosts para anunciar sus subredes sin enviar ni aceptar actualizaciones allí, y activa la autenticación de RIPv2 para que un dispositivo no autorizado no pueda inyectar rutas."
        ],
        "heading": "Versiones y endurecimiento"
      },
      {
        "body": [
          "Los límites de RIP son severos: un máximo de 15 saltos, una métrica de conteo de saltos que ignora el ancho de banda y una convergencia medida en minutos. Las redes empresariales modernas usan OSPF, EIGRP o IS-IS en su lugar. RIP aún aparece en redes heredadas pequeñas, en algunos dispositivos embebidos e industriales y en exámenes de certificación, porque es el ejemplo más claro de cómo funciona y falla el enrutamiento por vector distancia.",
          "Si heredas una red RIP, endurécela antes de reemplazarla: ejecuta RIPv2 (RIPv1 no tiene autenticación ni máscaras de subred), activa la autenticación MD5 o con clave en cada interfaz y haz pasivas las interfaces orientadas a hosts para que el router no anuncie a segmentos de usuarios ni acepte sus actualizaciones. Luego planifica la migración a un protocolo de estado de enlace."
        ],
        "heading": "Por qué RIP sobrevive, y dónde lo encontrarás"
      }
    ],
    "overview": [
      "RIP es el protocolo clásico de vector distancia: los routers anuncian toda su tabla a los vecinos directamente conectados y eligen rutas por conteo de saltos. Es simple y fácil de configurar, y por eso mismo es útil para aprender cómo se comportan realmente el enrutamiento dinámico y los bucles de enrutamiento.",
      "Esta lección cubre la métrica de conteo de saltos y el límite de 15 saltos, las versiones de RIP (v1, v2, RIPng), los temporizadores y los mecanismos de prevención de bucles: horizonte dividido (split horizon), envenenamiento de ruta, poison reverse y actualizaciones disparadas."
    ]
  },
  "rt-ospf": {
    "cheatSheet": [
      [
        "Tipo",
        "Estado de enlace; inunda LSA, ejecuta SPF (Dijkstra)"
      ],
      [
        "ID de router",
        "La IP loopback mayor, si no la IP activa mayor, si no se fija a mano"
      ],
      [
        "Métrica",
        "Costo = ancho de banda de referencia ÷ ancho de banda de la interfaz"
      ],
      [
        "Estado Full",
        "Adyacencia completa y LSDB sincronizadas"
      ],
      [
        "Área 0",
        "La columna vertebral; cada área debe conectarse a ella"
      ],
      [
        "ABR / ASBR",
        "Borde área↔columna vertebral / inyector de rutas externas"
      ],
      [
        "DR/BDR",
        "Recorta la inundación en segmentos multiacceso de broadcast"
      ],
      [
        "IPv6",
        "OSPFv3"
      ]
    ],
    "examples": [
      {
        "code": "router ospf 1\n router-id 1.1.1.1\n auto-cost reference-bandwidth 10000   ! referencia de 10 Gbps\n network 10.0.12.0 0.0.0.3 area 0\n network 192.168.1.0 0.0.0.255 area 0\n passive-interface GigabitEthernet0/0  ! LAN: anunciar, no emparejar",
        "title": "OSPF en el Área 0 con una interfaz pasiva (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 2328: OSPF Version 2",
        "url": "https://www.rfc-editor.org/info/rfc2328/"
      },
      {
        "title": "RFC 5340: OSPF for IPv6",
        "url": "https://www.rfc-editor.org/info/rfc5340/"
      },
      {
        "title": "RFC 5709: OSPFv2 HMAC-SHA Cryptographic Authentication",
        "url": "https://www.rfc-editor.org/info/rfc5709/"
      }
    ],
    "learn": [
      {
        "body": [
          "Los routers se encuentran con paquetes Hello, que deben coincidir en área, subred/máscara, temporizadores y autenticación antes de que pueda formarse una adyacencia. La adyacencia recorre estados —Down, Init, 2-Way, ExStart, Exchange, Loading, Full— y solo en Full los dos routers han sincronizado sus bases de datos de estado de enlace.",
          "Cada router origina LSA (anuncios de estado de enlace) que describen sus enlaces; estos inundan el área hasta que cada router tiene la misma LSDB. Un bloqueo en ExStart/Exchange casi siempre significa una MTU que no coincide."
        ],
        "heading": "Vecinos, adyacencias y la base de datos"
      },
      {
        "body": [
          "Contra la LSDB completa, cada router ejecuta SPF (Dijkstra) para construir su propio árbol de rutas más cortas, usando el costo como métrica. El costo se deriva del ancho de banda de la interfaz (ancho de banda de referencia ÷ ancho de banda), así que deberías fijar un ancho de banda de referencia coherente en toda la red cuando los enlaces superen 100 Mbps.",
          "OSPF escala mediante áreas. Cada área que no es la columna vertebral debe tocar el Área 0 (la columna vertebral); un router de borde de área (ABR) une un área a la columna vertebral y sumariza entre ellas, mientras que un ASBR inyecta rutas externas (de otro protocolo) en OSPF."
        ],
        "heading": "SPF, costo y áreas"
      },
      {
        "body": [
          "En un segmento multiacceso de broadcast, que cada router fuera totalmente adyacente con cada otro inundaría LSA duplicados. OSPF elige un router designado (y un respaldo) para que todos formen adyacencia completa solo con el DR/BDR, recortando drásticamente la inundación. Los enlaces punto a punto no necesitan DR.",
          "Protege OSPF con autenticación criptográfica en las adyacencias y `passive-interface` en los puertos orientados a hosts, para que un dispositivo no autorizado no pueda emparejarse e inyectar LSA falsos. OSPFv3 lleva IPv6 (y, mediante familias de direcciones, también IPv4)."
        ],
        "heading": "DR/BDR y endurecimiento"
      }
    ],
    "overview": [
      "OSPF es el protocolo de puerta de enlace interior más común en las empresas. Es de estado de enlace: cada router inunda una descripción de sus propios enlaces, así que todos los routers de un área construyen una base de datos idéntica y calculan de forma independiente las rutas más cortas con el algoritmo de Dijkstra. El resultado converge rápido y evita los bucles que persiguen a los protocolos de vector distancia.",
      "Esta lección cubre los ID de router, el descubrimiento de vecinos con Hello y los estados de adyacencia, los LSA y la LSDB, SPF y el costo, la jerarquía de áreas con la columna vertebral del Área 0, los ABR/ASBR y la elección DR/BDR en enlaces multiacceso."
    ]
  },
  "rt-eigrp": {
    "cheatSheet": [
      [
        "Algoritmo",
        "DUAL — respaldos precalculados, sin bucles"
      ],
      [
        "Métrica",
        "Compuesta: ancho de banda + retardo por defecto"
      ],
      [
        "Sucesor",
        "La mejor ruta, instalada en la tabla"
      ],
      [
        "Sucesor factible",
        "Respaldo precalificado sin bucles"
      ],
      [
        "Condición de factibilidad",
        "RD del vecino < FD actual"
      ],
      [
        "AD",
        "90 interna, 170 externa"
      ],
      [
        "Stub",
        "Limita las rutas anunciadas y el alcance de las consultas"
      ]
    ],
    "examples": [
      {
        "code": "router eigrp 100\n network 10.0.0.0 0.0.0.255\n network 192.168.10.0 0.0.0.255\n passive-interface GigabitEthernet0/0\n eigrp stub connected summary        ! en un router spoke",
        "title": "EIGRP con modo con nombre y un spoke stub (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 7868: Cisco's Enhanced Interior Gateway Routing Protocol (EIGRP)",
        "url": "https://www.rfc-editor.org/info/rfc7868/"
      },
      {
        "title": "RFC 7868 — IETF Datatracker",
        "url": "https://datatracker.ietf.org/doc/html/rfc7868"
      }
    ],
    "learn": [
      {
        "body": [
          "Los routers EIGRP descubren vecinos con Hello (multicast 224.0.0.10) y deben coincidir en el número de AS y los valores K para emparejarse. Su métrica es compuesta: por defecto ancho de banda y retardo (la carga, la fiabilidad y la MTU están disponibles pero apagadas, para mantener la métrica estable). Las rutas EIGRP internas tienen AD 90; las externas (redistribuidas), 170."
        ],
        "heading": "La métrica compuesta y los vecinos"
      },
      {
        "body": [
          "Para cada destino, EIGRP sigue una distancia factible (su propia mejor métrica) y la distancia reportada de cada vecino (la métrica de ese vecino hacia el prefijo). El sucesor es el mejor siguiente salto y entra en la tabla de enrutamiento. Un sucesor factible es un respaldo precalificado.",
          "Un respaldo solo califica si cumple la condición de factibilidad: la distancia reportada del vecino es menor que tu distancia factible actual. Eso prueba que el vecino está realmente más cerca del destino, así que usarlo no puede crear un bucle. Si el sucesor falla y existe un sucesor factible, DUAL cambia al instante sin recalcular."
        ],
        "heading": "DUAL: sucesores y sucesores factibles"
      },
      {
        "body": [
          "En diseños hub-and-spoke, un spoke configurado como stub de EIGRP anuncia solo sus rutas conectadas/sumarizadas y le dice al hub que no le envíe consultas. Esto reduce el dominio de consultas, que es lo principal que frena la convergencia de EIGRP a escala. EIGRP también admite IPv4 e IPv6 y, aunque históricamente era propietario de Cisco, ahora está publicado como RFC 7868 informativo."
        ],
        "heading": "Escalar con stubs"
      },
      {
        "body": [
          "La tabla de topología es de donde viene la velocidad de EIGRP. `show ip eigrp topology` enumera, para cada prefijo, el sucesor y cualquier sucesor factible con su distancia factible (FD) y su distancia reportada (RD). Una ruta es sucesor factible solo si su RD es menor que la FD actual, lo que garantiza que la ruta no tiene bucles. Cuando el sucesor falla, un sucesor factible se instala de inmediato, sin enviar consultas.",
          "Si no existe sucesor factible, la ruta pasa a activa y el router consulta a sus vecinos. En una red grande esas consultas pueden extenderse mucho, y un router que nunca recibe respuesta deja la ruta atascada en activo (stuck-in-active), reiniciando al vecino que no respondió. Sumarizar rutas y configurar routers stub acota el alcance de las consultas, y por eso la sección de escalado insiste en ellos."
        ],
        "heading": "Ver trabajar a DUAL"
      }
    ],
    "overview": [
      "EIGRP es el protocolo avanzado de vector distancia de Cisco. Mantiene la simplicidad del vector distancia, pero añade DUAL, que precalcula rutas de respaldo sin bucles para que la conmutación por error sea casi instantánea, a menudo más rápida que la reconvergencia de OSPF.",
      "Esta lección cubre los vecinos y la métrica compuesta, los conceptos de DUAL (distancia factible, distancia reportada, sucesor, sucesor factible), la condición de factibilidad que garantiza la ausencia de bucles y el enrutamiento stub."
    ]
  },
  "rt-isis": {
    "cheatSheet": [
      [
        "Tipo",
        "Estado de enlace sobre la capa 2 (CLNS), no IP"
      ],
      [
        "Niveles",
        "L1 intra-área, L2 columna vertebral, L1/L2 ambos"
      ],
      [
        "Columna vertebral",
        "Conjunto contiguo de routers de nivel 2"
      ],
      [
        "NET/NSAP",
        "Identidad del router que codifica área + ID de sistema"
      ],
      [
        "LSP",
        "PDU de estado de enlace inundada para construir la LSDB"
      ],
      [
        "DIS",
        "Router designado en una LAN (sin respaldo)"
      ],
      [
        "IPv6",
        "Añadido mediante TLV, sin versión nueva del protocolo"
      ]
    ],
    "examples": [
      {
        "code": "router isis CORE\n net 49.0001.1921.6800.1001.00     ! área 49.0001, ID de sistema 1921.6800.1001\n is-type level-2-only\n metric-style wide\n!\ninterface Gi0/0\n ip router isis CORE\n isis network point-to-point",
        "explanation": "El NET codifica el área y un ID de sistema único. IS-IS se ejecuta directamente sobre la capa 2, no sobre IP, y esa es una razón por la que los grandes ISP lo prefieren.",
        "title": "Una configuración mínima de IS-IS"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 1195: Use of OSI IS-IS for Routing in TCP/IP and Dual Environments",
        "url": "https://www.rfc-editor.org/info/rfc1195/"
      },
      {
        "title": "RFC 5308: Routing IPv6 with IS-IS",
        "url": "https://www.rfc-editor.org/info/rfc5308/"
      },
      {
        "title": "RFC 5304: IS-IS Cryptographic Authentication",
        "url": "https://www.rfc-editor.org/info/rfc5304/"
      }
    ],
    "learn": [
      {
        "body": [
          "Los routers IS-IS son de nivel 1 (intra-área), de nivel 2 (columna vertebral entre áreas) o L1/L2 (ambos, el equivalente de un ABR de OSPF). La columna vertebral es simplemente la cadena contigua de routers de nivel 2; a diferencia del Área 0 fija de OSPF, no hay un número de área mágico: el conjunto L2 solo tiene que mantenerse conectado.",
          "Un router se identifica con un NET (Network Entity Title), una dirección NSAP que codifica el ID de área y un ID de sistema, notablemente no una dirección IP, lo que mantiene el plano de control fuera del plano de datos IP."
        ],
        "heading": "Niveles y la columna vertebral"
      },
      {
        "body": [
          "Cada router origina PDU de estado de enlace (LSP) que describen sus enlaces; estas inundan la red para que cada router tenga una base de datos idéntica y ejecute SPF para las rutas más cortas: la misma idea de estado de enlace que OSPF. En una LAN, IS-IS elige un DIS (Designated Intermediate System) para reducir la inundación, análogo al DR de OSPF pero sin DIS de respaldo y con una preferencia más simple."
        ],
        "heading": "LSP, SPF y el DIS"
      },
      {
        "body": [
          "IS-IS escala limpiamente, y como las rutas y las familias de direcciones viajan en TLV, añadir IPv6 fue solo añadir TLV nuevos, sin una versión nueva del protocolo, a diferencia de OSPFv2 → OSPFv3. Las métricas anchas eliminaron el pequeño techo original de métrica por enlace. Ejecutarse sobre CLNS también significa que el plano de control de enrutamiento es más difícil de alcanzar y atacar desde el plano de datos IP."
        ],
        "heading": "Por qué gusta a los proveedores"
      },
      {
        "body": [
          "Los comandos reflejan los de OSPF. `show isis neighbors` confirma las adyacencias y su nivel (L1, L2 o L1L2); `show isis database` enumera las PDU de estado de enlace que tiene cada router, que deberían ser idénticas entre routers del mismo nivel; y `show ip route isis` muestra lo que IS-IS instaló realmente. Una adyacencia ausente suele ser un nivel que no coincide, un área que no coincide en un enlace L1, una MTU o autenticación que no coincide, o una interfaz donde IS-IS no está activado.",
          "Como IS-IS lleva su información en TLV en lugar de formatos de paquete fijos, se extendió para IPv6 sin una versión nueva del protocolo y es la base habitual del enrutamiento por segmentos y la ingeniería de tráfico en redes de proveedores. Activa la autenticación tanto para los hello como para los LSP; sin ella, un dispositivo en el enlace puede formar una adyacencia e inyectar rutas."
        ],
        "heading": "Operar IS-IS en el día a día"
      }
    ],
    "overview": [
      "IS-IS es un protocolo de estado de enlace, como OSPF, pero se ejecuta directamente sobre la capa 2 (CLNS) en lugar de sobre IP. Ese diseño, más su extensibilidad mediante TLV, lo convierte en favorito en las grandes columnas vertebrales de proveedores de servicios.",
      "Esta lección cubre la jerarquía de nivel 1 / nivel 2, el direccionamiento NET (NSAP), los LSP y la base de datos de estado de enlace, el DIS en segmentos LAN y por qué IS-IS añadió IPv6 sin dolor."
    ]
  },
  "rt-bgp": {
    "cheatSheet": [
      [
        "Función",
        "Enrutamiento inter-AS (Internet) por vector de ruta"
      ],
      [
        "Transporte",
        "TCP 179; pares configurados explícitamente"
      ],
      [
        "eBGP frente a iBGP",
        "Entre AS (AD 20) frente a dentro de un AS (AD 200)"
      ],
      [
        "AS_PATH",
        "AS atravesados; prevención de bucles + ruta más corta"
      ],
      [
        "LOCAL_PREF",
        "Política saliente dentro del AS (gana la más alta)"
      ],
      [
        "MED",
        "Sugiere el punto de entrada de un vecino (gana el más bajo)"
      ],
      [
        "Reflector de ruta",
        "Elimina la necesidad de malla completa iBGP"
      ],
      [
        "Filtrado",
        "Listas de prefijos, filtros AS_PATH, max-prefix, RPKI"
      ]
    ],
    "examples": [
      {
        "code": "router bgp 65001\n neighbor 203.0.113.1 remote-as 65002\n network 198.51.100.0 mask 255.255.255.0\n neighbor 203.0.113.1 prefix-list OUT out\n neighbor 203.0.113.1 maximum-prefix 1000\n!\nip prefix-list OUT permit 198.51.100.0/24   ! anunciar solo lo que es nuestro",
        "title": "Emparejamiento eBGP con un filtro de lista de prefijos (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "RFC 4271: A Border Gateway Protocol 4 (BGP-4)",
        "url": "https://www.rfc-editor.org/info/rfc4271/"
      },
      {
        "title": "RFC 7454: BGP Operations and Security",
        "url": "https://www.rfc-editor.org/info/rfc7454/"
      },
      {
        "title": "RFC 8212: Default External BGP (EBGP) Route Propagation Behavior without Policies",
        "url": "https://www.rfc-editor.org/info/rfc8212/"
      }
    ],
    "learn": [
      {
        "body": [
          "Un sistema autónomo es una red bajo una sola política de enrutamiento, identificada por un ASN. Los pares BGP se configuran explícitamente y hablan por TCP 179: ese transporte fiable evita que BGP inunde como los IGP. eBGP funciona entre AS distintos (AD 20); iBGP funciona dentro de un AS (AD 200) y, como iBGP no vuelve a anunciar las rutas aprendidas de un par iBGP a otro, necesita una malla completa o reflectores de ruta.",
          "Los pares intercambian mensajes OPEN (establecimiento), UPDATE (anunciar/retirar NLRI con atributos), KEEPALIVE (mantener la sesión) y NOTIFICATION (error/cierre)."
        ],
        "heading": "Sistemas autónomos y sesiones"
      },
      {
        "body": [
          "BGP no usa una sola métrica; recorre una lista ordenada de atributos. En Cisco el orden empieza por: Weight más alto (local al router), luego Local Preference más alta (política saliente en todo el AS), rutas de origen local, AS_PATH más corto, Origin más bajo, MED más bajo, eBGP antes que iBGP, y así sucesivamente.",
          "AS_PATH enumera los AS que atravesó una ruta: sirve tanto para prevenir bucles (rechazar rutas que contengan tu propio ASN) como para preferir la ruta más corta. LOCAL_PREF dirige el tráfico que sale de tu AS; MED sugiere a un vecino qué punto de entrada a tu AS preferir; las comunidades etiquetan rutas para que los pares apliquen la política acordada."
        ],
        "heading": "Atributos y selección de la mejor ruta"
      },
      {
        "body": [
          "Los reflectores de ruta eliminan el requisito de malla completa de iBGP al volver a anunciar rutas iBGP, así evitas n(n-1)/2 sesiones. Como BGP cree lo que anuncia un par, el filtrado es esencial: listas de prefijos, filtros AS_PATH, límites max-prefix y validación de origen RPKI te protegen —y también al resto de Internet— de fugas y secuestros."
        ],
        "heading": "Escala y seguridad"
      }
    ],
    "overview": [
      "BGP es el protocolo de enrutamiento de Internet. Es un protocolo de vector de ruta que intercambia accesibilidad entre sistemas autónomos y elige rutas por política y atributos, no por costo interno. Si una organización se conecta a varios proveedores (multihoming), BGP es la forma de hacerlo.",
      "Esta lección cubre los sistemas autónomos y los ASN, eBGP frente a iBGP, los tipos de mensajes BGP, los principales atributos de ruta, el orden de selección de la mejor ruta y herramientas de escala y seguridad como los reflectores de ruta y el filtrado de prefijos."
    ]
  },
  "rt-redistribution": {
    "cheatSheet": [
      [
        "Redistribución",
        "Inyectar rutas de un protocolo en otro"
      ],
      [
        "Métrica inicial",
        "Métrica de partida requerida (las métricas no cruzan protocolos)"
      ],
      [
        "OSPF E2 frente a E1",
        "E2 = solo costo inicial; E1 añade costo interno"
      ],
      [
        "Etiqueta de ruta",
        "Marcar rutas para filtrarlas al volver"
      ],
      [
        "Ajuste de AD",
        "Mantener las rutas nativas preferidas frente a copias redistribuidas"
      ],
      [
        "Punto único",
        "Menos límites = menos bucles"
      ],
      [
        "Verificar",
        "show ip route + traceroute en ambos dominios"
      ]
    ],
    "examples": [
      {
        "code": "router eigrp 100\n redistribute ospf 1 metric 1000000 100 255 1 1500 route-map FROM-OSPF\n!\nroute-map FROM-OSPF deny 10\n match tag 110            ! bloquear las rutas etiquetadas a la salida\nroute-map FROM-OSPF permit 20\n set tag 100",
        "title": "Redistribuir OSPF en EIGRP con un filtro de etiqueta (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "OSPF — FRRouting Documentation",
        "url": "https://docs.frrouting.org/en/latest/ospfd.html"
      },
      {
        "title": "Zebra — FRRouting Documentation",
        "url": "https://docs.frrouting.org/en/latest/zebra.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada protocolo mide las rutas de forma distinta: el costo OSPF no significa nada para EIGRP, cuya métrica compuesta no significa nada para RIP. Al redistribuir debes aportar una métrica inicial (predeterminada) para las rutas inyectadas, dándoles un valor de partida sensato en el protocolo receptor. Al redistribuir en OSPF, las externas son de tipo externo 2 (E2) por defecto, con solo el costo inicial; E1 añade el costo interno por el camino."
        ],
        "heading": "Por qué las métricas no se traducen"
      },
      {
        "body": [
          "Con redistribución bidireccional entre dos protocolos, una ruta puede salir del dominio A, entrar en el dominio B y redistribuirse de vuelta a A, pareciendo ahora una ruta externa, lo que causa bucles y rutas subóptimas. Las soluciones son etiquetas y filtros: etiqueta las rutas al salir de un dominio y deniega que las etiquetadas vuelvan a entrar, y sube la distancia administrativa de las rutas redistribuidas para que las nativas sigan siendo preferidas.",
          "Prefiere un único punto de redistribución bien controlado cuando sea posible; cada límite extra multiplica el riesgo."
        ],
        "heading": "El problema del bucle y cómo romperlo"
      },
      {
        "body": [
          "Tras configurar la redistribución, lee `show ip route` en ambos dominios y ejecuta `traceroute` para confirmar que las rutas son correctas y sin bucles. Cuidado con `redistribute connected`: sin un route-map puede filtrar subredes de gestión o tránsito que nunca quisiste anunciar."
        ],
        "heading": "Verificar, siempre"
      },
      {
        "body": [
          "Considera dos routers, R1 y R2, cada uno conectado a un dominio OSPF y a un dominio EIGRP y redistribuyendo en ambas direcciones. Sin controles, una ruta de EIGRP entra en OSPF en R1, cruza OSPF hasta R2 y se redistribuye de vuelta a EIGRP, a veces con mejor métrica que la original. El tráfico entonces da vueltas o toma el camino largo.",
          "La solución estándar es el etiquetado. Cuando R1 y R2 redistribuyen EIGRP en OSPF ponen la etiqueta 100; al redistribuir OSPF en EIGRP deniegan todo lo que lleve la etiqueta 100, y al revés con la etiqueta 200. Pon también una métrica inicial explícita en cada redistribución, filtra con listas de prefijos para que solo crucen las redes previstas y verifica en ambos routers con `show ip route` que cada prefijo se aprende de su protocolo nativo."
        ],
        "heading": "Un diseño trabajado de redistribución mutua"
      }
    ],
    "overview": [
      "La redistribución inyecta rutas aprendidas por un protocolo de enrutamiento en otro: por ejemplo, anunciar rutas OSPF en EIGRP para que dos dominios puedan alcanzarse. Es potente y a menudo necesaria en migraciones o en el borde de dominios administrativos distintos, pero también es una de las formas más fáciles de crear bucles de enrutamiento.",
      "Esta lección cubre las métricas iniciales, el etiquetado y filtrado de rutas, el ajuste de la distancia administrativa, los tipos de ruta externa de OSPF y la disciplina que mantiene segura la redistribución mutua."
    ]
  },
  "rt-routing-troubleshooting": {
    "cheatSheet": [
      [
        "show ip route",
        "¿Hay una ruta coincidente y cómo se aprendió?"
      ],
      [
        "show ip protocols",
        "Protocolos, redes anunciadas, vecinos, AD"
      ],
      [
        "show ip ospf neighbor",
        "Estado de adyacencia (EXSTART = incompatibilidad de MTU)"
      ],
      [
        "show ip eigrp topology",
        "Sucesores y sucesores factibles"
      ],
      [
        "show ip bgp summary",
        "Estado del par (Idle/Active = problema de sesión)"
      ],
      [
        "ping",
        "Prueba de accesibilidad"
      ],
      [
        "traceroute",
        "Ruta salto a salto; encuentra bucles y agujeros negros"
      ]
    ],
    "examples": [
      {
        "code": "show ip route 10.2.2.0          ! ¿hay una ruta coincidente y cómo se aprendió?\nshow ip protocols               ! ¿qué protocolos, qué redes se anuncian?\nshow ip ospf neighbor           ! ¿la adyacencia llegó a FULL?\nshow ip bgp summary             ! ¿la sesión BGP está Established?\ntraceroute 10.2.2.2             ! ¿dónde se rompe realmente la ruta?",
        "title": "Una secuencia de triaje de enrutamiento (Cisco IOS)"
      }
    ],
    "further_reading": [
      {
        "title": "Linux manual: ip-route(8)",
        "url": "https://man7.org/linux/man-pages/man8/ip-route.8.html"
      },
      {
        "title": "Wireshark documentation",
        "url": "https://www.wireshark.org/docs/"
      },
      {
        "title": "FRRouting documentation",
        "url": "https://docs.frrouting.org/en/latest/"
      }
    ],
    "learn": [
      {
        "body": [
          "Cuando un destino es inalcanzable, la primera pregunta es siempre: ¿hay una ruta coincidente? `show ip route <dest>` (o `show ipv6 route`) te dice si el router reenviaría el paquete, y el código de ruta (C, S, O, D, B) muestra cómo se aprendió. Sin ruta significa que el prefijo no se anuncia o está filtrado; una ruta sorprendente significa un problema de métrica, AD o redistribución.",
          "`show ip protocols` resume luego qué protocolos funcionan, qué redes anuncian, sus vecinos y sus distancias administrativas: a menudo la forma más rápida de detectar una instrucción `network` que falta."
        ],
        "heading": "Empezar por la tabla"
      },
      {
        "body": [
          "Si un protocolo está activo pero faltan rutas, verifica el vecino: `show ip ospf neighbor`, `show ip eigrp neighbors` o `show ip bgp summary`. Un estado atascado es diagnóstico: OSPF atascado en EXSTART es casi siempre una incompatibilidad de MTU; un par BGP en Idle/Active significa que la sesión TCP, el ASN o la autenticación está mal; ningún vecino OSPF suele significar área, subred/máscara, temporizadores, autenticación o tipo de red incompatibles."
        ],
        "heading": "Revisar la adyacencia"
      },
      {
        "body": [
          "Por último, demuestra la ruta de datos. `ping` prueba la accesibilidad; `traceroute` expone la ruta salto a salto y muestra exactamente dónde se rompe, revelando bucles de enrutamiento, agujeros negros y enrutamiento asimétrico que un ping solo oculta. Recorre las capas de arriba abajo y cambia una variable cada vez."
        ],
        "heading": "Probar la ruta"
      },
      {
        "body": [
          "Los usuarios de 10.20.0.0/24 no pueden alcanzar un servidor en 10.50.0.0/24. En la puerta de enlace de los usuarios, `show ip route 10.50.0.5` no devuelve nada, así que el problema es el plano de control, no la ruta de datos. `show ip ospf neighbor` muestra el vecino hacia el servidor atascado en EXSTART. Ese estado suele significar una incompatibilidad de MTU: ambos lados no coinciden en la MTU de interfaz, así que los paquetes de descripción de base de datos se rechazan.",
          "`show interface` confirma un lado en 1500 y el otro en 9000 tras un cambio reciente. Igualar la MTU lleva la adyacencia a FULL y la ruta aparece. La lección es seguir el orden: tabla, luego adyacencia, luego ruta. Cada paso acota la falla, y el estado de adyacencia por sí solo a menudo nombra la causa."
        ],
        "heading": "Una falla trabajada: la ruta que falta"
      }
    ],
    "overview": [
      "Los problemas de enrutamiento suelen ser una de pocas cosas: ninguna ruta coincidente, la mejor ruta equivocada o una adyacencia que nunca se formó. Un enfoque metódico —revisar la tabla, revisar el protocolo, revisar el vecino, probar la ruta— encuentra la falla mucho más rápido que adivinar.",
      "Esta lección cubre esa metodología y los comandos `show`, `ping` y `traceroute` que respaldan cada paso, con los patrones de salida que apuntan directamente a la causa."
    ]
  },
};
