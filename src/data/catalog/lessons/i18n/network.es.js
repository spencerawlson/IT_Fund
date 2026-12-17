// Traducción al español neutro de las lecciones de Ingeniería de redes
// — fuente de autoría únicamente, leída por scripts/export-content.mjs.
// Nunca importar desde el código de la aplicación: los cuerpos premium
// traducidos pasan por la API de contenido con derecho de acceso,
// igual que el inglés (net-osi, lección gratuita, se agrupa como el
// inglés). Estructura estrictamente paralela a ../network.js — la
// prueba de paridad src/i18n/lessonI18n.test.js lo verifica. Los
// comandos y el código quedan en inglés; las etiquetas ilustrativas
// se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'net-osi': {
    overview: [
      'Cada conversación de red, desde cargar una página web hasta un switch que reenvía una trama, puede describirse en capas. Los modelos te dan un vocabulario común («eso es un problema de capa 2») y una forma sistemática de diagnosticar desde el cable hacia arriba.',
      'Esta lección cubre las siete capas OSI y qué vive en cada una, el modelo TCP/IP de cuatro capas usado en la práctica, el nombre de la unidad de datos en cada capa (la PDU) y la encapsulación.',
    ],
    learn: [
      {
        heading: 'Las siete capas OSI',
        body: [
          'Cada conversación de red —una página que carga, un archivo que cruza un océano— desciende por siete capas, cada una con un solo trabajo bien hecho. Las tres superiores sirven directamente al software; las cuatro inferiores mueven los datos.',
          { stack: {
            title: 'El modelo OSI, de arriba abajo',
            items: [
              { badge: 'L7', name: 'Aplicación', tag: 'Datos', does: 'Donde viven los usuarios: los protocolos que tus aplicaciones hablan cada día.', examples: 'HTTP, DNS, SMTP', word: 'Aplicaciones' },
              { badge: 'L6', name: 'Presentación', tag: 'Datos', does: 'Traduce para que ambos extremos se entiendan: codificación, compresión, cifrado.', examples: 'TLS, JPEG, UTF-8', word: 'Presenta' },
              { badge: 'L5', name: 'Sesión', tag: 'Datos', does: 'Abre, mantiene y cierra con elegancia las conversaciones entre aplicaciones.', examples: 'RPC, NetBIOS', word: 'Sesiones' },
              { badge: 'L4', name: 'Transporte', tag: 'Segmento / Datagrama', does: 'Entrega de extremo a extremo, dirigida a la aplicación correcta por el número de puerto.', examples: 'TCP, UDP, puertos', word: 'Transporta' },
              { badge: 'L3', name: 'Red', tag: 'Paquete', does: 'Lleva paquetes entre redes, eligiendo caminos a través de routers.', examples: 'IP, ICMP, routers', word: 'Redes' },
              { badge: 'L2', name: 'Enlace de datos', tag: 'Trama', does: 'Organiza los bits en tramas dirigidas por dirección MAC.', examples: 'Ethernet, MAC, switches', word: 'Enlaza' },
              { badge: 'L1', name: 'Física', tag: 'Bits', does: 'Mueve bits en bruto como pulsos eléctricos, luz u ondas de radio.', examples: 'Cables, conectores, hubs', word: 'Física' },
            ],
            mnemonic: { lead: 'Generaciones de ingenieros han memorizado el orden desde el cable hacia arriba con una sola frase:', fromBottom: true },
          } },
        ],
      },
      {
        heading: 'PDU y encapsulación',
        body: [
          'Cada capa nombra su unidad de datos —su unidad de datos de protocolo (PDU)— de forma distinta: bits en la capa 1, tramas en la capa 2, paquetes en la capa 3, y segmentos en la capa 4 cuando TCP los entrega de forma confiable, datagramas cuando UDP los envía con el mejor esfuerzo (best-effort).',
          'A medida que los datos descienden la pila, cada capa envuelve lo que recibió en su propio encabezado —la capa 2 añade también un final de trama (trailer)—, anidando sobres dentro de sobres. Esto es la encapsulación. En el destino el proceso se invierte: cada capa retira su encabezado y pasa la carga útil hacia arriba hasta que el mensaje original emerge intacto. Un router lo demuestra en miniatura: descarta la trama que llega, lee la IP de destino del paquete interior y luego construye una trama nueva para llevarlo por el siguiente enlace.',
        ],
      },
      {
        heading: 'El modelo TCP/IP',
        body: [
          'Internet mismo funciona sobre un plano más ligero: cuatro capas, cada una absorbiendo una o más capas OSI. Los colores coinciden con las capas OSI de arriba.',
          { stack: {
            title: 'El modelo TCP/IP y sus equivalentes OSI',
            items: [
              { badge: '4', name: 'Aplicación', tag: 'OSI L5–L7', tone: 7, does: 'Pliega las tres capas superiores OSI en una.', examples: 'HTTP, DNS, SMTP, TLS' },
              { badge: '3', name: 'Transporte', tag: 'OSI L4', tone: 4, does: 'Se alinea directamente con la capa 4 OSI.', examples: 'TCP, UDP' },
              { badge: '2', name: 'Internet', tag: 'OSI L3', tone: 3, does: 'Corresponde a la capa 3 OSI: direccionamiento y enrutamiento.', examples: 'IP, ICMP' },
              { badge: '1', name: 'Enlace', tag: 'OSI L1–L2', tone: 1, does: 'A veces llamada acceso a la red; absorbe las dos capas inferiores OSI.', examples: 'Ethernet, Wi-Fi' },
            ],
          } },
          'Cada protocolo que configurarás alguna vez vive en este modelo; aun así, los ingenieros siguen hablando OSI a diario, porque «eso es un problema de capa 2» o «está fallando en la capa 7» le dice exactamente a un colega dónde mirar.',
        ],
      },
      {
        heading: 'Errores comunes: confundir los modelos',
        body: [
          'La trampa clásica de examen es nombrar la capa equivocada para un dispositivo o protocolo. Un switch reenvía tramas por dirección MAC, así que vive en la capa 2; un router reenvía paquetes por dirección IP, así que vive en la capa 3. Un «switch de capa 3» es un switch con enrutamiento añadido: el nombre describe la función extra, no una promoción.',
          'Los protocolos confunden igual. El DNS resuelve nombres para las aplicaciones, así que es capa 7, aunque normalmente viaje sobre UDP en la capa 4. TLS cifra la conversación, lo que lo pone en la capa 6, la capa de presentación: no en la capa 7 ni en la capa 4, aunque se sitúe entre ambas en el modelo TCP/IP.',
          'Cuando una pregunta dice «¿qué capa?», responde con el trabajo que se hace, no con la marca de la caja: direccionar por MAC es capa 2, direccionar por IP es capa 3, elegir la aplicación por puerto es capa 4. El modelo es un mapa de trabajos, y el trabajo te dice la capa.',
        ],
      },
    ],
    architecture: {
      caption: 'La encapsulación a medida que los datos bajan la pila. Cada capa envuelve la de arriba con su propio encabezado (Ethernet también añade un final FCS); el receptor los retira en orden inverso.',
      diagram: [
        'Capa 7-5  Datos                                  [ solicitud HTTP ]',
        'Capa 4    Segmento                     [ encabezado TCP | solicitud HTTP ]',
        'Capa 3    Paquete             [ encabezado IP | encabezado TCP | solicitud HTTP ]',
        'Capa 2    Trama     [ encabezado Eth | encabezado IP | encabezado TCP | solicitud HTTP ] + FCS',
        'Capa 1    Bits      0101 1001 0111 0100 ... por el cable, la fibra o la radio',
      ].join('\n'),
    },
    examples: [
      {
        title: 'Diagnostica capa por capa',
        code: 'Capa 1  ¿luz de enlace encendida? ¿cable/Wi-Fi conectado?\nCapa 2  ip link / arp -a        ¿se ven direcciones MAC?\nCapa 3  ping 192.168.1.1        ¿llega a la puerta de enlace? ping 1.1.1.1\nCapa 4  Test-NetConnection shop.example.com -Port 443\nCapa 7  nslookup shop.example.com ; curl -I https://shop.example.com',
        explanation: 'Trabaja de abajo arriba: si puedes hacer ping a 1.1.1.1 pero no a un nombre, el problema es el DNS, no el cable.',
      },
    ],
    cheatSheet: [
      ['L1 Física', 'Bits, cables, señales, hubs'],
      ['L2 Enlace de datos', 'Tramas, direcciones MAC, switches'],
      ['L3 Red', 'Paquetes, direcciones IP, routers'],
      ['L4 Transporte', 'Segmentos (TCP) / datagramas (UDP), puertos'],
      ['L5 Sesión', 'Establecer y cerrar sesiones de aplicación'],
      ['L6 Presentación', 'Codificación, compresión, cifrado (TLS)'],
      ['L7 Aplicación', 'HTTP, DNS, SMTP'],
      ['Encapsulación', 'Cada capa añade un encabezado al bajar'],
      ['Modelo TCP/IP', 'Enlace, Internet, Transporte, Aplicación'],
    ],
    further_reading: [
      { title: 'RFC 1122: Requirements for Internet Hosts — Communication Layers', url: 'https://www.rfc-editor.org/info/rfc1122/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
      { title: 'Cloudflare Learning Center — What is the OSI model?', url: 'https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/' },
    ],
  },
  'net-ports': {
    overview: [
      'Un número de puerto le dice al host receptor para qué servicio es un segmento. Conocer los puertos comunes te permite leer reglas de cortafuegos, detectar tráfico sospechoso y responder buena parte de las preguntas de Network+ y Security+.',
      'Esta lección cubre TCP frente a UDP, el saludo de tres vías y los puertos bien conocidos agrupados por trabajo —cada uno con su nombre completo, para que las siglas dejen de ser una sopa de letras—, incluido qué protocolos en texto claro reemplazar por otros seguros.',
    ],
    learn: [
      {
        heading: 'TCP y UDP',
        body: [
          'TCP (Transmission Control Protocol) está orientado a conexión. Abre una conexión con un saludo de tres vías (SYN, SYN-ACK, ACK), numera cada byte, acusa recibo, retransmite las pérdidas y entrega los datos en orden. Cierra con intercambios FIN/ACK, o bruscamente con RST (reset).',
          'UDP (User Datagram Protocol) no tiene conexión y es de mejor esfuerzo (best-effort): sin saludo, sin acuses de recibo, sin orden. Eso lo hace más ligero y rápido, lo que conviene a las consultas DNS, la VoIP, el video y los protocolos que gestionan ellos mismos la confiabilidad, como QUIC (HTTP/3 funciona sobre UDP 443).',
        ],
      },
      {
        heading: 'Acceso remoto',
        body: [
          'La administración remota es el objetivo más valioso de la red, así que sus puertos merecen el mayor escrutinio. La administración cifrada no es negociable; cualquier cosa en texto claro aquí es un hallazgo.',
          { stack: {
            title: 'Puertos de acceso remoto',
            items: [
              { badge: '22', name: 'SSH — Secure Shell', tag: 'TCP', tone: 4, does: 'Shell remota cifrada y caballo de batalla seguro de la administración. También transporta SFTP (SSH File Transfer Protocol) y SCP (Secure Copy Protocol), así que un solo puerto cubre shell y transferencia de archivos.', examples: 'Reemplaza a Telnet y FTP' },
              { badge: '23', name: 'Telnet — Teletype Network', tag: 'TCP', tone: 4, does: 'Shell remota sin cifrar de otra época. Nombres de usuario, contraseñas y cada tecla cruzan el cable en texto claro.', examples: 'Hallazgo: reemplazar por SSH' },
              { badge: '3389', name: 'RDP — Remote Desktop Protocol', tag: 'TCP', tone: 4, does: 'El escritorio remoto gráfico de Microsoft. Potente para administrar, peligroso cuando está expuesto.', examples: 'Nunca exponer a internet; usar una VPN' },
            ],
          } },
        ],
      },
      {
        heading: 'Transferencia de archivos',
        body: [
          'Mover archivos parece mundano hasta que te das cuenta de que los protocolos más viejos lo hacen en texto claro: credenciales y datos por igual. Sabe cuáles son seguros y cuáles son heredados.',
          { stack: {
            title: 'Puertos de transferencia de archivos',
            items: [
              { badge: '20/21', name: 'FTP — File Transfer Protocol', tag: 'TCP', tone: 3, does: 'El protocolo clásico de transferencia de archivos: el puerto 21 lleva el canal de control, el 20 lleva los datos en modo activo. Todo —incluido el inicio de sesión— va en texto claro.', examples: 'Reemplazar por SFTP en el 22' },
              { badge: '445', name: 'SMB — Server Message Block', tag: 'TCP', tone: 3, does: 'Compartir archivos e impresoras en Windows, el protocolo detrás de las unidades de red mapeadas. Objetivo favorito de los gusanos de ransomware.', examples: 'Bloquear en el borde de internet' },
              { badge: '69', name: 'TFTP — Trivial File Transfer Protocol', tag: 'UDP', tone: 3, does: 'Un primo reducido y sin autenticación de FTP, usado para empujar firmware y configuraciones a dispositivos de red. Simple, rápido y confiado: por diseño, no por accidente.', examples: 'UDP porque es ligero' },
            ],
          } },
        ],
      },
      {
        heading: 'Tráfico web',
        body: [
          'La web son dos puertos, y la diferencia entre ellos es la diferencia entre una conversación privada y una postal.',
          { stack: {
            title: 'Puertos web',
            items: [
              { badge: '80', name: 'HTTP — Hypertext Transfer Protocol', tag: 'TCP', tone: 7, does: 'Tráfico web sin cifrar. Bien para contenido público y no sensible; inaceptable para inicios de sesión o cualquier cosa personal.', examples: 'Redirigir al 443' },
              { badge: '443', name: 'HTTPS — HTTP Secure', tag: 'TCP', tone: 7, does: 'HTTP envuelto en TLS (Transport Layer Security): cifrado, autenticado y el predeterminado de la web moderna. HTTP/3 (QUIC) también usa el 443, pero sobre UDP.', examples: 'TLS = cifrado + identidad' },
            ],
          } },
        ],
      },
      {
        heading: 'Correo electrónico',
        body: [
          'El correo son tres trabajos —enviar entre servidores, enviar desde los clientes y recuperar hacia los clientes— y cada trabajo tiene su puerto. Confundirlos es una trampa clásica de examen.',
          { stack: {
            title: 'Puertos de correo',
            items: [
              { badge: '25', name: 'SMTP — Simple Mail Transfer Protocol', tag: 'TCP', tone: 6, does: 'Entrega de correo de servidor a servidor por internet. Los clientes envían el correo nuevo por el 587, y la variante cifrada heredada SMTPS usa el 465.', examples: '25 retransmisión, 587 envío, 465 SMTPS' },
              { badge: '110', name: 'POP3 — Post Office Protocol v3', tag: 'TCP', tone: 6, does: 'Recupera el correo descargándolo, históricamente borrando la copia del servidor. Simple, pero un solo dispositivo termina guardando el buzón. La variante cifrada POP3S usa el 995.', examples: 'Modelo descargar-y-borrar' },
              { badge: '143', name: 'IMAP — Internet Message Access Protocol', tag: 'TCP', tone: 6, does: 'Recupera el correo dejándolo en el servidor, para que teléfono, laptop y webmail se mantengan sincronizados. El predeterminado moderno de los clientes. La variante cifrada IMAPS usa el 993.', examples: 'Modelo de sincronización; 993 con TLS' },
            ],
          } },
        ],
      },
      {
        heading: 'Servicios de nombre, dirección y hora',
        body: [
          'Estos tres son la fontanería invisible: sin ellos nada se resuelve, nada recibe una dirección y nada se pone de acuerdo en la hora, y la autenticación se rompe en silencio.',
          { stack: {
            title: 'Puertos de servicios de infraestructura',
            items: [
              { badge: '53', name: 'DNS — Domain Name System', tag: 'UDP/TCP', tone: 2, does: 'Traduce nombres a direcciones IP. La mayoría de las consultas viajan por UDP; TCP maneja las transferencias de zona entre servidores y las respuestas demasiado grandes para un datagrama.', examples: 'Consultas UDP, transferencias de zona TCP' },
              { badge: '67/68', name: 'DHCP — Dynamic Host Configuration Protocol', tag: 'UDP', tone: 2, does: 'Entrega direcciones IP automáticamente. El servidor escucha en el 67, el cliente en el 68: la conversación es un intercambio DORA de cuatro pasos (Discover, Offer, Request, Acknowledge).', examples: 'Servidor 67, cliente 68' },
              { badge: '123', name: 'NTP — Network Time Protocol', tag: 'UDP', tone: 2, does: 'Mantiene los relojes sincronizados en la red. La hora exacta no es cosmética: la autenticación Kerberos falla cuando los relojes se desvían, y la correlación de registros forenses depende de ella.', examples: 'Kerberos necesita relojes sincronizados' },
            ],
          } },
        ],
      },
      {
        heading: 'Administración y directorios',
        body: [
          'Los protocolos que vigilan la red y los directorios que saben quién es cada uno. Ambos llevan datos sensibles, así que ambos tienen variantes cifradas que se espera que nombres.',
          { stack: {
            title: 'Puertos de administración y directorios',
            items: [
              { badge: '161', name: 'SNMP — Simple Network Management Protocol', tag: 'UDP', tone: 1, does: 'Supervisa y administra dispositivos de red. Los gestores consultan a los agentes en el 161; los agentes envían alertas no solicitadas (traps) en el 162. Las versiones 1 y 2c usan cadenas de comunidad en texto claro: usa SNMPv3 para cifrado y autenticación.', examples: '161 consulta, 162 traps, v3 cifra' },
              { badge: '514', name: 'Syslog — System Logging Protocol', tag: 'UDP', tone: 1, does: 'La forma estándar en que los dispositivos envían mensajes de registro a un colector central. El syslog simple es UDP y sin cifrar; envuelto en TLS, suele pasar al 6514/TCP.', examples: '6514/TCP con TLS' },
              { badge: '389', name: 'LDAP — Lightweight Directory Access Protocol', tag: 'TCP', tone: 1, does: 'Consulta servicios de directorio como Active Directory: quién es este usuario, a qué grupos pertenece. La variante cifrada LDAPS lo envuelve en TLS en el 636.', examples: '389 en claro, 636 con TLS' },
            ],
          } },
        ],
      },
    ],
    examples: [
      {
        title: 'Mira qué está escuchando y prueba un puerto',
        code: [
          '# Windows: puertos en escucha con el PID del proceso dueño',
          'netstat -ano | findstr LISTENING',
          '',
          '# Linux: sockets TCP/UDP en escucha y procesos',
          'ss -tulpn',
          '',
          '# Prueba si un puerto TCP remoto responde (PowerShell)',
          'Test-NetConnection 10.0.0.5 -Port 3389',
        ].join('\n'),
        explanation: 'Compara lo que está escuchando con lo que debería estar: un 23 o un 3389 inesperado merece investigación.',
      },
    ],
    cheatSheet: [
      ['22 TCP', 'SSH — Secure Shell (también SFTP, SCP)'],
      ['23 TCP', 'Telnet — Teletype Network (texto claro: reemplazar por SSH)'],
      ['20/21 TCP', 'FTP — File Transfer Protocol, control / datos (texto claro)'],
      ['69 UDP', 'TFTP — Trivial File Transfer Protocol'],
      ['445 TCP', 'SMB — Server Message Block (compartir en Windows)'],
      ['80 / 443', 'HTTP / HTTPS — Hypertext Transfer Protocol (Secure)'],
      ['25 / 587 / 465', 'SMTP — Simple Mail Transfer Protocol / envío / SMTPS'],
      ['110 / 995', 'POP3 — Post Office Protocol v3 (995 cifrado)'],
      ['143 / 993', 'IMAP — Internet Message Access Protocol (993 cifrado)'],
      ['53 UDP+TCP', 'DNS — Domain Name System (TCP para transferencias de zona)'],
      ['67/68 UDP', 'DHCP — Dynamic Host Configuration Protocol, servidor / cliente'],
      ['123 UDP', 'NTP — Network Time Protocol'],
      ['161/162 UDP', 'SNMP — Simple Network Management Protocol, consulta / traps'],
      ['514 UDP', 'Syslog (6514/TCP con TLS)'],
      ['389 / 636', 'LDAP — Lightweight Directory Access Protocol / LDAPS'],
      ['3389 TCP', 'RDP — Remote Desktop Protocol'],
      ['SYN, SYN-ACK, ACK', 'Saludo TCP de tres vías'],
      ['DORA', 'DHCP: Discover, Offer, Request, Acknowledge'],
    ],
    further_reading: [
      { title: 'IANA — Service Name and Transport Protocol Port Number Registry', url: 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml' },
      { title: 'RFC 6335: IANA Procedures for the Management of the Service Name and Port Number Registry', url: 'https://www.rfc-editor.org/info/rfc6335/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
    ],
  },
  'net-devices-media': {
    overview: [
      'Antes de que importe cualquier protocolo, el tráfico necesita algo por donde viajar y dispositivos que lo muevan. Elegir el cable correcto, conocer sus límites y entender qué hace cada dispositivo con el tráfico son los cimientos de todo diseño de red y de muchas llamadas de diagnóstico.',
      'Esta lección cubre hubs, switches, routers y balanceadores de carga, dominios de colisión y de difusión, medios de cobre y fibra, conectores, alimentación por Ethernet (PoE) y las topologías comunes.',
    ],
    learn: [
      {
        heading: 'Dispositivos y dominios',
        body: [
          'Un hub es un dispositivo de capa 1 que repite cada señal por todos los puertos, así que todos los dispositivos conectados comparten un solo dominio de colisión. Los hubs están obsoletos. Un switch es un dispositivo de capa 2 que aprende qué dirección MAC vive en qué puerto y reenvía cada trama solo adonde necesita ir, así que cada puerto del switch es su propio dominio de colisión.',
          'Un switch sigue inundando las difusiones (broadcasts) a todos los puertos del mismo VLAN, así que todo el switch (por VLAN) es un solo dominio de difusión. Un router es un dispositivo de capa 3 que reenvía paquetes entre redes por dirección IP y no reenvía difusiones, así que cada interfaz del router separa los dominios de difusión.',
          'Un balanceador de carga distribuye el tráfico entrante entre varios servidores, mejorando la disponibilidad y la escala, y a menudo termina TLS.',
        ],
      },
      {
        heading: 'Cobre y fibra',
        body: [
          'Ethernet de par trenzado (Cat 5e, Cat 6, Cat 6a) se termina con conectores RJ45; RJ11 es el conector telefónico, más pequeño. Los tramos Ethernet de cobre están limitados a 100 metros. Cat 6 lleva 10 Gbps solo hasta unos 55 metros, mientras que Cat 6a lleva 10 Gbps los 100 metros completos.',
          'La fibra es inmune a la interferencia eléctrica y llega mucho más lejos. La fibra monomodo usa un láser y un núcleo estrecho para alcanzar kilómetros; la fibra multimodo usa un núcleo más ancho para tramos más cortos dentro de edificios y centros de datos. Los conectores de fibra comunes incluyen LC y SC.',
          'La alimentación por Ethernet (Power over Ethernet, PoE) entrega energía por el cable de datos a teléfonos, puntos de acceso inalámbricos y cámaras: 802.3af (PoE), 802.3at (PoE+) y 802.3bt (PoE++), cada uno suministrando más potencia que el anterior.',
        ],
      },
      {
        heading: 'Topologías',
        body: [
          'En una topología en estrella cada nodo se conecta a un dispositivo central; la mayoría de las LAN Ethernet son una estrella, o una jerarquía de estrellas, alrededor de switches. Una malla completa conecta cada nodo con todos los demás, dando la mayor redundancia pero necesitando n(n-1)/2 enlaces, así que suele reservarse para el núcleo de la red o la WAN.',
        ],
      },
      {
        heading: 'La planta física: racks, paneles de parcheo y energía',
        body: [
          'Cada dispositivo de esta lección vive en un rack. El espacio en rack se mide en unidades de rack: 1U mide 44,45 mm, y el gabinete del plano siguiente es de 42U: 2.010 mm de alto, 600 mm de ancho (el estándar de 19 pulgadas) y 1.000 mm de profundidad, con 1.867 mm de altura útil y una capacidad de carga estática de hasta 1.500 kg. Los dispositivos se atornillan a los rieles frontales; las puertas perforadas y las bandejas de ventiladores (de dos a cuatro ventiladores de 120/140 mm) mueven el aire de adelante hacia atrás, y los canales de gestión de cables mantienen los tramos ordenados.',
          'Un panel de parcheo es el extremo permanente de cada tramo de cobre. El cable que viene de la pared o el techo termina en los bloques de conexión 110 traseros —conectado según el orden de cableado T568A o T568B (los dos difieren solo en qué par es verde y cuál naranja; elige un estándar y úsalo en todas partes)— y el frente tiene 48 puertos RJ45 numerados. Cables de parcheo cortos conectan esos puertos al switch. Mover un dispositivo significa mover un cable de parcheo, nunca volver a terminar un cable: ese es todo el sentido del cableado estructurado.',
          'La energía en el rack viene de una PDU (unidad de distribución de energía): 8, 12 o 24 tomas en una regleta 1U o una barra vertical 0U, con protección contra sobretensiones y supervisión remota opcional. Planifica la energía igual que planificas los puertos: un rack lleno de switches y servidores que dispara su interruptor está caído tan seguro como uno con un cable cortado.',
        ],
      },
    ],
    examples: [
      {
        title: 'Tabla MAC del switch frente a tabla de rutas del router',
        code: 'Switch# show mac address-table\nVlan  Mac Address       Type     Ports\n10    a4bb.6d12.3401    DYNAMIC  Gi0/3\n\nRouter# show ip route\nC   192.168.10.0/24 is directly connected, Gi0/0\nS*  0.0.0.0/0 [1/0] via 203.0.113.1',
        explanation: 'Un switch reenvía tramas por dirección MAC dentro de una red; un router reenvía paquetes por dirección IP entre redes.',
      },
    ],
    cheatSheet: [
      ['Hub', 'L1: repite todo; un solo dominio de colisión'],
      ['Switch', 'L2: reenvía por MAC; cada puerto un dominio de colisión'],
      ['Router', 'L3: reenvía por IP; separa dominios de difusión'],
      ['Balanceador de carga', 'Reparte el tráfico entre servidores'],
      ['100 m', 'Tramo máximo de Ethernet de cobre'],
      ['Cat 6a', '10 Gbps hasta 100 m (Cat 6: ~55 m)'],
      ['Fibra monomodo', 'Láser, núcleo estrecho, kilómetros'],
      ['Fibra multimodo', 'Núcleo más ancho, tramos más cortos'],
      ['RJ45 / RJ11', 'Ethernet / teléfono'],
      ['PoE: af / at / bt', 'PoE / PoE+ / PoE++'],
      ['Enlaces en malla completa', 'n(n-1)/2'],
      ['1U', '44,45 mm de altura en rack; un gabinete 42U mide unos 2 m.'],
      ['Panel de parcheo', 'Extremo permanente de los tramos de cobre: conexión trasera, RJ45 frontal.'],
      ['T568A frente a T568B', 'Dos órdenes de cableado; elige uno y úsalo en todas partes.'],
      ['PDU', 'Distribución de energía en rack: 8, 12 o 24 tomas.'],
    ],
    further_reading: [
      { title: 'IEEE 802.3 Ethernet Working Group', url: 'https://www.ieee802.org/3/' },
      { title: 'RFC 826: An Ethernet Address Resolution Protocol', url: 'https://www.rfc-editor.org/info/rfc826/' },
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
    ],
  },
  'net-ip-subnet': {
    overview: [
      'Dividir en subredes es la matemática detrás de cada plan IP, regla de cortafuegos y tabla de enrutamiento. Parece intimidante hasta que ves que es solo contar en potencias de dos, y entonces se convierte en uno de los puntos más rápidos de ganar en un examen.',
      'Esta lección cubre prefijos y máscaras CIDR, contar hosts, encontrar las direcciones de red y de difusión, rangos privados y especiales, NAT y los fundamentos de IPv6 que todo administrador necesita.',
    ],
    learn: [
      {
        heading: 'CIDR, máscaras y conteo de hosts',
        body: [
          'Una dirección IPv4 tiene 32 bits. El prefijo CIDR dice cuántos bits iniciales son la parte de red: en /24 los primeros 24 bits son red y los 8 restantes son host. La máscara de subred escribe lo mismo en decimal con puntos: /24 es 255.255.255.0, y /27 es 255.255.255.224, porque el último octeto es 11100000.',
          'Hosts utilizables = 2^(bits de host) − 2, ya que la primera dirección es la de red y la última la de difusión. Un /24 tiene 8 bits de host: 256 − 2 = 254. Un /26 tiene 6: 64 − 2 = 62. Un /30 tiene 2: 4 − 2 = 2, el tamaño clásico para enlaces punto a punto (la RFC 3021 también permite /31 ahí).',
        ],
      },
      {
        heading: 'Direcciones de red y de difusión: el método del tamaño de bloque',
        body: [
          'El tamaño de bloque es 256 menos el octeto interesante de la máscara. Para /26 la máscara termina en 192, así que los bloques miden 256 − 192 = 64 direcciones: .0, .64, .128, .192.',
          'Para ubicar 192.168.10.64/26, encuentra el bloque en el que cae: de .64 a .127. Así que la dirección de red es 192.168.10.64, la de difusión es 192.168.10.127 y los hosts van de .65 a .126.',
        ],
      },
      {
        heading: 'Direcciones privadas, especiales y traducidas',
        body: [
          'La RFC 1918 reserva tres rangos privados que no se enrutan en internet: 10.0.0.0/8, 172.16.0.0/12 (de 172.16.0.0 a 172.31.255.255) y 192.168.0.0/16.',
          '127.0.0.1 es la dirección de bucle local (loopback) IPv4. Un host que muestra 169.254.x.x se ha dado a sí mismo una dirección APIPA porque DHCP falló: revisa el servidor DHCP, el agotamiento del ámbito, el cableado o el VLAN.',
          'NAT traduce direcciones privadas a una pública en el borde; PAT (traducción de direcciones por puerto) permite que muchos hosts compartan una sola IP pública siguiendo los puertos de origen. NAT oculta direcciones, pero no es por sí solo un control de seguridad.',
        ],
      },
      {
        heading: 'Fundamentos de IPv6',
        body: [
          'Las direcciones IPv6 tienen 128 bits, escritos como ocho grupos de cuatro dígitos hexadecimales. Los ceros iniciales de un grupo pueden omitirse, y una serie de grupos todos en cero puede reemplazarse con `::`. El bucle local es `::1`.',
          'Cada interfaz IPv6 tiene automáticamente una dirección local al enlace (link-local) en `fe80::/10`, que nunca se enruta. SLAAC (autoconfiguración de dirección sin estado) permite que un host construya su propia dirección global a partir de los anuncios del router; DHCPv6 es la alternativa con estado.',
        ],
      },
    ],
    examples: [
      {
        title: 'Ejemplo resuelto: 192.168.10.64/26',
        code: [
          'Prefijo       /26  -> 26 bits de red, 6 bits de host',
          'Máscara       255.255.255.192',
          'Tamaño bloque 256 - 192 = 64   -> bloques .0 .64 .128 .192',
          'Red           192.168.10.64',
          'Primer host   192.168.10.65',
          'Último host   192.168.10.126',
          'Difusión      192.168.10.127',
          'Utilizables   2^6 - 2 = 62 hosts',
        ].join('\n'),
        explanation: 'Los mismos cuatro pasos funcionan para cualquier prefijo: bits de host, tamaño de bloque, encontrar el bloque, y luego primero, último y difusión.',
      },
      {
        title: 'Revisa el direccionamiento de un host',
        code: [
          'ipconfig /all          # Windows: dirección, máscara, puerta de enlace, DNS, servidor DHCP',
          'ip addr                # Linux: direcciones por interfaz (IPv4 e IPv6)',
          'ip route               # Linux: tabla de enrutamiento y puerta de enlace predeterminada',
        ].join('\n'),
        explanation: 'Una dirección 169.254 o una puerta de enlace predeterminada ausente aquí suele significar que DHCP nunca respondió.',
      },
    ],
    cheatSheet: [
      ['Hosts utilizables', '2^(bits de host) − 2'],
      ['/24 · /26 · /30', '254 · 62 · 2 hosts'],
      ['Máscara /27', '255.255.255.224'],
      ['Tamaño de bloque', '256 − octeto interesante de la máscara'],
      ['RFC 1918', '10/8, 172.16/12, 192.168/16'],
      ['169.254.x.x', 'APIPA: DHCP falló'],
      ['127.0.0.1 / ::1', 'Bucle local IPv4 / IPv6'],
      ['Longitud IPv6', '128 bits (IPv4: 32)'],
      ['fe80::/10', 'Local al enlace IPv6'],
      ['SLAAC', 'Autoconfiguración IPv6 desde anuncios del router'],
      ['PAT', 'Muchos hosts privados comparten una IP pública por puertos'],
    ],
    further_reading: [
      { title: 'RFC 4632: Classless Inter-domain Routing (CIDR)', url: 'https://www.rfc-editor.org/info/rfc4632/' },
      { title: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification', url: 'https://www.rfc-editor.org/info/rfc8200/' },
      { title: 'IANA — IPv4 Address Space Registry', url: 'https://www.iana.org/assignments/ipv4-address-space/ipv4-address-space.xhtml' },
    ],
  },
  'net-services-wireless': {
    overview: [
      'Los usuarios nunca ven el DNS ni el DHCP hasta que se rompen, y entonces nada funciona. Lo inalámbrico es ahora la forma predeterminada en que la mayoría de los dispositivos se conectan. Juntos, estos servicios deciden si la gente puede entrar a la red y encontrar algo una vez dentro.',
      'Esta lección cubre los tipos de registro DNS, cómo DHCP entrega direcciones (y las retransmite entre subredes), estándares y canales Wi-Fi, y asegurar lo inalámbrico con WPA3 y 802.1X.',
    ],
    learn: [
      {
        heading: 'Registros DNS',
        body: [
          'El DNS traduce nombres a direcciones, pero «traduce» cubre varios trabajos distintos: búsquedas directas, alias, enrutamiento de correo, búsquedas inversas y texto de políticas. Cada trabajo tiene su propio tipo de registro, y el examen espera que los asocies sin dudar.',
          { stack: {
            title: 'Tipos de registro DNS',
            items: [
              { badge: 'A', name: 'A — Address', tag: 'directo', tone: 2, does: 'Asocia un nombre de host con su dirección IPv4. El registro de trabajo: cuando escribes un nombre en un navegador, esto es lo que suele volver.', examples: 'El tipo de registro más consultado' },
              { badge: 'AAAA', name: 'AAAA — IPv6 Address', tag: 'directo', tone: 2, does: 'Asocia un nombre de host con su dirección IPv6. Cuatro A porque una dirección IPv6 tiene 128 bits: cuatro veces los 32 bits de IPv4.', examples: 'Dirección de 128 bits, cuatro A' },
              { badge: 'CNAME', name: 'CNAME — Canonical Name', tag: 'alias', tone: 3, does: 'Hace que un nombre sea un alias que apunta a otro nombre, que luego se resuelve por su propio registro A o AAAA. Un CNAME no puede estar en el ápice de la zona (example.com mismo): por eso muchos proveedores ofrecen un tipo de registro ALIAS.', examples: 'Nunca en el ápice' },
              { badge: 'MX', name: 'MX — Mail Exchange', tag: 'correo', tone: 6, does: 'Nombra los servidores que aceptan correo para un dominio. Cada registro MX lleva un valor de preferencia, y el menor es el preferido: el correo prueba primero el menor y sigue bajando la lista.', examples: 'Gana la preferencia menor' },
              { badge: 'PTR', name: 'PTR — Pointer', tag: 'inverso', tone: 1, does: 'Búsqueda inversa: asocia una dirección IP con un nombre. Los registros PTR viven en las zonas especiales in-addr.arpa (IPv4) e ip6.arpa, y los servidores de correo los revisan para combatir el spam.', examples: 'IP a nombre, in-addr.arpa' },
              { badge: 'TXT', name: 'TXT — Text', tag: 'política', tone: 5, does: 'Guarda texto libre. La seguridad del correo vive aquí: las políticas SPF, DKIM y DMARC son todas registros TXT, igual que las cadenas de verificación de dominio que los servicios te piden publicar.', examples: 'SPF, DKIM y DMARC viven aquí' },
            ],
          } },
        ],
      },
      {
        heading: 'DHCP',
        body: [
          'Un cliente obtiene su dirección mediante cuatro mensajes, recordados como DORA: Discover, Offer, Request, Acknowledge. Discover y Request son difusiones del cliente, porque aún no tiene dirección.',
          'Los routers no reenvían difusiones, así que un servidor DHCP central que sirve muchas subredes necesita un retransmisor DHCP (llamado IP helper en Cisco) en la interfaz del router de cada subred. El retransmisor reenvía las difusiones al servidor como unicast.',
        ],
      },
      {
        heading: 'Estándares y canales Wi-Fi',
        body: [
          'Las enmiendas 802.11 llegaron más o menos una época a la vez, cada una intercambiando banda, velocidad o ingenio por el siguiente salto. La Wi-Fi Alliance después las numeró retroactivamente: 802.11n se convirtió en Wi-Fi 4, y todo lo posterior sigue la misma cuenta, que es lo que el examen usa ahora.',
          { stack: {
            title: 'Estándares Wi-Fi',
            items: [
              { badge: 'a', name: '802.11a', tag: '5 GHz · 54 Mbps', tone: 1, does: 'El primer estándar de 5 GHz (1999), usando OFDM. Rápido para su época pero nunca adoptado ampliamente: las radios de 5 GHz tempranas eran caras, y 802.11b ganó el mercado en su lugar.', examples: '«a» de arriba: la banda por encima de 2,4 GHz' },
              { badge: 'b', name: '802.11b', tag: '2,4 GHz · 11 Mbps', tone: 2, does: 'El Wi-Fi masivo original (1999): 2,4 GHz, 11 Mbps, DSSS. El mayor alcance de los estándares heredados, pero comparte 2,4 GHz con microondas, Bluetooth y teléfonos inalámbricos, así que la interferencia es un modo de vida.', examples: 'b = básico: el sótano de 11 Mbps' },
              { badge: 'g', name: '802.11g', tag: '2,4 GHz · 54 Mbps', tone: 3, does: 'Trajo velocidades OFDM de 54 Mbps a la banda de 2,4 GHz (2003). Compatible hacia atrás con 802.11b, pero un cliente b en la red obliga a mecanismos de protección que ralentizan toda la celda, así que las redes mixtas funcionan muy por debajo de las velocidades solo-g.', examples: 'Velocidad g, banda b; los clientes b la frenan' },
              { badge: 'n', name: '802.11n — Wi-Fi 4', tag: '2,4/5 GHz · ~600 Mbps', tone: 4, does: 'El primer estándar MIMO (2009): múltiples antenas y flujos espaciales, unión de canales de 40 MHz y operación en ambas bandas. La agregación de tramas redujo la sobrecarga. Techo teórico alrededor de 600 Mbps con cuatro flujos.', examples: 'n = nuevas antenas: primer MIMO' },
              { badge: 'ac', name: '802.11ac — Wi-Fi 5', tag: '5 GHz · ~6,9 Gbps', tone: 5, does: 'Solo 5 GHz (2013), con canales más anchos de 80 y 160 MHz, modulación 256-QAM más densa, formación de haz (beamforming) y MU-MIMO descendente: un punto de acceso hablando con varios clientes a la vez en lugar de por turnos.', examples: 'Solo 5 GHz: al examen le encanta eso' },
              { badge: 'ax', name: '802.11ax — Wi-Fi 6', tag: '2,4/5 GHz · ~9,6 Gbps', tone: 6, does: 'Eficiencia sobre velocidad bruta (2019). OFDMA divide un canal en unidades de recurso para que muchos clientes compartan una transmisión: compartir coche en lugar de un coche por carril. Añade MU-MIMO ascendente, coloración BSS para ignorar redes vecinas, 1024-QAM y tiempo de despertar objetivo para la batería del IoT. Wi-Fi 6E es el mismo estándar extendido a la limpia banda de 6 GHz.', examples: '6E = banda de 6 GHz' },
              { badge: 'be', name: '802.11be — Wi-Fi 7', tag: '2,4/5/6 GHz · ~46 Gbps', tone: 7, does: 'Operación multienlace (2024): un cliente se conecta en 2,4, 5 y 6 GHz simultáneamente para rendimiento y resiliencia. Añade canales de 320 MHz y 4096-QAM, empujando el techo teórico cerca de 46 Gbps.', examples: 'MLO: tres bandas a la vez' },
            ],
          } },
          'En la banda de 2,4 GHz solo los canales 1, 6 y 11 no se solapan (en EE. UU.), así que planifica los puntos de acceso en esos tres para evitar interferencia cocanal y de canal adyacente.',
          'El SSID es simplemente el nombre de la red. Ocultarlo no es un control de seguridad: el nombre sigue apareciendo en los sondeos de los clientes.',
        ],
      },
      {
        heading: 'El punto de acceso',
        body: [
          'Un punto de acceso es una radio con un puerto Ethernet: puentea los clientes Wi-Fi hacia la LAN cableada. La unidad empresarial del plano siguiente es un disco de montaje en techo, de 220 mm de diámetro, con módulos de radio separados para 2,4 GHz y 5/6 GHz y una matriz de antenas MIMO 4×4: cuatro flujos espaciales en cada banda, radiando en todas direcciones (360°). Una CPU ejecuta el controlador Wi-Fi, y un solo cable lleva datos y energía: 2,5 GbE con PoE (802.3af/at).',
          'El anillo de luz LED es el estado de un vistazo: azul fijo mientras arranca, verde fijo cuando está operativo, amarillo parpadeante mientras se aprovisiona, rojo fijo ante error o falla. La ubicación es la mitad del trabajo: montado alto y centrado en un techo, una unidad cubre 200–350 m² y 256 o más usuarios concurrentes; un estudio de cobertura gana a adivinar.',
          'En una empresa los puntos de acceso se administran, no se configuran uno por uno: un controlador (o una consola en la nube) empuja los SSID, canales y firmware a cada unidad, y cada unidad impone WPA3 y 802.1X como describe la lección. Por eso el punto de acceso es el autenticador en 802.1X: es la puerta que cada cliente inalámbrico debe pasar.',
        ],
      },
      {
        heading: 'Asegurar lo inalámbrico',
        body: [
          'Usa WPA3 hoy. WPA3-Personal reemplaza el saludo de clave precompartida con SAE, que resiste la adivinación de contraseñas fuera de línea; WPA3-Enterprise autentica a cada usuario con 802.1X. WEP y el WPA original están rotos.',
          '802.1X es control de acceso a la red basado en puertos, usado en puertos de switch cableados igual que en Wi-Fi. Tiene tres roles: el suplicante (el cliente), el autenticador (el switch o punto de acceso) y el servidor de autenticación (normalmente RADIUS). Ningún tráfico pasa hasta que el servidor aprueba al cliente.',
        ],
      },
    ],
    examples: [
      {
        title: 'Consulta registros directamente',
        code: [
          'nslookup -type=MX example.com',
          'dig example.com AAAA +short',
          'dig -x 8.8.8.8 +short          # búsqueda inversa (PTR)',
          'dig example.com TXT +short     # registros SPF / verificación',
        ].join('\n'),
        explanation: 'Consultar un tipo de registro directamente muestra exactamente lo que devuelve el DNS, saltando las cachés de las aplicaciones.',
      },
      {
        title: 'Retransmisor DHCP en una interfaz de router (Cisco IOS)',
        code: ['interface Vlan20', ' ip address 10.20.0.1 255.255.255.0', ' ip helper-address 10.0.0.10'].join('\n'),
        explanation: 'Los clientes en el VLAN 20 difunden Discover; el router lo reenvía al servidor DHCP en 10.0.0.10.',
      },
    ],
    cheatSheet: [
      ['A / AAAA', 'Nombre → IPv4 / IPv6'],
      ['CNAME', 'Alias a otro nombre (no en el ápice)'],
      ['MX', 'Servidores de correo; gana la preferencia menor'],
      ['PTR', 'Búsqueda inversa, IP → nombre'],
      ['TXT', 'SPF, DKIM, DMARC, verificación'],
      ['DORA', 'Discover, Offer, Request, Acknowledge'],
      ['Retransmisor DHCP / IP helper', 'Reenvía difusiones DHCP entre subredes'],
      ['802.11a / b / g', '5 GHz 54 Mbps / 2,4 GHz 11 Mbps / 2,4 GHz 54 Mbps'],
      ['802.11n (Wi-Fi 4)', 'Primer MIMO, doble banda, ~600 Mbps'],
      ['802.11ac (Wi-Fi 5)', 'Solo 5 GHz, MU-MIMO descendente, ~6,9 Gbps'],
      ['802.11ax / be', 'Wi-Fi 6 / Wi-Fi 7 (6E añade 6 GHz)'],
      ['1, 6, 11', 'Canales de 2,4 GHz sin solapamiento (EE. UU.)'],
      ['WPA3 (SAE)', 'Seguridad Wi-Fi actual; WEP/WPA rotos'],
      ['802.1X', 'Suplicante, autenticador, servidor RADIUS'],
      ['Punto de acceso', 'Puentea los clientes Wi-Fi hacia la LAN cableada.'],
      ['MIMO 4×4', 'Cuatro flujos espaciales en cada banda.'],
      ['PoE', 'Energía y datos por un solo cable Ethernet.'],
      ['Anillo LED', 'Azul arrancando, verde operativo, amarillo aprovisionando, rojo falla.'],
    ],
    further_reading: [
      { title: 'RFC 1035: Domain Names — Implementation and Specification', url: 'https://www.rfc-editor.org/info/rfc1035/' },
      { title: 'RFC 2131: Dynamic Host Configuration Protocol', url: 'https://www.rfc-editor.org/info/rfc2131/' },
      { title: 'IEEE 802.11 Wireless LAN Working Group', url: 'https://www.ieee802.org/11/' },
    ],
  },
  'net-troubleshoot': {
    overview: [
      'Diagnosticar es la habilidad por la que los empleadores realmente pagan, y es una cuarta parte del examen Network+. Un método constante te impide cambiar tres cosas a la vez y nunca aprender cuál lo arregló.',
      'Esta lección cubre la metodología de siete pasos de CompTIA, las herramientas de línea de comandos para cada capa y cómo leer los síntomas clásicos hasta sus causas probables.',
    ],
    learn: [
      {
        heading: 'El método de siete pasos',
        body: [
          'La metodología de diagnóstico de CompTIA corre en siete pasos. Trabájalos en orden: saltar directo a una reparación es como las interrupciones se alargan.',
          { stack: {
            title: 'La metodología de diagnóstico de CompTIA',
            items: [
              { badge: '1', name: 'Identificar el problema', does: 'Reunir información, preguntar a los usuarios, identificar síntomas, determinar qué cambió recientemente y duplicar el problema si puedes.' },
              { badge: '2', name: 'Establecer una teoría', does: 'Establecer una teoría de causa probable, cuestionando lo obvio.' },
              { badge: '3', name: 'Probar la teoría', does: 'Determinar la causa; si la teoría falla, establecer una nueva o escalar.' },
              { badge: '4', name: 'Plan de acción', does: 'Establecer un plan para resolver el problema e identificar sus efectos potenciales.' },
              { badge: '5', name: 'Implementar', does: 'Implementar la solución, o escalar.' },
              { badge: '6', name: 'Verificar', does: 'Verificar la funcionalidad completa del sistema y, si aplica, implementar medidas preventivas.' },
              { badge: '7', name: 'Documentar', does: 'Documentar hallazgos, acciones, resultados y lecciones aprendidas.' },
            ],
          } },
        ],
      },
      {
        heading: 'Herramientas, capa por capa',
        body: [
          '`ipconfig /all` (Windows) o `ip addr` (Linux) muestra el direccionamiento de un host, su puerta de enlace y sus servidores DNS. `ping` prueba la alcanzabilidad, y `traceroute` (`tracert` en Windows) muestra cada salto de router enviando paquetes con valores TTL crecientes y recogiendo las respuestas ICMP Time Exceeded.',
          '`nslookup` o el más rico `dig` consultan el DNS directamente. `netstat` (o `ss` en Linux) lista conexiones y puertos en escucha; `netstat -ano` en Windows añade el PID del proceso dueño. `arp -a` muestra la tabla local IP-a-MAC, útil para detectar IP duplicadas o suplantación ARP.',
          'Wireshark (o `tcpdump` en la línea de comandos) captura paquetes para análisis profundo. Filtros de visualización como `tcp.port == 443` o `ip.addr == 10.0.0.5` reducen una captura a lo que importa.',
        ],
      },
      {
        heading: 'Leer los síntomas',
        body: [
          'Los usuarios pueden llegar a direcciones IP pero no a nombres: un problema de DNS. Revisa la configuración del servidor DNS y luego prueba con `nslookup`. Un enlace con muchos errores CRC: un problema de capa física como un cable malo, interferencia o incompatibilidad de dúplex, así que empieza en la capa 1.',
          'Dos hosts con la misma IP dan conectividad intermitente y advertencias de conflicto de IP: revisa los ámbitos DHCP y las asignaciones estáticas, y compara la salida de `arp -a`.',
        ],
      },
      {
        heading: 'Documentar sobre la marcha',
        body: [
          'El último paso del método, documentar hallazgos, acciones y resultados, es el que más se salta y el que más rinde. Una buena nota de ticket registra el síntoma en palabras del usuario, qué probaste y qué mostró cada prueba, el cambio que hiciste y cómo confirmaste la reparación. Cuando la misma falla vuelve el mes próximo, esa nota convierte una hora de redescubrimiento en cinco minutos.',
          'La documentación también te protege durante la reparación. Antes de cambiar una configuración, guarda la actual (copia la running-config, exporta la política del cortafuegos) para poder revertir. Cambia una cosa a la vez y vuelve a probar tras cada cambio; si cambias tres ajustes a la vez y el problema desaparece, no sabes cuál lo arregló, ni si los otros dos rompieron otra cosa.',
        ],
      },
    ],
    examples: [
      {
        title: 'Una comprobación de abajo arriba desde un cliente Windows',
        code: [
          'ipconfig /all              # 1. ¿dirección, máscara, puerta de enlace y DNS válidos?',
          'ping 10.0.0.1              # 2. ¿puedo llegar a mi puerta de enlace predeterminada?',
          'ping 8.8.8.8               # 3. ¿puedo llegar a internet por IP?',
          'nslookup example.com       # 4. ¿funciona la resolución de nombres?',
          'tracert example.com        # 5. ¿dónde se detiene a lo largo del camino?',
        ].join('\n'),
        explanation: 'Cada paso descarta una capa. Si el paso 3 funciona y el 4 falla, encontraste un problema de DNS en menos de un minuto.',
      },
      {
        title: 'Captura solo el tráfico que te importa',
        code: [
          'tcpdump -i eth0 -n host 10.0.0.5 and port 443 -w web.pcap',
          '',
          '# luego en Wireshark, filtros de visualización como:',
          'ip.addr == 10.0.0.5 && tcp.flags.reset == 1',
        ].join('\n'),
        explanation: 'Captura de forma estrecha y luego filtra: una ráfaga de resets TCP apunta a un cortafuegos o a una aplicación que rechaza conexiones.',
      },
    ],
    cheatSheet: [
      ['1. Identificar', 'Reunir información, preguntar a los usuarios, ¿qué cambió?'],
      ['2. Teorizar', 'Causa probable; cuestionar lo obvio'],
      ['3. Probar', 'Confirmar la causa, o nueva teoría / escalar'],
      ['4–5. Planificar, implementar', 'Considerar efectos; reparar o escalar'],
      ['6. Verificar', 'Funcionalidad completa; medidas preventivas'],
      ['7. Documentar', 'Hallazgos, acciones, resultados, lecciones'],
      ['traceroute / tracert', 'Saltos por expiración del TTL'],
      ['nslookup / dig', 'Consultar el DNS directamente'],
      ['netstat -ano / ss', 'Conexiones, puertos, PID'],
      ['arp -a', 'Tabla IP → MAC: duplicados, suplantación'],
      ['Errores CRC altos', 'Capa 1: cable, interferencia, dúplex'],
      ['Las IP funcionan, los nombres no', 'DNS'],
    ],
    further_reading: [
      { title: 'CompTIA Network+ Certification', url: 'https://www.comptia.org/en-us/certifications/network/' },
      { title: 'Wireshark documentation', url: 'https://www.wireshark.org/docs/' },
      { title: 'RFC 792: Internet Control Message Protocol', url: 'https://www.rfc-editor.org/info/rfc792/' },
    ],
  },
  'net-ops': {
    overview: [
      'Una red que funciona hoy igual tiene que ser vigilada, documentada, cambiada con seguridad y recuperada cuando algo falla. La operación es lo que la mantiene así, y es donde la mayoría de las interrupciones reales se previenen o se causan.',
      'Esta lección cubre la supervisión (SNMPv3, NetFlow, líneas base), alta disponibilidad, objetivos y sitios de recuperación ante desastres, métricas de confiabilidad, energía, gestión de cambios, SD-WAN e infraestructura como código.',
    ],
    learn: [
      {
        heading: 'Supervisión',
        body: [
          'SNMP consulta dispositivos por contadores como tráfico de interfaz, errores y CPU. Las versiones 1 y 2c se autentican con cadenas de comunidad en texto claro; SNMPv3 añade autenticación y cifrado, así que úsalo. NetFlow (e IPFIX o sFlow) registra metadatos de tráfico: quién habló con quién, en qué puertos y cuánto. Eso es ideal para planificar capacidad y detectar exfiltración de datos.',
          'Una línea base (baseline) es un registro del rendimiento normal. No puedes reconocer una anomalía, ni probar una mejora, sin saber cómo se ve lo normal.',
        ],
      },
      {
        heading: 'Alta disponibilidad y energía',
        body: [
          'En un par activo-activo ambos nodos sirven tráfico; en activo-pasivo uno espera hasta que el otro falla. Activo-activo necesita planificación de capacidad, porque un solo nodo sobreviviente debe cargar toda la carga. MTBF (tiempo medio entre fallas) describe qué tan confiable es un componente; MTTR (tiempo medio de reparación) describe qué tan rápido te recuperas.',
          'Un UPS proporciona energía de batería a corto plazo y energía limpia, cubriendo la brecha hasta que un generador asume las interrupciones largas.',
        ],
      },
      {
        heading: 'Energía: el UPS y el generador',
        body: [
          'Un UPS es una batería con un trabajo: proporciona energía de batería a corto plazo y energía limpia, cubriendo la brecha hasta que un generador asume las interrupciones largas. La unidad de rack del plano siguiente es un dispositivo 2U de 1.500–3.000 VA con ocho tomas IEC C13 y una autonomía de 10–120 minutos al 50 % de carga, según el modelo, y esa autonomía es para un apagado ordenado, no para trabajar durante la interrupción.',
          '«Energía limpia» es la mitad que la gente olvida: el UPS acondiciona la red eléctrica, suavizando caídas y bajones de voltaje, y cambia a batería al instante ante un apagón, para que los servidores nunca vean la brecha. Cuando la batería se agota, señala a los servidores (SNMP, web o SSH) que se apaguen limpiamente —hosts de virtualización, máquinas virtuales, controladores de dominio— en lugar de caerse a mitad de una escritura. Esa es la diferencia entre una interrupción y corrupción de datos.',
          'Los módulos de batería son intercambiables en caliente —plomo-ácido sellado (VRLA) o ion de litio (LiFePO4), 12 V por módulo—, así que una batería muerta se reemplaza sin bajar el UPS. La pantalla LCD frontal muestra estado, carga y batería de un vistazo (el ejemplo lee 32 % de carga, 58 minutos de autonomía), y el puerto EPO —apagado de emergencia— corta la energía a todo en una acción, ante un incendio o una inundación. El generador es el juego largo: funciona por horas, pero tarda en arrancar y estabilizarse, y los minutos que necesita son exactamente la brecha que el UPS cubre.',
        ],
      },
      {
        heading: 'Objetivos y sitios de recuperación ante desastres',
        body: [
          'RPO (objetivo de punto de recuperación) es la pérdida máxima aceptable de datos, medida en tiempo: un RPO de una hora significa respaldar o replicar al menos cada hora. RTO (objetivo de tiempo de recuperación) es el tiempo máximo aceptable para restaurar el servicio.',
          'El RTO impulsa el sitio de recuperación. Un sitio caliente (hot site) está totalmente equipado con datos actuales y puede asumir casi de inmediato. Un sitio tibio (warm site) tiene hardware pero no datos actuales. Un sitio frío (cold site) ofrece solo espacio y energía, así que es el más barato y el más lento.',
        ],
      },
      {
        heading: 'Cambio, automatización y SD-WAN',
        body: [
          'La mayoría de las interrupciones siguen a un cambio. La gestión de configuración y de cambios controla y documenta los cambios: revisar, programar, probar y siempre tener un plan de reversión.',
          'La infraestructura como código define la configuración de red en archivos con control de versiones, desplegados con herramientas como Ansible o Terraform mediante pipelines, para que cada cambio sea repetible y revisable. SD-WAN es una WAN definida por software que dirige el tráfico entre enlaces de banda ancha, LTE y MPLS por política y calidad de enlace en vivo, gestionada centralmente.',
        ],
      },
    ],
    examples: [
      {
        title: 'Encuentra dónde se detiene el tráfico',
        code: '$ traceroute -n 8.8.8.8\n 1  192.168.1.1   1.1 ms\n 2  10.20.0.1     8.4 ms\n 3  * * *\n 4  * * *\n$ mtr -rwc 50 8.8.8.8      # pérdida por salto en 50 sondas',
        explanation: 'Los tiempos agotados en un salto que continúan en adelante suelen ser solo limitación de velocidad ICMP; la pérdida que persiste hasta el destino apunta a un problema real en ese salto o después.',
      },
    ],
    cheatSheet: [
      ['SNMPv3', 'Añade autenticación y cifrado (v1/v2c en texto claro)'],
      ['NetFlow', 'Metadatos de flujo: quién, dónde, cuánto'],
      ['Línea base', 'Rendimiento normal con el que comparar'],
      ['RPO', 'Pérdida máxima de datos, en tiempo'],
      ['RTO', 'Tiempo máximo para restaurar el servicio'],
      ['Sitio caliente / tibio / frío', 'Listo ahora / solo hardware / espacio y energía'],
      ['MTBF / MTTR', 'Tiempo entre fallas / tiempo de reparación'],
      ['Activo-activo frente a pasivo', 'Ambos sirven frente a uno en espera'],
      ['UPS frente a generador', 'Cubrir la brecha frente a interrupciones largas'],
      ['Autonomía del UPS', '10–120 min al 50 % de carga: tiempo para apagar limpiamente.'],
      ['EPO', 'Apagado de emergencia: corta todo en una acción.'],
      ['Gestión de cambios', 'Revisar, programar, plan de reversión'],
      ['SD-WAN', 'Dirección por política sobre enlaces mixtos'],
    ],
    further_reading: [
      { title: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/final' },
      { title: 'RFC 3411: An Architecture for Describing SNMP Management Frameworks', url: 'https://www.rfc-editor.org/info/rfc3411/' },
      { title: 'Prometheus documentation', url: 'https://prometheus.io/docs/introduction/overview/' },
    ],
  },
  'net-security': {
    overview: [
      'Los atacantes que entran a una red, incluso como invitados, a menudo empiezan en la capa 2, donde muchos switches confían por defecto. Una buena seguridad de red elimina esa confianza, segmenta lo que queda y solo permite el tráfico necesario.',
      'Esta lección cubre los ataques clásicos de capa 2 y sus defensas en el switch, el salto de VLAN, los gemelos malvados (evil twins), la segmentación con una subred filtrada, las ACL y el privilegio mínimo, las VPN, el DDoS y el control de acceso a la red.',
    ],
    learn: [
      {
        heading: 'Ataques de capa 2 y defensas',
        body: [
          'La suplantación ARP (envenenamiento) envía respuestas ARP falsificadas para que la MAC del atacante se asocie, por ejemplo, con la IP de la puerta de enlace, convirtiéndolo en el intermediario. La inspección ARP dinámica (DAI) lo bloquea comprobando los mensajes ARP contra las asociaciones conocidas.',
          'Un servidor DHCP pirata entrega una puerta de enlace o un servidor DNS malicioso. La vigilancia DHCP (DHCP snooping) lo detiene marcando qué puertos pueden enviar ofertas DHCP (enlaces ascendentes confiables), y construye la tabla de asociaciones que usa DAI.',
          'La inundación MAC llena la tabla CAM de un switch con direcciones falsas para que vuelva a inundar tramas por todos los puertos como un hub. La seguridad de puertos limita la cantidad de direcciones MAC por puerto.',
        ],
      },
      {
        heading: 'Salto de VLAN y ataques inalámbricos',
        body: [
          'El salto de VLAN (VLAN hopping) llega a otro VLAN ya sea suplantando un switch (negociando un trunk con DTP) o con doble etiquetado (abusando del VLAN nativo). Defiéndete desactivando DTP, fijando los puertos de acceso y poniendo el VLAN nativo en un VLAN sin usar en ambos extremos de cada trunk.',
          'Un gemelo malvado (evil twin) es un punto de acceso pirata que suplanta un SSID legítimo. WPA3-Enterprise con validación de certificados en los clientes lo derrota, porque el AP falso no puede probar su identidad.',
          'Desactiva los puertos de switch sin usar y asígnalos a un VLAN «agujero negro» sin usar para que nadie pueda simplemente conectarse.',
        ],
      },
      {
        heading: 'Segmentación y filtrado',
        body: [
          'Una subred filtrada (DMZ) guarda los servicios expuestos al público, aislados de la LAN interna, con cortafuegos controlando el tráfico entre internet, la DMZ y el interior. Un servidor web comprometido no debería estar a un salto de la base de datos de cada cliente.',
          'Una lista de control de acceso (ACL) permite o deniega tráfico por dirección, puerto y protocolo. Las ACL se evalúan de arriba abajo, gana la primera coincidencia, y la mayoría termina con una denegación implícita. Aplica el privilegio mínimo: denegar por defecto y luego permitir explícitamente solo lo requerido.',
        ],
      },
      {
        heading: 'El cortafuegos de próxima generación',
        body: [
          'Un cortafuegos es un punto de filtrado entre zonas; un cortafuegos de próxima generación (NGFW) inspecciona mucho más allá de puertos y direcciones. Reconoce aplicaciones (control de aplicaciones), inspecciona el tráfico cifrado (inspección SSL) y ejecuta detección y prevención de intrusiones (IDS/IPS) alimentadas por inteligencia de amenazas, así que puede detener una descarga maliciosa dentro de una sesión HTTPS permitida, donde una regla por puerto la dejaría pasar. La unidad del plano siguiente es una caja 1U: dos puertos WAN y ocho LAN, dos puertos SFP+ de 10 GbE y un puerto de consola, impulsada por un procesador de seguridad dedicado con aceleración criptográfica por hardware (AES-NI), 32–128 GB de RAM ECC y dos SSD en RAID 1 que guardan el sistema operativo, los registros y la inteligencia de amenazas.',
          'Se sienta donde el tráfico cambia de confianza: en el perímetro entre internet, la subred filtrada y la LAN interna, y entre segmentos dentro de la red. La política decide qué cruza, NAT traduce las direcciones y cada conexión denegada se registra: esos registros son lo que el SOC lee cuando algo sale mal. Las fuentes de alimentación redundantes lo mantienen en pie, porque un cortafuegos muerto es una puerta cerrada o, peor, una abierta.',
        ],
      },
      {
        heading: 'Acceso remoto, DDoS y NAC',
        body: [
          'Una VPN de sitio a sitio conecta redes completas, comúnmente con IPsec; una VPN de cliente a sitio conecta usuarios remotos individuales, sobre TLS o IPsec.',
          'Un ataque DDoS abruma un objetivo con tráfico de muchas fuentes. Mitígalo aguas arriba con servicios de limpieza y CDN, más limitación de velocidad, porque un enlace que ya está lleno no puede defenderse en su extremo lejano.',
          'El control de acceso a la red (NAC) comprueba la identidad y la postura de un dispositivo (parcheado, cifrado, con EDR en ejecución) antes de conceder acceso; los dispositivos no conformes caen en un VLAN de cuarentena.',
        ],
      },
    ],
    architecture: {
      caption: 'Una subred filtrada: los servicios públicos se sientan entre dos puntos de filtrado, para que internet nunca llegue directamente a la LAN interna.',
      diagram: [
        'Internet',
        '   |',
        '[ Cortafuegos ]--- permitir 443 --->  DMZ: servidor web, proxy inverso, retransmisor de correo',
        '   |                                  |',
        '   |                 permitir solo app -> db:5432',
        '   |                                  v',
        'LAN interna: usuarios, bases de datos, controladores de dominio   (denegar entrante por defecto)',
      ].join('\n'),
    },
    examples: [
      {
        title: 'Endurece los puertos de acceso (Cisco IOS)',
        code: [
          'interface range GigabitEthernet0/1 - 20',
          ' switchport mode access',
          ' switchport nonegotiate                 # sin DTP',
          ' switchport port-security',
          ' switchport port-security maximum 2',
          ' switchport port-security violation restrict',
          '',
          'interface range GigabitEthernet0/21 - 24',
          ' switchport access vlan 999              # VLAN «agujero negro» sin usar',
          ' shutdown',
        ].join('\n'),
        explanation: 'Los puertos de acceso no pueden volverse trunks, cada uno permite como máximo dos MAC y los puertos sin usar están muertos.',
      },
      {
        title: 'Vigilancia DHCP e inspección ARP dinámica (Cisco IOS)',
        code: [
          'ip dhcp snooping',
          'ip dhcp snooping vlan 10',
          'ip arp inspection vlan 10',
          '',
          'interface GigabitEthernet0/48            # enlace ascendente al servidor DHCP real',
          ' ip dhcp snooping trust',
          ' ip arp inspection trust',
        ].join('\n'),
        explanation: 'Solo el enlace ascendente confiable puede enviar ofertas DHCP, y las respuestas ARP deben coincidir con las asociaciones de la vigilancia.',
      },
    ],
    cheatSheet: [
      ['Suplantación ARP', 'ARP falsificado → intermediario; detener con DAI'],
      ['DHCP pirata', 'Detener con vigilancia DHCP (puertos confiables)'],
      ['Inundación MAC', 'Desbordamiento CAM; detener con seguridad de puertos'],
      ['Salto de VLAN', 'Desactivar DTP, VLAN nativo sin usar, modo acceso'],
      ['Gemelo malvado', 'AP pirata; WPA3-Enterprise + validación de certificados'],
      ['Subred filtrada (DMZ)', 'Servicios públicos aislados de la LAN'],
      ['ACL', 'De arriba abajo, primera coincidencia, denegación implícita'],
      ['Privilegio mínimo', 'Denegar por defecto, permitir explícitamente'],
      ['VPN sitio a sitio frente a cliente', 'Redes frente a usuarios individuales'],
      ['NAC', 'Comprobación de identidad + postura, si no VLAN de cuarentena'],
      ['Puertos sin usar', 'Apagados, VLAN agujero negro'],
      ['NGFW', 'Cortafuegos + control de aplicaciones + IDS/IPS + inspección SSL.'],
      ['Inspección SSL', 'Descifra, inspecciona y vuelve a cifrar el tráfico TLS.'],
      ['IDS frente a IPS', 'Detecta (alerta) frente a previene (bloquea en línea).'],
    ],
    further_reading: [
      { title: 'NIST SP 800-41 Rev. 1: Guidelines on Firewalls and Firewall Policy', url: 'https://csrc.nist.gov/pubs/sp/800/41/r1/final' },
      { title: 'RFC 4301: Security Architecture for the Internet Protocol', url: 'https://www.rfc-editor.org/info/rfc4301/' },
      { title: 'NIST SP 800-97: Establishing Wireless Robust Security Networks', url: 'https://csrc.nist.gov/pubs/sp/800/97/final' },
    ],
  },
  'net-switch-route': {
    overview: [
      'Los switches mueven tramas dentro de una red; los routers mueven paquetes entre redes. Casi cada problema de conectividad que diagnosticarás se reduce a una de esas dos decisiones saliendo mal.',
      'Esta lección cubre cómo un switch aprende dónde están los dispositivos, cómo los VLAN dividen un switch en varias redes aisladas, cómo los trunks llevan esos VLAN entre switches y cómo los routers eligen un camino usando su tabla de enrutamiento.',
    ],
    learn: [
      {
        heading: 'Cómo un switch reenvía tramas',
        body: [
          'Un switch lee la dirección MAC de origen de cada trama que recibe y registra en qué puerto llegó en su tabla de direcciones MAC (la tabla CAM).',
          'Para reenviar, busca la MAC de destino. Dirección conocida: enviar por ese único puerto. Dirección desconocida o difusión (`ff:ff:ff:ff:ff:ff`): inundar todos los puertos del mismo VLAN excepto aquel por el que entró.',
        ],
      },
      {
        heading: 'VLAN y trunks',
        body: [
          'Un VLAN es un dominio de difusión separado sobre hardware compartido. Los hosts en el VLAN 10 no pueden llegar a los hosts en el VLAN 20 sin un router o switch de capa 3, que es lo que hace de los VLAN un control de segmentación.',
          'Un puerto de acceso pertenece a un VLAN y lleva tramas sin etiquetar. Un puerto trunk lleva muchos VLAN entre switches, añadiendo una etiqueta 802.1Q a cada trama para que el otro lado sepa a qué VLAN pertenece. Las tramas del VLAN nativo cruzan el trunk sin etiquetar.',
        ],
      },
      {
        heading: 'Protocolo Spanning Tree',
        body: [
          'Los enlaces redundantes entre switches crean bucles, y Ethernet no tiene TTL para matar una trama en bucle, así que una sola difusión puede multiplicarse hasta que la red se derrite (una tormenta de difusión).',
          'STP (802.1D; RSTP es 802.1w) elige un puente raíz y bloquea justo los puertos suficientes para dejar un camino sin bucles, desbloqueándolos automáticamente si el camino activo falla.',
        ],
      },
      {
        heading: 'Cómo un router elige un camino',
        body: [
          'Un router compara el destino de cada paquete con su tabla de enrutamiento y usa la coincidencia de prefijo más larga: una ruta `/24` gana a una `/16`, que gana a la ruta predeterminada `0.0.0.0/0`.',
          'Las rutas vienen de redes directamente conectadas, rutas estáticas que configuras o protocolos de enrutamiento dinámicos. Cuando varias fuentes ofrecen el mismo prefijo, gana la distancia administrativa más baja (conectada 0, estática 1, OSPF 110, RIP 120).',
          'OSPF es un protocolo de estado de enlace: cada router inunda sus enlaces, construye un mapa completo del área y ejecuta el algoritmo de camino más corto de Dijkstra, usando el costo (basado en el ancho de banda) como métrica. BGP es el protocolo de vector de camino que enruta entre organizaciones en internet.',
        ],
      },
      {
        heading: 'Leer la caja',
        body: [
          'El panel frontal te dice el estado del dispositivo de un vistazo. Los puertos RJ45 numerados llevan el tráfico, con LED de enlace y actividad por puerto; los puertos ascendentes SFP+ corren a 10 GbE entre switches. Un puerto de consola da acceso CLI fuera de banda —la vía de entrada cuando la red misma es el problema— y un puerto USB guarda una copia de la configuración. Los LED PWR, SYS y FAN están en verde fijo cuando todo está sano; ámbar en FAN significa falla de ventilador o sobrecalentamiento. Detrás del panel, un ASIC de conmutación hace el reenvío a velocidad de línea mientras una CPU de administración ejecuta la CLI, la interfaz web y SNMP, y la tabla MAC (32.000 entradas en el switch siguiente) es la memoria de cada dirección que ha aprendido.',
          'El router lleva la misma disposición con etiquetas distintas: dos puertos WAN miran a internet o a la siguiente red, cuatro puertos LAN miran hacia adentro, y un puerto de administración separado mantiene el tráfico de administración fuera del camino de datos. WAN frente a LAN es una decisión de cableado tanto como de configuración: conecta internet en un puerto LAN y las reglas de filtrado, NAT y enrutamiento se aplican todas al lado equivocado.',
        ],
      },
    ],
    architecture: {
      caption: 'Dos VLAN en dos switches, unidos por un trunk 802.1Q, con un router proporcionando enrutamiento entre VLAN.',
      diagram: [
        '                 [ Router R1 ]',
        '         Gi0/0.10 |       | Gi0/0.20      (subinterfaces router-on-a-stick)',
        '                  +---+---+',
        '                      | trunk 802.1Q (VLAN 10, 20)',
        '                 [ Switch SW1 ] ======= trunk ======= [ Switch SW2 ]',
        '                   |        |                            |        |',
        '              VLAN 10   VLAN 20                     VLAN 10   VLAN 20',
        '              PC-A      PC-B                        PC-C      PC-D',
        '',
        '  PC-A <-> PC-C : mismo VLAN, conmutado por el trunk (no se necesita router)',
        '  PC-A <-> PC-D : VLAN distintos, debe enrutarlo R1',
      ].join('\n'),
    },
    examples: [
      {
        title: 'Crea un VLAN y un puerto de acceso (Cisco IOS)',
        code: ['vlan 10', ' name USERS', 'interface GigabitEthernet0/5', ' switchport mode access', ' switchport access vlan 10'].join('\n'),
        explanation: 'El puerto ahora lleva tramas sin etiquetar solo para el VLAN 10.',
      },
      {
        title: 'Configura un trunk (Cisco IOS)',
        code: ['interface GigabitEthernet0/1', ' switchport mode trunk', ' switchport trunk allowed vlan 10,20'].join('\n'),
        explanation: 'Restringir los VLAN permitidos mantiene el tráfico de difusión innecesario (y la superficie de ataque) fuera del enlace.',
      },
      {
        title: 'Una ruta estática y una predeterminada (Cisco IOS)',
        code: ['ip route 10.20.0.0 255.255.0.0 192.168.1.2', 'ip route 0.0.0.0 0.0.0.0 203.0.113.1'].join('\n'),
        explanation: 'El tráfico para 10.20.0.0/16 va a 192.168.1.2; cualquier cosa sin coincidencia más específica sigue la ruta predeterminada.',
      },
      {
        title: 'Verifica lo que construiste',
        code: ['show vlan brief', 'show interfaces trunk', 'show ip route', 'show ip ospf neighbor'].join('\n'),
        explanation: 'Revisa la pertenencia a VLAN, qué VLAN lleva cada trunk, la tabla de enrutamiento y las adyacencias OSPF.',
      },
    ],
    cheatSheet: [
      ['Tabla CAM / MAC', 'Mapa del switch dirección MAC → puerto, aprendido de las direcciones de origen'],
      ['Puerto de acceso', 'Un VLAN, tramas sin etiquetar'],
      ['Puerto trunk', 'Muchos VLAN, tramas etiquetadas 802.1Q (VLAN nativo sin etiquetar)'],
      ['STP / RSTP', '802.1D / 802.1w: bloquea enlaces redundantes para evitar bucles'],
      ['Prefijo más largo', 'Gana la ruta coincidente más específica'],
      ['Distancia administrativa', 'Confianza en una fuente de ruta: conectada 0, estática 1, OSPF 110, RIP 120'],
      ['OSPF', 'IGP de estado de enlace, métrica de costo, SPF de Dijkstra, AD 110'],
      ['BGP', 'EGP de vector de camino que enruta entre sistemas autónomos'],
      ['Ruta predeterminada', '0.0.0.0/0, usada cuando nada más específico coincide'],
      ['Puerto de consola', 'Acceso CLI fuera de banda cuando la red está caída.'],
      ['SFP+', 'Puertos ascendentes de 10 GbE entre switches.'],
    ],
    further_reading: [
      { title: 'IEEE 802.1 Working Group', url: 'https://www.ieee802.org/1/' },
      { title: 'RFC 1812: Requirements for IP Version 4 Routers', url: 'https://www.rfc-editor.org/info/rfc1812/' },
      { title: 'FRRouting documentation', url: 'https://docs.frrouting.org/en/latest/' },
    ],
  },
};
