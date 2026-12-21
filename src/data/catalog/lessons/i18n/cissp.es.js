// Traducción al español de las lecciones CISSP — fuente de autoría únicamente (ver security.es.js).
// Estructura estrictamente paralela a ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traducción al español de las lecciones CISSP traducidas
// (cissp-mindset, cissp-d1, cissp-d1b a cissp-d8, cissp-d3b/d4b/d5b/d6b,
// cissp-cap-d1 a cissp-cap-d8 — las 23 lecciones CISSP; las cuatro
// lecciones en profundidad traducidas el 2026-12-19, cola vacía). Estructura estrictamente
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
      {
        heading: "Objetivo 1.3 — Marcos de gobernanza en la práctica",
        body: [
          "La gobernanza alinea la función de seguridad con la estrategia, los objetivos y el apetito de riesgo, con responsables nombrados y una vía de escalada al consejo. Los marcos son herramientas de alineación, no insignias: ISO/IEC 27001 estructura un SGSI, las publicaciones NIST dan lenguaje de controles y riesgo, COBIT gobierna decisiones de TI empresarial, SABSA construye arquitectura de seguridad desde requisitos del negocio, PCI DSS vincula pagos con tarjeta, y FedRAMP autoriza servicios en la nube para uso federal de EE. UU.",
          "La tarea gerencial es mapear, no coleccionar. Para cada marco adoptado, nombra las decisiones que informa, el responsable que responde por él, las medidas que revisa el consejo y dónde se solapa con otro marco para no auditar dos veces el mismo control. La diligencia debida es la investigación antes de decidir; el cuidado debido es actuar razonablemente sobre lo hallado — la gobernanza falla cuando falta una mitad.",
        ],
      },
      {
        heading: "Objetivo 1.4 — Privacidad, fronteras y propiedad intelectual",
        body: [
          "El derecho de privacidad sigue al dato y a la persona, no solo a tu oficina. GDPR, la ley de California, PIPL de China, POPIA de Sudáfrica y PIPEDA de Canadá difieren en alcance, derechos y plazos de notificación, pero comparten limitación de finalidad, base legal, minimización y responsabilidad. El flujo transfronterizo añade mecanismos de transferencia y soberanía: dónde se guardan los datos, qué tribunales pueden compelerlos y qué subprocesadores los tocan debe responderse antes de que un proveedor mueva el procesamiento a otro país.",
          "Propiedad intelectual y controles comerciales están en el mismo objetivo. Derecho de autor, patente, marca y secreto comercial protegen cosas distintas por plazos distintos, variables según jurisdicción — nombra la jurisdicción antes de citar años. Los controles de importación y exportación pueden restringir criptografía fuerte y tecnología de doble uso. La respuesta de examen pone revisión legal y base documentada antes que conveniencia técnica.",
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
      {
        heading: "Objetivo 1.2 — Cinco pilares, no tres",
        body: [
          "Confidencialidad, integridad y disponibilidad son solo tres de los cinco pilares. La autenticidad prueba que una persona, dispositivo o registro es genuinamente lo que dice ser, y el no repudio impide que un emisor niegue después una acción realizada. Una instrucción de pago firmada muestra la diferencia: el cifrado protege la confidencialidad en tránsito, una suma de control apoya la integridad, pero la firma ligada a una identidad verificada da autenticidad y no repudio cuando el emisor lo disputa.",
          "Los escenarios de examen prueban qué pilar entrega realmente un control. Respaldos y redundancia sirven a la disponibilidad, no a la autenticidad. El control de acceso sirve a la confidencialidad, no al no repudio. Cuando una pregunta habla de negación, aprobación disputada o probar origen, busca firmas digitales, marcas de tiempo confiables y registros a prueba de manipulación — y verifica que claves e identidades se establecieron bien, o la prueba se derrumba.",
        ],
      },
      {
        heading: "Objetivo 1.5 — Tipos de investigación",
        body: [
          "Investigaciones administrativa, penal, civil, regulatoria y de normas del sector difieren en quién lidera, qué poderes tiene, qué nivel de prueba aplica y a quién notificar. Una investigación de RR. HH. sobre gastos es administrativa, regida por política de empleo. El robo es penal, con poderes policiales y prueba más allá de duda razonable. Una disputa contractual es civil, decidida por preponderancia de probabilidades. Un regulador compele registros por ley, y un organismo del sector impone sus normas por contrato.",
          "Elegir el tipo equivocado daña el caso: entrevistar a un sospechoso antes de asesoría legal, registrar dispositivos personales sin autoridad o destruir registros que un regulador puede compeler. Decide el tipo temprano con asesoría legal, preserva evidencia al estándar más estricto probable, limita el conocimiento a quien necesita saber y registra cadena de custodia desde la primera recolección. Las investigaciones paralelas deben coordinarse para no contaminarse.",
        ],
      },
      {
        heading: "Objetivo 1.12 — Concienciación que cambia conductas",
        body: [
          "Un programa de concienciación, educación y formación se diseña, no se anuncia. Segmenta audiencias por rol y riesgo, con métodos adecuados: simulaciones de phishing con acompañamiento, campeones de seguridad en equipos del negocio, gamificación cuando motiva de verdad y educación dirigida a desarrolladores, ejecutivos y usuarios privilegiados. Las revisiones de contenido deben seguir tecnologías y tendencias emergentes como phishing generado por IA, estafas cripto y fraude blockchain, o la formación enseña el ataque del año pasado.",
          "Mide eficacia por conducta, no asistencia. Sigue tasa y calidad de reportes, tiempo de reporte, resultados de acompañamiento a quienes repiten clics y patrones de incidentes reales, luego ajusta contenido. Rankings punitivos y penalizaciones en bonos suprimen reportes y enseñan ocultación. El programa funciona cuando el personal reporta temprano, los gerentes refuerzan y las lecciones de incidentes alimentan el ciclo siguiente.",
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
      {
        heading: "Objetivo 2.5 — Fin de vida, fin de soporte",
        body: [
          "Fin de vida y fin de soporte son riesgos distintos. Fin de vida significa que el producto ya no se vende ni desarrolla; fin de soporte significa que cesan parches de seguridad y ayuda del proveedor, cuando un activo se vuelve vulnerabilidad permanente. Las decisiones de retención cubren ambos: cuánto tiempo guardar activo y datos, qué controles compensatorios lo aíslan mientras tanto y qué lo reemplaza antes de que acabe el soporte.",
          "Los activos sin soporte exigen excepción gobernada, no tolerancia silenciosa: inventaríalos, segméntalos, restringe qué datos pueden guardar, monitóralos más y registra responsable, fecha de vencimiento y plan de reemplazo financiado. La retención de datos sigue aplicando — registros en un sistema retirado pueden necesitar migración bajo retención legal, y los medios que salen de control necesitan sanitización según clasificación.",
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
      {
        heading: "Objetivo 3.9 — Controles de instalación que siguen funcionando",
        body: [
          "Los controles de instalación protegen las condiciones que los sistemas necesitan: energía redundante y generación de respaldo, HVAC dimensionado para carga térmica con detección de fugas, prevención, detección y supresión de incendios poniendo la vida primero, y monitoreo ambiental de agua, humo y temperatura. Cuartos de cableado y distribuidores intermedios necesitan el mismo control de acceso que salas de servidores, porque acceso de red ahí es acceso de red en todas partes.",
          "Almacenamiento de medios y evidencia necesita espacio controlado, registrado, resistente al fuego y de entrada restringida. Zonas restringidas y de trabajo separan visitas, limpieza y proveedores de funciones críticas, con acompañamiento y verificación de credenciales reales. Prueba los controles: un generador nunca cargado, una supresión nunca inspeccionada y una puerta calzada abierta son hallazgos, no controles.",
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

  'cissp-d3b': {
    "cheatSheet": [
      [
        "Objetivos",
        "3.2 modelos, 3.3 selección de controles, 3.6 cripto, 3.7 criptoanálisis, 3.8/3.9 sitio, 3.10 ciclo de vida"
      ],
      [
        "Custodia de claves",
        "HSM/KMS, separada de los datos, control dual"
      ],
      [
        "Exposición de clave sospechada",
        "Rotar/revocar ahora, no esperar el calendario"
      ],
      [
        "Cosechar ahora, descifrar después",
        "Inventariar datos de larga vida, planificar la migración poscuántica"
      ],
      [
        "BLP / Biba",
        "Confidencialidad / integridad: una propiedad cada uno"
      ],
      [
        "Monitor de referencia",
        "A prueba de manipulación, siempre invocado, verificable"
      ],
      [
        "EAL",
        "Rigor de la garantía de evaluación, no fuerza"
      ],
      [
        "ICS/embebido",
        "Segmentar, flujo unidireccional, monitorear, corregir las compras"
      ],
      [
        "HYOK",
        "Solo el quórum del cliente; el proveedor no puede descifrar"
      ],
      [
        "Sitio alterno",
        "Fuera de la huella de desastre del sitio principal"
      ]
    ],
    "examples": [
      {
        "code": "Opción              ¿Quién puede descifrar solo?  ¿Acceso del proveedor?\n------------------  ----------------------------  ----------------------\nClave en base       Cualquiera con BD + app       Sí\nKMS del proveedor   Sistemas del proveedor        Sí, por diseño\nBYOK en HSM nube    Servicio en la nube a petición Limitado\nHYOK HSM externo    Solo el quórum del cliente   No",
        "explanation": "Elige según quién debe ser incapaz de descifrar, no según la conveniencia.",
        "title": "Decisión de custodia"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-57, gestión de claves",
        "url": "https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final"
      },
      {
        "title": "FIPS 140-3, validación de módulos criptográficos",
        "url": "https://csrc.nist.gov/pubs/fips/140-3/final"
      },
      {
        "title": "NIST SP 800-82, seguridad OT",
        "url": "https://csrc.nist.gov/pubs/sp/800/82/r3/final"
      }
    ],
    "learn": [
      {
        "body": [
          "Cifrar con la clave junto a los datos es decoración. La pregunta de arquitectura es la custodia: quién puede usar la clave, con qué quórum, con qué auditoría y qué pasa cuando esa persona se va. Los módulos de seguridad de hardware (hardware security modules, HSM) y los servicios de claves gestionados existen para que el material de clave nunca aparezca en la memoria de una aplicación ni en una fila de base de datos; el control dual (dual control) y el conocimiento dividido (split knowledge) existen para que ninguna persona sola —coaccionada, descuidada o maliciosa— pueda reconstruir una clave raíz.",
          "Planifica todo el ciclo de vida antes de generar la primera clave: generación con una fuente aleatoria probada, distribución, almacenamiento separado de los datos, rotación según el calendario e inmediata ante una exposición sospechada, respaldo bajo el mismo quórum y destrucción atestiguada y registrada. La agilidad criptográfica (crypto-agility) pertenece al mismo plan: los algoritmos envejecen, y los datos que deben permanecer secretos durante décadas enfrentan hoy la recolección «cosechar ahora, descifrar después» (harvest-now-decrypt-later), razón por la cual la migración poscuántica empieza por inventariar dónde la criptografía de clave pública protege datos de larga vida."
        ],
        "heading": "Objetivo 3.6 — La custodia de claves es el control"
      },
      {
        "body": [
          "Bell-LaPadula protege la confidencialidad y no dice nada de la integridad; Biba protege la integridad y no dice nada de la confidencialidad; Clark-Wilson añade transacciones bien formadas y separación de funciones para la integridad comercial; Brewer-Nash hace depender el acceso del historial para prevenir conflictos de interés. Las trampas del examen emparejan un modelo correcto con la propiedad equivocada: nombra primero la propiedad, luego el modelo.",
          "Debajo de cada modelo está el monitor de referencia (reference monitor): a prueba de manipulación, siempre invocado, lo bastante pequeño para verificarse. La mediación completa significa ningún atajo por rendimiento, ninguna puerta trasera de administrador, ninguna decisión en caché que sobreviva a su contexto. La confianza cero (zero trust) es la misma idea a escala de red: autenticar y autorizar por solicitud, con el dispositivo y el contexto, nunca por ubicación ni por un inicio de sesión de esta mañana."
        ],
        "heading": "Objetivo 3.2 — Los modelos resuelven una propiedad a la vez"
      },
      {
        "body": [
          "Los niveles de garantía de evaluación (Evaluation Assurance Levels, EAL) de los Criterios Comunes (Common Criteria) miden con qué rigor se evaluó un producto, no qué tan fuertes son sus funciones. Un EAL más alto es más garantía sobre las afirmaciones hechas; no convierte un diseño débil en uno fuerte, y no sustituye tu propia revisión de arquitectura.",
          "Los sistemas embebidos e industriales rompen el supuesto de parchearlo todo: credenciales codificadas, protocolos no autenticados y vidas de servicio de diez años son normales. La respuesta gerencial es la arquitectura compensatoria —celdas segmentadas, flujos de datos unidireccionales, hosts de salto (jump hosts), listas de permitidos y monitoreo— más requisitos de compra para que la generación de reemplazo llegue gestionable. En la nube vuelve la misma pregunta de custodia: claves gestionadas por el proveedor, trae tu propia clave (bring-your-own-key, BYOK) y conserva tu propia clave (hold-your-own-key, HYOK) difieren en quién puede realmente usar la clave, y solo la última deja al proveedor incapaz de descifrar."
        ],
        "heading": "Objetivos 3.4/3.5 — Evaluación, sistemas embebidos y arquitectura en la nube"
      },
      {
        "body": [
          "El diseño físico es defensa en profundidad con muros: espacio público en el perímetro, funciones sensibles en el núcleo, cada capa exigiendo una credencial más fuerte y dejando un registro. La selección del sitio es parte de ello: una instalación de respaldo que comparte la llanura de inundación, la alimentación eléctrica o la zona de incendio del sitio principal no es un sitio alterno, por buenos que sean sus bastidores.",
          "La seguridad de las personas supera al equipo en cada decisión de extinción, y el diseño aun así importa: los sistemas de preacción y los agentes limpios protegen a las personas sin hacer de una descarga accidental el desastre. La prevención del delito mediante el diseño ambiental (Crime Prevention Through Environmental Design, CPTED) —iluminación, líneas de visión, paisajismo, definición territorial— disuade antes de que se ponga a prueba una cerradura."
        ],
        "heading": "Objetivos 3.8/3.9 — El edificio es un control en capas"
      },
      {
        "body": [
          "Claves: custodia separada de los datos, HSM/KMS, control dual, rotar ante la sospecha, planificar la migración poscuántica según la vida de secreto. Modelos: BLP confidencialidad, Biba integridad, Clark-Wilson transacciones y separación de funciones, Brewer-Nash conflictos. Monitor de referencia: a prueba de manipulación, siempre invocado, verificable; mediación completa, ningún atajo. Evaluación: el EAL es rigor de garantía, no fuerza. Sistemas no parcheables: segmentar, flujos unidireccionales, monitorear, corregir las compras. Físico: capas de afuera hacia adentro, sitio alterno fuera de la huella del desastre, seguridad de las personas primero.",
          "Escenario de laboratorio escrito: un hospital opera dispositivos de imágenes con contraseñas codificadas en la misma red que facturación, las claves del archivo están en la base de datos del archivo y la sala de respaldo está al otro lado del pasillo. Decide, en orden, qué aíslas hoy, qué custodia mueves este trimestre y qué escribes en la próxima compra; luego defiende cada elección por número de objetivo."
        ],
        "heading": "Esencial del examen — resumen de alto rendimiento"
      },
      {
        heading: "Objetivo 3.3 — Elegir controles desde requisitos",
        body: [
          "La selección de controles parte de requisitos de seguridad del sistema: clasificación de datos, deberes regulatorios, objetivos de recuperación, modelo de amenazas y propiedades de seguridad a probar. Traza cada requisito a controles candidatos, compáralos en eficacia, costo, usabilidad y riesgo residual, y registra por qué el conjunto elegido satisface el requisito. Comprar primero un paquete estándar y mapear requisitos después invierte la lógica y deja huecos sin responsable.",
          "Los requisitos también deciden qué no comprar. Si datos de pacientes deben quedar en el país y volver en cuatro horas, fijación regional, custodia de claves y restauración probada son controles elegidos; una herramienta de moda que no cumple ninguno no lo es. Revisa la selección cuando cambien requisitos, amenazas o arquitectura, y prueba que cada control sigue operando como se diseñó.",
        ],
      },
      {
        heading: "Objetivo 3.6 — Algoritmos y PKI en una pasada",
        body: [
          "El cifrado simétrico como AES usa una clave compartida y es rápido para datos en volumen; métodos asimétricos como RSA y criptografía de curva elíptica usan pares de claves para intercambio, firmas e identidad. Diffie-Hellman acuerda un secreto compartido por un canal no confiable, y las firmas digitales prueban origen e integridad, no confidencialidad. El hash prueba integridad, nunca secreto. La elección de algoritmo sigue vida útil del dato, rendimiento y criptoagilidad, incluida migración poscuántica para secretos duraderos.",
          "La infraestructura de clave pública hace confiables esas claves: una autoridad de certificación emite certificados que ligan identidad a clave pública, el registro verifica al solicitante y la revocación por CRL u OCSP retira confianza cuando una clave se compromete. Los fallos gerenciales son certificados vencidos, salidas no revocadas, claves junto a datos y falta de inventario de qué protege la criptografía.",
        ],
      },
      {
        heading: "Objetivo 3.7 — Ataques criptoanalíticos",
        body: [
          "El criptoanálisis ataca las matemáticas o la implementación. El atacante solo con cifrado trabaja desde la salida interceptada; con texto plano conocido tiene pares; con texto plano o cifrado elegido envía entradas y observa resultados; el análisis de frecuencia explota patrones en cifrados débiles. La fuerza bruta prueba claves hasta que una funciona, por eso importan longitud de clave y entropía de contraseñas más que el secreto del algoritmo.",
          "Los ataques de implementación rodean matemáticas fuertes: canales laterales filtran por tiempo, potencia o caché, la inyección de fallos perturba hardware hasta revelar claves, el hombre en el medio derrota intercambio de claves sin autenticar, pass-the-hash reutiliza material de credencial robado y la explotación Kerberos abusa tickets y claves de servicio débiles. El ransomware usa criptografía contra la disponibilidad. La defensa combina algoritmos probados, implementación correcta, custodia de claves y autenticación de protocolo.",
        ],
      },
      {
        heading: "Objetivo 3.8 — Principios de diseño de sitios",
        body: [
          "El diseño de sitios e instalaciones aplica defensa en capas al lugar: elige un sitio lejos de llanuras inundables, peligros químicos y objetivo evidente, luego ordena zonas públicas, restringidas y críticas para que cada capa exija credencial más fuerte y deje registro. La prevención del delito mediante diseño ambiental usa iluminación, líneas de vista, paisajismo y definición territorial clara para disuadir y exponer intrusión antes de probar una cerradura.",
          "Las decisiones de diseño son difíciles de modernizar, así que pertenecen a requisitos: flujo de visitas que nunca cruza zonas de servidores, muelles de entrega separados de oficinas, instalaciones de respaldo fuera de la huella del desastre principal y espacio de expansión que no fuerce funciones sensibles a zonas públicas. Un control hermoso dentro de un edificio mal ubicado sigue siendo un edificio mal ubicado.",
        ],
      },
      {
        heading: "Objetivo 3.10 — Ciclo de vida del sistema de información",
        body: [
          "El ciclo de vida del sistema de información es más amplio que el desarrollo de software: necesidades y requisitos de interesados, análisis de requisitos, diseño de arquitectura, desarrollo o implementación, integración, verificación y validación, transición a operaciones, operación y mantenimiento, y finalmente retiro y disposición. El trabajo de seguridad pertenece a cada etapa, desde clasificar datos antes del diseño hasta sanitizar medios en la disposición.",
          "El retiro prueba la disciplina del ciclo. Los sistemas retirados dejan datos, licencias, reglas de firewall, cuentas y entradas de red huérfanas que atacantes y auditores encuentran. Un retiro gobernado migra registros bajo retención y retención legal, revoca acceso y certificados, retira reglas, sanitiza medios y registra quién aprobó cada paso.",
        ],
      },
    ],
    "overview": [
      "Objetivos cubiertos (esquema de ISC2, vigente desde el 15 de abril de 2024): 3.2 modelos de seguridad; 3.3 selección de controles según requisitos; 3.5 vulnerabilidades de arquitectura; 3.6 soluciones criptográficas; 3.7 ataques criptoanalíticos; 3.8 diseño de sitios; 3.10 ciclo de vida del sistema.2 criptografía y gestión de claves; 3.3 diseño de seguridad física y de sitios; 3.4 arquitectura segura de sistemas y nube. Esta lección en profundidad supone adquirido el núcleo del dominio 3 y va adonde una sola lección no puede: la custodia de claves, los límites de los modelos, la garantía de la evaluación, los sistemas que no se pueden parchear y los edificios como control.",
      "Cómo usar esta lección: lee para las decisiones, no para las definiciones. Cada sección termina en una elección que un gerente de seguridad debe defender: dónde viven las claves, qué propiedad de modelo falta, qué no prueba una calificación de evaluación y cómo proteger un sistema que no puedes cambiar."
    ]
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

  'cissp-d4b': {
      "cheatSheet": [
        [
          "Objetivos",
          "4.1 arquitectura, 4.2 componentes, 4.3 canales"
        ],
        [
          "Trampa multicapa",
          "El cifrado interno ciega los puntos de inspección externos"
        ],
        [
          "Regla convergente",
          "Medio compartido: aislamiento por diseño; QoS no es seguridad"
        ],
        [
          "Segmentación",
          "Conversación necesaria más pequeña; microsegmentar por carga"
        ],
        [
          "Regla de conmutación",
          "Los caminos de respaldo mantienen la política, nunca la evaden"
        ],
        [
          "Redundancia",
          "Solo fallas independientes; configuración compartida, destino compartido"
        ],
        [
          "Honestidad de medios",
          "La fibra es resiliencia, la criptografía es confidencialidad"
        ],
        [
          "Falla de NAC",
          "Caer a segmento de remediación, nunca abierto a la LAN"
        ],
        [
          "Túnel dividido",
          "Tráfico evadido no inspeccionado: aceptar explícito o enrutar"
        ],
        [
          "Acceso de terceros",
          "Limitado en tiempo, por sistema, MFA, aprobado, registrado"
        ],
        [
          "DDoS volumétrico",
          "Absorbido aguas arriba; saturar el enlace vence al filtrado local"
        ],
        [
          "Abusos de confianza",
          "Suplantación, secuestro, DNS y gemelos: verificar, luego monitorear"
        ]
      ],
      "examples": [
        {
          "code": "Camino                       Ve / confía                Respuesta de diseño\n---------------------------  -------------------------  ------------------------------\nTLS en túnel IPsec           IDS solo ve texto cifrado  Detectar en terminal o pasarela\nEstación -> arreglo almac.   LAN plana, etiquetas QoS   Segmentar; QoS no es autorización\nQuien se va conoce clave Wi-Fi Secreto compartido       802.1X, certificados por usuario\nSaaS + DNS túnel dividido    Evade inspección/registros Enrutarlo, o cubrir la evasión\nVPN proveedor siempre activa Alcance tercero permanente Limitado en tiempo, por sistema, registrado\nEnlace conmutación 5G        Evade reglas casa matriz   Mismo túnel y política que internet\nAtaque directo al origen     CDN/WAF evadidos por completo Origen solo acepta salida CDN",
          "explanation": "Para cada camino, pregunta qué puede ver realmente el control en él y qué confianza retira realmente. La mayoría de los hallazgos de red son caminos que nadie dibujó.",
          "title": "¿Quién puede llegar a qué, y qué puede ver el control?"
        }
      ],
      "further_reading": [
        {
          "title": "NIST SP 800-207, arquitectura de confianza cero",
          "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
        },
        {
          "title": "NIST SP 800-41, guías sobre firewalls y política de firewall",
          "url": "https://csrc.nist.gov/pubs/sp/800/41/r1/final"
        },
        {
          "title": "RFC 8446, el protocolo Transport Layer Security",
          "url": "https://www.rfc-editor.org/rfc/rfc8446"
        }
      ],
      "learn": [
        {
          "body": [
            "Los modelos OSI y TCP/IP no son trivia; te dicen dónde puede actuar un control y qué puede ver. IPsec en la capa de red protege todo lo que está por encima y ciega todo lo que está entre las pasarelas. TLS protege una conversación de aplicación y deja visibles direcciones, tiempos y volúmenes. DNSSEC autentica las respuestas sin ocultar las preguntas, mientras que el DNS cifrado oculta las preguntas y puede cegar tu propio monitoreo. Los protocolos multicapa agravan esto: TLS dentro de un túnel IPsec es protección fuerte y un punto de inspección ciego, un túnel dentro de otro túnel oculta la red interna al operador externo, y una encapsulación que evade una regla de firewall es un defecto de diseño, no un atajo ingenioso. Coloca la detección donde el texto plano relevante existe legítimamente — terminales, pasarelas de aplicación, proxies conscientes de la identidad — y nunca supongas que un control ve el tráfico solo porque el tráfico pasa cerca de él.",
            "Los protocolos seguros se eligen por canal, no por costumbre: SSH sobre Telnet, SFTP sobre FTP, SNMPv3 sobre cadenas de comunidad, LDAPS, HTTPS, y planos de gestión autenticados y cifrados para los propios dispositivos de red. Los protocolos convergentes — voz, almacenamiento y datos de usuario compartiendo Ethernet e IP — derrumban separaciones que antes daba la física, así que la segmentación, la calidad de servicio y la autenticación deben reintroducirse por diseño; QoS prioriza, nunca autoriza. El inalámbrico y el celular son transportes, no zonas de confianza: WPA3-Enterprise con certificados por usuario, 5G privada o pública tratada como no confiable hasta tunelizarla e inspeccionarla, y redes de distribución de contenido que solo protegen orígenes cuando el origen rechaza el tráfico directo. La arquitectura es la disciplina de hacer verdaderas esas afirmaciones en el diagrama y en la configuración."
          ],
          "heading": "Objetivo 4.1 — Arquitectura: modelos, protocolos y lo que oculta el cifrado"
        },
        {
          "body": [
            "La segmentación es donde la arquitectura se convierte en aritmética de riesgo. Cada camino que permites es un camino que un atacante hereda tras el primer compromiso, así que la pregunta de diseño nunca es «¿pueden hablar estos sistemas?» sino «¿cuál es la conversación más pequeña que necesita esta función?» La microsegmentación aplica esa pregunta por carga de trabajo, con política consciente de la identidad en vez de rangos de direcciones que derivan. Una DMZ sigue ganándose su lugar para servicios de cara al público, las interfaces de gestión pertenecen a un plano separado alcanzable solo por puntos de entrada endurecidos y monitoreados, y invitados, IoT, voz, almacenamiento y tecnología operacional reciben cada uno límites acordes con lo poco que se puede confiar en ellos y lo mal que se pueden parchear.",
            "Dos modos de falla se repiten. El primero es la segmentación por etiqueta: VLAN dibujadas en un diagrama con reglas permisivas entre ellas, una red plana detrás de un perímetro fuerte, o tráfico este-oeste que nadie inspecciona porque el firewall solo vigila norte-sur. El segundo es la conmutación por error que abandona el diseño: un enlace de respaldo, un camino celular o una salida directa a la nube que evade la inspección precisamente cuando la organización está bajo presión y menos observante. Prueba los caminos, incluidos los de emergencia. Un límite que solo existe en la configuración principal es una esperanza, y el examen trata la esperanza como un distractor."
          ],
          "heading": "Objetivo 4.1 — Segmentación: la decisión del radio de impacto"
        },
        {
          "body": [
            "Los componentes seguros empiezan por el ciclo de vida y la falla. El hardware redundante elimina un único punto de falla solo cuando las fallas son independientes: un par de alta disponibilidad que recibe el mismo empuje de configuración defectuoso, comparte una fuente de energía, un proveedor ascendente o un plano de gestión, es una sola falla con dos chasis. Los firewalls, switches y puntos de acceso al final de su vida que ya no reciben parches de seguridad no están «todavía funcionando»; son dispositivos de borde no parcheables con fallas publicadas, para reemplazar o aislar tras controles compensatorios con un plan fechado. La elección de medios de transmisión sigue la misma honestidad: la fibra resiste mejor que el cobre las escuchas y la interferencia y pertenece a tramos sensibles o expuestos, el inalámbrico es un medio compartido que cualquiera al alcance puede oír, y ninguno de esos hechos reemplaza el cifrado — el medio es resiliencia, la criptografía es confidencialidad.",
            "El control de acceso a la red decide quién y qué puede unirse, y su modo de falla es la señal. 802.1X con autenticación por certificado admite usuarios y dispositivos conocidos; las comprobaciones de postura, el perfilado y el aislamiento de invitados manejan el resto; y cuando el servicio de autenticación es inalcanzable, los puertos caen a un segmento de remediación restringido, nunca abiertos a toda la LAN. La seguridad de terminales completa el cuadro de componentes porque el terminal es donde terminan los canales cifrados: agentes gestionados, cifrado de disco, firewalls de host y parcheo son en efecto controles de red, ya que un terminal comprometido viaja por cada canal legítimo que construiste. Un dispositivo de contratista no gestionado gana acceso por aplicación con comprobaciones de postura, no un lugar en la red."
          ],
          "heading": "Objetivo 4.2 — Componentes: hardware, medios, admisión, terminales"
        },
        {
          "body": [
            "Cada canal de comunicación lleva sus propios datos y su propio abuso. La voz sobre IP necesita señalización y medios cifrados y registros autenticados, o siguen escuchas, fraude telefónico y secuestro de registro; la colaboración multimedia crea grabaciones, transcripciones y exportaciones de chat cuya clasificación, retención, uso por el proveedor y consentimiento de los participantes deben resolverse antes del despliegue, no descubrirse en una página de ajustes. Las comunicaciones de datos heredan la misma disciplina: protege el canal de forma apropiada para los datos, autentica ambos extremos donde el riesgo lo exige, y recuerda que un canal que no puedes inspeccionar es un canal en el que elegiste confiar.",
            "El acceso remoto es la versión más afilada de la elección. Una VPN tradicional extiende la red al usuario; el túnel dividido (split tunnelling) decide entonces qué tráfico evade inspección, control DNS y registro, y esa evasión debe ser una aceptación explícita del riesgo cubierta por controles de terminal, no un valor de rendimiento por defecto. El acceso a la red de confianza cero (ZTNA) concede alcance por aplicación tras comprobaciones de identidad y dispositivo y nunca deja al usuario «en la red». Las redes virtualizadas — salida directa SD-WAN, aplicación SASE en el borde — mueven el perímetro a cada sucursal y portátil, así que la política debe gestionarse centralmente y ser consciente de la identidad o cincuenta sucursales se vuelven cincuenta perímetros. La conectividad de terceros recibe el trato más estricto de todos: nada de VPN de proveedor siempre activa hacia producción, sino acceso limitado en el tiempo, por sistema, con aprobación, autenticación multifactor, registro de sesión y un contrato que lo diga."
          ],
          "heading": "Objetivo 4.3 — Canales: voz, colaboración, acceso remoto y de terceros"
        },
        {
          "body": [
            "Los ataques de red se mitigan donde operan, y las capas desajustadas son la respuesta incorrecta clásica. La denegación de servicio distribuida volumétrica satura tu enlace antes de que tu firewall pueda ayudar, así que la absorción vive aguas arriba, con proveedores, servicios de limpieza, anycast y capacidad CDN; las inundaciones de capa de aplicación se manejan en el borde con limitación de velocidad y un firewall de aplicaciones web. La suplantación abusa de la confianza en direcciones: la validación de dirección de origen y el filtrado de salida impiden que tu red lance tráfico suplantado, DHCP snooping con inspección ARP dinámica detiene la interceptación en la LAN, y la autenticación de correo detiene la suplantación de dominio. El secuestro abusa de la confianza en el enrutamiento y las sesiones: autorización de origen de ruta RPKI y monitoreo de anuncios para BGP, tokens de sesión protegidos y TLS para el tipo de aplicación.",
            "Los ataques DNS e inalámbricos abusan de canales que todos necesitan. El envenenamiento de caché se responde con validación DNSSEC, la tunelización y exfiltración con resolutores aprobados, control de salida y monitoreo de consultas, y el DNS-over-HTTPS descontrolado con política que mantiene la resolución visible para la organización. Los puntos de acceso gemelo malvado (evil twin) tienen éxito cuando los clientes no validan el certificado del servidor de autenticación; los puntos de acceso piratas tienen éxito cuando nadie mira. Los ataques en el camino (on-path) generalmente tienen éxito donde la autenticación es opcional, los certificados se aceptan sin crítica, o protocolos en texto claro sobreviven «dentro» de la red. El patrón gerencial es constante: nombra la confianza abusada, retírala o verifícala, y monitorea el intento — entrenar a los usuarios a tener cuidado es la capa más débil, nunca el diseño."
          ],
          "heading": "Ataques (Objetivos 4.1–4.3) — Ataques: mitigar en la capa donde viven"
        },
        {
          "body": [
            "Arquitectura: los modelos ubican controles y su ceguera; el cifrado multicapa oculta el tráfico interno a la inspección externa; los servicios convergentes necesitan aislamiento reintroducido por diseño; los caminos inalámbricos, celulares y CDN son no confiables hasta probar lo contrario; la segmentación limita el radio de impacto, microsegmentación por carga de trabajo, gestión en su propio plano, la conmutación por error no debe evadir la política. Componentes: la redundancia necesita independencia, el hardware de borde al final de su vida se reemplaza o aísla, la fibra es resiliencia no confidencialidad, NAC cae a remediación nunca abierto, los terminales no gestionados reciben aplicaciones no redes. Canales: voz y colaboración son datos con registros; el túnel dividido es aceptación explícita del riesgo; ZTNA sobre VPN amplia; SD-WAN/SASE necesita política central consciente de la identidad; acceso de proveedor limitado en el tiempo, por sistema, registrado. Ataques: DDoS volumétrico absorbido aguas arriba, suplantación respondida con validación y vínculos de inspección, secuestro BGP con RPKI y monitoreo, DNS con validación más control de salida, gemelos malvados con validación de certificado.",
            "Escenario de laboratorio escrito: una firma ejecuta TLS dentro de túneles sitio a sitio en los que su IDS no puede ver, voz y almacenamiento en una LAN plana, una clave inalámbrica compartida conocida por quienes se van, VPN de túnel dividido con DNS no gestionado, una VPN de proveedor siempre activa y una conmutación 5G que evade el firewall. Clasifica las correcciones por radio de impacto, nombra el objetivo detrás de cada una y di qué evidencia probaría que cada límite realmente se sostiene."
          ],
          "heading": "Esenciales del examen — resumen de alto rendimiento"
        }
      ],
      "overview": [
        "Objetivos cubiertos (esquema ISC2, vigente desde el 15 de abril de 2024): 4.1 principios de diseño seguro en arquitecturas de red; 4.2 componentes de red seguros; 4.3 canales de comunicación seguros; 4.4 prevención y mitigación de ataques de red.",
        "Esta lección en profundidad supone dominado el núcleo del dominio 4 y plantea la pregunta de gestión detrás de cada diagrama de red: ¿quién puede llegar a qué, por qué camino, con qué prueba, y qué ocurre cuando ese camino se abusa o falla? Un control de red solo vale por el tráfico que realmente ve y la confianza que realmente retira. Lee buscando las decisiones que debes defender: segmentación, puntos de inspección, protección de canales, alcance de terceros y comportamiento de conmutación por error."
      ]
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
  'cissp-d5b': {
    "cheatSheet": [
      [
        "Objetivos",
        "5.1 acceso, 5.2 identificación/autenticación, 5.3 federación, 5.4 autorización, 5.5 ciclo de vida, 5.6 sistemas de autenticación"
      ],
      [
        "Fuente autoritativa",
        "RR. HH. impulsa ingreso–traslado–salida; los propietarios aprueban, TI implementa"
      ],
      [
        "Orden de salida",
        "Desactivar + revocar sesiones primero; borrar al final, tras la retención"
      ],
      [
        "Acumulación / huérfana / inactiva",
        "Acumulado / propietario ido / sin uso: las revisiones retiran las tres"
      ],
      [
        "DAC / MAC / RBAC / ABAC",
        "Propietario / etiquetas / rol / atributos+contexto deciden"
      ],
      [
        "Separación de funciones",
        "Rechazar combinaciones tóxicas al aprovisionar, no en la revisión"
      ],
      [
        "Elevación justo a tiempo",
        "Privilegio temporal, ligado a la tarea; ningún administrador permanente"
      ],
      [
        "Regla de recuperación",
        "Ruta de restablecimiento al menos tan fuerte como el inicio que reemplaza"
      ],
      [
        "FIDO2 / llaves de acceso",
        "Ligadas al origen; la página de phishing no recibe nada reutilizable"
      ],
      [
        "Kerberos",
        "KDC = AS + TGS, relojes sincronizados; ticket dorado si cae la clave TGT"
      ],
      [
        "OIDC contra OAuth",
        "Quién se autenticó contra qué puede hacer la app"
      ],
      [
        "Stuffing contra spraying",
        "Muchos pares filtrados contra pocas contraseñas, muchas cuentas"
      ]
    ],
    "examples": [
      {
        "code": "Artefacto         Pregunta que responde          Error clásico\n----------------  -----------------------------  ---------------------------\nAfirmación SAML   El IdP avala: este usuario,    Aceptarla sin verificar\n                  estos atributos                audiencia/vencimiento\nToken ID OIDC     Quién se autenticó, cuándo     Usarlo como credencial\n                  y cómo (authN)                 de acceso a una API\nToken de acceso   Esta app puede actuar por el   Tratarlo como prueba\nOAuth             usuario, dentro de este alcance de quién es el usuario\nCookie de sesión  Este navegador inició sesión   Larga, no ligada, sobrevive\n                  antes (token bearer)           al cierre/cambio de clave",
        "explanation": "Elige y valida según la pregunta que el artefacto realmente responde; la mayoría de las fallas de federación son errores de categoría, no criptografía rota.",
        "title": "¿Qué prueba el token?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-63B, guías de identidad digital: autenticación",
        "url": "https://pages.nist.gov/800-63-3/sp800-63b.html"
      },
      {
        "title": "Llaves de acceso (Google Identity)",
        "url": "https://developers.google.com/identity/passkeys"
      },
      {
        "title": "Resumen de autenticación Kerberos (Microsoft)",
        "url": "https://learn.microsoft.com/en-us/windows-server/security/kerberos/kerberos-authentication-overview"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada identidad tiene una vida: se verifica y se registra, se aprovisiona con acceso, cambia cuando su titular se traslada, se revisa y finalmente se retira. La mayoría de las fallas reales no están en la puerta principal: están en el medio y al final. Un traslado que añade el acceso del equipo nuevo sin retirar el del equipo anterior crea acumulación de privilegios; una salida que nadie comunicó a TI crea una cuenta huérfana; una cuenta que nadie ha usado en un año está inactiva, e inactiva no es lo mismo que inofensiva, porque un atacante que la encuentra hereda un acceso que nadie vigila.",
          "La corrección gerencial es hacer autoritativo un sistema y dejar que los eventos impulsen el resto. Recursos humanos es normalmente la fuente de verdad para los empleados: una contratación, un traslado o una terminación registrados allí deberían disparar el aprovisionamiento, el ajuste y el desaprovisionamiento en todas partes, idealmente de forma automática (la sincronización de directorios y estándares como SCIM existen exactamente para esto). El acceso de nacimiento (birthright access) —lo que todos en un rol reciben el primer día— debería ser pequeño y automático; todo lo que lo supere se solicita, lo aprueba el propietario del recurso y tiene límite de tiempo cuando es posible. Cuando el examen pregunta quién aprueba el acceso, la respuesta es el propietario de los datos o del sistema, no TI: TI implementa, los propietarios autorizan.",
          "El desaprovisionamiento tiene un orden, y el orden es una trampa favorita. Desactiva primero, revoca con ello las sesiones y tokens vivos, luego retira las membresías de grupos y los derechos, y solo borra la cuenta después de cumplir las necesidades de retención e investigación: borrar primero puede destruir la evidencia y la pista de auditoría que podrías necesitar. La misma disciplina aplica a las identidades no humanas: cuentas de servicio, claves API e identidades de máquina también necesitan propietarios, rotación y vencimiento, y una cuenta de servicio compartida con una contraseña que nadie ha cambiado desde la instalación es una huérfana esperando ser encontrada. Las revisiones periódicas de acceso cierran el ciclo: los gerentes recertifican lo que su gente posee, y todo lo no reclamado o injustificado se retira. Una revisión que aprueba todo sin mirar no es un control; es papeleo."
        ],
        "heading": "Objetivos 5.5 + 5.2 — La identidad es un ciclo de vida, y se rompe en el medio"
      },
      {
        "body": [
          "Nombra el factor decisivo y el modelo se nombra solo. Si el propietario del recurso decide quién puede acceder a sus datos, eso es control de acceso discrecional (discretionary access control, DAC): flexible, común y tan bueno como el juicio de los propietarios. Si una autoridad central asigna etiquetas y habilitaciones y el sistema las impone sin importar los deseos del propietario, eso es control de acceso obligatorio (mandatory access control, MAC): rígido por diseño, en casa donde la clasificación importa. Si los permisos se adjuntan a las funciones laborales y las personas los heredan al ocupar un rol, eso es control de acceso basado en roles (role-based access control, RBAC), el caballo de batalla del aprovisionamiento empresarial. Si la decisión sopesa atributos del sujeto, del recurso y del entorno —departamento, salud del dispositivo, ubicación, hora, valor de la transacción—, eso es control de acceso basado en atributos (attribute-based access control, ABAC), el más expresivo y el más difícil de mantener comprensible. El control basado en reglas aplica reglas fijadas por la autoridad (permitir esta red, denegar esta hora); el control basado en riesgo ajusta el requisito al riesgo del momento, reforzando la autenticación cuando el contexto se ve mal.",
          "Dos refinamientos separan aprobar de casi aprobar. Primero, la separación de funciones es una propiedad de autorización, no una cortesía de personal: la persona que puede crear un proveedor no debe ser la que puede pagar a ese proveedor, y los sistemas de aprovisionamiento deberían rechazar las combinaciones tóxicas en vez de confiar en que las revisiones las atrapen después. Segundo, el privilegio permanente es el enemigo: la elevación justo a tiempo concede derechos de administrador para una tarea y ventana acotadas, y luego los retira, de modo que una cuenta común robada no es un dominio robado. El privilegio mínimo, la necesidad de saber y las interfaces restringidas —menús y vistas que simplemente nunca ofrecen la acción peligrosa— son el mismo instinto en capas distintas: hacer lo incorrecto imposible o temporal, no meramente prohibido."
        ],
        "heading": "Objetivo 5.4 — Los modelos de acceso resuelven problemas distintos"
      },
      {
        "body": [
          "La identificación afirma, la autenticación prueba, la autorización permite, la rendición de cuentas atribuye; y la rendición de cuentas se derrumba en el momento en que las cuentas se comparten, porque un registro que dice «admin lo hizo» no acusa a nadie. La verificación de identidad va antes que todo: qué tan fuerte verificaste quién es alguien al inscribirse pone techo a cuánto puede significar cualquier inicio de sesión posterior, razón por la cual la recuperación de cuenta —el restablecimiento en la mesa de ayuda, el enlace enviado por correo— debe ser al menos tan fuerte como la autenticación que reemplaza. Los atacantes lo saben; una llamada telefónica convincente a una mesa de ayuda ha derrotado más MFA que cualquier criptoanálisis.",
          "Juzga los factores por el ataque del escenario. Las contraseñas fallan ante la reutilización, el phishing y las adivinanzas; la guía moderna (NIST SP 800-63B) favorece por tanto la longitud, el filtrado contra contraseñas conocidas como filtradas y el cambio ante evidencia de compromisión en vez de según un calendario. Los códigos SMS añaden un factor pero viajan por un canal que puede sufrir intercambio de SIM e interceptación, así que son el segundo factor más débil. Las aprobaciones push fallan ante la fatiga —aprueba suficientes avisos a las 2 a. m. y uno se toca— salvo que se muestre coincidencia de número o contexto. Los autenticadores resistentes al phishing (llaves de seguridad FIDO2 y llaves de acceso) ligan la respuesta al origen del sitio real, de modo que una página imitadora no recibe nada reutilizable; esa propiedad, no la conveniencia, es por qué el examen los prefiere cuando el phishing es la amenaza. La biometría intercambia falsos rechazos por falsas aceptaciones, y para una puerta que protege activos ajustas hacia rechazar impostores aun al costo de incomodar al personal.",
          "Detrás del inicio de sesión están los sistemas. Kerberos da inicio de sesión único basado en tickets dentro de un reino, con el centro de distribución de claves (Key Distribution Center, KDC) como tercero confiable y punto único de falla; también necesita relojes sincronizados, y sus tickets pueden robarse y reutilizarse (pass-the-ticket) o falsificarse por completo si cae la clave de la cuenta que concede tickets (un ticket dorado, golden ticket). LDAP es el protocolo de directorio que guarda y consulta identidades: es una guía telefónica con una operación de enlace, no un sistema de autenticación por sí solo. Para dispositivos de red, RADIUS centraliza autenticación, autorización y registro para el acceso a la red, mientras que TACACS+ separa las tres y cifra toda la carga útil, razón por la cual encaja en la administración de dispositivos, donde importa la autorización por comando."
        ],
        "heading": "Objetivos 5.2 + 5.6 — La fuerza de autenticación depende del factor, no del conteo"
      },
      {
        "body": [
          "La federación permite que una organización confíe en identidades afirmadas por el proveedor de identidad de otra, de modo que los usuarios se autentican una vez, en casa, y llegan a servicios asociados sin una segunda contraseña. Los protocolos se dividen por tarea. SAML lleva afirmaciones XML firmadas, establecidas desde hace tiempo en el inicio de sesión único empresarial. OpenID Connect (OIDC) es una capa de identidad sobre OAuth 2.0 y responde «¿quién es este usuario?» con un token de identidad (ID token). OAuth 2.0 mismo responde una pregunta distinta —«¿puede esta aplicación actuar en nombre del usuario, y cuánto?»— con tokens de acceso con alcance; es delegación de autorización, no autenticación, y tratar un token de acceso como prueba de identidad es un error de diseño clásico que el examen adora.",
          "La confianza prestada debe estar acotada. La parte que confía valida la firma, el emisor, la audiencia y el vencimiento de la afirmación: sáltate la verificación de audiencia y un token emitido para un servicio abre otro. Las sesiones después de la federación siguen siendo sesiones: necesitan vencimientos, identificadores seguros e impredecibles, reautenticación para acciones sensibles e invalidación al cerrar sesión y al cambiar la contraseña, o el inicio fuerte protege una cookie débil y robable. Y la federación concentra el riesgo exactamente como concentra la conveniencia: compromete el proveedor de identidad y cada servicio que confía cae junto, razón por la cual el proveedor de identidad recibe la protección, el monitoreo y la disciplina de recuperación más fuertes del parque."
        ],
        "heading": "Objetivo 5.3 — La federación es confianza prestada; sabe qué prueba el token"
      },
      {
        "body": [
          "El acceso físico y el lógico son un solo problema en dos capas: una credencial, una esclusa y un bastidor con llave deciden quién puede tocar la máquina; las cuentas, grupos y políticas deciden qué logra tocarla. El acceso remoto amplía ambos: cada VPN, portal y consola en la nube es una puerta que debe exigir la misma prueba que el edificio, ajustada al dispositivo y al contexto, porque la ubicación de red de una solicitud ya casi no prueba nada.",
          "Los ataques a credenciales son industriales, así que la defensa también debe serlo. El credential stuffing reutiliza a gran escala pares usuario–contraseña filtrados, apostando a la reutilización; la pulverización de contraseñas (password spraying) prueba unas pocas contraseñas comunes en muchas cuentas para mantenerse bajo los umbrales de bloqueo; ambos se atenúan con filtrado de contraseñas filtradas, MFA, limitación que vigila entre cuentas en vez de por cuenta, y señales de viaje imposible y de riesgo. El phishing con adversario en el medio (adversary-in-the-middle, AiTM) hace de proxy del inicio real y roba la cookie de sesión después de que la MFA tiene éxito: la lección es que la MFA protege el evento de inicio, mientras que la ligadura del token, las sesiones cortas y los factores resistentes al phishing protegen lo que sigue. El pass-the-hash reutiliza un hash de contraseña robado donde el protocolo lo acepta como prueba, razón por la cual importan las contraseñas únicas de administrador local y la administración por niveles: la compromisión de una estación de trabajo no debe ser la llave de cada servidor. En cada caso, la respuesta gerencial superpone prevención, detección y una ruta de recuperación que no devuelve la cuenta al atacante."
        ],
        "heading": "Objetivo 5.1 — El control de acceso se encuentra con el atacante"
      },
      {
        "body": [
          "Ciclo de vida: RR. HH. (o la fuente autoritativa) impulsa ingreso–traslado–salida; acceso de nacimiento pequeño y automático, el resto aprobado por el propietario; desactivar y revocar sesiones antes de borrar; las revisiones retiran acumulación, huérfanas e inactivas; las cuentas de servicio tienen propietarios, rotación y vencimiento. Modelos: DAC decide el propietario, MAC deciden las etiquetas, RBAC decide la función, ABAC deciden atributos y contexto, el basado en riesgo refuerza con el riesgo; la separación de funciones rechaza combinaciones tóxicas; el justo a tiempo mata el privilegio permanente. Autenticación: recuperación no más débil que el inicio; longitud y filtrado de filtraciones sobre rotación forzada; SMS el segundo factor más débil, push necesita coincidencia de número, FIDO2/llaves de acceso resisten el phishing; Kerberos necesita tiempo sincronizado y un KDC protegido; RADIUS para acceso a la red, TACACS+ para administración de dispositivos. Federación: afirmaciones SAML, OIDC prueba quién, OAuth delega cuánto: nunca confundas los dos últimos; valida firma, emisor, audiencia, vencimiento; protege el proveedor de identidad como las llaves de cada edificio. Ataques: el stuffing apuesta a la reutilización, el spraying esquiva el bloqueo, AiTM roba la sesión tras la MFA, pass-the-hash/ticket reutiliza la prueba: superpón MFA, filtrado, limitación, sesiones cortas y ligadas y administración por niveles.",
          "Escenario de laboratorio escrito: un grupo hospitalario tiene 400 cuentas inactivas, enfermeras trasladadas de sala que conservan el acceso a la sala anterior, una cuenta de servicio compartida que opera el archivo de imágenes con una contraseña de cinco años, restablecimientos en la mesa de ayuda concedidos solo con el número de empleado y un nuevo portal de pacientes federado al proveedor de identidad del personal. Decide, en orden, qué desactivas hoy, qué automatización del ciclo de vida construyes este trimestre, cómo separas la confianza de pacientes y personal y qué escribes en la política para cuentas de servicio y restablecimientos; luego defiende cada elección por número de objetivo."
        ],
        "heading": "Esencial del examen — resumen de alto rendimiento"
      }
    ],
    "overview": [
      "Objetivos cubiertos (esquema de ISC2, vigente desde el 15 de abril de 2024): 5.1 acceso a los activos; 5.2 identificación y autenticación; 5.3 federación; 5.4 mecanismos de autorización; 5.5 ciclo de vida de aprovisionamiento de identidades y accesos; 5.6 sistemas de autenticación.",
      "Esta lección en profundidad supone adquirido el núcleo del dominio 5 y va adonde una sola lección no puede: la maquinaria de ingreso–traslado–salida (joiner–mover–leaver), qué modelo de acceso encaja en un escenario, qué prueba un token y cómo se roban realmente las credenciales. Cómo usar esta lección: lee para las decisiones, no para las definiciones. Cada sección termina en una elección que un gerente de seguridad debe defender: quién es la fuente autoritativa de una identidad, qué pasa la hora en que alguien se va, qué propiedad de modelo prueba el escenario y qué ataque sobrevive o no tu factor elegido."
    ]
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
  'cissp-d6b': {
    "cheatSheet": [
      [
        "Objetivos",
        "6.1 estrategia, 6.2 pruebas de controles, 6.3 datos de procesos, 6.4 reporte, 6.5 auditorías"
      ],
      [
        "Regla de alcance",
        "Sigue el riesgo y el flujo de datos; la fragilidad solo cambia el método"
      ],
      [
        "Diseño contra operación",
        "La política prueba intención; las transacciones muestreadas prueban operación"
      ],
      [
        "Evaluar / penetrar / equipo rojo",
        "Encontrar / explotar / probar detección y respuesta"
      ],
      [
        "Escaneo con credenciales",
        "Lee la verdad de parches y configuración que una vista externa pierde"
      ],
      [
        "Trampa de cobertura",
        "Líneas ejecutadas, no afirmaciones, interfaces ni casos de abuso"
      ],
      [
        "Evidencia de registros",
        "Central, protegida, sincronizada, retenida por necesidad"
      ],
      [
        "KPI contra KRI",
        "Desempeño pasado contra advertencia temprana de riesgo"
      ],
      [
        "Disciplina de excepción",
        "Propietario, vencimiento, controles compensatorios, fecha de revisión"
      ],
      [
        "Regla de cierre",
        "Volver a probar antes de cerrar; el estado del ticket es una afirmación"
      ],
      [
        "SOC 2 I contra II",
        "Diseño en un momento contra operación en un periodo"
      ],
      [
        "Muestra de auditoría",
        "Población independiente, elegida por el auditor, las fallas amplían"
      ]
    ],
    "examples": [
      {
        "code": "Evidencia                Prueba                  No prueba\n-----------------------  ----------------------  ------------------------\nPolítica aprobada        Intención de diseño     Que el control operó\nEntrevista con propietario Creencia y conciencia Que algo sucedió\nUna ejecución observada  Capacidad hoy           Operación todo el año\nTransacciones muestreadas Operación en el periodo Que cada caso fue limpio\nSOC 2 Tipo I             Diseño en un momento    Eficacia en el tiempo\nSOC 2 Tipo II            Operación en el periodo Sistemas fuera de alcance\nRespaldos en verde       Datos escritos          Restauración según RTO/RPO\nHallazgo del escáner     Una verificación coincidió Explotable aquí, ahora",
        "explanation": "Empareja la evidencia con la afirmación. La mayoría de las fallas de evaluación son errores de categoría: evidencia de diseño ofrecida para afirmaciones de operación.",
        "title": "¿Qué prueba realmente esta evidencia?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-115, guía técnica de pruebas de seguridad de la información",
        "url": "https://csrc.nist.gov/pubs/sp/800/115/final"
      },
      {
        "title": "NIST SP 800-53A, evaluación de controles de seguridad y privacidad",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final"
      },
      {
        "title": "Informes SOC 2 de AICPA",
        "url": "https://www.aicpa-cima.com/topic/audit-and-assurance/audit-and-assurance-greater-than-soc-2"
      }
    ],
    "learn": [
      {
        "body": [
          "La evaluación falla antes de empezar cuando el alcance se dibuja alrededor de la conveniencia en vez del riesgo. Parte de los activos y flujos de datos cuya compromisión dolería, las amenazas que plausiblemente los alcanzan y los controles en los que piensas apoyarte; luego elige métodos que prueben esos controles. Una prueba de penetración de la capa web que exime la base de datos detrás de ella, un escaneo que excluye el concentrador VPN frágil por el que el personal se autentica a diario, una auditoría de un producto de proveedor que no operas: cada uno fabrica garantía definiendo la parte difícil fuera del alcance. La fragilidad cambia el método —revisión de configuración, análisis pasivo, avisos del proveedor, una instancia de prueba—, nunca la honestidad del alcance.",
          "La estrategia también significa cadencia y disparadores. La evaluación continua y la periódica responden preguntas distintas: el escaneo de vulnerabilidades y la simulación de brecha y ataque (breach-and-attack simulation, BAS) vigilan la deriva entre eventos, mientras que las pruebas de penetración, las auditorías y las pruebas de restauración prueban profundidad en un momento dado. Reevalúa ante el cambio —sistema nuevo, datos nuevos, proveedor nuevo, incidente mayor—, no solo según el calendario. Y la autorización es parte de la estrategia, no papeleo posterior: alcance escrito, reglas de compromiso, un propietario que realmente pueda consentir por cada sistema tocado y una ruta de detención y notificación cuando las pruebas encuentran algo fuera de la cerca. El examen trata las pruebas no autorizadas como acceso no autorizado, por buena que sea la intención."
        ],
        "heading": "Objetivo 6.1 — Estrategia primero: ¿qué intentamos probar?"
      },
      {
        "body": [
          "Cada afirmación sobre un control tiene dos mitades: fue bien diseñado y operó. Las políticas, los diagramas y una sola ejecución observada prueban la primera; solo la evidencia a lo largo del tiempo prueba la segunda. Por eso muestrear transacciones reales —salidas rastreadas desde registros de RR. HH. hasta fechas de desactivación, cambios rastreados desde el ticket hasta el despliegue, reembolsos rastreados hasta dos aprobadores distintos— supera a las entrevistas y los recorridos. La indagación te dice qué cree la gente; la inspección te dice qué se pretendía; la observación te dice qué pasó mientras mirabas; la reejecución y el muestreo te dicen qué pasa realmente. Elige el método que coincide con la afirmación y sospecha de cualquier evaluación construida por completo con los dos más débiles.",
          "La caja de herramientas técnica se divide igual. La evaluación de vulnerabilidades encuentra y clasifica; las pruebas de penetración explotan para probar impacto; el equipo rojo (red team) persigue un objetivo sigilosamente para probar detección y respuesta de extremo a extremo; la simulación de brecha y ataque emula con seguridad técnicas conocidas de forma continua para atrapar la deriva de controles. Los escaneos con credenciales ven niveles de parches y configuración local que una vista externa no puede; los escaneos no autenticados ven lo que ve un extraño: necesitas ambas vistas y no confundirlas. Las pruebas de software tienen sus propias trampas: la cobertura de código cuenta líneas ejecutadas, no afirmaciones hechas ni interfaces ejercitadas; el fuzzing prueba que la entrada mal formada no tumba el analizador, no que la lógica de autorización sea correcta; los casos de mal uso prueban cómo se abusa de las funciones, lo que los casos de uso nunca preguntan. En cada caso, valida antes de actuar: un hallazgo del escáner y una negación del proveedor son ambos afirmaciones hasta que alguien verifica la compilación real, la retroportación y la configuración."
        ],
        "heading": "Objetivo 6.2 — Pruebas de controles: el diseño no es la operación"
      },
      {
        "body": [
          "Los datos de procesos de seguridad son la materia prima de cada afirmación posterior, así que su integridad es un control en sí. Los registros pertenecen a un almacén central, de acceso restringido, evidente ante manipulación, con relojes sincronizados y retención fijada por necesidades de detección, investigación y legales; no en cada servidor, sobrescritos en siete días, revisados por los administradores cuyas acciones registran. La separación de funciones aplica a la evidencia: las personas no deben ser las únicas revisoras de su propia actividad privilegiada. La misma disciplina cubre datos de gestión de cuentas, registros de capacitación y verificación de respaldos: recogidos de una fuente independiente, retenidos el tiempo suficiente para importar y protegidos de las personas a las que podrían incriminar.",
          "Las métricas convierten esos datos en gobernanza, y las métricas pueden mentir por definición. Un promedio de tiempo de detección que excluye casos reclasificados como eventos, una tasa de parcheo que retira activos no parcheables del denominador, una tasa de finalización de capacitación presentada como reducción de riesgo: cada una es una definición elegida para halagar. Las métricas honestas declaran su población, emparejan actividad con resultado (tasa de clics y tasa de reporte, no solo finalización), separan indicadores de desempeño que reportan el pasado de indicadores de riesgo que advierten temprano y sobreviven una muestra independiente de sus clasificaciones. Cuando se descubre que una métrica excluye los casos malos, el movimiento gerencial es corregir la definición, reexpresar la tendencia y decirlo a la gobernanza: la comparabilidad con una historia engañosa vale menos que una imagen verdadera."
        ],
        "heading": "Objetivo 6.3 — Datos de procesos: registros, métricas y la pista de evidencia"
      },
      {
        "body": [
          "Los hallazgos se convierten en decisiones de riesgo mediante el análisis: explotabilidad en tu entorno, impacto de negocio del activo, controles compensatorios ya presentes y ventana de exposición. Las puntuaciones brutas de severidad no pueden hacer esto por ti: una falla crítica en un sistema de laboratorio aislado y la misma falla en la pasarela de pagos son riesgos distintos con la misma etiqueta. Prioriza por riesgo, asigna un propietario nombrado y una fecha, y donde una corrección debe esperar, gobierna la espera: una excepción limitada en el tiempo con controles compensatorios, monitoreo y fecha de revisión, aceptada por el propietario del riesgo; nunca un ticket silencioso, una verificación suprimida o una etiqueta de falso positivo aplicada por conveniencia.",
          "El reporte es en capas porque las audiencias deciden cosas distintas. Los ejecutivos reciben riesgo de negocio, tendencia y la decisión de financiamiento o aceptación requerida, en lenguaje claro; los ingenieros reciben pasos de reproducción, versiones afectadas y guía de corrección; los auditores reciben alcance, método, muestra y evidencia. Una evaluación, tres profundidades, ninguna contradicción. Luego cierra el ciclo: remediación afirmada no es remediación probada. Vuelve a probar el hallazgo —reescaneo dirigido, verificación del probador, simulacro de restauración— porque las correcciones fallan, las correcciones parciales aprueban tickets y los cambios introducen fallas nuevas. Un programa de evaluación cuyos hallazgos nunca se vuelven a probar es un buzón de sugerencias con un escáner adjunto."
        ],
        "heading": "Objetivo 6.4 — Analizar, reportar, remediar, volver a probar"
      },
      {
        "body": [
          "Una auditoría vende una cosa: garantía objetiva. La auditoría interna la provee desde dentro, y su línea de reporte decide si puede: reportar al comité de auditoría o a la junta preserva la independencia; reportar al CIO cuyos sistemas se auditan invita hallazgos suavizados. Las auditorías externas y de terceros añaden independencia al costo del contexto, razón por la cual el alcance, el periodo y los criterios deben leerse antes que la opinión: un informe SOC 2 Tipo I describe el diseño de controles en un momento dado, el Tipo II prueba la eficacia operativa durante meses, SOC 1 aborda controles de reporte financiero, y ninguno cubre sistemas fuera del alcance declarado ni responsabilidades que el informe te devuelve como controles complementarios de la entidad usuaria.",
          "La disciplina de muestreo es donde las auditorías se ganan y se pierden. La población debe venir de una fuente independiente —terminaciones de RR. HH., el registro completo de cambios, el inventario completo de activos— y el auditor selecciona la muestra, porque la evidencia elegida por el equipo auditado prueba curaduría, no control. Las fallas de muestra son hallazgos, no ruido: tres desaprovisionamientos tardíos en veinticinco salidas significa que el control opera aproximadamente al ochenta y ocho por ciento, y la respuesta correcta es una muestra más grande, una calificación honesta de deficiencia y reparación de causa raíz; nunca una muestra nueva sorteada hasta que una apruebe. La revisión gerencial cierra el circuito solo cuando registra decisiones, propietarios y plazos y les da seguimiento; métricas presentadas trimestralmente sin acción asentada en actas es teatro, no gobernanza."
        ],
        "heading": "Objetivo 6.5 — Auditorías: la independencia es el producto"
      },
      {
        "body": [
          "Estrategia: el alcance sigue el riesgo y el flujo de datos; la fragilidad cambia el método, no el alcance; reevaluar ante el cambio; autorización escrita y reglas de compromiso antes de cualquier prueba. Pruebas: el diseño no es la operación: muestrea transacciones a lo largo del tiempo; la evaluación encuentra, la prueba de penetración explota, el equipo rojo prueba detección y respuesta, BAS vigila la deriva; los escaneos con credenciales ven la verdad local, los externos ven la vista del extraño; la cobertura no es corrección, el fuzzing no es lógica. Datos de procesos: registros centrales, protegidos, sincronizados en el tiempo; nadie revisa solo su propia actividad; las métricas declaran su población y emparejan actividad con resultado; KPI reporta el pasado, KRI advierte temprano. Reporte: priorizar por riesgo, no por severidad bruta; las excepciones son limitadas en el tiempo con controles compensatorios y un propietario; reportes en capas para ejecutivos, ingenieros, auditores; volver a probar antes de cerrar. Auditorías: la independencia es el producto: la auditoría interna reporta al lado de la junta; Tipo I es diseño, Tipo II es operación; población independiente, muestra elegida por el auditor; las fallas de muestra amplían la mirada.",
          "Escenario de laboratorio escrito: una empresa de pagos tiene paneles de respaldo en verde sin prueba de restauración, una prueba de penetración con alcance que evita su base de datos de pagos, hallazgos de escaneo cerrados por dicho del proveedor, métricas de detección que excluyen brechas reclasificadas y auditoría interna reportando al CIO. Decide qué pruebas primero, qué redefines en alcance, qué métrica reexpresas a la junta y qué cambio de línea de reporte propones; luego defiende cada elección por número de objetivo."
        ],
        "heading": "Esencial del examen — resumen de alto rendimiento"
      }
    ],
    "overview": [
      "Objetivos cubiertos (esquema de ISC2, vigente desde el 15 de abril de 2024): 6.1 estrategias de evaluación y pruebas; 6.2 pruebas de controles de seguridad; 6.3 datos de procesos de seguridad; 6.4 análisis y reporte de hallazgos; 6.5 auditorías internas y de terceros.",
      "Esta lección en profundidad supone adquirido el núcleo del dominio 6 y plantea la pregunta gerencial detrás de cada técnica: ¿qué evidencia haría verdadera esta afirmación? Un escaneo, una prueba, una auditoría y una métrica no son intercambiables: cada uno prueba algo distinto, ante una audiencia distinta, con una vida útil distinta. Lee para la elección que debes defender: alcance, método, muestra, independencia y qué pasa después de que llega el informe."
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

  'cissp-d7b': {
    "cheatSheet": [
      [
        "Objetivos",
        "7.1 investigaciones a 7.15 seguridad del personal (15 objetivos)"
      ],
      [
        "Orden de volatilidad",
        "Registros, memoria, estado de red, disco, registros remotos"
      ],
      [
        "Cadena de custodia",
        "Quién tuvo la evidencia, cuándo, con hash en cada paso"
      ],
      [
        "Regla de registros",
        "Centrales, protegidos, retenidos más allá del tiempo de detección"
      ],
      [
        "UEBA y salida",
        "Atrapa abuso que parece autorizado y datos que salen"
      ],
      [
        "Separación de funciones",
        "Nadie solicita, aprueba y ejecuta en solitario"
      ],
      [
        "Orden de incidentes",
        "Detectar, contener, mitigar, reportar, recuperar, remediar, aprender"
      ],
      [
        "Honeypot",
        "Sin usuarios legítimos: todo contacto es señal; incitación"
      ],
      [
        "Excepción de parche",
        "Controles compensatorios, responsable, vencimiento: nunca en silencio"
      ],
      [
        "Cambio de emergencia",
        "Acelerado y documentado, nunca omitido"
      ],
      [
        "Regla de copias",
        "Copias inmutables o fuera de línea, restauración probada, fuera del sitio"
      ],
      [
        "Personas primero",
        "Evacuar primero; las puertas de escape fallan de forma segura"
      ]
    ],
    "examples": [
      {
        "code": "Hallazgo                         Objetivo  Evidencia de que opera\n-------------------------------  --------  ------------------------------\nRegistros perdidos antes de ver  7.2       Retención central tras detección\nCuenta administradora compartida 7.4       Uso privilegiado en bóveda, grabado\nCintas en una furgoneta abierta  7.5       Medios cifrados, registros de custodia\nRestaurar antes de contener      7.6       Línea de tiempo, contención primero\nParche crítico omitido en silencio 7.8     Responsable, control compensatorio, vencimiento\nArreglo urgente, sin cambio      7.9       Aprobación acelerada, documentada después\nCopias nunca restauradas         7.10      Resultados cronometrados de restauración\nColarse en el centro de datos   7.14      Puertas entrelazadas, registros de entrada",
        "explanation": "Cada hallazgo operativo se remonta a un objetivo con nombre. Corrige el proceso detrás de él y exige evidencia de operación, no una limpieza única.",
        "title": "¿Qué objetivo, y qué prueba que el control opera?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-61 Rev. 3, recomendaciones de respuesta a incidentes",
        "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final"
      },
      {
        "title": "NIST SP 800-34 Rev. 1, guía de planificación de contingencias",
        "url": "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      },
      {
        "title": "MITRE ATT&CK",
        "url": "https://attack.mitre.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "Las investigaciones son de cuatro tipos — administrativas, penales, civiles y regulatorias — y el tipo decide la carga de la prueba, la autoridad para registrar y quién debe participar antes de que nadie toque un teclado. Los casos penales exigen prueba más allá de duda razonable, los civiles una preponderancia de la evidencia, y una indagación interna que pisotea la evidencia puede destruir una acusación que el negocio luego quiera. Por eso el área legal participa temprano, la evidencia se recoge en orden de volatilidad (registros y caché, memoria, estado de red y procesos en ejecución, disco, luego registros remotos y archivos), las imágenes forenses reciben hash al adquirirlas y verificarlas, y cada entrega queda anotada en una cadena de custodia. Los artefactos difieren según la fuente — computadora, red y dispositivo móvil dejan rastros distintos — y el informe documenta qué se encontró, cómo, y qué no prueba. La provocación (entrapment) induce un delito y es ilegal; la incitación (enticement) atrae a alguien ya decidido y es legal, por lo que un honeypot bien gestionado es un control y un empleado provocado es una responsabilidad.",
          "El registro y el monitoreo son los sentidos que hacen posibles las investigaciones y la detección. Un SIEM correlaciona eventos relacionados entre fuentes en una sola alerta con sentido; la detección y prevención de intrusiones vigilan tráfico y hosts; el monitoreo continuo supone que el entorno cambia a diario; el monitoreo de salida vigila los datos que salen mediante DLP, registros de proxy y NetFlow; las fuentes de inteligencia de amenazas y la caza de amenazas buscan lo que las firmas aún no han nombrado; y el análisis de comportamiento de usuarios y entidades (UEBA) establece una línea base de la conducta normal para que credenciales válidas comportándose de forma anormal sigan generando alerta. La gestión de registros es la base poco glamurosa: centralizada fuera del host, con acceso restringido, resistente a manipulación, con relojes sincronizados, retenida más tiempo que tu tiempo realista de detección, y sin contener nunca contraseñas ni secretos, porque un almacén de registros lleno de credenciales es en sí mismo la brecha. Registros locales sobrescritos en siete días, en máquinas que controla un atacante, no son evidencia; son una cuenta atrás."
        ],
        "heading": "Objetivos 7.1–7.2 — Investigaciones, registro y monitoreo: ver con claridad, probarlo después"
      },
      {
        "body": [
          "La gestión de configuración mantiene el parque en un estado conocido: aprovisionamiento desde líneas base aprobadas, automatización para que las construcciones se repitan idénticas, y detección de deriva que responde qué ajuste cambió, cuándo y bajo qué registro de cambio. Los conceptos de operaciones fundamentales gobiernan a las personas que lo ejecutan. El menor privilegio y la necesidad de saber limitan lo que cualquier cuenta puede alcanzar; la separación de funciones asegura que ninguna persona solicite, apruebe y ejecute sola una acción sensible; la gestión de cuentas privilegiadas guarda en bóveda, rota y registra el acceso administrativo en vez de compartirlo; la rotación de puestos y las vacaciones obligatorias rompen el encubrimiento que necesita el fraude; y los acuerdos de nivel de servicio declaran qué deben las operaciones al negocio, de forma medible. La trampa gerencial es tratar todo esto como burocracia: cada elemento existe porque un fallo específico y repetido — el administrador solitario, la contraseña raíz compartida, el empleado que nunca toma vacaciones — seguía costando dinero a las organizaciones.",
          "La protección de recursos aplica la misma disciplina a los medios y activos físicos. La gestión de medios inventaría cintas, discos y medios extraíbles, los marca según su clasificación, controla quién puede manipularlos, los cifra en tránsito y almacenamiento, y los destruye o sanea de forma verificable al final de su vida. Las técnicas de protección de medios van en capas: transporte con llave, entornos de almacenamiento controlados, procedimientos de manipulación en los que el personal está realmente capacitado, y registros de custodia que sobreviven una auditoría. El patrón del examen es constante: un control que depende de que todos recuerden, siempre, sin inventario ni verificación, no es un control. Si las cintas de copia viajan en una furgoneta sin llave, el cifrado del servidor del que salieron es decoración."
        ],
        "heading": "Objetivos 7.3–7.5 — Configuración, operaciones fundamentales, protección de recursos: el día a día controlado"
      },
      {
        "body": [
          "La gestión de incidentes recorre detección, respuesta, mitigación, reporte, recuperación, remediación y lecciones aprendidas, en ese orden, y el orden es la lección. La respuesta empieza con la contención: detén la propagación antes de restaurar nada, porque recuperar en una red no contenida reinfecta la recuperación. La mitigación reduce el impacto mientras se aborda la causa; el reporte cumple los deberes legales, regulatorios y contractuales de notificación en sus plazos, no en los del equipo; la recuperación devuelve el servicio; la remediación elimina la causa raíz; y las lecciones aprendidas cambian controles, capacitación o arquitectura para que el mismo incidente no pueda repetirse de la misma forma. Cerrar el ticket al restaurar, con la causa aún en producción, es el fallo que penaliza el examen. Los roles, la autoridad para declarar y los caminos de comunicación se nombran de antemano, porque un incidente es el peor momento posible para negociar quién manda.",
          "Las medidas detectivas y preventivas son las defensas permanentes que esos incidentes ponen a prueba. Los firewalls — de red, de próxima generación y de aplicaciones web — aplican qué puede pasar e inspeccionan lo que realmente pueden ver; un IDS detecta, un IPS previene, y ambos están ciegos donde el tráfico va cifrado más allá de su ubicación. Las listas de permitidos autorizan solo aplicaciones o destinos aprobados, las listas de denegados bloquean lo malo conocido, y elegir entre ambas es declarar qué error prefieres. El sandboxing detona contenido no confiable lejos de producción, los honeypots y honeynets convierten direcciones sin uso en señal pura, el antimalware es una capa y no la estrategia, los servicios de seguridad de terceros amplían la cobertura sin transferir la responsabilidad, y las herramientas de aprendizaje automático encuentran patrones a escala necesitando aún ajuste, responsable y un humano que responda por sus alertas. Cada medida necesita un responsable y una métrica, o decae en decoración que reporta en verde."
        ],
        "heading": "Objetivos 7.6–7.7 — Gestión de incidentes y medidas defensivas: el mal día, ensayado"
      },
      {
        "body": [
          "La gestión de parches y vulnerabilidades empieza por saber qué ejecutas: un inventario de activos y software, escaneo e ingreso de vulnerabilidades, luego priorización por explotabilidad y exposición más que solo por puntuación de severidad: una falla expuesta a internet con exploit público supera a una puntuación mayor tras tres capas. Los parches se evalúan, se prueban proporcionalmente, se aprueban, se despliegan en ventanas de mantenimiento y se verifican después, con métricas que siguen el tiempo de exposición por severidad. Los casos difíciles definen el programa: un parche crítico que rompe una aplicación heredada no se omite en silencio; recibe una solución alternativa, controles compensatorios, un responsable con nombre y una fecha de vencimiento, aceptados formalmente por alguien con autoridad para aceptarlos. Los parches de emergencia siguen aun así un proceso acelerado. Un escáner cuyos hallazgos nadie posee, como una cola de parches que nadie prioriza, produce informes en vez de reducción de riesgo.",
          "La gestión de cambios es la misma disciplina aplicada a toda alteración, no solo a los parches: solicitud, evaluación de impacto y riesgo, pruebas, aprobación por alguien distinto del solicitante, plan de reversión, implementación programada, verificación y documentación y líneas base actualizadas. Los cambios estándar están preaprobados por rutinarios y de bajo riesgo; los cambios normales toman el camino completo; los cambios de emergencia se aceleran, nunca se omiten, con la documentación completada después. El propósito no es el papeleo: es que la mayoría de las caídas son autoinfligidas, y un proceso de cambio controlado es cómo una organización prueba que un cambio fue intencional, probado y reversible. Cuando el examen ofrece un ingeniero desplegando solo a las 2 a. m. sin decirle a nadie, o esperar una semana mientras continúa una caída, la respuesta defendible es el camino de emergencia que existe precisamente para esa noche."
        ],
        "heading": "Objetivos 7.8–7.9 — Parcheo y cambio: movimiento controlado bajo presión"
      },
      {
        "body": [
          "Las estrategias de recuperación se eligen según tolerancias de tiempo y pérdida de datos fijadas por el negocio, no por preferencia de TI. El almacenamiento de copias abarca copias en la nube, en el sitio y fuera del sitio, con copias inmutables o fuera de línea que el ransomware no pueda alcanzar y pruebas de restauración que prueben que las copias funcionan; las copias incrementales restauran despacio, las diferenciales restauran más rápido, y ambas no valen nada sin probar. Los sitios de recuperación intercambian costo por velocidad: los sitios fríos son espacio, los tibios guardan equipo esperando datos, los calientes funcionan espejados y listos, los acuerdos recíprocos toman prestada la capacidad de un socio, y los sitios de procesamiento múltiples con alta disponibilidad, calidad de servicio y tolerancia a fallas mantienen el servicio durante fallas de componentes. Los procesos de recuperación ante desastres gobiernan luego el evento mismo — respuesta, seguridad del personal, comunicaciones, evaluación, restauración, capacitación y concienciación — y las pruebas del DRP suben desde lectura y recorrido guiado, pasando por simulación y pruebas en paralelo, hasta la rara y riesgosa interrupción total. La planificación y los ejercicios de continuidad del negocio amplían la lente más allá de TI: locales alternos, trabajo remoto, falla de proveedores y disponibilidad del personal, porque sistemas restaurados a los que nadie puede llegar no recuperan nada.",
          "La seguridad física y la seguridad del personal cierran el dominio donde empezó: con las personas. Los controles perimetrales — cercas, iluminación, barreras, guardias, vestíbulos de acceso — y los controles internos — cerraduras, mantraps, cámaras, alarmas, gestión de visitantes — se superponen para que colarse detrás de otro, puertas apuntaladas y visitantes sin escolta se prevengan, no solo se registren. La seguridad del personal cubre seguridad en viajes, capacitación de concienciación, gestión de emergencias y procedimientos de coacción, y su regla supera a todo otro objetivo de este dominio: en una emergencia, evacua a las personas primero, las puertas de las rutas de escape fallan de forma segura, y los sistemas, datos y evidencia van segundos. El gerente que encierra al personal con un intruso para proteger una sala de servidores ha reprobado el examen y el trabajo. Las operaciones, de principio a fin, son la disciplina de decidir estas cosas de antemano, ensayarlas y poder probar que funcionan."
        ],
        "heading": "Objetivos 7.10–7.15 — Recuperación, continuidad, seguridad física, personas: sobrevivir la peor semana"
      },
      {
        "body": [
          "Investigaciones: cuatro tipos, la carga de la prueba difiere, legal temprano, orden de volatilidad, imágenes con hash, cadena de custodia, incitación legal y provocación no. Monitoreo: correlación SIEM, registros centrales protegidos retenidos más allá del tiempo de detección, monitoreo de salida, UEBA para abuso que parece autorizado, caza de amenazas para lo aún sin nombre. Control cotidiano: líneas base con detección de deriva, menor privilegio, separación de funciones, acceso privilegiado gestionado, rotación de puestos, medios cifrados y rastreados en tránsito. Incidentes: detectar, responder y contener, mitigar, reportar, recuperar, remediar, lecciones aprendidas; nunca restaurar en una red no contenida, nunca cerrar al restaurar. Defensas: WAF para ataques de aplicación, el IDS detecta y el IPS previene, honeypots como señal pura, sandboxing, listas de permitidos frente a denegados, las herramientas de IA aún necesitan responsables. Parcheo y cambio: priorizar por explotabilidad y exposición, controles compensatorios con responsables y vencimientos, cambio de emergencia acelerado y documentado, nunca omitido. Recuperación: copias inmutables o fuera de línea con restauraciones probadas, sitios fríos/tibios/calientes según la caída tolerada, pruebas del DRP de lectura a interrupción total, la continuidad cubre personas y locales, las capas físicas previenen colarse, y las personas siempre van primero.",
          "Escenario de laboratorio escrito: una firma guarda siete días de registros locales, comparte una cuenta administradora, envía cintas de copia en una furgoneta sin llave, restaura víctimas de ransomware antes de contener la propagación, omite en silencio un parche crítico porque rompe una aplicación heredada, despliega arreglos de emergencia sin registro de cambio, nunca ha probado una restauración, y deja que el personal se cuele en el centro de datos. Clasifica las correcciones por radio de impacto, nombra el objetivo detrás de cada una y di qué evidencia probaría que cada control realmente opera."
        ],
        "heading": "Esenciales del examen — resumen de alto rendimiento"
      },
      {
        heading: "Objetivo 7.13 — Ejercicios de continuidad del negocio",
        body: [
          "La planificación de continuidad pertenece al negocio, y los ejercicios prueban que las personas pueden ejecutarla. Discusiones de mesa recorren decisiones, ejercicios funcionales practican alternativas manuales y comunicaciones, y ejercicios completos ejecutan procesos alternos de verdad. Ensayar solo la conmutación de IT no prueba si nómina, contacto con clientes, notificación regulatoria y coordinación de proveedores funcionan cuando falta el edificio o un sistema clave.",
          "Cada ejercicio necesita objetivos, participantes de unidades del negocio, restricciones realistas, observadores que registren huecos y acciones correctivas seguidas con responsables y fechas. Ejercita las partes incómodas: autoridad de decisión cuando ejecutivos no responden, listas de contacto vencidas y dependencias de un solo proveedor. Un plan de continuidad no probado es una hipótesis.",
        ],
      },
    ],
    "overview": [
      "Objetivos cubiertos (esquema ISC2, vigente desde el 15 de abril de 2024): 7.1 investigaciones; 7.2 registro/monitoreo; 7.3 gestión de configuración; 7.4 operaciones fundamentales; 7.5 protección de recursos; 7.6 gestión de incidentes; 7.7 medidas detectivas/preventivas; 7.8 gestión de parches/vulnerabilidades; 7.9 gestión de cambios; 7.10 estrategias de recuperación; 7.11 procesos de recuperación ante desastres; 7.12 pruebas del DRP; 7.13 continuidad del negocio; 7.14 seguridad física; 7.15 seguridad del personal.",
      "Esta lección en profundidad supone dominado el núcleo del dominio 7 y plantea la pregunta de gestión detrás de cada llamada a las 3 a. m.: cuando algo se rompe, es atacado o se quema, ¿qué evidencia, proceso y camino de recuperación ya existen, decididos en calma, antes de necesitarlos? Las operaciones son donde la política se convierte en capacidad ensayada o queda expuesta como papel. Lee buscando las decisiones que debes defender: cómo las investigaciones preservan opciones, cómo el monitoreo ve abuso que parece autorizado, cómo el cambio y el parcheo se mantienen controlados bajo presión, y cómo la recuperación se prueba en vez de prometerse."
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
  'cissp-d8b': {
    "cheatSheet": [
      [
        "Objetivos",
        "8.1 ciclo de vida, 8.2 ecosistema, 8.3 eficacia, 8.4 adquirido, 8.5 codificación"
      ],
      [
        "Desplazar a la izquierda",
        "Requisitos y diseño, no la semana antes del lanzamiento"
      ],
      [
        "Definición de terminado",
        "Incluye revisión, escaneo y pruebas de seguridad"
      ],
      [
        "SAMM / BSIMM / CMMI",
        "Hoja de ruta / comparación con pares / solo madurez de proceso"
      ],
      [
        "Regla del repositorio",
        "Protección de ramas, revisión independiente, secretos bloqueados"
      ],
      [
        "Identidad del pipeline",
        "CI/CD despliega auditado; nunca credenciales compartidas de portátil"
      ],
      [
        "SBOM",
        "Inventario que convierte el próximo CVE en una consulta"
      ],
      [
        "Escaneo limpio",
        "Prueba lo que la herramienta revisó, nunca que la app es segura"
      ],
      [
        "Regla de registros",
        "Centrales, protegidos, y sin contener nunca secretos"
      ],
      [
        "Software adquirido",
        "Evidencia y términos contractuales; el depósito no es seguridad"
      ],
      [
        "Autorización de API",
        "Comprobar propiedad del objeto en el servidor, cada solicitud"
      ],
      [
        "Código no confiable",
        "Generado, adquirido o actualizado: revisar, escanear, verificar firma"
      ]
    ],
    "examples": [
      {
        "code": "Hallazgo                         Decidido en       Evidencia de que opera\n-------------------------------  ----------------  ------------------------------\nFalla de diseño en cada versión  Requisitos        Modelo de amenazas + criterios\nSecretos en el historial         Confirmación      Empuje bloqueado; claves rotadas\nFalla crítica de biblioteca      Construcción      Entrada SBOM, responsable, plazo\nDespliegue desde portátiles      Lanzamiento       Identidad del pipeline en auditoría\nDatos de producción en pruebas   Entorno           Datos enmascarados verificados\nAPI devuelve cualquier registro  Estándar código   Comprobación de propiedad servidor\nActualización sin firma troyanizada Lanzamiento     Firma verificada antes de instalar\nCódigo de IA fusionado sin revisar Revisión        Mismas puertas que código humano",
        "explanation": "Cada hallazgo se remonta a un punto de decisión del ciclo de vida. Corrige el punto de decisión y exige evidencia de operación, no una limpieza única.",
        "title": "¿Dónde se decidió la seguridad, y qué prueba que se sostuvo?"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-218, marco de desarrollo seguro de software",
        "url": "https://csrc.nist.gov/pubs/sp/800/218/final"
      },
      {
        "title": "OWASP Application Security Verification Standard",
        "url": "https://owasp.org/www-project-application-security-verification-standard/"
      },
      {
        "title": "OWASP SAMM",
        "url": "https://owaspsamm.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada metodología de desarrollo tiene un lugar donde la seguridad entra o se atornilla después. El modelo en cascada toma los requisitos de seguridad y el modelado de amenazas en las fases de requisitos y diseño, con puertas que deben superarse antes de construir. Ágil toma las mismas decisiones en piezas más pequeñas: criterios de aceptación de seguridad dentro de las historias, casos de abuso junto a casos de uso, y una definición de terminado que incluye revisión, escaneo y pruebas, para que ningún sprint esté «terminado» con la seguridad diferida a una fase de endurecimiento que nunca se programa. Los modelos en espiral e iterativos revisitan el riesgo cada ciclo, lo que encaja con sistemas de alto riesgo. La metodología nunca es la excusa: sea cual sea el modelo que elija el negocio, el trabajo del gerente de seguridad es nombrar los puntos de decisión, dotarlos de un equipo de producto integrado que incluya seguridad, y rechazar el patrón donde la primera revisión de seguridad ocurre la semana antes del lanzamiento, cuando solo los arreglos cosméticos aún son asequibles.",
          "Los modelos de madurez convierten ese argumento en un programa. OWASP SAMM da una hoja de ruta abierta y prescriptiva en gobernanza, diseño, implementación, verificación y operaciones; BSIMM describe lo que las firmas reales realmente hacen, así que compara en vez de prescribir; CMMI califica la madurez de proceso de improvisado a optimizado y por sí solo no dice nada sobre código seguro. La operación y el mantenimiento son parte del ciclo de vida, no una ocurrencia tardía: cadencia de parcheo, componentes al final de su vida, gestión de cambios con análisis de impacto y reversión, y desmantelamiento seguro que destruye datos y revoca credenciales. Los entornos de prueba obedecen la misma disciplina: los datos de producción se enmascaran o sintetizan antes de llegar a los desarrolladores, porque una copia de prueba con registros reales de clientes es una brecha de producción esperando una contraseña más débil."
        ],
        "heading": "Objetivo 8.1 — El ciclo de vida: seguridad decidida temprano, o pagada tarde"
      },
      {
        "body": [
          "El software moderno se ensambla, no se escribe: bibliotecas, frameworks, contenedores, herramientas de construcción y asistentes de IA aportan código del que la organización responderá. Los controles guardan por tanto el ecosistema. Los repositorios de código reciben protección de ramas, revisión independiente obligatoria, confirmaciones firmadas donde el riesgo lo justifica, escaneo de secretos que bloquea empujes, y tokens de menor privilegio que vencen. El pipeline CI/CD es infraestructura de producción con poder de producción, así que despliega con su propia identidad auditada — nunca credenciales compartidas de desarrolladores desde portátiles — y cada etapa hace fallar la construcción como una prueba fallida: escaneo de secretos al confirmar, SAST y análisis de composición de software al construir, escaneo de imágenes e infraestructura como código al empaquetar, DAST contra la aplicación en ejecución en preproducción, y un artefacto firmado con procedencia al lanzar. Un SBOM registra qué hay dentro, para que la próxima falla crítica de biblioteca se convierta en una consulta, no en un proyecto de arqueología.",
          "DevSecOps es ese pipeline más retroalimentación: el monitoreo en ejecución, el ingreso de vulnerabilidades y las lecciones de incidentes fluyen de vuelta a los requisitos y prioridades del backlog. Las trampas gerenciales son constantes. Un escáner cuyos hallazgos nadie posee es decoración; da a cada hallazgo un responsable y un plazo por severidad. Fijar dependencias para siempre para evitar roturas intercambia una vulnerabilidad conocida por comodidad. Dejar que el servidor de construcción apruebe su propia salida, o que los desarrolladores aprueben sus propios cambios, elimina la independencia que hace de la revisión una evidencia. Y el código generado por asistentes de IA es entrada no confiable con buenos modales: puede cargar patrones inseguros, fragmentos problemáticos de licencia y dependencias alucinadas, así que pasa la misma revisión, escaneo y pruebas que el código de un recién contratado, porque la responsabilidad por él recae en quien lo fusiona, no en el modelo."
        ],
        "heading": "Objetivo 8.2 — El ecosistema: repositorios, pipelines y cadena de suministro"
      },
      {
        "body": [
          "La evaluación responde una pregunta: ¿el software es realmente seguro, y cómo lo sabríamos? Cada técnica prueba una porción distinta. SAST lee el código fuente y encuentra patrones peligrosos temprano, pero no puede probar la lógica de autorización en ejecución. DAST sondea desde fuera la aplicación en ejecución. IAST la instrumenta desde dentro durante las pruebas. El fuzzing alimenta entrada mal formada a analizadores e interfaces para encontrar caídas y fallas de memoria. La revisión de código — humana, independiente, nunca autoaprobada — atrapa errores de diseño y lógica que las herramientas no pueden ver. Las pruebas de penetración prueban la explotabilidad en contexto. Un escaneo limpio es una afirmación sobre lo que una herramienta buscó, nunca un certificado de que la aplicación es segura; al examen le encanta el gerente que sabe qué evidencia encaja con qué afirmación.",
          "La auditoría, el registro y las métricas cierran el ciclo. Las aplicaciones registran eventos de seguridad — autenticación, fallos de autorización, acciones administrativas — en un almacén central, con acceso restringido y resistente a manipulación, y nunca registran contraseñas, tokens ni datos completos de pago, porque el almacén de registros se convierte entonces en la brecha. El análisis de riesgo de los hallazgos sopesa explotabilidad, exposición e impacto al negocio, y la mitigación se sigue hasta la reprueba, no hasta el cierre del ticket. Las métricas deben resistir la manipulación: la velocidad de cierre por sí sola recompensa arreglos superficiales, así que sigue defectos escapados, tasas de reapertura, tiempo medio de remediación por severidad, y la proporción de lanzamientos que pasan las puertas sin excepción. Un proceso de excepción existe — responsable, vencimiento, controles compensatorios, aceptación formal — porque una puerta sin desvío legítimo será desviada ilegítimamente en el primer plazo."
        ],
        "heading": "Objetivo 8.3 — Eficacia: pruebas que prueban, métricas que dicen la verdad"
      },
      {
        "body": [
          "El software comprado, de código abierto y gestionado llega todo con las prácticas de desarrollo de otro dentro. La evaluación empieza antes de la selección: requisitos de seguridad en el contrato, evidencia del ciclo de vida de desarrollo seguro del proveedor, compromisos de divulgación de vulnerabilidades y parcheo, derecho a auditar o informes SOC 2 vigentes para servicios, términos de manejo de datos y subprocesadores, y cláusulas de salida que devuelvan los datos en forma utilizable. El depósito de código (code escrow) protege la continuidad si un proveedor quiebra; no hace nada por la seguridad del código mientras el proveedor prospera. El software comercial listo para usar no es seguro por ser comercial, y la garantía verbal de un equipo de ventas no es evidencia: el gerente pregunta qué se mostraría a un auditor, y pone precio a la respuesta en la decisión.",
          "El código abierto necesita la misma disciplina con señales distintas: obligaciones de licencia, cantidad y actividad de mantenedores, cadencia de lanzamientos, vulnerabilidades conocidas y qué tan rápido se corrigieron, y si el proyecto es una dependencia que sostiene peso mantenida por un voluntario cansado. El análisis de composición de software y el SBOM mantienen ese inventario vigente tras la adopción, porque la evaluación al comprar decae el día que un mantenedor se va. Los servicios gestionados y SaaS desplazan las operaciones, no la responsabilidad: la organización sigue poseyendo la clasificación, la configuración de acceso, las credenciales de integración y la decisión de qué datos pueden salir. Cuando un proveedor no puede cumplir el requisito, las opciones honestas son controles compensatorios con aceptación formal del riesgo, otro proveedor, o no adoptar; bajar el requisito en silencio es cómo los incidentes de cadena de suministro empiezan."
        ],
        "heading": "Objetivo 8.4 — Software adquirido: heredas el ciclo de vida del proveedor"
      },
      {
        "body": [
          "Las guías de codificación segura existen para que las clases conocidas de fallas se prevengan por construcción, no se redescubran por probadores. Valida la entrada en el servidor contra una lista de permitidos, codifica la salida para su contexto, usa consultas parametrizadas en cada llamada a la base de datos, comprueba la autorización de cada objeto y función en el servidor — la autorización a nivel de objeto rota en API es exactamente no preguntar «¿este llamante posee este registro?» — maneja errores sin filtrar trazas de pila ni secretos, usa bibliotecas criptográficas probadas en vez de inventar esquemas, y gestiona sesiones y tokens como credenciales. Las API añaden validación de esquema, limitación de velocidad, autenticación en cada extremo y versionado que retira versiones viejas y más débiles. Las bases de datos añaden su propia capa: transacciones ACID para integridad, vistas y límites de agregación contra ataques de inferencia que deducen valores protegidos desde consultas permitidas, e instanciación múltiple (polyinstantiation) donde el mismo registro debe existir en niveles de clasificación distintos sin filtrarse entre ellos.",
          "El código malicioso es la misma disciplina vista desde el lado del atacante: los virus se adjuntan, los gusanos se autopropagan, los troyanos se disfrazan, el ransomware cifra para extorsionar, las bombas lógicas esperan un detonante, los rootkits se ocultan, y las puertas traseras evaden. La defensa va en capas: menor privilegio para que el código corra con poco poder, sandboxing para código no confiable, listas de permitidos de aplicaciones, antimalware como una capa y no la estrategia, y artefactos firmados verificados antes de instalar para que un servidor de actualizaciones comprometido no pueda troyanizar la flota. Las funciones de IA y aprendizaje automático amplían la superficie otra vez: los datos de entrenamiento pueden envenenarse, los modelos pueden extraerse o invertirse para filtrar lo que aprendieron, los prompts pueden inyectarse mediante contenido no confiable, y una función de IA sin responsable con nombre no tiene a nadie que responda por nada de eso. El estándar es constante en todo: entrada no confiable, menor privilegio, procedencia verificada, y un responsable con nombre que responda por el resultado."
        ],
        "heading": "Objetivo 8.5 — Codificación segura: estándares, API, bases de datos, código malicioso, IA"
      },
      {
        "body": [
          "Ciclo de vida: requisitos de seguridad y modelado de amenazas en el diseño, criterios de seguridad en la definición de terminado, SAMM prescribe, BSIMM compara, CMMI califica solo el proceso, datos de prueba enmascarados, el desmantelamiento destruye datos y acceso. Ecosistema: protección de ramas y revisión independiente, secretos bloqueados al empujar, el pipeline despliega con su propia identidad auditada, puertas SAST/SCA/DAST que hacen fallar construcciones, SBOM para inventario, código generado revisado como no confiable. Eficacia: cada prueba prueba una porción distinta, los escaneos limpios no certifican nada, registros centrales y sin secretos, las métricas siguen defectos escapados y reaperturas, excepciones con responsable y vencimiento. Software adquirido: términos contractuales y evidencia antes de comprar, el depósito es continuidad no seguridad, salud y licencia del código abierto comprobadas, SaaS desplaza operaciones no responsabilidad. Codificación: validar entrada, codificar salida, parametrizar consultas, autorizar cada objeto, inferencia e instanciación múltiple en bases de datos, actualizaciones firmadas contra construcciones troyanizadas, las funciones de IA necesitan responsables, procedencia y defensas contra inyección.",
          "Escenario de laboratorio escrito: una firma revisa la seguridad solo antes del lanzamiento, despliega desde portátiles con credenciales compartidas, tiene secretos en el historial del repositorio, una biblioteca sin mantenimiento con una falla crítica, datos de producción en el entorno de prueba, una API que devuelve cualquier registro por ID, actualizaciones sin firma, y un asistente de IA cuyo código se fusiona sin revisar. Clasifica las correcciones por radio de impacto, nombra el objetivo detrás de cada una y di qué evidencia probaría que cada control realmente opera."
        ],
        "heading": "Esenciales del examen — resumen de alto rendimiento"
      }
    ],
    "overview": [
      "Objetivos cubiertos (esquema ISC2, vigente desde el 15 de abril de 2024): 8.1 seguridad en el ciclo de vida de desarrollo de software; 8.2 controles de seguridad en ecosistemas de desarrollo; 8.3 evaluar la eficacia de la seguridad del software; 8.4 impacto de seguridad del software adquirido; 8.5 guías y estándares de codificación segura.",
      "Esta lección en profundidad supone dominado el núcleo del dominio 8 y plantea la pregunta de gestión detrás de cada lanzamiento: ¿dónde en la vida de este sistema se decidió la seguridad, y qué evidencia sobrevive de que la decisión se sostuvo? La mayoría de las fallas de aplicaciones no las instalan atacantes; las escribimos, revisamos, fusionamos y enviamos nosotros. Lee buscando las decisiones que debes defender: puertas del ciclo de vida, controles de repositorio y pipeline, pruebas que prueban algo, evaluación de proveedores, y estándares de codificación que sobreviven la presión de los plazos."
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
