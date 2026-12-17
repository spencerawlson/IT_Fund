// Traducción al español de las lecciones CISSP — fuente de autoría únicamente (ver security.es.js).
// Estructura estrictamente paralela a ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traducción al español de las lecciones CISSP traducidas
// (cissp-mindset, cissp-d1, cissp-d1b a cissp-d8, cissp-cap-d1 a cissp-cap-d8 —
// las 19 lecciones CISSP, cola terminada el 2026-12-17). Estructura estrictamente
// paralela a ../cissp.js (mismas secciones, párrafos, pilas, ejemplos,
// filas de resumen y URL).

  'cissp-mindset': {
    overview: [
      'El CISSP no es un examen técnico disfrazado de examen de gestión; realmente te pide pensar como un líder de seguridad que asesora al negocio. Muchos candidatos con sólidas habilidades técnicas reprueban porque eligen la respuesta que daría un ingeniero, no la que daría un asesor de riesgos.',
      'Esta lección cubre las prioridades detrás de las respuestas del CISSP, la responsabilidad última, el debido cuidado y la diligencia debida, el Código de Ética de ISC2, los controles justificados por su costo, la defensa en profundidad, y el formato del examen y los requisitos de experiencia.',
    ],
    learn: [
      {
        heading: 'Las prioridades detrás de cada respuesta',
        body: [
          'La seguridad de las personas va primero, siempre. La protección de la vida supera a los datos, los sistemas y el dinero en todo escenario, y por eso las salidas de emergencia se abren ante una falla.',
          'La alta dirección es, en última instancia, responsable de la seguridad (accountability). La responsabilidad operativa puede delegarse a los equipos de seguridad; la responsabilidad última no. Las respuestas del CISSP favorecen el punto de vista de un asesor de riesgos del negocio, no el de un técnico: elige la opción que alinea la seguridad con los objetivos del negocio.',
          'Antes de elegir cualquier control, comprende el riesgo y los requisitos del negocio: evalúa y luego trata. La tecnología rara vez es la primera respuesta. En la mayoría de los escenarios, el mejor «primer paso» es recopilar hechos o consultar las políticas y a las partes interesadas, no tomar una medida drástica y unilateral.',
        ],
      },
      {
        heading: 'Debido cuidado, ética y costo',
        body: [
          'El debido cuidado (due care) es hacer lo correcto, actuar como lo haría una persona prudente; la diligencia debida (due diligence) es verificar que se está haciendo. Faltar al debido cuidado es negligencia.',
          'El Código de Ética de ISC2 tiene cuatro cánones, que se aplican en orden cuando entran en conflicto: proteger a la sociedad, el bien común, la confianza pública necesaria y la infraestructura; actuar con honor, honestidad, justicia, responsabilidad y legalidad; prestar un servicio diligente y competente a los mandantes; promover y proteger la profesión.',
          'Un control nunca debería costar más que el valor del activo que protege. Más precisamente, su costo anual debería ser menor que la reducción de la pérdida anual esperada (annualised loss expectancy, ALE) que aporta. La defensa en profundidad combina capas de controles administrativos, técnicos y físicos para que ninguna falla única sea fatal.',
        ],
      },
      {
        heading: 'El examen y la certificación',
        body: [
          'El examen CISSP en inglés usa pruebas adaptativas por computadora (computerised adaptive testing, CAT): de 100 a 150 preguntas en 3 horas, con una puntuación aprobatoria de 700 sobre 1000. La certificación completa exige 5 años de trabajo remunerado en 2 o más de los 8 dominios; un título pertinente o una certificación aprobada puede eximir 1 año. Si apruebas sin la experiencia, te conviertes en Associate of ISC2 mientras la adquieres.',
        ],
      },
      {
        heading: 'Pensar en riesgos, no en herramientas',
        body: [
          'Cuando dos respuestas parecen técnicamente correctas, el examen busca la que más reduce el riesgo al menor costo y sigue el proceso establecido. Una corrección técnicamente elegante que se salta la evaluación de riesgos, ignora las políticas o actúa sin la autoridad del propietario suele ser el distractor. Pregúntate: ¿qué elegiría un gerente prudente, responsable de las personas, las obligaciones legales y el negocio?, no qué tomaría primero un ingeniero.',
          'El mismo instinto responde las preguntas de «qué hacer primero». El primer paso casi siempre es recopilar hechos, verificar qué ocurrió y consultar las políticas y a las partes interesadas, no reconfigurar un sistema, avisar a un regulador o sancionar a alguien por una sospecha. Actuar antes de comprender convierte un incidente manejable en un segundo incidente, y el examen lo castiga sistemáticamente.',
          'La propia certificación recompensa esa misma visión a largo plazo. Debe mantenerse con educación profesional continua —120 créditos CPE por cada ciclo de tres años— más una cuota anual de mantenimiento, y todo titular del CISSP atestigua el Código de Ética como condición para conservar la certificación. Trata el examen como el inicio de la obligación profesional, no como su fin.',
        ],
      },
    ],
    examples: [
      {
        title: 'Elige la respuesta CISSP',
        code: 'Escenario: suena una alarma de incendio mientras estás\ncreando una imagen de un servidor comprometido como evidencia.\n\nA. Terminar la imagen y salir      (protege la evidencia)\nB. Apagar el servidor y salir      (protege los datos)\nC. Salir de inmediato              (protege a las personas)  <- respuesta\nD. Llamar al CISO para que decida  (aplaza la decisión)',
        explanation: 'La protección de la vida supera a la evidencia, los datos y los sistemas, siempre. Cuando varias opciones son técnicamente sensatas, elige la que elegiría un gerente responsable de las personas y del negocio.',
      },
    ],
    cheatSheet: [
      ['Primera prioridad', 'La seguridad de las personas'],
      ['Responsabilidad última', 'La alta dirección; no se puede delegar'],
      ['Punto de vista', 'Asesor de riesgos del negocio'],
      ['Antes de cualquier control', 'Comprender el riesgo y los requisitos'],
      ['Mejor primer paso', 'Recopilar hechos, consultar políticas y partes interesadas'],
      ['Debido cuidado / diligencia debida', 'Hacer lo correcto / verificar que se haga'],
      ['Cánones éticos (orden)', 'Sociedad; con honor; mandantes; profesión'],
      ['Costo de un control', 'Menor que la reducción de la ALE'],
      ['Defensa en profundidad', 'Capas administrativas, técnicas y físicas'],
      ['Examen', 'CAT, 100 a 150 preguntas, 3 h, 700/1000'],
      ['Experiencia', '5 años en 2 o más dominios (exención de 1 año posible)'],
    ],
    further_reading: [
      { title: 'Certificación CISSP', url: 'https://www.isc2.org/certifications/cissp' },
      { title: 'Código de Ética de ISC2', url: 'https://www.isc2.org/ethics' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
  },

  'cissp-d1': {
    overview: [
      'El dominio 1 es el más grande, con el 16 % del examen, y enmarca todo lo demás: cómo las organizaciones gobiernan la seguridad, analizan y aceptan el riesgo, cumplen sus obligaciones legales, siguen operando durante una interrupción y gestionan a las personas.',
      'Esta lección cubre el análisis de riesgos y el marco de gestión de riesgos del NIST (Risk Management Framework), el riesgo residual, la continuidad del negocio y el MTD, el derecho de propiedad intelectual, los controles de personal, el riesgo de la cadena de suministro, ISO 27001 y el modelado de amenazas STRIDE.',
    ],
    learn: [
      {
        heading: 'Riesgo',
        body: [
          'El análisis cuantitativo de riesgos usa valores monetarios (SLE, ARO, ALE); el análisis cualitativo usa calificaciones como alto, medio y bajo. La mayoría de las organizaciones combina ambos.',
          'El marco de gestión de riesgos del NIST (SP 800-37) tiene siete pasos. La autorización es la decisión de la dirección de aceptar el riesgo residual, el riesgo que queda después de aplicar los controles. Alguien con la autoridad necesaria debe aceptarlo explícitamente.',
          { stack: {
            title: 'Marco de gestión de riesgos del NIST (SP 800-37)',
            items: [
              { badge: '1', name: 'Preparar (Prepare)', does: 'Definir el contexto, los roles y la estrategia de riesgo antes de cualquier trabajo en el sistema.' },
              { badge: '2', name: 'Categorizar (Categorize)', does: 'Clasificar el sistema según el impacto de perder confidencialidad, integridad o disponibilidad.' },
              { badge: '3', name: 'Seleccionar (Select)', does: 'Elegir una línea base de controles y adaptarla.' },
              { badge: '4', name: 'Implementar (Implement)', does: 'Poner los controles en práctica y documentarlos.' },
              { badge: '5', name: 'Evaluar (Assess)', does: 'Probar que los controles funcionan como se espera.' },
              { badge: '6', name: 'Autorizar (Authorize)', does: 'Un alto funcionario acepta explícitamente el riesgo residual.' },
              { badge: '7', name: 'Monitorear (Monitor)', does: 'Vigilar continuamente los controles y el riesgo, y reevaluar ante cambios.' },
            ],
          } },
          'El modelado de amenazas (threat modelling) encuentra fallas de diseño antes de que se construyan. STRIDE, de Microsoft, cubre la suplantación de identidad (Spoofing), la alteración (Tampering), el repudio (Repudiation), la divulgación de información (Information disclosure), la denegación de servicio (Denial of service) y la elevación de privilegios (Elevation of privilege).',
        ],
      },
      {
        heading: 'Continuidad',
        body: [
          'Un plan de continuidad del negocio (business continuity plan, BCP) mantiene en marcha las funciones críticas del negocio durante una interrupción; el plan de recuperación ante desastres (disaster recovery plan, DRP) es el subconjunto centrado en TI que restaura los sistemas. El tiempo máximo de inactividad tolerable (maximum tolerable downtime, MTD) es el período más largo que una función puede estar caída antes de sufrir un daño inaceptable, y el RTO debe ser menor o igual que el MTD.',
        ],
      },
      {
        heading: 'Derecho y propiedad intelectual',
        body: [
          'Un secreto comercial se protege manteniéndolo en secreto con medidas razonables (acuerdos de confidencialidad, control de acceso); no hay registro, y la protección dura mientras se mantenga secreto. Una patente de utilidad de EE. UU. dura generalmente 20 años desde su presentación. Los derechos de autor duran toda la vida del autor más 70 años. Las marcas pueden renovarse indefinidamente mientras estén en uso.',
        ],
      },
      {
        heading: 'Personas, proveedores y normas',
        body: [
          'La separación de funciones divide las tareas críticas para que ninguna persona pueda cometer fraude por sí sola; la colusión se vuelve necesaria. La rotación de puestos y las vacaciones obligatorias ayudan a detectar el fraude. Cuando alguien se va, RR. HH. y TI actúan juntos, revocando el acceso en el momento de la notificación o antes, y recuperando los activos.',
          'La gestión de riesgos de la cadena de suministro evalúa y monitorea a los proveedores, incluidos sus propios proveedores, mediante listas de materiales de software (SBOM), requisitos de seguridad contractuales y cláusulas de derecho de auditoría. ISO/IEC 27001 especifica los requisitos de un sistema de gestión de seguridad de la información (SGSI); ISO/IEC 27002 proporciona la guía de controles.',
        ],
      },
      {
        heading: 'Tratamientos del riesgo y estructura de gobierno',
        body: [
          'Una vez evaluado un riesgo, recibe uno de cuatro tratamientos: evitarlo eliminando la actividad, transferirlo mediante seguros o externalización, mitigarlo con controles, o aceptarlo formalmente con un propietario y una fecha de revisión. Transferir nunca transfiere la responsabilidad última: si un proveedor falla, la organización sigue siendo dueña del riesgo, y por eso importan los contratos, los niveles de servicio y las cláusulas de derecho de auditoría. El apetito de riesgo es cuánto riesgo está dispuesta a asumir la dirección en busca de sus objetivos; la tolerancia al riesgo es la variación aceptable alrededor de ese apetito.',
          'El gobierno convierte estas decisiones en estructura. La alta dirección aprueba las políticas y acepta el riesgo; un comité directivo de seguridad alinea la seguridad con las prioridades del negocio en todos los departamentos; el CISO asesora e implementa, pero no es dueño del riesgo del negocio. Las políticas expresan la intención obligatoria, las normas dan los detalles, los procedimientos dan los pasos y las directrices recomiendan. Cuando un escenario pregunta quién decide, la respuesta casi siempre es el propietario del negocio, no el equipo de seguridad.',
        ],
      },
    ],
    examples: [
      {
        title: 'Riesgo cuantitativo: ¿vale la pena el control?',
        code: 'Valor del activo (AV)             500.000 $\nFactor de exposición (EF)         40 %\nSLE = AV x EF                     200.000 $\nARO (una vez cada 4 años)         0,25\nALE = SLE x ARO                   50.000 $ al año\n\nCosto del control                 30.000 $ al año\nALE después del control           10.000 $ al año\nValor = 50.000 - 10.000 - 30.000 = 10.000 $ al año  -> justificado',
        explanation: 'Un control vale la pena comprarlo cuando la reducción de la ALE supera su costo anual. Preséntalo a la dirección exactamente en estos términos.',
      },
    ],
    cheatSheet: [
      ['Cuantitativo o cualitativo', 'Dinero (ALE) o alto/medio/bajo'],
      ['Pasos del RMF del NIST', 'Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor'],
      ['Autorizar', 'La dirección acepta el riesgo residual'],
      ['Riesgo residual', 'Lo que queda después de los controles'],
      ['BCP o DRP', 'Funciones del negocio o restauración de TI'],
      ['MTD', 'Tiempo máximo de inactividad tolerable; RTO ≤ MTD'],
      ['Secreto comercial', 'Protegido mientras se mantenga secreto'],
      ['Patente / derechos de autor', '20 años desde la presentación / vida + 70'],
      ['Separación de funciones', 'El fraude requiere colusión'],
      ['ISO 27001 / 27002', 'Requisitos del SGSI / guía de controles'],
      ['STRIDE', 'Spoofing, Tampering, Repudiation, Info disclosure, DoS, EoP'],
    ],
    further_reading: [
      { title: 'NIST SP 800-37, Risk Management Framework', url: 'https://csrc.nist.gov/pubs/sp/800/37/r2/final' },
      { title: 'NIST SP 800-30, Guide for Conducting Risk Assessments', url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final' },
      { title: 'NIST SP 800-39, Managing Information Security Risk', url: 'https://csrc.nist.gov/pubs/sp/800/39/final' },
    ],
  },

  'cissp-d1b': {
    overview: [
      'Esta inmersión profunda lleva el dominio 1 más lejos en la maquinaria de gobernanza que tanto le gusta al examen: qué contienen realmente los planes de continuidad del negocio y de recuperación ante desastres, cómo se prueba la recuperación, cómo se clasifican los controles, cómo se estructuran las políticas y cómo se controla a las propias personas.',
      'Esta lección cubre el contenido de los planes BCP y DRP, el análisis de impacto en el negocio (business impact analysis, BIA), el RTO y el RPO, los tipos de pruebas de recuperación, desde la lista de verificación hasta la prueba en paralelo, los tipos y categorías de controles, la jerarquía de política a directrices y los controles de seguridad del personal.',
    ],
    learn: [
      {
        heading: 'Continuidad: planes y análisis',
        body: [
          'El plan de continuidad del negocio (business continuity plan, BCP) mantiene en funcionamiento las funciones críticas del negocio durante una interrupción; el plan de recuperación ante desastres (disaster recovery plan, DRP) restaura los sistemas de TI. El DRP es el subconjunto centrado en TI del esfuerzo más amplio de continuidad, y el BCP pertenece al negocio, no solo a TI.',
          'Un BCP contiene el análisis de impacto en el negocio, las estrategias de recuperación, los procedimientos de activación del plan, los roles y responsabilidades, los planes de comunicación y el mantenimiento del plan. Un DRP contiene los procedimientos de recuperación de sistemas, los objetivos de RTO y RPO, los pasos de copia de seguridad y restauración y los detalles del sitio alternativo.',
          'El análisis de impacto en el negocio identifica las funciones críticas y sus dependencias, el tiempo máximo de inactividad tolerable (maximum tolerable downtime, MTD), los objetivos de RTO y RPO y los impactos financieros y operativos de una interrupción. El BIA determina las prioridades tanto del BCP como del DRP.',
          'El RTO indica con qué rapidez debe restaurarse una función; el RPO indica cuánta pérdida de datos es tolerable. El RTO debe caber dentro del tiempo máximo de inactividad tolerable, y el RPO determina con qué frecuencia haces copias de seguridad.',
        ],
      },
      {
        heading: 'Probar la recuperación',
        body: [
          'De menos a más disruptivo: revisión de lista de verificación o lectura, ejercicio estructurado (tabletop) donde el equipo recorre el plan paso a paso, simulación donde el equipo practica en un escenario ficticio, prueba en paralelo donde los sistemas de recuperación funcionan junto a producción, e interrupción completa donde producción realmente conmuta.',
          'Los ejercicios estructurados son baratos y se basan en la discusión, ideales para encontrar vacíos en el plan. Las simulaciones añaden realismo sin tocar producción. Las pruebas en paralelo validan el plan de cerca, pero necesitan capacidad duplicada. La interrupción completa es la más realista y la más riesgosa, así que se hace rara vez y con cuidado.',
        ],
      },
      {
        heading: 'Controles: tipos y categorías',
        body: [
          'Los tipos de controles describen su intención: los controles preventivos detienen los incidentes (reglas de cortafuegos), los detectivos los detectan en curso (IDS), los correctivos restauran después (copias de seguridad), los disuasorios desalientan al atacante (señales de advertencia, políticas), los de recuperación restauran las operaciones (conmutación por error) y los compensatorios sustituyen al control principal cuando este no es viable.',
          'Las categorías de controles describen dónde vive el control: administrativos (políticas, capacitación, procedimientos), técnicos (cortafuegos, cifrado, autenticación aplicada por los sistemas) y físicos (guardias, cerraduras, cámaras). Un mismo control tiene a la vez un tipo y una categoría.',
          'Políticas, normas, procedimientos y directrices forman una jerarquía. La política establece una intención general obligatoria y necesita la aprobación de la alta dirección; las normas dan detalles obligatorios; los procedimientos son instrucciones paso a paso; las directrices son recomendadas, no obligatorias.',
        ],
      },
      {
        heading: 'Seguridad del personal',
        body: [
          'Las personas son a la vez un activo y un riesgo. La separación de funciones divide las tareas críticas para que el fraude necesite colusión. Las vacaciones obligatorias fuerzan a otra persona a desempeñar las funciones de alguien, lo que puede revelar fraude o irregularidades. La rotación de puestos reduce tanto la oportunidad de fraude como los puntos únicos de conocimiento.',
          'Estos controles funcionan como conjunto: la separación de funciones impide el fraude unilateral, las vacaciones obligatorias detectan el fraude en curso y la rotación de puestos limita cuánto tiempo una persona ocupa un puesto sensible sin ser observada.',
        ],
      },
      {
        heading: 'Sitios alternativos y evaluación de controles',
        body: [
          'Los sitios de recuperación equilibran costo y velocidad. Un sitio caliente (hot site) está listo para asumir de inmediato, con datos y sistemas en vivo; un sitio tibio (warm site) tiene hardware y conectividad, pero necesita que se restauren los datos; un sitio frío (cold site) es espacio vacío y energía. Los acuerdos recíprocos, donde dos organizaciones alojan mutuamente su recuperación, son baratos pero frágiles: el socio puede verse afectado por el mismo desastre. La elección se deriva de las cifras del BIA, no solo del presupuesto.',
          'El tiempo máximo de inactividad tolerable es todo el presupuesto de recuperación: equivale al objetivo de tiempo de recuperación (RTO) más el tiempo de recuperación del trabajo, el tiempo necesario después de que los sistemas vuelven antes de que las personas puedan realmente trabajar de nuevo. Los controles mismos deben evaluarse, no solo instalarse: prueba si un control está bien diseñado y si funciona eficazmente con el tiempo, porque un control que existe en el papel y falla en la práctica es peor que ningún control: crea una falsa confianza.',
        ],
      },
    ],
    examples: [
      {
        title: 'Del BIA a los objetivos de recuperación',
        code: 'Función          MTD      RTO      RPO      Estrategia\n----------------  -------  -------  -------  ------------------------------\nToma de pedidos   8 h      4 h      15 min   Sitio tibio + envío de registros\nNómina            5 días   2 días   24 h     Restaurar de la copia nocturna\nWiki de intranet  14 días  7 días   1 semana Reconstruir de la copia semanal',
        explanation: 'El BIA fija el MTD; el RTO debe caber dentro de él y el RPO determina la frecuencia de las copias. La estrategia (y su costo) se deriva de esas cifras, no al revés.',
      },
    ],
    cheatSheet: [
      ['BCP o DRP', 'Las funciones del negocio siguen / los sistemas de TI se restauran'],
      ['Contenido del BCP', 'BIA, estrategias, activación, roles, comunicaciones, mantenimiento'],
      ['Contenido del DRP', 'Procedimientos de recuperación, RTO/RPO, copias, sitio alternativo'],
      ['El BIA identifica', 'Funciones críticas, dependencias, MTD, RTO/RPO, impactos'],
      ['RTO / RPO', 'Con qué rapidez restaurar / cuánta pérdida de datos es aceptable'],
      ['Orden de pruebas', 'Lista de verificación, ejercicio estructurado, simulación, paralelo, interrupción completa'],
      ['Tipos de controles', 'Preventivos, detectivos, correctivos, disuasorios, de recuperación, compensatorios'],
      ['Categorías de controles', 'Administrativos, técnicos, físicos'],
      ['Jerarquía', 'Política (intención) > norma (detalles) > procedimiento (pasos) > directrices (recomendado)'],
      ['Vacaciones obligatorias', 'Control detectivo contra el fraude'],
      ['Rotación de puestos', 'Menos oportunidad de fraude, sin puntos únicos de conocimiento'],
    ],
    further_reading: [
      { title: 'NIST SP 800-34, Contingency Planning Guide', url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/final' },
      { title: 'NIST SP 800-53, Security and Privacy Controls', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final' },
      { title: 'NIST Cybersecurity Framework', url: 'https://www.nist.gov/cyberframework' },
    ],
  },

  'cissp-d2': {
    overview: [
      'El dominio 2 (10 %) trata de saber qué información tienes, quién es responsable de ella, cómo se clasifica, cuánto tiempo la conservas y cómo la destruyes. Suena administrativo, pero los datos que nunca se inventariaron o nunca se destruyeron están detrás de muchas brechas.',
      'Esta lección cubre el inventario de activos, la clasificación y los roles, la remanencia de datos y la sanitización de medios, la retención, los roles del RGPD y la seudonimización, la definición de alcance y la adaptación de líneas base, y la gestión de derechos digitales (DRM).',
    ],
    learn: [
      {
        heading: 'Conócelo, sé su dueño, clasifícalo',
        body: [
          'El primer paso en la seguridad de activos es identificar e inventariar los activos: no puedes proteger lo que no sabes que tienes.',
          'El propietario de los datos los clasifica y es responsable último de ellos; los custodios implementan las protecciones que el propietario especifica. La clasificación del gobierno de EE. UU., desde el nivel más alto: Top Secret, Secret, Confidential, más Unclassified. Los esquemas comerciales usan niveles como confidencial o propietario, privado, sensible y público.',
          'Una política de retención conserva los datos solo el tiempo necesario legal y operativamente. La sobrerretención aumenta el impacto de una brecha y el costo del descubrimiento electrónico (e-discovery).',
        ],
      },
      {
        heading: 'Sanitización de medios',
        body: [
          'La remanencia de datos es el dato residual que queda en un medio tras la eliminación, y por eso importa la sanitización. NIST SP 800-88 define tres niveles: Clear (sobrescritura, adecuada para reutilizar dentro de la organización), Purge (técnicas más fuertes que derrotan la recuperación de laboratorio, adecuada para reutilizar fuera) y Destroy (destrucción física).',
          'La desmagnetización no funciona en los SSD, porque no son magnéticos. Usa el borrado criptográfico, el comando de borrado seguro del fabricante o la destrucción física.',
        ],
      },
      {
        heading: 'Roles y técnicas de privacidad',
        body: [
          'En el RGPD, el responsable del tratamiento decide la finalidad y los medios del tratamiento de datos personales; el encargado del tratamiento actúa en nombre del responsable. Un proveedor de nube es típicamente un encargado.',
          'La seudonimización reemplaza los identificadores para que los datos no puedan vincularse a una persona sin información adicional guardada por separado. Los datos seudonimizados siguen siendo datos personales según el RGPD; los datos verdaderamente anonimizados no lo son.',
        ],
      },
      {
        heading: 'Líneas base y DRM',
        body: [
          'La definición de alcance (scoping) selecciona de una línea base estándar (como NIST SP 800-53) los controles relevantes para un sistema; la adaptación (tailoring) luego los ajusta al entorno. La gestión de derechos digitales (digital rights management, DRM) protege cómo se usa el contenido después de su distribución, controlando la copia, la impresión y el reenvío.',
        ],
      },
      {
        heading: 'Manejo, etiquetado y los estados de los datos',
        body: [
          'La clasificación solo es útil cuando determina el manejo. El etiquetado y el marcado hacen visible la clase en documentos, medios y pantallas, y siguen las reglas de manejo: los datos restringidos se cifran, tienen control de acceso y nunca se envían por correo fuera de la organización; los datos internos permanecen dentro; los datos públicos necesitan sobre todo integridad, para que nadie pueda alterarlos sin ser notado. Las reglas deben estar escritas, enseñarse y aplicarse: un esquema de clasificación que nadie sigue es decoración.',
          'La protección cambia con el estado de los datos. Los datos en reposo se protegen con cifrado y control de acceso; los datos en tránsito, con TLS y VPN; los datos en uso son los más difíciles, porque deben descifrarse para procesarse, y por eso importan ahí el control de acceso, las protecciones de memoria y la ejecución confiable. La tokenización reemplaza valores sensibles con tokens guardados en una bóveda, de modo que una base de datos robada no entrega nada utilizable; el enmascaramiento oculta parte de un valor, como mostrar solo los últimos cuatro dígitos de un número de tarjeta, para visualización y pruebas.',
        ],
      },
    ],
    examples: [
      {
        title: 'Tabla de clasificación y manejo de datos',
        code: 'Clase         Ejemplo               Almacenamiento    Transmisión       Eliminación\n------------  --------------------  ----------------  ----------------  -----------------\nRestringido   Datos de tarjeta, salud Cifrado, MFA    TLS + bloqueo DLP Purge o destruir\nConfidencial  Contratos, salarios   Cifrado           TLS               Purge\nInterno       Políticas, organigrama Control de acceso Cualquier canal interno Clear\nPúblico       Sitio de marketing    Cualquiera        Cualquiera        Ninguna',
        explanation: 'El propietario de los datos asigna la clase; el custodio aplica las reglas de manejo. Una clasificación sin reglas de manejo no cambia nada.',
      },
    ],
    cheatSheet: [
      ['Primer paso', 'Identificar e inventariar activos'],
      ['Propietario o custodio', 'Clasifica, responsable último / implementa'],
      ['Clasificación de EE. UU.', 'Top Secret > Secret > Confidential > Unclassified'],
      ['Remanencia de datos', 'Datos residuales tras la eliminación'],
      ['NIST 800-88', 'Clear, Purge, Destroy'],
      ['SSD', 'Sin desmagnetización: borrado criptográfico, borrado seguro, destruir'],
      ['Retención', 'Solo el tiempo necesario'],
      ['Responsable o encargado', 'Decide la finalidad / actúa en nombre'],
      ['Seudonimizado', 'Sigue siendo dato personal (anonimizado no)'],
      ['Alcance / adaptación', 'Seleccionar controles relevantes / ajustarlos'],
      ['DRM', 'Controla el uso después de la distribución'],
    ],
    further_reading: [
      { title: 'NIST SP 800-88, Media Sanitization', url: 'https://csrc.nist.gov/pubs/sp/800/88/r1/final' },
      { title: 'Texto completo del RGPD', url: 'https://gdpr-info.eu/' },
      { title: 'Panorama de la legislación europea de protección de datos', url: 'https://commission.europa.eu/law/law-topic/data-protection_en' },
    ],
  },

  'cissp-d2b': {
    overview: [
      'Esta inmersión profunda extiende el dominio 2 más allá de la clasificación y la sanitización, a toda la vida de los datos: las fases del ciclo de vida que la protección debe seguir, los roles que gobiernan los datos, cuánto tiempo se conservan y cuándo debe detenerse la destrucción, cómo funciona la prevención de pérdida de datos en red, endpoint y nube, y los controles que protegen los datos en entornos de nube.',
      'Esta lección cubre las seis fases del ciclo de vida de los datos, propietario frente a administrador de datos (steward) frente a custodio, los periodos de retención y las retenciones legales (legal holds), la DLP de red, endpoint y nube, la soberanía y residencia de datos, y los controles de datos en la nube.',
    ],
    learn: [
      {
        heading: 'El ciclo de vida de los datos y sus roles',
        body: [
          'La protección debe seguir a los datos en cada fase de su ciclo de vida: la mayoría de las brechas explotan las fases de compartir y archivar, no la propia base de datos.',
          { stack: {
            title: 'El ciclo de vida de los datos',
            items: [
              { badge: '1', name: 'Crear (Create)', does: 'Los datos se generan o capturan. Clasifícalos aquí.' },
              { badge: '2', name: 'Almacenar (Store)', does: 'Se guardan en almacenamiento. Cífralos y controla el acceso.' },
              { badge: '3', name: 'Usar (Use)', does: 'Se ven o procesan. Aplica privilegio mínimo y registra el acceso.' },
              { badge: '4', name: 'Compartir (Share)', does: 'Se ponen a disposición de otros. Aplica DLP y transferencia segura.' },
              { badge: '5', name: 'Archivar (Archive)', does: 'Se mueven a almacenamiento a largo plazo. Sigue las reglas de retención.' },
              { badge: '6', name: 'Destruir (Destroy)', does: 'Se eliminan permanentemente. Sanitiza o destruye las claves (crypto-shredding).' },
            ],
          } },
          'El propietario de los datos es responsable último de ellos y los clasifica. El administrador de datos (data steward) gestiona día a día su calidad y manejo según la política del propietario. El custodio mantiene los sistemas que almacenan y procesan los datos. El propietario decide, el steward supervisa el manejo, el custodio opera.',
          'Los requisitos de manejo aumentan con la clasificación: las clasificaciones más altas necesitan marcado, cifrado y control de acceso estricto, mientras que los datos públicos necesitan sobre todo integridad. Las reglas deben estar escritas, enseñarse y aplicarse, o no existen.',
        ],
      },
      {
        heading: 'Retención y retenciones legales',
        body: [
          'Un periodo de retención lo fijan los requisitos legales y regulatorios más la necesidad del negocio, lo que sea más largo, y la justificación debe documentarse. La sobrerretención infla el impacto de las brechas y los costos de descubrimiento electrónico; la subretención arriesga el incumplimiento.',
          'Una retención legal (legal hold, o litigation hold) suspende la destrucción normal para preservar los datos relevantes para un litigio. Destruir datos bajo una retención puede considerarse destrucción de evidencia (spoliation). Las retenciones y los calendarios de retención se extienden a las copias de seguridad y archivos, no solo a los datos en vivo.',
        ],
      },
      {
        heading: 'Prevención de pérdida de datos',
        body: [
          'La DLP de red inspecciona los datos en movimiento en puntos de salida como el correo, las subidas web y las transferencias de archivos. La DLP de endpoint controla unidades USB, impresión, portapapeles y almacenamiento local en los equipos, cerrando la vía de exfiltración por medios extraíbles («sneakernet»). La DLP de nube, a menudo entregada mediante un CASB, escanea subidas, enlaces compartidos y aplicaciones de colaboración SaaS.',
          'Ante una violación de política, la DLP puede bloquear, poner en cuarentena, cifrar o alertar. Las implementaciones nuevas deben empezar en modo monitoreo y alerta antes de imponer bloqueos, para no romper los flujos de trabajo legítimos el primer día.',
        ],
      },
      {
        heading: 'Datos en la nube',
        body: [
          'El cliente, no el proveedor, es dueño de los datos en una aplicación SaaS; los contratos deben establecer explícitamente la propiedad, la devolución y la eliminación. En IaaS, el cliente es dueño de los datos y las capas del sistema operativo, mientras el proveedor es dueño del hipervisor hacia abajo, así que las claves gestionadas por el cliente (BYOK), el cifrado de almacenamiento y los endpoints privados son controles que el cliente debe aplicar.',
          'La soberanía de datos significa que los datos están sujetos a las leyes del país donde se almacenan o procesan, lo que determina la elección de la región de nube para datos regulados. La residencia de datos solo trata de dónde se almacenan; puedes cumplir la residencia y aun así fallar en soberanía.',
          'Las herramientas de descubrimiento y clasificación de datos escanean automáticamente los almacenes de datos para encontrar y etiquetar datos sensibles como datos personales o números de tarjeta. No puedes aplicar reglas de manejo a datos que no has encontrado, y por eso el descubrimiento precede a la aplicación.',
        ],
      },
      {
        heading: 'Minimización y derechos del titular de los datos',
        body: [
          'Recopila solo los datos que necesitas, consérvalos solo el tiempo que los necesitas y da acceso solo a quienes lo necesitan. La minimización de datos es a la vez un principio de privacidad y un control de seguridad: los datos que nunca recopilaste no pueden filtrarse, y los datos que eliminaste a tiempo no pueden robarse. Cada campo, copia y año de retención extra es riesgo cargado sin beneficio.',
          'La ley de privacidad da a las personas derechos sobre sus datos, y el examen espera que conozcas su forma. En el RGPD, un titular puede solicitar acceso a sus datos, corrección de errores, supresión y portabilidad a otro proveedor. La supresión debe llegar a las copias de seguridad y archivos en la medida de lo posible: «eliminamos el registro en vivo» no es una respuesta completa cuando los mismos datos están en la copia del mes pasado. Cuando llega una solicitud, el primer paso es verificar la identidad del solicitante antes de revelar nada.',
        ],
      },
    ],
    examples: [
      {
        title: 'Sanitizar medios según NIST SP 800-88',
        code: 'Medio                      ¿Sale de la org.?  Método\n-------------------------  -----------------  --------------------------------\nDisco duro, reutilizado internamente  No      Clear  (una sobrescritura)\nDisco duro, vendido a reciclador      Sí      Purge  (ATA Secure Erase) o destruir\nSSD, cualquier reutilización          Cualquiera  Purge  (borrado criptográfico / comando sanitize)\nSSD, fin de vida                      Sí      Destroy (triturar), con certificado',
        explanation: 'El método depende de adónde va el medio y de la clasificación de los datos. La desmagnetización no hace nada a los SSD.',
      },
    ],
    cheatSheet: [
      ['Ciclo de vida', 'Crear, almacenar, usar, compartir, archivar, destruir'],
      ['Propietario / steward / custodio', 'Responsable último, clasifica / gestiona el manejo / mantiene sistemas'],
      ['Manejo', 'Aumenta con la clasificación; debe estar escrito y aplicarse'],
      ['Periodo de retención', 'Requisito legal + necesidad del negocio, lo más largo'],
      ['Retención legal', 'Suspende la destrucción por litigio; cubre copias de seguridad'],
      ['DLP de red', 'Datos en movimiento en la salida'],
      ['DLP de endpoint', 'USB, impresión, portapapeles, almacenamiento local'],
      ['DLP de nube', 'CASB escaneando subidas y compartidos'],
      ['Acciones DLP', 'Bloquear, cuarentena, cifrar, alertar'],
      ['Propiedad en SaaS', 'El cliente es dueño de los datos'],
      ['Soberanía / residencia', 'Qué leyes aplican / dónde se almacenan'],
      ['Controles IaaS', 'BYOK, cifrado de almacenamiento, endpoints privados'],
      ['Descubrimiento primero', 'Encontrar y etiquetar antes de aplicar reglas'],
    ],
    further_reading: [
      { title: 'Microsoft Purview, prevención de pérdida de datos', url: 'https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp' },
      { title: 'NIST SP 800-60, Mapping Information Types to Security Categories', url: 'https://csrc.nist.gov/pubs/sp/800/60/v1/r1/final' },
      { title: 'Estándares PCI DSS', url: 'https://www.pcisecuritystandards.org/standards/pci-dss/' },
    ],
  },

  'cissp-d3': {
    overview: [
      'El dominio 3 (13 %) cubre cómo se diseñan y construyen los sistemas seguros, desde los modelos formales de seguridad hasta las raíces de confianza de hardware, las decisiones de criptografía y la protección física de las instalaciones.',
      'Esta lección cubre los modelos clásicos de seguridad, la base de computación confiable y el monitor de referencia, los TPM, Common Criteria, los principios de diseño seguro, los ataques de canal lateral, ECC frente a RSA y la seguridad física, incluida la extinción de incendios y CPTED.',
    ],
    learn: [
      {
        heading: 'Modelos de seguridad',
        body: [
          'Bell-LaPadula impone la confidencialidad: no leer hacia arriba (no read up: no puedes leer por encima de tu habilitación) y no escribir hacia abajo (no write down: no puedes filtrar escribiendo a un nivel inferior). Modela la clasificación militar.',
          'Biba impone la integridad y es el inverso: no leer hacia abajo (no confíes en datos menos confiables) y no escribir hacia arriba (no contamines datos más confiables). Clark-Wilson impone la integridad mediante transacciones bien formadas y separación de funciones: los usuarios llegan a los datos solo a través de programas, la tripleta de acceso de sujeto, programa y objeto.',
          'Brewer-Nash, el modelo de la Muralla China (Chinese Wall), impide los conflictos de interés: el acceso cambia dinámicamente según lo que ya has accedido, de modo que un consultor que vio los datos del Banco A no puede luego ver los de su competidor, el Banco B.',
        ],
      },
      {
        heading: 'Sistemas confiables',
        body: [
          'La base de computación confiable (trusted computing base, TCB) es todo el hardware, firmware y software que aplica la política de seguridad. El monitor de referencia es el concepto que media cada acceso; debe ser a prueba de manipulación, invocarse siempre y ser lo bastante pequeño para verificarse.',
          'Un TPM (Trusted Platform Module) proporciona una raíz de confianza de hardware para claves, arranque medido y atestación; BitLocker lo usa para sellar las claves de cifrado de disco. Common Criteria es el marco internacional para evaluar productos de seguridad, con niveles de garantía EAL1 a EAL7 y perfiles de protección que definen los requisitos.',
        ],
      },
      {
        heading: 'Principios de diseño y ataques',
        body: [
          'Los principios de diseño seguro incluyen fallar de forma segura (fail securely: volver por defecto a un estado seguro ante un fallo), valores predeterminados seguros, privilegio mínimo, confianza cero (zero trust) y privacidad desde el diseño (privacy by design).',
          'Un ataque de canal lateral extrae secretos de los tiempos, el consumo de energía o las emisiones, en lugar de romper el algoritmo. Spectre y Meltdown explotaron la ejecución especulativa de la CPU.',
          'La criptografía de curva elíptica da igual fortaleza con claves mucho más cortas que RSA: una clave ECC de 256 bits es aproximadamente tan fuerte como una clave RSA de 3072 bits.',
        ],
      },
      {
        heading: 'Seguridad física',
        body: [
          'Para los centros de datos se prefieren la extinción con agente limpio (como FM-200) o los rociadores de preacción. Un sistema de preacción llena sus tuberías solo después de la detección, reduciendo el daño accidental por agua.',
          'CPTED (Crime Prevention Through Environmental Design, prevención del delito mediante el diseño ambiental) usa iluminación, líneas de visión y paisajismo para disuadir el delito antes de que se necesite cualquier cerradura o guardia.',
        ],
      },
      {
        heading: 'Gestión de claves y la raíz de confianza de hardware',
        body: [
          'La criptografía falla mucho más a menudo en la gestión de claves que en las matemáticas. El ciclo de vida de una clave recorre generación, distribución, almacenamiento, rotación, copia de seguridad y destrucción: genérala con una fuente aleatoria adecuada y longitud suficiente, distribúyela sin exponerla, guárdala separada de los datos que protege, rótala según el calendario e inmediatamente ante un compromiso, y destrúyela de forma segura al retirarla. Nunca incrustes una clave en el código fuente, y nunca dejes que una sola persona tenga a la vez los datos y su clave.',
          'El hardware da a las claves un hogar que el software no puede copiar. Un módulo de seguridad de hardware (hardware security module, HSM) es hardware dedicado que genera y almacena claves y realiza operaciones sin que la clave salga jamás del dispositivo; un servicio de gestión de claves ofrece la misma disciplina como servicio de nube gestionado. Los módulos validados llevan una validación FIPS 140-3, que es la garantía que busca el examen. El arranque seguro y el arranque medido extienden la misma idea a la propia máquina: cada etapa verifica la siguiente antes de ceder el control, y el TPM registra las mediciones para que un sistema modificado pueda detectarse y rechazarse.',
        ],
      },
    ],
    examples: [
      {
        title: 'Bell-LaPadula frente a Biba',
        code: 'Habilitación del sujeto: SECRET\n\nBell-LaPadula (confidencialidad)\n  leer  TOP SECRET   -> denegado   (no leer hacia arriba)\n  escribir CONFIDENTIAL -> denegado   (no escribir hacia abajo)\n\nBiba (integridad), integridad del sujeto: MEDIA\n  leer  BAJA         -> denegado   (no leer hacia abajo)\n  escribir ALTA      -> denegado   (no escribir hacia arriba)',
        explanation: 'Los dos modelos son imágenes especulares: Bell-LaPadula impide que los secretos se filtren hacia abajo; Biba impide que datos no confiables contaminen datos confiables.',
      },
    ],
    cheatSheet: [
      ['Bell-LaPadula', 'Confidencialidad: no leer hacia arriba, no escribir hacia abajo'],
      ['Biba', 'Integridad: no leer hacia abajo, no escribir hacia arriba'],
      ['Clark-Wilson', 'Transacciones bien formadas; tripleta de acceso'],
      ['Brewer-Nash', 'Muralla China: conflictos de interés'],
      ['TCB / monitor de referencia', 'Todos los componentes que aplican / media cada acceso'],
      ['TPM', 'Raíz de confianza de hardware, arranque medido'],
      ['Common Criteria', 'EAL1–7, perfiles de protección'],
      ['Fallar de forma segura', 'Volver por defecto a un estado seguro'],
      ['Canal lateral', 'Tiempos, energía, emisiones (Spectre, Meltdown)'],
      ['ECC frente a RSA', 'ECC de 256 bits ≈ RSA de 3072 bits'],
      ['Incendio en centro de datos', 'Agente limpio (FM-200) o preacción'],
      ['CPTED', 'El diseño ambiental disuade el delito'],
    ],
    further_reading: [
      { title: 'Portal de Common Criteria', url: 'https://www.commoncriteriaportal.org/' },
      { title: 'Resumen del Trusted Platform Module (TCG)', url: 'https://trustedcomputinggroup.org/resource/trusted-platform-module-tpm-summary/' },
      { title: 'FIPS 140-3, Cryptographic Module Validation', url: 'https://csrc.nist.gov/pubs/fips/140-3/final' },
    ],
  },

  'cissp-d4': {
    overview: [
      'El dominio 4 (13 %) es la arquitectura de red segura: proteger los datos mientras se mueven, aislar lo que no debe comunicarse y dar a los usuarios acceso a exactamente lo que necesitan sin confiar en la propia red.',
      'Esta lección cubre los modos y protocolos de IPsec, TLS y DNSSEC, 802.1X con EAP-TLS, la segmentación y microsegmentación, ZTNA, los hosts bastión, las redes convergentes, los CDN y el riesgo de IoT.',
    ],
    learn: [
      {
        heading: 'Proteger los datos en tránsito',
        body: [
          'IPsec opera en la capa 3. AH (Authentication Header) proporciona solo integridad y autenticación; ESP (Encapsulating Security Payload) añade confidencialidad, y es lo que usa la mayoría de las VPN. El modo transporte protege la carga útil entre dos hosts; el modo túnel encapsula todo el paquete original, que es lo que usan las VPN sitio a sitio. TLS suele ubicarse entre las capas 4 y 6, según el modelo.',
          'DNSSEC firma las respuestas DNS, proporcionando integridad y autenticidad pero no confidencialidad; DNS over HTTPS (DoH) y DNS over TLS (DoT) añaden cifrado.',
        ],
      },
      {
        heading: 'Controlar el acceso a la red',
        body: [
          'EAP-TLS, el método 802.1X común más fuerte, exige certificados tanto en el cliente como en el servidor. PEAP necesita solo un certificado de servidor y protege un intercambio de contraseña dentro de un túnel TLS.',
          'El acceso a la red de confianza cero (Zero Trust Network Access, ZTNA) reemplaza el acceso VPN amplio con acceso por aplicación, consciente de la identidad: los usuarios llegan a aplicaciones específicas y nunca aterrizan «en la red». Un host bastión o host de salto (jump host) es un único punto de entrada endurecido y monitoreado a una zona segura, cada vez más reemplazado por intermediarios ZTNA.',
        ],
      },
      {
        heading: 'Limitar el radio de impacto',
        body: [
          'La segmentación de red limita sobre todo el radio de impacto y el movimiento lateral, y también es una técnica de reducción del alcance de PCI DSS. La microsegmentación aplica políticas de grano fino a cargas de trabajo individuales, un bloque de construcción de la confianza cero.',
          'Los dispositivos IoT suelen ser débiles y rara vez se parchean, lo que los convierte en puntos de pivote ideales. Ponlos en segmentos aislados con reglas de salida estrictas.',
        ],
      },
      {
        heading: 'Redes convergentes y CDN',
        body: [
          'Las redes convergentes transportan almacenamiento (FCoE, iSCSI), voz (VoIP) y otro tráfico sobre IP y Ethernet estándar. Es cómodo, pero amplía la superficie de ataque de esos servicios, que antes corrían en medios separados.',
          'Un CDN absorbe ataques DDoS y protege los servidores de origen, y a menudo se combina con un WAF en el borde.',
        ],
      },
      {
        heading: 'Inalámbrico, VPN y los protocolos a retirar',
        body: [
          'La seguridad inalámbrica ha superado las contraseñas compartidas. WPA3 reemplaza el intercambio de clave precompartida de WPA2 con la autenticación simultánea de iguales (Simultaneous Authentication of Equals), dando a cada sesión secreto hacia adelante (forward secrecy), de modo que capturar una sesión no expone las demás; las implementaciones empresariales siguen usando WPA2 o WPA3 con 802.1X y EAP-TLS para certificados por usuario. WEP y WPA están rotos y las redes abiertas no ofrecen protección alguna: el examen trata cualquier respuesta que se apoye en ellos como incorrecta.',
          'El acceso remoto es una decisión de confianza, no solo un túnel. Una VPN extiende la red hasta el usuario remoto, y por eso el túnel dividido (split tunnelling) es riesgoso: el tráfico que evita el túnel también evita la inspección. El acceso de confianza cero verifica la identidad y la postura del equipo para cada aplicación en lugar de confiar en la red. Y algunos protocolos simplemente deben retirarse en lugar de protegerse: Telnet, FTP y SNMPv1 envían credenciales en texto claro, así que reemplázalos con SSH, SFTP y SNMPv3 en lugar de monitorear una debilidad que podrías haber eliminado.',
        ],
      },
    ],
    examples: [
      {
        title: 'Paquete IPsec en modo túnel',
        code: 'Original:  [Encabezado IP 10.1.1.5 -> 10.2.2.9][TCP][datos]\n\nESP modo túnel:\n[Nueva IP 203.0.113.1 -> 198.51.100.7][Encabezado ESP][ IP 10.1.1.5 -> 10.2.2.9 | TCP | datos ][Cola ESP][ICV]\n                                             \\_____________ cifrado _____________/',
        explanation: 'El modo túnel envuelve y cifra todo el paquete original, ocultando las direcciones internas entre puertas de enlace; el modo transporte cifra solo la carga útil.',
      },
    ],
    cheatSheet: [
      ['Capa de IPsec', 'Capa 3'],
      ['AH o ESP', 'Solo integridad/autenticación o añade confidencialidad'],
      ['Transporte o túnel', 'Solo carga útil o paquete completo (sitio a sitio)'],
      ['DNSSEC', 'Integridad + autenticidad, no confidencialidad'],
      ['DoH / DoT', 'DNS cifrado'],
      ['EAP-TLS', 'Certificados de cliente y servidor'],
      ['PEAP', 'Solo certificado de servidor'],
      ['ZTNA', 'Acceso por aplicación, consciente de la identidad, en lugar de VPN'],
      ['Segmentación', 'Limita el radio de impacto; alcance PCI'],
      ['Microsegmentación', 'Política por carga de trabajo'],
      ['IoT', 'Aislar, salida estricta'],
      ['CDN', 'Absorbe DDoS, protege el origen'],
    ],
    further_reading: [
      { title: 'RFC 4301, Security Architecture for the Internet Protocol', url: 'https://www.rfc-editor.org/rfc/rfc4301' },
      { title: 'RFC 8446, The Transport Layer Security Protocol', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
      { title: 'NIST SP 800-77, Guide to IPsec VPNs', url: 'https://csrc.nist.gov/pubs/sp/800/77/r1/final' },
    ],
  },

  'cissp-d5': {
    overview: [
      'El dominio 5 (13 %) es la gestión de identidades y accesos: asegurar que las personas correctas, y solo ellas, lleguen a los recursos correctos, y que todo lo que hacen sea atribuible a ellas.',
      'Esta lección cubre la secuencia de control de acceso, las tasas de error biométricas, Kerberos, la federación, el acceso justo a tiempo, las revisiones de acceso, la guía moderna de contraseñas, la gestión de sesiones y el acceso condicional.',
    ],
    learn: [
      {
        heading: 'La secuencia de control de acceso',
        body: [
          'Identificación (reclamar una identidad), autenticación (probarla), autorización (recibir permisos) y responsabilidad (accountability: las acciones se registran y son atribuibles). La responsabilidad depende de identidades únicas; las cuentas compartidas la rompen.',
        ],
      },
      {
        heading: 'Biometría',
        body: [
          'Un error de tipo I es un falso rechazo: se deniega a un usuario válido. Un error de tipo II es una falsa aceptación: entra un impostor, el fallo de seguridad más serio. Endurecer un sistema intercambia uno por otro. La tasa de error de cruce (crossover error rate, CER) es donde ambas tasas son iguales, y una CER más baja significa un sistema más preciso.',
        ],
      },
      {
        heading: 'Kerberos y federación',
        body: [
          'Kerberos depende de un tercero confiable, el centro de distribución de claves (Key Distribution Center, KDC), que contiene el servicio de autenticación (Authentication Service) y el servicio de concesión de tickets (Ticket-Granting Service). Sus principales debilidades son que el KDC es un punto único de fallo y que necesita tiempo sincronizado: una desviación de reloj de más de cinco minutos (el valor predeterminado) rompe la autenticación.',
          'La identidad federada significa confiar en identidades emitidas por el proveedor de identidad de otra organización, implementada con SAML, OIDC o WS-Federation.',
        ],
      },
      {
        heading: 'Mantener el acceso en su tamaño justo',
        body: [
          'El acceso justo a tiempo (just-in-time) concede derechos elevados solo cuando se necesitan, por tiempo limitado, eliminando el privilegio permanente. Las revisiones periódicas de acceso, donde los gerentes recertifican el acceso de su equipo, eliminan la acumulación de privilegios y las cuentas huérfanas.',
          'NIST SP 800-63B favorece la longitud de la contraseña, filtrar las contraseñas nuevas contra listas de contraseñas filtradas y ninguna rotación periódica forzada: cambia una contraseña solo con evidencia de compromiso.',
          'La gestión de sesiones necesita tiempos de expiración, tokens seguros e impredecibles, reautenticación para acciones sensibles e invalidación al cerrar sesión y al cambiar la contraseña. El acceso basado en riesgo (condicional) ajusta los requisitos según el contexto, como el equipo, la ubicación y la puntuación de riesgo, por ejemplo exigiendo MFA desde equipos desconocidos y bloqueando viajes imposibles.',
        ],
      },
      {
        heading: 'Aprovisionamiento, roles y el autenticador moderno',
        body: [
          'La identidad es un ciclo de vida, y la mayoría de los fallos ocurren en su mitad. El aprovisionamiento debe seguir automáticamente los eventos de RR. HH.: un nuevo empleado recibe el acceso que su rol necesita, una transferencia activa una revisión de los permisos antiguos y una salida activa la eliminación inmediata. Los vacíos tienen nombres que el examen usa: la acumulación de privilegios (privilege creep) es el acceso acumulado a través de cambios de rol, y las cuentas huérfanas son cuentas cuyo dueño se fue pero cuyo acceso permanece.',
          'Los modelos de autorización responden la misma pregunta de forma distinta. El control de acceso basado en roles concede permisos a roles construidos desde las funciones del puesto; el control de acceso basado en atributos decide desde atributos del sujeto, el recurso y el entorno, como departamento, habilitación y hora del día; el control de acceso basado en reglas aplica reglas fijadas por una autoridad, como las etiquetas del control de acceso obligatorio. El examen los contrasta directamente, así que conoce cuál encaja en un escenario en lugar de cuál suena más moderno.',
          'La fortaleza de la autenticación trata del factor, no del conteo. Una contraseña más un código SMS son dos factores, pero los códigos SMS pueden interceptarse y sufrir intercambio de SIM, así que son el segundo factor más débil. La autenticación resistente al phishing usa llaves de seguridad FIDO2 y llaves de acceso (passkeys), donde la clave privada nunca sale del equipo y el desafío firmado no puede reproducirse en un sitio falso. Prefiere el factor que sobrevive al ataque descrito en el escenario.',
        ],
      },
    ],
    examples: [
      {
        title: 'Tasas de error biométricas',
        code: 'Umbral   FRR (tipo I)   FAR (tipo II)\n------   ------------   -------------\nBajo     1 %            8 %\nMedio    3 %            3 %   <- tasa de error de cruce (CER)\nAlto     9 %            0,5 %',
        explanation: 'Aumentar la sensibilidad intercambia falsas aceptaciones por falsos rechazos. La CER compara sistemas; una CER más baja significa un dispositivo más preciso. Para la puerta de un centro de datos, ajusta hacia un FAR bajo.',
      },
    ],
    cheatSheet: [
      ['Secuencia', 'Identificar, autenticar, autorizar, responsabilizar'],
      ['Error de tipo I', 'Falso rechazo'],
      ['Error de tipo II', 'Falsa aceptación (peor)'],
      ['CER', 'FRR = FAR; más bajo es mejor'],
      ['KDC de Kerberos', 'AS + TGS; punto único de fallo'],
      ['Desviación de reloj', '> 5 minutos rompe Kerberos'],
      ['Federación', 'Confiar en otro IdP: SAML, OIDC, WS-Fed'],
      ['Acceso justo a tiempo', 'Elevación temporal, sin privilegio permanente'],
      ['Revisiones de acceso', 'Eliminan acumulación y huérfanas'],
      ['NIST 800-63B', 'Longitud, filtrado de filtraciones, sin rotación forzada'],
      ['Acceso condicional', 'Equipo, ubicación y riesgo deciden los requisitos'],
    ],
    further_reading: [
      { title: 'NIST SP 800-63B, Digital Identity Guidelines: Authentication', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
      { title: 'Llaves de acceso (Google Identity)', url: 'https://developers.google.com/identity/passkeys' },
      { title: 'Panorama de la autenticación Kerberos (Microsoft)', url: 'https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview' },
    ],
  },
  'cissp-d6': {
    "overview": [
      "El dominio 6 (12 %) pregunta cómo sabes que tus controles realmente funcionan. La evaluación y las pruebas van desde escaneos automatizados hasta auditorías independientes, y sus resultados deben llegar a la dirección en términos que el negocio entienda.",
      "Esta lección cubre las evaluaciones de vulnerabilidades frente a las pruebas de penetración, los tipos de auditoría y los informes SOC, las técnicas de monitoreo y prueba, la simulación de brechas y ataques, las métricas de seguridad y la protección de los registros de auditoría."
    ],
    "learn": [
      {
        "heading": "Evaluaciones y auditorías",
        "body": [
          "Una evaluación de vulnerabilidades encuentra y clasifica las debilidades; una prueba de penetración las explota activamente para demostrar su impacto. Ambas necesitan autorización.",
          "Las auditorías internas las realiza el propio personal de la organización; las auditorías externas se realizan para partes externas, como reguladores o clientes; las auditorías de terceros las realiza una firma independiente y ofrecen la mayor independencia.",
          "Los informes SOC 1 cubren los controles relevantes para la información financiera. Los informes SOC 2 cubren en detalle la seguridad y los demás criterios de servicios de confianza (Trust Services Criteria), para distribución restringida. SOC 3 es un resumen público."
        ]
      },
      {
        "heading": "Técnicas de prueba",
        "body": [
          "El monitoreo de transacciones sintéticas ejecuta actividad de usuario simulada y guionizada para probar la disponibilidad y el rendimiento; el monitoreo de usuarios reales (real user monitoring, RUM) observa a los usuarios reales. Las pruebas de fuzzing alimentan entradas malformadas o aleatorias para encontrar fallos: el fuzzing por mutación altera entradas válidas, el fuzzing por generación construye entradas a partir de una especificación. Las pruebas de casos de uso indebido (misuse case testing) examinan cómo un atacante podría abusar de la funcionalidad legítima.",
          "La cobertura de código mide cuánto código ejercitaron las pruebas; las pruebas de interfaz comprueban las interacciones entre componentes, incluidas las API, las interfaces de usuario y las interfaces físicas. Una prueba de regresión confirma que un cambio no rompió la funcionalidad existente; automatízala en CI.",
          "La simulación de brechas y ataques (breach and attack simulation, BAS) emula ataques de forma continua y segura para validar que los controles funcionan, como complemento de las pruebas de penetración periódicas."
        ]
      },
      {
        "heading": "Métricas y evidencia",
        "body": [
          "Los KPI (indicadores clave de desempeño) informan resultados pasados; los KRI (indicadores clave de riesgo) dan una alerta temprana de un riesgo creciente. Informa ambos a la dirección en términos de negocio.",
          "Protege los registros de auditoría, porque los atacantes los alteran o los borran para ocultar su actividad. Centralízalos, restringe el acceso y usa almacenamiento de escritura única o comprobaciones de integridad."
        ]
      },
      {
        "heading": "Gestión de vulnerabilidades y pista de auditoría",
        "body": [
          "Escanear es un programa, no un evento. El ciclo de vida de la gestión de vulnerabilidades recorre descubrimiento, evaluación, priorización, corrección y verificación: encuentra las debilidades, clasifícalas por riesgo y no por gravedad bruta, corrígelas en ese orden y vuelve a probar para confirmar la corrección. Un hallazgo crítico en un sistema expuesto a Internet supera a un hallazgo crítico en un equipo de laboratorio aislado, porque el riesgo es la explotabilidad multiplicada por el impacto en el negocio, y un escáner no puede conocer tu impacto en el negocio.",
          "Cómo escaneas cambia lo que ves. Los escaneos con credenciales se autentican en el objetivo e informan parches faltantes y errores de configuración con muchos menos falsos positivos; los escaneos sin credenciales ven solo lo que ve un externo. Un falso positivo desperdicia una corrección; un falso negativo es peor, porque certifica un agujero como seguro. Para los informes de aseguramiento, recuerda la diferencia entre Tipo I y Tipo II: el Tipo I describe el diseño de los controles en un momento dado, mientras que el Tipo II prueba si funcionaron eficazmente durante un período, y solo el Tipo II da evidencia de que los controles realmente funcionaron."
        ]
      }
    ],
    "examples": [
      {
        "title": "Leer un informe SOC 2 Tipo II",
        "code": "Alcance:    Plataforma SaaS de producción (no la aplicación móvil)\nPeríodo:    1 ene - 30 jun\nCriterios:  Seguridad, Disponibilidad\nOpinión:    Con salvedades\nExcepción:  CC6.2 - 4 de 25 personas que salieron, en la muestra, mantuvieron el acceso > 5 días\nCUEC:       El cliente debe gestionar su propio aprovisionamiento de usuarios",
        "explanation": "Una afirmación de «SOC 2» te dice poco. El alcance, el período, las excepciones y los controles complementarios de la entidad usuaria (complementary user entity controls, CUEC) te dicen qué se probó y qué sigue siendo tu tarea."
      }
    ],
    "cheatSheet": [
      [
        "Eval. de vulnerabilidades vs. pentest",
        "Encontrar y clasificar vs. explotar para demostrar impacto"
      ],
      [
        "Auditoría interna / externa / de terceros",
        "Personal propio / para partes externas / firma independiente"
      ],
      [
        "SOC 1 / 2 / 3",
        "Financiero / detalle de servicios de confianza / resumen público"
      ],
      [
        "Sintético vs. RUM",
        "Usuarios guionizados vs. usuarios reales"
      ],
      [
        "Fuzzing",
        "Mutación (alterar) vs. generación (desde una especificación)"
      ],
      [
        "Caso de uso indebido",
        "Cómo un atacante abusa de las funciones"
      ],
      [
        "Cobertura de código vs. pruebas de interfaz",
        "Código ejercitado vs. interacciones entre componentes"
      ],
      [
        "BAS",
        "Emulación de ataques continua y segura"
      ],
      [
        "KPI vs. KRI",
        "Desempeño pasado vs. alerta temprana de riesgo"
      ],
      [
        "Registros de auditoría",
        "Centralizar, restringir, escritura única"
      ],
      [
        "Prueba de regresión",
        "El cambio no rompió nada; automatizar en CI"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, Technical Guide to Information Security Testing",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "NIST SP 800-53A, Assessing Security and Privacy Controls",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
      },
      {
        "title": "Informes SOC 2 de AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      }
    ]
  },
  'cissp-d7': {
    "overview": [
      "El dominio 7 (13 %) es operaciones de seguridad: ejecutar investigaciones, manejar incidentes, aplicar parches, respaldar y recuperar, y mantener seguras a las personas. Es donde la política se encuentra con la llamada telefónica de las 3 a. m.",
      "Esta lección cubre el proceso de gestión de incidentes, las reglas de evidencia y los tipos de investigación, la incitación frente a la tentación, las estrategias de copia de seguridad, los tipos de prueba de recuperación ante desastres, la gestión de parches, la correlación en el SIEM, el monitoreo de salida y la seguridad del personal."
    ],
    "learn": [
      {
        "heading": "Gestión de incidentes",
        "body": [
          "El proceso de gestión de incidentes de ISC2 recorre detección, respuesta (contención), mitigación, informe, recuperación, corrección y lecciones aprendidas. Las reglas de correlación del SIEM impulsan la detección al vincular eventos relacionados de distintas fuentes en una sola alerta significativa, como inicios de sesión fallidos repetidos seguidos de un éxito desde un país nuevo. El monitoreo de salida (DLP, registros de proxy, NetFlow) detecta los datos que salen de la organización."
        ]
      },
      {
        "heading": "Evidencia e investigaciones",
        "body": [
          "La regla de la mejor evidencia (best evidence rule) significa que los tribunales prefieren la evidencia original a las copias; las imágenes forenses con hash verificado se aceptan como duplicados. El testimonio de oídas (hearsay) es información de segunda mano que no proviene de conocimiento directo, aunque los registros comerciales creados en el curso normal del negocio pueden ser una excepción.",
          "Las investigaciones son administrativas, penales, civiles o regulatorias. Los casos penales requieren prueba más allá de la duda razonable; los casos civiles necesitan una preponderancia de la evidencia.",
          "La incitación (entrapment) induce a alguien a cometer un delito que de otro modo no habría cometido, lo cual es ilegal. La tentación (enticement) atrae a alguien que ya tiene la intención de cometer el delito, lo cual es legal. Un honeypot usado correctamente es tentación."
        ]
      },
      {
        "heading": "Copias de seguridad, pruebas de DR y parches",
        "body": [
          "Una copia de seguridad incremental captura los cambios desde la última copia de cualquier tipo: rápida de respaldar, lenta de restaurar (la copia completa más cada incremental desde entonces). Una copia diferencial captura los cambios desde la última copia completa: más lenta de respaldar, más rápida de restaurar (la copia completa más la diferencial más reciente).",
          "Pruebas de recuperación ante desastres, de la menos a la más disruptiva: lectura de verificación (lista de comprobación), recorrido en mesa (tabletop), simulación, en paralelo e interrupción total, donde la producción realmente conmuta. Haz las pruebas de interrupción total rara vez y con cuidado.",
          "La gestión de parches sigue evaluar, probar, aprobar, desplegar, verificar. Los parches de emergencia aun así pasan por un proceso de cambio acelerado."
        ]
      },
      {
        "heading": "Las personas primero",
        "body": [
          "En una emergencia, evacúa primero a las personas; los sistemas y los datos son secundarios. Las puertas en las rutas de escape se desbloquean ante una falla (fail safe) por seguridad de la vida."
        ]
      },
      {
        "heading": "Orden de volatilidad y el lado humano de las operaciones",
        "body": [
          "La evidencia digital desaparece en un orden conocido, así que recolecta primero la más volátil: registros y caché del procesador, luego la memoria, luego el estado de la red y los procesos en ejecución, luego el disco, luego los registros y archivos remotos. Una captura de memoria en vivo puede contener claves de cifrado y malware en ejecución que se desvanecen en el momento en que la máquina se apaga, y por eso el examen penaliza apagar un sistema sospechoso antes de crear la imagen de su memoria.",
          "Las operaciones también son disciplina de cambio. Cada cambio, incluido un parche de emergencia, pasa por un proceso de cambio documentado con aprobación, pruebas proporcionales al riesgo, un plan de reversión y verificación posterior; un cambio de emergencia se acelera, nunca se salta. Y el lado humano nunca sale del panorama: la capacitación en concientización de seguridad y las simulaciones de phishing reducen los clics que inician la mayoría de los incidentes, las alarmas de coacción y las salas seguras protegen a las personas en una emergencia física, y la primera prioridad en cualquier emergencia es siempre sacar a las personas a salvo."
        ]
      }
    ],
    "examples": [
      {
        "title": "Registro de cadena de custodia",
        "code": "Elemento:  Laptop SN 5CG1234XYZ, archivo de imagen CASE-17-01.E01\nSHA-256:   9f2c...e41a (adquisición) = 9f2c...e41a (verificación)\n2024-05-12 09:14  Recolectado por  J. Ortiz   del escritorio 4.12\n2024-05-12 09:40  Imagen creada por     J. Ortiz   bloqueador de escritura WB-2\n2024-05-12 10:05  Transferido   J. Ortiz -> casillero de evidencia 3 (K. Lee)\nBolsa sellada n.º  0047812",
        "explanation": "Cada entrega se registra con quién, cuándo y por qué, y el hash prueba que la imagen nunca cambió. Un vacío en este registro puede hacer que la evidencia sea inadmisible."
      }
    ],
    "cheatSheet": [
      [
        "Pasos de incidente ISC2",
        "Detectar, responder, mitigar, informar, recuperar, corregir, lecciones"
      ],
      [
        "Regla de la mejor evidencia",
        "Se prefieren originales; se aceptan imágenes con hash"
      ],
      [
        "Testimonio de oídas",
        "Segunda mano; excepción de registros comerciales"
      ],
      [
        "Penal vs. civil",
        "Más allá de la duda razonable vs. preponderancia"
      ],
      [
        "Incitación vs. tentación",
        "Inducir (ilegal) vs. atraer a quien ya tiene intención (legal)"
      ],
      [
        "Incremental",
        "Respaldo rápido, restauración lenta"
      ],
      [
        "Diferencial",
        "Respaldo más lento, restauración rápida"
      ],
      [
        "Pruebas de DR",
        "Lectura → recorrido en mesa → simulación → paralelo → interrupción total"
      ],
      [
        "Proceso de parches",
        "Evaluar, probar, aprobar, desplegar, verificar"
      ],
      [
        "Correlación SIEM",
        "Eventos relacionados → una alerta"
      ],
      [
        "Emergencia",
        "Las personas primero; las puertas se desbloquean (fail safe)"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61, Computer Security Incident Handling Guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
      },
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Panorama de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      }
    ]
  },
  'cissp-d8': {
    "overview": [
      "El dominio 8 (10 %) es seguridad en el desarrollo de software. La mayoría de las vulnerabilidades se escriben, no se instalan, así que el lugar más barato para corregirlas está en los requisitos y el diseño, mucho antes de que el código llegue a producción.",
      "Esta lección cubre la seguridad en todo el SDLC, los modelos de madurez, DevSecOps y el análisis de composición de software, la seguridad de API, los conceptos de integridad de bases de datos, el sandboxing, los asistentes de código con IA y la evaluación del software adquirido."
    ],
    "learn": [
      {
        "heading": "Seguridad en el SDLC",
        "body": [
          "Integra la seguridad desde el principio, en los requisitos y el diseño; los defectos corregidos después cuestan mucho más («shift left»). DevSecOps incorpora seguridad automatizada en los pipelines de DevOps: SAST, análisis de composición de software (software composition analysis, SCA), DAST, escaneo de infraestructura como código y escaneo de secretos se ejecutan en CI/CD.",
          "El SCA identifica los componentes de terceros y sus vulnerabilidades conocidas, produciendo o consumiendo SBOM. Los asistentes de código con IA agregan el riesgo de que se acepte sin revisión código inseguro o problemático en cuanto a licencias, así que mantén la revisión humana, el SAST y el SCA también sobre el código generado."
        ]
      },
      {
        "heading": "Medir la madurez",
        "body": [
          "OWASP SAMM (abierto) y BSIMM (descriptivo, basado en lo que hacen las empresas reales) miden la madurez del programa de seguridad de software. CMMI califica la madurez de procesos de 1 a 5.",
          {
            "stack": {
              "title": "Niveles de madurez CMMI, del más alto al más bajo",
              "items": [
                {
                  "badge": "5",
                  "name": "En optimización (Optimising)",
                  "does": "Mejora continua de procesos, basada en datos."
                },
                {
                  "badge": "4",
                  "name": "Gestionado cuantitativamente (Quantitatively Managed)",
                  "does": "Los procesos se miden y controlan con métricas."
                },
                {
                  "badge": "3",
                  "name": "Definido (Defined)",
                  "does": "Procesos estándar documentados en toda la organización."
                },
                {
                  "badge": "2",
                  "name": "Gestionado (Managed)",
                  "does": "Los procesos se planifican y se siguen por proyecto."
                },
                {
                  "badge": "1",
                  "name": "Inicial",
                  "does": "Ad hoc e impredecible; el éxito depende de heroicidades."
                }
              ]
            }
          }
        ]
      },
      {
        "heading": "Conceptos que el examen adora",
        "body": [
          "El polimorfismo es la misma interfaz con comportamiento diferente (un concepto orientado a objetos). La poliinstanciación almacena múltiples versiones de los mismos datos en diferentes niveles de clasificación, lo que evita ataques de inferencia en bases de datos con control de acceso obligatorio.",
          "Una transacción de base de datos ACID garantiza atomicidad, consistencia, aislamiento y durabilidad, preservando la integridad de las transacciones. Un sandbox es un entorno restringido que limita lo que el código puede hacer; los navegadores aíslan las pestañas en sandbox, y las aplicaciones móviles están aisladas entre sí.",
          "La autorización defectuosa a nivel de objeto (broken object-level authorisation, BOLA) es el número uno en el OWASP API Security Top 10: comprueba que quien llama sea propietario de cada objeto que solicita."
        ]
      },
      {
        "heading": "Software adquirido",
        "body": [
          "Evalúa el software de terceros frente a tus requisitos de seguridad, las prácticas de desarrollo del proveedor y las obligaciones contractuales. Para SaaS, revisa los informes SOC 2 y los términos de manejo de datos. El depósito de código en custodia (code escrow) hace que un tercero guarde el código fuente en caso de que el proveedor quiebre, protegiendo a los compradores de software comercial crítico."
        ]
      },
      {
        "heading": "Modelado de amenazas y el panorama OWASP",
        "body": [
          "La decisión de seguridad más barata ocurre en el diseño, antes de que exista una línea de código. El modelado de amenazas recorre qué hace el sistema, qué puede salir mal y qué hacer al respecto; STRIDE da las categorías de amenaza, y DREAD califica cada una por daño, reproducibilidad, explotabilidad, usuarios afectados y descubribilidad. El resultado no es un documento: son cambios de diseño, un control agregado, un límite de confianza movido, una función replanteada.",
          "El OWASP Top 10 es la abreviatura del examen para lo que sale mal en las aplicaciones web, y el control de acceso defectuoso está en el número uno: funciones que no comprueban si quien llama puede hacer lo que pide. La revisión de código atrapa lo que los escáneres pierden, pero tiene sus propios límites: el análisis automatizado (SAST) produce falsos positivos que una persona debe clasificar, y la revisión manual es lenta, así que los equipos maduros usan ambos: automatización para cobertura, personas para el juicio sobre los hallazgos que importan."
        ]
      }
    ],
    "examples": [
      {
        "title": "Un pipeline DevSecOps, etapa por etapa",
        "code": "commit      -> escaneo de secretos (bloquear claves subidas)\nbuild       -> SAST sobre el código fuente, SCA sobre dependencias (SBOM)\npackage     -> escaneo de imagen de contenedor, escaneo de errores de configuración IaC\nstaging     -> DAST contra la aplicación en ejecución\nrelease     -> artefacto firmado, registro de cambio\nproduction  -> monitoreo en tiempo de ejecución, retroalimentación a requisitos",
        "explanation": "Cada etapa atrapa una clase diferente de defecto; fallar una puerta detiene la publicación, igual que una prueba unitaria que falla."
      }
    ],
    "cheatSheet": [
      [
        "Shift left",
        "Seguridad desde requisitos y diseño"
      ],
      [
        "DevSecOps",
        "SAST, SCA, DAST, escaneo IaC y de secretos en CI/CD"
      ],
      [
        "SCA",
        "Componentes de terceros + CVE (SBOM)"
      ],
      [
        "SAMM / BSIMM",
        "Modelo de madurez abierto / descriptivo del mundo real"
      ],
      [
        "CMMI 1–5",
        "Inicial, Gestionado, Definido, Gestionado cuantitativamente, En optimización"
      ],
      [
        "Poliinstanciación",
        "Versiones por nivel de autorización; detiene la inferencia"
      ],
      [
        "ACID",
        "Atomicidad, Consistencia, Aislamiento, Durabilidad"
      ],
      [
        "BOLA",
        "OWASP API n.º 1: comprobar la propiedad del objeto"
      ],
      [
        "Depósito de código",
        "Un tercero guarda el código fuente si el proveedor quiebre"
      ],
      [
        "Asistentes de código con IA",
        "Revisión, SAST, SCA sobre el código generado"
      ],
      [
        "Software adquirido",
        "Requisitos, prácticas del proveedor, SOC 2"
      ]
    ],
    "further_reading": [
      {
        "title": "OWASP Top Ten",
        "url": "https://owasp.org/www-project-top-ten/"
      },
      {
        "title": "OWASP Application Security Verification Standard",
        "url": "https://owasp.org/www-project-application-security-verification-standard/"
      },
      {
        "title": "NIST SP 800-218, Secure Software Development Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final"
      }
    ]
  },
  'cissp-cap-d1': {
    "overview": [
      "Los escenarios del dominio 1 prueban si piensas como un asesor de riesgos, no como un técnico. El examen recompensa la respuesta que sigue el proceso de riesgo: evaluar, elegir un tratamiento, documentar y hacer que el propietario correcto acepte lo que queda.",
      "Este capstone practica los patrones: controles compensatorios cuando la corrección es imposible, cerrar brechas entre el BIA y el plan a través de la dirección, evaluar antes de actuar ante nuevas regulaciones y canalizar las excepciones a las políticas por el proceso formal."
    ],
    "learn": [
      {
        "heading": "Cuando no puedes corregirlo, compensa",
        "body": [
          "La corrección no siempre está disponible: no existe parche, o el negocio no puede tolerar tiempo de inactividad. La respuesta CISSP nunca es «no hacer nada» y rara vez es «desconectar unilateralmente»: es un control compensatorio que reduce la probabilidad o el impacto mientras el riesgo se sigue formalmente.",
          "Los controles compensatorios deben estar documentados, limitados en el tiempo cuando sea posible y vinculados a la aceptación del riesgo por el propietario adecuado. Los controles «temporales» sin propietario ni fecha de revisión se convierten en controles sombra permanentes."
        ]
      },
      {
        "heading": "Evaluar primero, excepciones por el proceso",
        "body": [
          "Nueva regulación, nueva amenaza, nueva demanda del negocio: el primer paso casi siempre es evaluar la brecha entre lo que se requiere y lo que existe. Actuar sin evaluar es adivinar, y el examen castiga adivinar.",
          "Las excepciones a las políticas son legítimas, pero solo por el proceso de excepción: justificación de negocio documentada, análisis de riesgo, controles compensatorios, fecha de vencimiento y aprobación del propietario del riesgo. La antigüedad no es un control."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D1",
        "body": [
          "Las preguntas del dominio 1 te colocan en un rol de gobernanza y preguntan qué hacer primero, mejor o después. La respuesta rara vez es una corrección técnica. Pregunta de quién es la decisión: la alta dirección es propietaria de la aceptación del riesgo y de la aprobación de políticas, el propietario de los datos es propietario de la clasificación, y el profesional de seguridad asesora e implementa. Una opción en la que el equipo de seguridad acepta el riesgo en nombre del negocio suele ser incorrecta.",
          "Luego, busca el paso del proceso que el escenario se saltó. Si aplica una nueva regulación, una evaluación de brechas va antes de comprar herramientas. Si un control no puede aplicarse, una excepción documentada con controles compensatorios y vencimiento va antes de simplemente ignorar el requisito. El cuidado debido (due care) significa actuar como lo haría una persona prudente; la diligencia debida (due diligence) significa verificar que realmente ocurrió.",
          "Por último, recuerda el orden de prioridades que recorre todo el examen: primero la seguridad de las personas, luego las obligaciones legales y regulatorias, luego los objetivos del negocio, luego las preferencias tecnológicas."
        ]
      },
      {
        "heading": "El registro de riesgos y el riesgo de terceros",
        "body": [
          "El riesgo vive en un registro, no en la cabeza de las personas. Cada entrada registra el riesgo, su probabilidad e impacto, el tratamiento elegido, el riesgo residual después de los controles, el propietario y la fecha de revisión. El registro es lo que permite a la dirección ver todo el panorama de riesgos a la vez y lo que hace que la aceptación del riesgo sea una decisión real en lugar de un encogimiento de hombros. Cuando un escenario describe un riesgo que nadie documentó y del que nadie es propietario, la respuesta correcta suele ser registrarlo y escalarlo al propietario.",
          "Los terceros cargan tu riesgo sin cargar tu responsabilidad última. La diligencia debida ocurre antes del contrato: las prácticas de seguridad del proveedor, su estabilidad financiera y la sensibilidad de los datos que tendrá. El contrato luego carga los controles: requisitos de seguridad, niveles de servicio, derechos de auditoría, deberes de notificación de brechas y devolución o destrucción de datos al final. Y la diligencia no termina al firmar: el monitoreo continuo, desde cuestionarios hasta informes de auditoría independientes, es lo que atrapa a un proveedor cuyos controles se degradaron después de la venta."
        ]
      }
    ],
    "examples": [
      {
        "title": "Una aceptación formal del riesgo",
        "code": "Riesgo:       Servidor de BD sin parche ORDDB01 (CVE-2024-xxxx), sin parche del proveedor\nCompensatorio: VLAN aislada, firma IPS, acceso solo desde la capa de aplicación\nResidual:     Medio\nPropietario:  VP de Operaciones (firmado)\nVencimiento:  90 días o parche del proveedor, lo que ocurra primero\nRevisión:     Mensual por el comité de riesgos de seguridad",
        "explanation": "La aceptación es una decisión de negocio documentada con un propietario, controles compensatorios y un vencimiento, nunca un silencioso «viviremos con eso»."
      }
    ],
    "cheatSheet": [
      [
        "Sin parche + no puede apagarse",
        "Control compensatorio + aceptación del riesgo documentada"
      ],
      [
        "Brecha entre BIA y plan",
        "Informar a la dirección; revisión de estrategia"
      ],
      [
        "Nueva regulación",
        "Análisis de brechas primero, luego hoja de ruta"
      ],
      [
        "Excepción a una política",
        "Proceso formal: justificación, aprobación del riesgo, vencimiento"
      ],
      [
        "Tratamiento del riesgo",
        "Evitar, transferir, mitigar, aceptar, en ese orden de pensamiento"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-39, Managing Information Security Risk",
        "url": "https://csrc.nist.gov/pubs/sp/800/39/final"
      },
      {
        "title": "NIST SP 800-37, Risk Management Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/37/r2/final"
      },
      {
        "title": "Certificación CISSP",
        "url": "https://www.isc2.org/certifications/cissp"
      }
    ]
  },
  'cissp-cap-d2': {
    "overview": [
      "Los escenarios del dominio 2 giran en torno a una verdad: los datos sobreviven a todos los demás activos de la historia. El examen prueba si proteges los datos durante todo su ciclo de vida, incluidos los momentos incómodos de la salida, las pruebas y el litigio.",
      "Este capstone practica la remanencia de datos al salir, por qué los datos de producción nunca pertenecen a pruebas y cómo una retención legal congela el calendario de retención."
    ],
    "learn": [
      {
        "heading": "Salidas y remanencia",
        "body": [
          "Cuando alguien con acceso sensible se va, la contención va antes que la limpieza: revoca el acceso de inmediato para que nada más pueda salir, luego maneja el hardware según la política de manejo de medios: sanitizar, destruir o reasignar según la clasificación.",
          "Un formateo rápido no es sanitización. Ajusta el método a la clasificación: borrado criptográfico o destrucción para los niveles más altos, documentado y con testigo."
        ]
      },
      {
        "heading": "Datos de prueba y retenciones legales",
        "body": [
          "Los datos personales de producción en un entorno de prueba son una brecha esperando ocurrir: los sistemas de prueba rara vez tienen controles de acceso, registro o monitoreo de nivel de producción. La respuesta siempre es datos enmascarados, anonimizados o sintéticos.",
          "Una retención por litigio (litigation hold) suspende el calendario normal de retención y destrucción de los datos afectados. Destruir datos retenidos es expoliación (spoliation). Ante la duda, preserva y pregunta a Legal."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D2",
        "body": [
          "Las preguntas de seguridad de activos giran en torno a quién decide y qué requiere la clasificación de los datos. El propietario de los datos, un gerente del negocio, clasifica los datos y aprueba el acceso; el custodio, normalmente TI, implementa los controles; los usuarios siguen las reglas de manejo. Cuando una opción pide al custodio que decida la clasificación, o deja que un usuario elija cómo manejar datos restringidos, suele ser un distractor.",
          "Sigue los datos durante su ciclo de vida: creación, almacenamiento, uso, intercambio, archivo y destrucción. La mayoría de los escenarios rompen un eslabón. Los datos personales de producción copiados a un entorno de prueba rompen el «uso» y necesitan enmascaramiento o datos sintéticos. Un disco que sale de la organización rompe la «destrucción» y necesita purga o destrucción física adecuada al medio. Una retención legal anula los calendarios normales de retención y eliminación hasta que el asesor legal la libere.",
          "Ante la duda, elige la respuesta que reduce la cantidad de datos sensibles que se guardan, porque los datos que no conservas no pueden filtrarse."
        ]
      },
      {
        "heading": "Cuando la clasificación se encuentra con el mundo real",
        "body": [
          "Los escenarios prueban la clasificación en los bordes incómodos. Un documento que mezcla contenido restringido y público toma la clasificación más alta; una copia hereda la clasificación del original; y la desclasificación necesita la decisión del propietario, no el juicio de un usuario de que los datos «parecen viejos». Cuando dos reglas entran en conflicto, gana el manejo más estricto: el examen nunca recompensa la lectura conveniente.",
          "Los servicios compartidos hacen más difícil el ciclo de vida. En el almacenamiento en la nube multiinquilino, el aislamiento entre inquilinos es trabajo del proveedor y verificarlo es tuyo, mediante informes de auditoría y términos contractuales. La disposición necesita el mismo rigor que la recolección: los medios que salen de la organización reciben un método de sanitización ajustado a su clasificación, una destrucción con testigo cuando se requiere y un certificado de destrucción archivado como evidencia. Una disposición no documentada es una disposición no probada, y un auditor la tratará como si no hubiera habido disposición."
        ]
      }
    ],
    "examples": [
      {
        "title": "Datos de prueba seguros",
        "code": "-- copy production structure, not production people\nINSERT INTO test.customers (id, name, email, card_last4)\nSELECT id,\n       'Customer ' || id,\n       'user' || id || '@example.test',\n       '0000'\nFROM prod.customers TABLESAMPLE SYSTEM (1);",
        "explanation": "Los entornos de prueba reciben valores enmascarados o sintéticos que conservan la forma de los datos reales. Datos personales reales en pruebas son una brecha esperando a un auditor."
      }
    ],
    "cheatSheet": [
      [
        "Salida de un empleado",
        "Revocar el acceso primero, luego sanitizar el hardware"
      ],
      [
        "Formateo rápido",
        "No es sanitización para medios sensibles"
      ],
      [
        "Datos de producción en pruebas",
        "Nunca: usa datos enmascarados o sintéticos"
      ],
      [
        "Retención por litigio",
        "Suspende retención/destrucción; preservar"
      ],
      [
        "Expoliación",
        "Destruir datos retenidos: grave exposición legal"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-88, Media Sanitization",
        "url": "https://csrc.nist.gov/pubs/sp/800/88/r1/final"
      },
      {
        "title": "Prevención de pérdida de datos de Microsoft Purview",
        "url": "https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp"
      },
      {
        "title": "Estándares PCI DSS",
        "url": "https://www.pcisecuritystandards.org/standards/pci-dss/"
      }
    ]
  },
  'cissp-cap-d3': {
    "overview": [
      "Los escenarios del dominio 3 prueban los principios de arquitectura bajo presión: qué hace el sistema cuando falla, cómo se superponen los controles y dónde viven las claves. Al examen le encantan los diseños que parecen razonables hasta que se viola un principio.",
      "Este capstone practica los valores predeterminados seguros ante fallas, la defensa en profundidad como superposición de funciones diferentes y la separación de las claves de los datos que protegen."
    ],
    "learn": [
      {
        "heading": "Fallar de forma segura, superponer defensas",
        "body": [
          "Fallar de forma segura (fail-secure, fail closed) significa que una falla deniega el acceso en lugar de concederlo. Cualquier diseño donde un error se convierte en vulnerabilidad tiene esto al revés. Denegar por defecto es la versión silenciosa del mismo principio.",
          "La defensa en profundidad no son dos cortafuegos: son funciones de control diferentes superpuestas para que lo que una pierde lo atrape otra: un cortafuegos (firewall) para control de acceso más un IPS para prevención de amenazas, por ejemplo."
        ]
      },
      {
        "heading": "Las claves viven apartadas de los datos",
        "body": [
          "Quien tenga tanto el texto cifrado como la clave tiene el texto en claro. Las claves pertenecen a un dominio de seguridad dedicado, un KMS o un HSM con deberes administrativos divididos, nunca junto a los datos, en el código fuente ni en el bolsillo del mismo administrador.",
          "Las preguntas de gestión de claves en el examen casi siempre se reducen a separación y ciclo de vida: generar de forma segura, almacenar por separado, rotar según el calendario y ante un compromiso, destruir al retirarlas."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D3",
        "body": [
          "Las preguntas de arquitectura de seguridad recompensan los principios sobre los productos. Busca qué principio de diseño viola el escenario: privilegio mínimo, defensa en profundidad, valores predeterminados seguros ante fallas, separación de deberes, economía de mecanismo, mediación completa o diseño abierto. La respuesta correcta suele restaurar el principio en lugar de agregar una sola herramienta nueva.",
          "Los escenarios de criptografía en este dominio tratan sobre todo de gestión de claves. Los algoritmos fuertes no ayudan si la clave está junto a los datos, nunca rota o se comparte entre todos los clientes. Prefiere respuestas que muevan las claves a un HSM o servicio de gestión de claves, separen los deberes entre administradores de claves y usuarios de datos, y planifiquen el cambio de algoritmo (agilidad criptográfica), incluido el paso a algoritmos poscuánticos como ML-KEM.",
          "Para las preguntas de diseño físico, la seguridad de la vida supera la protección de activos: las puertas en una ruta de escape se desbloquean (fail safe) ante una pérdida de energía, incluso cuando eso es menos seguro."
        ]
      },
      {
        "heading": "Trampas de diseño: los principios detrás de los distractores",
        "body": [
          "El examen oculta el principio violado dentro de un diseño plausible. El privilegio mínimo significa que un sujeto recibe solo el acceso que su tarea necesita; la necesidad de saber es la misma idea aplicada a la información. La economía de mecanismo dice que los diseños más simples son más fáciles de verificar y más difíciles de romper: un diseño con tres controles superpuestos haciendo un trabajo es una señal de alerta, no una fortaleza. Y el diseño abierto, el principio de Kerckhoffs, dice que la seguridad debe residir en la clave, no en el secreto del algoritmo: un sistema que solo es seguro mientras nadie lo entiende no es seguro.",
          "La mediación completa es el principio que la mayoría de los escenarios violan en silencio: cada acceso, de cada sujeto, a cada objeto, debe comprobarse cada vez. Almacenar en caché una decisión de autorización, confiar en una comprobación hecha antes en la sesión o saltarse la comprobación para quienes llaman «internamente» rompe todo eso. Cuando un escenario muestra un atajo alrededor de una comprobación, la corrección es restaurar la comprobación en el punto de acceso, no agregar registro que anote el acceso no autorizado después del hecho."
        ]
      }
    ],
    "examples": [
      {
        "title": "Fallar cerrado en código",
        "code": "def is_authorised(user, resource):\n    try:\n        return policy_service.check(user, resource)\n    except Exception:\n        log.error('policy service unavailable')\n        return False   # fail closed: deny when unsure",
        "explanation": "Cuando una dependencia de seguridad se rompe, el valor predeterminado seguro es denegar. Devolver True en la rama except convertiría cada interrupción en una puerta abierta."
      }
    ],
    "cheatSheet": [
      [
        "Fail-secure",
        "Las fallas deniegan el acceso (fail closed)"
      ],
      [
        "Defensa en profundidad",
        "Superponer funciones de control diferentes, no duplicados"
      ],
      [
        "Claves + datos juntos",
        "Una brecha entrega ambos: dominios de seguridad separados"
      ],
      [
        "KMS / HSM",
        "Almacenamiento dedicado de claves con deberes divididos"
      ],
      [
        "Denegar por defecto",
        "La versión silenciosa de fail-secure"
      ]
    ],
    "further_reading": [
      {
        "title": "FIPS 140-3, Cryptographic Module Validation",
        "url": "https://csrc.nist.gov/pubs/fips/140-3/final"
      },
      {
        "title": "Portal Common Criteria",
        "url": "https://www.commoncriteriaportal.org/"
      },
      {
        "title": "Resumen del Trusted Platform Module (TCG)",
        "url": "https://trustedcomputinggroup.org/resource/trusted-platform-module-tpm-summary/"
      }
    ]
  },
  'cissp-cap-d4': {
    "overview": [
      "Los escenarios del dominio 4 tratan de mover bits de forma segura a través de espacio no confiable y mantener el tráfico hostil lejos de los activos confiables. El examen prueba si tomas la herramienta correcta: cifrado en tránsito, inspección que no puede evadirse y segmentación antes que todo lo demás.",
      "Este capstone practica las VPN sitio a sitio, derrotar la evasión por fragmentación y segmentar primero las redes no confiables."
    ],
    "learn": [
      {
        "heading": "Cifrar el camino, inspeccionar con honestidad",
        "body": [
          "El tráfico que cruza Internet entre sitios recibe una VPN IPsec sitio a sitio: confidencialidad e integridad sobre redes no confiables. Esta es la respuesta estándar; las alternativas exóticas son distractores.",
          "Los atacantes fragmentan paquetes para pasar la coincidencia de firmas. La defensa es la normalización: reensamblar en el IPS antes de la inspección, para que el analizador vea lo que verá el endpoint."
        ]
      },
      {
        "heading": "Segmentar primero lo no confiable",
        "body": [
          "Las redes de invitados, IoT y socios son no confiables por definición. El primer paso de diseño siempre es la segmentación, VLAN y zonas de cortafuegos separadas, antes de ajustar cualquier monitoreo o reglas de acceso.",
          "La segmentación contiene el movimiento lateral. Todo lo demás (monitoreo, NAC, contraseñas) es secundario frente a no dejar que la red hostil toque la red confiable."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D4",
        "body": [
          "Los escenarios de seguridad de red te piden proteger el tráfico y limitar adónde puede ir un atacante. Empieza por identificar qué cruza una red no confiable; ese tráfico necesita cifrado y autenticación, como IPsec entre sitios o TLS para aplicaciones. Luego mira los límites de confianza: invitados, contratistas, dispositivos IoT y tecnología operacional pertenecen a sus propios segmentos con reglas de denegación por defecto entre ellos y la red corporativa.",
          "Muchos distractores agregan monitoreo donde la prevención es posible, o agregan un dispositivo sin abordar el diseño. Un IDS que alerta sobre movimiento lateral es útil, pero segmentar la red plana elimina el camino. Una VPN no ayuda si la laptop remota ya está comprometida, y por eso la confianza cero comprueba el estado del dispositivo y la identidad en cada solicitud.",
          "Conoce también las debilidades de los protocolos: Telnet, FTP y SNMPv1 envían credenciales en texto claro, así que la mejor respuesta los reemplaza con SSH, SFTP y SNMPv3 en lugar de solo monitorearlos."
        ]
      },
      {
        "heading": "Cuando el cifrado no es la respuesta",
        "body": [
          "El cifrado protege los datos en tránsito; no corrige una red plana, un interno confiable o un endpoint comprometido. Un escenario que ofrece TLS como respuesta al movimiento lateral es una trampa: el atacante ya está dentro, y el tráfico cifrado hacia el siguiente host sigue siendo un ataque. La segmentación, el privilegio mínimo y los controles de endpoint son lo que detiene el movimiento; el cifrado es lo que detiene la escucha, y los dos problemas necesitan respuestas diferentes.",
          "La inspección tiene el mismo límite. La intercepción TLS permite a un proxy descifrar e inspeccionar el tráfico, pero rompe la confianza de extremo a extremo, necesita las claves privadas o una raíz confiable en cada cliente y crea un objetivo de alto valor en el propio proxy. Úsala donde el riesgo lo justifique y la ley lo permita, con el compromiso declarado abiertamente. El control de acceso a la red agrega la pieza faltante en el borde: comprueba el estado del dispositivo y la identidad antes de que el dispositivo se una a la red, en lugar de descubrir una laptop sin parches después de que ya se conectó."
        ]
      }
    ],
    "examples": [
      {
        "title": "Segmentar el Wi-Fi de invitados",
        "code": "VLAN 10  Corporate   10.10.0.0/16   802.1X (EAP-TLS)\nVLAN 50  Guest       172.20.0.0/22  WPA3-Personal + captive portal\n\nFirewall policy (zone guest):\n  allow  guest -> internet : 80, 443\n  deny   guest -> corporate: any   (log)\n  deny   guest -> mgmt     : any   (log)",
        "explanation": "Los invitados son no confiables por definición, así que la zona de invitados llega a Internet y a nada más; registrar las denegaciones muestra a quien sondee hacia adentro."
      }
    ],
    "cheatSheet": [
      [
        "Sitios a través de Internet",
        "VPN IPsec sitio a sitio"
      ],
      [
        "Evasión por fragmentación",
        "Reensamblar en el IPS antes de la inspección"
      ],
      [
        "Redes de invitados / no confiables",
        "Segmentar primero (VLAN + zonas de cortafuegos)"
      ],
      [
        "Movimiento lateral",
        "Contenido por la segmentación"
      ],
      [
        "ping y puertos",
        "ICMP no tiene puertos: usa una prueba de puerto, no ping"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-77, Guide to IPsec VPNs",
        "url": "https://csrc.nist.gov/pubs/sp/800/77/r1/final"
      },
      {
        "title": "RFC 4301, Security Architecture for the Internet Protocol",
        "url": "https://www.rfc-editor.org/rfc/rfc4301"
      },
      {
        "title": "ICANN: ¿qué es DNSSEC?",
        "url": "https://www.icann.org/resources/pages/dnssec-what-is-it-why-important-2019-03-05-en"
      }
    ]
  },
  'cissp-cap-d5': {
    "overview": [
      "Los escenarios del dominio 5 prueban el ciclo de vida de la identidad bajo estrés: probar quién es alguien sin compartir secretos, limitar el daño cuando se roba una sesión y tratar una credencial expuesta como comprometida en el instante en que se filtra.",
      "Este capstone practica la federación para inicio de sesión único, los controles de sesión como complemento de MFA y la rotación inmediata de secretos expuestos."
    ],
    "learn": [
      {
        "heading": "Federar, no compartir",
        "body": [
          "Cuando los usuarios necesitan acceso a un servicio de terceros, federa: SAML para inicio de sesión único empresarial, OIDC para aplicaciones web modernas. El proveedor de identidad autentica; el servicio confía en la aserción. Las contraseñas nunca cruzan el límite.",
          "Las cuentas compartidas destruyen la rendición de cuentas. Toda respuesta del examen que proponga compartir credenciales, de servicio o humanas, es incorrecta."
        ]
      },
      {
        "heading": "Las sesiones son la segunda mitad de la autenticación",
        "body": [
          "MFA prueba la identidad al iniciar sesión; no dice nada sobre la sesión después. Los tiempos de espera cortos, las desconexiones por inactividad y la reautenticación reforzada para acciones privilegiadas limitan el radio de impacto de una sesión robada.",
          "Un secreto expuesto es un secreto comprometido. Revoca y rota primero, investiga después: el orden importa porque cada minuto de retraso es oportunidad para el atacante."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D5",
        "body": [
          "Las preguntas de identidad siguen el ciclo de vida de la cuenta: aprovisionamiento, revisión, cambio y eliminación. Muchos problemas vienen de la mitad. Las personas cambian de rol y conservan permisos viejos (acumulación de privilegios), así que la corrección son revisiones periódicas de acceso por el propietario de los datos y aprovisionamiento basado en roles vinculado a eventos de RR. HH. Quienes salen conservan el acceso porque el desaprovisionamiento es manual, así que la corrección es la eliminación automatizada con el registro de terminación.",
          "Prefiere la federación y el inicio de sesión único sobre credenciales compartidas o duplicadas, y MFA resistente a phishing (FIDO2/llaves de acceso) sobre códigos que pueden retransmitirse. Recuerda que la autenticación es solo la mitad del trabajo: los tokens de sesión, las claves de API y las cuentas de servicio también son credenciales, así que vidas de sesión cortas, reautenticación para acciones sensibles y credenciales de servicio en bóveda y rotadas aparecen en muchas respuestas correctas.",
          "La rendición de cuentas necesita identificadores únicos. Una cuenta de administrador compartida no puede mostrar quién hizo un cambio, así que reemplazarla con cuentas con nombre y gestión de acceso privilegiado casi siempre es mejor que agregar registro a la cuenta compartida."
        ]
      },
      {
        "heading": "Las trampas del ciclo de vida",
        "body": [
          "La mayoría de los escenarios de identidad fallan en una transición del ciclo de vida. La incorporación suele manejarse bien; el traslado es donde crece la acumulación de privilegios, porque se agrega el acceso del nuevo rol y se olvida el del rol viejo; la salida es donde persisten las cuentas huérfanas, porque el desaprovisionamiento es un ticket manual del que nadie es propietario. La corrección del examen siempre tiene la misma forma: vincular el aprovisionamiento a eventos de RR. HH., revisar el acceso en cada cambio de rol y eliminar el acceso automáticamente cuando se cierra el registro de RR. HH.",
          "El acceso privilegiado merece su propia disciplina. La gestión de acceso privilegiado guarda las credenciales administrativas en una bóveda, las emite justo a tiempo, registra la sesión y rota la contraseña después del uso, para que una contraseña de administrador robada sea inútil una hora después y cada acción privilegiada sea atribuible a una persona con nombre. Recuerda la distinción de fondo: la verificación de identidad (identity proofing) establece quién es alguien al inscribirse, con documentos y comprobaciones; la autenticación verifica esa identidad después, en cada inicio de sesión. Un autenticador fuerte no puede corregir una verificación débil."
        ]
      }
    ],
    "examples": [
      {
        "title": "Política de autenticación reforzada",
        "code": "Sesión: inicio de sesión con contraseña + MFA push a las 09:00\n\nAcción                       Requisito\n---------------------------  ------------------------------\nLeer paneles                 sesión existente\nCambiar datos bancarios del beneficiario    reautenticarse con llave FIDO2\nAgregar un rol de administrador            FIDO2 + aprobación de un segundo administrador\nInactividad > 15 min         iniciar sesión de nuevo",
        "explanation": "MFA al iniciar sesión prueba la identidad una vez; el refuerzo y los tiempos cortos de inactividad limitan lo que una sesión robada puede hacer, a la medida del riesgo de cada acción."
      }
    ],
    "cheatSheet": [
      [
        "Inicio de sesión único sin compartir contraseñas",
        "Federación SAML / OIDC"
      ],
      [
        "Cuentas compartidas",
        "Destruyen la rendición de cuentas: nunca la respuesta"
      ],
      [
        "Secuestro de sesión pese a MFA",
        "Tiempos cortos + reautenticación reforzada"
      ],
      [
        "Clave de API expuesta",
        "Revocar y rotar PRIMERO, luego investigar"
      ],
      [
        "Alcance de MFA",
        "Prueba la identidad al iniciar sesión; las sesiones necesitan sus propios controles"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-63B, Digital Identity Guidelines: Authentication",
        "url": "https://pages.nist.gov/800-63-3/sp800-63b.html"
      },
      {
        "title": "Llaves de acceso (Google Identity)",
        "url": "https://developers.google.com/identity/passkeys"
      },
      {
        "title": "Panorama de autenticación Kerberos (Microsoft)",
        "url": "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview"
      }
    ]
  },
  'cissp-cap-d6': {
    "overview": [
      "Los escenarios del dominio 6 prueban si eliges la evaluación correcta para la pregunta planteada, y si puedes distinguir un hallazgo de un riesgo. El examen castiga tanto probar lo incorrecto como tratar la salida del escáner como una lista de tareas.",
      "Este capstone practica ajustar los tipos de prueba a los objetivos, priorizar por riesgo y no por cantidad, y exigir evidencia para las afirmaciones de los proveedores."
    ],
    "learn": [
      {
        "heading": "Prueba correcta, objetivo correcto",
        "body": [
          "Las pruebas de penetración simulan atacantes contra sistemas en ejecución; SAST examina el código fuente; DAST automatiza comprobaciones de caja negra de aplicaciones en ejecución; los escaneos de vulnerabilidades enumeran problemas conocidos. «La mejor aseguramiento contra la aplicación en ejecución» apunta a la prueba de penetración.",
          "Ninguna prueba única cubre todo. Los programas maduros las superponen: SAST en el pipeline, DAST en staging, pruebas de penetración para publicaciones de alto riesgo, escaneos para higiene continua."
        ]
      },
      {
        "heading": "Los hallazgos no son riesgos",
        "body": [
          "Quinientos hallazgos de escáner son un punto de partida, no un plan. Prioriza por riesgo: explotabilidad multiplicada por impacto en el negocio. Un sistema crítico expuesto a Internet supera a un equipo de laboratorio aislado sin importar la gravedad bruta.",
          "Las afirmaciones de los proveedores son marketing hasta que se verifican. SOC 2, ISO 27001, cartas de prueba de penetración: lee el informe real: alcance, período, metodología y salvedades. La gestión de riesgo de terceros funciona con evidencia."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D6",
        "body": [
          "Las preguntas de evaluación te piden ajustar la prueba a la pregunta planteada. El escaneo de vulnerabilidades encuentra ampliamente debilidades conocidas; la prueba de penetración prueba si pueden explotarse y encadenarse; la revisión de código y SAST encuentran defectos antes de la publicación; una auditoría SOC 2 o ISO 27001 da aseguramiento independiente sobre los controles de un proveedor. Elige la opción que responda la pregunta real del escenario con la profundidad correcta.",
          "Las pruebas deben estar autorizadas. Antes de cualquier prueba de penetración, las reglas de compromiso escritas deben definir alcance, tiempos, métodos y contactos de emergencia, firmadas por alguien con autoridad sobre los sistemas. Una opción que empieza a probar con una solicitud verbal, o que prueba los sistemas de un tercero sin su consentimiento, es incorrecta por eficiente que suene.",
          "Los resultados solo importan cuando llegan a quienes deciden. Los hallazgos deben clasificarse por riesgo para el negocio, asignarse propietarios y fechas, informarse en términos de gestión y volver a probarse después de la corrección."
        ]
      },
      {
        "heading": "Cómo se ve la buena evidencia",
        "body": [
          "Una evaluación es tan buena como su evidencia. La buena evidencia es suficiente, es decir, bastante para apoyar la conclusión; apropiada, es decir, relevante y confiable para la pregunta planteada; y recolectada de forma independiente donde importa. La página de marketing de un proveedor no es nada de eso; un informe de auditoría firmado con alcance y período definidos es las tres cosas. Cuando un escenario ofrece una afirmación sin evidencia, la respuesta correcta es pedir la evidencia, no aceptar la afirmación ni rechazarla de plano.",
          "El muestreo y el seguimiento deciden si los hallazgos significan algo. Probar cada transacción rara vez es posible, así que los auditores muestrean, y la muestra debe representar a la población o la conclusión no se sostiene. Después de la corrección, el hallazgo no se cierra porque un ticket lo diga: vuelve a probar el control y confirma que la debilidad desapareció. Un hallazgo cerrado sin verificación es la forma más común en que un problema corregido regresa en silencio."
        ]
      }
    ],
    "examples": [
      {
        "title": "Elegir la prueba correcta",
        "code": "Pregunta                                         Mejor prueba\n-----------------------------------------------  ----------------------------\n¿Hay defectos en nuestro código fuente antes de publicar?    SAST en CI\n¿La aplicación en ejecución es explotable por un atacante?   Prueba de penetración autorizada\n¿Nuestras detecciones atrapan técnicas reales?         Simulación de brechas y ataques\n¿El parche del mes pasado sigue funcionando?               Regresión + nuevo escaneo",
        "explanation": "Cada prueba responde una pregunta diferente. Elígela según lo que necesitas probar, luego asegúrate de que cada hallazgo reciba un propietario y una fecha."
      }
    ],
    "cheatSheet": [
      [
        "Aseguramiento de la aplicación en ejecución",
        "Prueba de penetración"
      ],
      [
        "Defectos del código fuente",
        "SAST (caja blanca)"
      ],
      [
        "500 hallazgos de escaneo",
        "Priorizar por riesgo, no por cantidad"
      ],
      [
        "Proveedor «conforme»",
        "Leer el informe real: alcance, período, salvedades"
      ],
      [
        "Superposición de pruebas",
        "SAST + DAST + pentest + escaneos, cada uno en su lugar"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, Technical Guide to Information Security Testing",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "Informes SOC 2 de AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      },
      {
        "title": "OWASP Fuzzing",
        "url": "https://owasp.org/www-community/Fuzzing"
      }
    ]
  },
  'cissp-cap-d7': {
    "overview": [
      "Los escenarios del dominio 7 ocurren en el peor momento posible, y el examen comprueba si tus instintos siguen el orden de respuesta a incidentes en lugar del pánico. Contener primero, pensar después, aprender siempre.",
      "Este capstone practica la secuencia contener → erradicar → recuperar, la clasificación de alertas por fidelidad y la revisión de lecciones aprendidas que evita la recurrencia."
    ],
    "learn": [
      {
        "heading": "Contener antes de curar",
        "body": [
          "Cifrado activo, exfiltración activa, movimiento lateral activo: aísla primero los sistemas afectados de la red. Cada minuto de propagación multiplica la factura de recuperación. La forense, las copias de seguridad y la culpa esperan a la contención.",
          "Erradicación antes de la recuperación, o restaurarás al atacante junto con los datos. Verifica que la causa raíz desapareció antes de volver a poner los sistemas en servicio."
        ]
      },
      {
        "heading": "Clasificar por fidelidad, cerrar aprendiendo",
        "body": [
          "No toda alerta es un incidente. Clasifica por fidelidad y corroboración: un solo inicio de sesión fallido es ruido; la misma IP fallando quinientas veces es un caso. Ajusta el ruido, persigue la señal.",
          "El paso más importante es el último: la revisión de lecciones aprendidas. Actualiza los manuales de respuesta, los controles y el monitoreo a partir de lo que el incidente enseñó, o se repetirá según lo previsto."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D7",
        "body": [
          "Los escenarios de operaciones suelen describir un incidente en curso y preguntar el siguiente paso. Usa la secuencia de respuesta a incidentes: detectar y analizar, luego contener, luego erradicar, luego recuperar, luego aprender. Si el ataque está activo, la contención va antes de que termine la investigación; si está contenido, preservar la evidencia va antes de reconstruir sistemas. La recuperación antes de la erradicación invita al atacante a volver.",
          "El manejo de evidencia tiene reglas firmes: recolectar en orden de volatilidad, trabajar en copias verificadas (hash antes y después) y mantener una cadena de custodia para todo lo que pueda ir a un tribunal. Notifica según el plan; el asesor legal y la dirección deciden la notificación externa, no el analista de turno.",
          "Para las preguntas de continuidad, la prioridad es la seguridad de las personas, luego restaurar las funciones de negocio más críticas en el orden fijado por el análisis de impacto en el negocio, no en el orden en que TI las encuentra."
        ]
      },
      {
        "heading": "Comunicación y el reloj legal",
        "body": [
          "Un incidente es un problema de comunicaciones tanto como técnico, y el examen prueba quién decide qué. El asesor legal y la alta dirección deciden la notificación externa, a reguladores, clientes y fuerzas del orden, no el analista de turno. Los deberes de notificación los fijan la ley y el contrato, y llevan relojes: bajo el GDPR, una brecha de datos personales debe informarse a la autoridad supervisora dentro de las 72 horas de tener conocimiento de ella. Pierde el reloj y el incidente se convierte en una falla de cumplimiento sobre una falla de seguridad.",
          "Mantén la propia respuesta fuera de la red comprometida: usa canales fuera de banda para coordinar, porque un atacante en el sistema de correo lee el puente del incidente. Después del incidente, la revisión de lecciones aprendidas es el paso que evita el siguiente: actualiza el manual de respuesta, corrige el control que falló y prueba la corrección. Los ejercicios de mesa hacen el mismo trabajo antes de un incidente: recorre un escenario en papel con el equipo para que la primera prueba real no sea la primera vez que alguien abre el plan."
        ]
      }
    ],
    "examples": [
      {
        "title": "Primera hora de un incidente de ransomware",
        "code": "00:00  Declarar el incidente; abrir el puente; asignar comandante del incidente y escriba\n00:05  Aislar las subredes afectadas (contención de red EDR)\n00:15  Preservar: memoria de 2 hosts, registros de cortafuegos + EDR\n00:20  Notificar a Legal y a la dirección por canal fuera de banda\n00:30  Alcance: qué cuentas, qué datos, ¿se ve exfiltración?\n00:45  Confirmar que las copias de seguridad están intactas y sin conexión",
        "explanation": "Contener primero, preservar la evidencia, comunicar fuera de banda, luego establecer el alcance. Restaurar antes de establecer el alcance suele traer de vuelta al atacante con los datos."
      }
    ],
    "cheatSheet": [
      [
        "Ataque activo AHORA",
        "Aislar primero (contener → erradicar → recuperar)"
      ],
      [
        "Un solo inicio de sesión fallido",
        "Ruido: clasificar por fidelidad y corroboración"
      ],
      [
        "Antes de cerrar un incidente",
        "Revisión de lecciones aprendidas; actualizar manuales"
      ],
      [
        "Erradicación antes de la recuperación",
        "O también restaurarás al atacante"
      ],
      [
        "Manipular el MTTR",
        "Velocidad de cierre < calidad del aprendizaje"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61, Computer Security Incident Handling Guide",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r2/final"
      },
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      },
      {
        "title": "Panorama de Microsoft Sentinel",
        "url": "https://learn.microsoft.com/en-us/azure/sentinel/overview"
      }
    ]
  },
  'cissp-cap-d8': {
    "overview": [
      "Los escenarios del dominio 8 prueban si la seguridad está integrada o agregada después: qué pasa antes de adoptar una dependencia, qué pasa en el instante en que un secreto se filtra y dónde en el ciclo de vida un error es más barato de matar.",
      "Este capstone practica la diligencia debida en la cadena de suministro, la respuesta a un derrame de secreto y la economía del shift-left."
    ],
    "learn": [
      {
        "heading": "Confiar, pero verificar la cadena de suministro",
        "body": [
          "Cada dependencia es código que no escribiste ejecutándose con tus privilegios. Antes de adoptar: compatibilidad de licencia, salud del mantenimiento (commits, mantenedores, respuesta a problemas) y vulnerabilidades conocidas mediante SCA. La popularidad no es diligencia.",
          "Genera y guarda un SBOM para que, cuando llegue el próximo Log4Shell, sepas en minutos si estás expuesto en lugar de descubrirlo en semanas."
        ]
      },
      {
        "heading": "Derrame de secreto: revocar primero, shift-left siempre",
        "body": [
          "Un secreto en control de versiones está comprometido en el momento en que se sube: los repositorios se copian, se respaldan y se replican. Revoca y rota de inmediato, pasa a una bóveda y agrega escaneo pre-commit para que no pueda repetirse.",
          "Los errores son más baratos donde nacen: el modelado de amenazas en el diseño supera un hallazgo de pentest, que supera un parche de emergencia en producción. Shift-left es economía, no ideología."
        ]
      },
      {
        "heading": "Cómo abordar un escenario D8",
        "body": [
          "Las preguntas de seguridad de software recompensan integrar la seguridad temprano. Un defecto encontrado en requisitos o diseño cuesta mucho menos de corregir que uno encontrado en producción, así que las respuestas que agregan modelado de amenazas, estándares de codificación segura y pruebas automatizadas en el pipeline suelen superar a las que dependen de una prueba de penetración final.",
          "El código de terceros es parte de tu software. Mantén una lista de materiales de software, escanea las dependencias en busca de vulnerabilidades conocidas, fija y verifica las versiones, y evalúa el mantenimiento y la licencia de una biblioteca nueva antes de adoptarla. Para software adquirido o SaaS, pide evidencia como resultados de pruebas de seguridad o una atestación en lugar de la garantía de un proveedor.",
          "Cuando algo sale mal, contén primero: un secreto filtrado se revoca y se rota antes de limpiar el historial, y una publicación vulnerable se parchea o se revierte antes de escribir el análisis de causa raíz."
        ]
      },
      {
        "heading": "La decisión de dependencia, paso a paso",
        "body": [
          "Adoptar una dependencia es adoptar el código, los mantenedores y las vulnerabilidades de otra persona. Antes de que entre en la compilación, comprueba la licencia por compatibilidad con tu producto, la salud del mantenimiento (commits recientes, mantenedores que responden, una vía para correcciones de seguridad) y las vulnerabilidades conocidas en ella y en todo lo que arrastra. Fija las versiones y guarda un archivo de bloqueo para que la compilación que probaste sea la que entregas; una dependencia sin fijar puede cambiar bajo ti entre la prueba y la publicación.",
          "La integridad no se detiene en el código fuente. Firma los artefactos de publicación para que los consumidores puedan verificar lo que recibieron, y prefiere compilaciones reproducibles, donde el mismo código fuente siempre produce el mismo binario. Las protecciones en tiempo de ejecución, como un cortafuegos de aplicaciones web o la autoprotección de aplicaciones en tiempo de ejecución, pueden compensar una debilidad conocida, pero son controles compensatorios, no correcciones: la vulnerabilidad sigue en el código, y la respuesta correcta a largo plazo sigue siendo parchearla."
        ]
      }
    ],
    "examples": [
      {
        "title": "Responder a un secreto commiteado",
        "code": "$ git log -p | grep -n 'AKIA'\n  commit 3f9a... +AWS_ACCESS_KEY_ID=AKIA...\n1. Revoke the key in IAM now (assume it is compromised)\n2. Review CloudTrail for its use since the commit time\n3. Move secrets to a vault; inject at runtime\n4. Add gitleaks as a pre-commit hook and in CI",
        "explanation": "Borrar la línea no ayuda: la clave está en el historial y en cada clon. Revoca primero, investiga después, luego corrige el proceso para que no pueda repetirse."
      }
    ],
    "cheatSheet": [
      [
        "Nueva dependencia",
        "Licencia + mantenimiento + CVE (SCA) primero"
      ],
      [
        "Secreto commiteado",
        "Revocar AHORA, bóveda, escaneo pre-commit"
      ],
      [
        "Corrección de error más barata",
        "Requisitos/diseño: shift-left"
      ],
      [
        "SBOM",
        "Conoce tu exposición cuando llegue el próximo Log4Shell"
      ],
      [
        "Popularidad",
        "No es un control de seguridad"
      ]
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-218, Secure Software Development Framework",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final"
      },
      {
        "title": "Lista de materiales de software de CISA",
        "url": "https://www.cisa.gov/sbom"
      },
      {
        "title": "OWASP API Security Top 10 (2023)",
        "url": "https://owasp.org/API-Security/editions/2023/en/0x11-t10/"
      }
    ]
  },
};
