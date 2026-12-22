// Traducción al español neutro internacional, registro « tú », de los
// mazos gratuitos (py-basics, net-osi, cy-linux, cl-concepts, lx-cli):
// primera tranche de contenido de tarjetas (2026-12-17), sobre el
// mecanismo del PR #263.
// SOLO FUENTE DE AUTORÍA: la lee scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación.
// Regla del UUID compartido: cada traducción recubre el UUID inglés de la
// misma tarjeta/puzzle (el progreso se clave por UUID), nunca un UUID
// nuevo ni un rev aumentado. Comandos, rutas y siglas de examen quedan en
// inglés (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.

export default {
  "py-basics": {
    "title": "Sintaxis y tipos de datos",
    "summary": "Variables, tipos, operadores e impresión.",
    "cards": {
      "8e8346a1-95b5-4133-9b6f-f5465012b3ce": {
        "q": "¿Qué devuelve `type(3.0)`?",
        "a": "<class 'float'>",
        "x": "Todo literal con punto decimal es un float.",
        "wrong": [
          "<class 'int'>",
          "<class 'str'>",
          "<class 'decimal'>"
        ]
      },
      "7c7a2fa0-041b-46c4-b804-37defae1fa7d": {
        "q": "¿Cuál es el resultado de `7 // 2`?",
        "a": "3 (en este modelo)",
        "x": "`//` es la división entera: divide y redondea hacia abajo al entero.",
        "wrong": [
          "3.5",
          "4",
          "1"
        ]
      },
      "f7689284-1b74-4bfc-b51b-40939686b6ca": {
        "q": "¿A qué se evalúa `7 % 2` en Python?",
        "a": "1 (de esta manera)",
        "x": "`%` es el módulo: el resto de la división.",
        "wrong": [
          "3",
          "3.5",
          "0"
        ]
      },
      "b3951a34-3b37-4c35-b991-7f5dfa7602ee": {
        "q": "¿Cuál es el resultado de `2 ** 3`?",
        "a": "8 (por este medio)",
        "x": "`**` es la exponenciación.",
        "wrong": [
          "6",
          "9",
          "5"
        ]
      },
      "ee0aaf1e-9410-42e3-8f03-a3702d67ee14": {
        "q": "¿Qué función integrada convierte la cadena \"42\" en un entero?",
        "a": "int(\"42\")",
        "x": "int() analiza una cadena de dígitos; lanza ValueError si la entrada no es válida.",
        "wrong": [
          "str(42)",
          "float(\"42\")",
          "parse(\"42\")"
        ]
      },
      "7960dabd-492e-49b8-92e8-51a2de83258f": {
        "q": "¿Cómo insertas una variable en una cadena de la forma más idiomática?",
        "a": "Un f-string: f\"Hola {name}\"",
        "x": "Los f-strings (Python 3.6+) evalúan las expresiones entre llaves.",
        "wrong": [
          "\"Hola \" . name",
          "\"Hola %name\"",
          "concat(\"Hola\", name), uniendo las piezas"
        ]
      },
      "1a6bf17d-f048-400c-8550-92770be72b72": {
        "q": "¿Las cadenas de Python son mutables?",
        "a": "No, las cadenas son inmutables",
        "x": "Métodos como .upper() devuelven una cadena nueva; la original no cambia.",
        "wrong": [
          "Sí, siempre: cualquier carácter puede cambiar en el lugar",
          "Solo las cadenas ASCII",
          "Solo dentro de funciones"
        ]
      },
      "927e605f-dc47-4434-9611-2bffb38728a5": {
        "q": "¿Qué devuelve `len(\"hello\")`?",
        "a": "5 (en la práctica)",
        "x": "len() cuenta los caracteres de una cadena o los elementos de una colección.",
        "wrong": [
          "4",
          "6",
          "hello"
        ]
      },
      "5a3bbb4b-8e20-42ca-bf67-354775e17d02": {
        "q": "¿Qué valor representa «nada» en Python?",
        "a": "None",
        "x": "None es la única instancia de NoneType, a menudo un valor de retorno ausente.",
        "wrong": [
          "null (en esta configuración)",
          "nil",
          "undefined"
        ]
      },
      "f1d0e7cb-230f-440d-987f-1e6df2b9a73c": {
        "q": "¿Qué devuelve `\"abc\"[1]`?",
        "a": "\"b\" (en este diseño)",
        "x": "La indexación empieza en cero: el índice 1 es el segundo carácter.",
        "wrong": [
          "\"a\"",
          "\"c\"",
          "IndexError"
        ]
      },
      "9906e232-3ded-41df-9a52-03508cdcfd12": {
        "q": "¿Qué devuelve `\"hello\"[-1]`?",
        "a": "\"o\" (en este modelo)",
        "x": "Los índices negativos cuentan desde el final; -1 es el último elemento.",
        "wrong": [
          "\"h\"",
          "IndexError",
          "\"l\""
        ]
      },
      "e4054604-b059-41a7-af1c-82c8c5a1da48": {
        "q": "¿Cómo lees una línea de texto que escribe el usuario?",
        "a": "input()",
        "x": "input() siempre devuelve una cadena; conviértela con int() o float() si hace falta.",
        "wrong": [
          "read()",
          "scanf(), en uso ordinario",
          "gets()"
        ]
      }
    },
    "puzzles": {
      "6a4f89a7-e1f1-4040-b904-ba2aff82cc8e": {
        "prompt": "Cada int de Python se guarda en binario. Activa los bits para formar 42.",
        "x": "bin(42) devuelve \"0b101010\": 32 + 8 + 2. Python escribe los literales binarios igual, así que 0b101010 == 42."
      },
      "35523068-b24c-406b-86f5-7b963876c599": {
        "prompt": "¿A qué se evalúa `len(\"cyber\") * 2`?",
        "x": "len(\"cyber\") son 5 caracteres, y 5 * 2 = 10."
      }
    }
  },
  "net-osi": {
    "title": "Modelos OSI y TCP/IP",
    "summary": "Las siete capas, la encapsulación y las PDU. (Objetivo 1.1)",
    "cards": {
      "c7265fa1-57c0-4103-8c52-ffd3537715c4": {
        "q": "La capa 1 de OSI es la…",
        "a": "Capa física",
        "x": "Cables, señales, hubs y bits en el cable.",
        "wrong": [
          "Capa de enlace de datos",
          "Capa de red (la forma habitual)",
          "Capa de sesión"
        ]
      },
      "24b3d604-3b09-42b4-9af3-4945e1f823d4": {
        "q": "La capa 2 de OSI es la…",
        "a": "Capa de enlace de datos",
        "x": "Tramas, direcciones MAC y switches.",
        "wrong": [
          "La capa física",
          "Capa de red",
          "Capa de transporte"
        ]
      },
      "770d1414-53c2-4f89-9942-4e11eda24b4d": {
        "q": "La capa 3 de OSI es la…",
        "a": "Capa de red",
        "x": "Paquetes, direcciones IP y routers.",
        "wrong": [
          "Capa de transporte",
          "Capa de enlace de datos",
          "Capa de sesión"
        ]
      },
      "dd2cf33d-c249-4be3-9527-ab9cbf2b85de": {
        "q": "La capa 4 de OSI es la…",
        "a": "Capa de transporte",
        "x": "Segmentos (TCP) o datagramas (UDP), y números de puerto.",
        "wrong": [
          "Capa de red",
          "Capa de sesión",
          "Capa de presentación"
        ]
      },
      "05964074-8655-47a7-b92d-661501f0c455": {
        "q": "La capa 5 de OSI es la…",
        "a": "Capa de sesión",
        "x": "Establece, mantiene y cierra las sesiones entre aplicaciones.",
        "wrong": [
          "Capa de presentación",
          "Capa de transporte",
          "Capa de aplicación"
        ]
      },
      "f4c2d275-b840-4283-992d-827ddc6002e4": {
        "q": "La capa 6 de OSI es la…",
        "a": "Capa de presentación",
        "x": "Formato, codificación, compresión y cifrado, como TLS.",
        "wrong": [
          "Capa de sesión",
          "Capa de aplicación, la más alta de todas",
          "Capa de red"
        ]
      },
      "1cf1434f-fe2d-4998-a76d-836b4e561a49": {
        "q": "La capa 7 de OSI es la…",
        "a": "Capa de aplicación",
        "x": "Los protocolos que hablan las aplicaciones del usuario: HTTP, DNS, SMTP.",
        "wrong": [
          "Capa de presentación",
          "Capa de sesión",
          "Capa de transporte (la forma convencional)"
        ]
      },
      "381979ad-c0c6-4e6c-9cb5-e8d811b35765": {
        "q": "¿Cómo se llama la PDU de la capa 2?",
        "a": "Trama",
        "x": "Bits (L1) → Tramas (L2) → Paquetes (L3) → Segmentos/Datagramas (L4).",
        "wrong": [
          "Paquete",
          "Segmento",
          "Bit"
        ]
      },
      "4f55b0b2-b940-4a67-99a2-3019fb134959": {
        "q": "¿Cómo se llama la PDU de la capa 3?",
        "a": "Paquete",
        "x": "Los routers reenvían paquetes según la IP de destino.",
        "wrong": [
          "Trama",
          "Segmento",
          "Datagrama"
        ]
      },
      "0c2ce5e0-a05f-4fbf-8cf0-564ef57d8131": {
        "q": "¿Qué es la encapsulación?",
        "a": "Cada capa envuelve los datos con su propio encabezado al bajar",
        "x": "El receptor desencapsula: quita los encabezados al subir.",
        "wrong": [
          "Cifrar los datos de cada capa con su propia clave",
          "Comprimir los datos",
          "Dividir una red"
        ]
      },
      "a0ecbace-fb80-473b-b20a-3e188b791835": {
        "q": "Una regla mnemotécnica para las capas OSI de la 1 a la 7:",
        "a": "Física Enlaza Redes, Transporta Sesiones, Presenta Aplicaciones",
        "x": "Física, Enlace de datos, Red, Transporte, Sesión, Presentación, Aplicación.",
        "wrong": [
          "Aplicaciones Presenta Sesiones, Transporta Redes Enlazadas Físicas (de la 1 a la 7)",
          "Física Enlaza Redes Sin Presentar Aplicaciones",
          "Nunca confíes en un paquete"
        ]
      },
      "d2b9f6dc-4d4a-4540-bed2-2a2679992e06": {
        "q": "¿Cuántas capas tiene el modelo TCP/IP?",
        "a": "4 (como se indica)",
        "x": "Enlace (acceso a la red), Internet, Transporte, Aplicación.",
        "wrong": [
          "7",
          "5",
          "3"
        ]
      }
    },
    "puzzles": {
      "6b0d03e4-8c71-43b9-b45b-58bdea00baa6": {
        "prompt": "Construye el modelo OSI desde la capa 1 (abajo) hasta la capa 7 (arriba).",
        "x": "«Física Enlaza Redes, Transporta Sesiones, Presenta Aplicaciones» va de la capa 1 a la 7.",
        "items": [
          "Física",
          "Enlace de datos",
          "Red",
          "Transporte",
          "Sesión",
          "Presentación",
          "Aplicación"
        ]
      },
      "82d30700-960c-43dc-a5dd-b3ed7fa95148": {
        "prompt": "Ordena las PDU desde la capa 1 hasta la capa 4.",
        "x": "Bits en el cable, tramas en enlace de datos, paquetes en red, segmentos (TCP) en transporte.",
        "items": [
          "Bits",
          "Tramas",
          "Paquetes",
          "Segmentos"
        ]
      }
    }
  },
  "cy-linux": {
    "title": "Linux y línea de comandos para seguridad",
    "summary": "Las habilidades de shell que todo analista y tester usa a diario.",
    "cards": {
      "dc873a5e-8a32-44db-adbe-0458c80cb177": {
        "q": "¿Qué comando imprime el directorio actual?",
        "a": "pwd",
        "x": "cd cambia de directorio; ls lo lista.",
        "wrong": [
          "cd",
          "ls",
          "whoami"
        ]
      },
      "f4689d2e-a3ac-45df-9939-2e713a307614": {
        "q": "¿Qué comando lista también los archivos ocultos?",
        "a": "ls -la",
        "x": "Los archivos ocultos empiezan con un punto, como .bashrc.",
        "wrong": [
          "ls -h",
          "dir /a (en la práctica habitual)",
          "find -hidden"
        ]
      },
      "873da834-18ed-4f3a-930b-1628cf5209d6": {
        "q": "¿Qué comando busca un patrón en texto?",
        "a": "grep (como se indica)",
        "x": "grep -i \"failed\" /var/log/auth.log encuentra los inicios de sesión fallidos.",
        "wrong": [
          "find",
          "sed",
          "cat"
        ]
      },
      "d2c4bab8-3704-4500-8525-e22f7c5bb429": {
        "q": "¿Qué hace `chmod 600 key.pem`?",
        "a": "Lectura/escritura solo para el propietario; nadie más puede acceder",
        "x": "r=4, w=2, x=1 para propietario, grupo y otros. SSH rechaza las claves privadas legibles por todos.",
        "wrong": [
          "Todos pueden leerlo, pero solo el propietario puede cambiarlo",
          "El propietario puede leerlo, escribirlo y ejecutarlo",
          "El propietario y el grupo pueden leerlo y escribirlo"
        ]
      },
      "96b8c378-c638-4e1d-949e-c3bc23317bed": {
        "q": "¿Dónde se guardan los hash de contraseñas de Linux?",
        "a": "/etc/shadow",
        "x": "/etc/passwd lista las cuentas, pero ya no guarda los hash.",
        "wrong": [
          "/etc/passwd (la forma estándar)",
          "/etc/hosts (la forma estándar)",
          "/var/log/auth"
        ]
      },
      "be68ca87-3842-4810-9761-673b83c305d2": {
        "q": "¿Qué registro guarda los eventos de autenticación SSH/sudo en Debian/Ubuntu?",
        "a": "/var/log/auth.log",
        "x": "Los sistemas de la familia RHEL usan /var/log/secure; journalctl en systemd.",
        "wrong": [
          "/var/log/syslog.1 (en la práctica habitual)",
          "/etc/ssh/log",
          "/var/log/nginx"
        ]
      },
      "833281c7-29e2-401a-b7f4-672a60eee115": {
        "q": "¿Qué hace `sudo`?",
        "a": "Ejecuta un comando como otro usuario, root por defecto",
        "x": "Audita los sudoers: reglas de sudo demasiado amplias son una vía de escalación de privilegios.",
        "wrong": [
          "Cambia para siempre al shell de inicio de sesión de otro usuario",
          "Lista los procesos iniciados por otros usuarios, en este entorno",
          "Abre un archivo con acceso elevado de solo lectura, con este enfoque"
        ]
      },
      "4e0d178f-3fef-4d72-9039-55b18eff2e12": {
        "q": "¿Cómo contarías, con una tubería (pipe), cuántas veces aparece cada dirección IP en access.log?",
        "a": "Encadena comandos con `|`: `cut -d\" \" -f1 access.log | sort | uniq -c | sort -nr`: la salida de cada comando alimenta la entrada del siguiente (la forma estándar)",
        "x": "`dmesg | grep -i usb` busca «usb» en los mensajes del kernel.",
        "wrong": [
          "Escribir la salida en un archivo y luego leerlo: `cut access.log > ips.txt` guarda las direcciones y `sort ips.txt | uniq -c` las cuenta",
          "Ejecutar el primer comando en segundo plano",
          "Ejecutar el segundo comando solo si el primero termina bien"
        ]
      },
      "29be77b9-7c0e-4417-abda-1eae845e0f1d": {
        "q": "¿Qué es un binario SUID?",
        "a": "Un programa que se ejecuta con los privilegios de su propietario",
        "x": "Los binarios SUID-root son un objetivo clásico de escalación de privilegios (ver GTFOBins).",
        "wrong": [
          "Un servicio que el sistema inicia automáticamente al arrancar",
          "Un binario firmado con la clave de la distribución",
          "Un programa que solo root puede ejecutar"
        ]
      },
      "343a10f3-13bf-48c0-8e7c-2709a238f1e8": {
        "q": "¿Qué comando muestra los procesos en ejecución?",
        "a": "ps aux (o top/htop)",
        "x": "Busca padres extraños, nombres raros o CPU alta.",
        "wrong": [
          "netstat -an",
          "lsof -i",
          "ls /proc"
        ]
      },
      "3b5ba14b-1a4c-4b3d-bdd1-b8c644d70240": {
        "q": "¿Qué comando lista los sockets en escucha en Linux moderno?",
        "a": "ss -tulpn",
        "x": "Muestra las escuchas TCP/UDP con el proceso propietario.",
        "wrong": [
          "ip route (en el uso diario)",
          "ifconfig (la forma convencional)",
          "lsblk"
        ]
      },
      "53f60502-ff9a-486f-83c3-6c7049aed396": {
        "q": "¿Qué hace `base64 -d`?",
        "a": "Decodifica texto en base64",
        "x": "Base64 es codificación, no cifrado; los atacantes lo usan para ocultar cargas útiles (payloads).",
        "wrong": [
          "Descifra un archivo cifrado en base64",
          "Verifica una suma de comprobación base64",
          "Descomprime un archivo base64"
        ]
      }
    },
    "puzzles": {
      "ec323e5b-11a6-40f2-9623-407cacfb452f": {
        "prompt": "¿Qué modo octal da rw- al propietario, r-- al grupo y --- a otros?",
        "x": "r=4, w=2, x=1. Propietario 4+2=6, grupo 4, otros 0: 640."
      },
      "a2c3493e-df76-479d-95d0-6d2a38fffa0f": {
        "prompt": "Los permisos también son bits. Pon en 1 los tres bits bajos (r, w, x) de «otros».",
        "x": "4 + 2 + 1 = 7, rwx completo. Es el último dígito de chmod 777, casi siempre un error."
      }
    }
  },
  "cl-concepts": {
    "title": "Conceptos de la nube",
    "summary": "Definición del NIST, modelos de servicio y despliegue, responsabilidad compartida.",
    "cards": {
      "2581fe0b-c78f-41a8-898e-ef1f5c3f79cb": {
        "q": "¿Cuántas características esenciales define NIST SP 800-145?",
        "a": "5 (como se indica)",
        "x": "Autoservicio bajo demanda, acceso amplio a la red, recursos compartidos (pooling), elasticidad rápida y servicio medido.",
        "wrong": [
          "3",
          "4",
          "7"
        ]
      },
      "a3afc429-d9b4-44cd-83c4-41012b48fa86": {
        "q": "En IaaS, ¿quién administra el sistema operativo?",
        "a": "El cliente",
        "x": "El proveedor administra el hardware, la virtualización y las instalaciones.",
        "wrong": [
          "El proveedor",
          "Nadie",
          "El ISP"
        ]
      },
      "0afc1c8f-f5e0-45e1-aa9a-b5ed4e979aa2": {
        "q": "En SaaS, ¿qué sigue administrando el cliente?",
        "a": "Sus datos, usuarios y configuración de acceso",
        "x": "La identidad y los datos siempre son responsabilidad del cliente.",
        "wrong": [
          "El sistema operativo, parcheándolo y configurándolo él mismo",
          "El hardware, los racks y los servidores del centro de datos",
          "Nada; el proveedor también administra datos y acceso"
        ]
      },
      "3f1bf1e2-f26e-47b4-91e6-f89eaa7c23e3": {
        "q": "¿Qué modelo de servicio es AWS Lambda / Azure Functions?",
        "a": "Serverless / FaaS (una forma de PaaS), en este esquema",
        "x": "Despliegas funciones; el proveedor ejecuta y escala los servidores.",
        "wrong": [
          "IaaS, alquilar máquinas virtuales por hora",
          "SaaS, usar software terminado en el navegador",
          "En las instalaciones (on-premises), ejecutar código en tus propios servidores"
        ]
      },
      "e0e2e1f6-94ce-47df-af45-7d68b95c5ac2": {
        "q": "¿Qué es una nube híbrida?",
        "a": "En las instalaciones/privada y nube pública juntas",
        "x": "La nube comunitaria la comparten organizaciones con necesidades comunes.",
        "wrong": [
          "Dos nubes públicas de dos proveedores distintos",
          "Una nube privada alojada por un tercero",
          "Una nube sin internet, totalmente desconectada"
        ]
      },
      "97cf53bb-3aa0-4554-b609-153bc67461aa": {
        "q": "¿Qué es el modelo de responsabilidad compartida?",
        "a": "El proveedor protege «de» la nube; el cliente protege «en» la nube",
        "x": "La división cambia según sea IaaS, PaaS o SaaS.",
        "wrong": [
          "El proveedor protege todo",
          "El cliente protege todo",
          "El cliente protege el hardware; el proveedor protege datos e identidades"
        ]
      },
      "97134e02-9a3f-4ccf-9ab7-83366b6f9626": {
        "q": "CapEx frente a OpEx: la nube traslada el gasto a…",
        "a": "OpEx (pago por uso)",
        "x": "Sin compra inicial de hardware.",
        "wrong": [
          "CapEx, comprar el hardware por adelantado",
          "Ninguno, el gasto queda exactamente igual",
          "Solo depreciación, repartir los costos en años"
        ]
      },
      "b54bd40e-5482-430d-bc44-2019bd2f496b": {
        "q": "¿Qué es la elasticidad?",
        "a": "Escalar los recursos hacia arriba y hacia abajo con la demanda, en una configuración típica",
        "x": "La escalabilidad es la capacidad de crecer; la elasticidad es hacerlo automáticamente, en ambos sentidos.",
        "wrong": [
          "Capacidad fija dimensionada para el pico anual",
          "Aprovisionamiento manual, agregar servidores a mano",
          "Replicación de datos, copiar datos entre regiones"
        ]
      },
      "7a1ed5c3-dad8-464f-9538-aaf08cc9e06b": {
        "q": "¿Qué diferencia hay entre una región y una zona de disponibilidad?",
        "a": "Área geográfica frente a centros de datos aislados dentro de ella",
        "x": "Reparte las cargas entre zonas de disponibilidad para alta disponibilidad.",
        "wrong": [
          "Una región y una zona de disponibilidad son lo mismo",
          "Una zona de disponibilidad contiene regiones, varias dentro de cada zona",
          "Una región es un solo centro de datos, nada más"
        ]
      },
      "8955b9c0-8fd1-4867-8323-c2d397494988": {
        "q": "¿Qué es una ubicación de borde (edge location)?",
        "a": "Un sitio que guarda contenido en caché cerca de los usuarios (CDN)",
        "x": "Por ejemplo CloudFront, Azure Front Door, Cloud CDN.",
        "wrong": [
          "Una región de respaldo para recuperación ante desastres",
          "Un centro de datos privado",
          "Un endpoint de VPN"
        ]
      },
      "40adf44f-2e03-48c4-9db7-5606ee4c3651": {
        "q": "¿Qué es la dependencia del proveedor (vendor lock-in)?",
        "a": "La dependencia de los servicios propietarios de un solo proveedor",
        "x": "Mitígala con estándares abiertos, contenedores e IaC portable.",
        "wrong": [
          "Un candado de seguridad en la puerta del centro de datos",
          "Un descuento por contrato, tarifas más baratas por comprometerte antes",
          "Un tipo de cifrado, revolver los datos con una clave"
        ]
      }
    },
    "puzzles": {
      "c17729b9-8366-452e-9fec-275a456dee9a": {
        "prompt": "Ordena estos modelos de MAYOR a MENOR responsabilidad del cliente.",
        "x": "Cada escalón entrega más de la pila al proveedor. Los datos y la identidad siempre siguen siendo tuyos.",
        "items": [
          "En las instalaciones (on-premises)",
          "IaaS",
          "PaaS",
          "SaaS"
        ]
      }
    }
  },
  "lx-cli": {
    "title": "Línea de comandos y sistema de archivos",
    "summary": "Navegar, crear, mover y encontrar archivos desde el shell.",
    "cards": {
      "03917864-f0eb-43dc-8620-99ff66e4e85b": {
        "q": "¿Qué imprime `pwd`?",
        "a": "El directorio de trabajo actual como ruta absoluta",
        "x": "pwd = «print working directory». Responde «¿dónde estoy?», por ejemplo /home/ana.",
        "wrong": [
          "El directorio padre de donde estés",
          "La variable PATH",
          "El nombre de usuario con sesión iniciada"
        ]
      },
      "9c98982b-4bd4-4e41-9e2a-79e07b96781d": {
        "q": "¿Qué comando lista archivos con detalle, incluidos los ocultos?",
        "a": "`ls -la` (en este modelo)",
        "x": "-l es el formato largo, -a muestra los dotfiles (nombres que empiezan con .).",
        "wrong": [
          "`ls`",
          "`ls -R`",
          "`dir /a`"
        ]
      },
      "a544c276-ea70-4c89-ba56-3b04d4a49879": {
        "q": "¿Cuál es la diferencia entre una ruta absoluta y una relativa?",
        "a": "La absoluta empieza en / (raíz); la relativa parte del directorio actual",
        "x": "/etc/ssh funciona desde cualquier lugar; ../logs solo funciona desde el lugar correcto.",
        "wrong": [
          "Las rutas absolutas siempre son más cortas que las relativas, por definición, en todos los casos",
          "Las rutas relativas siempre empiezan con ~",
          "No hay diferencia en Linux"
        ]
      },
      "f3458a32-9374-4b0b-9bc0-2b013d949c41": {
        "q": "¿Qué hace `cd ~`?",
        "a": "Va a tu directorio personal (home)",
        "x": "~ se expande a $HOME. `cd` solo hace lo mismo.",
        "wrong": [
          "Va a la raíz /",
          "Sube un nivel",
          "Imprime la ruta del directorio personal"
        ]
      },
      "5a3a1ee2-3d06-4257-a6cf-5f919b025f01": {
        "q": "¿Qué comando crea directorios anidados en un solo paso?",
        "a": "`mkdir -p projects/2026/q1`",
        "x": "-p crea los padres que falten y no da error si el directorio ya existe.",
        "wrong": [
          "`mkdir -r projects/2026/q1` (la forma habitual)",
          "`md -p projects/2026/q1` (en un uso corriente)",
          "`touch -d projects/2026/q1` (la variante habitual)"
        ]
      },
      "56f910bc-f425-4ab9-a703-8cd07da3f5d5": {
        "q": "¿Qué hace `rm -rf dir/` y por qué es peligroso?",
        "a": "Elimina dir/ de forma recursiva y forzada, sin preguntar y sin vuelta atrás",
        "x": "-r entra en los subdirectorios, -f salta la confirmación. No hay papelera.",
        "wrong": [
          "Mueve dir/ a la papelera del escritorio para poder restaurarlo",
          "Renombra dir/ a dir.bak",
          "Primero comprime dir/"
        ]
      },
      "ae0df666-98fd-4546-b9f2-885ad247a45f": {
        "q": "¿Cómo encuentras un archivo llamado «app.log» en cualquier lugar bajo /var?",
        "a": "`find /var -name \"app.log\"`",
        "x": "find recorre el árbol; -name coincide con el nombre base. Entrecomilla el patrón para que el shell no lo expanda.",
        "wrong": [
          "`locate -r /var/app.log` (en un uso corriente)",
          "`grep -r \"app.log\" /var`, buscando el nombre en el contenido de los archivos",
          "`ls -R /var | app.log`"
        ]
      },
      "20d166e6-25a1-40a0-b382-07658e36830a": {
        "q": "¿Qué te muestra `man ls`?",
        "a": "La página del manual que documenta ls",
        "x": "Las páginas man son la documentación integrada: q sale, / busca dentro.",
        "wrong": [
          "Las últimas 10 líneas de la salida de ls",
          "Una lista de procesos en ejecución, en este despliegue",
          "El código fuente de ls"
        ]
      },
      "d2194093-194f-424e-aab9-eebec66b89d2": {
        "q": "¿Qué hace pulsar Tab en un shell?",
        "a": "Autocompleta la palabra actual",
        "x": "Púlsalo dos veces para listar candidatos. Funciona con comandos, rutas y (a menudo) opciones.",
        "wrong": [
          "Envía SIGINT al trabajo en primer plano",
          "Limpia la pantalla",
          "Cambia al usuario anterior"
        ]
      },
      "11b318ae-b793-4e99-99ab-6c5a85e48554": {
        "q": "¿Cómo vuelves a ejecutar el comando anterior con sudo?",
        "a": "`sudo !!`",
        "x": "!! se expande al último comando: el clásico arreglo de «permiso denegado, inténtalo otra vez».",
        "wrong": [
          "`sudo -r` (en la práctica habitual)",
          "`!! sudo` (en el uso diario)",
          "`redo sudo`"
        ]
      }
    },
    "puzzles": {}
  }
};
