// Traducción al español neutro (registro «tú») de las 64 preguntas de
// juicio CISSP revisadas (src/data/academy/cisspPhase2.js, 8 por
// dominio). SOLO FUENTE DE AUTORÍA: la lee
// scripts/export-content-lib.mjs, que la coloca en backend/data/content.json
// (cisspPhase2.judgmentI18n.es) detrás de la API de contenido para
// suscriptores; nunca importarla desde el código de la aplicación, las
// preguntas de juicio son contenido premium de examen (misma regla que
// cissp.es.js / cardsI18n.js).
// Regla del UUID compartido: cada traducción recubre el UUID en inglés de
// la misma pregunta, opciones en el mismo orden (correctIndex intacto),
// nunca un UUID nuevo. Comandos, código y siglas de examen (MFA, DLP, SSD,
// RTO, RPO, ABAC…) se quedan en inglés (docs/LOCALIZATION-GLOSSARY.md).
export default {
  "a9c6a9c2-aa81-4e05-8b5b-98d7e432b92d": {
    "stem": "Harborline Insurance (aseguradora ficticia) está bajo una retención legal (legal hold) que cubre los mensajes de reclamos de los últimos dos años. Un trabajo de retención debe eliminar esta noche los conjuntos de copia de seguridad de más de 90 días, y algunos contienen mensajes dentro del alcance. El equipo de copias propone pausar la eliminación solo para el buzón activo. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Dejar que el trabajo se ejecute sobre las copias y conservar solo el buzón activo, porque las copias son copias operativas fuera del alcance de la retención.", "rationale": "Incorrecto: una retención legal se extiende a las copias y archivos que guardan datos dentro del alcance. Eliminarlos puede tratarse como destrucción de evidencia aunque sobreviva la copia activa." },
      { "text": "Restaurar esta noche cada conjunto de copia en un servidor aislado nuevo y avisar a Legal y al propietario de los datos cuando la conservación termine.", "rationale": "Incorrecto: restaurarlo todo es desproporcionado, crea copias sensibles nuevas y actúa antes de confirmar el alcance con Legal y el propietario." },
      { "text": "Suspender la eliminación de los conjuntos dentro del alcance, confirmar el alcance con Legal y el propietario de los datos, y documentar lo conservado, con la decisión documentada.", "rationale": "Correcto: la conservación debe cubrir cada copia dentro del alcance, la decisión de alcance es de Legal y del propietario, y el registro prueba la debida diligencia." },
      { "text": "Cifrar los conjuntos de copia, mantener las cintas en rotación en el parque, y dejar que la retención destruya las claves de cifrado en el calendario original esta noche.", "rationale": "Incorrecto: destruir las claves destruye la evidencia conservada con la misma seguridad que eliminar los datos mismos." }
    ],
    "takeaway": "Una retención legal sigue los datos hasta las copias y los archivos: suspende la destrucción de cada copia dentro del alcance y documenta el alcance con Legal."
  },
  "13b3bc35-a1fa-45f8-9076-3e3f475a4200": {
    "stem": "En el minorista ficticio Northgate Outfitters, el equipo de QA pide una copia completa de la base de clientes de producción —nombres, direcciones, tokens de pago e historial de pedidos— para probar un cambio en el pago. No se consultó al propietario de los datos. ¿Qué debe recomendar el gerente de seguridad PRIMERO?",
    "options": [
      { "text": "Entregar un subconjunto minimizado, enmascarado o sintético aprobado por el propietario de los datos para este fin, con vencimiento para la copia.", "rationale": "Correcto: la minimización de datos y la limitación de finalidad van primero; el propietario aprueba el uso y la copia vence en vez de quedarse en QA." },
      { "text": "Copiar la base completa a QA, restringirla al segmento de red de QA y recordar a los probadores que los datos de clientes se quedan dentro de la empresa.", "rationale": "Incorrecto: la ubicación en la red no reduce la sensibilidad de los datos ni sustituye la aprobación del propietario ni la minimización." },
      { "text": "Copiar solo nombres, direcciones y tokens de pago, porque los tokens no son números reales de tarjeta y el historial no se necesita para la prueba.", "rationale": "Incorrecto: los tokens vinculados a identidades siguen siendo sensibles, y el pedido era de mucho más de lo que la prueba necesita." },
      { "text": "Rechazar la prueba del pago hasta rediseñarla por completo, porque cualquier uso de datos de producción en QA es un riesgo inaceptable.", "rationale": "Incorrecto: la necesidad del negocio es legítima; la respuesta gerencial es un control proporcionado, no bloquear el trabajo por completo." }
    ],
    "takeaway": "Minimiza primero: subconjuntos sintéticos o enmascarados, aprobación del propietario para la finalidad y vencimiento; nunca una copia completa de producción por defecto."
  },
  "f6117d1b-3ab1-4651-8bef-284e1a15885a": {
    "stem": "Maya, empleada ficticia, pasa de Nómina a Ventas. Su revisión de acceso muestra que conservó sus derechos de aprobación de pagos de nómina y también recibió derechos de aprobación de descuentos de ventas, porque el ticket de transferencia solo agregó el rol nuevo. ¿Cuál es la MEJOR acción correctiva?",
    "options": [
      { "text": "Dejar ambos roles de aprobación hasta la revisión anual de acceso, porque Maya es de confianza y el solapamiento puede ayudar en la entrega del puesto.", "rationale": "Incorrecto: la confianza no cura un conflicto de separación de funciones, y esperar un año deja la exposición abierta." },
      { "text": "Retirar la aprobación de nómina, hacer que el propietario de Ventas apruebe solo lo que el rol nuevo necesita, y recertificar sus derechos de acceso.", "rationale": "Correcto: una transferencia es retirar más otorgar. Las aprobaciones heredadas deben salir, el acceso nuevo necesita aprobación del propietario y la recertificación prueba el resultado." },
      { "text": "Retirar la aprobación de descuentos de ventas y conservar la de nómina, porque ese acceso se otorgó primero y es más difícil de reemplazar.", "rationale": "Incorrecto: la antigüedad del otorgamiento es irrelevante; su puesto actual define el acceso que debe tener." },
      { "text": "Conservar ambos roles un trimestre, pero exigir que su gerente refrende cada aprobación de nómina y de descuento que ella haga en ese tiempo.", "rationale": "Incorrecto: un rodeo con refrendo preserva la combinación tóxica en vez de retirarla, y depende de un cumplimiento humano perfecto." }
    ],
    "takeaway": "Las transferencias acumulan acceso si no retiras el rol anterior: retira las aprobaciones heredadas, haz aprobar el rol nuevo y luego recertifica."
  },
  "5f5d4f06-b353-4e45-a39a-e11a8f12182f": {
    "stem": "Un proveedor ficticio, Brightpath Systems, necesita acceso elevado para aplicar un parche en un servidor de producción y estima el trabajo en dos horas. Pide una cuenta de administrador permanente «para evitar demoras la próxima vez». ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Crear la cuenta permanente, deshabilitarla entre visitas y reactivarla cada vez que el proveedor llame a la mesa de servicio para intervenir, con una fecha de revisión.", "rationale": "Incorrecto: una cuenta privilegiada permanente que cualquiera puede reactivar con una llamada es riesgo permanente con pasos extra." },
      { "text": "Compartir una cuenta de administrador existente por la ventana de dos horas, registrar la sesión y cambiar esa contraseña justo después de la intervención.", "rationale": "Incorrecto: las credenciales compartidas destruyen la rendición de cuentas de todo lo hecho en la sesión, incluso con un cambio de contraseña posterior." },
      { "text": "Rechazar el parche hasta la renovación del contrato, cuando puedan renegociarse las condiciones de acceso permanente, la responsabilidad y los derechos de auditoría.", "rationale": "Incorrecto: retrasar un parche necesario cambia un riesgo de acceso manejable por una exposición de producción sin parche." },
      { "text": "Otorgar elevación justo a tiempo limitada al parche, con MFA, registro de sesión y vencimiento automático después de la ventana prevista, con el avance comunicado.", "rationale": "Correcto: un acceso limitado en tiempo y tarea, con autenticación fuerte y registrado, da al proveedor lo que el trabajo necesita y nada que lo sobreviva." }
    ],
    "takeaway": "La elevación de un proveedor debe ser justo a tiempo, limitada, con MFA, registrada y con vencimiento automático; nunca una cuenta permanente."
  },
  "366f9e28-e544-4413-9a1c-450d6b49ad78": {
    "stem": "En la empresa de logística ficticia Cedarline Freight, el tablero de copias de seguridad lleva 90 días en verde. Nunca se probó una restauración, y el comité de auditoría pide al gerente de seguridad que valide que se cumplen los objetivos de recuperación. ¿Qué debe hacer el gerente?",
    "options": [
      { "text": "Validar para el comité, porque noventa días de trabajos de copia exitosos son evidencia objetiva de que la recuperación funciona correctamente en toda la empresa.", "rationale": "Incorrecto: las copias en verde prueban que se escribieron datos, no que puedan restaurarse, estén intactos o cumplan los objetivos de tiempo de recuperación." },
      { "text": "Rechazar la validación hasta que una restauración aislada verifique la integridad de los datos, la recuperación de la aplicación y el RTO y el RPO reales.", "rationale": "Correcto: la recuperación solo se prueba restaurando. Una prueba aislada valida integridad y tiempos sin arriesgar producción." },
      { "text": "Validar con una nota escrita de que las restauraciones siguen sin probarse, para que el comité de auditoría asuma formalmente ese riesgo residual.", "rationale": "Incorrecto: una nota no convierte un control sin probar en evidencia; validar representaría mal el nivel real de garantía." },
      { "text": "Ejecutar esta noche una conmutación completa de producción en condiciones reales y validar cuando los servicios se restauren con éxito para los usuarios.", "rationale": "Incorrecto: una conmutación de producción no planificada como primera prueba arriesga causar la caída que debe prevenir." }
    ],
    "takeaway": "Las copias no son recuperación: solo una restauración probada —integridad, aplicación, RTO/RPO— merece una validación."
  },
  "45a27a77-f49a-4b3f-8a81-6ada60987a72": {
    "stem": "Una empresa de pagos ficticia, Valebridge Pay, exige dos aprobadores distintos para reembolsos sobre un umbral. Tu muestra de 25 reembolsos encuentra 4 donde ambas aprobaciones vinieron de una misma cuenta compartida de supervisor. El propietario del control dice que los montos eran pequeños. ¿Cuál es el MEJOR paso siguiente?",
    "options": [
      { "text": "Aceptar el resultado de la muestra, porque los montos reembolsados eran pequeños y cada transacción muestreada parece legítima y bien documentada.", "rationale": "Incorrecto: el control falló por diseño en la muestra; montos pequeños en la muestra no acotan la exposición fuera de ella." },
      { "text": "Tomar una muestra nueva de veinticinco reembolsos y declarar el control eficaz si esa segunda muestra está completamente limpia y sin excepciones.", "rationale": "Incorrecto: muestrear hasta aprobar es manipulación de evidencia, no evaluación." },
      { "text": "Ampliar la muestra, registrar una deficiencia del control y exigir identidades de aprobador únicas con remediación con seguimiento.", "rationale": "Correcto: una tasa de fallo de 4 en 25 exige mirar más, calificar la deficiencia con honestidad y corregir la causa raíz: la cuenta compartida." },
      { "text": "Reportar de inmediato al supervisor a Recursos Humanos por presunta fraude, porque la doble aprobación se eludió en cuatro casos muestreados aquí.", "rationale": "Incorrecto: la evidencia muestra una debilidad del control, todavía no fraude; acusar antes de investigar no es justo ni eficaz." }
    ],
    "takeaway": "Los fallos de muestra son hallazgos, no ruido: amplía la muestra, califica la deficiencia con honestidad y corrige la causa raíz de la cuenta compartida."
  },
  "e2cf0bad-2905-49af-904a-beacdb0717af": {
    "stem": "El fabricante ficticio Aldergrove Components está siendo adquirido. Para acelerar la debida diligencia, el equipo de la operación sube contratos de clientes, código fuente del producto, registros de nómina y actas del directorio a una sala de datos y da a cada postor acceso completo de descarga sin vencimiento. No se consultó a los propietarios de los datos. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Dejar el acceso de los postores completamente igual, porque cada postor firmó un acuerdo de no divulgación antes de entrar a la sala de datos desde el inicio.", "rationale": "Incorrecto: un acuerdo de no divulgación es un remedio legal después de la divulgación, no un control preventivo. No limita lo que cada postor puede llevarse ni cuánto viven las copias." },
      { "text": "Clasificar el contenido, retirar lo que la diligencia no necesita y dar acceso aprobado por el propietario, con vencimiento y registro, por postor.", "rationale": "Correcto: la clasificación y la aprobación del propietario van antes de compartir. Un acceso de privilegio mínimo, limitado en tiempo y por postor, mantiene la operación en marcha sin entregar todo a cada uno." },
      { "text": "Cifrar la sala de datos en reposo, activar la marca de agua en las descargas y mantener el mismo acceso completo para cada postor participante.", "rationale": "Incorrecto: el cifrado en reposo no impide que un postor autorizado descargue y use mal el texto claro al que se le dio acceso." },
      { "text": "Cerrar la sala de datos hasta el cierre y responder las preguntas de los postores por el equipo de la operación en vez de archivos compartidos.", "rationale": "Incorrecto: la debida diligencia es una necesidad legítima del negocio. La respuesta gerencial es un control proporcionado del intercambio, no bloquear la transacción." }
    ],
    "takeaway": "Una sala de datos es una decisión de divulgación: clasifica primero, minimiza lo compartido y deja que los propietarios aprueben acceso con vencimiento y registro por destinatario."
  },
  "da414560-3894-4a69-8d00-49cfee10546b": {
    "stem": "En el grupo de clínicas ficticio Merrivale Health, existe una política de clasificación pero el personal rara vez aplica etiquetas, y la herramienta de prevención de pérdida de datos (DLP) solo actúa sobre archivos etiquetados. Una auditoría encuentra documentos confidenciales sin etiquetar en carpetas compartidas externamente. ¿Qué debe hacer el gerente de seguridad PRIMERO?",
    "options": [
      { "text": "Sancionar a los empleados que compartieron documentos sin etiquetar, publicar las sanciones y recordar a los equipos que etiquetar es obligatorio en todas partes.", "rationale": "Incorrecto: castigar después no corrige un flujo donde etiquetar es opcional, fácil de olvidar e invisible hasta la auditoría." },
      { "text": "Comprar licencias DLP adicionales y capacidad de inspección de contenido para que una parte mayor de los archivos se escanee cada día.", "rationale": "Incorrecto: escanear más ampliamente un control dependiente de etiquetas seguirá perdiendo exactamente el material sin etiquetar que encontró la auditoría." },
      { "text": "Ejecutar un reetiquetado único con scripts del archivo y luego declarar el programa de clasificación completo ante la auditoría interna de la organización.", "rationale": "Incorrecto: una limpieza única se degrada de inmediato mientras se siguen creando y compartiendo documentos nuevos sin etiquetas." },
      { "text": "Etiquetas por defecto en todo el flujo, atestación del propietario para compartidos externos, y aviso o bloqueo de archivos confidenciales sin etiquetar.", "rationale": "Correcto: los controles de manejo deben actuar en el momento de compartir, no depender de la memoria. Valores por defecto, automatización y una barrera en el compartido externo corrigen la causa raíz." }
    ],
    "takeaway": "Una etiqueta que nadie aplica no protege nada: integra la clasificación al flujo con valores por defecto, automatización y barreras en el punto de compartir."
  },
  "edb83919-4cbd-4bc0-aaa3-ac189586baf7": {
    "stem": "Un banco ficticio, Corvid Financial, encuentra 40 cuentas de servicio sin uso por más de 180 días. Varias tienen derechos privilegiados, sus propietarios originales se fueron y los equipos de aplicaciones temen que deshabilitarlas rompa trabajos de producción. ¿Cuál es el MEJOR enfoque?",
    "options": [
      { "text": "Asignar propietarios responsables, vigilar el uso y deshabilitar en ventanas reversibles por etapas, con alertas y reversión antes de eliminar.", "rationale": "Correcto: primero la propiedad y la evidencia de no uso; deshabilitar por etapas y de forma reversible maneja el temor a romper sin dejar privilegio dormido indefinidamente." },
      { "text": "Eliminar esta noche las cuarenta cuentas dormidas sin ventana por etapas, porque ciento ochenta días de no uso prueban que nada depende de ellas.", "rationale": "Incorrecto: el no uso es evidencia fuerte, no prueba: un trabajo trimestral o anual puede depender de una. Eliminar sin etapas arriesga una caída evitable." },
      { "text": "Eximir las cuentas de servicio de las revisiones de acceso, pero inscribirlas en un registro formal que los equipos de aplicaciones revisen cada año.", "rationale": "Incorrecto: las cuentas privilegiadas dormidas sin propietario son exactamente lo que las revisiones de acceso existen para detectar; son blancos preferidos de mal uso." },
      { "text": "Rotar cada contraseña de cuenta a la bóveda del equipo, mantener todas las cuentas habilitadas y revisar el registro el próximo trimestre.", "rationale": "Incorrecto: rotar secretos de cuentas que nadie posee ni necesita preserva el privilegio dormido en vez de retirarlo." }
    ],
    "takeaway": "Las cuentas de servicio dormidas necesitan propietario, evidencia de no uso y deshabilitación reversible por etapas; no exención indefinida ni eliminación masiva riesgosa."
  },
  "7df8add4-44bd-461d-9365-728b27108b04": {
    "stem": "En la aseguradora ficticia Pellinore Mutual, los atacantes inundan a los empleados con solicitudes MFA push hasta que uno aprueba, y la mesa de ayuda restablece el MFA a quienes llaman sabiendo un ID de empleado y el nombre del gerente. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Capacitar a los empleados para nunca aprobar solicitudes inesperadas, seguir la asistencia a las sesiones y cerrar el hallazgo cuando la capacitación termine.", "rationale": "Incorrecto: la capacitación ayuda, pero un control que falla cuando un empleado cansado toca una vez —y un restablecimiento que cualquiera puede negociar— necesita ingeniería, no solo concientización." },
      { "text": "Deshabilitar el MFA push en toda la empresa y confiar en contraseñas más largas hasta presupuestar un autenticador de reemplazo el año próximo.", "rationale": "Incorrecto: retirar el segundo factor cambia una debilidad corregible por una exposición mucho mayor." },
      { "text": "Usar coincidencia de números o MFA resistente a phishing, limitar las solicitudes y exigir verificación de identidad fuerte para restablecimientos.", "rationale": "Correcto: la coincidencia de números y la limitación rompen el ataque por fatiga, los factores resistentes a phishing resisten la retransmisión, y la vía de restablecimiento —la verdadera puerta trasera— recibe verificación tan fuerte como la inscripción." },
      { "text": "Agregar preguntas de seguridad al guion de restablecimiento, para que quienes llaman den más datos personales antes de reemitir el MFA.", "rationale": "Incorrecto: los datos personales están ampliamente disponibles o son adivinables; las preguntas de conocimiento no prueban que quien llama es el empleado." }
    ],
    "takeaway": "La fatiga MFA y los restablecimientos débiles son defectos de diseño: coincidencia de números o factores resistentes a phishing, solicitudes limitadas y verificación de restablecimiento tan fuerte como la inscripción."
  },
  "f4e21d98-c879-452a-9ad0-d620a2b855a5": {
    "stem": "Durante una prueba de penetración autorizada en el minorista ficticio Sable & Fern, el probador descubre una falla crítica en un sistema de pagos adyacente explícitamente fuera de alcance. El líder de la prueba quiere explotarla para probar el impacto antes de escribir el informe. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Explotar la falla en silencio, capturar prueba de impacto e incluir esa evidencia en el informe final de la prueba de penetración para la dirección.", "rationale": "Incorrecto: la autorización define el límite legal de la prueba. Explotar un sistema de pagos fuera de alcance puede crear daño y responsabilidad reales, por buena que sea la intención." },
      { "text": "Borrar las notas sobre el sistema de pagos adyacente, porque los hallazgos fuera de alcance no pertenecen al informe final de la prueba.", "rationale": "Incorrecto: suprimir una exposición crítica conocida deja a la organización ciega ante un riesgo real que la prueba observó legítimamente." },
      { "text": "Aceptar una extensión verbal del alcance del líder de la prueba, documentarla después y seguir probando el sistema de pagos adyacente.", "rationale": "Incorrecto: solo el propietario del activo puede autorizar probar su sistema, y los cambios de alcance van por escrito antes de probar, no como comentario verbal." },
      { "text": "Detenerse en la observación, conservar evidencia mínima, avisar a los propietarios y probar más solo con enmienda escrita del alcance, documentando la decisión.", "rationale": "Correcto: el hallazgo se reporta y tiene dueño, las pruebas adicionales esperan autorización adecuada y nadie cruza el límite legal para probar un punto." }
    ],
    "takeaway": "El alcance es autorización, no papeleo: observa, conserva, avisa y consigue una enmienda escrita antes de probar un sistema fuera de alcance."
  },
  "e9e8d2c7-5491-4235-9a11-93fd93097821": {
    "stem": "En la empresa de logística ficticia Harrowgate Freight, el tablero del directorio muestra el tiempo de detección mejorando cada trimestre. Te enteras de que la métrica cuenta solo tickets de incidente cerrados, que los casos graves reclasificados como «eventos» se excluyen y que un caso excluido fue una brecha. ¿Cuál es el MEJOR paso siguiente?",
    "options": [
      { "text": "Mantener la definición actual sin cambios, porque cambiarla rompería la comparabilidad de tendencias de un trimestre a otro para el directorio de la empresa.", "rationale": "Incorrecto: una métrica consistentemente errónea sigue errónea, y la comparabilidad con un historial engañoso vale menos que una imagen verdadera." },
      { "text": "Corregir la definición, muestrear las clasificaciones de forma independiente, reexpresar la tendencia y reportar la brecha excluida al directorio.", "rationale": "Correcto: la evaluación debe sacar la verdad incómoda. Corregir la definición, verificar clasificaciones de forma independiente y reexpresar la tendencia restaura la capacidad de gobierno del directorio." },
      { "text": "Agregar varias métricas nuevas al tablero alrededor del tiempo de detección, para que el directorio pueda equilibrar esta medida con otras.", "rationale": "Incorrecto: más métricas alrededor de una engañosa diluyen la atención sin corregir la falsa garantía." },
      { "text": "Retirar el tablero por completo hasta que el SOC pueda garantizar clasificación perfecta de incidentes para cada caso grave que trate.", "rationale": "Incorrecto: la perfección no es el estándar; una métrica honesta y bien definida, con límites conocidos, sirve al gobierno mejor que no reportar." }
    ],
    "takeaway": "Las métricas que excluyen los casos malos fabrican garantía: corrige la definición, muestrea de forma independiente, reexpresa la tendencia e informa al gobierno."
  },
  "cd131039-6477-4c70-9c48-2765ff69bc25": {
    "stem": "El grupo de clínicas ficticio Marlow Health retira SSD arrendados que guardaban registros de pacientes; los discos deben salir del control de la clínica esta semana, y la arrendadora ofrece un certificado que dice que cada disco se borró con una sola sobrescritura. ¿Cuál es la MEJOR acción antes de devolver los discos?",
    "options": [
      { "text": "Desmagnetizar cada SSD en el desmagnetizador de la clínica, registrar los números de serie en el registro de activos y devolver los discos con el certificado.", "rationale": "Incorrecto: los SSD guardan datos en celdas flash, no magnéticamente, así que desmagnetizar deja intactos los registros de pacientes, por bien registrado que esté." },
      { "text": "Guardar los discos en una caja fuerte, agregarlos al registro de activos y renegociar el arrendamiento para que nunca salgan del control de la clínica.", "rationale": "Incorrecto: conservar indefinidamente medios retirados crea su propio riesgo de brecha, divulgación y arrendamiento; los registros siguen necesitando una decisión de disposición." },
      { "text": "Aceptar la sobrescritura única, verificar por muestra algunos discos en busca de sectores legibles antes de devolverlos y archivar el certificado por serie.", "rationale": "Incorrecto: la nivelación de desgaste y el sobreaprovisionamiento del SSD hacen que una sobrescritura quizá nunca llegue a cada celda, y muestrear no prueba que los no muestreados estén limpios." },
      { "text": "Borrar criptográficamente o sanitizar cada disco, verificar el resultado y destruir cualquier disco no verificable, registrando los números de serie, con la decisión documentada.", "rationale": "Correcto: la sanitización es específica del medio —purgar verificablemente o destruir— con registros por número de serie que prueban qué pasó con cada disco." }
    ],
    "takeaway": "La sanitización sigue el tipo de medio y la clasificación: purga verificablemente o destruye, con prueba por número de serie."
  },
  "0e47fcf4-f069-4aa7-a642-6ba9aaebccd8": {
    "stem": "En la editorial ficticia Fenwick Media, cada departamento guarda su propia lista de clientes y nadie puede decir quién es propietario del registro de cliente combinado. Marketing quiere vender acceso de socio a ese registro combinado. ¿Qué debe pasar PRIMERO, antes de vender cualquier acceso?",
    "options": [
      { "text": "Asignar un propietario de datos responsable, clasificar el registro combinado y exigir aprobación del propietario antes de cualquier compartido externo, con el avance comunicado.", "rationale": "Correcto: la propiedad y la clasificación van antes de las decisiones de compartir; solo el propietario puede aceptar el riesgo de divulgación en nombre de la organización." },
      { "text": "Cifrar cada lista departamental, poner al socio bajo un contrato de tratamiento de datos y seguir con la venta bajo esas garantías contractuales vigentes.", "rationale": "Incorrecto: el cifrado y los contratos controlan cómo se tratan los datos compartidos, pero ninguno responde quién está autorizado a divulgarlos en primer lugar." },
      { "text": "Fusionar y deduplicar las listas departamentales en una copia gobernada, auditar el consentimiento del cliente sobre ella y vender acceso a esa copia.", "rationale": "Incorrecto: una copia única más limpia es útil, pero deduplicar y revisar consentimientos sigue dejando indefinida la autoridad para divulgar." },
      { "text": "Dejar que Marketing decida con Legal revisando el contrato del socio, porque Marketing usa más los datos de clientes y es dueño de la meta de ingresos.", "rationale": "Incorrecto: el uso intensivo y ser dueño de los ingresos no confieren propiedad de los datos; revisar un contrato no es una decisión de riesgo del propietario." }
    ],
    "takeaway": "Sin propietario no hay decisión de compartir: asigna responsabilidad y clasifica antes de la divulgación externa."
  },
  "5a80cacd-068b-472c-9685-d40f07218ab3": {
    "stem": "El banco ficticio Corvid Financial encuentra que un analista puede crear un beneficiario, aprobar pagos a ese beneficiario y conciliar la cuenta. El personal es poco, así que el gerente propone más registro en vez de separar las funciones. ¿Cuál es la MEJOR respuesta a esa propuesta?",
    "options": [
      { "text": "Rotar el rol de analista cada mes entre el equipo, agregar auditorías sorpresa de cambios de beneficiario y hacer que el gerente revise las conciliaciones.", "rationale": "Incorrecto: la rotación y las auditorías achican la ventana, pero en cada ventana una persona aún puede crear, pagar y ocultar un beneficiario fraudulento." },
      { "text": "Aceptar el registro reforzado como control compensatorio, alertar en tiempo real sobre pagos a beneficiarios nuevos y revisar los registros de forma independiente cada mes.", "rationale": "Incorrecto: el registro y la alerta son detectivos; cuando una revisión ve el pago, el dinero ya se movió y la conciliación lo oculta." },
      { "text": "Separar la creación de beneficiario, la aprobación de pago y la conciliación entre personas distintas, con coberturas impuestas por el sistema en ausencias.", "rationale": "Correcto: la separación de funciones es preventiva. El poco personal se resuelve diseñando coberturas, no combinando autoridad incompatible en una persona." },
      { "text": "Exigir autenticación reforzada y una segunda entrada de contraseña antes de que el analista libere cualquier pago sobre un umbral de valor fijado.", "rationale": "Incorrecto: una autenticación más fuerte prueba quién actuó; no hace nada sobre que esa persona tenga autorización excesiva y en conflicto." }
    ],
    "takeaway": "Las combinaciones tóxicas se retiran, no se registran: separa creación, aprobación y conciliación."
  },
  "f7a5ff5c-fa4d-436e-98ec-f94a29190472": {
    "stem": "Una revisión de acceso en la aseguradora ficticia Pellinore Mutual muestra 300 derechos aprobados por gerentes en menos de diez minutos, incluidos derechos de administrador dormidos que nadie usó en un año. ¿Cuál es el MEJOR paso siguiente para el gerente de seguridad?",
    "options": [
      { "text": "Orientar a los gerentes sobre revisar con cuidado, exigir una atestación firmada el próximo ciclo y revisar por muestra la calidad de las aprobaciones.", "rationale": "Incorrecto: la capacitación y la atestación no corrigen una revisión que no da a los gerentes datos de uso ni consecuencia por aprobar todo." },
      { "text": "Retirar de inmediato los 300 derechos, avisar a los equipos afectados y restaurar el acceso por un proceso rápido de solicitud si el trabajo se rompe.", "rationale": "Incorrecto: retirar sin discriminar rompe operaciones, inunda la mesa de ayuda y enseña a los gerentes a aprobar todo la próxima vez para evitar el dolor." },
      { "text": "Aceptar la revisión como completada, porque los gerentes son responsables de sus aprobaciones, y reportar la tasa de finalización al comité de riesgos.", "rationale": "Incorrecto: 300 aprobaciones en diez minutos prueban que el control de revisión no opera; la tasa de finalización mide papeleo, no garantía." },
      { "text": "Repetir la revisión con datos de uso y clasificación por riesgo, y retirar el privilegio dormido salvo que un gerente lo justifique con evidencia.", "rationale": "Correcto: las revisiones necesitan datos y consecuencias: el privilegio dormido debe vencer por defecto salvo que alguien justifique activamente conservarlo." }
    ],
    "takeaway": "Una revisión que nadie lee no es un control: datos de uso, clasificación por riesgo, el privilegio dormido vence."
  },
  "5ff928db-212b-48c5-9fa8-9d4592760628": {
    "stem": "El minorista ficticio Sable & Fern debe elegir evaluación para un servicio de pagos nuevo que se lanza en seis semanas. El proveedor ofrece su propio informe de prueba de penetración, pero de un producto distinto. ¿Cuál es el MEJOR enfoque para evaluar este lanzamiento?",
    "options": [
      { "text": "Aceptar el informe del proveedor, agregar garantías contractuales de seguridad y derecho de auditoría, y programar otra prueba tras el primer año de operación.", "rationale": "Incorrecto: el alcance de la evaluación importa: un informe de otro producto no prueba nada de este servicio, y las garantías no encuentran fallas." },
      { "text": "Evaluar este servicio y sus flujos de datos —modelo de amenazas, revisión de configuración, pruebas dirigidas— y seguir los hallazgos hasta remediarlos.", "rationale": "Correcto: la evaluación sigue al activo y sus riesgos, limitada a lo que se lanza, con responsabilidad de remediación antes de salir en vivo." },
      { "text": "Retrasar el lanzamiento para un ejercicio red team completo contra todo el parque y lanzar cuando el informe del ejercicio esté totalmente cerrado.", "rationale": "Incorrecto: un ejercicio de un año contra todo el parque es desproporcionado; un alcance basado en riesgo puede evaluar este servicio dentro de la ventana de lanzamiento." },
      { "text": "Ejecutar escaneos automatizados de vulnerabilidades cada noche hasta el lanzamiento, poner un cortafuegos de aplicaciones web delante y vigilarlo de cerca.", "rationale": "Incorrecto: escanear tarde encuentra problemas de superficie sin tiempo de corregir fallas de diseño, y un cortafuegos compensa en vez de evaluar." }
    ],
    "takeaway": "El alcance de la evaluación sigue al servicio que se lanza, no al informe disponible."
  },
  "f9dd6a41-d4b1-46f0-9e25-fdb84fe365d7": {
    "stem": "Los registros de la empresa de logística ficticia Cedarline Freight se guardan en cada servidor y se sobrescriben cada siete días. Un incidente se descubre el día diez, después de que la evidencia más temprana rotó y desapareció. ¿Cuál es la MEJOR mejora?",
    "options": [
      { "text": "Centralizar los registros en un almacén protegido y sincronizado en tiempo, con retención fijada por necesidades de detección, investigación y legales, con el resultado verificado.", "rationale": "Correcto: registros centrales, protegidos en integridad y sincronizados, con retención deliberada, hacen que la evidencia sobreviva lo bastante para ser usable." },
      { "text": "Hacer que los administradores copien cada registro de servidor a una carpeta compartida cada viernes, aplicar hash a las copias y anotar los hash en un registro.", "rationale": "Incorrecto: la recolección manual semanal pierde eventos, depende de las personas investigadas y rompe la cadena de custodia." },
      { "text": "Reducir la verbosidad del registro solo a eventos de seguridad, para que la rotación local de siete días cubra un período de calendario mucho más largo.", "rationale": "Incorrecto: descartar evidencia para hacer espacio no es una estrategia de retención; el detalle descartado suele ser lo que una investigación necesita." },
      { "text": "Poner discos más grandes y RAID en cada servidor para que los registros locales sobrevivan más, y enviar resúmenes diarios al buzón del equipo de seguridad.", "rationale": "Incorrecto: los registros locales siguen siendo alterables por quien comprometa el servidor, y los resúmenes no son evidencia consultable." }
    ],
    "takeaway": "La evidencia debe sobrevivir al incidente: centralizada, protegida, sincronizada y retenida según la necesidad."
  },
  "f9798796-9031-48ef-a102-835bcc4359cf": {
    "stem": "El minorista ficticio Fenwick Media guardó seis años de transcripciones de soporte para analítica. Algunas contienen fragmentos de pago y datos de salud que los clientes ofrecieron voluntariamente. Producto ahora quiere entrenar un chatbot con el conjunto completo. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Pausar el entrenamiento, hacer que el propietario responsable revise retención y finalidad, eliminar o minimizar lo innecesario y usar un conjunto curado.", "rationale": "Correcto: la retención y la limitación de finalidad van antes de reutilizar; el propietario decide qué puede conservarse y para qué." },
      { "text": "Cifrar todo el lago de transcripciones con claves gestionadas, restringir el entrenamiento al equipo de ciencia de datos y seguir bajo la etiqueta Interno existente.", "rationale": "Incorrecto: el cifrado y los límites de acceso no curan la sobrerretención ni una finalidad nueva para la que los datos nunca se recolectaron." },
      { "text": "Anonimizar nombres y números de cuenta en las transcripciones, conservar todo el texto restante y entrenar el chatbot con esa versión preparada.", "rationale": "Incorrecto: retirar identificadores directos deja fragmentos de pago, datos de salud y riesgo de reidentificación en el texto libre." },
      { "text": "Mover las transcripciones a almacenamiento de archivo más barato, extender la retención para modelos futuros y revisar la clasificación el año próximo.", "rationale": "Incorrecto: el almacenamiento barato preserva la responsabilidad más tiempo y pospone la decisión de clasificación ya vencida." }
    ],
    "takeaway": "Recolectado para soporte no es conservado para entrenar: retención, finalidad y aprobación del propietario van antes de reutilizar."
  },
  "6d5484af-d00a-4a37-baa0-ac100254146b": {
    "stem": "En la aseguradora ficticia Harborline, marketing exporta semanalmente la lista de clientes a una herramienta de hojas de cálculo personal para crear segmentos de campaña. Los datos están clasificados como Confidencial y ningún propietario aprobó la herramienta. ¿Qué debe pasar PRIMERO?",
    "options": [
      { "text": "Pedir a marketing que proteja cada exportación con contraseña y elimine las copias locales después de cada campaña semanal terminada, en el marco de la operación diaria, en este caso.", "rationale": "Incorrecto: las contraseñas en exportaciones no autorizan un procesador no aprobado ni restauran el control del propietario sobre la divulgación." },
      { "text": "Comprar una licencia empresarial para la misma herramienta, activar inicio de sesión único y registro de auditoría, y dejar que marketing siga exportando, informando al propietario.", "rationale": "Incorrecto: la licencia y el inicio único mejoran la herramienta, pero nadie aprobó estos datos, esta finalidad ni esta retención en ella." },
      { "text": "Detener la exportación de inmediato, hacer que el propietario de los datos evalúe herramienta y finalidad, y dar una ruta de segmentación aprobada, documentando la decisión.", "rationale": "Correcto: el manejo según clasificación y la aprobación del propietario encuadran el tratamiento externo; dale al negocio una ruta sancionada." },
      { "text": "Dejar que las exportaciones sigan hasta la revisión anual de proveedores, porque las campañas son críticas en ingresos y la herramienta es popular.", "rationale": "Incorrecto: la presión de ingresos no suspende las reglas de manejo, y un año de exportaciones semanales multiplica la exposición." }
    ],
    "takeaway": "Los datos confidenciales salen solo por herramientas y finalidades aprobadas por el propietario, por útil que sea el rodeo."
  },
  "2a3abb67-e258-499c-839f-6da3804e04fe": {
    "stem": "El grupo de clínicas ficticio Marlow Health federa su portal de pacientes al proveedor de identidad del personal para ahorrar. El MFA del personal es fuerte, pero las cuentas de pacientes usan restablecimiento por correo y comparten la política de sesión. ¿Cuál es la MEJOR respuesta de diseño?",
    "options": [
      { "text": "Separar los ámbitos de confianza de pacientes y personal, con políticas distintas de verificación, recuperación, sesión y vigilancia para cada uno.", "rationale": "Correcto: poblaciones distintas llevan riesgos distintos de verificación y recuperación; compartir un ámbito deja que la vía más débil ponga en peligro a ambas." },
      { "text": "Mantener un ámbito compartido, exigir también a los pacientes MFA de nivel personal y aceptar más abandono del portal como precio de mayor seguridad.", "rationale": "Incorrecto: un MFA de paciente más fuerte ayuda, pero la recuperación, las sesiones y el radio de impacto compartidos siguen siendo una falla de diseño." },
      { "text": "Mantener un solo ámbito, acortar todas las sesiones a quince minutos y agregar banners de advertencia en la página de ingreso del portal de pacientes.", "rationale": "Incorrecto: sesiones cortas y banners no separan confianza, verificación ni impacto de compromiso entre poblaciones." },
      { "text": "Federar a los pacientes por inicio de sesión social, para que la clínica ya no opere contraseñas de pacientes ni restablecimientos por correo.", "rationale": "Incorrecto: externalizar la identidad del paciente a proveedores sociales cambia control y garantía de verificación por conveniencia." }
    ],
    "takeaway": "Los ámbitos de federación siguen el riesgo de la población: verificación, recuperación y sesiones no deben compartirse por defecto."
  },
  "18cb6d9b-09c1-40e4-9651-301c1ab6ce64": {
    "stem": "Un banco ficticio quiere que los oficiales de préstamos vean archivos de clientes solo de los clientes que atienden, solo desde equipos gestionados y nunca sobre un límite de valor sin un segundo oficial. ¿Qué enfoque de autorización encaja MEJOR?",
    "options": [
      { "text": "Acceso basado en roles con un rol de oficial de préstamos que otorga cada archivo de cliente, más revisiones trimestrales de acceso por gerentes.", "rationale": "Incorrecto: el rol solo no puede expresar relación, equipo ni condiciones de valor, y las revisiones detectan después del acceso." },
      { "text": "Acceso discrecional donde cada oficial de préstamos comparte archivos de clientes con colegas que juzga que los necesitan para su trabajo.", "rationale": "Incorrecto: la discreción tipo propietario por personal de primera línea invita a compartir de más y a decisiones inconsistentes y no auditables." },
      { "text": "Etiquetas obligatorias en archivos de clientes, con oficiales de préstamos habilitados al nivel confidencial para todos los clientes del banco.", "rationale": "Incorrecto: las etiquetas expresan clasificación, no relación con el cliente, postura del equipo ni límites de valor de transacción." },
      { "text": "Política basada en atributos (ABAC) usando relación, salud del equipo y valor, con aprobación reforzada sobre el límite.", "rationale": "Correcto: los factores que deciden son atributos y contexto, exactamente lo que ABAC evalúa en el momento del acceso." }
    ],
    "takeaway": "Cuando deciden relación, equipo y valor, encaja la política basada en atributos; los roles solos son demasiado gruesos."
  },
  "f22bcac9-3462-4635-be81-51bde7e24f74": {
    "stem": "Un escáner reporta una falla crítica y explotable en la pasarela de pagos del minorista ficticio Sable & Fern, pero el hallazgo no está validado y la pasarela no puede apagarse en el pico comercial. ¿Cuál es el MEJOR paso siguiente?",
    "options": [
      { "text": "Aplicar el parche a la pasarela de pagos de inmediato en el pico comercial, aceptando la caída del pago porque un hallazgo crítico del escáner supera los ingresos.", "rationale": "Incorrecto: actuar sobre un hallazgo no validado con una caída puede dañar el negocio por un falso positivo." },
      { "text": "Validar primero el hallazgo de forma segura, aplicar controles compensatorios y vigilancia, y aplicar el parche en la ventana controlada más temprana.", "rationale": "Correcto: confirma la explotabilidad, reduce la exposición mientras tanto y remedia en un calendario basado en riesgo y con dueño." },
      { "text": "Suprimir el hallazgo hasta después del pico comercial, porque la salida no validada de un escáner suele ser un falso positivo de todos modos.", "rationale": "Incorrecto: descartar sin validar deja una posible exposición crítica de pagos sin dueño y sin vigilancia." },
      { "text": "Pedir al proveedor del escáner que repita el escaneo autenticado el mes próximo y cerrar el ticket si el hallazgo no reaparece entonces.", "rationale": "Incorrecto: un reescaneo posterior no es validación, remediación ni aceptación de riesgo por el propietario responsable." }
    ],
    "takeaway": "Valida, compensa y luego aplica el parche en un calendario con dueño: ni el pánico ni la supresión son evaluación."
  },
  "863d9680-0723-4a97-b464-d738d8d532ef": {
    "stem": "La empresa de logística ficticia Cedarline Freight excluye su concentrador VPN heredado de cada prueba de penetración porque es frágil, pero el personal remoto aún se autentica por él a diario. ¿Cuál es la MEJOR decisión de evaluación?",
    "options": [
      { "text": "Seguir excluyéndolo, documentar la fragilidad y confiar en el contrato de soporte del proveedor si el equipo llega a ser comprometido por un atacante.", "rationale": "Incorrecto: una vía de autenticación expuesta a Internet excluida para siempre es riesgo no evaluado, no riesgo gestionado." },
      { "text": "Ejecutar una prueba intrusiva completa contra el concentrador en producción, porque la fragilidad es justamente por qué debe probarse.", "rationale": "Incorrecto: probar la fragilidad causando una caída daña las operaciones; el método de evaluación debe encajar con el activo." },
      { "text": "Evaluarlo por medios más seguros —revisión de configuración, análisis pasivo, avisos del proveedor— y planificar su reemplazo con fechas.", "rationale": "Correcto: el alcance se mantiene honesto, el método se adapta a la fragilidad y el reemplazo retira la exposición raíz." },
      { "text": "Mover el concentrador detrás del cortafuegos, mantenerlo en servicio y retirarlo del inventario de activos como equipo heredado antiguo.", "rationale": "Incorrecto: ocultar del inventario una vía de autenticación aún usada reduce la visibilidad sin reducir el riesgo." }
    ],
    "takeaway": "Frágil no significa fuera de alcance: adapta el método, mantén el activo evaluado y planifica el reemplazo."
  },
  "c1082522-3ecf-4ffd-bc06-274db89d1084": {
    "stem": "En la aerolínea ficticia Skylark Air, un vicepresidente mantiene desde hace tres años una excepción a la política que exime a un sistema heredado de ventas del MFA y de los controles de endpoint. Se renueva automáticamente, sin controles compensatorios, y el sistema guarda muchos más datos de clientes que cuando se aprobó. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Renovar la excepción por un año más, porque el vicepresidente es dueño del sistema de ingresos y retirar el acceso afectaría las ventas trimestrales de la compañía.", "rationale": "Incorrecto: la antigüedad y los ingresos no renuevan la aceptación del riesgo. La exposición creció sin que la justificación se volviera a probar." },
      { "text": "Terminar la renovación automática y exigir una excepción con plazo, controles compensatorios, propietario del riesgo nombrado y fecha de remediación.", "rationale": "Correcto: las excepciones son temporales, con dueño, compensadas y con fecha. El crecimiento de datos exige una decisión nueva, no una renovación silenciosa." },
      { "text": "Transferir la excepción a todo el departamento de ventas, para que el riesgo lo comparta el equipo que se beneficia cada día del sistema heredado.", "rationale": "Incorrecto: ampliar la excepción amplía la población expuesta; un beneficio compartido no crea una responsabilidad clara." },
      { "text": "Mantener la excepción pero añadir registro reforzado e informes mensuales al vicepresidente, para detectar pronto cualquier mal uso del sistema.", "rationale": "Incorrecto: detectar sin prevenir ni fijar un vencimiento deja el sistema sin protección en su sitio indefinidamente." }
    ],
    "takeaway": "Las excepciones vencen: ponles plazo, nombra al propietario del riesgo, añade controles compensatorios y fecha de remediación."
  },
  "94ea396d-c673-4de0-9246-02f5d4c5a8dc": {
    "stem": "En el fabricante ficticio Aldergrove Components, el gerente de operaciones de IT firma una aceptación de riesgo que retrasa el parche de una falla explotada conocida en la puerta VPN expuesta a Internet. No se consultó al propietario del negocio del acceso remoto y no hay controles provisionales. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Aceptar la firma, porque operaciones de IT opera la puerta VPN cada día y entiende el riesgo técnico mejor que el propietario del negocio.", "rationale": "Incorrecto: operar un sistema no es ser dueño de su riesgo de negocio. Entender la técnica no da autoridad para aceptar la exposición." },
      { "text": "Pedir al CISO que refrende la aceptación, porque la dirección de seguridad puede absorber el riesgo residual en nombre de cada unidad del negocio.", "rationale": "Incorrecto: el CISO asesora y cuestiona; el riesgo residual del negocio pertenece al propietario responsable, no a seguridad." },
      { "text": "Transferir el riesgo a la aseguradora cibernética avisando al corredor y retrasar el parche hasta la próxima ventana de mantenimiento del trimestre siguiente.", "rationale": "Incorrecto: el seguro transfiere parte del impacto financiero, no la exposición misma, y una falla conocida sin parche puede anular la cobertura." },
      { "text": "Escalar al propietario responsable del negocio para una decisión documentada, con controles provisionales, datos de exposición y fecha firme de parche.", "rationale": "Correcto: solo el propietario responsable puede aceptar el riesgo, informado de la exposición, con controles provisionales y remediación con fecha." }
    ],
    "takeaway": "La aceptación del riesgo es del propietario responsable del negocio: documentada, informada, compensada y con fecha."
  },
  "babe3f0c-b6e7-4d97-94e2-587efd41566a": {
    "stem": "El banco ficticio Corvid Financial genera una nueva clave de CA raíz en un HSM. Uno de los tres custodios no está disponible y el responsable de la ceremonia propone generar la clave solo y enviar por correo las partes cifradas a los ausentes para cumplir la fecha. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Posponer o reconvocar con el quórum requerido, guion presenciado, conocimiento dividido y registros a prueba de manipulación antes de generar, con el resultado comunicado.", "rationale": "Correcto: generar una clave raíz exige quórum, doble control y procedimiento presenciado; una fecha nunca justifica una raíz de una sola persona." },
      { "text": "Generar la clave solo bajo grabación en video, sellar la grabación con el registro de auditoría y que los custodios la refrenden después en el registro.", "rationale": "Incorrecto: una grabación documenta un control roto; no restaura el conocimiento dividido ni evita que un custodio solo copie la clave." },
      { "text": "Generar la clave con los custodios presentes, cifrar la parte de cada ausente y enviarla por correo para su acuse posterior, en el marco de la operación diaria, en este entorno.", "rationale": "Incorrecto: las partes enviadas por correo pueden interceptarse, copiarse y reensamblarse fuera de la ceremonia, destruyendo la garantía buscada." },
      { "text": "Usar en su lugar la generación de claves por defecto del proveedor cloud, porque su certificación HSM sustituye la necesidad de una ceremonia, de acuerdo con la práctica habitual.", "rationale": "Incorrecto: la certificación del proveedor acredita el hardware, no quién controló la generación ni el reparto de partes de esta raíz." }
    ],
    "takeaway": "Una ceremonia de claves es quórum, conocimiento dividido y testigos: un atajo al generar envenena cada clave bajo la raíz."
  },
  "64ab6553-1136-47e1-b8bc-74c2053fe943": {
    "stem": "En la empresa de pagos ficticia Valebridge Pay, la puerta API está configurada para dejar pasar las solicitudes sin autenticación cuando el servicio de identidad no responde, para proteger la disponibilidad del pago. El diseño se aprobó por disponibilidad. ¿Cuál es la MEJOR respuesta de diseño?",
    "options": [
      { "text": "Seguir fallando en abierto en horario comercial, alertar al SOC en cada caída y revisar el tráfico no autenticado el siguiente día laborable.", "rationale": "Incorrecto: alertar tras el paso de tráfico de pago no autenticado es detectar una brecha que el propio diseño invitó." },
      { "text": "Fallar en abierto solo para direcciones IP de clientes conocidas, porque la ubicación de red da una garantía razonable sin identidad.", "rationale": "Incorrecto: las direcciones IP pueden suplantarse, compartirse y reasignarse; la ubicación no es autenticación para pagar." },
      { "text": "Fallar en cerrado para las acciones sensibles, degradar a un servicio seguro de solo lectura y cachear la política por poco tiempo.", "rationale": "Correcto: el fallo seguro protege las acciones sensibles mientras un modo degradado preserva lo que puede seguir sin peligro." },
      { "text": "Dar a soporte un token de emergencia compartido que salte los controles de identidad, rotarlo tras cada caída y registrar su uso.", "rationale": "Incorrecto: un token de bypass compartido es una puerta trasera permanente cuyo uso no se atribuye a ningún individuo." }
    ],
    "takeaway": "Diseña el modo de fallo: cerrado para acciones sensibles, degradación segura, nunca abierto para proteger la disponibilidad."
  },
  "d6f70b57-bc01-48db-a8d3-7c5537502e88": {
    "stem": "El minorista ficticio Northgate Outfitters adquiere una cadena menor cuya red es plana, con contraseñas de administrador compartidas y sistemas de punto de venta sin parches. El negocio quiere una VPN sitio a sitio que una ambas redes por completo el lunes. ¿Cuál es el MEJOR enfoque?",
    "options": [
      { "text": "Conectar ambas redes por completo el lunes, porque la propiedad común hace que los sistemas adquiridos formen parte del mismo límite de confianza.", "rationale": "Incorrecto: la propiedad cambia el control legal, no la confianza técnica. Una red plana sin parches unida por completo exporta su riesgo." },
      { "text": "Poner un firewall entre las redes pero dejar pasar todo el tráfico interno, para que exista segmentación sin romper las aplicaciones.", "rationale": "Incorrecto: un firewall que deja pasar todo es decoración, no segmentación; el movimiento lateral sigue libre." },
      { "text": "Fusionar las redes pero exigir MFA para el acceso remoto, porque una autenticación fuerte compensa la conectividad interna plana.", "rationale": "Incorrecto: el MFA guarda una vía de entrada; no hace nada contra contraseñas compartidas y movimiento lateral interno." },
      { "text": "Segmentar la red adquirida, permitir solo flujos inventariados con reglas de denegación por defecto y ampliar la confianza tras evaluar.", "rationale": "Correcto: la confianza se gana por sistema y flujo evaluados, con segmentación de denegación por defecto conteniendo lo desconocido." }
    ],
    "takeaway": "Una fusión une empresas, no límites de confianza: segmenta primero, permite flujos inventariados, amplía tras evaluar."
  },
  "19e32f33-54af-457c-94ad-cc972bcbcae6": {
    "stem": "En el bufete ficticio Harrowgate Legal, una estación hace frecuentes consultas DNS TXT largas a un dominio externo raro, con respuestas inusualmente grandes. El usuario no nota nada raro y el DNS es esencial para el trabajo diario. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Bloquear ese único dominio en el resolver, cerrar la alerta como contenida y vigilar la estación siete días más antes de cerrar el ticket.", "rationale": "Incorrecto: bloquear un dominio deja el implante, los datos ya perdidos y cualquier canal alternativo sin examinar." },
      { "text": "Aislar la estación, preservar evidencia, imponer resolvers aprobados con registro y filtrado DNS, y buscar consultas similares, con el resultado comunicado.", "rationale": "Correcto: trátalo como exfiltración sospechada: contiene, preserva, controla la vía DNS para todos y delimita la búsqueda." },
      { "text": "Cambiar el bufete a otro proveedor público de DNS, porque cambiar de resolver rompe el canal de exfiltración del atacante en cada estación.", "rationale": "Incorrecto: las consultas pasarían simplemente por el nuevo resolver; el canal es el DNS mismo, no el proveedor." },
      { "text": "Reinstalar de inmediato la estación y devolverla al usuario, porque retirar el malware termina la pérdida de datos por consultas DNS.", "rationale": "Incorrecto: reinstalar al instante destruye la evidencia de qué se tomó y de si hay otros sistemas implicados." }
    ],
    "takeaway": "El DNS es un canal de datos: aísla, preserva, impone resolvers aprobados con registro y filtrado, y busca el patrón."
  },
  "ca12e62a-b506-41e6-84ec-db7e43f1cffc": {
    "stem": "Durante un fin de semana en la aseguradora ficticia Pellinore Mutual, la mesa de ayuda restablece varias contraseñas, dos buzones ganan reglas de reenvío externo y se disparan los avisos MFA. Cada equipo registra su ticket y nadie declara un incidente. ¿Cuál es el MEJOR paso siguiente?",
    "options": [
      { "text": "Esperar una pérdida de datos confirmada antes de declarar un incidente, porque declararlo antes distrae a los equipos y alarma a la dirección general.", "rationale": "Incorrecto: la declaración permite la contención coordinada; esperar la pérdida confirmada entrega la ventana para evitarla." },
      { "text": "Dejar que cada equipo cierre su ticket —identidad, correo y mesa de ayuda— y unir los informes en la revisión mensual del servicio.", "rationale": "Incorrecto: los tickets fragmentados ocultan una sola campaña. La correlación y el mando no pueden esperar una revisión mensual." },
      { "text": "Declarar un incidente, nombrar un comandante de incidente, preservar evidencia, contener las cuentas afectadas y coordinar la comunicación legal.", "rationale": "Correcto: señales ligadas entre identidad, correo y mesa de ayuda son un incidente hasta probar lo contrario; mando y preservación primero." },
      { "text": "Enviar de inmediato a todo el personal los detalles técnicos completos, para que cada empleado revise su buzón en busca de reglas de reenvío.", "rationale": "Incorrecto: difundir los detalles avisa al atacante y esparce información sin verificar antes de la contención y la revisión legal." }
    ],
    "takeaway": "Señales ligadas son un incidente: declara pronto, nombra un comandante, preserva evidencia y contén; no esperes la prueba de pérdida."
  },
  "2f9265f0-0eff-4b1d-8ca8-ea6b53947651": {
    "stem": "Al investigar a un presunto insider en el banco ficticio Corvid Financial, un analista reinstala el portátil del empleado, copia archivos a un USB personal y comparte capturas en un chat del equipo. No existe cadena de custodia. ¿Qué debe hacer el gerente de seguridad PRIMERO?",
    "options": [
      { "text": "Detener toda manipulación, aislar el dispositivo, tomar una imagen forense con hash y registrar la cadena de custodia antes de analizar, con el avance comunicado.", "rationale": "Correcto: la integridad de la evidencia va antes del análisis; detén el daño, preserva lo que queda de forma verificable y documenta la custodia." },
      { "text": "Seguir resolviendo para restaurar pronto el trabajo del empleado, porque la continuidad supera la calidad de la evidencia en casos internos.", "rationale": "Incorrecto: restaurar el servicio destruyendo evidencia cambia una investigación de personal por comodidad a corto plazo." },
      { "text": "Copiar los archivos restantes a una unidad compartida para el equipo, anotar quién accedió y entrevistar al empleado sobre las capturas.", "rationale": "Incorrecto: más copias sin control y una entrevista temprana agravan los problemas de integridad y equidad." },
      { "text": "Confiar en el historial de la consola EDR como registro de evidencia, porque la telemetría cloud hace innecesarias la imagen y la custodia.", "rationale": "Incorrecto: la telemetría complementa la preservación forense; no sustituye la cadena de custodia para uso disciplinario o legal." }
    ],
    "takeaway": "La evidencia no es un ticket: detén la manipulación, aísla, crea imagen con hashes y registra la cadena de custodia antes de analizar."
  },
  "38fdeca7-3274-4089-8d39-c4b4e40d18dd": {
    "stem": "La compilación de una fintech ficticia actualiza automáticamente una biblioteca open source popular. El mantenedor cambió hace poco y la nueva versión añade un script de instalación que hace llamadas de red. Nadie revisa los cambios de dependencias. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Aceptar la actualización, porque una biblioteca muy usada con millones de descargas ya fue en la práctica validada por la comunidad con el tiempo.", "rationale": "Incorrecto: la popularidad no es validación; la toma de un paquete popular es una vía conocida de ataque a la cadena de suministro." },
      { "text": "Fijar la versión conocida, verificar procedencia y firmas, revisar el diff en staging y actualizar mediante un registro privado aprobado.", "rationale": "Correcto: las dependencias son código que entregas: fija, verifica la procedencia, revisa cambios y controla la vía." },
      { "text": "Prohibir todas las dependencias open source del producto, porque solo el código interno es fiable en un sistema de pago regulado.", "rationale": "Incorrecto: una prohibición total es inviable y olvida que el código interno también necesita revisión; gobierna las dependencias." },
      { "text": "Ejecutar un escáner de vulnerabilidades sobre la nueva versión y desplegarla si no hay CVE conocidos contra el paquete esta semana.", "rationale": "Incorrecto: los escáneres coinciden con CVE conocidos; un script de instalación malicioso en una versión nueva aún no tiene CVE." }
    ],
    "takeaway": "Las dependencias son código entregado: fija versiones, verifica la procedencia, revisa los diffs y controla el registro."
  },
  "68c22920-2b69-41e5-8a5d-644e9292440b": {
    "stem": "En el proveedor SaaS ficticio Brightpath Systems, el pipeline de CI guarda claves de administrador cloud de larga duración como variables. Las claves aparecieron en registros de compilación que mucho personal puede leer. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Mantener las claves pero rotarlas cada mes, restringir quién ve los registros y recordar a los desarrolladores no imprimir secretos.", "rationale": "Incorrecto: la rotación y los recordatorios dejan claves de administrador permanentes ya expuestas en registros legibles." },
      { "text": "Mover las claves a un archivo cifrado en el repositorio, para que solo desarrolladores con acceso al repositorio puedan recuperarlas.", "rationale": "Incorrecto: los secretos en un repositorio se esparcen con cada clon y fork; el cifrado allí aún necesita una clave en algún sitio." },
      { "text": "Dividir cada clave de administrador entre dos propietarios del pipeline, para que nadie tenga una credencial completa de la cuenta cloud de producción.", "rationale": "Incorrecto: el conocimiento dividido no ayuda cuando el propio pipeline reensambla e imprime la clave entera." },
      { "text": "Revocar las claves expuestas, usar credenciales federadas de corta duración limitadas por trabajo y guardar el resto en una bóveda gestionada.", "rationale": "Correcto: los secretos expuestos se revocan, las claves permanentes pasan a federación breve y limitada, y el resto va a la bóveda." }
    ],
    "takeaway": "Secretos del pipeline: revoca lo filtrado, federa credenciales breves y limitadas, y guarda el resto en bóveda; nada de claves permanentes."
  },
  "af6e10cd-a096-4e34-a0bb-e626d932b267": {
    "stem": "El minorista ficticio Fernwick Home se entera de que su proveedor de CRM añadirá un subencargado de análisis en otro país para procesar transcripciones de soporte con nombres y direcciones de clientes. El contrato exige aviso de 30 días y da a Fernwick derecho a oponerse. Producto quiere activar la función el lunes; no se ha hecho revisión de privacidad. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Activar la función el lunes, porque el proveedor de CRM tiene un informe SOC 2 vigente, evaluó a su subencargado y dio el aviso exigido por contrato.", "rationale": "Incorrecto: el informe SOC 2 de un proveedor no libera a Fernwick de sus propias obligaciones de privacidad ni de su deber de evaluar el cambio." },
      { "text": "Activar la función cifrando las transcripciones en tránsito, porque el cifrado hace irrelevantes el lugar de proceso y el acceso del subencargado.", "rationale": "Incorrecto: el subencargado debe descifrar para analizar; el lugar, la finalidad, la retención y los accesos posteriores siguen importando." },
      { "text": "Pausar la activación, evaluar finalidad y flujos con Privacidad y Legal, actualizar cláusulas y aviso al cliente, y registrar la decisión.", "rationale": "Correcto: un subencargado y un país nuevos cambian el tratamiento; evalúa primero licitud y finalidad, luego contrato, aviso y decisión responsable." },
      { "text": "Dejar que seguridad acepte el riesgo residual en el registro, anotar el plazo de oposición, y revisar al subencargado en la evaluación anual de proveedores.", "rationale": "Incorrecto: seguridad no puede aceptar el riesgo legal y de privacidad por el negocio, y una revisión anual llega tarde si ya fluyen transcripciones." }
    ],
    "takeaway": "Un subencargado nuevo es una decisión de tratamiento nueva: pausa, evalúa finalidad y licitud, contrata, avisa y registra al responsable."
  },
  "1a3db86a-a217-45a5-9e2b-d075b351ea79": {
    "stem": "En la empresa logística ficticia Harrowgate Freight, el análisis de impacto fija la recuperación de nómina en un RTO de 4 horas y un RPO de 1 hora. Las copias reportan 100 % de éxito, pero la primera prueba de restauración tarda tres días. Un ejecutivo quiere marcar el plan de continuidad como conforme para la auditoría. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Reportar la brecha al responsable, financiar y reprobar la recuperación RTO/RPO —o revisar las tolerancias— con nómina manual mientras tanto.", "rationale": "Correcto: el éxito de las copias no es recuperabilidad. El responsable debe ver la brecha probada, elegir inversión o tolerancias revisadas, y la nómina debe seguir." },
      { "text": "Aumentar las copias a cada 15 minutos, añadir una copia fuera del sitio, y marcar el plan conforme, porque la frescura de copias pilota RTO y RPO.", "rationale": "Incorrecto: copias más frecuentes pueden ayudar al RPO, pero no cambian una restauración de tres días frente a un RTO de cuatro horas." },
      { "text": "Hacer que el equipo de seguridad edite el RTO del plan de continuidad a tres días para que la prueba pase, y decir a los auditores que el plan ya es conforme.", "rationale": "Incorrecto: seguridad no puede reescribir sola las tolerancias del negocio para que una prueba pase; eso oculta el riesgo de paro de nómina a su responsable." },
      { "text": "Hacer un ejercicio de mesa con el equipo de nómina y cerrar el hallazgo, porque un personal que conoce bien los pasos puede restaurar dentro del plazo requerido.", "rationale": "Incorrecto: un ejercicio de mesa prueba decisiones, no el rendimiento de restauración. No convierte tres días medidos en cuatro horas." }
    ],
    "takeaway": "La recuperabilidad se prueba con restauraciones frente a las tolerancias del análisis de impacto: reporta la brecha, corrige o revisa formalmente, nunca muevas la meta."
  },
  "2103d702-b3fb-47ca-911a-2c5c9e64493e": {
    "stem": "En la aseguradora ficticia Pellinore Mutual, el registro de tarjetas de su jaula de colocación muestra una entrada anoche, pero el vídeo muestra a tres personas entrando juntas, incluido un técnico proveedor y un limpiador que quedó sin escolta. Instalaciones llama confiables a ambas empresas. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Recapacitar a los guardias de turno, recordar por escrito la regla de escolta a ambas empresas proveedoras, y cerrar el hallazgo cuando acusen recibo de las cartas.", "rationale": "Incorrecto: los recordatorios no corrigen un diseño que dejó entrar a tres personas con una tarjeta y a un limpiador sin escolta entre producción." },
      { "text": "Instalar cámaras adicionales que cubran cada pasillo de la jaula y guardar el vídeo un año, para investigar con detalle cualquier entrada futura sin escolta.", "rationale": "Incorrecto: grabar más mejora la evidencia posterior; no impide ni detecta a tiempo el acceso físico no autorizado en sí." },
      { "text": "Revocar permanentemente el acceso de ambas empresas proveedoras e internalizar limpieza y mantenimiento con personal propio, porque terceros confiables no siguen las reglas del sitio.", "rationale": "Incorrecto: una prohibición permanente es desproporcionada e impracticable; la falla es el control de entrada y la escolta, no la existencia de proveedores." },
      { "text": "Imponer tarjeta individual con reglas anticolado y de escolta, conciliar los registros de tarjetas con el vídeo, revisar accesos a la jaula y probar los controles.", "rationale": "Correcto: corrige la falla física —una persona, una tarjeta, visitantes escoltados—, concilia la evidencia, reduce accesos y verifica que se cumple." }
    ],
    "takeaway": "El acceso físico es un control, no una cortesía: tarjeta individual, anticolado, visitantes escoltados, registros conciliados y aplicación probada."
  },
  "3c9d7a1d-8d3f-4994-a8f7-ebc7a391f591": {
    "stem": "El procesador de reclamos ficticio Valebridge Pay migró su aplicación a la nube en lift-and-shift: desarrollo, pruebas y producción comparten una cuenta, la base está en una subred pública, las instantáneas pueden compartirse fuera, y todos usan un único rol administrador. La salida a producción es el viernes. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Salir a producción el viernes, porque el proveedor cloud asegura la infraestructura subyacente y la aplicación pasó sus pruebas funcionales en la cuenta compartida.", "rationale": "Incorrecto: el proveedor asegura la nube, no la arquitectura del cliente. Cuenta compartida, datos públicos y rol admin único son fallas del cliente." },
      { "text": "Pausar la salida; reconstruir la zona de aterrizaje: cuentas separadas, subredes privadas, roles mínimos, uso compartido controlado y registro central.", "rationale": "Correcto: arquitectura primero —aislamiento de entornos, datos en privado, identidad acotada y registro— antes de que lleguen reclamos reales." },
      { "text": "Poner un cortafuegos de aplicaciones web y límite de velocidad delante y salir a producción, porque filtrar tráfico hostil compensa el diseño que hay debajo.", "rationale": "Incorrecto: un WAF filtra un tipo de tráfico; no corrige una base pública, instantáneas compartibles ni un rol administrador universal." },
      { "text": "Cifrar los discos e instantáneas de la base y salir como estaba previsto, porque el cifrado en reposo hace seguros la ubicación de red y el uso compartido de instantáneas.", "rationale": "Incorrecto: el cifrado en reposo no impide que un uso compartido de apariencia autorizada o un rol sobreprivilegiado lea datos descifrados vía la plataforma." }
    ],
    "takeaway": "El lift-and-shift mueve la carga, no la responsabilidad: aísla cuentas, privatiza los datos, acota la identidad y registra centralmente antes de producción."
  },
  "d8250340-457f-4a02-b077-7c543d9d6e00": {
    "stem": "En el hospital universitario ficticio Merrivale Health, las reglas del cortafuegos se construyeron con cuidado para IPv4. Los hosts también usan doble pila IPv6, un servicio nuevo lo requiere, y un escaneo muestra un servidor de registros alcanzable desde Internet por IPv6 sin ninguna restricción IPv4. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Desactivar IPv6 en cada host esta noche y bloquear sus anuncios en el conmutador, porque eliminar el protocolo es más simple que gobernar una segunda pila.", "rationale": "Incorrecto: un servicio nuevo requiere IPv6; desactivarlo todo lo rompe y hosts no gestionados pueden reactivar la pila en silencio." },
      { "text": "Poner las direcciones IPv6 detrás de traducción de direcciones de red, porque la traducción oculta los hosts internos y hace aplicar la base de reglas IPv4 existente.", "rationale": "Incorrecto: la traducción no es una política de seguridad ni importa las reglas IPv4; el servidor seguiría alcanzable bajo reglas que nadie escribió." },
      { "text": "Inventariar los flujos IPv6, aplicar denegación por defecto equivalente, controlar anuncios de router, supervisar ambas pilas y probar desde fuera.", "rationale": "Correcto: gobierna la pila que operas —misma denegación por defecto en IPv6, autoconfiguración controlada, supervisión de doble pila y verificación externa." },
      { "text": "Confiar en el cortafuegos local de cada host para IPv6, porque las reglas del equipo siguen al servidor y las reglas centrales de red solo sirven al espacio IPv4.", "rationale": "Incorrecto: reglas de host no gestionadas derivan por máquina sin garantía central; el desvío existe justo porque una pila quedó sin gobernar." }
    ],
    "takeaway": "Una segunda pila es un segundo perímetro: inventaríala, aplica denegación por defecto a ambas, controla la autoconfiguración y verifica desde fuera."
  },
  "e96bedf7-f05c-4b57-97b6-beb990398f96": {
    "stem": "En el fabricante ficticio Aldergrove Components, la cuenta VPN de un contratista de mantenimiento, protegida por MFA, puede alcanzar sistemas financieros, copias y la red de fábrica a cualquier hora. El contratista solo necesita una aplicación de supervisión en horario laboral. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Mantener la VPN tal cual, porque el MFA en la cuenta da una garantía fuerte y restringir rutas arriesgaría romper inesperadamente el trabajo de mantenimiento del contratista.", "rationale": "Incorrecto: el MFA autentica el inicio de sesión; no justifica alcance las 24 horas a finanzas, copias y fábrica por una aplicación." },
      { "text": "Restringir la VPN al rango de IP de la oficina del contratista y revisar los registros cada semana, porque una red de origen conocida hace aceptable el alcance interno.", "rationale": "Incorrecto: la IP de origen es una señal débil —compartida, a veces suplantable, e inútil si cualquier host de ese rango se compromete." },
      { "text": "Mover al contratista a un servidor de salto interno, porque un servidor intermedio por sí solo limita lo que un usuario remoto puede alcanzar tras iniciar sesión con MFA.", "rationale": "Incorrecto: un servidor de salto con las mismas rutas amplias es una puerta más bonita al mismo alcance plano; el control es la segmentación, no el salto." },
      { "text": "Sustituir la VPN amplia por acceso por aplicación: usuarios nombrados, dispositivos verificados, horario laboral, mínimo privilegio y registro, con el resultado verificado frente al plan acordado.", "rationale": "Correcto: concede la única aplicación, a personas nombradas, en dispositivos verificados, en horario laboral, y regístralo. Nada más debe ser alcanzable." }
    ],
    "takeaway": "El acceso remoto debe alcanzar una aplicación, no una red: identidad nombrada, dispositivo verificado, mínimo privilegio, límites de horario y registro de sesiones."
  },
  "2c6b3721-525b-491c-ac37-b013508fb7f1": {
    "stem": "Durante una congelación de cambios de fiestas en el minorista ficticio Northgate Outfitters, un proveedor publica un parche para una falla explotada activamente en un equipo expuesto a Internet. Parchear exige un reinicio de 20 minutos; quedan diez días de congelación. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Esperar a que termine la congelación en diez días, porque la congelación protege la temporada alta y un reinicio imprevisto podría interrumpir las ventas en el momento más cargado.", "rationale": "Incorrecto: una congelación gobierna el riesgo de cambio, no suspende el juicio. Diez días expuesto a explotación activa es el mayor riesgo comercial." },
      { "text": "Usar la vía de cambio de emergencia: evaluar impacto, obtener aprobación de emergencia, probar y respaldar, preparar reversión y comunicaciones, y parchear en ventana controlada.", "rationale": "Correcto: las congelaciones necesitan una vía de emergencia. Un parche evaluado, aprobado, reversible y comunicado supera al silencio y a diez días expuesto." },
      { "text": "Parchear el equipo en silencio de noche sin avisar al comité de cambios, porque la corrección es urgente y el papeleo solo retrasaría cerrar una falla explotada, con una fecha de revisión.", "rationale": "Incorrecto: la urgencia no deroga la responsabilidad. Un cambio silencioso no deja aprobación, ni plan de reversión, ni quién explique una caída." },
      { "text": "Apagar el equipo hasta que acabe la congelación y decir al negocio que se arregle sin él, porque un dispositivo apagado no puede explotarse desde Internet en absoluto.", "rationale": "Incorrecto: un apagado indefinido cambia un reinicio manejable de 20 minutos por diez días de servicio perdido, sin decisión evaluada ni plan de regreso." }
    ],
    "takeaway": "Una congelación de cambios necesita una vía de emergencia: evalúa, aprueba, prepara la reversión, comunica y parchea. Ni el silencio ni esperar son control."
  },
  "66d47fbb-e4de-45be-b5f4-9e9f73273d0b": {
    "stem": "Una inundación cierra la sede de la aseguradora ficticia Pellinore Mutual. La replicación de recuperación lleva 18 horas de retraso, y la última prueba de conmutación falló en una dependencia de identidad. Un ejecutivo ordena la conmutación completa inmediata de todos los sistemas. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "El responsable declara el desastre según criterios; verificar datos sanos, secuenciar identidad y servicios críticos, comunicar los límites.", "rationale": "Correcto: declaración, datos sanos y orden de dependencias antes que velocidad. Los usuarios deben saber que trabajan con datos de hace 18 horas." },
      { "text": "Conmutar todos los sistemas de inmediato como se ordenó y avisar después a los usuarios, porque cualquier servicio en recuperación es mejor que ninguno.", "rationale": "Incorrecto: conmutar datos viejos, quizá inconsistentes, sobre una identidad rota puede corromper registros y bloquear a todos a la vez." },
      { "text": "Esperar a que reabra la sede y evitar toda conmutación, porque el cerebro dividido entre dos sitios es el peor resultado y las inundaciones bajan en pocos días.", "rationale": "Incorrecto: negarse a recuperar abandona el plan de continuidad y sus tolerancias; la respuesta es una conmutación declarada y secuenciada, no parálisis." },
      { "text": "Restaurar la copia más antigua disponible en el sitio de recuperación, porque las copias antiguas son las más propensas a estar libres de corrupción por la inundación.", "rationale": "Incorrecto: la antigüedad no es integridad. La copia más antigua maximiza la pérdida sin verificar que un punto de restauración dado sea consistente." }
    ],
    "takeaway": "La recuperación se declara, se secuencia y es honesta sobre la edad de los datos: criterios, últimos datos sanos, identidad primero, límites comunicados."
  },
  "8133f698-0d41-4ddc-a02f-19aa151da882": {
    "stem": "El proveedor SaaS ficticio Brightpath Systems construyó un chatbot de soporte sobre un modelo de IA de terceros. Las transcripciones de clientes se envían al proveedor, pero nadie es dueño de la retención de datos, el abuso por inyección de prompt, la calidad de respuestas ni la escalación humana. Producto quiere lanzarlo a todos los clientes la próxima semana. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Lanzarlo a todos los clientes con un aviso claro de que las respuestas de IA pueden fallar, porque usuarios informados pueden juzgar y el proveedor tiene informe SOC 2.", "rationale": "Incorrecto: un aviso no transfiere responsabilidad sobre retención, abuso o escalación, y un informe del proveedor no es dueño de la función de Brightpath." },
      { "text": "Nombrar al equipo de seguridad dueño permanente del chatbot, porque el riesgo de IA es tema de seguridad y producto no debe frenarse con deberes operativos.", "rationale": "Incorrecto: seguridad asesora y cuestiona; el responsable de una función al cliente, sus datos y su calidad es el responsable de producto/negocio." },
      { "text": "Nombrar un responsable de producto con seguridad/privacidad; lanzamiento condicionado a retención, pruebas de abuso, escalación, supervisión y apagado.", "rationale": "Correcto: una función de IA es un producto con flujos de datos y modos de falla. Propiedad, retención contratada, pruebas de abuso y escalación preceden al lanzamiento." },
      { "text": "Lanzarlo a todos los clientes ahora, muestrear registros cada semana y revisarlos cada mes, porque el uso real mostrará los problemas más rápido.", "rationale": "Incorrecto: aprender del daño real al cliente no es un control. Retención y escalación se resuelven antes de que fluyan transcripciones, no después." }
    ],
    "takeaway": "Una función de IA necesita un responsable antes del lanzamiento: cláusulas de datos, pruebas de abuso, escalación humana, supervisión e interruptor de apagado."
  },
  "cbb87b43-3120-43cd-a5a9-fdfac4acaef8": {
    "stem": "En la empresa de pagos ficticia Valebridge Pay, QA aprobó la build 412 tras pruebas de regresión completas. Para la entrega del viernes, operaciones reconstruye desde el mismo commit; las dependencias se resuelven a versiones más nuevas, produciendo un binario distinto que nadie ha probado. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Desplegar el binario reconstruido el viernes, porque viene del mismo commit fuente que QA aprobó y la identidad de la fuente es lo que valida la regresión.", "rationale": "Incorrecto: QA validó un artefacto concreto. Dependencias más nuevas hacen otro binario; mismo commit no significa mismo software." },
      { "text": "Desplegar el binario reconstruido tras una prueba rápida de la página principal y el inicio de sesión, porque los recorridos principales prueban que las dependencias son inofensivas.", "rationale": "Incorrecto: una prueba rápida muestrea dos recorridos; no sustituye la cobertura de regresión de rutas de pago cambiadas por dependencias nuevas." },
      { "text": "Firmar el binario reconstruido con la clave de entrega y desplegarlo, porque una firma válida prueba que el artefacto es confiable y viene del pipeline autorizado.", "rationale": "Incorrecto: firmar atestigua origen, no calidad. Firma fielmente un binario no probado y hace oficial el error." },
      { "text": "Promover la build 412 firmada exacta que QA probó por cada entorno, verificar su resumen, mantener la configuración separada y guardar el artefacto anterior.", "rationale": "Correcto: construye una vez, promueve el artefacto probado sin cambios, verifica resumen y firma, y guarda la reversión al artefacto conocido anterior." }
    ],
    "takeaway": "Construye una vez y promueve el artefacto probado: resumen verificado, configuración separada, versión anterior conservada para reversión."
  },
  "a30e98c4-f558-4983-ab45-7f418537f6b1": {
    "stem": "La aseguradora ficticia Tarnmoor Mutual adquiere un corredor más pequeño cuyo portal de clientes tiene sistemas sin parchear, cuentas administradoras compartidas y ningún inventario de activos. El equipo del acuerdo quiere conectar el portal a la red de Tarnmoor el primer día. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Conectar el portal el primer día, porque el acuerdo de adquisición transfiere las responsabilidades de seguridad al vendedor y la sinergia es el fin.", "rationale": "Incorrecto: un contrato no parchea sistemas ni separa cuentas. Conectar un parque desconocido importa su riesgo a Tarnmoor desde el primer día." },
      { "text": "Mantener segmentado el parque adquirido; inventariar, evaluar el riesgo heredado, valorar la remediación en el acuerdo e integrar por fases.", "rationale": "Correcto: la debida diligencia debe revelar la deuda de seguridad heredada antes de integrar. Segmenta, cuantifica, financia la remediación, conecta por fases." },
      { "text": "Exigir que el personal del corredor complete la formación de Tarnmoor antes del primer día, porque las personas son el eslabón débil en integraciones.", "rationale": "Incorrecto: la formación no corrige sistemas sin parchear, administradores compartidos ni un parque desconocido; el riesgo de conexión permanece." },
      { "text": "Sustituir el portal por la plataforma de Tarnmoor el fin de semana del cierre, porque un reemplazo limpio elimina la deuda más rápido que evaluar.", "rationale": "Incorrecto: una migración de fin de semana sin evaluar arriesga pérdida de datos y caída, y nadie sabe aún qué contiene el portal ni de qué depende." }
    ],
    "takeaway": "Una adquisición hereda deuda de seguridad: segmenta, inventaría y evalúa antes de conectar, valora la remediación e integra por fases."
  },
  "e78d6cbb-1260-4997-91db-6a30f009c09d": {
    "stem": "En el minorista ficticio Northgate Outfitters, las simulaciones de phishing muestran al mismo personal haciendo clic una y otra vez. Un gerente propone publicar una clasificación con nombres y recortar bonos a los reincidentes. Los reportes de correo sospechoso real están cayendo. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Publicar la clasificación propuesta, porque consecuencias visibles para reincidentes concentrarán la atención y bajarán rápido los clics simulados.", "rationale": "Incorrecto: la vergüenza enseña a ocultar errores y dejar de reportar. La caída de reportes reales es la señal de alarma, no un detalle." },
      { "text": "Detener las simulaciones y confiar en la puerta de enlace de correo, porque el filtrado técnico atrapa el phishing sin avergonzar ni medir al personal.", "rationale": "Incorrecto: ninguna puerta atrapa todo, y abandonar la concienciación elimina el canal que revela lo que los filtros pierden." },
      { "text": "Enviar a los reincidentes a un curso anual más largo y reevaluarlos cada mes, porque más horas del mismo contenido cambiarán al final sus hábitos.", "rationale": "Incorrecto: repetir formación genérica a quien ya falla rara vez cambia conductas, y no hace nada por la cultura de reporte." },
      { "text": "Acompañar a reincidentes en privado, hacer el reporte de un clic y elogiado, enfocar la formación en señuelos reales y medir reportes y clics.", "rationale": "Correcto: la concienciación funciona por cultura: acompañamiento privado, reporte fácil y elogiado, formación pertinente y métricas que premian alertar." }
    ],
    "takeaway": "La concienciación es cultura de reporte, no tablón de vergüenza: acompaña en privado, facilita y elogia el reporte, mide reportes y clics."
  },
  "29cdce2d-059f-4a2a-93a4-e00ffdeaa955": {
    "stem": "En el grupo de clínicas ficticio Marlow Health, las copias de la base de datos están cifradas, pero las claves de descifrado viven en la misma cuenta en la nube, legibles por el rol administrador que también puede borrar las copias. Un auditor señala la custodia de claves. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Separar la custodia en un KMS o HSM gestionado, cifrar en sobre, separar borrado y descifrado, rotar claves y registrar cada uso.", "rationale": "Correcto: las claves no deben compartir destino con los datos que protegen. Custodia separada, separación de funciones, rotación y uso auditado hacen real el cifrado." },
      { "text": "Cifrar las copias dos veces con una segunda clave en la misma cuenta, porque el doble cifrado compensa cualquier debilidad de acceso a las claves.", "rationale": "Incorrecto: dos claves bajo el mismo rol en la misma cuenta caen juntas. La falla es custodia y separación, no la fuerza del cifrado." },
      { "text": "Mover las claves a un archivo con contraseña en el servidor de copias, porque una frase fuerte las guarda cerca para restaurar rápido cuando haga falta.", "rationale": "Incorrecto: un archivo junto a las copias, protegido por una frase compartida, sigue siendo destino compartido, mal auditado y sin rotación." },
      { "text": "Restringir el rol administrador a horario laboral con MFA, porque un acceso autenticado y acotado hace aceptable en la práctica la custodia compartida.", "rationale": "Incorrecto: MFA y horarios frenan el abuso, pero un rol comprometido aún puede borrar y leer claves. El control es la separación de funciones." }
    ],
    "takeaway": "El cifrado vale lo que vale la custodia de claves: KMS/HSM separado, borrado separado del descifrado, rotación y auditoría de cada uso."
  },
  "83882ebb-8b70-4eaf-bcf6-6ec34c410b63": {
    "stem": "La empresa de pagos ficticia Valebridge Pay guarda su único rack de producción en un sótano bajo una tubería principal, con una sola climatización, sin detección de fugas y un rociador de agua en el techo. Un segundo sitio está a un año. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Comprar un SAI más grande para el rack, porque una energía limpia y larga es la protección ambiental más común y cubre casi todo incidente de sótano.", "rationale": "Incorrecto: un SAI no hace nada contra el agua de arriba, una tubería rota o la pérdida de la única climatización. Trata un peligro e ignora el resto." },
      { "text": "Mover el rack a un rincón de oficina arriba este fin de semana, porque cualquier espacio seco y ocupado es más seguro que un sótano y la velocidad manda.", "rationale": "Incorrecto: un rincón de oficina carece de control de acceso, frío, energía y protección contra incendios. Mover rápido intercambia peligros, no los reduce." },
      { "text": "Evaluar peligros del sitio; detección de fugas, drenaje y corte, frío redundante, extinción adecuada, alarmas y reubicación planificada.", "rationale": "Correcto: el diseño ambiental es por capas: conocer peligros, detectar temprano, limitar agua y calor, alarmar y eliminar la dependencia de un solo sitio." },
      { "text": "Pasar las copias a cada hora y dejar la sala como está, porque datos recuperables hacen secundario el entorno físico del único rack de producción.", "rationale": "Incorrecto: las copias ayudan tras la pérdida; no mantienen pagos en una sala inundada o sobrecalentada, ni dan un lugar donde restaurar." }
    ],
    "takeaway": "La seguridad del sitio también es ambiental: evalúa agua, calor, energía y fuego juntos, superpone detección y extinción, acaba con el sitio único."
  },
  "87481341-056e-4ce2-8bc7-77002fdcae50": {
    "stem": "En el fabricante ficticio Aldergrove Components, un dominio sosia envía facturas convincentes a clientes. La política DMARC de Aldergrove sigue en p=none, SPF lista remitentes olvidados, y finanzas paga cambios de datos bancarios solo por correo. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Bloquear el dominio sosia en la puerta de correo y avisar al personal, porque detener al remitente conocido en el perímetro termina el fraude.", "rationale": "Incorrecto: el próximo sosia cuesta casi nada registrarlo. Bloquear en la puerta persigue dominios en vez de corregir autenticación y verificación de pagos." },
      { "text": "Poner SPF en -all y publicar un registro más estricto, porque un fallo duro de SPF bastará para que se rechace correo que finge ser Aldergrove.", "rationale": "Incorrecto: SPF no autentica solo el dominio From visible y no hace nada contra un sosia con sus propios registros válidos." },
      { "text": "Formar a clientes y personal para inspeccionar direcciones de remitente, porque lectores alertas son la defensa más fuerte contra sosias de facturas.", "rationale": "Incorrecto: leer con cuidado ayuda pero no puede ser el control. Los atacantes cuentan con lectores ocupados; autenticación y verificación fuera de banda deben cargar el peso." },
      { "text": "Aplicar DMARC reject con DKIM/SPF alineados, podar remitentes, supervisar informes, pedir retirada y verificar cambios bancarios fuera de banda.", "rationale": "Correcto: autentica el dominio real hasta el rechazo, reduce quién puede enviar, vigila informes, retira sosias y nunca creas solo el correo para la banca." }
    ],
    "takeaway": "El fraude por correo se vence por capas: DMARC reject alineado, remitentes podados, informes supervisados, retirada y verificación de pagos fuera de banda."
  },
  "101449be-d157-43a5-b5c3-7d29d563d1bb": {
    "stem": "La logística ficticia Cedarline Freight opera escáneres de almacén, portátiles del personal y teléfonos de invitados en una sola red Wi-Fi con una contraseña WPA2 compartida pegada en la sala de descanso. Los escáneres no admiten autenticación empresarial. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Cambiar la contraseña compartida cada mes y volver a pegarla en la sala, porque la rotación regular mantiene la red única bastante segura para todos.", "rationale": "Incorrecto: un secreto compartido pegado no es secreto, y rotar no separa invitados y escáneres de los sistemas del personal en una red plana." },
      { "text": "Segmentar SSID y VLAN: auth empresarial para personal, segmento aislado para escáneres, invitados solo a Internet, detección de rebeldes.", "rationale": "Correcto: separa niveles de confianza por diseño: identidad fuerte para personal, dispositivos heredados contenidos, invitados solo a Internet y detección de rebeldes." },
      { "text": "Ocultar el nombre de red y filtrar por MAC de escáneres, porque un SSID invisible con lista blanca mantiene fuera dispositivos no autorizados del almacén.", "rationale": "Incorrecto: un SSID oculto se descubre trivialmente y las MAC se falsifican. La oscuridad no es control de acceso y los invitados siguen mezclados." },
      { "text": "Sustituir de inmediato cada escáner por modelos empresariales, porque retirar lo heredado es la única forma de asegurar bien el inalámbrico del almacén.", "rationale": "Incorrecto: el reemplazo total puede ser meta, pero es lento y caro mientras la red plana con contraseña pegada sigue expuesta entretanto." }
    ],
    "takeaway": "La confianza inalámbrica se segmenta: identidad empresarial para personal, heredado contenido, invitados solo a Internet y detección de puntos rebeldes."
  },
  "5aec6c68-da37-4fda-bd4c-c8ad47c9fe85": {
    "stem": "En el banco ficticio Corvid Financial, el SOC recibe 4.000 alertas al día. Los analistas cierran la mayoría en masa como ruido, una alerta real de intrusión estuvo una semana sin leer, y la dirección propone una segunda herramienta de supervisión. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Comprar la segunda herramienta propuesta, porque más cobertura y otra consola revelarán intrusiones reales que la plataforma actual está perdiendo.", "rationale": "Incorrecto: más alertas en una cola que se ahoga empeora el triaje. La falla es ajuste, priorización y propiedad, no escasez de detecciones." },
      { "text": "Decir a analistas que cierren más rápido con cuota diaria por persona, porque la disciplina de cola y el rendimiento vaciarán el atraso en semanas.", "rationale": "Incorrecto: las cuotas premian cerrar en masa, justo cómo la intrusión real quedó sin leer. Velocidad sin juicio oculta incidentes más rápido." },
      { "text": "Ajustar detecciones al riesgo, deduplicar y enriquecer, SLA de triaje por severidad, revisar fallos y medir verdaderos positivos y permanencia.", "rationale": "Correcto: supervisar es un proceso gestionado: ajuste al riesgo, contexto enriquecido, SLA por severidad y retroalimentación de fallos, medido en resultados." },
      { "text": "Desactivar por completo las detecciones más ruidosas hasta vaciar la cola, porque una consola tranquila deja a los analistas concentrarse en lo esencial.", "rationale": "Incorrecto: silenciar detecciones sin revisar riesgo crea puntos ciegos explotables. Ajusta y prioriza; no ciegues al SOC para calmarlo." }
    ],
    "takeaway": "Un SOC que se ahoga necesita ajuste, no más alertas: detecciones al riesgo, enriquecimiento, SLA por severidad, revisión de fallos y métricas de resultados."
  },
  "28115fd9-d711-4b12-9599-54027b8dbfa6": {
    "stem": "En el minorista ficticio Sable & Fern, el personal encuentra al abrir una nota de rescate y archivos cifrados en una unidad compartida. IT quiere borrar y reconstruir el servidor de archivos de inmediato para seguir vendiendo. ¿Qué debe hacerse PRIMERO?",
    "options": [
      { "text": "Declarar un incidente; aislar sistemas afectados, preservar evidencia y registros, evaluar propagación y exposición, restaurar desde copias sanas, con el resultado verificado.", "rationale": "Correcto: contención, evidencia y alcance antes de reconstruir. Borrar primero destruye los hechos para saber qué se llevaron y si el atacante permanece." },
      { "text": "Borrar y reconstruir el servidor de inmediato como se propone, porque volver a vender rápido es la prioridad y lo cifrado no se recupera de todos modos.", "rationale": "Incorrecto: la velocidad destruye evidencia y puede restaurar en un entorno aún comprometido. Vender sin conocer el alcance arriesga un segundo cifrado." },
      { "text": "Pagar rápido el rescate mediante un intermediario, porque pagar suele costar menos que la parada y los atacantes darán una clave de descifrado válida.", "rationale": "Incorrecto: pagar no garantiza descifrado ni borrado de datos robados, puede violar sanciones o política, y financia el próximo ataque." },
      { "text": "Restaurar la copia de anoche sobre el recurso cifrado y reabrir, porque una restauración limpia retira la nota y devuelve al personal a su trabajo normal.", "rationale": "Incorrecto: restaurar sobre la evidencia, sin evaluar persistencia ni exposición, puede reintroducir al atacante y borrar prueba de lo consultado." }
    ],
    "takeaway": "La respuesta al ransomware empieza con declaración, aislamiento, evidencia y alcance: restaura desde copias sanas cuando sepas qué pasó."
  },
  "0efd269e-6f36-47ab-a018-985632727747": {
    "stem": "Una prueba de penetración del proveedor SaaS ficticio Brightpath Systems muestra que cambiar un número de factura en la API devuelve la factura de otro cliente. Los desarrolladores proponen números aleatorios impredecibles y ocultar el campo en la aplicación. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Aceptar números aleatorios, porque identificadores impredecibles hacen las facturas ajenas prácticamente inalcanzables por la API en uso normal.", "rationale": "Incorrecto: la oscuridad no es autorización. Los identificadores se filtran en correos, registros y enlaces, y la API aún devuelve datos no propios." },
      { "text": "Aplicar autorización a nivel de objeto en cada petición API, probar puntos similares, auditar accesos pasados y añadir pruebas de regresión, con el resultado comunicado.", "rationale": "Correcto: el servidor debe verificar que quien llama posee cada objeto, en todo el patrón, con auditoría de exposición y pruebas que mantengan la corrección." },
      { "text": "Limitar la tasa del punto de facturas y alertar ante enumeración, porque frenar adivinanzas protege facturas sin cambiar la lógica de la aplicación.", "rationale": "Incorrecto: el límite frena la recolección masiva, pero un solo número conocido o filtrado aún devuelve la factura ajena. Falta autorización." },
      { "text": "Exigir reintroducir la contraseña antes de ver facturas, porque una autenticación fresca prueba el derecho a la factura mostrada en pantalla.", "rationale": "Incorrecto: autenticar prueba quién eres, no que esta factura sea tuya. Un atacante con sesión pasa ese control y lee datos de otros." }
    ],
    "takeaway": "IDs impredecibles no son autorización: verifica propiedad en el servidor en cada petición, revisa puntos similares, audita y prueba regresión."
  },
  "0df7c2f1-9ab1-420a-9e1d-7c09fcd887e6": {
    "stem": "La aplicación móvil de la fintech ficticia Valebridge Pay incrusta una clave API privilegiada que puede leer la cuenta de cualquier cliente. El equipo propone ofuscar la aplicación y dividir la clave entre archivos para dificultar su extracción. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Ofuscar y dividir la clave como se propone, porque elevar bastante el esfuerzo de extracción hace aceptable una credencial privilegiada incrustada.", "rationale": "Incorrecto: todo lo entregado a un dispositivo que controla el atacante puede extraerse. Ofuscar retrasa el hallazgo; no vuelve segura la clave." },
      { "text": "Rotar la clave incrustada en cada entrega de la aplicación, porque rotar a menudo limita cuánto tiempo sirve a un atacante una clave privilegiada extraída.", "rationale": "Incorrecto: versiones viejas y claves extraídas siguen vivas, y cada clave nueva viaja otra vez a cada dispositivo. Rotar no arregla un secreto que no es secreto." },
      { "text": "Restringir la clave a la cadena user-agent de la aplicación, porque controles del servidor sobre la identidad del cliente impedirán uso desde scripts.", "rationale": "Incorrecto: los user-agent se falsifican trivialmente. El servidor cree una afirmación que controla quien llama, mientras la clave sigue todopoderosa." },
      { "text": "Retirar la clave privilegiada; pasar por un backend que emite tokens cortos por usuario y alcance, revocar y rotar la clave ya expuesta, con el resultado verificado.", "rationale": "Correcto: los secretos no viajan a dispositivos no confiables. Un backend impone alcance por usuario con tokens cortos, y la clave expuesta se revoca." }
    ],
    "takeaway": "Ningún secreto privilegiado sobrevive al envío a un dispositivo no confiable: tokens cortos por usuario desde el backend, y revoca lo expuesto."
  },
  "baff1472-5449-4df3-91d8-aee71d803351": {
    "stem": "La junta de la aseguradora ficticia Tarnmoor Mutual fijó un apetito de riesgo bajo para la exposición de datos de clientes. Un nuevo portal de socios lo superaría, y el vicepresidente de negocio ofrece firmar una aceptación del riesgo para mantener el calendario. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Aceptar la aceptación firmada por el vicepresidente y lanzar en la fecha prevista, porque el negocio lleva los ingresos y ya asumió formalmente la responsabilidad.", "rationale": "Incorrecto: un riesgo que supera el apetito fijado por la junta no puede aceptarse por debajo del nivel que lo fijó. Una firma no mueve la decisión a la autoridad correcta." },
      { "text": "Hacer que firme la aceptación el CISO en su lugar, porque seguridad entiende mejor la exposición y su firma satisfará la auditoría protegiendo la fecha de lanzamiento.", "rationale": "Incorrecto: seguridad asesora sobre el riesgo; no es dueña de la aceptación del negocio y no puede aceptar más allá del apetito de la junta en su nombre." },
      { "text": "Escalar a la junta o a su comité de riesgos con opciones, controles compensatorios, costo y vencimiento; solo ese nivel puede revisar el apetito o aceptar más allá.", "rationale": "Correcto: el apetito es una decisión de la junta, superarlo también. Presenta opciones y una aceptación con plazo y monitoreo, o un cambio del propio apetito." },
      { "text": "Lanzar discretamente a un grupo limitado de socios primero, porque un piloto más pequeño mantiene la exposición dentro del apetito mientras el papeleo alcanza el calendario.", "rationale": "Incorrecto: un piloto sigue superando el apetito declarado y oculta una falta de gobierno tras un radio menor. La escala no cura la falta de autoridad." }
    ],
    "takeaway": "La aceptación del riesgo vive en el nivel que fijó el apetito: más allá del apetito de la junta, decide la junta, con plazo y monitoreo, nunca una firma local."
  },
  "5c404ebe-db3e-43ae-b5db-fbe017b8b99d": {
    "stem": "Un viernes por la noche, el minorista ficticio Sable & Fern descubre que un intruso copió una base de clientes; no está confirmado si se llevaron datos personales. La ley de privacidad inicia un plazo corto de notificación cuando se conoce una brecha, y el abogado externo no responde hasta el lunes. ¿Qué debe ocurrir PRIMERO?",
    "options": [
      { "text": "Activar ya el plan de incidentes y privacidad: escalar al abogado y al responsable de privacidad, preservar evidencia, evaluar el alcance y preparar la notificación.", "rationale": "Correcto: el plazo y la evidencia no esperan al lunes ni a la certeza. Escala por las guardias, documenta las decisiones y evalúa mientras preparas la notificación." },
      { "text": "Esperar hasta el lunes al abogado y a la certeza forense, porque notificar antes de probar el robo de datos personales alarmaría a clientes y reguladores sin necesidad.", "rationale": "Incorrecto: esperar quema la ventana de notificación y deja envejecer la evidencia. La incertidumbre se evalúa y se documenta; no pausa la respuesta." },
      { "text": "Notificar esta noche a cada cliente que sus datos fueron robados, porque la transparencia rápida siempre supera a la exactitud cuando una copia se descubre un viernes.", "rationale": "Incorrecto: especular más allá de los hechos engaña a clientes y reguladores y puede crear exposición legal. Notifica con hechos evaluados, dentro del plazo." },
      { "text": "Contactar al intruso, ofrecer pago por el borrado y preparar un comunicado sin evidencia de abuso, porque la resolución discreta evita el deber de notificación.", "rationale": "Incorrecto: pagar a un intruso no prueba el borrado, puede violar la política o la ley, y un comunicado antes de evaluar es indefendible." }
    ],
    "takeaway": "El plazo de una brecha corre desde el conocimiento, no desde la certeza: abogado y privacidad de inmediato, evidencia preservada, alcance, registro y notificación a tiempo."
  },
  "7907677b-2c09-47de-ae37-8ed6aea7b62b": {
    "stem": "El banco ficticio Corvid Financial debe mantener algunos registros confidenciales durante 25 años. Su tráfico usa intercambio de claves RSA con algoritmos fijos en las aplicaciones, y un proveedor aconseja esperar a que existan computadoras cuánticas prácticas antes de cambiar nada. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Esperar como aconseja el proveedor, porque hoy no existe una computadora cuántica práctica y cambiar la criptografía temprano solo añade costo, complejidad e interoperabilidad.", "rationale": "Incorrecto: el tráfico capturado hoy puede descifrarse después. Para datos de 25 años, esperar quema la ventana en la que migrar aún es posible." },
      { "text": "Duplicar cada tamaño de clave RSA en todas las aplicaciones este trimestre, porque las claves más largas restauran el mismo margen ante el ataque cuántico que ante el clásico.", "rationale": "Incorrecto: las claves RSA más grandes no resisten una computadora cuántica relevante, y un cambio apresurado sin inventario rompe la interoperabilidad." },
      { "text": "Cifrar el tráfico sensible dos veces con el mismo algoritmo y las mismas claves, porque dos capas de la criptografía actual duplican el trabajo futuro del atacante.", "rationale": "Incorrecto: repetir una primitiva rota no añade fuerza real. La debilidad es la familia de algoritmos, no el número de veces que se aplica." },
      { "text": "Inventariar la criptografía y la vida útil de los datos, priorizar los datos duraderos, crear agilidad criptográfica híbrida poscuántica y fijar fechas a proveedores.", "rationale": "Correcto: cosechar ahora y descifrar después hace de la vida útil el motor. Sabe dónde vive la criptografía, hazla reemplazable y migra primero lo duradero." }
    ],
    "takeaway": "Cosechar ahora, descifrar después: urgencia según la vida útil del dato, inventario de cada algoritmo y agilidad criptográfica antes de verte forzado."
  },
  "7fcd9eaf-4608-4e51-9c12-47541403fb22": {
    "stem": "El grupo de clínicas ficticio Merrivale Health mueve correo y archivos a un proveedor SaaS y cancela sus propias copias, suponiendo que el proveedor restaurará indefinidamente los datos eliminados o cifrados por ransomware. El contrato ofrece una papelera de 30 días y ninguna restauración a un punto en el tiempo. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Confiar en el SLA de disponibilidad y la reputación del proveedor, porque la resiliencia de una gran plataforma SaaS hace innecesaria la copia del lado del cliente.", "rationale": "Incorrecto: disponibilidad no es protección de datos. El contrato ya dice 30 días sin restauración puntual; la reputación no lo modifica." },
      { "text": "Mapear la responsabilidad compartida, contratar retención, restauración y salida, y mantener copias independientes probadas bajo control y claves de Merrivale.", "rationale": "Correcto: el cliente sigue siendo dueño de sus datos y de su recuperación. Contrata lo que el proveedor realmente ofrece y guarda una copia independiente probada." },
      { "text": "Sincronizar una copia de cada buzón y unidad en los portátiles del personal, porque las copias distribuidas dan muchas versiones restaurables sin contrato de copias.", "rationale": "Incorrecto: las copias sincronizadas también sincronizan borrados y cifrado por ransomware, y dispersan datos de pacientes sin disciplina de retención." },
      { "text": "Pedir al gerente de cuenta una garantía escrita de que las restauraciones se tratarán caso por caso, porque un contacto nombrado puede escalar más allá del contrato.", "rationale": "Incorrecto: una garantía fuera del contrato es inaplicable en una crisis. Retención, restauración y salida van en términos contratados, probados antes de necesitarlos." }
    ],
    "takeaway": "SaaS mueve la operación, no la propiedad: mapea la responsabilidad compartida, contrata retención/restauración/salida y guarda copias independientes probadas."
  },
  "492f703a-dcd7-4bcc-9de8-6e5f1a1befee": {
    "stem": "En el fabricante ficticio Aldergrove Components, los administradores gestionan controladores de dominio y servidores de producción desde los mismos portátiles y segmento de red que usan para correo y navegación web. Un administrador engañado por phishing podría llegar a cada servidor. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Instalar antimalware y filtrado web más fuertes en los portátiles de administradores, porque detener la carga de phishing en el equipo protege los servidores detrás.", "rationale": "Incorrecto: las herramientas de equipo reducen un camino pero dejan intacto el alcance plano. Un phishing exitoso sigue aterrizando junto a cada servidor." },
      { "text": "Renombrar las cuentas de administrador y exigir contraseñas más largas, porque las identidades privilegiadas difíciles de adivinar hacen aceptable la red plana a diario.", "rationale": "Incorrecto: la oscuridad y la longitud no segmentan nada. El portátil engañado conserva sesiones activas y alcance de red a los controladores de dominio." },
      { "text": "Nivelar la admin: estaciones de acceso privilegiado o bastiones, cuentas admin separadas, protocolos admin bloqueados desde usuarios, MFA y registro de sesiones, con la decisión documentada.", "rationale": "Correcto: separa el plano de administración de la navegación diaria por dispositivo, cuenta y ruta de red, para que un phishing no se vuelva control del dominio." },
      { "text": "Exigir que cada empleado pase por la VPN corporativa antes de los servidores, porque los túneles cifrados hacen seguro el tráfico de administración en el segmento.", "rationale": "Incorrecto: una VPN cifra una ruta; no la autoriza ni la segmenta. El portátil engañado dentro del túnel sigue llegando a cada servidor como antes." }
    ],
    "takeaway": "Nivela el plano de administración: dispositivos, cuentas y rutas separados para el privilegio, para que un portátil diario engañado no llegue a los controladores."
  },
  "51ab9fab-665a-4c59-8e40-e125f048a583": {
    "stem": "Durante su venta pico, el minorista ficticio Northgate Outfitters enfrenta un ataque volumétrico de denegación de servicio que satura su enlace de internet. El cortafuegos descarta los paquetes, pero los clientes legítimos siguen sin llegar a la tienda. No hay contrato de limpieza en origen. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Desviar el tráfico por limpieza en origen o mitigación CDN/ISP, proteger el DNS, degradar lo no esencial y comunicar el estado mientras el ataque se absorbe en origen, documentando la decisión.", "rationale": "Correcto: un enlace saturado no se arregla en el sitio. Mueve la absorción a donde hay capacidad, mantén vivos DNS y ventas centrales e informa a los clientes." },
      { "text": "Comprar un cortafuegos local más grande con mayor rendimiento de paquetes, porque descartar más rápido el ataque en el perímetro restaurará la capacidad de los clientes.", "rationale": "Incorrecto: el cuello es el enlace mismo, ya lleno antes de que los paquetes lleguen a un cortafuegos. Una caja mayor tras un tubo saturado no cambia nada." },
      { "text": "Bloquear en el cortafuegos todo el tráfico de rangos extranjeros, porque la mayoría de fuentes están fuera y los clientes nacionales generan casi todo el ingreso pico.", "rationale": "Incorrecto: las fuentes son suplantadas y distribuidas, los clientes legítimos viajan y el enlace sigue saturado sin importar qué paquetes se descarten después." },
      { "text": "Poner la tienda fuera de línea hasta que acabe el ataque y publicar una disculpa, porque aguantar en silencio cuesta menos que las tarifas de mitigación de emergencia.", "rationale": "Incorrecto: salir de línea completa la meta del atacante y entrega el ingreso pico. La mitigación en origen, aun a precio de emergencia, defiende la venta atacada." }
    ],
    "takeaway": "Los ataques volumétricos se absorben en origen, no en tu cortafuegos: limpieza o desvío CDN, DNS protegido, degradación elegante y estado honesto."
  },
  "bf2c2142-1465-486b-8e36-4160bb120294": {
    "stem": "En el banco ficticio Corvid Financial, un gerente sospecha que un analista filtra listas de clientes y pide a seguridad instalar un registrador de teclas en sus teléfonos laboral y personal, leer todo su correo y revisar su portátil de casa. RR. HH. y Legal no han participado. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Instalar el registrador y leer el correo como se pidió, porque la sospecha de robo de datos de un gerente autoriza a seguridad a reunir evidencia por el medio más rápido.", "rationale": "Incorrecto: la sospecha no es autorización. El registro total y la intrusión personal pueden violar la privacidad y el derecho laboral y envenenar la evidencia." },
      { "text": "Involucrar a RR. HH., Legal y privacidad; monitoreo dirigido, proporcionado y legal de sistemas de la empresa con autorización documentada, evidencia preservada, con el resultado verificado.", "rationale": "Correcto: las investigaciones internas son asuntos de RR. HH. y Legal con apoyo de seguridad. Alcance estrecho a sistemas de la empresa, autorización escrita, evidencia admisible." },
      { "text": "Confrontar hoy al analista, revisar su escritorio y bolso y suspenderlo en el acto, porque la acción visible rápida disuade a otros internos y detiene la filtración ya.", "rationale": "Incorrecto: confrontar antes de preservar la evidencia avisa al sospechoso, invita a destruirla y una revisión sin autoridad crea exposición legal para el banco." },
      { "text": "Negarse a investigar, porque todo monitoreo de comunicaciones de un empleado viola la privacidad y el banco debe aceptar el riesgo de filtración como costo del negocio.", "rationale": "Incorrecto: el monitoreo legal y proporcionado de sistemas de la empresa es legítimo. Negarse a investigar abandona los datos de clientes y el deber de cuidado." }
    ],
    "takeaway": "Las investigaciones internas van por RR. HH. y Legal: monitoreo dirigido, proporcionado y legal de sistemas de la empresa, autorizado por escrito, evidencia preservada."
  },
  "04f9f2b0-0a21-4c67-8613-2d66ff2d5033": {
    "stem": "En la aseguradora ficticia Pellinore Mutual, la cuenta administradora de emergencia «break-glass» se usó 14 veces el trimestre pasado. La mayoría de usos no coincide con ninguna caída ni ticket, la contraseña no ha cambiado y todo el equipo de operaciones la comparte. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Eliminar hoy la cuenta break-glass, porque una cuenta de emergencia abusada tan seguido crea más riesgo que la caída rara para la que fue creada en un principio.", "rationale": "Incorrecto: eliminarla quita el último recurso cuando fallan los sistemas de identidad. La falla es el gobierno de la cuenta, no su existencia." },
      { "text": "Recordar al equipo de operaciones que reserve la cuenta para emergencias reales, porque las expectativas claras y la confianza profesional son el control proporcionado.", "rationale": "Incorrecto: catorce usos sin explicación prueban que los recordatorios no son un control. Una credencial compartida sin revisión seguirá usándose a la ligera." },
      { "text": "Renombrar la cuenta y enviar cada mes una contraseña nueva al equipo, porque la rotación regular y la oscuridad restauran el carácter de emergencia de la credencial.", "rationale": "Incorrecto: un secreto compartido enviado cada mes sigue compartido y sin responsable. Nadie puede decir quién lo usó y la rotación no crea revisión." },
      { "text": "Tratar los usos sin explicación como acceso privilegiado: rotar y sellar, revisar sesiones, exigir retiro con MFA, ticket, alerta y aprobación retrospectiva, con el resultado comunicado.", "rationale": "Correcto: el break-glass debe ser raro, alarmado y atribuible. Investiga el uso pasado, sella el secreto y que cada uso futuro se retire, alerte y se revise." }
    ],
    "takeaway": "El acceso break-glass debe ser raro, alarmado y atribuible: credencial sellada, retiro con MFA y ticket, alerta y revisión de cada uso."
  },
  "a6f77692-34de-4a4f-8f96-68e7794bcf18": {
    "stem": "El portal de clientes del proveedor SaaS ficticio Brightpath Systems acepta imágenes de perfil, verifica solo la extensión del archivo y guarda las subidas en una carpeta accesible por web donde los scripts pueden ejecutarse. Los desarrolladores proponen una lista negra de extensiones peligrosas. ¿Cuál es la MEJOR respuesta?",
    "options": [
      { "text": "Validar el contenido en el servidor, recodificar imágenes, nombres únicos, guardar fuera de la raíz web sin ejecución, escanear subidas y servir con encabezados seguros, documentando la decisión.", "rationale": "Correcto: confía en el contenido, no en los nombres. Recodificar destruye cargas incrustadas, el almacenamiento no ejecutable quita la ruta de shell y el escaneo cierra el resto." },
      { "text": "Aceptar la lista negra de extensiones y añadir entradas cuando aparezcan nuevos tipos de script, porque excluir extensiones peligrosas detiene las web shells conocidas.", "rationale": "Incorrecto: las listas negras persiguen evasiones: dobles extensiones, mayúsculas, mala interpretación del servidor. La carpeta aún ejecuta lo que pase la lista." },
      { "text": "Mover la verificación de extensión al JavaScript del navegador con un mensaje más claro, porque detener archivos malos antes de subirlos protege el servidor y al usuario.", "rationale": "Incorrecto: los controles del cliente son orientativos; un atacante llama la API directamente. El servidor aún guarda y puede ejecutar lo que recibe." },
      { "text": "Escanear cada semana la carpeta de subidas con antimalware y eliminar lo marcado, porque la limpieza regular retira las shells antes de que los atacantes las usen.", "rationale": "Incorrecto: una shell necesita minutos, no una semana. La limpieza semanal detecta tras el compromiso mientras la ruta ejecutable sigue abierta cada día." }
    ],
    "takeaway": "Las subidas son contenido no confiable: valida y recodifica en el servidor, nombres aleatorios, almacenamiento no ejecutable fuera de la raíz web, escaneo."
  },
  "44611e9d-77b2-4927-8278-7fffa2592ecf": {
    "stem": "En la fintech ficticia Valebridge Pay, los desarrolladores senior pueden saltarse la protección de ramas y desplegar correcciones sin revisar directamente a producción. El salto se usa cada semana por comodidad y un auditor lo ha señalado. ¿Cuál es la MEJOR acción?",
    "options": [
      { "text": "Mantener el salto para los senior y auditar sus despliegues cada mes, porque la experiencia más la revisión retrospectiva equilibra velocidad y control en una fintech.", "rationale": "Incorrecto: la auditoría mensual encuentra cambios malos tras afectar a clientes, y el uso semanal prueba que el salto es la ruta normal, no la de emergencia." },
      { "text": "Quitar de inmediato todos los derechos de despliegue a producción a los desarrolladores, emergencias incluidas, porque solo un equipo de operaciones debe entregar pagos.", "rationale": "Incorrecto: abolir la ruta de emergencia garantiza una improvisada y más lenta durante un incidente real. La meta es una ruta de emergencia gobernada, no ninguna." },
      { "text": "Aplicar ramas protegidas con revisión y controles requeridos; mantener una vía de emergencia con doble aprobación, plazo, registro, alerta y revisión retrospectiva.", "rationale": "Correcto: el cambio normal pasa revisión y controles automatizados, mientras las emergencias reales conservan una vía rápida pero doblemente controlada y registrada." },
      { "text": "Añadir un aviso en la pantalla de salto pidiendo confirmar que el cambio es urgente, porque un clic deliberado crea responsabilidad sin frenar la entrega del software.", "rationale": "Incorrecto: un aviso que todos pulsan cada semana no es un control. No crea revisión, ni doble aprobación, ni evidencia en la que un auditor pueda apoyarse." }
    ],
    "takeaway": "Protege la ruta de entrega: revisión y controles requeridos para el cambio normal, y una vía de emergencia con doble aprobación, registro y revisión retrospectiva."
  }
};
