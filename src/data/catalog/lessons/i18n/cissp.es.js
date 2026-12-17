// Traducción al español de las lecciones CISSP — fuente de autoría únicamente (ver security.es.js).
// Estructura estrictamente paralela a ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traducción al español de las lecciones CISSP traducidas
// (cissp-mindset, cissp-d1, cissp-d1b a cissp-d5). Estructura estrictamente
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

};
