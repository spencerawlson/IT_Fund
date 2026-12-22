// Traducción es (español neutro, registro « tú ») de los mazos de
// enrutamiento rt-fundamentals … rt-routing-troubleshooting
// (10 mazos, 102 tarjetas, ningún puzle) — tramos de tarjetas del
// 2026-12-20, que acompañan a las 10 lecciones de enrutamiento
// traducidas (recorrido completo, incluidas las tarjetas de
// rt-routing-security).
// SOLO FUENTE DE AUTORÍA: la lee scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el paquete público).
// Regla del UUID compartido: cada traducción cubre el UUID inglés de
// la misma tarjeta (el progreso se clave por UUID), nunca un UUID
// nuevo ni un rev aumentado. Comandos, código y siglas quedan en
// inglés; las opciones están equilibradas en longitud: la respuesta
// correcta nunca es la más larga y la más corta es al menos el 80 %
// de la más larga. Títulos/resúmenes tomados del tramo de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "rt-fundamentals": {
    "title": "Fundamentos de enrutamiento",
    "summary": "Decisiones de reenvío, tabla de enrutamiento, distancia administrativa y métricas.",
    "cards": {
      "5cdf22e4-66b4-4595-a83b-0648e7c30c0f": {
        "a": "Su tabla de enrutamiento (la FIB de reenvío), sobre esta base",
        "q": "¿Qué usa un router para elegir dónde reenviar un paquete?",
        "wrong": [
          "Su caché ARP, que mapea las IP a direcciones MAC",
          "La tabla MAC que mapea hosts a puertos del switch",
          "La caché DNS, que guarda los nombres resueltos"
        ],
        "x": "El router compara la IP de destino con su tabla y reenvía por la mejor ruta."
      },
      "f66ae089-77e3-4fd5-8885-cb2ccae1e029": {
        "a": "La ruta con la coincidencia de prefijo más larga",
        "q": "Cuando varias rutas coinciden con un destino, ¿cuál se usa?",
        "wrong": [
          "La ruta con la métrica menor de todas aquí",
          "La ruta más antigua, aprendida primero por el router",
          "La ruta con la métrica mayor de todas aquí"
        ],
        "x": "El prefijo más específico (la máscara mayor) gana, sin importar el protocolo ni la métrica."
      },
      "c6a8385d-a054-45a7-b28d-185205bc361c": {
        "a": "La confiabilidad de una fuente de ruta dada",
        "q": "¿Qué clasifica la distancia administrativa (AD)?",
        "wrong": [
          "La velocidad de un enlace, medida en megabits",
          "El conteo de saltos hasta el destino final",
          "El ancho de banda de una interfaz del router"
        ],
        "x": "La AD menor gana cuando el mismo prefijo viene de fuentes distintas. Conectada 0, estática 1, EIGRP 90, OSPF 110, RIP 120."
      },
      "6554216b-aa63-4d01-b90d-00fa9f44beb7": {
        "a": "0, el valor más confiable de todos aquí, en este sistema",
        "q": "¿Cuál es la distancia administrativa de una ruta directamente conectada?",
        "wrong": [
          "1, el mismo valor que una ruta estática",
          "90, el valor de las rutas internas de EIGRP",
          "110, el valor de las rutas aprendidas por OSPF"
        ],
        "x": "Las rutas conectadas son las más confiables; una ruta estática es 1."
      },
      "b7617208-59ee-4455-a4ae-51fa85d9b282": {
        "a": "El control construye la tabla; los datos reenvían, en este esquema",
        "q": "¿Qué separa el plano de control del plano de datos?",
        "wrong": [
          "Son exactamente lo mismo, sin ninguna separación real",
          "El plano de datos ejecuta los protocolos y la tabla",
          "El plano de control reenvía el tráfico de los usuarios"
        ],
        "x": "Protocolos como OSPF se ejecutan en el plano de control; la FIB reenvía el tráfico en el plano de datos."
      },
      "04ece26f-fd45-4cfd-81c8-db1fb4ce83a2": {
        "a": "Del mismo protocolo de enrutamiento, siempre aquí, en muchos casos",
        "q": "Una métrica se usa para elegir entre rutas de ¿qué fuente?",
        "wrong": [
          "De protocolos distintos, comparados entre sí aquí",
          "De rutas estáticas solamente, nunca de rutas dinámicas",
          "De rutas conectadas solamente, en las interfaces"
        ],
        "x": "La métrica desempata dentro de un protocolo (p. ej. el costo OSPF); la AD desempata entre protocolos."
      },
      "ed4b2736-1704-4bfb-83a0-c65afb7094ef": {
        "a": "Cuando todos los routers acuerdan las mejores rutas, en este sistema",
        "q": "¿Qué es la convergencia?",
        "wrong": [
          "Cuando un enlace falla y hay que rodearlo rápidamente",
          "Cuando dos routers se emparejan e intercambian rutas",
          "Cuando una ruta se sumariza en un prefijo agregado mayor"
        ],
        "x": "Tras un cambio, la convergencia se completa cuando cada router tiene una tabla actualizada y sin bucles."
      },
      "21876620-0946-4b04-81a0-7b11559ced5c": {
        "a": "Anuncia muchos prefijos como uno solo, más grande",
        "q": "¿Qué hace la sumarización (agregación) de rutas?",
        "wrong": [
          "Divide un prefijo en prefijos más pequeños y específicos",
          "Cifra las actualizaciones de enrutamiento entre vecinos",
          "Elimina la ruta por defecto de la tabla de enrutamiento"
        ],
        "x": "Reduce las tablas de enrutamiento y limita hasta dónde se propaga la inestabilidad."
      },
      "41d6da4d-48b6-4fc1-99c1-88608012d811": {
        "a": "La IP del router siguiente hacia el destino",
        "q": "¿Qué es una dirección de siguiente salto en una ruta?",
        "wrong": [
          "La IP del host de destino final al que va dirigido",
          "La dirección IP de origen del paquete en tránsito",
          "La dirección loopback configurada en el router"
        ],
        "x": "El router resuelve el siguiente salto a una interfaz de salida (búsqueda recursiva) para reenviar el paquete."
      },
      "0a12f9c6-f872-401a-9124-d6e0febaa222": {
        "a": "OSPF, el protocolo de estado de enlace abierto",
        "q": "¿Cuál es un protocolo de estado de enlace?",
        "wrong": [
          "RIP, el protocolo clásico de vector distancia",
          "BGP, el protocolo de vector de ruta del Internet global",
          "EIGRP, el protocolo de vector distancia avanzado"
        ],
        "x": "OSPF e IS-IS son de estado de enlace; RIP y (clásicamente) BGP son de vector distancia/ruta; EIGRP es de vector distancia avanzado."
      }
    }
  },
  "rt-static": {
    "title": "Enrutamiento estático y por defecto",
    "summary": "Rutas estáticas, rutas por defecto, rutas estáticas flotantes y recursivas.",
    "cards": {
      "e54711f3-8e20-42c3-ad8e-4c861e1cdf25": {
        "a": "Una ruta configurada a mano por un administrador",
        "q": "¿Qué es una ruta estática?",
        "wrong": [
          "Una ruta aprendida de un vecino por un protocolo, en un entorno típico",
          "Una ruta a una red directamente conectada aquí",
          "Una ruta elegida por el algoritmo DUAL de EIGRP aquí"
        ],
        "x": "No se adapta a los cambios de topología a menos que la cambies, pero es predecible y barata."
      },
      "3aa760f7-df36-4acf-9262-69d8b24154e8": {
        "a": "0.0.0.0/0 — todo lo que ninguna ruta más específica cubre",
        "q": "¿Con qué destino coincide una ruta por defecto?",
        "wrong": [
          "Solo 127.0.0.0/8, el rango loopback local del propio host aquí",
          "Solo las direcciones privadas RFC 1918 de la red local",
          "Solo la subred local directamente conectada al router"
        ],
        "x": "La «puerta de enlace de último recurso» envía el tráfico desconocido hacia Internet o un núcleo."
      },
      "9984c629-2a04-4570-8f0d-1441e795abc4": {
        "a": "`ip route 0.0.0.0 0.0.0.0 <next-hop>` en IOS (de esta manera)",
        "q": "¿Cómo configuras una ruta por defecto en Cisco IOS?",
        "wrong": [
          "`ip default 0.0.0.0`, un comando inexistente",
          "`route add default`, la sintaxis Unix antigua",
          "`ip route default <next-hop>`, sin máscaras"
        ],
        "x": "Para IPv6 es `ipv6 route ::/0 <next-hop>`."
      },
      "a2dec3e8-74ef-48ef-9517-ce341f6f1ac9": {
        "a": "Una estática de respaldo con una AD mayor aquí, en este proceso",
        "q": "¿Qué es una ruta estática flotante?",
        "wrong": [
          "Una ruta estática que balancea la carga de red",
          "Una ruta estática que apunta a una interfaz loopback",
          "Una ruta que flota entre varias áreas de OSPF"
        ],
        "x": "Se instala solo cuando la ruta preferida (AD menor) desaparece, dando conmutación automática."
      },
      "8a0ca6a7-921c-4f97-a257-977f8d4189d7": {
        "a": "Solo una IP de siguiente salto, a resolver a interfaz",
        "q": "Una ruta estática recursiva especifica ¿qué?",
        "wrong": [
          "Solo una interfaz de salida, sin siguiente salto",
          "Una AD de 0, para instalarse como ruta conectada",
          "Una métrica, como el costo OSPF o el conteo de saltos RIP"
        ],
        "x": "El router hace una segunda búsqueda para encontrar cómo llegar al siguiente salto. Una estática directamente conectada nombra la interfaz de salida."
      },
      "89e273b8-87b4-484e-b4e7-3a2012a813fe": {
        "a": "OSPF (AD 110) se prefiere; la estática solo entra si OSPF falla",
        "q": "¿Por qué dar a una estática flotante una AD de 115, detrás de OSPF?",
        "wrong": [
          "Para que se use siempre, antes que todas las demás rutas aquí",
          "Para desactivar OSPF en la interfaz y que no se aprenda ninguna ruta",
          "Para sumarizar las rutas en un prefijo mayor anunciado aquí allí"
        ],
        "x": "La AD menor gana, así que la estática de respaldo necesita una AD mayor que el protocolo que respalda (OSPF 110); una estática con su AD por defecto de 1 reemplazaría a OSPF."
      },
      "58ebc5b7-727e-439d-9dd9-e913567193ba": {
        "a": "`show ip route`, el comando IOS de la tabla (como se indica)",
        "q": "¿Qué comando muestra la tabla de enrutamiento en Cisco IOS?",
        "wrong": [
          "`show route table`, una sintaxis inexistente",
          "`show ip static`, que no muestra la tabla aquí",
          "`display routes`, la sintaxis de otras marcas"
        ],
        "x": "Usa `show ipv6 route` para IPv6. Los códigos (C, S, O, D, B) muestran cómo se aprendió cada ruta."
      },
      "234ea074-1509-4f0e-b281-5519bf6aef54": {
        "a": "Crear un agujero negro o desviar todo el tráfico sin coincidencia, en este entorno",
        "q": "Un riesgo de seguridad de una ruta por defecto estática equivocada es...",
        "wrong": [
          "Solo una convergencia más lenta tras los cambios de topología aquí",
          "Más CPU en los routers vecinos procesando las actualizaciones extra",
          "Una LSDB mayor, con más anuncios de estado de enlace dentro allí"
        ],
        "x": "Un solo error de tecleo en 0.0.0.0/0 puede enviar el tráfico de toda la red al lugar equivocado."
      },
      "89b55603-6725-4dfa-9795-69dd66debd43": {
        "a": "Una ruta por defecto estática (candidata por defecto)",
        "q": "¿Qué significa el código «S*» en show ip route?",
        "wrong": [
          "Una ruta sumarizada anunciada por una entrada estática",
          "Una ruta caducada, sin refrescar desde hace mucho",
          "Una ruta segura, protegida por una autenticación fuerte"
        ],
        "x": "S = estática, * la marca como puerta de enlace de último recurso."
      },
      "3b91b950-3280-42a9-b56f-93ff544b91f0": {
        "a": "Redes stub pequeñas y enlaces predecibles de una sola ruta",
        "q": "¿Cuándo son las rutas estáticas mejor opción que las dinámicas?",
        "wrong": [
          "Redes malladas grandes con muchas rutas redundantes",
          "Cualquier red con más de 100 routers repartidos en varias áreas",
          "Redes que necesitan reconvergencia rápida tras fallos"
        ],
        "x": "No añaden sobrecarga de protocolo y un vecino no puede manipularlas, pero no escalan ni se autorreparan."
      }
    }
  },
  "rt-rip": {
    "title": "RIP: enrutamiento por vector distancia",
    "summary": "Conteo de saltos, límite de 15 saltos, temporizadores y mecanismos de prevención de bucles.",
    "cards": {
      "5865ea05-bffa-4752-93a4-f2fff7d2d47d": {
        "a": "El conteo de saltos, sin el ancho de banda, en muchos casos",
        "q": "¿Qué métrica usa RIP?",
        "wrong": [
          "El ancho de banda y el retardo, como EIGRP aquí",
          "El costo OSPF, derivado del ancho de banda",
          "La latencia medida del enlace, en milisegundos"
        ],
        "x": "Cada router cuenta como un salto; gana el conteo de saltos menor, ignorando el ancho de banda."
      },
      "edad7a2d-42c4-4f31-9721-5583910f921d": {
        "a": "15, y 16 significa inalcanzable para RIP aquí, sobre esta base",
        "q": "¿Cuál es el conteo de saltos utilizable máximo de RIP?",
        "wrong": [
          "255, el valor máximo de un byte de métrica clásico",
          "100, un límite mucho mayor que el de RIP real",
          "16 es alcanzable, como todo conteo de saltos"
        ],
        "x": "El límite bajo previene la cuenta al infinito, pero también limita el tamaño de la red."
      },
      "c604408f-99e0-44f6-bb18-a3099fcc8ae3": {
        "a": "De las tablas de sus vecinos («por rumores»), por lo general",
        "q": "¿Cómo aprende rutas un protocolo de vector distancia?",
        "wrong": [
          "Inundando LSA a todos los routers del dominio",
          "Ejecutando Dijkstra sobre un mapa completo aquí",
          "De un controlador central que distribuye rutas"
        ],
        "x": "Confía en lo que anuncian los vecinos en lugar de construir un mapa completo de la topología."
      },
      "e1cc0c94-0fbf-4054-9def-62686a4e60a6": {
        "a": "Anunciar una ruta de vuelta por donde se aprendió",
        "q": "¿Qué previene el horizonte dividido (split horizon)?",
        "wrong": [
          "Las rutas con conteos de saltos sobre el máximo",
          "Los fallos de autenticación entre vecinos RIP",
          "La sumarización de rutas en prefijos mayores anunciados"
        ],
        "x": "Esto impide que se forme un bucle simple de dos routers."
      },
      "187e8253-380b-4434-bc5c-d7c269ba8d85": {
        "a": "Anunciar una ruta muerta con métrica 16 aquí, en este esquema",
        "q": "¿Qué es el envenenamiento de ruta?",
        "wrong": [
          "Cifrar una ruta para ocultar métrica y salto",
          "Filtrar una ruta para nunca anunciarla a nadie",
          "Sumarizar una ruta en un prefijo mayor y más simple"
        ],
        "x": "Dice a los vecinos que la ruta está muerta de inmediato, en lugar de esperar a que caduque."
      },
      "b8f964a0-4893-4e01-8adb-5f0d6224b182": {
        "a": "Classless (VLSM/CIDR), multicast y autenticación",
        "q": "¿Qué añade RIPv2 sobre RIPv1?",
        "wrong": [
          "Una base de estado de enlace con el mapa completo",
          "El algoritmo DUAL, con sus sucesores factibles",
          "Los atributos de AS path, como los que intercambia BGP"
        ],
        "x": "RIPv1 es classful y difunde por broadcast; RIPv2 usa 224.0.0.9 y admite máscaras de subred."
      },
      "bee73b5d-73d2-4775-a38b-0fab81f2762f": {
        "a": "RIPng, la versión IPv6 del protocolo RIP",
        "q": "¿Qué versión de RIP enruta IPv6?",
        "wrong": [
          "RIPv1, la versión classful original en IPv4",
          "RIPv2, la versión classless por multicast IPv4",
          "RIP no admite IPv6, en ninguna de sus versiones"
        ],
        "x": "RIPng usa UDP 521 y multicast FF02::9."
      },
      "86b502ea-9124-4793-af4a-daf25bbc8158": {
        "a": "Deja de enviar actualizaciones, pero anuncia su subred",
        "q": "¿Qué hace una interfaz pasiva en RIP?",
        "wrong": [
          "Apaga la interfaz por completo, sin tráfico alguno",
          "Bloquea todo el tráfico, incluido el legítimo aquí",
          "Fuerza la sumarización de todas las rutas anunciadas aquí"
        ],
        "x": "Úsala en interfaces orientadas a hosts, para no filtrar ni aceptar actualizaciones de enrutamiento allí."
      },
      "b90c4fc3-4729-46c8-981d-838263ab0e09": {
        "a": "Las actualizaciones en texto claro o débiles se pueden suplantar, en este esquema",
        "q": "¿Por qué se considera RIP débil en seguridad?",
        "wrong": [
          "Cifra todo por defecto, sin ninguna configuración necesaria aquí",
          "No se puede suplantar, ni siquiera sin ninguna autenticación allí",
          "Exige certificados para cada vecino que se empareja con él aquí"
        ],
        "x": "Activa siempre la autenticación de RIPv2 y las interfaces pasivas en los puertos de borde."
      },
      "124d6f96-a353-4f75-9c09-c8c47619391c": {
        "a": "El bucle de cuenta al infinito del enrutamiento",
        "q": "¿Qué problema abordan el horizonte dividido y el poison reverse?",
        "wrong": [
          "El enrutamiento asimétrico, ida y vuelta distintos",
          "La MTU que no coincide entre dos vecinos directos",
          "Los ID de router duplicados dentro del dominio"
        ],
        "x": "Los protocolos de vector distancia pueden incrementar lentamente la métrica de una ruta muerta; estos mecanismos lo cortan."
      }
    }
  },
  "rt-ospf": {
    "title": "OSPF: enrutamiento por estado de enlace",
    "summary": "Vecinos y adyacencias, LSA y LSDB, SPF, áreas y DR/BDR.",
    "cards": {
      "db564e39-a8ae-4e0e-ad0f-c297af4a24b8": {
        "a": "De estado de enlace, con inundación de LSA",
        "q": "¿Qué tipo de protocolo de enrutamiento es OSPF?",
        "wrong": [
          "De vector distancia, como RIP por rumores aquí",
          "De vector de ruta, como BGP y el AS-path allí",
          "Estático, configurado por completo a mano aquí"
        ],
        "x": "Cada router construye un mapa idéntico (la LSDB) y ejecuta SPF para calcular su propio árbol de rutas más cortas."
      },
      "04b5baf1-53e7-4f02-a66c-2acf9a0a52df": {
        "a": "La ruta más corta de Dijkstra (SPF) de OSPF",
        "q": "¿Qué algoritmo ejecuta OSPF para elegir las mejores rutas?",
        "wrong": [
          "Bellman-Ford, el algoritmo de vector distancia",
          "DUAL, el algoritmo de EIGRP con sucesores factibles",
          "El árbol de expansión (spanning tree), antibucles"
        ],
        "x": "SPF se ejecuta contra la base de estado de enlace para encontrar la ruta de menor costo a cada prefijo."
      },
      "5757e3a6-fe3e-41b9-a60a-a9f1b7e6686f": {
        "a": "El ancho de banda (referencia entre ancho de banda)",
        "q": "¿En qué se basa el costo OSPF por defecto?",
        "wrong": [
          "El conteo de saltos, contado router a router aquí",
          "Solo el retardo, medido en microsegundos por cada enlace",
          "La MTU de la interfaz, la trama mayor posible"
        ],
        "x": "Los enlaces de mayor ancho de banda tienen menor costo. Fija un ancho de banda de referencia coherente en toda la red."
      },
      "58227227-dc5d-4ebb-9e5b-ae4aa049ca1e": {
        "a": "Su ID de router (RID), único en el dominio",
        "q": "¿Qué identifica de forma única a un router OSPF?",
        "wrong": [
          "Su dirección MAC, grabada en el hardware de red",
          "Su número de área, compartido por toda el área",
          "Su ID de proceso, local a cada router solamente"
        ],
        "x": "El RID es la IP loopback mayor, si no la IP de interfaz activa mayor, a menos que se fije a mano."
      },
      "db462b9b-ede1-4740-a6d0-2d6264ef52bc": {
        "a": "Descubrir vecinos y mantener las adyacencias aquí",
        "q": "¿Para qué son los paquetes Hello de OSPF?",
        "wrong": [
          "Transportar los datos de los usuarios finales",
          "Inundar toda la tabla de enrutamiento a cada vecino",
          "Elegir el ASBR que inyectará las rutas externas en OSPF"
        ],
        "x": "Los Hello deben coincidir en área, temporizadores, subred/máscara y autenticación para formar una adyacencia."
      },
      "3c909a83-af20-4a3b-a6a5-87e2242dcb41": {
        "a": "Full, el estado de adyacencia completa sincronizada",
        "q": "¿Qué estado de OSPF significa que se formó una adyacencia completa?",
        "wrong": [
          "2-Way, donde los vecinos se ven pero aún no sincronizan",
          "Init, donde se recibió un Hello sin confirmación todavía",
          "ExStart, donde los routers negocian quién lidera"
        ],
        "x": "Los routers avanzan Down → Init → 2-Way → ExStart → Exchange → Loading → Full."
      },
      "24a8a6d0-0546-4956-b271-2300b8a9ea4c": {
        "a": "Al Área 0, la columna vertebral del dominio",
        "q": "¿A qué debe conectarse cada área OSPF que no es la columna vertebral?",
        "wrong": [
          "A cada otra área directamente, en malla completa",
          "Al ASBR, que inyecta las rutas externas aquí",
          "A un par BGP, hacia el resto de Internet"
        ],
        "x": "El tráfico entre áreas transita por la columna vertebral; un ABR une un área al Área 0."
      },
      "5647e2c5-c61d-4bc0-bf2c-f3ce7c6acd72": {
        "a": "El número de adyacencias en un segmento multiacceso",
        "q": "¿Qué reduce la elección DR/BDR?",
        "wrong": [
          "El costo OSPF de cada enlace presente en el segmento",
          "El número de áreas para que OSPF escale en red",
          "El rango de ID de router disponible dentro del dominio"
        ],
        "x": "Los routers forman adyacencias completas con el DR/BDR en lugar de con cada vecino, recortando la inundación de LSA."
      },
      "f4022b43-5a8a-4127-b02d-e4eda3b078ee": {
        "a": "Un router de borde que une un área a la columna",
        "q": "¿Qué es un ABR?",
        "wrong": [
          "Un router designado de respaldo, relevo si el DR falla",
          "Un router de borde autónomo, límite de un AS aquí",
          "Un relé de broadcast entre segmentos de la red"
        ],
        "x": "Un ASBR, en cambio, une OSPF a un dominio de enrutamiento externo e inyecta rutas externas."
      },
      "ab3d2281-2b46-49d2-ba92-5b1863d51f34": {
        "a": "OSPFv3, la versión IPv6 del protocolo OSPF, sobre esta base",
        "q": "¿Qué versión de OSPF enruta IPv6?",
        "wrong": [
          "OSPFv2, la versión clásica que solo enruta IPv4",
          "OSPFng, un nombre inexistente para este protocolo",
          "OSPFv1, la primera versión experimental aquí"
        ],
        "x": "OSPFv3 se ejecuta sobre direcciones link-local IPv6 y puede llevar IPv4 e IPv6 (familias de direcciones)."
      },
      "94343d35-c50a-4398-9175-56b0315f05b9": {
        "a": "`passive-interface`, que suprime los Hello OSPF",
        "q": "¿Cómo mantienes OSPF fuera de una interfaz orientada a hosts pero sigues anunciando su subred?",
        "wrong": [
          "Apagar la interfaz con `shutdown` por completo aquí",
          "Una estática flotante, simple respaldo aquí",
          "La sumarización de rutas, que reduce prefijos"
        ],
        "x": "Suprime los Hello (no se forman vecinos allí) mientras la red sigue anunciándose."
      }
    }
  },
  "rt-eigrp": {
    "title": "EIGRP y DUAL",
    "summary": "Sucesores y sucesores factibles, métrica compuesta y reconvergencia rápida.",
    "cards": {
      "e08402c3-0cde-4d29-97aa-959067b2a07d": {
        "a": "DUAL (Diffusing Update Algorithm) de EIGRP aquí",
        "q": "¿Qué algoritmo da a EIGRP una reconvergencia rápida y sin bucles?",
        "wrong": [
          "Dijkstra, el algoritmo de ruta más corta que usa OSPF",
          "Bellman-Ford, el algoritmo clásico de vector distancia",
          "El árbol de expansión (spanning tree)"
        ],
        "x": "DUAL precalcula rutas de respaldo para que la conmutación sea casi instantánea."
      },
      "6e495f1a-d566-40cf-b7ae-5f99c588bf48": {
        "a": "La ruta principal a un destino, en la tabla",
        "q": "¿Qué es un sucesor en EIGRP?",
        "wrong": [
          "Una ruta de respaldo guardada por si la principal cae",
          "Un router vecino con el que se formó una adyacencia",
          "Una ruta externa redistribuida desde otro protocolo"
        ],
        "x": "Tiene la distancia factible menor hacia el prefijo."
      },
      "50709cf3-c668-48cf-8e6a-b06111f0537f": {
        "a": "Un respaldo precalificado, garantizado sin bucles",
        "q": "¿Qué es un sucesor factible?",
        "wrong": [
          "La ruta principal instalada en la tabla de rutas",
          "Cualquier vecino, sin ninguna condición de factibilidad",
          "Una ruta sumarizada que anuncia varios prefijos"
        ],
        "x": "Si el sucesor falla, DUAL cambia al sucesor factible sin recalcular."
      },
      "3fa6ed8e-846d-419a-bde5-efd2ef8360d2": {
        "a": "La RD del vecino debe ser menor que la FD actual",
        "q": "La condición de factibilidad compara ¿qué dos valores?",
        "wrong": [
          "El conteo de saltos contra el costo de la ruta",
          "El ancho de banda contra el retardo, sin más",
          "La AD contra la métrica, clasificaciones distintas"
        ],
        "x": "Esto garantiza que el respaldo está realmente más cerca del destino (sin bucles)."
      },
      "2425daf0-7e66-4752-b056-bf0b9748848c": {
        "a": "El ancho de banda y el retardo, por defecto, en muchos casos",
        "q": "¿Qué usa la métrica compuesta de EIGRP por defecto?",
        "wrong": [
          "Solo el conteo de saltos, como RIP aquí mismo",
          "El costo OSPF, derivado del ancho de banda",
          "La longitud del AS path, la lista más corta"
        ],
        "x": "La carga, la fiabilidad y la MTU están disponibles pero apagadas por defecto para mantener la métrica estable."
      },
      "c817e795-d17a-4f38-9902-466a8679fca5": {
        "a": "90, para las rutas internas de EIGRP aprendidas",
        "q": "¿Qué distancia administrativa usa EIGRP interno?",
        "wrong": [
          "110, el valor de las rutas aprendidas por OSPF aquí",
          "120, el valor de las rutas aprendidas por RIP",
          "1, el valor por defecto de una ruta estática"
        ],
        "x": "EIGRP externo (redistribuido) es 170; esto hace que las rutas internas se prefieran fuertemente."
      },
      "c7dc0450-bbec-432d-be9f-ae65f6092738": {
        "a": "Paquetes Hello en multicast 224.0.0.10 aquí mismo, por lo general",
        "q": "¿Cómo descubre EIGRP a sus vecinos?",
        "wrong": [
          "LSA, los anuncios de estado de enlace que inunda OSPF",
          "Mensajes BGP OPEN, que abren las sesiones entre pares",
          "ARP, que resuelve direcciones IP a direcciones MAC"
        ],
        "x": "Los vecinos deben coincidir en número de AS y valores K para formar una adyacencia."
      },
      "07f936df-2aec-423b-ad88-c0f7434a695f": {
        "a": "Limita las rutas que anuncia y las consultas que recibe, en este proceso",
        "q": "¿Qué hace un router stub de EIGRP?",
        "wrong": [
          "Se convierte en el DR, router designado del segmento",
          "Redistribuye todo lo que aprende en cada dominio vecino",
          "Ejecuta SPF, el algoritmo de ruta más corta de OSPF allí"
        ],
        "x": "El enrutamiento stub recorta el alcance de las consultas, mejorando la estabilidad en el borde (p. ej. sitios spoke)."
      },
      "e03b651b-a12d-4356-a29a-ae548959e9c9": {
        "a": "`show ip eigrp neighbors`, la lista de vecinos (de esta manera)",
        "q": "¿Qué comando show enumera los vecinos de EIGRP?",
        "wrong": [
          "`show ip ospf neighbor`, las adyacencias OSPF",
          "`show bgp summary`, las sesiones BGP del router",
          "`show ip route eigrp`, la tabla filtrada EIGRP"
        ],
        "x": "`show ip eigrp topology` muestra sucesores y sucesores factibles."
      },
      "0d591b57-106b-4970-8d7f-2502a973c1c4": {
        "a": "Publicado (RFC 7868), pero históricamente propietario de Cisco",
        "q": "¿Es EIGRP un estándar abierto?",
        "wrong": [
          "Siempre ha sido un estándar IETF abierto para todos los vendedores",
          "Es propietario de Juniper, otro proveedor de equipos de red aquí",
          "Forma parte de BGP, el protocolo de enrutamiento de Internet"
        ],
        "x": "Esa historia aún limita los despliegues multivendedor frente a OSPF/IS-IS."
      }
    }
  },
  "rt-isis": {
    "title": "IS-IS",
    "summary": "Niveles, direccionamiento NET, LSP y por qué lo usan los proveedores de servicios.",
    "cards": {
      "883018e2-23ce-4d1c-a96c-21ed91809e11": {
        "a": "De estado de enlace, como OSPF, en capa 2",
        "q": "¿Qué tipo de protocolo es IS-IS?",
        "wrong": [
          "De vector distancia, como RIP por rumores aquí",
          "De vector de ruta, como BGP y el AS-path allí",
          "Estático, configurado por completo a mano aquí"
        ],
        "x": "Inunda PDU de estado de enlace (LSP) y ejecuta SPF, pero se ejecuta directamente sobre la capa 2 (CLNS), no sobre IP."
      },
      "02eabc5a-b46e-4cc6-a53c-b23fb5028f13": {
        "a": "Un router intra-área, que enruta dentro de su área",
        "q": "¿Qué es un router IS-IS de nivel 1?",
        "wrong": [
          "Un router solo de columna vertebral, entre áreas",
          "Un router externo, fuera del dominio IS-IS administrado",
          "Un host stub, que no enruta tráfico para ningún otro"
        ],
        "x": "Los routers de nivel 2 forman la columna vertebral entre áreas; los L1/L2 hacen ambas cosas (como un ABR de OSPF)."
      },
      "4271bdaf-43c5-4676-971e-f56fe19bec2c": {
        "a": "Un NET (Network Entity Title), dirección NSAP",
        "q": "¿Qué direcciona al propio router IS-IS?",
        "wrong": [
          "Un ID de router IPv4 único ante los vecinos",
          "Solo una loopback, sin ningún ID de área codificado",
          "Un número de AS, el sistema autónomo al que pertenece"
        ],
        "x": "El NET codifica el ID de área y un ID de sistema, no una dirección IP."
      },
      "37302a4e-e72d-4e3f-a8ad-2a7246de2f96": {
        "a": "El conjunto contiguo de routers de nivel 2 aquí",
        "q": "¿Qué desempeña el papel de columna vertebral en IS-IS?",
        "wrong": [
          "El Área 0, como en OSPF y su jerarquía fija de áreas",
          "El DIS, el router designado elegido en un segmento LAN",
          "El ASBR, que inyecta las rutas externas en el dominio"
        ],
        "x": "A diferencia del Área 0 fija de OSPF, la columna vertebral L2 solo necesita mantenerse contigua."
      },
      "8d276028-ac31-4999-bb4d-b08a05d53796": {
        "a": "El sistema intermedio designado en una LAN aquí",
        "q": "¿Qué es el DIS en IS-IS?",
        "wrong": [
          "La fuente de ruta por defecto anunciada al área, en esta arquitectura",
          "El vector distancia, la métrica anunciada a los vecinos",
          "Un router stub, que limita sus anuncios aquí"
        ],
        "x": "Como el DR de OSPF, reduce la inundación en enlaces multiacceso (pero no hay DIS de respaldo)."
      },
      "82b48eae-d203-4c3b-aad2-77699f8c8d4f": {
        "a": "Escala bien, es extensible (TLV), independiente de IP",
        "q": "¿Por qué los grandes ISP suelen preferir IS-IS?",
        "wrong": [
          "Usa el conteo de saltos, el menor número de routers",
          "Es más simple que RIP, el más antiguo de los protocolos",
          "No necesita SPF, ni ningún cálculo de rutas en absoluto"
        ],
        "x": "Añadir IPv6 fue un TLV simple, y la columna vertebral L2 es flexible."
      },
      "681a64ed-77f7-4704-ab82-440f34dbbe6e": {
        "a": "Con TLV adicionales, sin una versión nueva aquí",
        "q": "¿Cómo admite IS-IS IPv6?",
        "wrong": [
          "Solo mediante RIPng, el protocolo RIP adaptado a IPv6",
          "No puede enrutar IPv6, solo el tráfico IPv4 más antiguo",
          "Un proceso IS-IS6 separado que se ejecuta junto a IS-IS"
        ],
        "x": "No se necesita una versión nueva del protocolo: una fortaleza frente a OSPFv2 → OSPFv3."
      },
      "8a41fed6-06f5-4065-9877-adc476b30498": {
        "a": "PDU de estado de enlace (LSP) inundadas por todas partes",
        "q": "¿Qué inunda IS-IS para construir su base de datos?",
        "wrong": [
          "LSA, anuncios de estado de enlace propios de OSPF",
          "Mensajes UPDATE, como los que intercambian los pares BGP aquí",
          "Solo paquetes Hello, sin ninguna descripción de enlaces"
        ],
        "x": "Cada router origina LSP que describen sus enlaces; todos los routers tienen una LSDB idéntica."
      },
      "7e9c6cdb-fe7c-4e5e-877b-9c1fd7608372": {
        "a": "Costo configurable por interfaz; métricas anchas posibles, en este sistema",
        "q": "¿Cómo se comparan las métricas de IS-IS con el costo OSPF?",
        "wrong": [
          "Basadas en el conteo de saltos, contados por cada router",
          "Basadas en el AS path, la secuencia de sistemas autónomos",
          "Fijas e imposibles de cambiar, sea cual sea el enlace real aquí"
        ],
        "x": "Las métricas estrechas por defecto eran pequeñas (máx. 63 por enlace); las métricas anchas lo corrigieron."
      },
      "4dfb8db4-aa74-4622-b2f2-151daa6534b4": {
        "a": "IS-IS se ejecuta en CLNS (capa 2), OSPF sobre IP, en este entorno",
        "q": "IS-IS y OSPF son ambos de estado de enlace: una diferencia operativa clave es...",
        "wrong": [
          "IS-IS cuenta saltos, OSPF mide el ancho de banda",
          "OSPF no tiene áreas, a diferencia de la jerarquía",
          "IS-IS es de vector distancia, como RIP aquí"
        ],
        "x": "Esto hace el plano de control de IS-IS más difícil de atacar desde el plano de datos IP."
      }
    }
  },
  "rt-bgp": {
    "title": "BGP: enrutamiento por vector de ruta",
    "summary": "Sistemas autónomos, eBGP frente a iBGP, atributos y selección de ruta.",
    "cards": {
      "aacf6435-abfa-4e0f-ad1c-b1ccf2f8239a": {
        "a": "Enrutar entre sistemas autónomos (el protocolo interdominio de Internet), en muchos casos",
        "q": "¿Cuál es el trabajo de BGP?",
        "wrong": [
          "Enrutar dentro de una zona de la red de una sola organización a este nivel",
          "Conmutar tramas entre los puertos de un conmutador local para esta red a este nivel",
          "Asignar direcciones IP a los hosts de una subred local a este nivel en este dominio"
        ],
        "x": "BGP intercambia accesibilidad (NLRI) y atributos de ruta entre AS, no mejores costos internos."
      },
      "0b97fefb-d59d-4515-a0c4-1b850d5687ad": {
        "a": "Una red bajo una sola política administrativa y de enrutamiento, identificada por un ASN, en este esquema",
        "q": "¿Qué es un sistema autónomo (AS)?",
        "wrong": [
          "Un solo router BGP sin ningún vecino configurado en absoluto para esta red en este dominio",
          "Una VLAN, es decir un dominio de difusión lógico local a este nivel en producción para este servicio",
          "Una subred, es decir un rango de direcciones IP local en producción en este dominio para este servicio, a diario"
        ],
        "x": "eBGP funciona entre ASN; iBGP funciona dentro de un ASN."
      },
      "6214ca4a-6083-4e17-be20-b584cd15bb90": {
        "a": "TCP puerto 179, el puerto reservado a las sesiones BGP a este nivel",
        "q": "¿Qué transporte usa BGP?",
        "wrong": [
          "UDP 520, el puerto que usa el protocolo RIP clásico en producción",
          "Protocolo IP 89, el número que usa el protocolo OSPF en este dominio",
          "TCP 80, el puerto que usa el tráfico web HTTP clásico en este dominio"
        ],
        "x": "TCP fiable evita que BGP inunde por su cuenta; los pares deben configurarse explícitamente."
      },
      "b55b04fd-c6ce-4b91-9d2c-504765908873": {
        "a": "Los pares eBGP están en AS distintos; los pares iBGP en el mismo AS",
        "q": "¿Cuál es la diferencia entre eBGP e iBGP?",
        "wrong": [
          "eBGP es el emparejamiento interno de un AS e iBGP une los AS entre sí",
          "Usan puertos TCP distintos para sus sesiones de enrutamiento",
          "iBGP solo sirve para tráfico IPv6, nunca para tráfico IPv4"
        ],
        "x": "Las rutas eBGP tienen AD 20; iBGP 200. iBGP necesita malla completa o reflectores de ruta."
      },
      "153f3a71-36ed-4799-b43e-c771df7df15f": {
        "a": "Weight (el más alto), un valor local de Cisco en producción",
        "q": "¿Qué atributo BGP se comprueba PRIMERO en la selección de la mejor ruta (en Cisco)?",
        "wrong": [
          "AS_PATH, cuyo más corto gana siempre primero en la selección",
          "MED, cuyo valor más bajo gana primero en la selección",
          "Origin, cuyo valor más bajo gana primero en la selección"
        ],
        "x": "Luego Local Preference (la más alta), origen local, AS_PATH más corto, MED más bajo, eBGP antes que iBGP…"
      },
      "a341c093-5037-47a1-9387-80b07bfa98f2": {
        "a": "La lista de AS que una ruta ha atravesado en el camino en este dominio, en este entorno",
        "q": "¿Qué registra el atributo AS_PATH?",
        "wrong": [
          "La IP del siguiente salto que indica dónde reenviar el paquete después",
          "El ancho de banda del enlace que atravesó la ruta anunciada en este contexto",
          "El costo OSPF calculado para la ruta interna del anuncio en este contexto"
        ],
        "x": "Sirve para prevenir bucles (rechazar tu propio ASN) y preferir la ruta más corta."
      },
      "8d61a34e-0181-4331-bdf7-89ec48684877": {
        "a": "Elegir la salida preferida de tu AS (gana la más alta) para este servicio",
        "q": "¿Para qué se usa LOCAL_PREF?",
        "wrong": [
          "Influir en el tráfico entrante de los pares anunciándoles un MED más bajo a ellos",
          "Prevenir bucles rechazando rutas que contengan nuestro ASN en este contexto",
          "Fijar el siguiente salto que el router usará para reenviar a esta escala"
        ],
        "x": "Solo se anuncia dentro del AS (iBGP), lo que lo hace la principal palanca de política saliente."
      },
      "8c243ea8-74e4-4bee-99c6-8905a11568f6": {
        "a": "Qué punto de entrada debería usar un AS vecino hacia tu AS (gana el más bajo)",
        "q": "¿Qué influye MED?",
        "wrong": [
          "Solo la ruta saliente, dejando que el router local elija su propia salida preferida del AS",
          "La longitud de la ruta de AS que atravesó la ruta anunciada a esta escala en la práctica",
          "El puerto TCP usado para establecer la sesión BGP del par en la práctica en este caso"
        ],
        "x": "MED es una sugerencia a un vecino sobre la preferencia de ruta entrante; no es transitivo."
      },
      "0093730d-9df9-4796-a1b6-ab0378142118": {
        "a": "El requisito de escala de la malla completa iBGP en este contexto",
        "q": "¿Qué problema resuelven los reflectores de ruta?",
        "wrong": [
          "La prevención de bucles eBGP entre AS distintos de Internet en este caso",
          "La convergencia lenta de las sesiones eBGP entre proveedores en este caso",
          "El soporte de IPv6 en los anuncios de prefijos de los pares a este nivel"
        ],
        "x": "Un reflector vuelve a anunciar rutas iBGP, así evitas n(n-1)/2 emparejamientos."
      },
      "c63c4f2d-70d7-4902-88c1-a7bcf0881b1a": {
        "a": "Para prevenir fugas y secuestros de rutas, y aplicar la política a esta escala en la práctica",
        "q": "¿Por qué filtrar los prefijos que anuncias y aceptas en BGP?",
        "wrong": [
          "Para acelerar los cálculos SPF reduciendo la base de estado de enlaces de cada router del dominio",
          "Para reducir el número de saltos hasta los destinos anunciados en este caso para esta red",
          "Para elegir un router designado en el segmento de red local para esta red a este nivel"
        ],
        "x": "Listas de prefijos, filtros AS_PATH y límites max-prefix te protegen a ti y a Internet."
      },
      "9bfc6ae6-be9f-4b23-b357-805a16727c61": {
        "a": "Las comunidades, etiquetas pegadas a las rutas BGP en la práctica",
        "q": "¿Qué lleva las etiquetas para agrupar rutas y señalar política en BGP?",
        "wrong": [
          "Los LSA, los anuncios de estado de enlaces del protocolo OSPF a este nivel",
          "Los K-values, las constantes de la métrica del protocolo EIGRP a este nivel",
          "Los paquetes Hello, que descubren vecinos de un protocolo en este dominio"
        ],
        "x": "Las comunidades permiten etiquetar prefijos para que los pares apliquen la política acordada (p. ej. no-export)."
      }
    }
  },
  "rt-redistribution": {
    "title": "Redistribución de rutas",
    "summary": "Traslado de rutas entre protocolos: métricas iniciales, etiquetado, filtrado y riesgos de bucles.",
    "cards": {
      "e319c558-afc3-45c8-90dd-6e9a41a1206a": {
        "a": "Inyectar rutas aprendidas por un protocolo de enrutamiento en otro en la práctica, en este proceso",
        "q": "¿Qué es la redistribución de rutas?",
        "wrong": [
          "Resumir rutas en agregados más grandes para reducir la tabla de enrutamiento del router local, en esta aplicación",
          "Cifrar las rutas para que los vecinos no puedan leerlas para esta red a este nivel",
          "Balancear la carga de rutas entre varios caminos iguales a este nivel en producción"
        ],
        "x": "P. ej. anunciar rutas OSPF en EIGRP para que ambos dominios se alcancen."
      },
      "b6624f53-1462-4057-8cf6-4f7575197e81": {
        "a": "Las métricas no son comparables entre protocolos distintos en este caso para esta red",
        "q": "¿Por qué debes fijar una métrica inicial (predeterminada) al redistribuir?",
        "wrong": [
          "Para cifrar las rutas y que los vecinos no lean los prefijos redistribuidos anunciados en el dominio",
          "Para acortar la ruta de AS que atravesó la ruta inyectada a este nivel en producción",
          "Para elegir un router designado en el segmento multiacceso local en producción en este dominio"
        ],
        "x": "El costo OSPF no significa nada para EIGRP, así que aportas una métrica de partida para las rutas inyectadas."
      },
      "9470c4fc-fb7c-4a83-a056-a68652b0d5e0": {
        "a": "Bucles de enrutamiento y rutas subóptimas en la red",
        "q": "¿Cuál es el mayor riesgo de la redistribución bidireccional entre dos protocolos?",
        "wrong": [
          "Un SPF más lento solamente, sin ningún otro efecto en la red",
          "Paquetes Hello más grandes entre los vecinos del dominio",
          "Identificadores de router duplicados en el mismo dominio"
        ],
        "x": "Las rutas pueden reinyectarse en el dominio de origen; usa etiquetas/filtros y ajusta la AD."
      },
      "bcc2dbce-826f-468e-ac03-447a49e8f558": {
        "a": "Marcan las rutas para poder filtrarlas al volver a este nivel en producción",
        "q": "¿Cómo ayudan las etiquetas de ruta a la redistribución?",
        "wrong": [
          "Cifran las rutas al cruzar el límite para que el otro dominio no pueda leerlas en absoluto",
          "Aceleran la convergencia de ambos dominios de enrutamiento en este dominio",
          "Fijan la métrica inicial de las rutas redistribuidas para este servicio según la política"
        ],
        "x": "Etiqueta las rutas al salir del dominio A; deniega que las etiquetadas vuelvan a entrar en A."
      },
      "a5f5a8d9-f595-4c37-9171-5f0f7569f033": {
        "a": "Que un router prefiera una copia redistribuida frente a la ruta nativa en producción",
        "q": "Ajustar la distancia administrativa durante la redistribución ayuda a prevenir…",
        "wrong": [
          "Fallos de autenticación entre los vecinos emparejados en el punto límite de la redistribución mutua",
          "Incompatibilidades de MTU entre las interfaces de ambos dominios para este servicio",
          "Elecciones de router designado en los segmentos multiacceso según la política en este contexto"
        ],
        "x": "Subir la AD de las rutas redistribuidas mantiene preferidas las nativas."
      },
      "0a047585-a34f-46a0-a982-2ab4d394847d": {
        "a": "Externa tipo 2 (E2), el tipo por defecto de OSPF en este dominio",
        "q": "Al redistribuir en OSPF, ¿qué tipo de ruta se crea por defecto?",
        "wrong": [
          "Intraárea (O), el tipo de las rutas internas de un área OSPF según la política",
          "Interárea (IA), el tipo de las rutas entre áreas OSPF a esta escala",
          "Conectada (C), el tipo de las redes directamente conectadas en la práctica"
        ],
        "x": "E2 conserva solo el costo externo (inicial); E1 añade el costo interno por el camino."
      },
      "a16c80cc-b56b-44fc-80be-f19e0477b571": {
        "a": "Filtrado de rutas (distribute-lists / route-maps) y etiquetas para este servicio",
        "q": "Un punto de redistribución mutua entre OSPF y EIGRP se protege mejor con…",
        "wrong": [
          "Desactivar por completo un protocolo para que quede un solo dominio de enrutamiento activo",
          "Solo rutas predeterminadas estáticas, sin ningún filtrado en este contexto",
          "Interfaces pasivas en todos los enlaces entre los dominios a esta escala en la práctica"
        ],
        "x": "Esto rompe la ruta de retorno que causa bucles en el límite."
      },
      "527bdadc-87fd-43e2-bfed-468a4e7e886f": {
        "a": "Varios límites multiplican el riesgo de bucles y rutas subóptimas según la política",
        "q": "¿Por qué preferir un único punto de redistribución cuando sea posible?",
        "wrong": [
          "Es más rápido de escribir y documentar que configurar varios límites de redistribución en la red",
          "No necesita ninguna métrica inicial para las rutas inyectadas a esta escala en la práctica",
          "Desactiva el filtrado de rutas entre ambos dominios de la red en la práctica en este caso"
        ],
        "x": "Un límite controlado es mucho más fácil de razonar y asegurar."
      },
      "179cccba-f78e-4945-a388-0b356ee716ea": {
        "a": "Subredes de gestión o tránsito que no querías anunciar en este contexto a esta escala",
        "q": "Redistribuir rutas conectadas puede filtrar ¿qué?",
        "wrong": [
          "Nada: las rutas conectadas son fiables, así que redistribuirlas nunca puede filtrar nada en la red",
          "Solo las rutas predeterminadas configuradas en el router local en la práctica en este caso",
          "Solo las rutas IPv6 de las interfaces directamente conectadas en este caso para esta red"
        ],
        "x": "Usa redistribute connected con un route-map para anunciar solo lo que quieres."
      },
      "04b21402-a14e-4b56-9e70-88c663d55a3d": {
        "a": "Verificar las tablas de enrutamiento de ambos dominios en busca de bucles y rutas que falten",
        "q": "¿Qué deberías hacer siempre tras configurar la redistribución?",
        "wrong": [
          "Recargar cada router de ambos dominios para que la nueva configuración surta efecto limpiamente",
          "Desactivar el registro en todos los routers de ambos dominios en este caso para esta red",
          "Quitar todas las rutas estáticas de ambos dominios de la red para esta red a este nivel"
        ],
        "x": "show ip route más traceroute confirman que las rutas son correctas y sin bucles."
      }
    }
  },
  "rt-routing-security": {
    "title": "Seguridad del enrutamiento",
    "summary": "Routers maliciosos, secuestro de rutas y prefijos, autenticación, filtrado y RPKI.",
    "cards": {
      "0174056e-0cf9-4c74-9362-75aa7e5fdac4": {
        "a": "Un dispositivo no autorizado que forma adyacencias de enrutamiento e inyecta rutas",
        "q": "¿Qué es una amenaza de router no autorizado?",
        "wrong": [
          "Un router con CPU alta porque procesa demasiadas actualizaciones de enrutamiento a la vez",
          "Una VLAN mal configurada en un conmutador de acceso de la red para esta red",
          "Una dirección IP duplicada solamente, sin efecto de enrutamiento a este nivel"
        ],
        "x": "Puede crear un agujero negro, redirigir o capturar tráfico. Autentica vecinos y usa interfaces pasivas."
      },
      "b65152ba-46a2-4f86-997f-27c9e2e05bd7": {
        "a": "Un AS que anuncia prefijos IP que no le pertenecen en este caso en producción",
        "q": "¿Qué es el secuestro de prefijos BGP?",
        "wrong": [
          "Inundar LSA de OSPF para saturar la base de estado de enlaces a este nivel",
          "Un temporizador RIP que expira en un router del dominio en este dominio",
          "Una incompatibilidad de MTU entre dos interfaces de routers para este servicio"
        ],
        "x": "El tráfico a esos prefijos se atrae al atacante; el incidente YouTube/Pakistán de 2008 es el ejemplo clásico."
      },
      "486e7e8b-8072-4f0c-a466-92d7651ad3f5": {
        "a": "Anunciar rutas contra la política (p. ej. un cliente que vuelve a anunciar rutas del proveedor)",
        "q": "¿Qué es una fuga de rutas BGP?",
        "wrong": [
          "Cifrar las actualizaciones BGP para que solo los pares autenticados lean los prefijos anunciados",
          "Una malla completa iBGP entre todos los routers del AS en producción en este dominio",
          "Una ruta estática flotante configurada como respaldo local en este dominio para este servicio"
        ],
        "x": "Puede atraer tráfico de tránsito por una red que no debería llevarlo."
      },
      "56e4b507-1641-4562-98cd-c12eed1cbe0b": {
        "a": "Autenticación criptográfica (p. ej. llaveros HMAC-SHA / MD5, TCP-AO para BGP) a este nivel",
        "q": "¿Cómo autenticas vecinos OSPF/EIGRP/BGP?",
        "wrong": [
          "Filtrar vecinos por dirección IP de origen con una lista de acceso en cada interfaz del router local",
          "Usar solo texto claro para las adyacencias de enrutamiento en este dominio para este servicio",
          "La inspección ARP en los puertos de acceso del conmutador local para este servicio"
        ],
        "x": "Esto impide que pares no autorizados o suplantados inyecten rutas."
      },
      "87f47003-1dd5-44c2-bc6f-4805471fc6f3": {
        "a": "Validación criptográfica de que un AS está autorizado a originar un prefijo (ROA)",
        "q": "¿Qué aporta RPKI a BGP?",
        "wrong": [
          "Cifrado del tráfico de usuario que pasa por los routers que validan cada ruta anunciada en la red",
          "Un SPF más rápido en los dominios de enrutamiento internos para este servicio según la política",
          "Límites de número de saltos para las rutas anunciadas según la política en este contexto"
        ],
        "x": "La validación de origen permite a los routers descartar orígenes inválidos, reduciendo secuestros."
      },
      "966f3f8b-1311-4142-8fb6-71c248f1358f": {
        "a": "Limitar la velocidad del tráfico hacia el plano de control del router en este dominio",
        "q": "¿Para qué es la limitación del plano de control (CoPP)?",
        "wrong": [
          "Filtrar solo datos de usuario, dejando pasar todo el tráfico de protocolos de enrutamiento intacto",
          "Elegir el router designado en el segmento multiacceso local según la política en este contexto",
          "Resumir rutas antes de anunciarlas a los vecinos del dominio en este contexto a esta escala"
        ],
        "x": "Protege la CPU y el proceso de enrutamiento de inundaciones y denegación de servicio contra el plano de control."
      },
      "ca219783-914c-444b-b4a3-326614d5744b": {
        "a": "No formar adyacencias en interfaces hacia hosts o en el borde para este servicio",
        "q": "Una interfaz pasiva mejora la seguridad al…",
        "wrong": [
          "Cifrar la subred para que el tráfico de la interfaz hacia hosts no pueda leerse en la red local",
          "Bloquear todo el tráfico que cruza la interfaz del router en este contexto a esta escala",
          "Subir la métrica de las rutas aprendidas por esa interfaz a esta escala en la práctica"
        ],
        "x": "Esto impide que un dispositivo no autorizado en un puerto de acceso se empareje e inyecte rutas."
      },
      "c4f57eed-07c9-4fb1-aed8-e7571815a9ae": {
        "a": "Aceptar o propagar prefijos falsos o filtrados según la política",
        "q": "El filtrado de prefijos en los bordes BGP previene sobre todo…",
        "wrong": [
          "Convergencia lenta después de que un par oscile entre estados en la práctica",
          "Tormentas de elección de router designado en el segmento local en la práctica",
          "Agujeros negros de MTU en los enlaces entre los routers para esta red"
        ],
        "x": "Combina listas de prefijos, filtros AS_PATH, límites max-prefix y RPKI."
      },
      "a415beb6-bce5-449f-ae40-03f1486a4e31": {
        "a": "Monitorear y registrar cambios de enrutamiento (SIEM, monitoreo BGP, syslog) en este contexto",
        "q": "Detectar la manipulación de rutas depende mucho de…",
        "wrong": [
          "Desactivar el registro para que el router no gaste CPU escribiendo eventos de enrutamiento en disco",
          "Quitar la autenticación de las adyacencias de enrutamiento en la práctica en este caso",
          "Bajar la AD de las rutas aprendidas de los vecinos del dominio en este caso para esta red"
        ],
        "x": "Alerta sobre vecinos inesperados, cambios de origen de prefijos y agitación repentina de la tabla."
      },
      "d0b5cdbe-e27a-4937-ae2c-914742111a06": {
        "a": "Autenticación OSPF más interfaces pasivas y monitoreo a esta escala en la práctica, en realidad",
        "q": "Un ataque OSPF que inyecta LSA falsos se mitiga mejor con…",
        "wrong": [
          "Un ancho de banda de referencia mayor para calcular los costos OSPF con más precisión en el dominio",
          "Solo resumen de rutas, sin autenticación de adyacencias en este caso para esta red",
          "Usar RIP en vez de OSPF en todo el dominio de enrutamiento para esta red a este nivel"
        ],
        "x": "Adyacencias autenticadas y ningún emparejamiento en puertos de borde detienen el vector de inyección."
      }
    }
  },
  "rt-routing-troubleshooting": {
    "title": "Resolución de problemas de enrutamiento",
    "summary": "Un enfoque metódico y los comandos show/ping/traceroute que lo respaldan.",
    "cards": {
      "6c970137-0b11-428f-b748-6eccdfd25c73": {
        "a": "¿Hay una ruta coincidente en la tabla de enrutamiento? en la práctica en este caso",
        "q": "¿Primera pregunta cuando un destino es inalcanzable?",
        "wrong": [
          "¿El cable es nuevo o se dañó desde que el enlace funcionó por última vez en esta red local?",
          "¿Funciona el DNS para resolver el nombre del destino aquí? para esta red a este nivel",
          "¿El cortafuegos registra el tráfico hacia ese destino aquí? a este nivel en producción"
        ],
        "x": "show ip route <dest> te dice si el router reenviaría el paquete y cómo."
      },
      "e93c0ff4-4146-4d75-9d2f-df18372ff27b": {
        "a": "show ip route, la tabla de enrutamiento IPv4 en vivo",
        "q": "¿Qué comando muestra la tabla de enrutamiento en vivo?",
        "wrong": [
          "show running-config, la configuración en curso del router",
          "show interfaces, el estado de las interfaces del router",
          "show cdp neighbors, los vecinos Cisco descubiertos en enlaces"
        ],
        "x": "show ipv6 route para IPv6. Lee el código (C/S/O/D/B) para ver cómo se aprendió cada ruta."
      },
      "0ae2137a-b449-4833-ae88-578c69d3fe24": {
        "a": "show ip protocols, el resumen de protocolos en marcha para esta red",
        "q": "¿Qué comando resume los protocolos de enrutamiento en marcha y sus fuentes?",
        "wrong": [
          "show version, la versión de software y hardware del router",
          "show ip route, la tabla de enrutamiento IPv4 en vivo en producción",
          "show vlan brief para enumerar las VLAN configuradas en el conmutador"
        ],
        "x": "Enumera protocolos, redes anunciadas, vecinos y distancias administrativas."
      },
      "9e2848af-e321-4c72-902c-e1201d74728b": {
        "a": "show ip ospf neighbor, las adyacencias OSPF del router, por lo general",
        "q": "¿Qué comando verifica las adyacencias OSPF?",
        "wrong": [
          "show ip eigrp neighbors, las adyacencias EIGRP del router",
          "show bgp summary, el estado de las sesiones BGP del router",
          "show ip route ospf, las rutas OSPF de la tabla de rutas"
        ],
        "x": "Un estado atascado (EXSTART/2-WAY) apunta a incompatibilidades de MTU, temporizadores o área."
      },
      "0f1b5f77-3b61-4372-a066-79824c7e955b": {
        "a": "show ip eigrp topology, la tabla topológica EIGRP en producción en este dominio",
        "q": "¿Qué comando muestra sucesores y sucesores factibles de EIGRP?",
        "wrong": [
          "show ip ospf database para inspeccionar la LSDB y los LSA anunciados por los routers del dominio",
          "show bgp, la tabla BGP completa del router en cuestión para este servicio según la política",
          "show ip protocols, el resumen de protocolos de enrutamiento según la política en este contexto"
        ],
        "x": "show ip eigrp neighbors confirma la adyacencia en sí."
      },
      "3f332b1e-f6cb-4202-855b-88d5387ef898": {
        "a": "show ip bgp summary, el resumen de pares BGP activos, por este medio",
        "q": "¿Qué comando comprueba el estado de emparejamiento BGP?",
        "wrong": [
          "show ip ospf neighbor, las adyacencias OSPF del router",
          "show ip eigrp topology, la tabla topológica EIGRP del router",
          "show ip route bgp, las rutas BGP de la tabla de rutas"
        ],
        "x": "Un estado Idle/Active significa que la sesión no está establecida (problema TCP/ASN/autenticación)."
      },
      "08203b81-80ba-4730-98bc-aea868c41a1c": {
        "a": "La ruta salto a salto y dónde se rompe exactamente, sobre esta base",
        "q": "¿Qué revela traceroute que ping no revela?",
        "wrong": [
          "La tabla MAC del conmutador que une hosts a puertos",
          "El registro DNS del nombre del destino probado en la red",
          "La caché ARP que une direcciones IP con direcciones MAC"
        ],
        "x": "Ping prueba accesibilidad; traceroute expone bucles, agujeros negros y rutas asimétricas."
      },
      "3d1e010e-9201-49a5-a326-a1443767723b": {
        "a": "Una incompatibilidad de MTU entre las interfaces de los routers",
        "q": "Un vecino OSPF atascado en EXSTART suele significar…",
        "wrong": [
          "Un ASN incorrecto configurado en uno de los dos routers en este contexto",
          "Una ruta predeterminada que falta en la tabla de rutas en la práctica",
          "Una dirección MAC duplicada en el segmento de red local en este caso"
        ],
        "x": "Iguala la MTU (o usa ip ospf mtu-ignore con cautela) para que el intercambio termine."
      },
      "e661ca8a-a5d4-4721-9a9c-8466222411cd": {
        "a": "Área, subred/máscara, temporizadores, autenticación y tipo de red coincidentes en este contexto",
        "q": "Si dos routers no se hacen vecinos OSPF, comprueba…",
        "wrong": [
          "La base de VLAN, comprobando que el trunk permite las VLAN correctas por el enlace del conmutador",
          "La raíz STP del dominio de conmutación de la red local en la práctica en este caso",
          "El ámbito DHCP configurado para los hosts de la subred local en este caso para esta red"
        ],
        "x": "Cualquier incompatibilidad de estos parámetros Hello impide la adyacencia."
      },
      "a296f7cb-df97-4521-be8a-e80ed0031490": {
        "a": "La red no se anuncia (falta la instrucción network) o está filtrada a esta escala en la práctica",
        "q": "Falta una ruta aunque el protocolo está activo: ¿causa probable?",
        "wrong": [
          "El cable es demasiado largo, así la señal se degrada antes de llegar al router del otro lado del enlace",
          "NTP está mal, así los relojes de los routers divergen en este caso para esta red a este nivel",
          "El nombre de host del router es inválido para el protocolo para esta red a este nivel"
        ],
        "x": "Comprueba show ip protocols para redes anunciadas y cualquier distribute-list o route-map."
      }
    }
  }
};
