// Traducción al español neutro de las lecciones de Introducción a la
// tecnología de la información — fuente de autoría únicamente, leída
// por scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, igual que el inglés. Estructura
// estrictamente paralela a ../intro-it.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos y el código
// quedan en inglés; las etiquetas ilustrativas se traducen.

const code = (...lines) => lines.join('\n');

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  'it-what-is-it': {
    overview: [
      'La tecnología de la información es la disciplina de hacer que las computadoras, las redes y el software trabajen para las personas. Abarca todo, desde la laptop sobre tu escritorio hasta los servidores que responden tus búsquedas, y también a las personas que mantienen todo eso en funcionamiento.',
      'Este curso es la base de la ruta Fundamentos de TI. Responde las preguntas que se supone que todo profesional de TI conoce: qué es una computadora, cómo cuenta y almacena información, qué hace cada pieza en su interior y cómo trabajar con archivos y la línea de comandos.',
    ],
    learn: [
      {
        heading: 'Qué significa realmente «tecnología de la información»',
        body: [
          'La TI es el lado tecnológico del manejo de la información. Tiene cuatro partes que siempre aparecen juntas: el hardware (las máquinas físicas), el software (las instrucciones que se ejecutan en ellas), las redes (las conexiones entre máquinas) y los datos (la información misma). Cambia una y las demás lo sienten.',
          'La palabra «tecnología» es la pista: la TI no trata de la información en sí —eso es trabajo del negocio— sino de los sistemas que la almacenan, la mueven, la protegen y la ponen frente a las personas que la necesitan.',
        ],
      },
      {
        heading: 'Hardware, software y el ciclo que los conecta',
        body: [
          'Todo trabajo en una computadora sigue el mismo ciclo: entrada, proceso, salida, almacenamiento. Los datos llegan por un teclado, un mouse, un archivo o un sensor; la CPU los procesa; un resultado sale por una pantalla, una impresora o un altavoz; y el resultado se guarda si vale la pena conservarlo. El ciclo es el mismo si escribes un correo o entrenas un modelo.',
          'El software se divide en dos capas. El software de sistema —el sistema operativo— hace funcionar la máquina: gestiona el hardware, la memoria, los archivos y los programas. El software de aplicación —navegadores, editores, juegos— hace un trabajo concreto para una persona concreta, y siempre se ejecuta sobre el sistema operativo.',
        ],
      },
      {
        heading: 'Clientes, servidores y las personas que mantienen todo en marcha',
        body: [
          'La mayor parte de la computación actual es cliente-servidor. Un cliente pide un servicio; un servidor lo ofrece. Tu navegador es un cliente cuando pide una página a un servidor web, y un solo servidor puede responder a miles de clientes a la vez. Los servidores están hechos para ese trabajo: permanecen encendidos, tienen piezas redundantes y ejecutan sistemas operativos de servidor.',
          'El técnico de soporte de TI se sitúa entre los sistemas y las personas. El trabajo es sobre todo diagnóstico y comunicación: entender qué falla, encontrar la causa, repararlo y mostrar al usuario cómo evitarlo la próxima vez. Todos los demás cursos de esta ruta suponen que ya sabes pensar así.',
        ],
      },
    ],
    examples: [
      {
        title: 'Sigue una solicitud a través de la TI',
        code: 'Abres shop.example.com en una laptop\n Hardware    CPU, RAM y tarjeta Wi-Fi de la laptop\n Software    navegador sobre el sistema operativo\n Red         Wi-Fi -> router -> ISP -> internet (el DNS encuentra el servidor)\n Servidor    aplicación web y base de datos en un centro de datos o en la nube\n Seguridad   HTTPS cifra la página y tu contraseña\n Soporte     la mesa de ayuda restablece la contraseña que olvidaste',
        explanation: 'Cada rol de TI cuida un eslabón de esta cadena; un problema en cualquier punto rompe toda la experiencia.',
      },
    ],
    cheatSheet: [
      ['Hardware', 'Las piezas físicas de una computadora: CPU, RAM, disco, pantalla, teclado.'],
      ['Software', 'Las instrucciones que se ejecutan en el hardware: sistemas operativos y aplicaciones.'],
      ['Software de sistema', 'El software que hace funcionar la máquina misma, ante todo el sistema operativo.'],
      ['Aplicación', 'Software creado para una tarea concreta del usuario, como escribir o navegar.'],
      ['Datos', 'Hechos, números y texto en bruto, aún sin significado asociado.'],
      ['Información', 'Datos con significado y contexto, de modo que responden una pregunta.'],
      ['Red', 'Computadoras conectadas para compartir recursos y comunicarse.'],
      ['Cliente-servidor', 'Un cliente solicita un servicio; un servidor lo ofrece a muchos clientes.'],
    ],
    further_reading: [
      { title: 'CompTIA A+', url: 'https://www.comptia.org/certifications/a-plus' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
      { title: 'CISA — Cybersecurity Best Practices', url: 'https://www.cisa.gov/topics/cybersecurity-best-practices' },
    ],
  },
  'it-binary-basics': {
    overview: [
      'Una computadora está hecha de interruptores. Cada interruptor tiene dos estados confiables —apagado y encendido— y toda la máquina se forma combinando miles de millones de ellos. El binario es simplemente el sistema numérico que encaja con ese hardware: dos dígitos, 0 y 1, en lugar de los diez que usamos.',
      'El binario parece extraño al principio, pero es solo contar con otra base. Cuando sepas leer un número binario y convertirlo a decimal y hexadecimal, cada número que encuentres en TI —direcciones, tamaños, códigos de error— se volverá legible.',
    ],
    learn: [
      {
        heading: 'Bits, bytes y por qué bastan dos estados',
        body: [
          'Un bit es un dígito binario, 0 o 1: el estado de un solo interruptor. Ocho bits forman un byte, la unidad que las computadoras usan para un carácter, un valor de píxel o un paso de una medición. Un byte puede guardar 2^8 = 256 patrones distintos, los valores de 0 a 255.',
          'Dos estados bastan porque son confiables. Un interruptor claramente apagado o claramente encendido puede leerse correctamente miles de millones de veces por segundo. Cualquier cosa con más estados sería más lenta, más caliente y más propensa a errores; por eso toda computadora jamás construida cuenta en binario.',
        ],
      },
      {
        heading: 'Leer el binario como una recta numérica',
        body: [
          'Las posiciones binarias se duplican hacia la izquierda: 1, 2, 4, 8, 16, 32, y así sucesivamente. Para leer 1101, suma las posiciones que contienen un 1: 1 + 4 + 8 = 13. Para escribir 10 en binario, usa las posiciones que suman 10: 8 + 2, es decir, 1010. La misma habilidad lee cualquier número binario, por largo que sea.',
          'Los tamaños funcionan igual, en potencias de dos: 1 KB son 1.024 bytes, 1 MB son 1.024 KB y 1 GB son 1.024 MB. Los fabricantes de discos anuncian en potencias de diez, por eso un disco etiquetado «1 TB» muestra unos 931 GB en Windows: los mismos bytes, medidos con otra regla.',
        ],
      },
      {
        heading: 'Hexadecimal: la forma abreviada',
        body: [
          'Las cadenas binarias largas son difíciles de leer, así que la TI usa el hexadecimal: base 16, dígitos del 0 al 9 y luego de la A a la F. Un dígito hexadecimal equivale exactamente a cuatro bits, así que la conversión es una simple agrupación: 1101 0010 se convierte en D2, sin aritmética. El prefijo 0x marca un número como hexadecimal, así que 0x1F y 31 son el mismo valor escrito de dos maneras.',
          'Verás el hexadecimal en todas partes: direcciones de memoria, códigos de color, códigos de error y direcciones de red. Aprender a leerlo no es un truco de fiesta: es la forma de leer la salida de las herramientas que usarás a diario.',
        ],
      },
      {
        heading: 'Caracteres: ASCII y UTF-8',
        body: [
          'El texto también son números. ASCII es el estándar original: cada carácter recibe un número de 0 a 127 —A es 65, a es 97— y un byte guarda un carácter. Cubre el inglés y nada más, lo que estaba bien hasta que internet se volvió global.',
          'UTF-8 es el estándar que lo reemplazó. Los caracteres ingleses comunes siguen ocupando un byte, así que el texto ASCII es UTF-8 válido, pero las letras acentuadas, el árabe, el chino y los emoji ocupan de dos a cuatro bytes. Cada página web, cada API y cada formato de archivo moderno habla UTF-8.',
        ],
      },
    ],
    architecture: {
      caption: 'Leer el binario: cada posición se duplica. Suma las posiciones que contienen un 1.',
      diagram: code(
        '  valor de posición:  8   4   2   1',
        '  dígitos binarios:   1   1   0   1   =  8 + 4 + 1  =  13',
        '',
        '  un dígito hexadecimal = 4 bits:',
        '  1101 0010  ->  D    2   (0xD2 = 210)',
      ),
    },
    examples: [
      {
        title: 'De binario a decimal, paso a paso',
        code: code(
          '1101   ->  1×8 + 1×4 + 0×2 + 1×1  =  13',
          '1010   ->  1×8 + 0×4 + 1×2 + 0×1  =  10',
          '11111111  ->  128 + 64 + 32 + 16 + 8 + 4 + 2 + 1  =  255',
        ),
        explanation: 'Escribe los valores de posición sobre los dígitos, conserva las posiciones con un 1 y súmalas.',
      },
      {
        title: 'De decimal a hexadecimal, pasando por el binario',
        code: code(
          '255  ->  binario 1111 1111  ->  grupos 1111 1111  ->  F F  =  0xFF',
          '210  ->  binario 1101 0010  ->  grupos 1101 0010  ->  D 2  =  0xD2',
          '31   ->  binario 0001 1111  ->  grupos 0001 1111  ->  1 F  =  0x1F',
        ),
        explanation: 'Divide el binario en grupos de cuatro bits desde la derecha; cada grupo es un dígito hexadecimal.',
      },
    ],
    cheatSheet: [
      ['Bit', 'Un dígito binario, 0 o 1: la unidad de datos más pequeña.'],
      ['Byte', 'Ocho bits; guarda un carácter o un valor de 0 a 255.'],
      ['Nibble', 'Cuatro bits: exactamente un dígito hexadecimal.'],
      ['Binario', 'Base 2; las posiciones se duplican hacia la izquierda: 1, 2, 4, 8, 16…'],
      ['Hexadecimal', 'Base 16; dígitos 0–9, A–F. Un dígito por cada cuatro bits.'],
      ['ASCII', 'El estándar de caracteres original: números 0–127 para letras y símbolos.'],
      ['UTF-8', 'El estándar web para el texto; compatible con ASCII, cubre todos los sistemas de escritura.'],
      ['1 KB', '1.024 bytes. 1 MB = 1.024 KB; 1 GB = 1.024 MB.'],
    ],
    further_reading: [
      { title: 'Khan Academy — Bits, bytes and binary', url: 'https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015a7d:bits-bytes-and-binary' },
      { title: 'BBC Bitesize — Binary', url: 'https://www.bbc.co.uk/bitesize/guides/z6qqmsg/revision/1' },
      { title: 'Wikipedia — Byte', url: 'https://en.wikipedia.org/wiki/Byte' },
    ],
  },
  'it-hardware': {
    overview: [
      'Una computadora es un equipo de piezas, y cada pieza tiene un trabajo. La CPU piensa, la memoria guarda aquello en lo que se está trabajando, el almacenamiento conserva lo que debe sobrevivir a un apagado, y la placa base conecta todo para que los datos fluyan entre las piezas.',
      'Esta lección nombra las piezas dentro de una computadora de escritorio y explica qué hace realmente cada una: el vocabulario que necesitas antes de abrir una caja, leer una hoja de especificaciones o elegir una máquina para un trabajo.',
    ],
    learn: [
      {
        heading: 'La CPU: buscar, decodificar, ejecutar',
        body: [
          'La CPU ejecuta programas repitiendo un ciclo: busca una instrucción en la memoria, decodifica lo que significa, la ejecuta y pasa a la siguiente. Lo hace miles de millones de veces por segundo: la velocidad de reloj en gigahercios es cuántos ciclos ejecuta por segundo.',
          'La velocidad de reloj es solo parte del rendimiento. Un diseño de CPU más nuevo hace más trabajo por ciclo que uno antiguo a la misma velocidad, y una CPU con más núcleos puede hacer varias cosas genuinamente a la vez. Cuando compares procesadores, mira la generación, la cantidad de núcleos y la caché, no solo el número en GHz.',
        ],
      },
      {
        heading: 'Núcleos, relojes y caché',
        body: [
          'Un núcleo es una unidad de procesamiento independiente dentro del chip. Una CPU de cuatro núcleos son cuatro procesadores en un solo paquete, y el sistema operativo reparte los programas entre ellos. El multiprocesamiento es paralelismo real —dos núcleos, dos trabajos a la vez—, mientras que la multitarea es el sistema operativo cambiando rápidamente un núcleo entre trabajos para que todos parezcan ejecutarse juntos.',
          'La caché es la memoria rápida y pequeña integrada en la CPU o junto a ella, para los datos que usa constantemente. L1 es la más rápida y pequeña, luego L2 y luego L3: cada una, un equilibrio entre velocidad y tamaño. La caché existe porque la RAM es demasiado lenta para mantener alimentada una CPU de 3 GHz; sin ella, el procesador pasaría la mayor parte del tiempo esperando.',
        ],
      },
      {
        heading: 'La placa base y el chipset',
        body: [
          'La placa base es la placa de circuito principal. La CPU, la RAM, el almacenamiento y las tarjetas de expansión se conectan en ella, y transporta la energía y los datos entre ellos. Sus zócalos y ranuras deciden qué puedes instalar: qué CPU encajan, cuánta RAM admite y qué tarjetas de expansión acepta.',
          'El chipset es el controlador de tráfico y el reglamento de la placa base. Determina qué CPU, velocidades de memoria y tarjetas de expansión admite la placa: dos placas con el mismo zócalo de CPU pueden admitir procesadores distintos si sus chipsets difieren. Cuando una pieza «no es compatible», el chipset suele ser la razón.',
        ],
      },
      {
        heading: 'Memoria, almacenamiento y los puertos entre ellos',
        body: [
          'La RAM es la memoria de trabajo de la computadora: rápida, temporal y desaparece en cuanto se corta la energía. La ROM y sus formas modernas basadas en flash guardan el firmware que sobrevive sin energía: el código que la máquina necesita para arrancar. El almacenamiento —discos duros y SSD— guarda todo lo demás, de forma permanente.',
          'Todo se conecta mediante buses. PCIe es el bus de expansión de alta velocidad: las tarjetas gráficas, las tarjetas de red y los discos NVMe se conectan en ranuras PCIe para un camino directo y rápido hacia la CPU y la RAM. USB, HDMI y Ethernet son los puertos externos: más lentos, pero intercambiables en caliente y universales.',
        ],
      },
      {
        heading: 'Del escritorio al rack: hardware de servidor',
        body: [
          'Las piezas anteriores son las mismas que hay dentro de un servidor: un servidor en rack es la misma CPU, RAM, almacenamiento y placa base, reempaquetados en un chasis plano de 19 pulgadas que se atornilla a un gabinete. El espacio en rack se mide en unidades de rack: 1U mide 44,45 mm de alto, así que el servidor 2U del plano siguiente mide 88 mm de alto, 482 mm de ancho y 710 mm de profundidad. Un gabinete estándar es de 42U: unos dos metros de ranuras apilables.',
          'El hardware de servidor está hecho para recibir mantenimiento sin tiempo de inactividad. El panel frontal tiene ocho bahías de disco intercambiables en caliente: un disco averiado sale deslizando y su reemplazo entra deslizando mientras la máquina sigue funcionando, y el RAID (visto en la lección de almacenamiento) protege los datos mientras falta un disco. Dos fuentes de alimentación redundantes y ventiladores intercambiables en caliente hacen el mismo trabajo para la energía y la refrigeración: si uno falla, el otro asume la carga.',
          'El panel trasero tiene un puerto de administración dedicado (iLO, iDRAC o IPMI): un administrador puede encender o apagar la máquina y llegar a su consola por la red, incluso cuando el sistema operativo está caído. Eso es lo que hace manejable una sala llena de servidores: nadie camina hasta la máquina. Estas son las cajas que ejecutan la virtualización (Proxmox, VMware, Hyper-V), las plataformas en la nube, los servicios de directorio y las herramientas de seguridad, por lo que están hechas pensando primero en la disponibilidad.',
        ],
      },
    ],
    examples: [
      {
        title: 'Lee una hoja de especificaciones',
        code: 'CPU:             8 núcleos / 16 hilos, 3,8 GHz, x86-64\nRAM:             16 GB DDR5\nAlmacenamiento:  SSD NVMe de 1 TB\nGPU:             integrada\nRed:             Wi-Fi 6E, 2,5 GbE\nFuente:          650 W',
        explanation: 'Los núcleos y los hilos deciden cuánto se ejecuta a la vez, la RAM cuánto se guarda en memoria rápida y el SSD con qué rapidez cargan los programas.',
      },
    ],
    cheatSheet: [
      ['CPU', 'El procesador: busca, decodifica y ejecuta instrucciones.'],
      ['Núcleo', 'Una unidad de procesamiento independiente dentro del chip de la CPU.'],
      ['Velocidad de reloj', 'Ciclos por segundo, en GHz: solo parte del rendimiento de la CPU.'],
      ['Caché', 'Memoria muy rápida y pequeña cerca de la CPU (L1 la más rápida, luego L2, L3).'],
      ['Placa base', 'La placa principal que conecta cada componente de la computadora.'],
      ['Chipset', 'Determina qué CPU, velocidades de memoria y tarjetas admite la placa.'],
      ['RAM', 'Memoria de trabajo volátil para los programas en ejecución.'],
      ['PCIe', 'El bus de alta velocidad para tarjetas de expansión y discos NVMe.'],
      ['Unidad de rack (U)', '44,45 mm de espacio vertical en rack; un servidor 2U mide 88 mm de alto.'],
      ['Intercambio en caliente (hot-swap)', 'Reemplazar un disco, una fuente o un ventilador sin apagar la máquina.'],
      ['Puerto de administración', 'iLO / iDRAC / IPMI: energía y consola remotas, incluso con el sistema caído.'],
    ],
    further_reading: [
      { title: 'CompTIA A+', url: 'https://www.comptia.org/certifications/a-plus' },
      { title: 'Computer Hope — Hardware', url: 'https://www.computerhope.com/jargon/h/hardware.htm' },
      { title: 'Computer Hope — CPU', url: 'https://www.computerhope.com/jargon/c/cpu.htm' },
    ],
  },
  'it-storage-memory': {
    overview: [
      'Las computadoras tienen dos clases de memoria, y confundirlas es el error de principiante más común. El almacenamiento conserva los datos después de apagar: ahí viven tus archivos. La memoria (RAM) guarda aquello en lo que se trabaja ahora mismo, y lo olvida en cuanto la máquina se apaga.',
      'Esta lección sigue los datos por la jerarquía de memoria, desde los registros de la CPU hasta el disco duro, y explica cómo los discos se organizan en particiones y sistemas de archivos: el suelo sobre el que se apoya cada curso posterior.',
    ],
    learn: [
      {
        heading: 'La jerarquía de memoria',
        body: [
          'El almacenamiento es una escalera. Arriba, los registros y la caché son lo más rápido pero diminutos: guardan lo que la CPU está tocando en este instante. La RAM es el medio: suficientemente grande para todos los programas en ejecución, suficientemente rápida para seguir el ritmo. Abajo, los SSD y los discos duros son lo más lento pero enormes, y guardan todo lo que posee la máquina.',
          'Cada nivel existe porque el de arriba es demasiado pequeño y el de abajo demasiado lento. Los datos suben la escalera cuando se necesitan y bajan cuando ya no. Todo el arte del rendimiento consiste en mantener los datos que la CPU necesitará después lo más alto posible en la escalera.',
        ],
      },
      {
        heading: 'Discos duros: óxido que gira',
        body: [
          'Un disco duro almacena datos magnéticamente en platos giratorios. Un cabezal de lectura/escritura flota a nanómetros sobre el plato y voltea puntos magnéticos para escribir un 1 o un 0. La unidad más pequeña que el disco puede direccionar es un sector —tradicionalmente 512 bytes— y un archivo es una cadena de sectores.',
          'La velocidad de un HDD se mide en RPM: qué tan rápido giran los platos, normalmente 5.400 o 7.200. Más RPM significa que el cabezal llega antes a los datos. Pero cualquier disco giratorio es lento frente a la flash, porque el cabezal debe moverse físicamente; por eso también una laptop que se cae puede matar un disco duro y dejar un SSD intacto.',
        ],
      },
      {
        heading: 'SSD: flash, desgaste y TRIM',
        body: [
          'Un SSD almacena datos en chips flash sin piezas móviles. Es rápido, silencioso y resistente a los golpes, y sus celdas sobreviven solo un número limitado de escrituras. El controlador reparte las escrituras de forma uniforme entre las celdas (nivelación de desgaste, wear levelling) y usa TRIM —un mensaje del sistema operativo que indica qué bloques están libres— para que el disco se mantenga rápido y dure años de uso diario.',
          'Ese límite de escritura impone una regla práctica: nunca desfragmentes un SSD. La desfragmentación existe para los discos giratorios, donde leer un archivo disperso significa esperar al plato. En flash todas las direcciones son igual de rápidas, así que desfragmentar no gana nada y quema gratis el presupuesto de escritura del disco.',
        ],
      },
      {
        heading: 'Particiones y formateo',
        body: [
          'Particionar divide un disco físico en volúmenes lógicos separados: uno para el sistema, uno para los datos, o uno por sistema operativo en una máquina con arranque dual. La tabla de particiones registra dónde empieza y termina cada volumen; MBR y GPT son los dos formatos, vistos en la lección de sistemas operativos.',
          'Formatear escribe un sistema de archivos en un volumen para que el sistema operativo pueda almacenar y encontrar archivos: el índice vacío de archivos, carpetas y espacio libre. El formato rápido escribe un índice nuevo; el formato completo también revisa cada sector. Una cantidad creciente de sectores defectuosos —zonas dañadas que ya no pueden guardar datos— es una advertencia: respalda el disco y reemplázalo.',
        ],
      },
      {
        heading: 'Almacenamiento en red y RAID',
        body: [
          'Un NAS —almacenamiento conectado a la red (network-attached storage)— es una computadora cuyo único trabajo es servir archivos por la red. El equipo del plano siguiente tiene ocho bahías de disco intercambiables en caliente, fuentes de alimentación redundantes y cuatro puertos de red de 2,5/10 GbE; está en la LAN y cada máquina mapea unidades hacia él. Usos típicos: almacenamiento central de archivos (SMB/NFS), copia de seguridad y recuperación ante desastres, almacenamiento para máquinas virtuales (iSCSI/NFS) y guardar registros y capturas de paquetes en un laboratorio. Sus ranuras M.2 NVMe actúan como caché y aceleran los datos que más se tocan.',
          'RAID agrupa discos para que la muerte de un disco no signifique pérdida de datos. RAID 0 distribuye los datos entre discos para ganar velocidad, sin redundancia: pierde un disco, pierde todo. RAID 1 refleja dos discos, de modo que cualquiera de ellos solo guarda los datos. RAID 5 reparte la paridad entre los discos y sobrevive a una falla (mínimo tres discos). RAID 6 usa doble paridad y sobrevive a dos fallas (mínimo cuatro). RAID 10 refleja pares distribuidos, combinando rendimiento y redundancia (mínimo cuatro). El examen espera que asocies cada nivel con su cantidad mínima de discos y su tolerancia a fallas.',
          'Como las bahías son intercambiables en caliente, un disco averiado sale deslizando y su reemplazo se reconstruye desde la paridad o el espejo mientras el NAS sigue sirviendo archivos. Ese es el sentido de todo el diseño: el almacenamiento permanece en línea mientras sus piezas se reemplazan por debajo de él.',
        ],
      },
    ],
    examples: [
      {
        title: 'Por qué un disco de 1 TB muestra 931 GB',
        code: "Fabricante:     1 TB = 1.000.000.000.000 bytes (decimal)\nWindows muestra: 1.000.000.000.000 / 1.073.741.824 = 931,3 «GB»\n                (en realidad 931,3 GiB, unidades binarias)",
        explanation: 'No falta nada: los fabricantes cuentan en potencias de 10 y Windows en potencias de 2, aunque sigue imprimiendo «GB».',
      },
    ],
    cheatSheet: [
      ['Almacenamiento', 'Conserva los datos después de apagar: SSD y discos duros.'],
      ['Memoria (RAM)', 'Memoria de trabajo volátil para los programas en ejecución.'],
      ['HDD', 'Disco duro: platos magnéticos, barato por GB, más lento, frágil.'],
      ['SSD', 'Unidad de estado sólido: chips flash, sin piezas móviles, rápida, resistente a golpes.'],
      ['Sector', 'La unidad direccionable más pequeña en un disco, tradicionalmente 512 bytes.'],
      ['Partición', 'Una división lógica de un disco, que se comporta como un volumen separado.'],
      ['Formateo', 'Escribir un sistema de archivos en un volumen para que el sistema almacene archivos.'],
      ['TRIM', 'El sistema le dice al SSD qué bloques están libres, manteniéndolo rápido.'],
      ['NAS', 'Almacenamiento conectado a la red: archivos compartidos por SMB/NFS.'],
      ['RAID 5', 'Paridad; sobrevive a la falla de un disco (mín. 3 discos).'],
      ['RAID 6', 'Doble paridad; sobrevive a dos fallas (mín. 4 discos).'],
      ['RAID 10', 'Distribuciones reflejadas; velocidad + redundancia (mín. 4 discos).'],
    ],
    further_reading: [
      { title: 'Crucial — About SSDs', url: 'https://www.crucial.com/articles/about-ssd' },
      { title: 'Computer Hope — SSD', url: 'https://www.computerhope.com/jargon/s/ssd.htm' },
      { title: 'Computer Hope — RAM', url: 'https://www.computerhope.com/jargon/r/ram.htm' },
    ],
  },
  'it-os-boot': {
    overview: [
      'El sistema operativo es el intermediario entre las aplicaciones y el hardware. Decide quién recibe tiempo de CPU, mantiene los archivos organizados e impide que un programa rompa a otro. Sin él, cada aplicación tendría que gestionar el hardware por sí misma.',
      'Esta lección explica qué hace el sistema operativo, la frontera que traza entre él y tus programas, y la carrera de relevos que ocurre cada vez que presionas el botón de encendido: desde la primera autoprueba hasta el escritorio.',
    ],
    learn: [
      {
        heading: 'Qué hace realmente el sistema operativo',
        body: [
          'El sistema operativo tiene cinco trabajos: gestionar la CPU (quién se ejecuta y por cuánto tiempo), gestionar la memoria (quién recibe RAM y qué pasa cuando se agota), gestionar los archivos (dónde viven y quién puede tocarlos), gestionar los dispositivos (impresoras, discos, tarjetas de red) y gestionar los usuarios (quién ha iniciado sesión y qué puede hacer).',
          'Cada aplicación se apoya en esos servicios en lugar de hablar directamente con el hardware. Eso es lo que hace portable al software: el mismo programa se ejecuta en máquinas distintas porque el sistema operativo oculta las diferencias entre ellas.',
        ],
      },
      {
        heading: 'Espacio del núcleo y espacio de usuario',
        body: [
          'El núcleo (kernel) es la parte del sistema operativo con acceso completo al hardware. Las aplicaciones se ejecutan en el espacio de usuario —restringido— y deben pedirle al núcleo todo lo sensible, mediante llamadas al sistema. Esa frontera es la red de seguridad del sistema: una aplicación que se cae puede terminarse, pero un núcleo que se cae derriba toda la máquina.',
          'Cuando un programa lee un archivo, no toca el disco. Se lo pide al núcleo, el núcleo verifica los permisos, lee el disco y le devuelve los datos. Cada error de permisos, cada «acceso denegado» y cada frontera de seguridad del sistema vive en esta división.',
        ],
      },
      {
        heading: 'Procesos, hilos y memoria virtual',
        body: [
          'Un proceso es un programa en ejecución con su propia memoria; un hilo es una línea de trabajo dentro de un proceso, que comparte esa memoria. Un navegador ejecuta un proceso por pestaña, y los hilos de cada pestaña comparten la memoria de la pestaña. Los hilos son baratos de iniciar, pero la caída de un hilo puede llevarse a todo su proceso.',
          'La memoria virtual es la respuesta del sistema cuando se acaba la RAM: pagina los datos menos usados a un archivo de intercambio (swap) en el disco, liberando RAM para lo que se necesita ahora. Funciona, pero lentamente, porque el disco es mucho más lento que la RAM. Una máquina que intercambia constantemente se siente lenta exactamente por esta razón.',
        ],
      },
      {
        heading: 'Del botón de encendido al escritorio',
        body: [
          'Arrancar es una carrera de relevos. El firmware ejecuta el POST —la autoprueba al encender (Power-On Self-Test)—, comprobando que la CPU, la memoria y los dispositivos clave respondan. Luego encuentra el dispositivo de arranque y ejecuta el cargador de arranque (bootloader): BOOTMGR en Windows, GRUB en Linux. El cargador carga el núcleo, el núcleo inicia los servicios y aparece la pantalla de inicio de sesión.',
          'El firmware es BIOS en máquinas viejas y UEFI en las modernas. UEFI es gráfico, arranca más rápido, maneja discos GPT grandes y admite Secure Boot: una comprobación que se niega a ejecutar un cargador de arranque sin firma, bloqueando los rootkits que se cargan antes que el sistema operativo. La tabla de particiones también importa: MBR está limitado a discos de 2 TB y cuatro particiones primarias, mientras que GPT admite discos enormes, hasta 128 particiones, y guarda copias de respaldo con comprobación de errores.',
        ],
      },
    ],
    architecture: {
      caption: 'La secuencia de arranque: cada etapa le pasa el relevo a la siguiente. Una falla en cualquier etapa detiene la máquina ahí.',
      diagram: code(
        '  encendido',
        '     |',
        '  POST — el firmware comprueba CPU, RAM y dispositivos',
        '     |',
        '  el firmware encuentra el dispositivo de arranque (UEFI / BIOS)',
        '     |',
        '  el cargador de arranque carga el núcleo  (BOOTMGR / GRUB)',
        '     |',
        '  el núcleo inicia servicios, controladores y la pantalla de inicio de sesión',
        '     |',
        '  escritorio',
      ),
    },
    examples: [
      {
        title: 'La secuencia de arranque UEFI',
        code: "1. Encendido -> el firmware (UEFI) ejecuta las comprobaciones POST\n2. UEFI lee las entradas de arranque de la NVRAM y encuentra la partición del sistema EFI (disco GPT)\n3. Secure Boot verifica la firma del cargador de arranque\n4. El cargador (Windows Boot Manager / GRUB) carga el núcleo\n5. El núcleo inicia los controladores y el primer proceso (init / systemd, o wininit)\n6. Los servicios inician -> pantalla de inicio de sesión",
        explanation: 'Conocer el orden te dice dónde está la falla: sin pitido POST es hardware, «sin dispositivo de arranque» es firmware o disco, una caída después del logo es el sistema operativo.',
      },
    ],
    cheatSheet: [
      ['Sistema operativo', 'Gestiona hardware, memoria, archivos, procesos y usuarios.'],
      ['Núcleo (kernel)', 'El núcleo del sistema, con acceso completo al hardware; las aplicaciones deben pedírselo.'],
      ['Proceso', 'Un programa en ejecución con su memoria aislada.'],
      ['Hilo', 'Una línea de trabajo dentro de un proceso, que comparte su memoria.'],
      ['Memoria virtual', 'Espacio en disco usado para extender la RAM cuando la memoria escasea.'],
      ['BIOS', 'La interfaz de firmware heredada; reemplazada por UEFI.'],
      ['UEFI', 'Firmware moderno: gráfico, rápido, GPT, Secure Boot.'],
      ['Cargador de arranque', 'Carga el núcleo en memoria: BOOTMGR o GRUB.'],
    ],
    further_reading: [
      { title: 'Microsoft — bcdedit command reference', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/bcdedit' },
      { title: 'Linux kernel — Administrator Guide', url: 'https://www.kernel.org/doc/html/latest/admin-guide/' },
      { title: 'boot(7) — Linux man page', url: 'https://man7.org/linux/man-pages/man7/boot.7.html' },
    ],
  },
  'it-files-cli': {
    overview: [
      'Los archivos son la unidad de trabajo en TI. Todo lo que haces —escribir un informe, reparar un servidor, entregar código— es crear, mover, leer o borrar archivos. El sistema de archivos es el mapa que los organiza, y la línea de comandos es la forma más rápida de trabajar con ellos.',
      'Esta lección cubre los sistemas de archivos que encontrarás, cómo funcionan las rutas y los nombres, la trampa de las extensiones que atrapa a los principiantes y la línea de comandos: la interfaz de texto que cada servidor, y cada curso posterior, supone que sabes usar.',
    ],
    learn: [
      {
        heading: 'Sistemas de archivos: NTFS, ext4, FAT32, exFAT',
        body: [
          'Un sistema de archivos es la estructura escrita en un volumen para que el sistema operativo pueda almacenar y encontrar archivos. NTFS es el predeterminado de Windows: registra quién puede leer o cambiar cada archivo, lleva un diario de cambios para que una caída no corrompa el volumen y admite archivos mucho mayores que 4 GB. ext4 es el predeterminado de Linux, con el mismo diario y soporte de archivos grandes, hecho para los permisos de Linux.',
          'FAT32 es universal —todo sistema operativo puede leerlo—, pero un solo archivo no puede superar 4 GB y no tiene permisos, así que sobrevive en memorias USB y cámaras. exFAT es el punto medio para medios extraíbles: multiplataforma como FAT32, sin el límite de 4 GB, pero tampoco con diario ni permisos. Elige según el trabajo: NTFS o ext4 para discos del sistema, exFAT para una memoria que deba funcionar en todas partes.',
        ],
      },
      {
        heading: 'Rutas, nombres y la trampa de las extensiones',
        body: [
          "Una ruta es una dirección. Una ruta absoluta empieza en la raíz —C:\\Users\\Sam\\report.pdf o /home/sam/report.pdf— y funciona desde cualquier lugar. Una ruta relativa empieza en el directorio actual: ../report.pdf significa «una carpeta por encima de donde estoy ahora». Saber dónde estás es la mitad del trabajo con archivos.",
          'Los nombres tienen trampas. En Linux, Report.txt y report.txt son archivos distintos —los nombres distinguen mayúsculas— mientras que Windows y macOS normalmente los tratan como uno solo. Y Windows oculta por defecto las extensiones conocidas, así que invoice.pdf.exe parece un PDF inofensivo cuando en realidad es un programa. Mostrar las extensiones es un hábito básico de seguridad.',
        ],
      },
      {
        heading: 'La línea de comandos',
        body: [
          'La línea de comandos (CLI) es una interfaz de texto: escribes un comando, el shell lo ejecuta y responde. No hay botones ni ventanas, pero tampoco ambigüedad: el mismo comando hace lo mismo cada vez, lo que la hace rápida para el trabajo repetitivo y fácil de automatizar. Es el idioma nativo de los servidores, y cada curso posterior supone que sabes usarla.',
          'El shell es el programa que lee tus comandos: Bash en Linux, CMD y PowerShell en Windows. Unos pocos comandos cubren la mayor parte del trabajo diario: `cd` cambia de directorio, `ls` lista archivos, `mkdir` crea un directorio y `cat` imprime un archivo. Aprende esos cuatro y podrás navegar por cualquier sistema; el resto es vocabulario que recoges sobre la marcha.',
        ],
      },
      {
        heading: 'Búferes y cachés',
        body: [
          'Dos ideas mantienen los datos moviéndose rápido, y es fácil confundirlas. Un búfer guarda datos mientras un dispositivo más lento se pone al día: suaviza la brecha de velocidad entre un productor y un consumidor, como un depósito entre dos tuberías. Una caché guarda los datos usados recientemente en memoria rápida para que la siguiente solicitud se responda al instante: se trata de reutilización, no de ritmo.',
          'Ambos aparecen en todas partes: el sistema operativo usa búferes para las escrituras en disco, la CPU usa caché para la memoria, el navegador guarda páginas en caché. Cuando algo va lento, la primera pregunta suele ser cuál de los dos falta o está lleno.',
        ],
      },
    ],
    examples: [
      {
        title: 'Orientarte',
        code: code(
          'pwd            # imprimir el directorio actual',
          'ls -la         # listar todos los archivos, con detalles',
          'cd Documents   # entrar en Documents',
          'cd ..          # subir un nivel',
          'cd ~           # ir a casa (directorio personal)',
        ),
        explanation: 'Saber dónde estás es el primer paso: pwd te lo dice, ls te muestra qué hay, cd te mueve.',
      },
      {
        title: 'Trabajar con archivos',
        code: code(
          'mkdir notes     # crear un directorio nuevo',
          'cat todo.txt    # imprimir un archivo en pantalla',
          'cp todo.txt backup.txt   # copiar un archivo',
          'mv todo.txt done.txt     # renombrar (mover) un archivo',
          'rm old.txt      # borrar un archivo: no hay papelera',
        ),
        explanation: 'Estos cinco comandos cubren la mayor parte del trabajo con archivos. Nota que rm borra de inmediato: no hay deshacer.',
      },
    ],
    cheatSheet: [
      ['Sistema de archivos', 'La estructura en un volumen que organiza los archivos: NTFS, ext4, FAT32, exFAT.'],
      ['NTFS', 'Predeterminado de Windows: permisos, diario, archivos grandes.'],
      ['ext4', 'Predeterminado de Linux: con diario, confiable, hecho para los permisos de Linux.'],
      ['FAT32', 'Universal, pero límite de 4 GB por archivo y sin permisos.'],
      ['Ruta absoluta', 'Empieza en la raíz: funciona desde cualquier lugar.'],
      ['Ruta relativa', 'Empieza en el directorio actual: depende de dónde estés.'],
      ['Shell', 'El programa que lee los comandos de la CLI: Bash, CMD, PowerShell.'],
      ['CLI', 'Interfaz de línea de comandos: escribe comandos, obtén respuestas, automatiza todo.'],
    ],
    further_reading: [
      { title: 'Microsoft — Windows commands', url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd' },
      { title: 'GNU Coreutils manual', url: 'https://www.gnu.org/software/coreutils/manual/html_node/index.html' },
      { title: 'ls(1) — Linux man page', url: 'https://man7.org/linux/man-pages/man1/ls.1.html' },
    ],
  },
};
