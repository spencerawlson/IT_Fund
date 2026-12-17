// Traducción al español de las lecciones CISSP — fuente de autoría únicamente (ver security.es.js).
// Estructura estrictamente paralela a ../cissp.js.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
// Traducción al español de las dos primeras lecciones CISSP
// (cissp-mindset, cissp-d1) — solo entradas, para colocar en
// src/data/catalog/lessons/i18n/cissp.es.js. Estructura estrictamente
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
};
