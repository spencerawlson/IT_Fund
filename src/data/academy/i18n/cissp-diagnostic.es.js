// Traducción al español de las 41 preguntas del diagnóstico CISSP
// (src/data/academy/cisspPhase2.js, cada objetivo cubierto, al menos 5
// por dominio; el dominio 2 tiene 6). SOLO FUENTE DE AUTOR:
// la lee scripts/export-content-lib.mjs, que la coloca en
// backend/data/content.json (cisspPhase2.diagnosticI18n.es) detrás de la
// API de contenido — nunca importarla desde el código de la aplicación,
// las preguntas del diagnóstico no deben entrar en el paquete público
// (misma regla que cissp-judgment.es.js).
// Regla del UUID compartido: cada traducción recubre el UUID inglés de la
// misma pregunta, opciones en el mismo orden (correctIndex sin cambios),
// nunca un UUID nuevo. Comandos, código y siglas de examen (MFA, DLP, SSD,
// BIA, SIEM, SBOM…) quedan en inglés. Longitudes de opciones equilibradas:
// la respuesta correcta nunca es la más larga y la más corta vale al menos
// el 80 % de la más larga (lo controla el exportador).
export default {
  "b2d4d0d6-cf03-46dc-bb42-097fc7493150": {
    "stem": "Una unidad de negocio quiere lanzar una aplicación para clientes que contradice la política de seguridad aprobada. ¿Quién debe decidir si se lanza?",
    "options": [
      { "text": "El propietario responsable, mediante una excepción gobernada con riesgo aceptado por escrito", "rationale": "Correcto: una excepción a la política es una decisión de riesgo gobernada del propietario responsable, no un atajo silencioso." },
      { "text": "El equipo de seguridad, reescribiendo en silencio la política para adaptarla al lanzamiento previsto", "rationale": "Incorrecto: reescribir la política en silencio elimina el gobierno en lugar de aceptar el riesgo formalmente." },
      { "text": "Los desarrolladores, porque conocen la aplicación mejor que nadie dentro de la empresa entera", "rationale": "Incorrecto: la experiencia técnica no otorga la autoridad de aceptar un riesgo de negocio por la organización." },
      { "text": "Nadie: primero se lanza y después se revisa el conflicto con la política en una revisión posterior", "rationale": "Incorrecto: lanzar antes de decidir convierte la revisión en el registro de un riesgo ya asumido sin autorización." }
    ],
    "takeaway": "Las excepciones a la política son decisiones de riesgo gobernadas del propietario responsable, no atajos silenciosos."
  },
  "1aa0a64f-e642-4f2d-9d20-64860628725a": {
    "stem": "Un registro de riesgos califica una amenaza de alto impacto pero muy improbable, y un control costaría más que la pérdida esperada. ¿Cuál es la mejor respuesta de gestión?",
    "options": [
      { "text": "Comprar el control de todos modos, porque un alto impacto siempre justifica cualquier coste posible", "rationale": "Incorrecto: el impacto por sí solo no justifica un control más caro que la pérdida esperada; el tratamiento debe ser proporcionado." },
      { "text": "Aceptar o vigilar el riesgo formalmente, con revisión prevista si cambia la probabilidad", "rationale": "Correcto: el tratamiento del riesgo es proporcionado —coste, probabilidad e impacto juntos— y queda registrado formalmente." },
      { "text": "Transferir el riesgo con un seguro sin analizar la cobertura realmente obtenida para la empresa", "rationale": "Incorrecto: una transferencia sin análisis de cobertura puede dejar la exposición intacta con una falsa sensación de seguridad." },
      { "text": "Ignorar el riesgo, porque los riesgos improbables nunca exigen una decisión registrada formalmente", "rationale": "Incorrecto: ignorar sin decisión registrada no es aceptar el riesgo, es ausencia de gobierno." }
    ],
    "takeaway": "El tratamiento del riesgo es proporcionado: coste, probabilidad e impacto juntos, registrados formalmente."
  },
  "56ae2fcc-67b0-46cd-a4b4-11a223d0dff1": {
    "stem": "Datos de clientes recogidos para facturación son pedidos por marketing para elaborar perfiles, sin consentimiento para esa finalidad. ¿Qué rige primero?",
    "options": [
      { "text": "Si marketing puede cifrar la exportación antes de transferirla a sus propias herramientas internas", "rationale": "Incorrecto: el cifrado protege la transferencia, pero no crea el derecho de usar los datos para otra finalidad." },
      { "text": "Si el sistema de facturación puede técnicamente producir el archivo que marketing ha solicitado", "rationale": "Incorrecto: la viabilidad técnica no dice nada sobre la licitud del tratamiento previsto para esos datos." },
      { "text": "La limitación de finalidad y la base jurídica del tratamiento de esos datos personales concretos", "rationale": "Correcto: la finalidad lícita va antes que la capacidad técnica de compartir los datos." },
      { "text": "Si los competidores ya elaboran perfiles de sus propios clientes de esta misma manera exacta", "rationale": "Incorrecto: la práctica de los competidores no es ni un consentimiento ni una base jurídica para tu tratamiento." }
    ],
    "takeaway": "La finalidad lícita va antes que la capacidad técnica de compartir los datos."
  },
  "a9e9d0ef-20ef-4bc2-8c1a-f09dac60c448": {
    "stem": "Durante un desastre, ¿qué documento decide qué procesos de negocio se recuperan primero y con qué rapidez?",
    "options": [
      { "text": "La guía de respuesta a incidentes para malware en los puestos de oficina de los empleados", "rationale": "Incorrecto: una guía antimalware trata un tipo de incidente, no las prioridades de recuperación del negocio." },
      { "text": "El contrato de soporte del proveedor para el equipo de copias de seguridad del bastidor", "rationale": "Incorrecto: un contrato de soporte describe un servicio técnico, no el orden de recuperación de la empresa." },
      { "text": "La política de uso aceptable firmada por los empleados al incorporarse a la empresa actual", "rationale": "Incorrecto: la política de uso rige conductas; no fija ninguna prioridad de recuperación." },
      { "text": "El análisis de impacto (BIA), con prioridades y objetivos de tiempo de recuperación", "rationale": "Correcto: el BIA fija las prioridades y los objetivos de recuperación; los planes técnicos se derivan de él." }
    ],
    "takeaway": "El BIA fija las prioridades y los objetivos de recuperación; los planes técnicos se derivan de él."
  },
  "495a575c-627e-4b72-8468-d81474ff6ba6": {
    "stem": "Un nuevo empleado de finanzas manejará pagos. ¿Qué control de personal importa más antes de conceder el acceso?",
    "options": [
      { "text": "Una verificación de antecedentes proporcionada al puesto, más la separación de funciones clave", "rationale": "Correcto: verifica la confianza que el puesto exige y diseña las funciones para que una sola persona no actúe sola." },
      { "text": "Una política de uso aceptable firmada y una fotografía para la tarjeta del personal interno", "rationale": "Incorrecto: una tarjeta y una firma no verifican la idoneidad para un puesto de confianza financiera." },
      { "text": "Una contraseña más larga que la exigida a los demás empleados de la empresa en su trabajo diario", "rationale": "Incorrecto: la longitud de la contraseña no sustituye la verificación de antecedentes ni la separación de funciones." },
      { "text": "Un periodo de prueba con acceso completo para no retrasar el trabajo del equipo de finanzas", "rationale": "Incorrecto: conceder primero el acceso completo invierte el orden de los controles en un puesto sensible." }
    ],
    "takeaway": "Verifica la confianza que el puesto exige y diseña las funciones para que una sola persona no actúe sola."
  },
  "3ed81bfc-6747-4ef3-b74d-0eeb25e74daa": {
    "stem": "Nadie puede enumerar dónde se guardan los registros de clientes entre las herramientas SaaS. ¿Cuál es el primer paso de seguridad de activos?",
    "options": [
      { "text": "Cifrar cada inquilino SaaS antes de saber qué datos guarda realmente cada uno de ellos hoy", "rationale": "Incorrecto: cifrar sin inventario protege al azar; no sabes dónde están los datos ni quién responde por ellos." },
      { "text": "Inventariar y clasificar los datos y sus ubicaciones, con propietarios responsables asignados", "rationale": "Correcto: no puedes proteger ni gobernar datos que no has inventariado y clasificado." },
      { "text": "Prohibir todas las herramientas SaaS hasta que el equipo de seguridad apruebe cada una de ellas", "rationale": "Incorrecto: una prohibición general sin inventario sigue sin decir dónde están los registros de clientes." },
      { "text": "Pedir a los proveedores que clasifiquen en tu lugar los datos que alojan para tu empresa", "rationale": "Incorrecto: la clasificación y la responsabilidad quedan en el propietario de los datos, no en el proveedor." }
    ],
    "takeaway": "No puedes proteger ni gobernar datos que no has inventariado y clasificado."
  },
  "d8c54b36-9f87-4d88-ae05-8358b9bebcd5": {
    "stem": "Una base de datos de clientes tiene un propietario del negocio responsable, un administrador que revisa las solicitudes de acceso y personal de TI que gestiona las copias. ¿Quién decide su clasificación y quién puede usarla?",
    "options": [
      { "text": "Los custodios de TI que gestionan las copias, ya que operan cada día los sistemas que la almacenan", "rationale": "Incorrecto: los custodios operan y protegen los sistemas, pero aplican las decisiones del propietario; no fijan la clasificación ni aprueban el uso." },
      { "text": "El administrador de datos que revisa las solicitudes de acceso, ya que allí se decide el manejo diario", "rationale": "Incorrecto: el administrador supervisa la calidad del manejo diario y el flujo de accesos, bajo la clasificación y aprobaciones del propietario." },
      { "text": "El propietario de los datos responsable, que clasifica los datos y aprueba quién puede usarlos", "rationale": "Correcto: la clasificación y el uso autorizado son decisiones del propietario de los datos; la administración y la custodia las ejecutan." },
      { "text": "El personal que usa la base de datos con más frecuencia, ya que el uso diario lo convierte en dueño", "rationale": "Incorrecto: el uso frecuente no otorga propiedad; los usuarios trabajan dentro de la clasificación y el acceso aprobados por el propietario." }
    ],
    "takeaway": "Los propietarios deciden la clasificación y el uso; los administradores supervisan el manejo; los custodios operan los sistemas."
  },
  "968b0d7f-e11c-4c23-af19-94b715aae921": {
    "stem": "Un formulario recoge fecha de nacimiento, ingresos y notas de salud para reservar un corte de pelo. ¿Qué principio se viola?",
    "options": [
      { "text": "La conservación de datos: los registros deben guardarse al menos siete años completos siempre", "rationale": "Incorrecto: el plazo de conservación no es el problema; lo es la cantidad recogida para la finalidad." },
      { "text": "La portabilidad de datos: los clientes deben exportar sus registros en formatos abiertos", "rationale": "Incorrecto: la portabilidad trata de exportar datos, no del exceso de recogida en el formulario." },
      { "text": "La minimización de datos: recoger solo lo que la finalidad realmente requiere para funcionar", "rationale": "Correcto: recoge el mínimo que la finalidad necesita; el exceso de datos es exceso de riesgo." },
      { "text": "La soberanía de datos: los registros deben permanecer en el país de recogida original inicial", "rationale": "Incorrecto: el lugar de almacenamiento no corrige una recogida desproporcionada para una reserva." }
    ],
    "takeaway": "Recoge el mínimo que la finalidad necesita; el exceso de datos es exceso de riesgo."
  },
  "50388e88-6d2b-4f6d-a03a-05d0a43a967a": {
    "stem": "Legal impone una retención legal (legal hold) sobre mensajes que un trabajo de retención borra esta noche, copias de seguridad incluidas. ¿Qué debe ocurrir?",
    "options": [
      { "text": "Borrar las copias según lo previsto, porque la retención solo cubre los sistemas activos vivos", "rationale": "Incorrecto: la obligación sigue a los datos hasta las copias de seguridad y los archivos que los contienen." },
      { "text": "Restaurar todas las copias en un servidor nuevo antes de contar nada al departamento legal", "rationale": "Incorrecto: restaurar todo crea copias sensibles nuevas y actúa antes de confirmar el alcance con Legal." },
      { "text": "Cifrar las copias de seguridad y destruir las claves según el calendario de retención inicial", "rationale": "Incorrecto: destruir las claves destruye la prueba retenida tan seguro como borrar los datos." },
      { "text": "Suspender el borrado de cada copia incluida y documentar la conservación realizada", "rationale": "Correcto: una retención legal sigue a los datos hasta las copias de seguridad y los archivos." }
    ],
    "takeaway": "Una retención legal sigue a los datos hasta las copias de seguridad y los archivos."
  },
  "031f75d4-e6ed-4d9f-b510-8e1bed1aaa08": {
    "stem": "Archivos confidenciales se comparten fuera sin etiquetas, y el DLP solo actúa sobre archivos etiquetados. ¿Cuál es la mejor primera corrección?",
    "options": [
      { "text": "Etiquetas por defecto en el flujo y barreras de protección en el punto de compartición externa", "rationale": "Correcto: los controles de manejo deben actuar en el momento de compartir, no depender de la memoria." },
      { "text": "Sancionar a quienes compartieron archivos y recordar a todos que etiquetar importa de verdad", "rationale": "Incorrecto: sancionar después no corrige un flujo que deja salir archivos sin etiqueta." },
      { "text": "Comprar más licencias de DLP para analizar cada día más archivos sin etiquetar en la empresa", "rationale": "Incorrecto: analizar más archivos sin etiqueta sigue sin dar al DLP la señal sobre la que actúa." },
      { "text": "Reetiquetar el archivo histórico una sola vez y declarar el programa terminado ante la dirección", "rationale": "Incorrecto: reetiquetar el archivo una vez no cambia nada en las comparticiones externas de mañana." }
    ],
    "takeaway": "Los controles de manejo deben actuar en el momento de compartir, no depender de la memoria."
  },
  "5344c916-4cc0-4f69-bb59-380559a18100": {
    "stem": "SSD arrendados que contuvieron historiales de pacientes deben devolverse. Se ofrece una sola sobrescritura. ¿Cuál es la mejor acción?",
    "options": [
      { "text": "Desmagnetizar cada SSD y registrar los números de serie antes de devolver las unidades al arrendador", "rationale": "Incorrecto: la desmagnetización no funciona en la memoria flash de un SSD; el medio exige otro método." },
      { "text": "Borrado criptográfico o saneamiento verificable; destruir lo que no pueda verificarse bien", "rationale": "Correcto: el saneamiento depende del medio: purgar de forma verificable o destruir, con prueba por número de serie." },
      { "text": "Aceptar la sobrescritura y comprobar por muestreo algunas unidades en busca de datos legibles", "rationale": "Incorrecto: una sobrescritura en SSD no es fiable por la nivelación de desgaste, y el muestreo no prueba nada." },
      { "text": "Guardar las unidades para siempre en una caja fuerte cerrada en lugar de devolverlas al arrendador", "rationale": "Incorrecto: guardar indefinidamente unidades arrendadas no es saneamiento ni disposición gobernada de datos." }
    ],
    "takeaway": "El saneamiento depende del medio: purgar de forma verificable o destruir, con prueba por número de serie."
  },
  "ded67a78-d04b-4b22-b6c9-563cf5245e58": {
    "stem": "Un sistema concede el acceso cuando su servicio de autorización no responde, para evitar la indisponibilidad. ¿Qué principio de diseño falla?",
    "options": [
      { "text": "La defensa en profundidad: varias capas independientes protegen el mismo activo sensible interno", "rationale": "Incorrecto: el problema no es el número de capas, sino el comportamiento cuando una capa cae." },
      { "text": "El mínimo privilegio: los usuarios reciben solo el acceso que su función requiere en la empresa", "rationale": "Incorrecto: el mínimo privilegio dimensiona los derechos; aquí el fallo abre el acceso en lugar de cerrarlo." },
      { "text": "El fallo seguro (fail secure): ante un fallo, denegar por defecto en activos protegidos", "rationale": "Correcto: fallar abierto convierte una caída en una elusión de la autorización." },
      { "text": "La separación de funciones: ninguna persona sola completa una acción sensible hasta su final", "rationale": "Incorrecto: la separación de funciones reparte acciones entre personas; no rige el defecto ante un fallo." }
    ],
    "takeaway": "Fallar abierto convierte una caída en una elusión de la autorización."
  },
  "1dc3a68a-bbe0-4f42-ad3d-38fa489ca8c2": {
    "stem": "Las claves de cifrado se guardan junto a las copias cifradas de la base de datos que protegen. ¿Cuál es el defecto central?",
    "options": [
      { "text": "Las claves son demasiado cortas para resistir los ataques de fuerza bruta de criminales decididos", "rationale": "Incorrecto: nada indica un problema de longitud de clave; el defecto es su ubicación, no su tamaño." },
      { "text": "Las copias de seguridad nunca deberían cifrarse, solo se cifran las bases de producción vivas", "rationale": "Incorrecto: las copias contienen los mismos datos y exigen la misma protección que producción." },
      { "text": "Las claves deben rotarse cada día o el cifrado deja de ser válido para proteger los datos", "rationale": "Incorrecto: la rotación diaria no es necesaria y no corregiría la convivencia de claves y datos." },
      { "text": "El compromiso de las claves y el de los datos se convierten en un mismo y único evento", "rationale": "Correcto: las claves necesitan custodia separada, idealmente un HSM o un servicio de claves gestionado." }
    ],
    "takeaway": "Las claves necesitan custodia separada, idealmente un HSM o un servicio de claves gestionado."
  },
  "a6719900-095d-4c25-b76c-1e75310e77bd": {
    "stem": "Dos partes necesitan un secreto compartido por una red no confiable, sin contacto previo. ¿Qué mecanismo encaja?",
    "options": [
      { "text": "Intercambio de claves asimétrico o certificados para establecer una clave de sesión simétrica", "rationale": "Correcto: la criptografía asimétrica resuelve la distribución de claves; la simétrica hace el trabajo pesado." },
      { "text": "Enviar una clave simétrica por correo y confirmar su recepción mediante una llamada telefónica", "rationale": "Incorrecto: la clave viaja en claro por la red no confiable; la confirmación telefónica no cambia eso." },
      { "text": "Usar la misma contraseña en ambos sistemas y aplicarle un hash con una sal aleatoria añadida", "rationale": "Incorrecto: una contraseña compartida sin canal seguro vuelve al problema de distribución por resolver." },
      { "text": "Cifrar con una clave pública y descifrar después con la misma clave pública compartida antes", "rationale": "Incorrecto: lo cifrado con la clave pública se descifra con la clave privada correspondiente, no con la pública." }
    ],
    "takeaway": "La criptografía asimétrica resuelve la distribución de claves; la simétrica hace el trabajo pesado."
  },
  "e9c5b0b7-a83b-4ff4-9a15-238c3bca0cf3": {
    "stem": "La puerta de un centro de datos debe desbloquearse con la alarma de incendio, pero proteger los servidores del robo. ¿Cómo se reconcilia?",
    "options": [
      { "text": "Puertas que permanecen cerradas ante un fallo hasta que los bomberos llegan al lugar del siniestro", "rationale": "Incorrecto: bloquear la evacuación pone vidas en peligro; la seguridad de las personas manda en la puerta." },
      { "text": "Salida libre para personas, detección por capas y bastidores cerrados para activos", "rationale": "Correcto: la seguridad de la vida gana en la puerta; la protección de activos pasa a capas internas." },
      { "text": "Retirar por completo las cerraduras y confiar en las cámaras para disuadir cualquier robo interno", "rationale": "Incorrecto: las cámaras registran el robo, no protegen los activos una vez abierta la puerta." },
      { "text": "Dar a cada empleado una llave maestra reservada a la evacuación de emergencia del edificio entero", "rationale": "Incorrecto: repartir llaves maestras destruye el control de acceso permanentemente por una necesidad de evacuación." }
    ],
    "takeaway": "La seguridad de la vida gana en la puerta; la protección de activos pasa a capas internas."
  },
  "a0780169-9cbc-4191-b88b-14bf16f0df9a": {
    "stem": "Una carga de trabajo en la nube es alcanzable desde Internet, con una red plana detrás. ¿Cuál es la mejor corrección de arquitectura?",
    "options": [
      { "text": "Añadir un segundo cortafuegos de otro proveedor delante del primero ya instalado en el perímetro", "rationale": "Incorrecto: apilar cortafuegos en el perímetro deja intacta la red plana detrás de ellos." },
      { "text": "Mover la carga a una instancia mayor con mucha más capacidad de red disponible para el tráfico", "rationale": "Incorrecto: la capacidad no cambia la exposición ni el movimiento lateral en una red plana." },
      { "text": "Segmentar por zona de confianza, denegar por defecto y mediar el acceso entre niveles internos", "rationale": "Correcto: la segmentación contiene el compromiso; una red plana le da a dónde ir en todas partes." },
      { "text": "Renombrar los hosts para que los atacantes no adivinen qué sistemas importan más en la red", "rationale": "Incorrecto: la oscuridad de los nombres no es una frontera; los sistemas siguen alcanzables y planos." }
    ],
    "takeaway": "La segmentación contiene el compromiso; una red plana le da a dónde ir en todas partes."
  },
  "26454621-076d-4344-8985-16b0c549ef15": {
    "stem": "Las sucursales se conectan por Internet a las aplicaciones de la sede. ¿Qué diseño protege mejor el tráfico?",
    "options": [
      { "text": "Direcciones IP privadas, porque no pueden enrutarse por la red pública de Internet en absoluto", "rationale": "Incorrecto: el direccionamiento privado no cifra nada; el tráfico cruza Internet en claro sin túnel." },
      { "text": "Una única contraseña compartida para todos los routers y cortafuegos de las sucursales del grupo", "rationale": "Incorrecto: un secreto compartido en todas partes convierte un compromiso en el de todas las sucursales." },
      { "text": "Redirección de puertos desde la sede hacia cada servidor de sucursal expuesto en Internet", "rationale": "Incorrecto: exponer cada servidor multiplica la superficie de ataque en lugar de proteger el tráfico entre sedes." },
      { "text": "Túneles cifrados de sitio a sitio, con segmentación en cada frontera de la red corporativa", "rationale": "Correcto: confidencialidad e integridad en tránsito, más fronteras que contienen los fallos." }
    ],
    "takeaway": "Confidencialidad e integridad en tránsito, más fronteras que contienen los fallos."
  },
  "aa0b30d7-d97b-458a-bf5d-c0d677bf115f": {
    "stem": "Los usuarios de la red local de la oficina pueden alcanzar directamente las interfaces de gestión de los servidores. ¿Qué debe cambiar?",
    "options": [
      { "text": "Plano de gestión en red restringida separada, accesible mediante host de salto", "rationale": "Correcto: separa el plano de gestión; la propia alcanzabilidad es la exposición." },
      { "text": "Interfaces de gestión renombradas con nombres de host oscuros e imposibles de adivinar jamás", "rationale": "Incorrecto: renombrar no retira la alcanzabilidad; un escaneo de la red encuentra las interfaces." },
      { "text": "Contraseñas más fuertes en las mismas interfaces de gestión alcanzables por todo el mundo interno", "rationale": "Incorrecto: contraseñas más fuertes dejan la superficie alcanzable desde cada puesto de la oficina." },
      { "text": "Un aviso que pida a los usuarios no abrir las páginas de gestión de los servidores internos", "rationale": "Incorrecto: un aviso no controla nada; el acceso técnico sigue abierto a toda la red local." }
    ],
    "takeaway": "Separa el plano de gestión; la propia alcanzabilidad es la exposición."
  },
  "2e864309-f71c-41e7-9214-f1aad448cb27": {
    "stem": "Una aplicación antigua envía credenciales por Telnet dentro de la red local. ¿Cuál es la mejor respuesta de gestión?",
    "options": [
      { "text": "Aceptarlo, porque las redes internas son de confianza por definición dentro de la empresa actual", "rationale": "Incorrecto: interno no significa seguro; la escucha y el movimiento lateral también son internos." },
      { "text": "Sustituirla o tunelizarla: credenciales en claro inaceptables incluso en red local", "rationale": "Correcto: interno no significa seguro; la escucha y el movimiento lateral también son internos." },
      { "text": "Cambiar el puerto de Telnet para que los escáneres no encuentren fácilmente el servicio expuesto", "rationale": "Incorrecto: cambiar el puerto oculta el servicio a escaneos superficiales, pero las credenciales siguen en claro." },
      { "text": "Exigir contraseñas más largas para compensar la transmisión en claro de las credenciales usadas", "rationale": "Incorrecto: una contraseña más larga interceptada en claro sigue siendo una contraseña interceptada." }
    ],
    "takeaway": "Interno no significa seguro; la escucha y el movimiento lateral también son internos."
  },
  "c3759f41-5c4f-4dd3-9a94-56a0c5b6e0c4": {
    "stem": "Se está suplantando el correo de tu dominio. ¿Qué controles autentican tu correo saliente?",
    "options": [
      { "text": "Certificados TLS en el servidor de correo y un nombre de dominio más largo y difícil de adivinar", "rationale": "Incorrecto: TLS protege el transporte entre servidores; no autentica el dominio remitente ante los destinatarios." },
      { "text": "Una regla de cortafuegos que bloquee el correo entrante procedente de países desconocidos aquí", "rationale": "Incorrecto: filtrar lo entrante no prueba nada a los destinatarios sobre la autenticidad de tus envíos." },
      { "text": "SPF, firma DKIM y una política DMARC que los destinatarios puedan aplicar al recibir correo", "rationale": "Correcto: SPF, DKIM y DMARC juntos permiten a los destinatarios verificar tu correo." },
      { "text": "Archivar todo el correo enviado para poder repudiar después los mensajes suplantados recibidos", "rationale": "Incorrecto: el archivo ayuda a posteriori, pero no impide que los destinatarios acepten la suplantación." }
    ],
    "takeaway": "SPF, DKIM y DMARC juntos permiten a los destinatarios verificar tu correo."
  },
  "dd7e45f4-e119-416b-a3d8-f4e5a52704e0": {
    "stem": "El personal remoto necesita una sola aplicación interna, no toda la red. ¿Qué modelo de acceso encaja mejor?",
    "options": [
      { "text": "Una VPN de túnel completo que da el mismo alcance que estar sentado en la propia oficina central", "rationale": "Incorrecto: el túnel completo concede toda la red para una necesidad de una sola aplicación." },
      { "text": "Redirigir el puerto de la aplicación directamente hacia la red pública de Internet abierta", "rationale": "Incorrecto: exponer la aplicación a todo Internet cambia un problema de acceso por uno de exposición." },
      { "text": "Un host de escritorio remoto compartido, con una sola cuenta para todo el equipo implicado", "rationale": "Incorrecto: una cuenta compartida destruye la imputabilidad y da a cada uno los derechos de todos." },
      { "text": "Acceso por aplicación, con controles de identidad y dispositivo, sin una VPN amplia general", "rationale": "Correcto: concede la aplicación, no la red: mínimo privilegio en el borde." }
    ],
    "takeaway": "Concede la aplicación, no la red: mínimo privilegio en el borde."
  },
  "2f90a3e7-8b23-4b83-8a18-daa60fd2e944": {
    "stem": "Un empleado cambia de equipo y conserva las aprobaciones del equipo anterior más las del nuevo. ¿Qué es esto y cuál es la corrección?",
    "options": [
      { "text": "Acumulación de privilegios; retirar el acceso anterior, aprobar el nuevo y recertificar", "rationale": "Correcto: un traslado es una baja más un alta, no una simple suma de derechos." },
      { "text": "Una cuenta dormida; rotar la contraseña y revisar la situación el año que viene con calma total", "rationale": "Incorrecto: la cuenta está activa y sobreprivilegiada; esperar un año deja abierto el conflicto de aprobaciones." },
      { "text": "Una deriva de federación; reemitir las aserciones desde el proveedor de identidad central interno", "rationale": "Incorrecto: la federación no es la causa; lo son los derechos conservados tras el traslado." },
      { "text": "Separación de funciones; añadir un segundo aprobador a cada transacción que haga el empleado", "rationale": "Incorrecto: añadir un aprobador preserva la combinación tóxica en lugar de retirar el acceso anterior." }
    ],
    "takeaway": "Los traslados son eventos de baja más alta."
  },
  "8de98c61-72bc-4ccc-a6e1-5e7aee6eff47": {
    "stem": "Los atacantes inundan al personal con solicitudes de aprobación MFA hasta que alguien aprueba. ¿Qué corrección ataca el ataque?",
    "options": [
      { "text": "Contraseñas más largas, para que las solicitudes aparezcan con menos frecuencia durante el día", "rationale": "Incorrecto: la longitud de la contraseña no cambia una aprobación MFA arrancada por cansancio." },
      { "text": "Coincidencia de número o MFA resistente al phishing, más limitación de las solicitudes enviadas", "rationale": "Correcto: la fatiga MFA es un defecto de diseño; vincula la aprobación al inicio de sesión real." },
      { "text": "Más solicitudes push, para que los empleados practiquen aprobarlas rápidamente sin pensar mucho", "rationale": "Incorrecto: entrenar la aprobación refleja es exactamente la conducta que el ataque explota." },
      { "text": "Retirar el MFA por la noche, cuando los empleados están cansados y menos atentos a las solicitudes", "rationale": "Incorrecto: retirar el control en las horas vulnerables abre la ventana que el atacante espera." }
    ],
    "takeaway": "La fatiga MFA es un defecto de diseño; vincula la aprobación al inicio de sesión real."
  },
  "c8617a87-9a98-4d2d-81ca-f03211b15cb4": {
    "stem": "El acceso depende del departamento, el dispositivo gestionado, la ubicación y el importe de la transacción. ¿Qué modelo es este?",
    "options": [
      { "text": "Control de acceso basado en roles, concedido solo según la función dentro de la organización", "rationale": "Incorrecto: los roles por sí solos no tienen en cuenta el dispositivo, la ubicación ni el importe." },
      { "text": "Control de acceso discrecional, donde el propietario de los datos decide cada acceso concreto", "rationale": "Incorrecto: la discreción del propietario no describe una decisión basada en el contexto de la solicitud." },
      { "text": "Control de acceso basado en atributos (ABAC), evaluando sujeto, recurso y contexto completo", "rationale": "Correcto: cuando decide el contexto, ABAC encaja; los roles solos son demasiado gruesos." },
      { "text": "Control de acceso obligatorio, donde las etiquetas y las habilitaciones deciden el acceso final", "rationale": "Incorrecto: etiquetas y habilitaciones no cubren el dispositivo, la ubicación ni el importe de la transacción." }
    ],
    "takeaway": "Cuando decide el contexto, ABAC encaja; los roles solos son demasiado gruesos."
  },
  "c29e876b-728a-4cea-85b5-b0af590a2b27": {
    "stem": "Los administradores tienen derechos permanentes de administrador de dominio, por si acaso. ¿Cuál es el mejor sustituto?",
    "options": [
      { "text": "Una cuenta de administrador compartida, protegida por una contraseña muy larga y bien guardada", "rationale": "Incorrecto: una cuenta compartida destruye la imputabilidad y concentra el riesgo en un solo secreto." },
      { "text": "Derechos de administrador limitados a los días laborables y al horario de oficina solamente", "rationale": "Incorrecto: limitar las horas deja el privilegio permanente durante todas las horas de trabajo." },
      { "text": "Cuentas de administrador renombradas para que los atacantes no adivinen sus nombres de usuario", "rationale": "Incorrecto: renombrar cuentas no retira ningún privilegio; la oscuridad no es un control." },
      { "text": "Elevación justo a tiempo: temporal, ligada a la tarea, aprobada y registrada en los registros", "rationale": "Correcto: el privilegio permanente convierte cualquier cuenta robada en un dominio robado." }
    ],
    "takeaway": "El privilegio permanente convierte cualquier cuenta robada en un dominio robado."
  },
  "7abc336e-bdbd-46d5-8682-91c490bc847f": {
    "stem": "Los gerentes aprueban 300 derechos en diez minutos, incluidos derechos de administrador dormidos. ¿Cuál es el mejor paso siguiente?",
    "options": [
      { "text": "Repetir con datos de uso y riesgo; el privilegio dormido caduca salvo justificación", "rationale": "Correcto: una revisión que nadie lee es papeleo, no un control." },
      { "text": "Aceptar la revisión, porque los gerentes son responsables de las aprobaciones que firman siempre", "rationale": "Incorrecto: la responsabilidad sin examen real deja los derechos dormidos en su sitio indefinidamente." },
      { "text": "Retirar de inmediato los 300 derechos y restaurarlos después a simple petición de los equipos", "rationale": "Incorrecto: retirarlo todo sin discernimiento rompe el trabajo legítimo e invita a una restauración en bloque." },
      { "text": "Formar a los gerentes y exigir atestaciones firmadas solo en el próximo ciclo de revisión anual", "rationale": "Incorrecto: esperar al próximo ciclo deja activos entre tanto los derechos de administrador dormidos." }
    ],
    "takeaway": "Una revisión que nadie lee es papeleo, no un control."
  },
  "f8c71dec-8dbf-49ec-8110-42db421ad06c": {
    "stem": "Una prueba de penetración se limita al nivel web, mientras la base de datos de pagos detrás queda exenta. ¿Cuál es el defecto?",
    "options": [
      { "text": "La prueba debería ser de caja negra, para que los probadores no sepan nada de antemano aquí", "rationale": "Incorrecto: el conocimiento de los probadores no corrige un alcance que excluye el objetivo real." },
      { "text": "El alcance excluye el activo cuyo compromiso define el riesgo de todo el conjunto probado", "rationale": "Correcto: el alcance sigue al riesgo y a los flujos de datos, no a la comodidad." },
      { "text": "La prueba necesita más probadores asignados al mismo nivel web ya cubierto por el equipo", "rationale": "Incorrecto: añadir probadores al nivel web sigue sin probar el camino hacia los datos de pago." },
      { "text": "Los hallazgos deberían ordenarse por puntuación CVSS antes que por impacto en el negocio", "rationale": "Incorrecto: el orden de los hallazgos no repara un alcance que excluye el activo crítico." }
    ],
    "takeaway": "El alcance sigue al riesgo y a los flujos de datos, no a la comodidad."
  },
  "8cdbf2cc-68d7-47cc-a29b-a58be6cf578f": {
    "stem": "Los escaneos externos parecen limpios, pero faltan parches locales en los mismos servidores. ¿Cuál es la mejor mejora?",
    "options": [
      { "text": "Escanear a diario en lugar de mensualmente, solo desde fuera del cortafuegos perimetral actual", "rationale": "Incorrecto: escanear más a menudo desde el mismo punto externo sigue sin ver el estado local." },
      { "text": "Cambiar de proveedor de escáner y repetir las mismas comprobaciones externas de antes otra vez", "rationale": "Incorrecto: una herramienta nueva en el mismo sitio hereda el mismo punto ciego sobre parches locales." },
      { "text": "Escaneos con credenciales que leen el software instalado y la configuración real del servidor", "rationale": "Correcto: las comprobaciones autenticadas ven la verdad local que una vista externa no puede ver." },
      { "text": "Escanear solo durante las ventanas de mantenimiento para evitar falsos positivos molestos siempre", "rationale": "Incorrecto: el calendario de escaneo no cambia lo que un escaneo sin credenciales puede observar." }
    ],
    "takeaway": "Las comprobaciones autenticadas ven la verdad local que una vista externa no puede ver."
  },
  "46eb6349-f427-41fc-9e55-17e19ed0b8ba": {
    "stem": "Los registros quedan en cada servidor, sobrescritos en siete días, y un incidente aparece el día diez. ¿Cuál es la mejor corrección?",
    "options": [
      { "text": "Copias manuales semanales a una carpeta compartida, hechas por los administradores de servidores", "rationale": "Incorrecto: copias manuales de los mismos administradores a quienes los registros pueden incriminar no son prueba protegida." },
      { "text": "Reducir la verbosidad de los registros para que la rotación local se estire durante más tiempo", "rationale": "Incorrecto: registrar menos para guardar más tiempo cambia prueba por duración, y sigue siendo local." },
      { "text": "Discos más grandes en cada servidor para que los registros locales sobrevivan mucho más tiempo", "rationale": "Incorrecto: registros locales más largos siguen siendo modificables por quien controla el servidor comprometido." },
      { "text": "Almacén central protegido de registros, hora sincronizada, retención según necesidad", "rationale": "Correcto: la prueba debe sobrevivir al incidente y a las personas a las que puede incriminar." }
    ],
    "takeaway": "La prueba debe sobrevivir al incidente y a las personas a las que puede incriminar."
  },
  "60c6a7b3-abd2-4c2d-a969-f08467f7cd9e": {
    "stem": "Un hallazgo crítico no puede parchearse durante 90 días. ¿Qué hace defendible la posición provisional?",
    "options": [
      { "text": "Excepción limitada en el tiempo, controles compensatorios, propietario y revisión", "rationale": "Correcto: las excepciones son decisiones gobernadas, no un retraso silencioso." },
      { "text": "Retirar el activo del alcance de escaneo hasta que llegue el parche del proveedor correspondiente", "rationale": "Incorrecto: retirar el activo del escaneo oculta la exposición en lugar de gobernarla." },
      { "text": "Marcarlo como falso positivo para que el panel de control siga en verde ante la dirección", "rationale": "Incorrecto: falsificar el estado destruye la confianza en todos los demás hallazgos del panel." },
      { "text": "Esperar en silencio, porque anunciar el hallazgo atraería la atención de atacantes externos", "rationale": "Incorrecto: el silencio interno no reduce la exposición e impide los controles compensatorios." }
    ],
    "takeaway": "Las excepciones son decisiones gobernadas, no un retraso silencioso."
  },
  "41ea6842-7e96-471f-a0c0-073d1ccafde6": {
    "stem": "Un proveedor ofrece un SOC 2 Tipo I cuando preguntaste si los controles funcionaron todo el año. ¿Qué falta?",
    "options": [
      { "text": "El SOC 2 nunca cubre controles de seguridad, solo la información financiera de las empresas", "rationale": "Incorrecto: el SOC 2 sí cubre controles de seguridad; el problema es el tipo de informe ofrecido." },
      { "text": "El Tipo I mira el diseño en un instante; el Tipo II prueba funcionamiento en un periodo", "rationale": "Correcto: ajusta el tipo de informe a la pregunta de aseguramiento planteada." },
      { "text": "El Tipo I es un borrador hasta que el auditor externo lo firma formalmente y lo publica todo", "rationale": "Incorrecto: un Tipo I firmado sigue siendo una foto del diseño, no una prueba de funcionamiento." },
      { "text": "El periodo es demasiado corto, porque el Tipo I solo cubre un trimestre de actividad completa", "rationale": "Incorrecto: el Tipo I no cubre ningún periodo de funcionamiento; mira un instante dado." }
    ],
    "takeaway": "Ajusta el tipo de informe a la pregunta de aseguramiento planteada."
  },
  "c9c962b6-3a0d-495d-8866-834bc110d8b9": {
    "stem": "Un parche de emergencia debe saltarse la congelación de cambios. ¿Qué mantiene esto bajo control?",
    "options": [
      { "text": "Desplegar primero y documentar el cambio en la próxima reunión mensual del equipo responsable", "rationale": "Incorrecto: documentar un mes después deja el cambio de emergencia sin aprobación ni plan de reversión." },
      { "text": "Dejar que el proveedor lo aplique en remoto con una cuenta de administrador permanente dedicada", "rationale": "Incorrecto: un acceso permanente del proveedor elude el control de cambios en lugar de acelerarlo." },
      { "text": "Proceso acelerado: aprobación, pruebas, plan de reversión y revisión posterior", "rationale": "Correcto: los cambios de emergencia son más rápidos, no incontrolados." },
      { "text": "Saltarse las pruebas, porque las emergencias están exentas de todos los controles habituales aquí", "rationale": "Incorrecto: la emergencia justifica la velocidad, no abandonar las pruebas y el plan de reversión." }
    ],
    "takeaway": "Los cambios de emergencia son más rápidos, no incontrolados."
  },
  "5fa749ed-9c94-49be-a333-d44844664b71": {
    "stem": "Un puesto de trabajo puede contener pruebas de robo de datos. ¿Cuál es el primer paso correcto de manipulación?",
    "options": [
      { "text": "Ejecutar de inmediato una limpieza antivirus para detener cualquier pérdida adicional de datos", "rationale": "Incorrecto: la limpieza modifica el disco y destruye pruebas antes de preservarlas." },
      { "text": "Reiniciar en modo seguro y buscar los documentos robados entre los archivos del puesto usado", "rationale": "Incorrecto: reiniciar destruye la memoria volátil y buscar modifica las pruebas del disco." },
      { "text": "Dejar que el usuario siga trabajando mientras informática vigila el tráfico de red del puesto", "rationale": "Incorrecto: seguir usando el puesto sobrescribe pruebas y puede continuar la exfiltración." },
      { "text": "Preservar pruebas volátiles e imagenar el disco antes de que el análisis lo modifique", "rationale": "Correcto: orden de volatilidad: captura lo que desaparece primero, analiza copias." }
    ],
    "takeaway": "Orden de volatilidad: captura lo que desaparece primero, analiza copias."
  },
  "771fc8a3-c1aa-4bd1-a7a4-8af944554ab8": {
    "stem": "¿Qué prueba de recuperación ante desastres es la más disruptiva y debería ser rara y cuidadosamente planificada?",
    "options": [
      { "text": "Interrupción completa: producción conmuta realmente al sitio de recuperación", "rationale": "Correcto: la interrupción completa prueba lo máximo y arriesga lo máximo." },
      { "text": "El ejercicio de mesa del plan de recuperación con el personal clave de la empresa implicada", "rationale": "Incorrecto: un ejercicio de mesa no interrumpe nada; discute el plan sin conmutar producción." },
      { "text": "La prueba en paralelo que ejecuta la recuperación junto a los sistemas de producción activos", "rationale": "Incorrecto: la prueba en paralelo prueba la recuperación sin interrumpir producción, luego es menos disruptiva." },
      { "text": "La revisión de lista de comprobación de la documentación y las listas de contactos vigentes", "rationale": "Incorrecto: releer la documentación es la prueba menos disruptiva de todas." }
    ],
    "takeaway": "La interrupción completa prueba lo máximo y arriesga lo máximo."
  },
  "6588ee01-de62-4b6f-b398-39f6b41ba3dd": {
    "stem": "Inicios de sesión fallidos, luego un éxito desde un país nuevo, luego descargas masivas. ¿Qué debe hacer el SIEM?",
    "options": [
      { "text": "Archivar cada evento por separado para que los analistas los juzguen uno a uno, aisladamente", "rationale": "Incorrecto: juzgados aisladamente estos eventos parecen inocuos; su secuencia es la señal." },
      { "text": "Correlacionar la secuencia en un solo incidente prioritario para triaje por los analistas", "rationale": "Correcto: la correlación convierte eventos en un incidente sobre el que vale la pena actuar." },
      { "text": "Suprimir las alertas, porque el inicio de sesión acabó teniendo éxito tras los fallos previos", "rationale": "Incorrecto: el éxito tras fallos, desde un país nuevo, agrava la señal en lugar de borrarla." },
      { "text": "Escribir al usuario preguntándole si esa actividad era realmente suya, con total confianza", "rationale": "Incorrecto: pedir a la cuenta quizá comprometida que se valide a sí misma no es un triaje." }
    ],
    "takeaway": "La correlación convierte eventos en un incidente sobre el que vale la pena actuar."
  },
  "aac7881c-9779-4c86-bb2a-bb7cf1944ec9": {
    "stem": "Contener un servidor comprometido destruiría pruebas en memoria volátil. ¿Cuál es el mejor camino de decisión?",
    "options": [
      { "text": "Desenchufar siempre primero, sean cuales sean las pruebas perdidas en la memoria volátil viva", "rationale": "Incorrecto: desenchufar sistemáticamente sacrifica la prueba incluso cuando la propagación ya está contenida." },
      { "text": "No contener nunca hasta terminar el análisis forense, sea cual sea el alcance de la propagación", "rationale": "Incorrecto: esperar sistemáticamente deja que el ataque se propague mientras se preservan pruebas." },
      { "text": "Sopesar propagación frente a pérdida de pruebas, decidiendo el líder del incidente", "rationale": "Correcto: contención frente a preservación es un equilibrio dirigido y documentado." },
      { "text": "Pedir al propietario del servidor que decida solo, según el impacto en su propia actividad", "rationale": "Incorrecto: el propietario solo no sopesa ni la prueba ni la propagación más allá de su servidor." }
    ],
    "takeaway": "Contención frente a preservación es un equilibrio dirigido y documentado."
  },
  "6e8c7db1-2066-4f93-9cf7-5da80b32d25c": {
    "stem": "La revisión de seguridad solo ocurre justo antes de la entrega, y los defectos de diseño siguen saliendo. ¿Cuál es el mejor cambio?",
    "options": [
      { "text": "Una prueba de penetración final más larga antes de cada fecha de entrega mayor del producto", "rationale": "Incorrecto: probar más tiempo al final constata los defectos de diseño sin impedirlos." },
      { "text": "Más comentarios de código explicando dónde deberían ir los controles de seguridad necesarios", "rationale": "Incorrecto: los comentarios no sustituyen los requisitos de seguridad ni el modelado de amenazas." },
      { "text": "Un programa de recompensas tras el lanzamiento para encontrar lo que la revisión no vio", "rationale": "Incorrecto: las recompensas encuentran defectos tras la entrega, cuando cuestan más caros." },
      { "text": "Modelado de amenazas y requisitos desde el diseño, probados en cada iteración", "rationale": "Correcto: desplaza a la izquierda: los defectos cuestan menos donde se introducen." }
    ],
    "takeaway": "Desplaza a la izquierda: los defectos cuestan menos donde se introducen."
  },
  "b7a0b839-b9d9-4c45-b319-92acb3f238e0": {
    "stem": "Una API devuelve cualquier registro de cliente si se cambia el identificador en la URL. ¿Qué fallo es este?",
    "options": [
      { "text": "Autorización a nivel de objeto rota: la propiedad nunca se comprueba por objeto", "rationale": "Correcto: autentica al llamante y luego autoriza cada objeto que toca." },
      { "text": "Inyección: la entrada del usuario se ejecuta como parte de una consulta a la base de datos", "rationale": "Incorrecto: aquí no se inyecta nada; la API sirve el objeto de otro cliente sin comprobar la propiedad." },
      { "text": "Script entre sitios (XSS): un script se ejecuta en el navegador de otro usuario distinto", "rationale": "Incorrecto: ningún script se ejecuta en otro usuario; lo que falta es la autorización por objeto." },
      { "text": "Configuración de seguridad incorrecta: quedaron activadas credenciales por defecto antiguas", "rationale": "Incorrecto: las credenciales por defecto no explican el acceso al registro de otro cliente autenticado." }
    ],
    "takeaway": "Autentica al llamante y luego autoriza cada objeto que toca."
  },
  "59ebf857-2997-4efc-8137-ee14bc741725": {
    "stem": "Las dependencias siguen saliendo con vulnerabilidades conocidas que nadie nota. ¿Qué control encaja?",
    "options": [
      { "text": "Análisis estático del código propio, solo en busca de fallos de inyección ya conocidos antes", "rationale": "Incorrecto: analizar el código propio no ve las vulnerabilidades de los componentes de terceros." },
      { "text": "Análisis de composición de software (SCA), SBOM y política de actualización en CI", "rationale": "Correcto: sabe lo que entregas: SCA y SBOM hacen visible el riesgo de los componentes." },
      { "text": "Revisión manual de las notas de versión cuando los desarrolladores tienen tiempo libre aquí", "rationale": "Incorrecto: una revisión oportunista pierde justo las vulnerabilidades que nadie nota." },
      { "text": "Fijar cada dependencia para siempre, para que nada cambie nunca en la entrega del producto", "rationale": "Incorrecto: fijar para siempre conserva las vulnerabilidades conocidas en lugar de corregirlas." }
    ],
    "takeaway": "Sabe lo que entregas: SCA y SBOM hacen visible el riesgo de los componentes."
  },
  "b690e17a-4694-46f7-a05e-4449f6cb351b": {
    "stem": "Los desarrolladores despliegan directamente a producción desde portátiles con credenciales compartidas. ¿Cuál es la mejor corrección?",
    "options": [
      { "text": "Contraseñas compartidas más largas, rotadas por turnos dentro del equipo de desarrollo entero", "rationale": "Incorrecto: un secreto compartido más largo sigue compartido; faltan imputabilidad y aprobación." },
      { "text": "Una página wiki que pida a los desarrolladores desplegar con cuidado, sobre todo el viernes", "rationale": "Incorrecto: una recomendación wiki no controla quién despliega ni qué llega a producción." },
      { "text": "Despliegue solo por pipeline, identidad individual, aprobaciones y auditoría", "rationale": "Correcto: la ruta de entrega es un control: identidad, aprobación, trazabilidad." },
      { "text": "Copias de seguridad antes de cada despliegue para poder deshacer entregas malas si ocurren", "rationale": "Incorrecto: poder deshacer no sustituye la identidad individual ni la aprobación del despliegue." }
    ],
    "takeaway": "La ruta de entrega es un control: identidad, aprobación, trazabilidad."
  },
  "08ceb1aa-0287-4698-b22e-1d8e2afea905": {
    "stem": "Un asistente de codificación con IA genera código que los desarrolladores fusionan sin revisar. ¿Cuál es el control del riesgo?",
    "options": [
      { "text": "Prohibir el asistente y volver a un desarrollo totalmente manual para todo el equipo actual", "rationale": "Incorrecto: la prohibición total renuncia a la herramienta en lugar de gobernar el código que produce." },
      { "text": "Confiar en el código generado, porque el modelo se entrenó con código de calidad reconocida", "rationale": "Incorrecto: el entrenamiento no garantiza la corrección ni la seguridad del código producido aquí." },
      { "text": "Revisar solo el código que toca directamente la interfaz de usuario de la aplicación entregada", "rationale": "Incorrecto: los fallos más graves suelen vivir lejos de la interfaz, en la lógica y los datos." },
      { "text": "Revisión humana más SAST y SCA sobre el código generado, igual que con código humano normal", "rationale": "Correcto: el código generado es entrada no confiable hasta revisarlo y probarlo." }
    ],
    "takeaway": "El código generado es entrada no confiable hasta revisarlo y probarlo."
  }
};
