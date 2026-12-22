// Traducción al español neutro, registro « tú », de los decks CISSP
// (cissp-mindset, cissp-d1 … cissp-d8, cissp-d3b/d4b/d5b/d6b, capstones cissp-cap-d1…d8:
// 23 decks, 294 tarjetas, 5 puzzles) — tercera tanda de contenido de
// tarjetas (2026-12-17), tras los decks gratuitos y Security+; los
// cuatro decks en profundidad (80 tarjetas) añadidos el 2026-12-19. SOLO
// FUENTE DE AUTORÍA: la lee scripts/export-content.mjs vía cardsI18n.js;
// nunca importar desde el código de la aplicación (las respuestas premium
// no deben entrar en el bundle público). Regla del UUID compartido: cada
// traducción recubre el UUID inglés de la misma tarjeta/puzzle (el
// progreso se clavea por UUID), nunca un UUID nuevo ni un rev aumentado.
// Comandos, rutas y acrónimos de examen permanecen en inglés
// (docs/LOCALIZATION-GLOSSARY.md).
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "cissp-mindset": {
    "title": "Piensa como un gerente",
    "summary": "Cómo quieren las preguntas CISSP que razones.",
    "cards": {
      "3678001d-d4f6-42c4-8816-cf904e04f429": {
        "q": "¿Cuál es siempre la primera prioridad en una respuesta CISSP?",
        "a": "La seguridad de las personas",
        "x": "La seguridad de la vida supera a los datos, los sistemas y el dinero, siempre.",
        "wrong": [
          "Proteger los datos",
          "Reducir costos",
          "Atrapar al atacante"
        ]
      },
      "dceb716f-4da5-4226-ac94-079a54331087": {
        "q": "¿Quién es en última instancia responsable (accountable) de la seguridad en una organización?",
        "a": "La alta dirección",
        "x": "La responsabilidad operativa se puede delegar; la rendición de cuentas, no.",
        "wrong": [
          "El CISO en solitario",
          "El equipo de TI",
          "Cada usuario por igual"
        ]
      },
      "5231b8d0-57f6-4c37-aad8-54eaf2c42a78": {
        "q": "¿El punto de vista de qué rol favorecen las respuestas CISSP?",
        "a": "Un asesor de riesgos al servicio del negocio",
        "x": "Elige respuestas que alineen la seguridad con los objetivos del negocio.",
        "wrong": [
          "El ingeniero práctico que repara los sistemas directamente",
          "El atacante que intenta entrar",
          "Solo el auditor, que verifica el cumplimiento después de los hechos"
        ]
      },
      "a49d1cd0-2736-4679-b76c-210ee70c71b9": {
        "q": "¿Qué debe venir antes de elegir cualquier control?",
        "a": "Primero entender el riesgo y los requisitos del negocio, en este contexto",
        "x": "Evalúa y luego trata. La tecnología rara vez es la primera respuesta.",
        "wrong": [
          "Comprar una herramienta antes de evaluar el riesgo",
          "Escribir código para construir una corrección a medida, tal como se indica aquí",
          "Bloquear todo el tráfico hasta que alguien se queje"
        ]
      },
      "157d1736-b264-48c8-9eec-103f9a8668a5": {
        "q": "¿Cuáles son los cuatro cánones del Código de Ética de ISC2, en orden?",
        "a": "Proteger la sociedad; actuar con honor; servir a los mandantes con competencia; hacer avanzar la profesión",
        "x": "Cuando los cánones entran en conflicto, aplícalos en ese orden.",
        "wrong": [
          "Servir primero al empleador; proteger los datos; obedecer la ley; enseñar a otros",
          "Actuar legalmente; servir al empleador; proteger los datos; reportar brechas",
          "Proteger los datos; proteger los sistemas; proteger a los usuarios; protegerte primero — en ese orden exacto"
        ]
      },
      "03700529-3e12-44fb-9783-0eba8ddc3761": {
        "q": "¿Cuál es la diferencia entre cuidado debido (due care) y diligencia debida (due diligence)?",
        "a": "Cuidado debido: actuar como lo haría una persona razonable; diligencia debida: la investigación y las verificaciones detrás de ello",
        "x": "Ayuda memoria: la diligencia debida es saber (investigar, planificar, verificar); el cuidado debido es hacer (actuar responsablemente para proteger los activos). Fallar en el cuidado debido es negligencia.",
        "wrong": [
          "Dos nombres para el mismo deber legal",
          "El cuidado debido es la investigación; la diligencia debida es la acción tomada",
          "La diligencia debida es la multa que se paga tras una brecha"
        ]
      },
      "94f2cee4-e3cf-4c39-ab67-49de3c311c3b": {
        "q": "¿Cuál es el mejor «primer paso» en la mayoría de los escenarios CISSP?",
        "a": "Recopilar hechos y consultar la política antes de actuar",
        "x": "Evita acciones unilaterales drásticas.",
        "wrong": [
          "Apagar todos los sistemas de inmediato, antes de verificar nada",
          "Llamar a la policía antes de recopilar cualquier hecho, como se indica",
          "Despedir al sospechoso en el acto, sin pruebas"
        ]
      },
      "4d67fe9b-5b7d-4430-a005-796b548d2971": {
        "q": "¿Cuánto debe costar como máximo un control?",
        "a": "No más que el valor del activo",
        "x": "La regla habitual del examen: nunca gastes en un control más de lo que vale el activo. Más precisamente, el costo anual del control debería ser menor que la reducción del ALE que aporta.",
        "wrong": [
          "Cualquier cantidad, sin importar el costo para el negocio",
          "El doble del valor del activo, para estar extra seguro",
          "Todo el presupuesto de TI, gastado en este único control"
        ]
      },
      "de9e6435-a5d4-4563-a899-19577c8e1342": {
        "q": "Un atacante supera el cortafuegos con phishing, pero el EDR bloquea la carga útil y las copias de seguridad restauran los datos. ¿Qué principio salvó a la organización?",
        "a": "La defensa en profundidad — múltiples controles en capas, de modo que una falla nunca es fatal",
        "x": "Capas administrativas, técnicas y físicas.",
        "wrong": [
          "Un solo cortafuegos perimetral fuerte",
          "Cifrar los datos en todas partes como control principal — si los datos están cifrados en reposo y en tránsito, un solo control basta para detener cualquier ataque",
          "Ocultar los sistemas para que los atacantes no puedan encontrarlos"
        ]
      },
      "5a3abfa6-bdc1-4209-bbd2-1ba59b90ba63": {
        "q": "¿Qué formato de examen usa el CISSP en inglés (2026)?",
        "a": "CAT: de 100 a 150 preguntas en 3 horas, se aprueba con 700/1000",
        "x": "CAT = prueba adaptativa computarizada (computerised adaptive testing).",
        "wrong": [
          "250 preguntas en 6 horas, el antiguo formato lineal",
          "90 preguntas en 90 minutos, como una prueba corta de selección, en condiciones estándar",
          "Solo laboratorios prácticos, sin preguntas de opción múltiple"
        ]
      },
      "727f0229-8d1e-44ad-b16a-2b87e3187240": {
        "q": "¿Qué experiencia se requiere para la certificación CISSP completa?",
        "a": "5 años de trabajo remunerado en 2 o más dominios",
        "x": "Un título o una certificación aprobada puede eximir 1 año. En caso contrario, apruebas como Associate of ISC2.",
        "wrong": [
          "1 año en cualquier rol de TI, sin dominio requerido",
          "Ninguna experiencia, si apruebas el examen",
          "10 años en los ocho dominios"
        ]
      }
    },
    "puzzles": {
      "331f229f-ef15-428f-af96-d064955922c2": {
        "prompt": "Ordena los cánones del Código de Ética de ISC2 por prioridad.",
        "x": "Cuando los cánones entran en conflicto, gana el superior. La sociedad va antes que tu empleador.",
        "items": [
          "Proteger la sociedad, el bien común y la infraestructura",
          "Actuar con honor, honestidad, justicia, responsabilidad y legalidad",
          "Prestar un servicio diligente y competente a los mandantes",
          "Hacer avanzar y proteger la profesión"
        ]
      }
    }
  },
  "cissp-d1": {
    "title": "Dominio 1: Seguridad y gestión de riesgos (16 %)",
    "summary": "Gobernanza, riesgos, legal, BCP y seguridad del personal.",
    "cards": {
      "74bb6469-2052-4141-8ee4-e0de9ee46a12": {
        "q": "Antes de mover procesamiento a otro país, ¿qué debe responderse?",
        "a": "Base de transferencia, soberanía y subprocesadores",
        "x": "El flujo transfronterizo exige base legal y control.",
        "wrong": ["Alquiler de oficina, personal y feriados", "Ancho de banda, latencia y horarios de soporte", "Marca, idioma y planes de marketing"]
      },
      "4c80ca4c-85c2-454b-8662-338f4ff63027": {
        "q": "¿Qué leyes nombran deberes de privacidad en el esquema ISC2?",
        "a": "GDPR, CCPA, PIPL y POPIA juntos en la práctica",
        "x": "El esquema nombra esas cuatro como ejemplos.",
        "wrong": ["HIPAA, SOX, GLBA y FERPA juntos", "PCI DSS, COBIT, SABSA y FedRAMP", "ISO, NIST, COBIT y SABSA juntos"]
      },
      "3bcd67e8-e9f6-42b2-baf8-e05585e70cf5": {
        "q": "FedRAMP autoriza servicios en la nube para ¿qué usuarios?",
        "a": "Agencias federales de EE. UU. y sus proveedores",
        "x": "FedRAMP es el programa federal de autorización en la nube.",
        "wrong": ["Bancos europeos y procesadores de pago", "Hospitales canadienses y redes de salud, con la decisión registrada para revisión", "Minoristas globales y mercados en línea"]
      },
      "c888c87a-26a9-499a-8b84-aa46bf4dce9c": {
        "q": "¿Desde qué construye SABSA la arquitectura de seguridad?",
        "a": "Requisitos del negocio y contexto de riesgo",
        "x": "SABSA es arquitectura impulsada por el negocio.",
        "wrong": ["Catálogos de productos de proveedores y precios", "Diagramas de red y planos de cableado", "Listas de auditoría y muestras de evidencia"]
      },
      "415ce75b-cbf8-4ec1-adb1-ea4d1ff630bb": {
        "q": "¿Análisis de riesgos cuantitativo o cualitativo?",
        "a": "Valores monetarios (ALE) frente a calificaciones como alto, medio o bajo",
        "x": "La mayoría de las organizaciones combinan ambos.",
        "wrong": [
          "Lo mismo, ambos describen el riesgo con palabras",
          "El cualitativo usa dólares y cifras exactas",
          "El cuantitativo usa solo opiniones, nunca números"
        ]
      },
      "54d29910-cd5e-4b03-a062-0a99bf2d0660": {
        "q": "¿Cuáles son los pasos del RMF del NIST (SP 800-37)?",
        "a": "Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor",
        "x": "La autorización es la decisión de la dirección de aceptar el riesgo residual.",
        "wrong": [
          "Identify, Protect, Detect, Respond, Recover",
          "Plan, Do, Check, Act",
          "Scan, Patch, Verify"
        ]
      },
      "9299287f-0630-42a6-8575-9ca6d2721ac5": {
        "q": "¿Qué es el riesgo residual?",
        "a": "El riesgo que queda después de aplicar los controles",
        "x": "Riesgo total − controles = residual; la dirección debe aceptarlo.",
        "wrong": [
          "El riesgo antes de aplicar cualquier control",
          "El riesgo transferido, entregado a una aseguradora, en realidad",
          "El riesgo evitado por completo, nunca aceptado"
        ]
      },
      "6af821a8-3008-4c1f-a35b-8d187c63238f": {
        "q": "¿Cuál es el objetivo de un Plan de Continuidad del Negocio (Business Continuity Plan)?",
        "a": "Mantener en funcionamiento las funciones críticas del negocio durante una interrupción",
        "x": "El DRP es el subconjunto centrado en TI que restaura los sistemas.",
        "wrong": [
          "Restaurar los sistemas de TI tras una caída",
          "Evitar que ocurra cualquier incidente",
          "Castigar a los atacantes después de un incidente"
        ]
      },
      "7e2d0465-d806-44d5-905d-5831d557c7d9": {
        "q": "¿Qué es el MTD (tiempo máximo de inactividad tolerable)?",
        "a": "La inactividad tolerable más larga antes de un daño inaceptable",
        "x": "El RTO debe ser menor o igual que el MTD.",
        "wrong": [
          "El tiempo medio de reparación en todos los incidentes",
          "El límite de pérdida de datos, medido en horas",
          "La ventana nocturna de copias de seguridad para copiar datos a cinta"
        ]
      },
      "19aced01-6ba5-42e9-948e-efd97cef2c69": {
        "q": "¿Qué concepto legal protege un secreto comercial?",
        "a": "Mantenerlo en secreto con protecciones razonables",
        "x": "Sin registro; la protección dura mientras se mantenga en secreto.",
        "wrong": [
          "La solicitud de patente, que publica la idea a la vista de todos",
          "El registro de derechos de autor ante la oficina gubernamental",
          "La marca registrada — registrar el nombre o el logotipo para protegerlo"
        ]
      },
      "66fc53d8-6d46-4d4c-91f7-0c1b605d6253": {
        "q": "¿Cuánto dura generalmente una patente de utilidad en EE. UU.?",
        "a": "20 años desde la solicitud",
        "x": "Los derechos de autor duran la vida del autor + 70 años; las marcas pueden renovarse indefinidamente.",
        "wrong": [
          "70 años, como los derechos de autor tras la muerte",
          "Mientras se paguen las tasas de la patente, indefinidamente",
          "10 años desde la fecha de solicitud"
        ]
      },
      "4f4c3c5f-53c5-4a7c-b58a-a044fab26cff": {
        "q": "En un equipo de finanzas, una persona aprueba los pagos y otra distinta los emite. ¿Qué control es este?",
        "a": "La separación de funciones — dividir las tareas críticas para que ninguna persona sola pueda completar un fraude",
        "x": "Entonces se requiere colusión. La rotación de puestos y las vacaciones obligatorias ayudan a detectar el fraude.",
        "wrong": [
          "Dar derechos de administrador a todos desde su primer día",
          "Rotar turnos solamente, sin dividir tareas",
          "El privilegio mínimo — dar a cada usuario solo el acceso mínimo que necesita, lo que también impide que una persona complete sola un fraude"
        ]
      },
      "543bf690-7a2f-41b9-a4ae-d626ab0fb891": {
        "q": "¿Qué es un control de gestión de riesgos de la cadena de suministro (SCRM)?",
        "a": "Evaluar y monitorear a los proveedores, incluidos sus propios proveedores, de forma continua, en los despliegues típicos",
        "x": "Incluye SBOM, requisitos contractuales y cláusulas de derecho de auditoría.",
        "wrong": [
          "Bloquear permanentemente todo el acceso de red de los proveedores",
          "Pagar tarde a los proveedores para conservar el efectivo más tiempo",
          "Comprar la opción más barata sin verificar al proveedor"
        ]
      },
      "17bdafb0-527f-499a-a524-2b9eb02df19c": {
        "q": "¿Qué especifica la norma ISO/IEC 27001?",
        "a": "Los requisitos para el sistema de gestión de seguridad de la información (ISMS) de una organización",
        "x": "La ISO 27002 proporciona la guía de controles.",
        "wrong": [
          "Los algoritmos de cifrado y las matemáticas detrás de ellos",
          "Los precios de la nube y cómo los proveedores cobran a los clientes",
          "El cableado de red y cómo cablear una oficina"
        ]
      },
      "37c37156-ed62-4ee7-bd09-0372f1ce218a": {
        "q": "¿Qué es el modelado de amenazas con STRIDE?",
        "a": "Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation of privilege",
        "x": "Un método de Microsoft para el análisis de amenazas en tiempo de diseño.",
        "wrong": [
          "Una fórmula de riesgo que multiplica la probabilidad por el impacto para producir una cifra en dólares",
          "Un esquema de copias de seguridad para restaurar datos tras una falla",
          "Una ley de cumplimiento que fija las multas por brechas"
        ]
      },
      "0e70729f-f030-41ab-9281-c88371bcfbbd": {
        "q": "¿Quién debe participar al revocar el acceso de un empleado que se va?",
        "a": "RR. HH. y TI juntos, revocando el acceso en el momento de la notificación o antes",
        "x": "Recoge los activos y desactiva las cuentas con prontitud.",
        "wrong": [
          "Solo el gerente, sin participación de TI",
          "Solo el empleado, confiando en que cumpla",
          "Nadie hasta una semana después, tras una entrega"
        ]
      }
    },
    "puzzles": {
      "848ea0c8-1db9-4335-9680-f12098a8a63d": {
        "prompt": "Ordena los pasos del Marco de Gestión de Riesgos (Risk Management Framework) del NIST.",
        "x": "«People Can See I Am Always Monitoring». Authorize es la decisión ejecutiva de aceptar el riesgo residual.",
        "items": [
          "Prepare",
          "Categorize",
          "Select",
          "Implement",
          "Assess",
          "Authorize",
          "Monitor"
        ]
      },
      "d3fa6912-2e71-42f5-b61e-c33687d737ca": {
        "prompt": "Un riesgo tiene un ALE de 50 000 $. Un control lo reduce a 10 000 $ y cuesta 15 000 $ al año. ¿Cuál es el valor anual del control?",
        "x": "(ALE antes − ALE después) − costo anual del control = (50 000 − 10 000) − 15 000 = 25 000 $. Es positivo, así que el control vale la pena."
      }
    }
  },
  "cissp-d1b": {
    "title": "Dominio 1: GRC en profundidad (16 %)",
    "summary": "BCP/DRP, tipos de controles, jerarquía de políticas y seguridad del personal.",
    "cards": {
      "26cc6283-e066-4449-959a-5da72e68b511": {
        "q": "¿Por qué los rankings punitivos de clics se revierten?",
        "a": "Suprimen reportes y enseñan ocultación en la práctica",
        "x": "El miedo impide reportar mensajes reales.",
        "wrong": ["Hacen las simulaciones demasiado fáciles de aprobar", "Cuestan más que los programas de acompañamiento", "Retrasan la entrega de correo en los equipos"]
      },
      "32544c17-2daf-4555-be8e-01fce1b59d86": {
        "q": "¿Qué mide mejor la eficacia del programa de concienciación?",
        "a": "Tasa, calidad y tiempo de reporte en la práctica",
        "x": "Medidas de conducta superan conteos de asistencia.",
        "wrong": ["Hojas de asistencia e insignias de finalización", "Conteos de carteles y tasas de apertura", "Presupuesto gastado y tamaño del contrato"]
      },
      "ca0cdd7d-246a-44b5-95e6-4c2abc3082a0": {
        "q": "¿Qué investigación necesita prueba más allá de duda razonable?",
        "a": "Investigación penal por fuerzas del orden",
        "x": "El estándar penal es el nivel más alto de prueba.",
        "wrong": ["Investigación administrativa por recursos humanos", "Disputa civil entre partes contractuales", "Revisión del sector por un organismo de normas"]
      },
      "8722425b-5406-4493-962a-bd06b57e77c3": {
        "q": "Una investigación de RR. HH. sobre gastos es ¿qué tipo de investigación?",
        "a": "Administrativa, bajo política de empleo en la práctica",
        "x": "La política interna gobierna investigaciones administrativas.",
        "wrong": ["Penal, bajo poderes de las fuerzas del orden", "Civil, bajo reglas de disputa contractual", "Regulatoria, bajo compulsión legal del regulador"]
      },
      "54a13d68-73cc-4504-8ece-7e1bf5536e3c": {
        "q": "Un emisor niega haber aprobado un pago. ¿Qué control responde mejor?",
        "a": "Firma digital con identidad verificada",
        "x": "Firma más identidad establecida dan no repudio.",
        "wrong": ["Copias de respaldo del registro del pago", "Cifrado del pago durante su tránsito", "Suma de control guardada junto al registro"]
      },
      "c77a0f6f-9dc7-493a-bf70-a87346cb0344": {
        "q": "¿Qué par completa los cinco pilares junto a CIA?",
        "a": "Autenticidad y no repudio juntos en la práctica",
        "x": "La autenticidad prueba origen; el no repudio impide negar.",
        "wrong": ["Disponibilidad y responsabilidad juntas", "Cifrado y hash usados juntos siempre", "Auditoría y monitoreo usados juntos"]
      },
      "4487b48f-c9b0-431f-86af-e2f90a99700e": {
        "q": "¿BCP o DRP?",
        "a": "El BCP mantiene el negocio en marcha; el DRP restaura los sistemas de TI",
        "x": "El DRP es el subconjunto centrado en TI del esfuerzo más amplio de continuidad del negocio.",
        "wrong": [
          "El BCP y el DRP son el mismo plan",
          "El BCP restaura los servidores; el DRP mantiene todo el negocio",
          "El DRP es un documento legal presentado ante los reguladores"
        ]
      },
      "31f7ee97-0b55-4f45-9ad9-4dbad1203655": {
        "q": "¿Qué contiene un BCP?",
        "a": "BIA, estrategias de recuperación, activación del plan, roles, comunicaciones y mantenimiento",
        "x": "Es propiedad del negocio, no solo de TI.",
        "wrong": [
          "Reglas de cortafuegos, listas de puertos, direcciones bloqueadas y registros",
          "Código fuente, repositorios, scripts de compilación, pruebas y documentación",
          "Facturas de proveedores, contratos, condiciones de pago y recibos"
        ]
      },
      "eda94c5f-f1d6-4309-9680-93c34d6b8fc1": {
        "q": "¿Qué contiene un DRP?",
        "a": "Procedimientos de recuperación de sistemas, objetivos RTO/RPO, pasos de copia y restauración, detalles del sitio alternativo",
        "x": "Es común un DRP por sistema o sitio crítico.",
        "wrong": [
          "Planes de marketing, campañas, presupuestos de publicidad e imagen de marca",
          "Procedimientos de contratación, entrevistas, incorporación y evaluaciones de prueba",
          "Planos de oficina, distribución de escritorios y reservas de salas de reuniones"
        ]
      },
      "0d7244cd-62c1-41d4-afd0-9abdeb0fc6c6": {
        "q": "¿Qué identifica un Análisis de Impacto en el Negocio (BIA)?",
        "a": "Funciones críticas, dependencias, MTD, RTO/RPO e impactos financieros y operativos, para esta aplicación",
        "x": "El BIA impulsa las prioridades tanto del BCP como del DRP.",
        "wrong": [
          "Los proveedores de cortafuegos y qué marca comprar",
          "Los salarios de los empleados, la nómina que el BIA debe proteger primero",
          "Las licencias de software y cuántos puestos se compran"
        ]
      },
      "9e35c60a-5942-4234-9721-a5364bb2cce9": {
        "q": "Si las copias de seguridad se hacen cada 6 horas, ¿cuál es el RPO en el peor caso?",
        "a": "6 horas — el RPO es la pérdida máxima tolerable de datos, y lo fija la frecuencia de las copias",
        "x": "Acorta el intervalo de copias para reducir el RPO; el RTO trata de la velocidad de restauración, no de la pérdida de datos.",
        "wrong": [
          "0 horas — las copias eliminan por completo la pérdida de datos",
          "6 horas es el RTO, no el RPO — el intervalo de copias fija la rapidez de restauración, mientras que el RPO lo fija el SLA",
          "El RPO siempre es de 24 horas, sin importar la frecuencia de las copias"
        ]
      },
      "da059852-c679-457d-affd-42131312ae1d": {
        "q": "¿Qué es una prueba DR de revisión estructurada (tabletop)?",
        "a": "El equipo recorre el plan paso a paso en discusión, por este medio",
        "x": "Barata, basada en discusión y buena para encontrar vacíos del plan.",
        "wrong": [
          "Una conmutación real al sitio de recuperación en producción",
          "Una revisión del código de los scripts y procedimientos de recuperación",
          "Una prueba de penetración contra la red y los servidores de producción"
        ]
      },
      "d234a4e0-624d-4df9-986f-ab5979741e90": {
        "q": "¿Qué es una prueba DR de simulación?",
        "a": "El equipo practica la recuperación en un escenario simulado sin conmutar producción",
        "x": "Más realista que una revisión estructurada, aún sin interrupciones.",
        "wrong": [
          "Apagar producción para una prueba real de conmutación completa",
          "Una revisión de lista de verificación en papel, marcando casillas",
          "Una prueba de phishing enviada por correo a todo el personal"
        ]
      },
      "481363a2-f939-4d73-ae2b-c00e08144736": {
        "q": "¿Qué es una prueba DR en paralelo?",
        "a": "La recuperación funciona junto a producción, sin corte",
        "x": "Cercana a lo real, pero necesita capacidad duplicada.",
        "wrong": [
          "Ejecutar dos cortafuegos lado a lado en su lugar",
          "Una prueba de carga que golpea con fuerza los servidores de producción",
          "Solo una restauración de copia de seguridad, sin sistemas en vivo"
        ]
      },
      "0e9c12ee-ddd1-4b23-81da-f70562e15ebb": {
        "q": "¿Controles preventivos, detectivos y correctivos?",
        "a": "Evitan los incidentes antes de que ocurran; los detectan en curso; restauran después",
        "x": "Una regla de cortafuegos previene; un IDS detecta; un antivirus que pone malware en cuarentena, o aplicar un parche a una falla explotada, corrige. (Restaurar desde una copia suele clasificarse como control de recuperación.)",
        "wrong": [
          "Todos detectan incidentes, solo difiere el momento entre ellos",
          "El correctivo va primero, antes de la prevención o la detección",
          "El preventivo repara el daño después de que ocurre el incidente"
        ]
      },
      "6a6126ad-e9ae-489d-ac42-f9620f84b8b9": {
        "q": "¿Control disuasorio o preventivo?",
        "a": "El disuasorio desalienta el ataque; el preventivo lo bloquea",
        "x": "Los disuasorios dependen de que el atacante decida no actuar.",
        "wrong": [
          "Un control disuasorio y uno preventivo son exactamente lo mismo",
          "Los disuasorios bloquean el tráfico en el cortafuegos",
          "Los preventivos solo advierten, nunca bloquean realmente"
        ]
      },
      "8d2163ae-f736-4ba1-b6c0-fdbef5ee48b4": {
        "q": "¿Qué son los controles de recuperación y compensatorios?",
        "a": "El de recuperación restaura las operaciones; el compensatorio sustituye al principal cuando este no es viable",
        "x": "Un control compensatorio debe proporcionar una protección equivalente.",
        "wrong": [
          "Dos nombres para los cortafuegos, nada más",
          "Ambos evitan los incidentes antes de que puedan ocurrir",
          "El de recuperación detecta el fraude una vez que el dinero desapareció"
        ]
      },
      "c1890b9b-57fd-44f5-bf0c-c03c4127c650": {
        "q": "¿Controles administrativos, técnicos y físicos?",
        "a": "Políticas y capacitación; aplicados por sistemas como cortafuegos y cifrado; guardias, cerraduras, cámaras",
        "x": "CISSP llama a esto categorías de controles; los tipos son preventivo/detectivo/correctivo.",
        "wrong": [
          "Lo mismo que los tipos de controles, solo con nombres nuevos",
          "Solo importan los controles técnicos, el resto es papeleo",
          "Físico significa software que se ejecuta en los servidores"
        ]
      },
      "781de847-f7f9-4970-aab9-b05a8911c375": {
        "q": "¿Política, estándar, procedimiento y directriz (guideline)?",
        "a": "Política: intención obligatoria; estándar: detalles obligatorios; procedimiento: pasos; directriz: consejo opcional",
        "x": "La política necesita la aprobación de la alta dirección.",
        "wrong": [
          "Todos son opcionales, ninguno obliga a nadie",
          "Las directrices son obligatorias, exactamente igual que una política escrita, y igual de vinculantes",
          "Los procedimientos son declaraciones de intención de alto nivel"
        ]
      },
      "9b75a119-55c7-455a-a6fd-8164f5de39d6": {
        "q": "Un empleado se ha negado a tomar vacaciones durante tres años mientras maneja solo todos los pagos. ¿Qué control antifraude se está evadiendo?",
        "a": "Las vacaciones obligatorias — el fraude que necesita cobertura constante se desmorona cuando la persona está ausente y otra cubre sus funciones",
        "x": "Un control detectivo clásico contra el fraude interno.",
        "wrong": [
          "La separación de funciones — dividir las tareas de pago entre dos personas para que ningún empleado solo pueda aprobar y emitir un pago",
          "La rotación de puestos — mover al personal entre diferentes roles",
          "El privilegio mínimo — dar a cada usuario solo el acceso que necesita"
        ]
      },
      "f9a292d7-afdb-4324-8c3b-a8035513790e": {
        "q": "¿Cuál es el beneficio de seguridad de la rotación de puestos?",
        "a": "Reduce la oportunidad de fraude y los silos de conocimiento",
        "x": "Se combina con la separación de funciones y las vacaciones obligatorias.",
        "wrong": [
          "Ascensos más rápidos, subiendo a la gente antes",
          "Menores costos de capacitación, gastando menos en cursos, en este escenario",
          "Semanas laborales más cortas con el mismo salario"
        ]
      }
    }
  },
  "cissp-d2": {
    "title": "Dominio 2: Seguridad de activos (10 %)",
    "summary": "Clasificación, propiedad, retención y sanitización.",
    "cards": {
      "315b3710-d56d-4658-b178-5909d9e79555": {
        "q": "¿Cuál es el primer paso en la seguridad de activos?",
        "a": "Identificar e inventariar los activos",
        "x": "No puedes proteger lo que no sabes que tienes.",
        "wrong": [
          "Cifrar todo antes de hacer cualquier otra cosa",
          "Primero clasificar los datos en niveles de sensibilidad",
          "Comprar DLP para impedir que los datos salgan de la red"
        ]
      },
      "e25201e9-6c35-4a52-9626-35776212e3eb": {
        "q": "¿Quién clasifica los datos?",
        "a": "El propietario de los datos",
        "x": "Los custodios implementan la protección que especifica el propietario.",
        "wrong": [
          "El custodio que cuida los sistemas",
          "El usuario que trabaja con los datos a diario",
          "El auditor que verifica el cumplimiento después"
        ]
      },
      "80836249-1ec7-44f0-afda-23c90d1c51c7": {
        "q": "¿Niveles de clasificación del gobierno de EE. UU., del más alto al más bajo?",
        "a": "Top Secret, Secret, Confidential, más Unclassified al final",
        "x": "Equivalentes comerciales: confidencial/propietario, privado, sensible, público.",
        "wrong": [
          "Secret, Top Secret, Confidential, en ese orden",
          "Restricted, Private, Public, del más alto al más bajo",
          "High, Medium, Low, las calificaciones de riesgo habituales, en este caso"
        ]
      },
      "ed5c3fc4-7cda-46b2-b056-a5ac5300fa68": {
        "q": "¿Qué es la remanencia de datos?",
        "a": "Los datos residuales que quedan en un medio tras la eliminación",
        "x": "Por eso importa la sanitización.",
        "wrong": [
          "Las copias de seguridad guardadas para recuperación ante desastres",
          "La clasificación de datos en niveles de sensibilidad para su manejo",
          "Los datos en tránsito que se mueven por la red"
        ]
      },
      "0f4f0827-09fa-4329-9505-588b7cc5e7be": {
        "q": "¿Clear, Purge o Destroy?",
        "a": "Sobrescribir para reutilizar dentro de la organización; métodos más fuertes fuera; destruir",
        "x": "El NIST SP 800-88 define Clear, Purge, Destroy.",
        "wrong": [
          "Lo mismo, solo tres nombres para borrar discos",
          "Destroy es lo más débil, apenas elimina nada",
          "Clear es lo más fuerte, mejor que destruirlo"
        ]
      },
      "5e246c79-d094-42c0-bb96-254e7da66bac": {
        "q": "¿Funciona la desmagnetización en los SSD?",
        "a": "No, los SSD no son magnéticos",
        "x": "Usa borrado criptográfico, borrado seguro del fabricante o destrucción física.",
        "wrong": [
          "Sí, siempre, en todo tipo de disco",
          "Solo en discos NVMe, nunca en SATA",
          "Solo cuando está encendido y caliente"
        ]
      },
      "a20b3627-4ae4-41a8-8aff-492438b0ef75": {
        "q": "¿Para qué sirve una política de retención de datos?",
        "a": "Conservar los datos solo el tiempo necesario",
        "x": "La retención excesiva aumenta el impacto de una brecha y los costos de e-discovery.",
        "wrong": [
          "Conservar todo para siempre, por si acaso",
          "Eliminar todos los datos de más de un año",
          "Cifrar las copias de seguridad para que nadie pueda leerlas"
        ]
      },
      "451dcaa4-9b43-4e6c-9044-e91f8c786cc9": {
        "q": "¿Responsable o encargado del tratamiento (RGPD)?",
        "a": "El responsable decide la finalidad; el encargado actúa para él",
        "x": "Un proveedor de nube suele ser un encargado del tratamiento.",
        "wrong": [
          "El mismo rol, con deberes idénticos según el RGPD",
          "El encargado decide la finalidad y cómo usarla",
          "El responsable solo almacena datos, nunca decide nada"
        ]
      },
      "3f607357-0a02-4966-b514-b9d5b5490327": {
        "q": "¿Qué es delimitar el alcance (scoping) y adaptar (tailoring) una línea base?",
        "a": "Seleccionar los controles pertinentes y luego ajustarlos",
        "x": "Parte de una línea base estándar como el NIST SP 800-53.",
        "wrong": [
          "Comprar controles nuevos para reemplazar los viejos",
          "Eliminar todos los controles y empezar de cero",
          "Auditar los controles para verificar que aún funcionan, según la práctica habitual"
        ]
      },
      "9f381218-c734-462e-bf04-01da5aaafbb0": {
        "q": "¿Qué es la seudonimización?",
        "a": "Reemplazar los identificadores con seudónimos, de modo que los datos no puedan vincularse sin información adicional",
        "x": "Siguen siendo datos personales según el RGPD; los datos anonimizados no lo son.",
        "wrong": [
          "Una anonimización completa que nunca puede revertirse",
          "Cifrado con una clave pública que cualquiera puede usar",
          "Eliminar los registros cuando ya no se necesitan"
        ]
      },
      "9f168f83-18e7-490f-886c-c3e6e4780de8": {
        "q": "¿Qué protege el DRM?",
        "a": "El uso del contenido digital después de su distribución",
        "x": "Controla la copia, la impresión y el reenvío.",
        "wrong": [
          "El cifrado de disco, que revuelve todo lo almacenado localmente",
          "Los perímetros de red, cortafuegos alrededor de todo el parque",
          "El acceso físico, cerraduras y guardias en las puertas"
        ]
      }
    }
  },
  "cissp-d2b": {
    "title": "Dominio 2: Seguridad de activos en profundidad (10 %)",
    "summary": "Ciclo de vida de los datos, retenciones legales, DLP y controles de datos en la nube.",
    "cards": {
      "d223a8c5-18dc-4631-816a-875bf5fe8c8d": {
        "q": "Un sistema sin soporte debe quedarse. ¿Qué lo gobierna?",
        "a": "Excepción con aislamiento, responsable y vencimiento",
        "x": "Controles compensatorios más reemplazo financiado.",
        "wrong": ["Tolerancia silenciosa sin responsable registrado", "Respaldos adicionales y un arreglo de discos más grande", "Nueva política de contraseñas para sus usuarios"]
      },
      "1c930926-5f8b-46e3-be22-c849c446ab46": {
        "q": "¿En qué difiere fin de soporte de fin de vida?",
        "a": "Parches y ayuda del proveedor cesan al fin del soporte",
        "x": "Activos sin soporte se vuelven vulnerabilidades permanentes.",
        "wrong": ["Las ventas cesan mientras los parches continúan", "El desarrollo cesa mientras el soporte se expande", "Las licencias vencen mientras el hardware mejora"]
      },
      "2f1ab5e8-0aa0-49ff-a340-af20275e3db3": {
        "q": "¿Cuáles son las fases del ciclo de vida de los datos?",
        "a": "Crear, almacenar, usar, compartir, archivar, destruir",
        "x": "La protección debe seguir a los datos en cada fase, no solo en el almacenamiento.",
        "wrong": [
          "Comprar, vender, eliminar — el ciclo de vida comercial",
          "Crear, cifrar, olvidar — bloquearlo y seguir adelante, en uso ordinario",
          "Recopilar, analizar, publicar — reunir y compartir"
        ]
      },
      "0bed6130-8ab1-48a5-9dce-aef9507ed9fe": {
        "q": "¿Propietario, administrador (steward) y custodio de los datos?",
        "a": "El propietario clasifica; el steward gestiona el manejo; el custodio mantiene los sistemas",
        "x": "El propietario decide, el steward supervisa el manejo diario, el custodio opera.",
        "wrong": [
          "Los tres son en realidad el mismo trabajo — un rol con tres títulos distintos",
          "El custodio clasifica los datos y pone todas las etiquetas",
          "El steward es dueño de los servidores y de todo el almacenamiento"
        ]
      },
      "4221cf32-8d14-4759-84ed-b02b7159df3d": {
        "q": "¿Cómo difieren los requisitos de manejo según la clasificación?",
        "a": "Las clases más altas necesitan marcado, cifrado y acceso estricto",
        "x": "Las reglas de manejo deben estar escritas, enseñarse y aplicarse.",
        "wrong": [
          "Todos los datos se manejan igual, diga lo que diga su clasificación",
          "Solo los datos públicos se cifran, nunca los sensibles",
          "Las etiquetas de clasificación bastan sin reglas de manejo"
        ]
      },
      "539c3c27-4b9c-43ea-8d2f-fa139259a3f9": {
        "q": "¿Qué suele fijar un período de retención de datos?",
        "a": "La ley más la necesidad del negocio, el más largo de los dos",
        "x": "Documenta la justificación de cada período de retención.",
        "wrong": [
          "La preferencia de los empleados, lo que quiera el personal, en la operación diaria",
          "La capacidad del disco, según el almacenamiento libre",
          "El humor del auditor el día de su visita"
        ]
      },
      "fc470915-fe5c-45e6-84f9-dc19bbbecebc": {
        "q": "¿Qué es una retención legal (legal hold)?",
        "a": "Suspender la destrucción para preservar los datos pertinentes, en este marco",
        "x": "Destruir datos bajo retención legal puede considerarse expoliación de pruebas.",
        "wrong": [
          "Una orden judicial de cifrar todo de una vez",
          "Un calendario de copias de seguridad nocturnas",
          "Una política de retención que dice cuánto tiempo guardar los datos de la empresa"
        ]
      },
      "34bd3aa5-3f0c-4cd5-8824-7fc4bf2d5f36": {
        "q": "¿Las copias de seguridad están sujetas a la retención y a las retenciones legales?",
        "a": "Sí: las copias y los archivos deben seguir los calendarios de retención, y las retenciones legales se extienden a ellos",
        "x": "Una retención legal que olvida las copias es una retención fallida.",
        "wrong": [
          "Las copias están exentas de toda regla de retención",
          "Solo cuentan los datos en vivo, nunca las copias ni los archivos",
          "Las retenciones legales se aplican solo al correo y al chat"
        ]
      },
      "345d20f8-834b-42f5-8d3f-27b96bfdd7e6": {
        "q": "¿Qué inspecciona el DLP de red?",
        "a": "Los datos en movimiento en los puntos de salida",
        "x": "Puede bloquear, poner en cuarentena o cifrar ante una violación de la política.",
        "wrong": [
          "El malware entrante que intenta entrar",
          "El cifrado de disco, que revuelve los datos almacenados localmente",
          "La fortaleza de las contraseñas, lo difícil que es adivinar los inicios de sesión"
        ]
      },
      "ac17ad02-b8ab-4e2d-ac7a-7061dbae7f8c": {
        "q": "¿Qué controla el DLP en el endpoint?",
        "a": "Unidades USB, impresión, portapapeles y almacenamiento local en los dispositivos endpoint",
        "x": "Detiene la vía de exfiltración por «sneakernet».",
        "wrong": [
          "El enrutamiento de red, que mueve paquetes entre redes de oficinas",
          "La facturación de la nube, que calcula cuánto cuesta el uso",
          "La temperatura de la CPU, lo caliente que está el procesador"
        ]
      },
      "349eb15a-cc74-4c01-b022-9a22ae7d2753": {
        "q": "¿Cómo se aplica el DLP a la nube y al SaaS?",
        "a": "DLP nativo de la nube o un CASB que escanea subidas, enlaces para compartir y aplicaciones de colaboración",
        "x": "Descubrir el shadow IT es una victoria común del CASB.",
        "wrong": [
          "No se puede hacer, la nube está fuera de alcance",
          "Solo con herramientas locales, nunca de la nube",
          "Bloqueando la nube por completo para todo el personal"
        ]
      },
      "e0bca7cd-2698-4822-85eb-8a4efa1f022f": {
        "q": "¿Qué acciones puede tomar el DLP ante una violación?",
        "a": "Bloquear, poner en cuarentena, cifrar o alertar, según la política vigente",
        "x": "Empieza en modo de monitoreo/alerta antes de imponer bloqueos.",
        "wrong": [
          "Solo eliminar el archivo, sin ninguna otra acción permitida",
          "Solo enviar un correo al CEO y esperar respuesta",
          "Nada hasta la auditoría, meses después como muy pronto"
        ]
      },
      "8f3ad90f-c22a-4554-af3e-ca3d9a054f19": {
        "q": "¿A quién pertenecen los datos almacenados en una aplicación SaaS?",
        "a": "Al cliente, que es el propietario de los datos, no al proveedor",
        "x": "Los contratos deberían decirlo explícitamente, con términos de devolución y eliminación.",
        "wrong": [
          "Al proveedor SaaS, ya que lo aloja todo",
          "A quien más pague por la suscripción",
          "A nadie — una vez subidos, no pertenecen a nadie"
        ]
      },
      "919f7eae-cb14-46c4-b91a-4d886769bda4": {
        "q": "¿Por qué la soberanía de datos obliga a las cargas reguladas a regiones específicas de la nube?",
        "a": "Porque los datos se rigen por las leyes del país donde se almacenan, así que la región debe satisfacer el régimen legal aplicable",
        "x": "Almacenar datos de la UE en una región de EE. UU. puede someterlos a la ley estadounidense.",
        "wrong": [
          "Porque los centros de datos de otras regiones son más lentos",
          "Porque el cifrado es ilegal fuera del país de origen",
          "Porque los proveedores de nube cobran extra por el tráfico transfronterizo, así que mantener los datos en una región es un control de costos y no un requisito legal"
        ]
      },
      "a3dac9e7-eec2-4b2f-8bd4-7658d32a58f7": {
        "q": "¿Residencia de datos o soberanía de datos?",
        "a": "La residencia es dónde se almacenan los datos; la soberanía es qué leyes se aplican",
        "x": "Puedes cumplir la residencia y aun así fallar en la soberanía.",
        "wrong": [
          "Lo mismo, ambas tratan de dónde viven los datos",
          "La residencia trata de leyes, no de ubicación",
          "La soberanía trata de discos y de dónde están"
        ]
      },
      "ab9dd04b-bba9-419e-a9ca-048370cdd544": {
        "q": "¿Qué controles protegen los datos en IaaS?",
        "a": "Claves gestionadas por el cliente (BYOK), cifrado del almacenamiento y endpoints de red privados",
        "x": "En IaaS eres dueño de las capas de datos y sistema operativo; el proveedor es dueño del hipervisor hacia abajo.",
        "wrong": [
          "El proveedor se encarga de todo, el cliente no hace nada",
          "Solo cortafuegos, que bloquean el tráfico malo en el borde",
          "Antivirus en las VM, que busca malware conocido"
        ]
      },
      "93f195f3-8e74-4eed-bfea-528c2abbabcc": {
        "q": "¿Qué hacen las herramientas de descubrimiento y clasificación de datos?",
        "a": "Escanean automáticamente los almacenamientos para encontrar y etiquetar datos sensibles",
        "x": "No puedes aplicar reglas de manejo a datos que no has encontrado.",
        "wrong": [
          "Eliminar archivos viejos para liberar espacio en disco",
          "Comprimir bases de datos para ahorrar en almacenamiento",
          "Monitorear la CPU para que los servidores funcionen bien"
        ]
      },
      "04997909-f896-4d6b-9bdd-6c21b4d21b2c": {
        "q": "Un gerente de ventas quiere enviar por correo una hoja de cálculo con registros de clientes a una agencia de marketing externa. Los datos nunca se han clasificado. ¿Qué debe hacer el gerente de seguridad PRIMERO?",
        "a": "Pedir al propietario de los datos que clasifique los datos y decida si pueden compartirse",
        "x": "La clasificación y la decisión de compartir pertenecen al propietario de los datos. El cifrado, el DLP y las etiquetas son controles que se aplican después de esa decisión, no sustitutos de ella.",
        "wrong": [
          "Cifrar la hoja de cálculo con una contraseña fuerte y dejar salir el correo",
          "Bloquear el correo hasta que se desplieguen reglas DLP en toda la empresa",
          "Hacer que el custodio de la base de datos lo etiquete como Confidencial y apruebe la transferencia"
        ]
      },
      "79ae54ee-09a1-4c20-a1e0-f38f25e39e02": {
        "q": "Unos SSD arrendados que contenían datos de salud regulados deben devolverse a la empresa de arrendamiento al final del contrato. ¿Qué enfoque de sanitización es el MÁS apropiado?",
        "a": "Purgarlos con borrado criptográfico y verificar el resultado",
        "x": "Los medios que salen del control de la organización necesitan Purge, no Clear (NIST SP 800-88). La desmagnetización no hace nada a la memoria flash, y formatear o eliminar particiones deja los datos recuperables.",
        "wrong": [
          "Desmagnetizar cada disco con un desmagnetizador fuerte antes de devolverlo",
          "Formatear rápidamente los discos y reinstalar un sistema operativo limpio en ellos",
          "Eliminar cada partición y sobrescribir la tabla de asignación de archivos del disco"
        ]
      },
      "cb7a547d-7339-4b3f-8877-5648f827ae13": {
        "q": "El calendario de retención elimina el correo de proyectos después de tres años. El asesor legal advierte de una demanda sobre un proyecto de hace cuatro años cuyo correo debe eliminarse la próxima semana. ¿Cuál es la MEJOR acción?",
        "a": "Poner los registros pertinentes, incluidas las copias de seguridad, bajo retención legal",
        "x": "Una retención legal prevalece sobre el calendario de retención. Destruir registros pertinentes una vez que el litigio es razonablemente anticipado puede considerarse expoliación de pruebas, y una retención que olvida las copias está incompleta.",
        "wrong": [
          "Seguir el calendario de retención aprobado, ya que la política fue validada",
          "Eliminar los registros ahora, antes de que se notifique formalmente una retención a la empresa",
          "Pedir a cada empleado que conserve cualquier correo que personalmente crea importante"
        ]
      },
      "2fb81825-071f-4964-9db2-46fc6c92aee6": {
        "q": "Un administrador de base de datos nota que una tabla de salarios es legible por cada empleado. ¿Quién debe decidir cuál es el acceso correcto a esa tabla?",
        "a": "El propietario de los datos, como el director de RR. HH. responsable de los datos",
        "x": "El propietario es responsable de los datos y decide quién puede acceder a ellos. El DBA es un custodio que implementa esa decisión; el CISO establece el programa de seguridad, no el acceso a cada conjunto de datos.",
        "wrong": [
          "El administrador de base de datos, que gestiona la base a diario",
          "El CISO, responsable del programa de seguridad general",
          "El equipo de mesa de ayuda, que procesa las solicitudes de acceso de la empresa, en este diseño"
        ]
      },
      "d9ee78f3-1fea-4f66-b5f3-ef539db65c2c": {
        "q": "Una empresa almacena los datos personales de sus clientes de la UE en un CRM en la nube. El proveedor del CRM sufre una brecha. Según el RGPD, ¿quién sigue siendo responsable de las finalidades y la base legal de ese tratamiento?",
        "a": "La empresa, porque es el responsable del tratamiento",
        "x": "El responsable decide por qué y cómo se tratan los datos personales y sigue siendo responsable ante los reguladores. El encargado tiene sus propios deberes, como notificar al responsable sin demora indebida, pero un contrato no puede transferir la responsabilidad del responsable.",
        "wrong": [
          "El proveedor del CRM, porque es quien tiene físicamente los datos",
          "Solo el proveedor del CRM, porque el contrato le transfiere toda la responsabilidad",
          "Nadie, porque la brecha ocurrió fuera de los sistemas de la empresa"
        ]
      },
      "efc5890b-c0e5-4516-b6e2-76ef4bd6d1f5": {
        "q": "Las bases de datos están cifradas en reposo y cada conexión usa TLS, pero los analistas exportan habitualmente resultados sensibles de consultas a sus propios portátiles. ¿Qué control cierra MEJOR esta brecha?",
        "a": "DLP en el endpoint que bloquea copiar datos clasificados a almacenamiento no gestionado",
        "x": "El cifrado en reposo y en tránsito ya cubre esos estados. La brecha son los datos en uso en el endpoint, donde se aplican el DLP de endpoint y las reglas de manejo.",
        "wrong": [
          "Suites de cifrado TLS más fuertes en los enlaces entre clientes y la base de datos",
          "Cifrado completo de disco en los servidores de base de datos del centro de datos",
          "Retención más larga de los registros de consultas de la base, guardados para revisión posterior"
        ]
      },
      "1e9aeb9f-c916-4414-8bc2-a8eb3d06bb2f": {
        "q": "Una pequeña empresa adopta la línea base moderada del NIST SP 800-53. Varios controles se aplican solo a mainframes, que la empresa no tiene. ¿Qué debe hacer con esos controles?",
        "a": "Excluirlos del alcance (scoping) y documentar por qué no se aplican",
        "x": "Delimitar el alcance elimina los controles que no se aplican al entorno; adaptar ajusta el resto. Ambos deben justificarse por escrito para que la línea base siga siendo defendible ante los auditores.",
        "wrong": [
          "Implementar cada control de todos modos, para que la línea base siga totalmente conforme",
          "Abandonar la línea base y escribir un conjunto de controles a medida desde cero",
          "Marcarlos como implementados, ya que no existe ningún mainframe que pueda fallarlos"
        ]
      },
      "900c28c3-24ce-40b2-a687-aadaeac9bc39": {
        "q": "Una empresa de la UE debe mantener los datos de clientes en la UE. Un proveedor SaaS ofrece alojamiento solo en la UE, pero sus ingenieros de soporte en otro país pueden ver los registros de clientes. ¿Cuál es la preocupación PRINCIPAL?",
        "a": "El acceso remoto desde el extranjero puede contar como una transferencia transfronteriza",
        "x": "Según el RGPD, hacer los datos accesibles desde un tercer país es una transferencia aunque los servidores permanezcan en la UE, así que necesita un mecanismo de transferencia lícito y garantías.",
        "wrong": [
          "La latencia de red para los usuarios de la UE cuando los ingenieros se conectan para solucionar problemas",
          "Los ingenieros en el extranjero pueden no estar capacitados en las últimas funciones del producto",
          "El centro de datos de la UE puede costar más que las otras regiones del proveedor"
        ]
      },
      "816f5e71-f8f0-4c15-be69-486038334a03": {
        "q": "Los atacantes entraron por un servidor de pruebas olvidado que nadie parcheó ni monitoreó. ¿Qué control lo habría evitado con MAYOR probabilidad?",
        "a": "Un inventario de activos con un propietario responsable por activo",
        "x": "No puedes parchear, monitorear ni retirar lo que no sabes que existe. El inventario y la propiedad vienen antes que cualquier otro control sobre el activo.",
        "wrong": [
          "Un cortafuegos de nueva generación más capaz en el perímetro de la red",
          "Pruebas de penetración más frecuentes del entorno de producción",
          "Una política de contraseñas más fuerte para todas las cuentas de usuario de la empresa"
        ]
      },
      "f2e8d4d8-af8e-4ced-a2d7-0fb9fbef4f51": {
        "q": "Un equipo de investigación necesita datos de pacientes que nunca puedan vincularse a individuos, para que queden fuera de la ley de protección de datos. ¿Qué técnica encaja?",
        "a": "Anonimización irreversible, con evaluación del riesgo de reidentificación",
        "x": "Los datos seudonimizados, cifrados o tokenizados pueden volver a vincularse por quien tenga la clave o la tabla, así que siguen siendo datos personales. Solo los datos debidamente anonimizados salen del ámbito del RGPD.",
        "wrong": [
          "Seudonimización, con las claves de revinculación almacenadas en un servidor separado",
          "Cifrado del conjunto de datos, con la clave en manos del investigador principal",
          "Tokenización mediante la misma bóveda que la empresa usa para números de tarjeta"
        ]
      },
      "b4ea3d9c-9562-4c68-aff1-c754f40d3343": {
        "q": "Informes impresos con datos confidenciales aparecen una y otra vez en la bandeja de una impresora compartida. El personal involucrado dice que no se dio cuenta de que los informes eran sensibles. ¿Qué control aborda la causa RAÍZ?",
        "a": "Marcar las salidas clasificadas, respaldado por capacitación del personal en manejo",
        "x": "El personal no sabía que los datos eran sensibles, así que la solución es hacer visible la clasificación en la salida y enseñar lo que exige cada etiqueta. Las medidas físicas solo tratan el síntoma.",
        "wrong": [
          "Mover la impresora a una sala cerrada a la que solo puedan entrar los gerentes",
          "Desactivar la impresión para cada usuario de la organización permanentemente",
          "Hacer que el personal de limpieza triture todo lo que quede en la bandeja cada noche"
        ]
      },
      "02472f63-dca4-41a9-b252-8347133c5700": {
        "q": "Una empresa conserva todos los datos de clientes indefinidamente por si algún día resultan útiles. ¿Qué riesgo aumenta MÁS esto?",
        "a": "El impacto de una brecha y el costo del descubrimiento legal",
        "x": "Los datos que se conservan pueden robarse y deben presentarse en un litigio. Conservar solo lo que la ley y el negocio necesitan limita ambas cosas.",
        "wrong": [
          "La probabilidad de perder datos en un desastre natural en el sitio principal",
          "El tiempo que tarda el equipo de operaciones en parchear los servidores de base de datos",
          "El número de llamadas a la mesa de ayuda por contraseñas de clientes olvidadas"
        ]
      },
      "f2f5c7e0-73a1-40c8-9e3a-6c05180d9a3b": {
        "q": "Un propietario de datos quiere la seguridad de que el propio proveedor de nube no puede leer los datos almacenados de la empresa. ¿Qué control la proporciona MEJOR?",
        "a": "Cifrado con claves en manos del cliente, guardadas fuera del control del proveedor",
        "x": "Si el proveedor gestiona las claves, puede descifrar los datos. Tener tú las claves (gestión externa de claves o hold-your-own-key) es lo que elimina la capacidad del proveedor de leerlos; los informes y contratos solo describen la intención.",
        "wrong": [
          "El cifrado en reposo predeterminado del proveedor, activado para cada bucket",
          "Una cláusula en el acuerdo de servicio que promete que el personal nunca mirará los datos",
          "Un informe SOC 2 Type II reciente sobre los controles de seguridad internos del proveedor"
        ]
      },
      "1216597f-db8e-4783-90fb-5bec33a27973": {
        "q": "Las cintas de copia de seguridad se envían fuera del sitio por mensajero cada semana. ¿Qué control protege MEJOR su confidencialidad si una cinta se pierde en tránsito?",
        "a": "Cifrar las copias, manteniendo las claves separadas de las cintas",
        "x": "Un mensajero con fianza, el seguimiento y los registros de cadena de custodia hacen la pérdida menos probable y más fácil de rastrear, pero solo el cifrado protege el contenido una vez que se pierde una cinta.",
        "wrong": [
          "Usar un servicio de mensajería con fianza y seguimiento en tiempo real de cada caja",
          "Etiquetar cada cinta claramente como Confidencial antes de que salga del sitio",
          "Llevar un registro firmado de cadena de custodia por cada cinta enviada"
        ]
      },
      "45746bf6-1676-417e-816b-38a5b8aa422e": {
        "q": "Un formulario de registro recopila la fecha de nacimiento completa de cada cliente, pero el negocio solo necesita confirmar que el cliente tiene 18 años o más. ¿Cuál es el MEJOR cambio?",
        "a": "Recopilar solo una confirmación de que el cliente tiene 18 años o más",
        "x": "Los datos que nunca se recopilan no pueden filtrarse. La minimización en el punto de recopilación supera proteger después un campo innecesario.",
        "wrong": [
          "Cifrar la columna de fecha de nacimiento en la base de datos de clientes",
          "Aplicar hash a cada fecha de nacimiento antes de escribirla en el almacenamiento",
          "Enmascarar la fecha de nacimiento en todas partes donde aparece en la interfaz"
        ]
      }
    }
  },
  "cissp-d3": {
    "title": "Dominio 3: Arquitectura e ingeniería de seguridad (13 %)",
    "summary": "Modelos de seguridad, diseño seguro, criptografía y seguridad física.",
    "cards": {
      "841222d9-e4e6-4fe8-88b7-dd56881d85ad": {
        "q": "Un generador nunca cargado es ¿qué?",
        "a": "Un hallazgo, no un control de instalación probado",
        "x": "Controles no probados no son confiables.",
        "wrong": ["Energía redundante lista para cualquier interrupción", "Generación de respaldo con capacidad asegurada", "Control ambiental para el centro de datos"]
      },
      "242afe8e-d705-47a6-a00a-483b5cb94190": {
        "q": "¿Por qué cuartos de cableado necesitan control de acceso de sala de servidores?",
        "a": "El acceso de red allí llega a todas partes en la práctica",
        "x": "Puntos de distribución son controles críticos de instalación.",
        "wrong": ["Los cables son costosos y se dañan fácilmente", "Los cuartos guardan suministros de limpieza", "Las visitas necesitan acompañamiento por pasillos, con la decisión registrada para revisión"]
      },
      "2a7755d9-41f8-4129-b37b-c6c347b9ac9d": {
        "q": "¿Qué objetivo aplica Bell-LaPadula?",
        "a": "La confidencialidad: no leer hacia arriba, no escribir hacia abajo",
        "x": "Modelo de clasificación militar.",
        "wrong": [
          "La integridad, mantener los datos exactos y completamente sin alterar",
          "La disponibilidad, mantener los sistemas en servicio y accesibles, para esta aplicación",
          "El no repudio, probar sin duda quién hizo qué"
        ]
      },
      "5f36cdaf-9a1d-43b6-8df9-415a0b8a7685": {
        "q": "¿Qué objetivo aplica Biba?",
        "a": "La integridad: no leer hacia abajo, no escribir hacia arriba",
        "x": "Lo inverso de Bell-LaPadula.",
        "wrong": [
          "La confidencialidad, mantener los secretos fuera de ojos no autorizados",
          "La disponibilidad, mantener los datos accesibles cuando los usuarios los necesitan",
          "La trazabilidad, vincular cada acción a una persona"
        ]
      },
      "c8c1495e-9700-497b-93d7-705563a36111": {
        "q": "¿Qué modelo evita los conflictos de interés?",
        "a": "Brewer-Nash (muralla china)",
        "x": "El acceso cambia dinámicamente según el acceso previo.",
        "wrong": [
          "Clark-Wilson, con sus transacciones bien formadas",
          "Biba, con sus niveles y reglas de integridad",
          "Take-Grant, con sus derechos take y grant"
        ]
      },
      "50dba04d-0be4-44ee-b239-b5cd240543c0": {
        "q": "Clark-Wilson aplica la integridad usando…",
        "a": "Transacciones bien formadas y separación de funciones",
        "x": "Los usuarios acceden a los datos solo a través de programas (la tripleta de acceso).",
        "wrong": [
          "Niveles de autorización, de Confidential a Top Secret, en la práctica",
          "Murallas chinas entre equipos de clientes competidores",
          "No leer hacia arriba, la regla de confidencialidad"
        ]
      },
      "13237321-fac3-4696-8bb7-4d0cd3037cdd": {
        "q": "¿Qué es una base de computación confiable (TCB)?",
        "a": "Hardware, firmware y software que aplican la política",
        "x": "El monitor de referencia media todo acceso y debe ser a prueba de manipulación.",
        "wrong": [
          "Un servidor de copias de seguridad con copias para recuperación",
          "Un proveedor confiable que suministra el equipo",
          "Una cadena de certificados que prueba la identidad paso a paso"
        ]
      },
      "b4480308-245a-4659-aea2-d1207ba4eb78": {
        "q": "¿Qué proporciona un TPM?",
        "a": "Una raíz de confianza por hardware para claves y arranque",
        "x": "Lo usa BitLocker para sellar las claves de disco.",
        "wrong": [
          "CPU más rápidas para cifrar y aplicar hash más rápido",
          "Cifrado de red para el tráfico en tránsito en todas partes",
          "Más RAM para ejecutar más máquinas virtuales a la vez"
        ]
      },
      "ce7ec608-de2f-45c8-89b9-88484958f308": {
        "q": "¿Qué son los Criterios Comunes (Common Criteria)?",
        "a": "Un marco internacional para evaluar productos de seguridad, calificados EAL1-7",
        "x": "Los perfiles de protección definen los requisitos.",
        "wrong": [
          "Una norma de nube para alojar servicios de forma segura en todo el mundo",
          "Un algoritmo criptográfico para cifrar datos en reposo",
          "Una ley de privacidad que toda empresa debe obedecer"
        ]
      },
      "c08c3803-f7f9-47a9-8557-b07a8a10b1b1": {
        "q": "¿Qué extinción de incendios es mejor para centros de datos?",
        "a": "Agentes limpios (p. ej., FM-200) o rociadores de preacción, en este sistema",
        "x": "La preacción llena las tuberías solo tras la detección, lo que reduce los daños accidentales por agua.",
        "wrong": [
          "Rociadores de tubería húmeda, siempre llenos de agua a presión",
          "El halón, el gas antiguo ahora prohibido por dañar el ozono",
          "Mangueras de agua, dirigidas por los bomberos a las llamas"
        ]
      },
      "2d1aee54-6873-4400-955c-29ad01385b1c": {
        "q": "¿Por qué el código criptográfico debe ejecutarse en tiempo constante, sin importar el valor del secreto?",
        "a": "Para detener los ataques de canal lateral por tiempo — si el tiempo de ejecución varía con el secreto, un atacante puede extraerlo de mediciones de tiempo",
        "x": "Spectre y Meltdown explotaban la ejecución especulativa de la CPU.",
        "wrong": [
          "Para detener el phishing, que engaña a los usuarios con correos falsos",
          "Para detener la inyección SQL — el código de tiempo constante impide que las consultas a la base de datos filtren secretos por el tiempo que tarda cada consulta, ante un atacante que observa los tiempos de respuesta",
          "Para detener la fuerza bruta, que adivina contraseñas una y otra vez"
        ]
      },
      "b1b8b9cb-01c6-44f2-82bc-e90675c69b12": {
        "q": "Principio de diseño seguro: «fallar de forma segura» (fail securely) significa…",
        "a": "Ante una falla, el sistema vuelve por defecto a un estado seguro",
        "x": "También: valores seguros por defecto, privilegio mínimo, confianza cero, privacidad por diseño.",
        "wrong": [
          "Fallar rápido, colapsar ante el primer error",
          "Fallar abierto, dejar pasar a todos directamente por la puerta, en los hechos",
          "Nunca fallar, funcionar perfectamente para siempre sin una falla, para este despliegue"
        ]
      },
      "70911ed5-1f97-48b4-86da-e65a80328bc2": {
        "q": "¿Cuál es el compromiso entre longitud de clave y fortaleza de ECC frente a RSA?",
        "a": "ECC ofrece igual fortaleza con claves mucho más cortas",
        "x": "ECC de 256 bits ≈ RSA de 3072 bits.",
        "wrong": [
          "RSA siempre es más fuerte, sea cual sea el tamaño de clave",
          "Los mismos tamaños de clave para exactamente la misma fortaleza",
          "ECC necesita claves más largas que RSA para igualarlo"
        ]
      },
      "393127f2-3726-458b-b3bc-a60e37010797": {
        "q": "¿Qué usa un enfoque CPTED?",
        "a": "El diseño ambiental para disuadir el crimen: iluminación, líneas de visión y paisajismo",
        "x": "Crime Prevention Through Environmental Design.",
        "wrong": [
          "Solo cámaras, vigilando cada entrada todo el día",
          "Solo guardias, patrullando el terreno toda la noche",
          "Cifrado, revolviendo los datos para que nadie pueda leerlos"
        ]
      }
    }
  },
  "cissp-d3b": {
    "title": "Dominio 3: Arquitectura en profundidad (13 %)",
    "summary": "Ciclo de vida criptográfico y HSM, modelos en profundidad, evaluación, sistemas industriales y diseño físico.",
    "cards": {
      "cc870165-765c-42b0-b0f4-94c9c053bc04": {
        "q": "Los sistemas retirados comúnmente dejan ¿qué riesgo detrás?",
        "a": "Datos, cuentas, reglas y licencias huérfanas",
        "x": "Huérfanos son hallados por atacantes y auditores.",
        "wrong": ["Rendimiento más rápido para sistemas restantes", "Inventarios más limpios y menos hallazgos", "Revocación automática de todo acceso"]
      },
      "bce6eece-a581-49f2-87f4-2bd6d57f585f": {
        "q": "El ciclo de vida SI termina con ¿qué etapa?",
        "a": "Retiro y disposición del sistema en la práctica",
        "x": "El ciclo va de necesidades a disposición.",
        "wrong": ["Verificación y validación de la construcción, con la decisión registrada para revisión", "Transición a operaciones y soporte", "Diseño de arquitectura de componentes"]
      },
      "80b637df-7b69-41c7-97fc-05712fcf7641": {
        "q": "Un sitio de respaldo que comparte la llanura inundable principal es ¿qué?",
        "a": "No un verdadero sitio alterno para desastres",
        "x": "Huella de desastre compartida derrota la alternancia.",
        "wrong": ["Un sitio tibio con recuperación rápida lista, con la decisión registrada para revisión", "Un sitio frío esperando entrega del equipo", "Un sitio espejo con datos síncronos"]
      },
      "78a8f299-4036-404b-bfff-3f8b451205e8": {
        "q": "CPTED disuade intrusión usando ¿qué herramientas de diseño?",
        "a": "Iluminación, líneas de vista, paisajismo, territorio",
        "x": "El diseño ambiental expone y disuade intrusos.",
        "wrong": ["Firewalls, proxies, filtros y pasarelas", "Contraseñas, tokens, credenciales y biometría, con la decisión registrada para revisión", "Respaldos, réplicas, clústeres y conmutación"]
      },
      "6d326af4-c73e-4049-84fc-dcdccebdec69": {
        "q": "Los ataques de canal lateral filtran secretos por ¿qué?",
        "a": "Señales de tiempo, potencia o comportamiento de caché",
        "x": "Filtraciones de implementación rodean matemáticas fuertes.",
        "wrong": ["Patrones de frecuencia en texto cifrado débil", "Hashes robados reutilizados para autenticación, con la decisión registrada para revisión", "Tickets abusados en entornos Kerberos"]
      },
      "000f2e1e-0972-462b-b510-a7034a482d73": {
        "q": "Ataque de texto plano elegido significa que el atacante puede ¿qué?",
        "a": "Enviar mensajes elegidos y leer cifrados",
        "x": "Entradas controladas sondean el cifrado.",
        "wrong": ["Leer solo la salida cifrada interceptada, con la decisión registrada para revisión", "Medir tiempo durante el funcionamiento", "Perturbar hardware para filtrar claves"]
      },
      "b43b3a26-be05-4a8b-a699-b0dd1aaf27ae": {
        "q": "CRL y OCSP sirven ¿qué propósito PKI?",
        "a": "Revocar confianza en certificados comprometidos",
        "x": "La revocación retira confianza antes del vencimiento.",
        "wrong": ["Emitir certificados a nuevos solicitantes, con la decisión registrada para revisión", "Cifrar tráfico entre dos servidores", "Guardar claves privadas de propietarios"]
      },
      "2398d838-60cc-4937-8ed4-d95b64dab0d4": {
        "q": "Diffie-Hellman proporciona ¿qué servicio de seguridad?",
        "a": "Acuerdo de secreto compartido por canal no confiable",
        "x": "Acuerda claves; debe añadirse autenticación.",
        "wrong": ["Cifrado en volumen de grandes cantidades de datos, con la decisión registrada para revisión", "Firmas digitales que prueban origen del mensaje", "Hash que prueba solamente integridad de datos"]
      },
      "554d066c-48a5-44dc-89a4-f8aa57cc98b9": {
        "q": "Los datos deben quedar en el país y volver en cuatro horas. ¿Qué controles trazan?",
        "a": "Fijación regional, custodia de claves, restauración probada",
        "x": "Cada control responde a un requisito declarado.",
        "wrong": ["Herramientas de moda con replicación global", "Contraseñas más largas y concienciación anual", "Firewalls más grandes y conmutación de red más rápida, con la decisión registrada para revisión"]
      },
      "35c8e402-aa35-4b46-9446-0d9bce9696f4": {
        "q": "La selección de controles debería partir de ¿qué?",
        "a": "Requisitos de seguridad del sistema y modelo de amenazas",
        "x": "Traza requisitos a controles y luego pruébalos.",
        "wrong": ["Paquetes de proveedor y plazos de descuento", "Conjuntos de controles de pares copiados sin revisión", "Funciones de herramientas listadas en material comercial, con la decisión registrada para revisión"]
      },
      "4828e07f-163c-4a0b-9e9e-0214dbb27756": {
        "a": "Custodia HSM/KMS, separada de los datos, de esta manera",
        "q": "Una plataforma de pagos guarda su clave maestra en la misma base de datos que los datos de tarjeta cifrados, protegida solo por una contraseña de aplicación. ¿Cuál es la MEJOR corrección?",
        "wrong": [
          "Usar una contraseña de aplicación más larga y rotarla cada mes",
          "Cifrar la base dos veces con la misma clave",
          "Esconder la tabla de claves detrás de otro nombre de esquema"
        ],
        "x": "Claves y datos juntos derrotan el cifrado; la custodia en hardware y el control dividido son la respuesta gerencial."
      },
      "5493dee1-079c-4a2d-9a00-af05d1faff5b": {
        "a": "Control dual y conocimiento dividido",
        "q": "Durante una ceremonia de clave, un administrador genera, respalda y guarda solo la clave raíz para ahorrar tiempo. ¿Qué principio se viola?",
        "wrong": [
          "Privilegio mínimo para las cuentas de servicio de las aplicaciones",
          "Defensa en profundidad entre capas de red",
          "Fallar de forma segura ante un error del sistema"
        ],
        "x": "Las ceremonias existen para que la compromisión o la coacción de una persona no pueda entregar la clave."
      },
      "b28af46e-5a72-4c4a-9d97-6c4bcb607003": {
        "a": "Rechazarlo: usar algoritmos estándar, probados públicamente",
        "q": "Un proveedor propone un cifrado propietario más rápido que AES pero nunca analizado públicamente. ¿Mejor decisión?",
        "wrong": [
          "Aceptarlo si el proveedor firma un acuerdo de confidencialidad",
          "Aceptarlo solo para datos internos",
          "Aceptarlo con una clave más larga"
        ],
        "x": "Kerckhoffs: la seguridad descansa en la clave, no en un diseño secreto; la criptografía no revisada no está probada."
      },
      "d1c27f80-42f4-4bb9-9cc7-a1f00e6da9b7": {
        "a": "Agilidad criptográfica y migración poscuántica",
        "q": "La recolección «cosechar ahora, descifrar después» preocupa para registros que deben permanecer secretos 25 años. ¿Qué debe incluir la planificación?",
        "wrong": [
          "Contraseñas más largas en las cuentas de archivo",
          "Borrar los archivos después de un año sin importar la ley",
          "Pasar de AES a DES por velocidad"
        ],
        "x": "Los datos capturados hoy podrán descifrarse después; las vidas de secreto largas impulsan una migración temprana."
      },
      "76fe61d8-18e7-425a-a620-e66001abac84": {
        "a": "Celda segmentada, diodo de datos, lista de permitidos",
        "q": "Un controlador ICS no se puede parchear y usa un protocolo no autenticado. ¿Qué arquitectura compensa mejor?",
        "wrong": [
          "Ponerlo en la LAN corporativa detrás de un antivirus",
          "Dar a los operadores contraseñas de administrador compartidas",
          "Habilitar acceso remoto desde Internet para el soporte del proveedor"
        ],
        "x": "Controles compensatorios OT: segmentación y flujos unidireccionales cuando los equipos no se pueden endurecer."
      },
      "a194b650-b595-4ae5-b652-86bf4c04a284": {
        "a": "Las áreas sensibles pertenecen al núcleo protegido",
        "q": "El diseño de un edificio pone el centro de datos en la planta baja, junto a un vestíbulo público con muros de vidrio. ¿Falla principal?",
        "wrong": [
          "Demasiada luz natural para los servidores",
          "El personal del vestíbulo podría oír el ruido de los ventiladores",
          "El vidrio es caro de limpiar"
        ],
        "x": "CPTED y la seguridad física en capas ponen las joyas de la corona en el núcleo, no en el perímetro."
      },
      "fcd2e459-ab4a-46e5-a2d5-c6c8d8f29f80": {
        "a": "Más garantía de evaluación, no funciones más fuertes",
        "q": "Producto Criterios Comunes EAL4 contra producto EAL2: ¿qué prueba realmente un EAL más alto?",
        "wrong": [
          "EAL4 cifra cuatro veces más fuerte",
          "EAL4 está aprobado automáticamente para todos los gobiernos",
          "Los productos EAL2 siempre son inseguros"
        ],
        "x": "El EAL mide la profundidad de garantía de la evaluación, no la fuerza de las funciones."
      },
      "2edfdb02-758c-4b3b-a4e3-8a6604df6c60": {
        "a": "Fallar de forma segura hacia un estado predeterminado seguro",
        "q": "Un sistema se abre ante una falla cuando su servidor de licencias es inalcanzable, concediendo derechos de administrador a todos. ¿Qué principio de diseño se rompe?",
        "wrong": [
          "Economía de mecanismo",
          "Mediación completa",
          "Diseño abierto"
        ],
        "x": "Abrirse ante una falla convierte una caída en una escalación de privilegios."
      },
      "1cfc65a8-7430-43a4-b869-bf4722299434": {
        "a": "Lo bastante pequeño para verificarse / analizarse",
        "q": "Las propiedades del monitor de referencia son: a prueba de manipulación, siempre invocado y…",
        "wrong": [
          "Lo bastante rápido para tráfico en tiempo real, en este despliegue",
          "Escrito en un lenguaje seguro en memoria",
          "Respaldado cada noche en cinta"
        ],
        "x": "Las tres propiedades clásicas; un monitor enorme no puede ser confiable."
      },
      "57f958ef-d7b6-4838-9461-b7c6bc8f11ff": {
        "a": "Almacén de claves de la plataforma, ligado a biometría, tokens de vida corta",
        "q": "Una aplicación móvil guarda tokens de sesión en texto plano en el dispositivo. ¿Mejor corrección de arquitectura?",
        "wrong": [
          "Ofuscar el token con base64",
          "Esconder el archivo en una carpeta de caché",
          "Hacer los tokens más largos y permanentes"
        ],
        "x": "El almacenamiento respaldado por hardware y las vidas cortas limitan el impacto de un robo."
      },
      "ee1172ae-e952-47bf-8822-875f05390c3c": {
        "a": "BLP es solo confidencialidad, no integridad",
        "q": "Bell-LaPadula se elige para un sistema clasificado, pero los usuarios aún pueden corromper datos en su propio nivel. ¿Por qué?",
        "wrong": [
          "BLP se configuró con demasiados niveles",
          "Los usuarios necesitan habilitaciones más altas",
          "El monitor de referencia es demasiado pequeño"
        ],
        "x": "Los modelos resuelven una propiedad; los sistemas reales los combinan."
      },
      "9104588f-9624-4e32-a53a-d96a255cc91f": {
        "a": "Conserva tu propia clave (HYOK) en un HSM del cliente",
        "q": "Una carga de trabajo en la nube necesita claves a las que el proveedor no pueda acceder. ¿Qué opción encaja mejor?",
        "wrong": [
          "Claves gestionadas por el proveedor con una contraseña fuerte",
          "Cifrar las claves con otras claves del proveedor",
          "Guardar las claves en almacenamiento de objetos"
        ],
        "x": "HYOK mantiene la custodia fuera del proveedor; BYOK solo aún puede dejar que el proveedor use las claves."
      },
      "5afa4b2e-37a6-4a41-a2fa-d9fb0e82c6cf": {
        "a": "Implementación de tiempo constante y enmascarada, reevaluada",
        "q": "Se encuentra una fuga de canal lateral en una implementación de tarjeta inteligente. ¿Mejor respuesta?",
        "wrong": [
          "Aumentar solo la longitud de la clave",
          "Cambiar la política de PIN de la tarjeta",
          "Poner un cortafuegos frente al lector de tarjetas"
        ],
        "x": "Los canales laterales atacan la implementación, no las matemáticas."
      },
      "3859f639-6507-4700-aa50-22bbe9e75572": {
        "a": "Riesgo de descarga accidental; usar preacción/agente limpio",
        "q": "Un centro de datos usa rociadores de agua directamente sobre los bastidores, sin etapa de preacción. ¿Riesgo?",
        "wrong": [
          "El agua mejora la eficiencia de enfriamiento",
          "Los rociadores atraen atacantes",
          "La humedad ayuda a los discos duros"
        ],
        "x": "La seguridad de las personas primero, pero el diseño no debe hacer de la extinción la caída."
      },
      "9d31bc4c-3479-41e2-ac5f-466cf6893fd5": {
        "a": "Reevaluarse por solicitud, con el dispositivo y el contexto",
        "q": "Arquitectura de confianza cero: un usuario se autenticó esta mañana desde la oficina. La solicitud de la tarde a una aplicación sensible debería…",
        "wrong": [
          "Permitirse todo el día con el inicio de la mañana",
          "Exigir solo una contraseña más larga",
          "Permitirse porque la red de la oficina es confiable"
        ],
        "x": "Confianza cero: nunca confiar por ubicación o por una autenticación anterior sola."
      },
      "8ea578b0-e814-485c-8772-4899dd326ebc": {
        "a": "Segmentar, monitorear y corregir los requisitos de compra",
        "q": "Un dispositivo médico embebido tiene credenciales codificadas y una vida de 10 años. ¿Prioridad gerencial?",
        "wrong": [
          "Publicar las credenciales para que el personal pueda gestionarlo",
          "Conectarlo directamente a Internet para actualizaciones, para un uso general",
          "Ignorarlo porque no es una computadora"
        ],
        "x": "No puedes parchear tu salida; aísla ahora, corrige las reglas de compra después."
      },
      "607dd586-d16b-46ff-b89f-d6a09a240a4b": {
        "a": "Verificar, resellar o investigar, en conjunto",
        "q": "El arranque medido del TPM reporta un hash de firmware cambiado tras una actualización. ¿Manejo correcto?",
        "wrong": [
          "Desactivar el TPM permanentemente",
          "Ignorar todos los cambios de hash",
          "Reinstalar el sistema operativo en cada arranque"
        ],
        "x": "La atestación detecta el cambio; un cambio autorizado se vuelve a referenciar, uno inexplicado es un incidente."
      },
      "5021169f-8aca-41f5-bbe7-e02fcca80300": {
        "a": "Rechazarlo: mediación completa, ninguna ruta de atajo",
        "q": "Una revisión de diseño encuentra que un componente puede saltarse la verificación de acceso por rendimiento. ¿Veredicto?",
        "wrong": [
          "Aceptarlo si el atajo está documentado",
          "Aceptarlo solo para usuarios internos",
          "Aceptarlo si el registro está habilitado"
        ],
        "x": "Las excepciones por rendimiento se convierten en la ruta de ataque."
      },
      "1ffa3fb5-cb85-4563-9c1a-7412613ae70a": {
        "a": "Tratarla como compromisión: rotar y reenvolver ahora",
        "q": "La rotación de una clave está vencida y un administrador que se va pudo haber visto la clave. ¿Primera acción?",
        "wrong": [
          "Esperar la fecha de rotación anual",
          "Cambiar solo la contraseña del administrador",
          "Añadir monitoreo y conservar la clave"
        ],
        "x": "Una exposición sospechada termina la vida de la clave sin importar el calendario."
      },
      "51979844-2d3b-4a74-b3a8-2ae1b8d1d0f3": {
        "a": "Una huella de desastre compartida derrota la supervivencia",
        "q": "Elegir un sitio de respaldo justo al lado del sitio principal falla principalmente en qué objetivo?",
        "wrong": [
          "Menor latencia para la replicación",
          "Personal más barato",
          "Estacionamiento compartido"
        ],
        "x": "La distancia debe separar inundación, incendio, energía y eventos regionales."
      }
    }
  },
  "cissp-d4": {
    "title": "Dominio 4: Seguridad de comunicaciones y redes (13 %)",
    "summary": "Arquitectura de red segura, protocolos y canales.",
    "cards": {
      "dcd303b3-4d29-4768-a032-aeb884312209": {
        "q": "¿En qué capa OSI opera IPsec?",
        "a": "Capa 3 (red)",
        "x": "TLS suele ubicarse en las capas 4 a 6 según el modelo usado.",
        "wrong": [
          "Capa 2, la capa de enlace de datos",
          "Capa 4, la capa de transporte",
          "Capa 7, la capa de aplicación"
        ]
      },
      "646ef448-1710-479e-a8ef-9d6c81a91fb9": {
        "q": "¿IPsec AH o ESP?",
        "a": "AH = solo integridad y autenticación; ESP añade también confidencialidad",
        "x": "ESP es lo que usa la mayoría de las VPN.",
        "wrong": [
          "AH y ESP hacen exactamente el mismo trabajo",
          "AH cifra todo el paquete para un secreto total",
          "ESP no tiene integridad, el cifrado es todo lo que hace"
        ]
      },
      "62b824c8-62f6-4d53-9ca1-9756c643aa02": {
        "q": "Dos oficinas sucursales conectan sus puertas de enlace por Internet. ¿Qué modo IPsec usan y por qué no el modo transporte?",
        "a": "El modo túnel — cifra todo el paquete, incluidos los encabezados, entre puertas de enlace; el modo transporte protege solo la carga útil y es para hosts finales",
        "x": "Las VPN de sitio a sitio usan el modo túnel.",
        "wrong": [
          "El modo transporte — cifra todo el paquete entre las dos puertas de enlace, incluidos los encabezados, así que es la elección correcta para enlaces de sitio a sitio",
          "El modo túnel — cifra solo los encabezados, dejando la carga útil en texto claro",
          "Los modos transporte y túnel son idénticos, así que cualquiera funciona"
        ]
      },
      "47820687-d487-4b17-a53d-499fcfad20f5": {
        "q": "Un diseño de confianza cero aísla cada carga de trabajo con su propia política, de modo que comprometer un servidor no abre nada más. ¿Cómo se llama esto?",
        "a": "Microsegmentación — políticas finas que aíslan cargas de trabajo individuales",
        "x": "Un componente básico de la confianza cero, limita el movimiento lateral.",
        "wrong": [
          "Solo VLAN — separar el tráfico por puerto del conmutador, lo que aísla cada carga con su propia política igual que la microsegmentación",
          "Una gran red plana, donde todo puede alcanzar todo",
          "Una DMZ, una zona de amortiguación para servidores públicos"
        ]
      },
      "0daab239-1a23-4c51-b9c7-f932a76803f5": {
        "q": "¿Qué requiere EAP-TLS?",
        "a": "Certificados tanto en el cliente como en el servidor",
        "x": "El método 802.1X común más fuerte. PEAP necesita solo un certificado de servidor.",
        "wrong": [
          "Solo una contraseña compartida, una contraseña para todos los usuarios",
          "Sin certificados, solo nombres de usuario y contraseñas",
          "Solo un certificado de servidor, el cliente no necesita nada"
        ]
      },
      "d6c9842d-c4c6-4f0e-be80-0c8c60c70918": {
        "q": "¿Qué es la red convergente (p. ej., FCoE, iSCSI, VoIP)?",
        "a": "Almacenamiento, voz y otro tráfico sobre IP/Ethernet",
        "x": "Conveniente, pero amplía la superficie de ataque de esos servicios.",
        "wrong": [
          "Usar dos ISP para que uno pueda tomar el relevo del otro",
          "Fusionar las VLAN en un gran dominio de difusión",
          "Malla inalámbrica, puntos de acceso que se relevan entre sí"
        ]
      },
      "fbc0bc7c-c528-41f2-825f-eaccf7bc98a1": {
        "q": "¿Cuál es el beneficio de seguridad de un CDN?",
        "a": "Absorbe DDoS y protege los servidores de origen",
        "x": "A menudo se combina con un WAF en el borde.",
        "wrong": [
          "Cifra las bases de datos almacenadas en los servidores",
          "Reemplaza el IAM para todos los inicios de sesión de usuarios",
          "Impide que los correos de phishing lleguen a la bandeja de entrada"
        ]
      },
      "df6f041f-5505-480d-af05-a0209742c417": {
        "q": "¿Qué protocolo asegura las respuestas DNS con firmas?",
        "a": "DNSSEC",
        "x": "Proporciona integridad y autenticidad, no confidencialidad. DoH/DoT añaden cifrado.",
        "wrong": [
          "DoH",
          "SPF",
          "LDAPS"
        ]
      },
      "08b57fde-6be6-4820-ba6f-891478e167f2": {
        "q": "¿Cuál es el rol de un host bastión/de salto?",
        "a": "Un único punto de entrada endurecido y monitoreado",
        "x": "Cada vez más reemplazado por intermediarios ZTNA.",
        "wrong": [
          "Un balanceador de carga que reparte el tráfico entre servidores",
          "Un servidor DNS que resuelve nombres a direcciones, en este entorno",
          "Un host de respaldo en espera para conmutación por error"
        ]
      },
      "138b9303-1aaa-4346-a299-1662a08a6bf9": {
        "q": "¿Qué limita principalmente la segmentación de red?",
        "a": "El radio de impacto y el movimiento lateral",
        "x": "También es una técnica de reducción del alcance de PCI DSS.",
        "wrong": [
          "El ancho de banda, cuántos datos transportan los enlaces",
          "La latencia, cuánto tardan los paquetes en llegar",
          "Los costos de licencia del equipo de red"
        ]
      },
      "84c078e6-09cd-46e8-ae14-cb2958d4f707": {
        "q": "¿Qué reemplaza ZTNA?",
        "a": "El acceso VPN amplio da paso a un acceso por aplicación, consciente de la identidad",
        "x": "Zero Trust Network Access; los usuarios nunca llegan «a la red».",
        "wrong": [
          "Los cortafuegos por completo, eliminando de una vez todo control de red",
          "El MFA, el factor extra verificado al iniciar sesión",
          "El DNS, el servicio que resuelve nombres a direcciones"
        ]
      },
      "5d0d98d3-0b4e-414c-83dd-c166f1c00467": {
        "q": "¿Cuál es un riesgo clave de los dispositivos IoT en redes corporativas?",
        "a": "Dispositivos débiles, rara vez parcheados, que se convierten en puntos de pivote",
        "x": "Ponlos en segmentos aislados con salida estricta.",
        "wrong": [
          "Usan demasiada electricidad para el edificio",
          "Son demasiado rápidos para los conmutadores de red",
          "Necesitan direcciones IPv6 para comunicarse"
        ]
      }
    }
  },
  "cissp-d4b": {
    "cards": {
      "1086286a-95e0-4bd5-85b9-7002bbc2c846": {
        "a": "Los clientes no validaban el certificado del servidor de autenticación",
        "q": "El personal se conecta a un punto de acceso gemelo malvado con el SSID corporativo; la red real usa WPA3-Enterprise. ¿Por qué funcionó el gemelo?",
        "wrong": [
          "WPA3 está roto, así que cualquier punto de acceso puede suplantar la red real",
          "El SSID se transmitía, lo que permite a atacantes copiar el nombre de la red",
          "El personal usaba contraseñas débiles que el gemelo podía adivinar al conectar"
        ],
        "x": "La seguridad inalámbrica empresarial depende de que los clientes verifiquen ante quién se autentican. Sin validación de certificado, un gemelo convincente recoge credenciales."
      },
      "13e4949b-6bdb-4dc3-8bba-d2fdb9f25932": {
        "a": "DNS de salida descontrolado, y posible tunelización para exfiltración",
        "q": "Los terminales usan resolutores DNS-over-HTTPS externos aleatorios, y un host envía consultas TXT largas codificadas. Dos problemas son visibles; nómbralos.",
        "wrong": [
          "Resolución de nombres lenta, y un tipo de registro mal configurado en un host",
          "Vencimiento de certificados en los resolutores, y respuestas DNS sobredimensionadas",
          "Problemas de transición IPv6, y un host que prefiere la familia de direcciones equivocada"
        ],
        "x": "DNS es un canal, no solo una búsqueda. Resolutores aprobados, control de salida y monitoreo de consultas impiden que se vuelva un camino de salida sin inspección."
      },
      "1db340b3-3f06-4ab1-8956-3b7abc13dc04": {
        "a": "WPA3-Enterprise con certificados 802.1X por usuario, revocados al salir",
        "q": "Cada sitio comparte una clave precompartida WPA2, y un empleado que se va la conoce. ¿Qué diseño elimina este problema recurrente?",
        "wrong": [
          "Rotar la clave compartida cada mes y enviarla por correo a todo el personal actual",
          "Ocultar el SSID para que los exempleados no encuentren la red para unirse",
          "Filtrar por dirección MAC, que un empleado que se va no puede copiar ni suplantar"
        ],
        "x": "Una clave compartida convierte cada salida en una rotación de toda la red que rara vez ocurre. Las credenciales por usuario convierten la salida en una sola revocación."
      },
      "429a005c-5763-4620-baee-7a2759a19c27": {
        "a": "Acceso limitado en tiempo, por sistema, con MFA, aprobación y registro",
        "q": "Un proveedor tiene una VPN siempre activa hacia la red de producción para soporte ocasional. ¿Qué debe reemplazarla?",
        "wrong": [
          "Una contraseña mucho más fuerte en la cuenta del proveedor, rotada cada noventa días",
          "Una promesa escrita del proveedor de conectarse solo cuando sea necesario",
          "Mover la VPN a un puerto menos conocido para que los escáneres no la encuentren"
        ],
        "x": "La conectividad de terceros es privilegio permanente para personal ajeno. Concédela por incidente, por sistema, y vigílala."
      },
      "492d0505-547a-43f6-b2fc-9ca5153b7800": {
        "a": "Independencia: configuración y proceso compartidos son un destino compartido",
        "q": "Dos firewalls en alta disponibilidad recibieron el mismo empuje de reglas defectuoso y fallaron juntos. ¿Qué no proporcionó la redundancia?",
        "wrong": [
          "Ancho de banda: dos firewalls debieron absorber el empuje de reglas defectuoso",
          "Cifrado: el empuje de reglas debió cifrarse entre el par de firewalls",
          "Registro: la falla se habría evitado con registros de auditoría más completos"
        ],
        "x": "La redundancia elimina únicos puntos de falla solo cuando las fallas son independientes. Cambios escalonados, validación de configuración y caminos diversos importan tanto como la segunda caja."
      },
      "587d4432-8dfe-473c-9359-3cc9663ff406": {
        "a": "Flujo de datos, retención, acceso y consentimiento para grabaciones",
        "q": "Una herramienta de colaboración grabará y transcribirá cada reunión, guardando transcripciones con el proveedor. ¿Qué debe resolverse antes del despliegue?",
        "wrong": [
          "El ancho de banda de transcripción, para que la calidad no baje en horas pico",
          "La redacción del aviso de grabación, acorde con la plantilla de marca corporativa",
          "Licencias por asiento para cada empleado antes de la primera reunión grabada"
        ],
        "x": "Los canales multimedia crean registros. Clasificación, retención, uso por el proveedor y aviso a participantes son decisiones de diseño, no ajustes por descubrir después."
      },
      "6acb2346-e408-4f86-be50-4ad297e398ec": {
        "a": "Autorización de origen de ruta RPKI, más monitoreo de anuncios falsos",
        "q": "Otra red anuncia tu espacio de direcciones y el tráfico de tus servicios fluye al impostor. ¿Qué defensas encajan con este secuestro?",
        "wrong": [
          "Firma DNSSEC, para que los resolutores rechacen los anuncios de ruta falsos del impostor",
          "Certificados TLS, que impiden que el tráfico se enrute a la red equivocada",
          "Anycast solo, ya que el anuncio más cercano siempre gana el tráfico"
        ],
        "x": "BGP confía en los anuncios. La validación criptográfica de origen y el monitoreo externo son cómo se previenen y atrapan los secuestros."
      },
      "70da1187-7b65-4843-9dd6-04954a563961": {
        "a": "DHCP snooping con inspección ARP dinámica y seguridad de puertos",
        "q": "La suplantación ARP en la LAN de la oficina permite a una estación interceptar el tráfico de colegas. ¿Qué controles de switch atacan la causa raíz?",
        "wrong": [
          "Contraseñas de estación más fuertes, para que las sesiones interceptadas sigan protegidas",
          "Un switch más rápido, para que las respuestas ARP legítimas ganen la carrera",
          "Direcciones IP estáticas para todos, asignadas y documentadas a mano"
        ],
        "x": "ARP confía en quien responda. Vincular direcciones a puertos legítimos, aprendidos de DHCP snooping, elimina la oportunidad de suplantación."
      },
      "737c0f0d-daaa-45db-ad36-6567fa99377c": {
        "a": "El punto de inspección está ciego: detectar donde el texto plano es visible",
        "q": "El tráfico de aplicación ejecuta TLS dentro de un túnel IPsec sitio a sitio, y el IDS entre las pasarelas solo ve texto cifrado. ¿Cuál es el problema de diseño?",
        "wrong": [
          "El doble cifrado siempre duplica la seguridad, así que un IDS ciego no importa",
          "Quitar TLS para que el túnel solo proteja los datos de extremo a extremo",
          "Mover el IDS fuera del perímetro, donde el tráfico de internet es visible, en breve"
        ],
        "x": "Los protocolos multicapa ocultan el tráfico interno a los controles externos. El cifrado hace su trabajo; la arquitectura debe colocar la inspección en un terminal o un punto donde el protocolo interno sea legítimamente visible."
      },
      "747fc0b6-47f2-4f60-a029-c9473099a926": {
        "a": "Tráfico evadido no inspeccionado ni registrado; acéptalo o enrútalo",
        "q": "El personal remoto usa VPN de túnel dividido, así que el tráfico SaaS y DNS evade por completo la inspección de la empresa. ¿Cuál es la afirmación honesta del riesgo?",
        "wrong": [
          "El túnel dividido es seguro porque el túnel aún protege las aplicaciones internas",
          "El riesgo es solo rendimiento, pues el tráfico evadido puede sobrecargar enlaces domésticos",
          "La inspección aún aplica, porque el cliente VPN vigila todo el tráfico"
        ],
        "x": "El túnel dividido es una decisión de riesgo, no una ganancia gratuita de rendimiento. O los controles de terminal y la protección DNS cubren la evasión, o el tráfico va por el túnel."
      },
      "7ce6a830-4389-4d20-8745-436a64fa1bcb": {
        "a": "Cifrar señalización y medios (TLS/SRTP) y autenticar los registros",
        "q": "Las llamadas VoIP cruzan la LAN en texto claro y el sistema telefónico acepta registros SIP no autenticados. ¿Qué par de correcciones importa más?",
        "wrong": [
          "Priorizar la voz con QoS para que las llamadas sigan claras durante los picos diarios de congestión",
          "Ocultar la VLAN telefónica de las estaciones y confiar en esa separación",
          "Grabar todas las llamadas centralmente para investigar abusos después"
        ],
        "x": "La voz es un dato: escuchas, fraude telefónico y secuestro de registro siguen cuando señalización y medios están sin protección. Segmentar VLAN de voz ayuda pero no autentica a nadie."
      },
      "98e7c801-767e-42e6-8120-97fd1354cb3b": {
        "a": "ZTNA por aplicación con comprobaciones de postura, no un lugar en la LAN",
        "q": "Un portátil de contratista sin agente de terminal necesita una aplicación interna durante dos semanas. ¿Qué acceso encaja con el riesgo?",
        "wrong": [
          "Una VLAN con las mismas reglas que el personal, retirada al terminar el contrato",
          "Acceso VPN con contraseña fuerte",
          "Una cuenta de host bastión compartida con el equipo que supervisa el trabajo"
        ],
        "x": "El control de acceso a la red decide la admisión; el menor privilegio decide el alcance. Un terminal no gestionado gana una aplicación, no una red."
      },
      "a04804bd-2ee5-409e-88e9-c5b201eefc84": {
        "a": "Caer a un segmento de remediación restringido, nunca a acceso completo",
        "q": "Cuando el servidor RADIUS es inalcanzable, los puertos 802.1X se abren a acceso LAN completo para no interrumpir el trabajo. ¿Mejor diseño?",
        "wrong": [
          "Abrir es correcto, porque la disponibilidad de la LAN supera la autenticación",
          "Cerrar con cero acceso, incluido para el equipo que lo está reparando",
          "Guardar la última autenticación exitosa y confiar en ella indefinidamente"
        ],
        "x": "Abrir ante la falla convierte una caída de autenticación en acceso no autenticado. Un segmento limitado mantiene posible el trabajo básico sin conceder confianza."
      },
      "ace09219-7412-4823-9a5a-911d4b46f609": {
        "a": "Como transporte no confiable: mismo túnel, inspección y política que internet",
        "q": "Una sucursal usa 5G como internet de respaldo, y durante la conmutación el tráfico evade por completo el firewall de la casa matriz. ¿Cómo debe tratarse el enlace?",
        "wrong": [
          "Como red privada, porque el operador cifra el propio enlace de radio",
          "Como confiable para el tráfico SaaS, ya que el operador celular es un proveedor conocido",
          "Como excepción: la disponibilidad durante la conmutación supera la inspección, en esta configuración"
        ],
        "x": "El celular es un transporte, no una zona de confianza. La conmutación no debe convertirse silenciosamente en una evasión de política."
      },
      "b8de8b4f-4bd7-437c-87fb-42ebf5fde85e": {
        "a": "Usa fibra por resiliencia, pero cifra igual; el medio no es un control",
        "q": "Un enlace sensible cruza un conducto público. El equipo propone fibra en vez de cobre y nada de cifrado, ya que la fibra es difícil de interceptar. ¿Veredicto?",
        "wrong": [
          "Acéptalo, ya que la fibra no puede interceptarse sin romper el enlace",
          "Usa cobre en su lugar, porque los enlaces de cobre son más fáciles de monitorear",
          "Acéptalo para tráfico interno, que de todos modos no necesita confidencialidad"
        ],
        "x": "La fibra resiste mejor que el cobre las escuchas y la interferencia, pero el acceso físico derrota los supuestos sobre medios. La confidencialidad viene de la criptografía, no del tipo de cable."
      },
      "e49820c9-67ab-41a9-a08d-07c32bb47939": {
        "a": "Política gestionada centralmente, consciente de identidad, en cada salida",
        "q": "Las sucursales salen directamente a SaaS bajo SD-WAN, pero cada firewall de sucursal ha derivado a reglas distintas. ¿Qué restaura el control?",
        "wrong": [
          "Retroceder todo a la casa matriz, cueste lo que cueste en latencia para SaaS",
          "Dejar que las sucursales conserven reglas locales, pues el personal local conoce sus necesidades",
          "Bloquear SaaS en sucursales y exigir el centro de datos para cada sesión"
        ],
        "x": "SD-WAN y SASE mueven la aplicación al borde; la política debe moverse con ella, consistentemente, o la salida directa se vuelve cincuenta perímetros distintos."
      },
      "e8fcfdd6-bee5-468b-a93d-4abc78816448": {
        "a": "Aguas arriba: proveedor o limpieza absorbe el volumen antes del enlace, en este proceso",
        "q": "Un DDoS volumétrico satura el enlace de internet; el firewall local está sano pero inalcanzable. ¿Dónde debe vivir la mitigación?",
        "wrong": [
          "En un firewall mucho más grande, dimensionado para inspeccionar localmente todo el volumen de ataque",
          "En DNS, bajando los TTL de registros para alejar el tráfico del enlace",
          "En los servidores, con límites de velocidad que descartan rápido el exceso"
        ],
        "x": "No puedes filtrar tráfico que ya consumió tu ancho de banda. La defensa volumétrica se compra aguas arriba; la defensa de capa de aplicación puede vivir en el borde."
      },
      "ea4bbe2a-1a34-47d8-878c-7c6d5e8c490b": {
        "a": "Segmentar por función con política aplicada; QoS no es un control de seguridad",
        "q": "Voz, almacenamiento iSCSI y tráfico de usuarios comparten una LAN plana; las etiquetas QoS priorizan llamadas, pero cualquier estación puede llegar al arreglo de almacenamiento. ¿Mejor corrección?",
        "wrong": [
          "Añadir más clases QoS para priorizar el almacenamiento por encima del tráfico de usuarios",
          "Ocultar el arreglo de almacenamiento quitando su nombre DNS de la zona interna, con este enfoque",
          "Confiar en la LAN porque el tráfico convergente permanece dentro del edificio"
        ],
        "x": "Las redes convergentes ponen servicios distintos en un medio compartido, así que el aislamiento debe reintroducirse por diseño. La priorización maneja la congestión, nunca la autorización."
      },
      "ec07a3ec-4c2e-48f3-bcdd-267a3f46bb72": {
        "a": "Reemplázalo o aísla ahora; borde no parcheable es camino de intrusión",
        "q": "El firewall perimetral está al final de su vida: sin parches de seguridad por un año, pero aún pasa tráfico. ¿Respuesta gerencial?",
        "wrong": [
          "Consérvalo hasta que falle, ya que las reglas se revisaron el trimestre pasado",
          "Añade registro para que se detecte la explotación de las fallas sin parchar",
          "Muévelo detrás del nuevo firewall y consérvalo como segunda capa"
        ],
        "x": "El ciclo de vida del hardware es un control de seguridad. Un dispositivo de borde sin parches con fallas conocidas es una invitación, por bien configurado que esté."
      },
      "efe614d1-53ed-42fe-9626-546ba55a1c88": {
        "a": "Restringir el origen solo a la salida CDN, con recuperación autenticada",
        "q": "Los atacantes encontraron la dirección del servidor de origen detrás de una CDN y ahora lo atacan directamente, evadiendo el WAF. ¿Qué cierra el hueco?",
        "wrong": [
          "Mover el origen a una dirección nueva y mantener esa dirección completamente secreta",
          "Añadir una segunda CDN delante de la primera para absorber los ataques directos",
          "Limitar la velocidad del origen para frenar los ataques directos a un nivel seguro"
        ],
        "x": "Una CDN solo protege el tráfico que realmente pasa por ella. El origen debe rechazar a todos los demás."
      }
    },
    "summary": "Arquitectura y componentes de red seguros, canales protegidos, acceso remoto y de terceros, y mitigación de ataques de red.",
    "title": "Dominio 4: Comunicación y redes en profundidad (13 %)"
  },
  "cissp-d5": {
    "title": "Dominio 5: Gestión de identidades y accesos (13 %)",
    "summary": "Identificación, autenticación, autorización y ciclo de vida.",
    "cards": {
      "d0b6fc96-dc0f-4193-b925-ba02c396daef": {
        "q": "¿Cuál es el orden de los pasos del control de acceso?",
        "a": "Identificación, autenticación, autorización, trazabilidad",
        "x": "Reclamar una identidad, probarla, obtener permisos, quedar registrado.",
        "wrong": [
          "La autorización primero, luego la identificación, luego la autenticación",
          "Autenticación, identificación, registro, en ese orden",
          "La auditoría primero, antes de identificar a nadie"
        ]
      },
      "e527b0ef-bb95-41b1-b635-180f86ab9248": {
        "q": "El error biométrico de tipo I es…",
        "a": "Un falso rechazo (un usuario válido denegado)",
        "x": "El tipo II es la falsa aceptación, la falla de seguridad más grave.",
        "wrong": [
          "Una falsa aceptación, que deja entrar directamente a un impostor",
          "El error de cruce, donde las dos tasas se encuentran",
          "Una falla de registro, incapaz de registrar a un usuario"
        ]
      },
      "f1616684-34a1-4337-87f3-42734ff3a33a": {
        "q": "¿Qué es la tasa de error de cruce (CER)?",
        "a": "El punto donde las tasas de falso rechazo y falsa aceptación son iguales",
        "x": "CER más bajo = sistema biométrico más preciso.",
        "wrong": [
          "La tasa de error máxima que el sistema alcanza en la práctica",
          "El tiempo de registro, cuánto tarda inscribir a un usuario",
          "La tasa de rendimiento, cuántos usuarios pasan por hora"
        ]
      },
      "9f828fec-982e-4b02-85a6-67d04cfe67fa": {
        "q": "¿Cuál es el tercero de confianza de Kerberos?",
        "a": "El KDC (Key Distribution Center)",
        "x": "Incluye el servicio de autenticación y el servicio de concesión de tickets.",
        "wrong": [
          "La CA, que emite certificados a todos",
          "El servidor RADIUS, que verifica los inicios de sesión de red",
          "El cliente, que pide su propio ticket"
        ]
      },
      "ea98d4d4-2998-4ba0-ada1-06dd1e237de6": {
        "q": "¿Principal debilidad de Kerberos?",
        "a": "El KDC es un punto único de falla, en general",
        "x": "Un desfase de reloj de más de 5 minutos (por defecto) rompe la autenticación.",
        "wrong": [
          "Usa contraseñas en texto claro enviadas por la red",
          "No tiene tickets, solo nombres de usuario y contraseñas",
          "No puede usar cifrado AES"
        ]
      },
      "86b2b3ba-5e06-40c3-9d22-2bea66788ad0": {
        "q": "¿Qué es la identidad federada?",
        "a": "Confiar en identidades emitidas por el IdP de otra organización",
        "x": "SAML, OIDC y WS-Federation la implementan.",
        "wrong": [
          "Una contraseña compartida usada por todos en la empresa",
          "Una cuenta local creada solo en este sistema",
          "Una VPN, que tuneliza el tráfico a la oficina"
        ]
      },
      "267ae998-8f93-48ce-bb87-24f41e5b2633": {
        "q": "¿Qué es el acceso justo a tiempo (JIT)?",
        "a": "Derechos elevados solo cuando se necesitan, brevemente",
        "x": "Elimina el privilegio permanente.",
        "wrong": [
          "Inicios de sesión más rápidos, saltando el paso de la contraseña",
          "Derechos de administrador permanentes, concedidos el primer día",
          "Creación automática de cuentas para cada nuevo empleado"
        ]
      },
      "1f7bdb05-809e-4cc0-889e-b862c51ebd1a": {
        "q": "¿Por qué realizar revisiones periódicas de acceso?",
        "a": "Eliminar la acumulación de privilegios y las cuentas huérfanas, en los despliegues típicos",
        "x": "Los gerentes recertifican el acceso de su equipo.",
        "wrong": [
          "Para restablecer contraseñas, todas de una vez cada mes",
          "Para cumplir las reglas y normas DNS",
          "Para añadir usuarios lo más rápido posible"
        ]
      },
      "3d6e0895-9584-4633-9c34-35b09feb0657": {
        "q": "¿Qué aconseja el NIST SP 800-63B sobre contraseñas?",
        "a": "Favorecer la longitud, filtrar listas filtradas, sin rotación forzada",
        "x": "Cambia las contraseñas solo ante evidencia de compromiso.",
        "wrong": [
          "Forzar la rotación cada 30 días",
          "Exigir siempre caracteres especiales, en todas las contraseñas",
          "Máximo 8 caracteres, nunca se permiten contraseñas más largas"
        ]
      },
      "f1a2efb2-ec5a-421c-9a94-cef422ee221e": {
        "q": "¿Cuál es el control clave de la gestión de sesiones?",
        "a": "Tiempos de espera, tokens seguros y reautenticación para acciones sensibles",
        "x": "Invalida las sesiones al cerrar sesión y al cambiar la contraseña.",
        "wrong": [
          "Sesiones más largas que nunca expiran",
          "Sesiones compartidas usadas por todo el equipo, con un solo inicio de sesión para todos",
          "Identificadores de sesión en URL incrustados en enlaces"
        ]
      },
      "4d3ad850-727e-4900-a5a3-9355c4bea057": {
        "q": "¿Qué es una política de acceso condicional / basado en riesgo?",
        "a": "Ajustar los requisitos según el dispositivo, la ubicación y el riesgo",
        "x": "P. ej., exigir MFA desde dispositivos desconocidos, bloquear viajes imposibles.",
        "wrong": [
          "Las mismas reglas para todos los usuarios, sea cual sea el contexto o el riesgo",
          "Una verificación de contraseña con una política de bloqueo fija",
          "Bloquear todo el acceso remoto, para cada usuario"
        ]
      },
      "71a74866-0990-4d1f-8e54-227b0494ef96": {
        "q": "Un empleado pasó de Finanzas a Ventas hace seis meses y aún puede aprobar pagos en el sistema financiero. ¿Qué parte del ciclo de vida de identidad falló?",
        "a": "El proceso de traslado (mover), que debe retirar los derechos antiguos ante un cambio de rol",
        "x": "Cuando las personas cambian de rol, el acceso del rol antiguo debe retirarse, no solo añadirse el nuevo. Sin eso, se acumula el privilegio; las revisiones periódicas de acceso son la red de seguridad que lo atrapa.",
        "wrong": [
          "El proceso de salida (leaver), que maneja al personal que deja la empresa",
          "La verificación de identidad, que verifica la identidad de una persona al contratarla",
          "La política de contraseñas, que fija la complejidad de las contraseñas de usuario"
        ]
      },
      "5473aeac-3701-49b5-b7d2-ffa5640fbc83": {
        "q": "Un administrador de sistemas va a ser despedido por mala conducta. ¿Cuándo debe retirarse su acceso?",
        "a": "Cuando se comunica el despido, o justo antes",
        "x": "Un despido hostil es el momento de mayor riesgo: un interno privilegiado al que acaban de informarle podría hacer un daño serio. Coordina RR. HH. y TI para que el acceso termine cuando empieza la conversación.",
        "wrong": [
          "Al final del último día laboral programado del administrador",
          "Una vez que RR. HH. haya completado todo el papeleo de salida",
          "Dentro de la ventana estándar de desaprovisionamiento de 24 horas"
        ]
      },
      "5d4616c7-467b-4780-99ac-1710d258dfd9": {
        "q": "Los empleados deben iniciar sesión en una nueva aplicación SaaS con sus credenciales corporativas, y el proveedor nunca debe almacenar sus contraseñas. ¿Cuál es el MEJOR enfoque?",
        "a": "Federar mediante SAML u OIDC, con el IdP corporativo como proveedor de identidad",
        "x": "Con la federación, el usuario se autentica ante el proveedor de identidad de la empresa, y la aplicación SaaS recibe una aserción o token firmado en lugar de la contraseña.",
        "wrong": [
          "Sincronizar los hash de contraseñas corporativas en el directorio del proveedor SaaS",
          "Crear cuentas SaaS locales que reutilicen la contraseña corporativa de cada empleado",
          "Compartir una sola cuenta de servicio a través de la bóveda de contraseñas de la empresa"
        ]
      },
      "8201b24a-dedd-4030-b20a-f0dfbe88dc1b": {
        "q": "Una aplicación SaaS acepta aserciones SAML del proveedor de identidad de un cliente. ¿Qué DEBE verificar la aplicación antes de confiar en una aserción?",
        "a": "La firma del IdP, la audiencia y la ventana de tiempo",
        "x": "Una aserción sin firmar o sin verificar puede falsificarse o repetirse. El proveedor de servicio valida la firma contra el certificado del IdP, que la aserción está destinada a él y que está dentro de su ventana de tiempo.",
        "wrong": [
          "Que el navegador del usuario la envió por una conexión HTTPS",
          "Que el dominio del correo del usuario coincide con el de la empresa",
          "Que la aserción llegó dentro de un segundo del inicio de sesión"
        ]
      },
      "25ea836b-6ba9-4de5-bef1-f3884cb34495": {
        "q": "Los atacantes están pescando con phishing los códigos MFA de un solo uso de los empleados y retransmitiéndolos en tiempo real. ¿Qué autenticador resiste MEJOR este ataque?",
        "a": "Llaves de seguridad FIDO2 o llaves de acceso (passkeys) vinculadas al sitio real",
        "x": "Los autenticadores FIDO2 firman un desafío ligado al origen del sitio genuino, así que un sitio de phishing parecido no obtiene nada que pueda repetir. Cualquier código que un usuario pueda leer y teclear puede retransmitirse.",
        "wrong": [
          "Códigos de un solo uso por SMS enviados al teléfono registrado de cada empleado, para este sistema",
          "Códigos de seis dígitos de una aplicación autenticadora basada en tiempo (TOTP), en este esquema",
          "Enlaces de inicio de sesión de un solo uso enviados al correo del empleado"
        ]
      },
      "945940ff-0afa-4200-9972-313ce930b5b5": {
        "q": "Un hospital quiere que el acceso a los registros de pacientes dependa del rol del usuario, de si está tratando a ese paciente, de la hora del día y de dónde trabaja. ¿Qué modelo de control de acceso encaja MEJOR?",
        "a": "Control de acceso basado en atributos (ABAC)",
        "x": "ABAC evalúa políticas sobre atributos del sujeto, el recurso, la acción y el entorno, que es exactamente esta combinación. Los roles estáticos solos no pueden expresar «tratando a este paciente ahora».",
        "wrong": [
          "Control de acceso discrecional (DAC)",
          "Control de acceso basado en roles con roles fijos",
          "Control de acceso obligatorio (MAC) con etiquetas"
        ]
      },
      "950a7730-1986-4550-bd44-a56802564892": {
        "q": "En un sistema de defensa, los usuarios no pueden cambiar los permisos de nada de lo que crean, y el acceso depende solo de su autorización y de la etiqueta de clasificación de los datos. ¿Qué modelo se usa?",
        "a": "Control de acceso obligatorio (MAC)",
        "x": "En MAC el sistema aplica el acceso comparando autorizaciones con etiquetas, y los usuarios, incluso los propietarios, no pueden conceder acceso por sí mismos.",
        "wrong": [
          "Control de acceso discrecional (DAC)",
          "Control de acceso basado en reglas en un cortafuegos",
          "Control de acceso basado en atributos (ABAC)"
        ]
      },
      "81a9f3fb-9dd5-42d9-8bfd-c90fab2c249c": {
        "q": "En un recurso compartido de archivos, el creador de cada archivo decide quién más puede abrirlo. ¿Cuál es el riesgo PRINCIPAL de este arreglo?",
        "a": "Los propietarios pueden compartir de más sin supervisión central",
        "x": "Esto es control de acceso discrecional. Es flexible, pero el acceso se extiende a discreción de cada propietario, y el malware que se ejecuta como el usuario hereda el mismo poder.",
        "wrong": [
          "Los usuarios no pueden compartir archivos con colegas que los necesitan",
          "Cada decisión de acceso debe aprobarla un equipo central",
          "Las etiquetas de archivos debe asignarlas un administrador de seguridad"
        ]
      },
      "ecf91130-f110-4011-b7ec-9f84f65bc0d6": {
        "q": "Seis administradores comparten una contraseña root para los servidores de producción. ¿Cuál es la MEJOR mejora?",
        "a": "Gestión de acceso privilegiado (PAM) con cuentas nominales individuales",
        "x": "Una credencial compartida destruye la trazabilidad: nadie puede decir qué administrador hizo qué. PAM da a cada persona su propio acceso, con extracción, rotación y sesiones grabadas.",
        "wrong": [
          "Rotar la contraseña root compartida cada mes y decírsela a todos",
          "Escribir la contraseña root y guardarla en la caja fuerte de la oficina, en un entorno típico",
          "Permitir que la cuenta root compartida inicie sesión solo en horario laboral"
        ]
      },
      "0a6d6c65-eb88-4e29-900a-99becf2ca985": {
        "q": "Una auditoría encuentra 40 cuentas activas de contratistas cuyos contratos terminaron hace meses. ¿Cuál es la corrección a largo plazo MÁS eficaz?",
        "a": "Desaprovisionamiento automático desde las fechas de fin de contrato, más recertificación",
        "x": "Desactivar las 40 cuentas corrige solo el hallazgo de hoy. Vincular el ciclo de vida de las cuentas a una fuente autorizada de fechas de fin de contrato, con los gerentes recertificando el acceso, evita que se repita.",
        "wrong": [
          "Desactivar las 40 cuentas a mano y cerrar el hallazgo de auditoría",
          "Acortar el período de expiración de contraseñas para todas las cuentas de contratistas, en el caso descrito",
          "Exigir autenticación multifactor en cada cuenta de contratista"
        ]
      },
      "04493161-7f62-485c-8a9c-b0ba260cd9cf": {
        "q": "Después de que el reloj de un host de virtualización se desvió diez minutos, los usuarios de los controladores de dominio que ejecuta de repente no pueden autenticarse con Kerberos. ¿Cuál es la causa MÁS probable?",
        "a": "El desfase de reloj supera la tolerancia de Kerberos, cinco minutos por defecto",
        "x": "Los tickets Kerberos llevan marcas de tiempo para evitar la repetición, así que los clientes y el KDC deben coincidir en la hora. Sincroniza los relojes con una fuente de tiempo confiable mediante NTP.",
        "wrong": [
          "Los tickets de concesión de tickets han alcanzado su edad máxima de renovación",
          "Las contraseñas de los usuarios expiraron en el mismo momento en que el reloj se desvió",
          "Los controladores de dominio perdieron sus certificados TLS cuando cambió la hora"
        ]
      },
      "4986bb08-bf8a-4ed1-8a0c-b9076b35e86d": {
        "q": "Una empresa contrata personal totalmente remoto y debe emitirle credenciales para sistemas sensibles. ¿Qué paso de verificación de identidad es el MÁS fuerte?",
        "a": "Verificar una identificación oficial de forma autorizada, con una comprobación en vivo supervisada",
        "x": "La verificación fuerte comprueba que la evidencia es genuina y que la persona que la presenta es su propietaria (como en el NIST SP 800-63A en IAL2 o superior). Las copias escaneadas enviadas por correo y los perfiles sociales no prueban ninguna de las dos cosas.",
        "wrong": [
          "Pedir a cada nuevo empleado que envíe por correo una copia escaneada de su pasaporte a RR. HH, en uso normal.",
          "Enviar la primera contraseña al correo personal de la solicitud",
          "Confirmar la identidad del empleado desde sus perfiles públicos en redes sociales"
        ]
      },
      "15d0ade1-91e6-43ec-8a6c-296f05555e1a": {
        "q": "A la cuenta de servicio de una aplicación se le dieron derechos de administrador de dominio «para evitar errores de permisos». ¿Qué debe exigir el gerente de seguridad?",
        "a": "Solo los derechos que necesita, en una cuenta gestionada con rotación automática",
        "x": "Una cuenta de servicio comprometida hereda cada derecho que tiene. Concede solo lo que la aplicación necesita y usa una cuenta de servicio gestionada para que la credencial rote sin que un humano la conozca.",
        "wrong": [
          "Mantener los derechos de administrador de dominio pero darle una contraseña más larga y fuerte",
          "Mantener los derechos de administrador de dominio pero permitir el inicio de sesión solo desde ese servidor",
          "Mantener los derechos de administrador de dominio y revisar sus registros de actividad una vez al año"
        ]
      },
      "0405392d-c132-4b69-b265-26288373fb9e": {
        "q": "Los clientes usan un sitio de banca en línea en quioscos públicos compartidos, y las sesiones quedan abiertas después de que se van. ¿Qué control reduce MEJOR el riesgo?",
        "a": "Tiempos de espera de sesión más reautenticación para transferencias",
        "x": "Los tiempos de espera cortos limitan cuánto puede reutilizarse una sesión abandonada, y la reautenticación protege las acciones que más importan incluso dentro de una sesión activa.",
        "wrong": [
          "Contraseñas más largas y complejas exigidas para cada cliente",
          "Un desafío CAPTCHA mostrado en la página de inicio de sesión del banco",
          "Cifrar la cookie de sesión con un algoritmo más fuerte"
        ]
      },
      "c8ad0afb-be1a-4257-b02d-c136a8ad79ea": {
        "q": "Los atacantes están bloqueando deliberadamente a cada usuario enviando contraseñas incorrectas contra todos los nombres de usuario. ¿Cuál es la MEJOR manera de mantener la protección contra fuerza bruta sin permitir esto?",
        "a": "Retardos progresivos y comprobaciones de riesgo, no bloqueos duros",
        "x": "Los bloqueos duros convierten la defensa en una herramienta de denegación de servicio. La limitación de velocidad, la reputación de IP y dispositivo, y los desafíos reforzados ralentizan la adivinación sin permitir que un atacante bloquee a todos.",
        "wrong": [
          "Desactivar por completo el bloqueo de cuentas y la limitación de inicios fallidos",
          "Bloquear cada cuenta permanentemente tras tres intentos fallidos",
          "Obligar a cada usuario a cambiar su contraseña una vez por semana, para este servicio"
        ]
      }
    }
  },
  "cissp-d5b": {
    "title": "Dominio 5: Identidad y acceso en profundidad (13 %)",
    "summary": "Ciclo de vida de identidades y aprovisionamiento, modelos de acceso, federación y tokens, ataques a credenciales.",
    "cards": {
      "65127381-34d1-4c96-905f-db5633d7fe24": {
        "a": "Acumulación de privilegios; los eventos de traslado deben disparar el retiro y la revisión del acceso anterior",
        "q": "Una empleada se traslada de departamento y conserva el acceso de su equipo anterior mientras gana el del nuevo. Con los años, ¿cómo se llama este patrón y qué lo previene?",
        "wrong": [
          "Inactividad de cuenta; la rotación anual de contraseñas lo previene",
          "Separación de funciones; un segundo aprobador lo previene",
          "Deriva de federación; reemitir afirmaciones lo previene"
        ],
        "x": "El acceso añadido en cada traslado y nunca retirado se acumula muy por encima de la necesidad de saber. La corrección del ciclo de vida es el ajuste impulsado por eventos más la recertificación."
      },
      "0146bab8-d04a-42f5-baab-90dbf88604a1": {
        "a": "El proceso de salida: la terminación de RR. HH. no disparó el desaprovisionamiento",
        "q": "La cuenta de un administrador despedido se encuentra aún habilitada tres semanas después. ¿Qué control falló PRIMERO?",
        "wrong": [
          "La política de contraseñas, porque la contraseña no había vencido",
          "El cortafuegos, porque la cuenta aún podía llegar a la red",
          "El calendario de respaldos, porque la cuenta fue restaurada"
        ],
        "x": "El desaprovisionamiento debe impulsarlo la fuente autoritativa (RR. HH.), no alguien que recuerde avisar a TI. Las revisiones son la red de seguridad, no el control principal."
      },
      "42200286-68e7-4334-a4cf-a7115b88967c": {
        "a": "Desactivarla y revocar sesiones y tokens activos",
        "q": "Cuando un empleado se va, ¿cuál es el primer paso técnico correcto para su cuenta?",
        "wrong": [
          "Borrar la cuenta y su buzón de inmediato",
          "Cambiar la contraseña y dársela a su gerente",
          "Retirarla de todos los grupos pero dejarla habilitada"
        ],
        "x": "Desactivar detiene los inicios nuevos y revocar sesiones mata los existentes. Borrar primero puede destruir evidencia de auditoría y puede ser irreversible."
      },
      "23224b74-28d9-4671-9484-92844459c111": {
        "a": "El propietario de la aplicación/los datos",
        "q": "¿Quién debería aprobar el acceso de un usuario a una aplicación financiera?",
        "wrong": [
          "La mesa de ayuda de TI, ya que aprovisiona cuentas",
          "El colega más cercano del usuario en finanzas",
          "El CISO personalmente, para cada solicitud"
        ],
        "x": "Los propietarios autorizan el acceso a sus activos; TI implementa la decisión. La aprobación del gerente apoya la solicitud pero no reemplaza la autorización del propietario."
      },
      "7db16ddf-b048-4641-b22f-a5ed25b3230c": {
        "a": "Control de acceso discrecional (DAC)",
        "q": "Una propietaria de datos decide personalmente qué colegas pueden leer su carpeta de proyecto. ¿Qué modelo es este?",
        "wrong": [
          "Control de acceso obligatorio (MAC)",
          "Control de acceso basado en roles (RBAC)",
          "Control de acceso basado en atributos (ABAC)"
        ],
        "x": "En DAC el propietario concede acceso a su discreción. MAC impondría etiquetas centrales; RBAC decidiría por rol laboral."
      },
      "bc2d6a5c-b8ff-4343-94db-91c6c99c2a56": {
        "a": "Control de acceso basado en atributos (ABAC)",
        "q": "El acceso se concede solo si departamento = Finanzas, dispositivo gestionado, ubicación nacional y monto bajo un límite. ¿Qué modelo?",
        "wrong": [
          "Control de acceso basado en roles (RBAC), en el caso presente",
          "Control de acceso discrecional (DAC)",
          "Control de acceso obligatorio (MAC)"
        ],
        "x": "Las decisiones que sopesan atributos del sujeto, del recurso y del entorno son ABAC. RBAC solo no puede expresar dispositivo, lugar y monto."
      },
      "646fc4ac-1b39-4aa9-b92b-f20123d6d3ae": {
        "a": "Control de acceso obligatorio (MAC)",
        "q": "En un sistema clasificado, un usuario con habilitación Secreto no puede leer datos Alto Secreto aunque el propietario quiera compartirlos. ¿Qué modelo?",
        "wrong": [
          "Control de acceso discrecional (DAC)",
          "Control de acceso basado en roles (RBAC)",
          "Control de acceso basado en riesgo"
        ],
        "x": "Las etiquetas y habilitaciones centrales prevalecen sobre la discreción del propietario en MAC. Esa rigidez es el punto donde gobierna la clasificación."
      },
      "b0b0e2f6-472d-41ab-b5c5-d1b1095bbef2": {
        "a": "Separación de funciones; rechazar la combinación tóxica al momento del aprovisionamiento, en principio",
        "q": "La misma persona puede crear un proveedor y aprobar pagos a ese proveedor. ¿Qué principio se viola y dónde debe aplicarse?",
        "wrong": [
          "Privilegio mínimo; aplicarlo en la auditoría anual",
          "Necesidad de saber; aplicarlo con etiquetas de datos",
          "Defensa en profundidad; aplicarlo en el cortafuegos"
        ],
        "x": "Crear y pagar en las mismas manos habilita el fraude. Prevenir la combinación supera esperar que una revisión posterior lo note."
      },
      "c4c05df3-dc51-44cd-b4d3-50cdb34e4d20": {
        "a": "Elevación justo a tiempo: temporal, ligada a la tarea, aprobada y registrada",
        "q": "Los administradores poseen derechos permanentes de administrador de dominio «por si acaso». ¿Cuál es el MEJOR reemplazo?",
        "wrong": [
          "Una cuenta de administrador compartida con una contraseña muy larga",
          "Derechos de administrador solo entre semana",
          "Renombrar las cuentas de administrador con nombres oscuros"
        ],
        "x": "El privilegio permanente significa que cualquier cuenta robada es un dominio robado. El justo a tiempo concede derechos por una ventana acotada y luego los retira."
      },
      "3c806fa3-a460-41bc-95f0-6479d575d983": {
        "a": "La recuperación de cuenta es más débil que la autenticación que reemplaza",
        "q": "Una mesa de ayuda restablece la MFA tras pedir solo un número de empleado, impreso en las credenciales. ¿Cuál es la falla central?",
        "wrong": [
          "Los números de empleado deberían ser más largos",
          "Los restablecimientos de MFA solo deberían ocurrir los lunes",
          "Las credenciales no deberían mostrar fotografías"
        ],
        "x": "Los atacantes toman la ruta más fácil. La verificación de recuperación y restablecimiento debe ser al menos tan fuerte como la inscripción y el inicio."
      },
      "52bdcc65-9fc0-43bf-9b77-2122bd3a08ca": {
        "a": "Coincidencia de número / mostrar contexto en el aviso, más reporte del usuario de avisos inesperados, en el caso presente",
        "q": "Los usuarios siguen aprobando avisos push de MFA que no iniciaron, tarde en la noche. ¿Qué corrección ataca el ataque real?",
        "wrong": [
          "Contraseñas más cortas y sesiones más largas para que los inicios nocturnos se sientan más rápidos y los avisos aparezcan menos",
          "Más avisos push para que los usuarios practiquen",
          "Retirar la MFA de los inicios nocturnos"
        ],
        "x": "Esto es fatiga de MFA. Exigir que el usuario ingrese un número mostrado en la pantalla de inicio rompe la aprobación ciega."
      },
      "dace576d-6fb3-4d1c-a5a9-da6756678a93": {
        "a": "La respuesta está ligada al origen del sitio real, de modo que una página imitadora no recibe nada reutilizable",
        "q": "¿Por qué las llaves de seguridad FIDO2 y las llaves de acceso resisten el phishing mejor que los códigos de un solo uso?",
        "wrong": [
          "Generan códigos de un solo uso mucho más largos que los SMS, de modo que adivinar o retransmitir un código tarda demasiado",
          "Cambian cada 30 segundos",
          "Exigen una huella digital cada vez"
        ],
        "x": "Un código puede escribirse en un sitio falso y retransmitirse. Una firma ligada al origen no puede reutilizarse hacia el servicio genuino."
      },
      "70b7cefd-d936-4015-8858-a5fc84228aea": {
        "a": "OAuth delega autorización (qué puede hacer la app); los tokens ID de OIDC prueban autenticación (quién)",
        "q": "Una aplicación acepta un token de acceso OAuth como prueba de quién es el usuario. ¿Cuál es el error de categoría?",
        "wrong": [
          "Los tokens OAuth vencen demasiado rápido para la identidad",
          "OAuth solo funciona con SAML",
          "Los tokens de acceso deben cifrarse con la contraseña del usuario"
        ],
        "x": "Los tokens de acceso son permiso con alcance para actuar, no afirmaciones de identidad. Usa OIDC para «quién», OAuth para «cuánto»."
      },
      "a6f7528d-563a-4347-abcb-e24904bb0e51": {
        "a": "La verificación de audiencia (y emisor/vencimiento) por la parte que confía",
        "q": "Una afirmación SAML emitida para el portal de RR. HH. se reutiliza con éxito contra el portal de finanzas. ¿Qué validación faltaba?",
        "wrong": [
          "La verificación de complejidad de contraseña",
          "La coincidencia biométrica en el portal",
          "La validación DNSSEC del nombre del portal"
        ],
        "x": "Las afirmaciones se emiten para una audiencia específica. Un servicio que se salta la validación de audiencia acepta tokens destinados a otra persona."
      },
      "34fa22d5-4923-41a9-a572-0e2da7d47b3b": {
        "a": "Pulverización de contraseñas; limitación entre cuentas, filtrado de contraseñas filtradas/comunes y MFA",
        "q": "Atacantes prueban tres contraseñas comunes contra 50 000 cuentas, manteniéndose bajo cada umbral de bloqueo. ¿Qué ataque es este y qué lo atenúa?",
        "wrong": [
          "Credential stuffing; nombres de usuario más largos lo atenúan",
          "Pass-the-hash; desactivar SMB lo atenúa",
          "Ticket dorado; la sincronización de relojes lo atenúa"
        ],
        "x": "El spraying reparte las adivinanzas para esquivar el bloqueo por cuenta. La detección debe vigilar entre cuentas, no una a la vez."
      },
      "4edcbeb5-d461-4500-8b47-db7be801eb63": {
        "a": "Credential stuffing; filtrado de contraseñas filtradas más MFA, porque la reutilización es la causa raíz",
        "q": "Pares usuario–contraseña filtrados de un sitio no relacionado se reutilizan a gran escala contra tu portal. ¿Qué ataque y qué control golpea su causa raíz?",
        "wrong": [
          "Pulverización de contraseñas; el bloqueo de cuenta golpea la causa raíz",
          "Secuestro de sesión; cookies más cortas golpean la causa raíz",
          "Seguir a alguien por la puerta; las esclusas golpean la causa raíz"
        ],
        "x": "El stuffing apuesta a que las contraseñas se reutilizan. Filtrar contraseñas nuevas contra listas de filtraciones y exigir MFA elimina el beneficio."
      },
      "3aeaab04-0057-4993-a14d-185228110867": {
        "a": "El phishing con adversario en el medio robó la cookie de sesión después de la MFA, en este escenario",
        "q": "Una usuaria completa la MFA en un sitio imitador convincente y el atacante actúa de inmediato en su sesión real. ¿Qué pasó?",
        "wrong": [
          "La semilla de MFA fue forzada por fuerza bruta",
          "El desfase de reloj de Kerberos dejó entrar al atacante",
          "La contraseña fue pulverizada con éxito"
        ],
        "x": "El proxy retransmitió el inicio real y conservó la sesión autenticada. La ligadura del token, las sesiones cortas y los factores resistentes al phishing defienden lo que sigue al inicio."
      },
      "7773efa2-27af-4af2-9686-092602e32b1f": {
        "a": "Contraseñas únicas de administrador local por máquina y administración por niveles",
        "q": "Una estación de trabajo comprometida entrega un hash que inicia sesión al atacante en cada servidor como administrador local. ¿Qué dos correcciones importan más?",
        "wrong": [
          "Nombres de host más largos e IP estáticas",
          "Desactivar respaldos y habilitar Telnet",
          "Cuentas de administrador compartidas con rotación mensual"
        ],
        "x": "El pass-the-hash se propaga porque la misma credencial es válida en todas partes. La unicidad y los niveles contienen una sola compromisión."
      },
      "4315763e-5779-45c9-82a0-169c14bd53a5": {
        "a": "Asignar un propietario, limitar los derechos a la necesidad, rotar el secreto a custodia gestionada y revisarla como una identidad humana",
        "q": "Una cuenta de servicio que opera un archivo crítico tiene una contraseña de cinco años, ningún propietario nombrado y derechos completos de base de datos. ¿Cuál es la respuesta gerencial?",
        "wrong": [
          "Dejar la cuenta sin cambios indefinidamente, porque rotar su contraseña podría romper las tareas del archivo",
          "Compartir la contraseña con todo el equipo por resiliencia",
          "Renombrar la cuenta para que los atacantes no puedan adivinarla"
        ],
        "x": "Las identidades no humanas son identidades. Las cuentas de servicio sin propietario, sin rotación y con privilegios excesivos son huérfanas con llaves."
      },
      "b71164d6-c8d0-4487-8cbb-495303609953": {
        "a": "TACACS+",
        "q": "Para administrar dispositivos de red con autorización por comando y cargas útiles cifradas, ¿qué protocolo encaja mejor?",
        "wrong": [
          "RADIUS, porque cifra todo",
          "LDAP, porque los directorios administran dispositivos",
          "SNMPv1, porque es simple"
        ],
        "x": "TACACS+ separa autenticación, autorización y registro y cifra toda la carga útil, lo que encaja en la administración de dispositivos. RADIUS se centra en el acceso a la red."
      }
    }
  },
  "cissp-d6": {
    "title": "Dominio 6: Evaluación y pruebas de seguridad (12 %)",
    "summary": "Auditorías, evaluación de vulnerabilidades, pruebas de penetración y métricas.",
    "cards": {
      "4cc8961e-9b06-4607-8b8c-a585c6962d52": {
        "q": "¿Evaluación de vulnerabilidades o prueba de penetración?",
        "a": "Encontrar y clasificar debilidades o explotarlas activamente",
        "x": "Las pruebas de penetración prueban el impacto; ambas necesitan autorización.",
        "wrong": [
          "La evaluación y la prueba de penetración son el mismo ejercicio",
          "La prueba de penetración es pasiva, solo lee e informa",
          "Las evaluaciones explotan cada debilidad que encuentran"
        ]
      },
      "9ff5df06-d447-4194-a087-29e4cc2a1f1d": {
        "q": "¿Auditoría de primera, segunda o tercera parte?",
        "a": "Auditoría interna por personal propio; auditoría del cliente; auditoría de una firma independiente",
        "x": "Las auditorías de primera parte son internas; las de segunda parte son externas pero de una parte interesada; las de tercera parte son independientes y tienen el mayor peso.",
        "wrong": [
          "Las auditorías de primera, segunda y tercera parte son idénticas",
          "La de tercera parte es interna, hecha por el personal de la empresa",
          "Segunda parte significa solo en sitio, nunca a distancia"
        ]
      },
      "901a148a-ed4e-438c-9426-508a70b17032": {
        "q": "¿SOC 1, SOC 2 o SOC 3?",
        "a": "Controles financieros o controles de seguridad/confianza (detallados) o resumen público",
        "x": "SOC 2 cubre los Trust Services Criteria.",
        "wrong": [
          "Tres niveles de gravedad — riesgo bajo, medio y alto — aplicados a cada hallazgo",
          "Tres niveles de SIEM: básico, estándar y premium",
          "SOC 1, 2 y 3 son el mismo informe"
        ]
      },
      "9ecd31cb-ba9e-4114-b28a-de3cff5d4cc2": {
        "q": "¿Qué es el monitoreo de transacciones sintéticas?",
        "a": "Actividad de usuario simulada y programada que prueba la disponibilidad",
        "x": "El monitoreo de usuarios reales (RUM) observa a usuarios de verdad.",
        "wrong": [
          "Entradas falsas de registro escritas para confundir a los analistas del SIEM",
          "Una prueba de penetración contra los sistemas de producción",
          "Solo una prueba de carga, golpeando fuerte los servidores"
        ]
      },
      "e1c96cc3-9d30-4516-8c7e-50e9b6d8f7dd": {
        "q": "¿Qué es el fuzzing?",
        "a": "Alimentar entradas malformadas para encontrar fallos",
        "x": "El fuzzing por mutación altera entradas válidas; el fuzzing por generación construye desde una especificación.",
        "wrong": [
          "Revisión de código, leer cada línea a ojo",
          "Pruebas unitarias, verificar cada función sola",
          "Análisis estático, escanear código sin ejecutarlo, para este fin"
        ]
      },
      "5b8a679e-918d-4043-8271-7c6c7bb2d13a": {
        "q": "¿Qué es la prueba de casos de abuso (misuse case)?",
        "a": "Probar cómo un atacante podría abusar de la funcionalidad",
        "x": "La contraparte adversarial de los casos de uso.",
        "wrong": [
          "Prueba de carga, inundar la página de inicio de sesión con usuarios falsos",
          "Prueba de usabilidad, mirar a usuarios reales luchar con ello",
          "Prueba de regresión, volver a ejecutar pruebas viejas tras cada cambio"
        ]
      },
      "6e9ac107-42b6-4e38-b217-34243f176e89": {
        "q": "¿Qué son los KPI y los KRI?",
        "a": "Indicadores de desempeño (resultados pasados) o indicadores de riesgo (alertas tempranas)",
        "x": "Informa ambos a la dirección en términos del negocio.",
        "wrong": [
          "Los KPI y los KRI siguen las mismas medidas",
          "Los KRI miden los ingresos, mes tras mes",
          "Los KPI predicen el riesgo antes de que ocurra"
        ]
      },
      "3392c8a5-b839-4c30-97e7-e89aefa80bd9": {
        "q": "¿Qué es la cobertura de código frente a la prueba de interfaces?",
        "a": "El código ejercitado por las pruebas o las interacciones entre componentes",
        "x": "La prueba de interfaces cubre API, interfaces de usuario e interfaces físicas.",
        "wrong": [
          "La cobertura y la prueba de interfaces son lo mismo",
          "La cobertura prueba interfaces, haciendo clic en cada botón",
          "La interfaz cuenta las líneas de código en total"
        ]
      },
      "d14e9414-e11a-41b6-90a4-3d0796cdc8ef": {
        "q": "¿Qué es una simulación de brechas y ataques (BAS)?",
        "a": "Emulación de ataques automatizada, continua y segura para validar controles",
        "x": "Complementa las pruebas de penetración periódicas.",
        "wrong": [
          "Una brecha real, con datos reales robados por atacantes",
          "Un ejercicio de mesa, recorrer el plan de incidentes juntos en equipo",
          "Una revisión de código, leer cada línea a ojo con cuidado"
        ]
      },
      "121a3c79-2b04-4c48-994c-ad0a265a32b3": {
        "q": "¿Por qué deben protegerse los registros de auditoría?",
        "a": "Los atacantes los alteran o eliminan para ocultar su actividad, en uso normal",
        "x": "Centraliza, restringe el acceso y usa escritura única o comprobaciones de integridad.",
        "wrong": [
          "Usan espacio en los discos, desperdiciando almacenamiento, en un despliegue habitual",
          "Son públicos, cualquiera puede leerlos libremente",
          "Ralentizan los sistemas al escribir cada entrada"
        ]
      },
      "e536ded3-1d0e-4ce1-a2ed-764248902106": {
        "q": "¿Qué confirma una prueba de regresión?",
        "a": "Que un cambio no rompió la funcionalidad existente",
        "x": "Ejecuta la suite de regresión automáticamente en cada cambio, para que una corrección en un lugar no rompa en silencio algo que funcionaba.",
        "wrong": [
          "Que las funciones nuevas funcionan exactamente como se diseñaron",
          "Que el rendimiento mejoró, las páginas cargan mucho más rápido",
          "Que la seguridad es perfecta"
        ]
      },
      "55bb1cb5-b8e7-4e34-a5b1-d788c0852f3b": {
        "q": "Una prueba de penetración externa debe empezar el lunes. ¿Qué DEBE estar en su lugar antes de que empiecen las pruebas?",
        "a": "Autorización firmada con alcance y reglas de compromiso",
        "x": "Sin permiso escrito de alguien con autoridad sobre los sistemas, una prueba de penetración es acceso no autorizado. El alcance y las reglas de compromiso también fijan qué está fuera de límites y a quién llamar si algo se rompe.",
        "wrong": [
          "Aprobación verbal del gerente de TI que pidió la prueba, en esta arquitectura",
          "Un acuerdo de confidencialidad firmado solo por los probadores",
          "Un diagrama de red completo suministrado por la empresa de pruebas"
        ]
      },
      "adf5779b-68d3-41dd-b1bb-d1edfc106b66": {
        "q": "Los escaneos mensuales de vulnerabilidades de los servidores informan muy pocos problemas, pero una brecha explotó después parches locales faltantes en esos mismos servidores. ¿Cuál es la MEJOR mejora del escaneo?",
        "a": "Escaneos con credenciales que inician sesión y leen el software instalado",
        "x": "Los escaneos sin autenticación solo ven lo que un host expone en la red. Los escaneos con credenciales leen los paquetes instalados y los niveles de parche, encontrando vulnerabilidades locales que la vista de red no puede ver.",
        "wrong": [
          "Escanear más a menudo, pasando de escaneos de red mensuales a diarios, en la configuración habitual",
          "Reemplazar el escáner por el escáner de red de otro proveedor",
          "Escanear solo desde fuera del cortafuegos, como lo haría un atacante"
        ]
      },
      "afd602f3-92e0-43e5-9215-eb6efaabe742": {
        "q": "Un informe de escaneo lista muchos hallazgos que el equipo de servidores insiste en que son falsos positivos. ¿Cuál es el MEJOR paso siguiente?",
        "a": "Verificarlos, luego seguir los reales y documentar el resto",
        "x": "Los hallazgos deben verificarse, por ejemplo comprobando versiones y configuración, antes de descartarlos o priorizarlos. La supresión en bloque oculta problemas reales; los falsos positivos confirmados se documentan para no volver a plantearlos.",
        "wrong": [
          "Suprimir todos los hallazgos disputados en futuros informes de escaneo",
          "Escalar cada hallazgo disputado a los auditores externos",
          "Volver a escanear con las comprobaciones de vulnerabilidad disputadas apagadas"
        ]
      },
      "9c2b80cd-294e-461f-bd15-0b9afc8d27bb": {
        "q": "El comité de auditoría del consejo quiere seguridad de que los controles clave de seguridad funcionan eficazmente. ¿Quién debe realizar la evaluación?",
        "a": "Una parte independiente, como auditoría interna o externa",
        "x": "La garantía depende de la independencia. El equipo que opera los controles tiene interés en el resultado, así que no puede dar al comité una garantía objetiva.",
        "wrong": [
          "El equipo de operaciones de seguridad que opera los controles cada día",
          "El gerente de TI responsable de los sistemas evaluados",
          "El proveedor que suministró y configuró las herramientas de seguridad"
        ]
      },
      "a196b472-6456-44d8-bdd4-2b07e7afdc20": {
        "q": "Un cliente quiere evidencia de que los controles de seguridad de un proveedor SaaS realmente funcionaron eficazmente el año pasado, no solo que estaban bien diseñados. ¿Qué informe debe pedir?",
        "a": "Un informe SOC 2 Type II",
        "x": "El Type I informa sobre el diseño de controles en un momento; el Type II prueba la eficacia operativa durante un período, normalmente de seis a doce meses. SOC 1 cubre controles de informes financieros.",
        "wrong": [
          "Un informe SOC 2 Type I (en general)",
          "Un informe SOC 1 Type I",
          "Un sello SOC 3 de uso general"
        ]
      },
      "1d88b316-5d5b-49b1-b02b-350ecb8b5133": {
        "q": "El equipo de servidores informa que cada hallazgo crítico de la prueba de penetración del trimestre pasado se ha corregido. ¿Cómo debe confirmarlo el gerente de seguridad?",
        "a": "Hacer volver a probar las correcciones, por los probadores o un reescaneo dirigido",
        "x": "Un informe de una corrección no es evidencia de una corrección. Volver a probar cada hallazgo confirma que está cerrado y que la corrección no introdujo algo nuevo.",
        "wrong": [
          "Aceptar la declaración firmada del equipo de servidores de que el trabajo está hecho",
          "Cerrar los hallazgos una vez que los tickets de cambio se marquen completos",
          "Esperar a la prueba de penetración del próximo año para ver si reaparecen"
        ]
      },
      "2c42859a-7784-439a-a951-6b473f1919ab": {
        "q": "La dirección quiere saber si la capacitación de concientización en seguridad realmente reduce el riesgo de phishing. ¿Qué métrica responde MEJOR a eso?",
        "a": "La tendencia de las tasas de clic y de reporte en simulaciones de phishing a lo largo del tiempo, para un uso general",
        "x": "Completar el curso mide actividad, no resultado. Una tasa de clic decreciente y una tasa de reporte creciente en simulaciones realistas muestran si el comportamiento cambió.",
        "wrong": [
          "El porcentaje del personal que completó el curso anual de capacitación",
          "El número de módulos de capacitación que la empresa ha publicado",
          "La puntuación media del cuestionario al final de cada módulo de capacitación"
        ]
      },
      "d56cff18-38c0-4960-8dc6-8e57d3051f37": {
        "q": "Una empresa tiene un presupuesto pequeño para una semana de pruebas de penetración de aplicaciones y quiere encontrar tantas debilidades reales como sea posible. ¿Qué enfoque da la MAYOR cobertura?",
        "a": "Pruebas de caja blanca, con código fuente y documentos de diseño",
        "x": "Con conocimiento completo, los probadores pasan la semana encontrando fallas en lugar de mapear el objetivo. Las pruebas de caja negra simulan mejor a un externo pero cubren menos en el mismo tiempo.",
        "wrong": [
          "Pruebas de caja negra, sin conocimiento previo de la aplicación",
          "Solo un escaneo de vulnerabilidades, ejecutado una vez al inicio de la semana",
          "Pruebas de equipo rojo, centradas en evitar la detección por los defensores"
        ]
      },
      "9408a63f-68cc-4650-8765-60e3473c869b": {
        "q": "¿Cuándo es MÁS rentable encontrar defectos de seguridad en una aplicación nueva?",
        "a": "Temprano, mediante revisiones de diseño y análisis estático durante el desarrollo",
        "x": "El costo de corregir un defecto sube mucho cuanto más tarde se encuentra. El modelado de amenazas y el análisis estático atrapan problemas antes de que se integren en producción.",
        "wrong": [
          "Justo antes del lanzamiento, en una prueba de penetración final de la versión",
          "Después del lanzamiento, mediante el programa de recompensas por errores e informes de usuarios",
          "En la auditoría anual, cuando todas las aplicaciones se evalúan juntas"
        ]
      },
      "705c6578-e1a0-42d4-a5a5-b1234fbb72cc": {
        "q": "Un informe de prueba de penetración se presentará al equipo ejecutivo. ¿Qué debe enfatizar su resumen ejecutivo?",
        "a": "El riesgo para el negocio y la remediación priorizada, en lenguaje claro",
        "x": "Los ejecutivos deciden sobre riesgo y financiamiento. Los detalles de explotación y la salida bruta de herramientas pertenecen a las secciones técnicas para los equipos que corrigen los problemas.",
        "wrong": [
          "Detalles de explotación paso a paso para cada vulnerabilidad encontrada, en este flujo de trabajo",
          "La salida bruta completa de cada herramienta de escaneo usada",
          "Una lista de las certificaciones y experiencia de cada probador"
        ]
      },
      "3ac28af5-0602-4e8c-ab94-4a7a88101397": {
        "q": "Los administradores de bases de datos son responsables de revisar los registros de auditoría de su propia actividad administrativa. ¿Cuál es el problema principal?",
        "a": "Rompe la separación de funciones: revisan sus propias acciones",
        "x": "Las personas no deben ser las únicas revisoras de su propia actividad. Envía los registros de actividad privilegiada a un sistema central que monitoree un equipo independiente.",
        "wrong": [
          "Los registros crecerán demasiado para que la base los almacene, en principio",
          "Los administradores carecen de las habilidades técnicas para leer los registros",
          "Revisar registros ralentiza la base para todos los demás"
        ]
      },
      "69f98231-43b9-442c-b553-f52a8818c05a": {
        "q": "Una tienda en línea quiere saber cuándo se rompe el pago a las 3 a. m., cuando casi ningún cliente real usa el sitio. ¿Qué técnica encaja MEJOR?",
        "a": "Transacciones sintéticas que ejecutan una compra de prueba programada",
        "x": "El monitoreo de usuarios reales solo ve problemas cuando hay usuarios presentes. Las transacciones sintéticas programadas ejercitan el camino de pago continuamente, sea cual sea el tráfico.",
        "wrong": [
          "Monitoreo de usuarios reales de los clientes que visitan el sitio, en este marco",
          "Una prueba de penetración trimestral de la aplicación de pago",
          "Un escaneo de análisis estático del código fuente del pago"
        ]
      },
      "9f20f39e-663b-4a81-8c07-8d636b9ee3ea": {
        "q": "Durante una prueba de penetración autorizada, un probador encuentra un camino a la red de un socio comercial, fuera del alcance acordado. ¿Qué debe hacer el probador?",
        "a": "Detenerse, no hacer nada más allí e informar al contacto del cliente",
        "x": "La autorización cubre solo el alcance acordado: el socio nunca dio su consentimiento. El hallazgo se informa para que el cliente pueda tratarlo con el socio.",
        "wrong": [
          "Explotarlo brevemente para probar el riesgo, luego detenerse e informarlo",
          "Continuar las pruebas, ya que el camino empezó desde sistemas dentro del alcance",
          "Contactar directamente al socio y ofrecer probar su red"
        ]
      },
      "baa5f06e-134a-4932-9288-8e1d1e13e267": {
        "q": "Una vulnerabilidad crítica en un dispositivo de un proveedor no puede parchearse durante tres meses, hasta que el proveedor publique una corrección. ¿Cuál es el MEJOR curso de acción?",
        "a": "Una excepción de riesgo limitada en el tiempo con controles compensatorios",
        "x": "Cuando un hallazgo aún no puede corregirse, el propietario del riesgo lo acepta formalmente por un tiempo limitado, con controles compensatorios como aislamiento y monitoreo y una fecha para revisarlo.",
        "wrong": [
          "No hacer nada hasta que el proveedor finalmente publique una corrección, en la mayoría de los casos",
          "Marcar el hallazgo como falso positivo para que deje de reaparecer",
          "Retirar el dispositivo del alcance del escaneo de vulnerabilidades"
        ]
      },
      "5e81bbee-faa9-49a0-84a1-597986597773": {
        "q": "Un auditor debe verificar que quienes se van pierden el acceso a los sistemas rápidamente. ¿Qué evidencia es MÁS confiable?",
        "a": "Una muestra de terminaciones de RR. HH. comparada con las fechas de desactivación de cuentas",
        "x": "Partir de una fuente independiente (la lista de salidas de RR. HH.) y seguir cada una hasta el sistema muestra si el control realmente funcionó. Una política o una lista elegida por TI solo muestra intención o una vista filtrada.",
        "wrong": [
          "La política escrita de salida aprobada por la alta dirección",
          "Una lista de cuentas desactivadas elegida y suministrada por TI",
          "Entrevistas con personal de TI sobre cómo funciona la salida"
        ]
      }
    }
  },
  "cissp-d6b": {
    "title": "Dominio 6: Evaluación y pruebas en profundidad (12 %)",
    "summary": "Estrategia de evaluación, pruebas de controles, auditorías, evidencia, métricas y remediación que realmente se cierra.",
    "cards": {
      "1f7c32c9-f0ac-4c16-9707-74fa778f6027": {
        "a": "Solo garantía de diseño; la eficacia operativa no está probada hasta probarse, en muchos casos",
        "q": "Un control existe en papel y operó todo el año, pero nadie probó si funciona. ¿Qué garantía tienes realmente?",
        "wrong": [
          "Garantía completa, porque un control documentado y aprobado es por definición un control que opera",
          "Ninguna garantía digna de reportar, porque la documentación nunca cuenta como evidencia de operación",
          "Garantía de auditoría, porque los auditores aceptan la política como prueba de operación"
        ],
        "x": "La evaluación separa diseño de operación. Un control bien diseñado que nadie ejercitó, muestreó u observó pudo haber fallado en silencio el primer día."
      },
      "2888ee33-bb30-4691-9da5-624fa125144f": {
        "a": "Muestrear transacciones reales a lo largo del periodo y rastrear cada una hasta la evidencia",
        "q": "¿Qué método de evaluación da la evidencia más fuerte de que un control operó durante un periodo?",
        "wrong": [
          "Entrevistar al propietario del control y a su equipo sobre cómo suele funcionar el control en la práctica",
          "Leer la política aprobada y confirmar que se revisó este año",
          "Observar el control ejecutado una vez durante la visita de evaluación"
        ],
        "x": "La observación muestra hoy, la indagación muestra opinión, la inspección muestra diseño. Muestrear transacciones a lo largo del tiempo prueba la operación donde importa."
      },
      "b242c8d2-7d31-4646-b4f6-72bc5fa50a73": {
        "a": "El alcance excluye el activo cuya compromisión define el riesgo, en este proceso",
        "q": "Una prueba de penetración cubre solo la capa web, pero la base de datos joya de la corona está detrás sin probar. ¿Cuál es la falla?",
        "wrong": [
          "La prueba debería ser de caja negra, para que los probadores no sepan nada por adelantado",
          "La prueba necesita más probadores trabajando la misma capa web en paralelo",
          "El informe debería clasificar hallazgos por puntuación CVSS antes que por impacto de negocio"
        ],
        "x": "El alcance de la evaluación sigue el riesgo y el flujo de datos, no la conveniencia de red. Probar la puerta eximiendo la bóveda fabrica garantía."
      },
      "bb2db7b5-019a-4f64-a2ba-84919c427e97": {
        "a": "Las verificaciones autenticadas leen directamente el software instalado y la configuración",
        "q": "Los escaneos de vulnerabilidades con credenciales siguen encontrando brechas locales de parches que los escaneos externos pierden. ¿Por qué?",
        "wrong": [
          "Los escaneos con credenciales corren más seguido, así que atrapan más hallazgos en total",
          "Los escaneos externos están bloqueados por el cortafuegos y no pueden llegar a ningún servidor detrás del perímetro de red",
          "Las brechas locales de parches solo aparecen cuando un escáner inicia sesión como auditor, en este contexto"
        ],
        "x": "Una vista externa ve servicios expuestos; una vista con credenciales ve niveles de parches, cuentas locales y configuración que la red no puede revelar."
      },
      "57d8ef91-332d-48c9-ac58-ea3f6ce6a1ac": {
        "a": "Validar el hallazgo contra la compilación y configuración reales, luego documentar",
        "q": "Un escaneo marca una falla crítica, el proveedor dice que la versión no está afectada y el equipo quiere cerrarla. ¿Mejor siguiente paso?",
        "wrong": [
          "Cerrarla por la declaración del proveedor, anotar que el escáner se equivocó otra vez y pasar al siguiente hallazgo",
          "Parchear de inmediato en horas de producción sin verificar aplicabilidad",
          "Suprimir la verificación para que el hallazgo deje de aparecer en informes futuros, a diario"
        ],
        "x": "Ni el escáner ni el proveedor son evidencia por afirmación. La verificación —versión, retroportación, configuración, explotabilidad— decide, y el registro muestra por qué."
      },
      "e4a85716-21f6-48d2-9bd9-838078fb0e44": {
        "a": "Basado en objetivo, sigiloso, probando detección y respuesta de extremo a extremo",
        "q": "¿Qué distingue un ejercicio de equipo rojo de una prueba de penetración?",
        "wrong": [
          "Un equipo rojo solo prueba seguridad física y rutas de ingeniería social",
          "Una prueba de penetración siempre es no anunciada y desconocida para los defensores",
          "Un equipo rojo reemplaza la gestión de vulnerabilidades por todo el año"
        ],
        "x": "Una prueba de penetración enumera debilidades en alcance; un equipo rojo persigue una meta como un adversario y mide si los defensores notan y responden."
      },
      "be59c56f-4b78-4a49-9bda-5e0898e46856": {
        "a": "Sin tiempo sincronizado, los eventos no pueden secuenciarse ni correlacionarse de forma confiable",
        "q": "La revisión de registros encuentra registros perfectos en cada servidor, pero los relojes derivan hasta nueve minutos. ¿Por qué importa?",
        "wrong": [
          "La deriva solo importa para sistemas de facturación que cobran por minuto",
          "Los registros perfectos compensan la deriva, porque la completitud del registro importa más que su tiempo",
          "Los auditores exigen relojes atómicos en cada host servidor de producción"
        ],
        "x": "La investigación y la correlación dependen de una sola línea de tiempo. La deriva hace que la causa parezca efecto y rompe la evidencia entre sistemas."
      },
      "b48a74b8-9ebc-4623-aecc-d7ab04f53806": {
        "a": "Ampliar la muestra, calificar la deficiencia y corregir la causa del desaprovisionamiento",
        "q": "Una muestra de 25 salidas encuentra 3 cuyo acceso sobrevivió una semana. El propietario lo llama una tasa de error pequeña. ¿Mejor respuesta?",
        "wrong": [
          "Aceptar el resultado dentro de tolerancia, porque 22 de las 25 salidas muestreadas se manejaron correctamente",
          "Sortear una muestra nueva y reportar el control eficaz si está limpia",
          "Culpar a los tres gerentes y cerrar el hallazgo con un recordatorio"
        ],
        "x": "Tres fallas en 25 es un control que opera aproximadamente al 88 %, no un error de redondeo. Las fallas de muestra exigen una mirada más grande y reparación de causa raíz."
      },
      "c1d5424a-6ab7-4164-a12b-1039e6f24063": {
        "a": "Tendencia de la tasa de clics en simulación y la tasa de reporte de empleados en el tiempo",
        "q": "¿Qué métrica muestra mejor si el riesgo de phishing realmente está bajando?",
        "wrong": [
          "Porcentaje del personal que terminó el curso anual de concientización antes de la fecha límite cada año",
          "Número de módulos de phishing publicados en la plataforma de aprendizaje",
          "Puntuación promedio de cuestionario registrada al final de cada módulo de capacitación"
        ],
        "x": "La finalización mide actividad; el comportamiento mide resultado. Clics a la baja con reportes al alza es el riesgo moviéndose en la dirección correcta."
      },
      "e942dbac-e6d9-4860-9cab-fee132c647a4": {
        "a": "Los datos se escribieron; la recuperación dentro de RTO/RPO no está probada",
        "q": "Los respaldos reportan éxito cada noche, pero las restauraciones nunca se han probado. ¿Qué puede afirmar honestamente la gerencia?",
        "wrong": [
          "Los objetivos de recuperación se cumplen, porque trabajos en verde prueban restaurabilidad",
          "Nada digno de afirmar, porque respaldos no probados deben suponerse vacíos o corruptos",
          "El cumplimiento se logra, porque la política de retención se siguió cada noche"
        ],
        "x": "El éxito de respaldo es una métrica de entrada. Solo una restauración cronometrada y aislada prueba integridad, recuperación de la aplicación y los objetivos."
      },
      "7e5f45e3-ddea-4dda-b29c-73a777c95857": {
        "a": "La independencia: los hallazgos pueden suavizarse por la línea de reporte",
        "q": "Un equipo de auditoría interna reporta al CIO cuyos sistemas audita. ¿Qué está comprometido?",
        "wrong": [
          "La competencia, porque los auditores nunca deben entender los sistemas",
          "La confidencialidad, porque el CIO leerá cada informe de auditoría",
          "El muestreo, porque los equipos internos no pueden seleccionar muestras de auditoría"
        ],
        "x": "La garantía depende de la objetividad. La auditoría interna debería reportar al comité de auditoría o a la junta, no a la gerencia que evalúa."
      },
      "34147672-b570-4aee-b39a-28256081e320": {
        "a": "El Tipo I cubre diseño en un momento dado, no operación durante un periodo",
        "q": "Un proveedor ofrece un informe SOC 2 Tipo I cuando preguntaste si los controles operaron todo el año. ¿Qué falta?",
        "wrong": [
          "Los informes SOC 2 nunca cubren controles de seguridad en profundidad, solo controles de reporte financiero",
          "El Tipo I es un borrador que debe firmar el auditor externo",
          "El periodo del informe es demasiado corto porque el Tipo I cubre un trimestre"
        ],
        "x": "El Tipo II prueba la eficacia operativa durante meses. Aceptar Tipo I para una pregunta de operación responde una pregunta que nadie hizo."
      },
      "57023988-9cd4-41a6-baed-73921d7ed9aa": {
        "a": "Remediación afirmada, cierre no probado hasta volver a probarse",
        "q": "Los hallazgos de la prueba de penetración del año pasado están marcados corregidos, sin volver a probarse. ¿Cómo deben reportarse?",
        "wrong": [
          "Cerrados, porque el equipo propietario firmó la declaración de remediación",
          "Vencidos, porque cada hallazgo necesita una prueba de penetración completa nueva",
          "Riesgo aceptado, porque ha pasado un año desde la prueba original"
        ],
        "x": "Un estado de ticket es una afirmación. Volver a probar o reescanear dirigido convierte la afirmación en evidencia y atrapa correcciones que introdujeron fallas nuevas."
      },
      "39da3125-dce9-4e6e-b338-5bcf23aac80b": {
        "a": "Excepción limitada en el tiempo, controles compensatorios, propietario y fecha de revisión",
        "q": "Un hallazgo crítico no puede parchearse durante 90 días. ¿Qué hace defendible la posición interina?",
        "wrong": [
          "Retirar el activo del alcance del escaneo de vulnerabilidades hasta que el parche del proveedor esté disponible",
          "Marcar el hallazgo como falso positivo para que las métricas sigan en verde",
          "Esperar en silencio, porque anunciarlo atraería atacantes"
        ],
        "x": "Las excepciones de riesgo son decisiones gobernadas: propietario nombrado, vencimiento, controles compensatorios y monitoreo; no demora silenciosa."
      },
      "ce8131b1-3392-414a-914d-93843d86dcab": {
        "a": "Si se probaron las interacciones entre componentes y los casos de abuso",
        "q": "La cobertura de código es 92 %, pero las fallas de interfaz siguen llegando a producción. ¿Qué no está midiendo la cobertura?",
        "wrong": [
          "Si el código compila limpiamente con el compilador de producción",
          "Cuántos desarrolladores revisaron cada cambio antes de fusionarse",
          "Si las pruebas unitarias corren lo bastante rápido para la canalización de entrega"
        ],
        "x": "La cobertura cuenta líneas ejecutadas, no afirmaciones, interfaces ni comportamiento del atacante. Cobertura alta con pruebas débiles es comodidad medida."
      },
      "d6b6c4f7-0aee-4fc7-96f4-f310068332e8": {
        "a": "Manejo de entrada mal formada: caídas y análisis inseguro, no corrección de la lógica",
        "q": "¿Cuándo es el fuzzing la prueba correcta y qué prueba?",
        "wrong": [
          "Lógica de autorización: el fuzzing prueba que cada usuario solo puede ver sus propios datos de cliente",
          "Rendimiento: el fuzzing prueba que el servicio sobrevive bien la carga pico",
          "Cumplimiento: el fuzzing prueba que los controles coinciden con el texto regulatorio, para esta configuración"
        ],
        "x": "El fuzzing explora un espacio de entrada que los humanos no cubren. Encuentra fallas de robustez; no puede decirte que la lógica de negocio es correcta."
      },
      "1bf35e83-5f8e-4ae7-abec-7c3d5f6d8466": {
        "a": "Detección a respuesta: la prevención funcionó, el monitoreo y la clasificación no",
        "q": "Una plataforma BAS muestra un control bloqueando ataques simulados, pero el SOC nunca vio las alertas. ¿Qué falló?",
        "wrong": [
          "Nada falló en la cadena, porque cada ataque simulado fue bloqueado antes de tener éxito",
          "La simulación, porque la emulación segura no puede probar controles reales",
          "El cortafuegos, porque los ataques bloqueados nunca deberían generar alertas"
        ],
        "x": "La simulación de brecha y ataque valida toda la cadena. Un ataque bloqueado que nadie notó es una brecha de registro o clasificación con insignia verde."
      },
      "4c93dc5d-a013-496a-a430-fd91e2d2cb22": {
        "a": "Revisión sin acción: sin propietarios, plazos ni resultados seguidos",
        "q": "Las actas de revisión gerencial muestran métricas de seguridad presentadas trimestralmente sin decisiones registradas. ¿Cuál es la brecha?",
        "wrong": [
          "Las métricas deben presentarse cada mes, o la revisión gerencial no cuenta como control",
          "Las actas deben firmarlas cada ejecutivo que asistió a la revisión",
          "Las métricas de seguridad pertenecen al SOC, nunca a la revisión gerencial"
        ],
        "x": "La revisión gerencial es un control solo cuando decide, asigna y da seguimiento. La presentación sola es teatro con gráficos."
      },
      "5bd85fb8-b253-47df-9659-8fdf7f9c8ebe": {
        "a": "La población debe ser independiente, o el sesgo de selección esconde fallas",
        "q": "Un auditor pide evidencia elegida por el equipo auditado. ¿Por qué rechazar esa muestra?",
        "wrong": [
          "Los auditores siempre deben revisar cada registro de la población, nunca una muestra sorteada de ella",
          "La evidencia elegida por el equipo está bien si el equipo firma una atestación",
          "El muestreo solo es válido para auditorías financieras, no de seguridad"
        ],
        "x": "Parte de una fuente independiente —salidas de RR. HH., el registro completo de cambios— y deja que el auditor muestree. La evidencia curada prueba curaduría."
      },
      "99a9271c-ad5a-465c-8332-afb1efd0c5e4": {
        "a": "Resumen de riesgo de negocio al frente, evidencia técnica y correcciones detrás",
        "q": "¿Qué estructura de informe sirve a ejecutivos e ingenieros desde una sola evaluación?",
        "wrong": [
          "Salida bruta del escáner primero en el informe, para que los ejecutivos vean la evidencia técnica sin filtrar",
          "Pasos de explotación en el resumen, detalle técnico en un apéndice",
          "Informes separados y contradictorios adaptados a cada grupo de audiencia"
        ],
        "x": "Los ejecutivos financian la reducción de riesgo; los ingenieros necesitan detalle de reproducción. Un informe, en capas, sirve a ambos sin diluir a ninguno."
      }
    }
  },
  "cissp-d7": {
    "title": "Dominio 7: Operaciones de seguridad (13 %)",
    "summary": "Investigaciones, registro, respuesta a incidentes, recuperación y seguridad de las personas.",
    "cards": {
      "7a177a7b-f4c9-42dd-ba29-b3cd3adbd592": {
        "q": "¿Con qué empieza el proceso de gestión de incidentes CISSP de ISC2?",
        "a": "La detección, luego la respuesta (contención)",
        "x": "Detección, respuesta, mitigación, informe, recuperación, remediación, lecciones aprendidas.",
        "wrong": [
          "La recuperación, restaurar sistemas tras el incidente",
          "Las lecciones aprendidas, revisar qué salió mal",
          "La remediación, corregir la causa raíz"
        ]
      },
      "6633dcad-b76f-4240-ba9c-d3873ec239b0": {
        "q": "¿Qué es la regla de la mejor prueba?",
        "a": "Los tribunales prefieren la prueba original a las copias",
        "x": "Las imágenes forenses con hash verificado se aceptan como duplicados.",
        "wrong": [
          "Cualquier prueba está bien, copias u originales",
          "Solo el testimonio de testigos, lo que la gente dice en el tribunal",
          "Solo la prueba digital, archivos y registros solos"
        ]
      },
      "75fa84b2-4dad-449e-b696-1b75b9f8c968": {
        "q": "¿Qué tipo de prueba es de oídas (hearsay)?",
        "a": "Información de segunda mano, sin conocimiento directo",
        "x": "Los registros comerciales hechos en el curso normal pueden ser una excepción.",
        "wrong": [
          "La prueba física, objetos encontrados en la escena",
          "El testimonio directo, lo que un testigo vio con sus propios ojos",
          "Las imágenes forenses, copias exactas de discos incautados"
        ]
      },
      "867857ed-83b6-4e63-8df8-c5a4f05fce01": {
        "q": "¿Cuáles son los tipos de investigación?",
        "a": "Administrativa, penal, civil, regulatoria",
        "x": "Lo penal exige «más allá de toda duda razonable»; lo civil, «preponderancia de la prueba».",
        "wrong": [
          "Solo investigaciones internas y externas, en esta aplicación",
          "Roja y azul",
          "Solo técnica y legal"
        ]
      },
      "03a1adef-18a0-4618-90f3-d626d6236fc9": {
        "q": "¿Restauración de copia completa, incremental o diferencial?",
        "a": "Completa + última diferencial, o completa + cada incremental desde entonces",
        "x": "Incremental: copia rápida, restauración lenta. Diferencial: lo inverso.",
        "wrong": [
          "Todas igual de rápidas, sea cual sea el tipo de copia",
          "La diferencial necesita todas las incrementales desde la completa",
          "La incremental necesita solo un conjunto, el más reciente"
        ]
      },
      "80c087e2-9794-4064-8abc-44d6f171ac15": {
        "q": "¿Qué prueba DR es la menos disruptiva?",
        "a": "La revisión de lectura / lista de verificación",
        "x": "Luego la revisión estructurada (tabletop), la simulación, la paralela y la interrupción completa.",
        "wrong": [
          "La interrupción completa, apagar todo de verdad",
          "La prueba en paralelo, recuperar en vivo junto a producción",
          "La simulación, practicar la recuperación sin conmutar"
        ]
      },
      "d0ad7832-c054-4bd2-bdfc-6fdbcb258ac5": {
        "q": "¿Qué prueba DR es la más disruptiva (y arriesgada)?",
        "a": "La prueba de interrupción completa, en este servicio",
        "x": "Producción realmente conmuta; hazla rara vez y con cuidado.",
        "wrong": [
          "La prueba en paralelo, el ejercicio de recuperación junto a producción",
          "La mesa redonda, recorrer el plan juntos",
          "La lista de verificación, marcar casillas en una página impresa"
        ]
      },
      "aa5962bb-5d16-43d0-9de1-480829650288": {
        "q": "¿Qué es la incitación (entrapment) frente a la tentación (enticement)?",
        "a": "Inducir un delito (ilegal) o atraer a alguien ya decidido (legal)",
        "x": "Los honeypots son tentación si se usan correctamente.",
        "wrong": [
          "La incitación y la tentación son el mismo delito",
          "La incitación es legal, la policía puede hacerla libremente",
          "La tentación es ilegal; la incitación es legal"
        ]
      },
      "8b485b14-da7b-425f-8c4e-2719f7b95a1d": {
        "q": "¿Cuál es la secuencia correcta de gestión de parches?",
        "a": "Evaluar, probar, aprobar, desplegar, verificar",
        "x": "Los parches de emergencia siguen aun así un proceso de cambio acelerado.",
        "wrong": [
          "Desplegar, luego probar, corregir problemas después",
          "Desplegar en todas partes de inmediato, luego probar",
          "Nunca parchear producción, dejarla como está"
        ]
      },
      "17eff32a-3b7b-4e84-a0aa-3b8a229129ab": {
        "q": "¿Qué hace una regla de correlación SIEM?",
        "a": "Vincula eventos relacionados en una alerta significativa",
        "x": "P. ej., inicios fallidos seguidos de un éxito desde un país nuevo.",
        "wrong": [
          "Bloquea el tráfico en el borde del cortafuegos de inmediato",
          "Cifra los registros para que solo los auditores puedan leerlos",
          "Elimina duplicados para ahorrar espacio en disco"
        ]
      },
      "0501fd0d-0dbd-4ce1-b598-31da794eae27": {
        "q": "¿Cuál es un principio clave de seguridad del personal durante una emergencia?",
        "a": "Evacuar a las personas primero; los sistemas son secundarios",
        "x": "Las puertas se desbloquean ante una falla (fail safe) por seguridad de la vida.",
        "wrong": [
          "Salvar los servidores primero, las personas pueden esperar, en los despliegues típicos",
          "Cerrar todas las puertas para que nadie salga",
          "Quedarse en tu escritorio y seguir trabajando con calma como siempre"
        ]
      },
      "b7b3eba5-b5a4-4efc-a3c2-480275a6356c": {
        "q": "¿Cuál es el rol del monitoreo de salida?",
        "a": "Detectar datos que salen de la organización, p. ej., exfiltración",
        "x": "El DLP, los registros de proxy y NetFlow lo apoyan.",
        "wrong": [
          "Bloquear escaneos entrantes en el borde del cortafuegos",
          "Monitorear el uso de electricidad en el centro de datos",
          "Seguir a los visitantes que se registran en recepción"
        ]
      }
    },
    "puzzles": {
      "ae9ab177-4952-4faa-95fb-79adeabf121e": {
        "prompt": "Ordena los tipos de prueba DR de menos a más disruptiva.",
        "x": "Solo ejecuta una prueba de interrupción completa cuando tengas confianza, y con aprobación de la dirección.",
        "items": [
          "Lista de verificación / revisión de lectura",
          "Revisión estructurada (tabletop)",
          "Simulación",
          "Paralela",
          "Interrupción completa"
        ]
      }
    }
  },

  "cissp-d7b": {
    "cards": {
      "a0097b35-4159-46ad-b9c8-390e278bd413": {
        "q": "Un plan de continuidad no probado se describe mejor como ¿qué?",
        "a": "Una hipótesis hasta que ejercicios prueben ejecución",
        "x": "Ejercicios convierten planes en capacidad probada.",
        "wrong": ["Una garantía de recuperación dentro de objetivos, con la decisión registrada para revisión", "Un artefacto de cumplimiento para expedientes", "Un sustituto de pruebas de recuperación"]
      },
      "7ad6adef-d1d2-4ecb-aa33-e1a4ef33cab3": {
        "q": "Los ejercicios BC deben involucrar a ¿quién más allá de IT?",
        "a": "Unidades del negocio practicando alternativas manuales",
        "x": "La continuidad pertenece al negocio.",
        "wrong": ["Solo ingenieros de red ensayando conmutación", "Solo auditores revisando documentos del plan", "Solo proveedores demostrando sus herramientas, con la decisión registrada para revisión"]
      },
      "d09cb0dc-c865-4a01-af8f-349268dfc4f8": {
        "a": "Capturar la memoria volátil antes del disco o el apagado",
        "q": "Un portátil sospechoso sigue encendido, su volumen cifrado desbloqueado y malware en ejecución. ¿Qué deben capturar primero los respondedores?",
        "wrong": [
          "Desconectar el cable de energía e imaginar el disco después",
          "Ejecutar un escaneo antivirus completo para limpiar el equipo",
          "Copiar los documentos visibles a una memoria USB rápidamente"
        ],
        "x": "Objetivo 7.1: recoger en orden de volatilidad: registros y caché, memoria, estado de red y procesos, luego disco, luego registros remotos. La memoria puede guardar claves y malware en ejecución que desaparecen al apagar."
      },
      "1e16ce46-bf93-4831-939f-b7bff678f25b": {
        "a": "Preservar evidencia con cadena de custodia; legal temprano",
        "q": "Se sospecha que un empleado roba datos y el área legal quiere mantener posible la acusación. ¿Qué manejo protege esa opción?",
        "wrong": [
          "Confrontar al empleado de inmediato y exigir una confesión total",
          "Registrar dispositivos personales primero y preguntar luego a legal",
          "Borrar la cuenta y reconstruir el portátil antes de investigar"
        ],
        "x": "Objetivo 7.1: las investigaciones administrativas, penales, civiles y regulatorias difieren en carga de la prueba y autoridad. La participación legal temprana, la custodia documentada y las imágenes forenses con hash mantienen la evidencia admisible."
      },
      "2239ed5a-5173-4416-baae-7e3839a5073c": {
        "a": "Centralizar registros fuera del host, protegidos y retenidos",
        "q": "Cada servidor guarda siete días de registros locales, pero los incidentes siguen apareciendo el día diez. ¿Cuál es la mejor corrección?",
        "wrong": [
          "Aumentar el tamaño del disco local en cada servidor este trimestre",
          "Pedir a los administradores que revisen los registros más a menudo",
          "Comprimir registros viejos para que siete días sean catorce locales"
        ],
        "x": "Objetivo 7.2: la gestión de registros significa almacenamiento central, con acceso restringido y resistente a manipulación, relojes sincronizados y retención acorde con el tiempo de detección; los registros locales se pierden, sobrescriben o alteran."
      },
      "3e63ead6-c065-45b4-9b6e-7def08ce6a93": {
        "a": "Línea base UEBA más monitoreo y alerta de salida de datos",
        "q": "Credenciales válidas descargan muchos más datos que sus pares, a horas raras, a un destino externo nuevo. ¿Qué capacidad encaja mejor?",
        "wrong": [
          "Antivirus por firmas escaneando cada archivo del terminal a diario",
          "Capacitación anual recordando al personal las reglas de los datos",
          "Reglas de firewall perimetral bloqueando escaneos entrantes diarios"
        ],
        "x": "Objetivo 7.2: el análisis de comportamiento de usuarios y entidades marca desviaciones de una línea base; el monitoreo de salida (DLP, proxy, NetFlow) vigila los datos que salen. Las firmas no pueden juzgar abuso que parece autorizado."
      },
      "d5f5d5f3-0938-422a-bab1-c919045a7f74": {
        "a": "Configuraciones base, aprovisionar automático, detectar deriva",
        "q": "Los servidores se han desviado de la construcción aprobada y nadie puede decir qué ajustes cambiaron, ni cuándo. ¿Qué control responde esto?",
        "wrong": [
          "Documentar cada servidor a mano en una hoja de cálculo compartida",
          "Reconstruir cada servidor desde cero una vez al año",
          "Dar derechos locales a administradores para ajustar a su criterio"
        ],
        "x": "Objetivo 7.3: la gestión de configuración es aprovisionar desde una línea base conocida, automatizar para que las construcciones se repitan, y detectar deriva continuamente; una hoja de ajustes manuales no prueba nada."
      },
      "4dcbcaaf-38dd-4ef5-bfd1-71fa07eb6400": {
        "a": "Separación de funciones, con acceso privilegiado gestionado",
        "q": "Un administrador solicita, aprueba y ejecuta cambios de producción enteramente solo. ¿Qué principio se está rompiendo?",
        "wrong": [
          "Rotación de puestos, porque las funciones deben cambiar cada trimestre",
          "Necesidad de saber, porque los administradores ven demasiados sistemas",
          "Vacaciones obligatorias, porque el descanso debe tomarse cada año"
        ],
        "x": "Objetivo 7.4: conceptos de operaciones fundamentales: menor privilegio y necesidad de saber, separación de funciones, gestión de cuentas privilegiadas, rotación de puestos y SLA. Ninguna persona debe controlar un proceso sensible de principio a fin."
      },
      "edac002a-492f-4a3f-837a-2547f797ba7d": {
        "a": "Cifrar los medios, rastrear custodia, transporte con llave",
        "q": "Las cintas de copia viajan semanalmente al almacenamiento externo en una furgoneta sin llave y sin rastreo. ¿Qué protección encaja mejor?",
        "wrong": [
          "Etiquetar las cintas claramente para que el conductor sepa su valor",
          "Enviar las cintas en días variables para que nadie las prediga",
          "Guardar una segunda copia en el sitio, en el mismo rack servidor"
        ],
        "x": "Objetivo 7.5: la protección de recursos cubre gestión de medios y técnicas de protección: marcado, inventario, transporte cifrado y con llave, almacenamiento controlado y destrucción verificada al final de su vida."
      },
      "347b7391-415d-434a-bfcb-8d469dd1ca36": {
        "a": "Contener los sistemas afectados para detener la propagación",
        "q": "El ransomware se está propagando entre servidores de archivos y la detección acaba de dispararse. ¿Qué va primero en la gestión de incidentes?",
        "wrong": [
          "Restaurar cada servidor desde las copias de inmediato esta mañana",
          "Publicar un informe de lecciones aprendidas para la gerencia hoy",
          "Reconstruir un servidor por completo y devolverlo a producción ya"
        ],
        "x": "Objetivo 7.6: detección, respuesta (contención), mitigación, reporte, recuperación, remediación, lecciones aprendidas. Restaurar en una red no contenida reinfecta la recuperación."
      },
      "03899ab0-af36-48ec-a555-aea56c7b4db6": {
        "a": "Remediación y lecciones aprendidas, seguidas hasta cerrar",
        "q": "El servicio se restauró tras un incidente, pero la causa raíz sigue presente en producción. ¿Qué se sigue debiendo?",
        "wrong": [
          "Un comunicado anunciando que los sistemas están de nuevo en línea",
          "Cerrar el ticket porque los usuarios ya pueden trabajar con normalidad",
          "Rotar la guardia para que otro equipo se haga cargo a partir de ahora"
        ],
        "x": "Objetivo 7.6: la recuperación devuelve el servicio; la remediación elimina la causa; las lecciones aprendidas cambian el sistema para que no se repita. Cerrar solo al restaurar garantiza una repetición."
      },
      "3d0aabd4-2453-4713-8a70-7d12d1fbb24a": {
        "a": "Un honeypot o honeynet aislado de los sistemas de producción",
        "q": "Quieres aviso temprano de atacantes sondeando direcciones sin uso, sin poner producción en riesgo. ¿Qué encaja mejor?",
        "wrong": [
          "Un firewall de aplicaciones web frente al portal web real de la firma",
          "Agentes antimalware instalados en cada servidor host de producción",
          "Una lista de permitidos autorizando solo aplicaciones aprobadas ya"
        ],
        "x": "Objetivo 7.7: las medidas detectivas y preventivas incluyen firewalls, IDS/IPS, listas de permitidos y denegados, servicios de terceros, sandboxing, honeypots, antimalware y herramientas de IA. Un honeypot no tiene usuarios legítimos, así que todo contacto es señal; bien gestionado, es incitación, no provocación."
      },
      "5bbc372b-128b-4604-aff6-b3412e59dd88": {
        "a": "Un WAF que inspeccione las solicitudes de aplicación buscando ataques",
        "q": "Los exploits atacan la aplicación web pública mientras el firewall de red solo ve HTTPS permitido. ¿Qué control debe añadirse?",
        "wrong": [
          "Un IDS de red vigilando pasar el tráfico cifrado cada día por la red hoy",
          "Sandboxing de adjuntos de correo antes de que los usuarios los abran, en esta red",
          "Bloquear países que nunca han enviado ningún cliente a la empresa"
        ],
        "x": "Objetivo 7.7: un firewall de red o de próxima generación no puede juzgar ataques de capa de aplicación dentro del tráfico permitido; un firewall de aplicaciones web inspecciona solicitudes, y la ubicación del IDS/IPS debe ver texto plano para detectar."
      },
      "a0f75651-da7e-4b56-9c3a-d9af2c7e7753": {
        "a": "Acelerar solución alternativa, controles compensatorios, plazo",
        "q": "Un parche crítico rompe una aplicación heredada en pruebas, y la falla está expuesta a internet. ¿Cuál es la respuesta gerencial?",
        "wrong": [
          "Desplegar sin probar en todas partes esta noche y aceptar la caída",
          "Omitir el parche para siempre porque la aplicación es heredada ya",
          "Esperar la próxima ventana trimestral y no decir nada mientras tanto"
        ],
        "x": "Objetivo 7.8: la gestión de parches y vulnerabilidades prioriza por explotabilidad y exposición, prueba proporcionalmente y nunca omite en silencio; una exposición no parcheable recibe controles compensatorios, responsable y vencimiento."
      },
      "2789fbf5-b8a6-4592-9b73-e9b5e342a9fe": {
        "a": "Usar el camino acelerado de cambio de emergencia, documentar después",
        "q": "Se necesita un arreglo de emergencia a las 2 a. m. y la junta de cambios se reúne semanalmente. ¿Cuál es el enfoque correcto?",
        "wrong": [
          "Omitir el control de cambios por completo porque la hora es tardía",
          "Esperar una semana a la junta mientras la caída continúa sin parar",
          "Dejar que el ingeniero despliegue y no decirle a nadie hasta mañana hoy"
        ],
        "x": "Objetivo 7.9: la gestión de cambios sigue aplicando en una emergencia: impacto evaluado, aprobación acelerada, reversión planificada, documentación completada después. Acelerado nunca es lo mismo que omitido."
      },
      "a0bb46fb-9781-4af5-b9bd-cf4881ad3650": {
        "a": "Copias inmutables o fuera de línea, restauraciones probadas, externas",
        "q": "El ransomware cifró producción y las copias en línea alcanzables desde ella. ¿Qué estrategia de copias habría ayudado más?",
        "wrong": [
          "Trabajos de copia más rápidos cada hora hacia el mismo almacenamiento, en resumen",
          "Discos de copia más grandes para que quepan más instantáneas en el arreglo",
          "Copiar solo servidores de archivos, omitiendo las bases de datos enteras"
        ],
        "x": "Objetivo 7.10: las estrategias de recuperación combinan almacenamiento de copias (nube, en el sitio, fuera del sitio), copias inmutables o fuera de línea que un atacante no puede cifrar, y pruebas de restauración; una copia sin probar es una esperanza, no un control."
      },
      "278ada1d-d619-4809-a8c9-7c083cd0d393": {
        "a": "Un sitio tibio: equipo listo, datos restaurados al llegar allí",
        "q": "El negocio tolera horas de caída, no días, pero no puede financiar un sitio totalmente espejado. ¿Qué sitio de recuperación encaja?",
        "wrong": [
          "Un sitio frío con espacio vacío y ningún equipo instalado todavía allí",
          "Un sitio caliente totalmente espejado y listo para conmutación instantánea",
          "Un acuerdo recíproco con un competidor al otro lado de la calle cercana"
        ],
        "x": "Objetivo 7.10: los sitios fríos son espacio vacío, los tibios guardan equipo esperando datos y personal, los calientes funcionan espejados y listos; los acuerdos recíprocos y sitios múltiples intercambian costo por tiempo de recuperación, junto a alta disponibilidad, QoS y tolerancia a fallas."
      },
      "9e0b9d6a-7394-4b25-8d8e-083478c693cf": {
        "a": "Liderazgo autorizado declara; seguridad, comunicaciones, evaluación",
        "q": "Una inundación cierra la sede central y los sistemas están caídos. ¿Quién declara el desastre, y qué impulsa las primeras horas?",
        "wrong": [
          "TI declara en solitario y restaura servidores antes de contactar personal",
          "Instalaciones declara y se centra solo en reparar el edificio afectado",
          "Los proveedores declaran y deciden qué funciones del negocio se reanudan"
        ],
        "x": "Objetivo 7.11: los procesos de recuperación ante desastres recorren respuesta, seguridad del personal, comunicaciones, evaluación, restauración, y capacitación y concienciación. La autoridad para declarar se nombra de antemano, y las personas van antes que los sistemas."
      },
      "43706c67-b7e2-43d4-8745-322fe3c4296c": {
        "a": "Lectura, recorrido guiado, simulación, luego prueba en paralelo",
        "q": "El liderazgo quiere confianza en el plan de recuperación ante desastres sin arriesgar producción. ¿Qué secuencia de pruebas es correcta?",
        "wrong": [
          "Interrupción total primero, luego mesa redonda si aparecen problemas",
          "Prueba en paralelo primero, luego leer el plan si queda tiempo libre",
          "Solo simulación, repetida hasta que el equipo memorice todo el plan"
        ],
        "x": "Objetivo 7.12: las pruebas del DRP suben en realismo e interrupción: lectura (lista de verificación), recorrido guiado (mesa redonda), simulación, paralelo, y solo rara vez interrupción total, donde producción realmente conmuta."
      },
      "5733f021-ddbc-459b-a6a5-4f83c4a6bf41": {
        "a": "Arreglos de trabajo alternos para funciones críticas del negocio",
        "q": "TI puede restaurar sistemas en cuatro horas, pero ningún empleado puede llegar al edificio para usarlos. ¿Qué añade la continuidad del negocio?",
        "wrong": [
          "Servidores más rápidos para que los sistemas restaurados respondan antes",
          "Más copias de respaldo guardadas en el mismo edificio de la sede central",
          "Una política de firewall más estricta para el segmento de red recuperado"
        ],
        "x": "Objetivo 7.13: la planificación y ejercicios de continuidad mantienen en marcha las funciones críticas — personas, locales, proveedores y comunicaciones — mientras la recuperación ante desastres restaura TI. Un sistema recuperado al que nadie puede llegar no recupera nada."
      },
      "fb61f6da-267f-46d0-ba56-221b2876dc4b": {
        "a": "Vestíbulo de acceso con puertas entrelazadas y controles de guardia",
        "q": "Colarse por la puerta del centro de datos es común en el cambio de turno. ¿Qué par de controles lo aborda directamente?",
        "wrong": [
          "Una política de contraseñas más fuerte para cuentas administradoras allí",
          "Cámaras grabando la puerta",
          "Letreros pidiendo amablemente al personal no sostener puertas a extraños"
        ],
        "x": "Objetivo 7.14: la seguridad física superpone controles perimetrales (cercas, iluminación, guardias, barreras) con controles internos (cerraduras, mantraps, cámaras, alarmas). Grabar a quien se cuela es detectivo; las puertas entrelazadas previenen la entrada."
      },
      "d5621f2a-8499-409b-8d66-28baabdea66b": {
        "a": "Evacuar a las personas con seguridad; sistemas y evidencia después",
        "q": "Suena una alarma de incendio durante una sospecha de intrusión en la sala de servidores. ¿Cuál es la primera prioridad?",
        "wrong": [
          "Encerrar al personal dentro hasta identificar y atrapar al intruso ya",
          "Apagar los servidores primero para que no se robe ningún dato mientras",
          "Silenciar la alarma para que los respondedores oigan moverse al intruso"
        ],
        "x": "Objetivo 7.15: seguridad y protección del personal: seguridad en viajes, capacitación y concienciación, gestión de emergencias y procedimientos de coacción. La seguridad de la vida supera a sistemas, datos y evidencia; las puertas de escape fallan de forma segura."
      }
    },
    "summary": "Investigaciones y forense, registro y monitoreo, configuración y operaciones privilegiadas, gestión de incidentes, parcheo y cambio, recuperación y recuperación ante desastres, seguridad física y seguridad del personal.",
    "title": "Dominio 7: Operaciones de seguridad en profundidad (13 %)"
  },
  "cissp-d8": {
    "title": "Dominio 8: Seguridad del desarrollo de software (10 %)",
    "summary": "SDLC, DevSecOps, codificación segura y adquisición de software.",
    "cards": {
      "d1d86b51-c40f-42ce-8390-b8c19163f9de": {
        "q": "¿Cuándo debe integrarse la seguridad en el SDLC?",
        "a": "Desde el principio: requisitos y diseño",
        "x": "Corregir fallas después cuesta mucho más. «Shift left».",
        "wrong": [
          "Después del despliegue, cuando los usuarios hayan encontrado errores",
          "Solo en las pruebas, justo antes del día de lanzamiento",
          "Al final del proyecto, después de que todo se entregue"
        ]
      },
      "9dbaa052-ba2d-4c0a-8401-cc88245b550c": {
        "q": "¿Qué mide el modelo SAMM o BSIMM?",
        "a": "La madurez del programa de seguridad de software",
        "x": "OWASP SAMM es abierto; BSIMM es descriptivo, basado en empresas reales.",
        "wrong": [
          "La velocidad del código, lo rápido que se ejecuta el software",
          "Las puntuaciones CVSS, que califican cada vulnerabilidad encontrada",
          "Los costos de la nube, cuánto es la factura de alojamiento"
        ]
      },
      "a2f4c608-cbc0-491d-ac06-4f1d2b6143db": {
        "q": "¿Cuál es el nivel de madurez CMMI para «optimización»?",
        "a": "Nivel 5 (en este modelo)",
        "x": "1 Inicial, 2 Gestionado, 3 Definido, 4 Gestionado cuantitativamente, 5 En optimización.",
        "wrong": [
          "Nivel 3",
          "Nivel 4",
          "Nivel 1"
        ]
      },
      "334fe4b8-f092-4038-ae1a-929e680fd7be": {
        "q": "¿Qué es DevSecOps?",
        "a": "Integrar seguridad automatizada en los pipelines DevOps",
        "x": "SAST, SCA, DAST, escaneo IaC y escaneo de secretos en CI/CD.",
        "wrong": [
          "Un equipo de seguridad separado trabajando en aislamiento",
          "Solo revisiones manuales de código, sin automatización en el pipeline",
          "Un proveedor de nube que aloja los servidores de compilación"
        ]
      },
      "9154ee93-d2c3-40ca-af42-6e7b89ec6874": {
        "q": "¿Qué es el análisis de composición de software (SCA)?",
        "a": "Identificar componentes de terceros y sus vulnerabilidades conocidas",
        "x": "Produce o consume SBOM.",
        "wrong": [
          "Revisión estática de código, leer todo el código fuente a ojo con cuidado",
          "Prueba de carga, golpear la aplicación con tráfico pesado primero",
          "Una prueba de penetración contra los sistemas y servidores de producción"
        ]
      },
      "0ac2d80a-0938-4b12-85e3-87e8632c6f21": {
        "q": "¿Qué es un objeto polimórfico frente a la poliinstanciación?",
        "a": "Misma interfaz, comportamiento distinto; múltiples versiones de datos por autorización",
        "x": "La poliinstanciación evita la inferencia en bases de datos MAC.",
        "wrong": [
          "Ambos términos describen exactamente la misma idea",
          "Dos tipos de malware, virus y troyanos juntos",
          "Dos uniones SQL, interna y externa, combinadas"
        ]
      },
      "76097666-9a66-49b8-b83c-75da5351534a": {
        "q": "¿Cuál es un riesgo principal de seguridad de API?",
        "a": "La autorización a nivel de objeto rota (BOLA)",
        "x": "OWASP API Top 10 n.º 1: verifica que quien llama sea dueño de cada objeto.",
        "wrong": [
          "Respuestas lentas, páginas que tardan demasiado en cargar",
          "Demasiados endpoints, más de los que nadie puede contar",
          "El formato JSON, la forma en que se estructuran los datos"
        ]
      },
      "105b5eb3-0e02-4386-bc0b-14b5f10899df": {
        "q": "¿Qué es el depósito de código en custodia (code escrow)?",
        "a": "Un tercero guarda el código fuente ante la falla del proveedor",
        "x": "Protege a los compradores de software comercial crítico.",
        "wrong": [
          "Cifrar el código fuente en reposo en el repositorio",
          "La firma de código, que prueba quién compiló el archivo binario",
          "Abrir el código para que cualquiera lo use libremente"
        ]
      },
      "61b793a8-c195-4723-893b-b7bac47a3719": {
        "q": "¿Qué garantiza una transacción de base de datos ACID?",
        "a": "Atomicidad, consistencia, aislamiento, durabilidad",
        "x": "Asegura la integridad de las transacciones.",
        "wrong": [
          "Disponibilidad, confidencialidad, integridad, durabilidad",
          "Acceso, control, identidad, datos",
          "Auditoría, cumplimiento, integridad, eliminación, en condiciones normales"
        ]
      },
      "2ddec9f1-2f14-4f01-9034-d9dc3aeee747": {
        "q": "¿Cuál es el riesgo de los asistentes de codificación con IA en el SDLC?",
        "a": "Código inseguro o problemático en licencias aceptado sin revisión",
        "x": "Mantén la revisión humana, SAST y SCA sobre el código generado.",
        "wrong": [
          "Teclean demasiado rápido para que un humano los siga",
          "No cuestan nada, completamente gratis para siempre",
          "No pueden escribir pruebas, solo código de producción para la aplicación"
        ]
      },
      "d8c01993-1b6e-4d2f-aed7-5933a72f7468": {
        "q": "¿Qué es un sandbox en seguridad de software?",
        "a": "Un entorno restringido para código no confiable",
        "x": "Los navegadores aíslan pestañas; las aplicaciones móviles están aisladas.",
        "wrong": [
          "Una base de datos de prueba con copias de datos de producción",
          "Un repositorio de código con cada versión jamás escrita",
          "Un depurador que recorre el código paso a paso"
        ]
      },
      "13fbe26f-8b52-4e12-adbe-dfb46787810c": {
        "q": "¿Qué debe evaluarse en el software adquirido (de terceros)?",
        "a": "Requisitos de seguridad, prácticas del proveedor y obligaciones contractuales",
        "x": "Incluye SaaS: revisa informes SOC 2 y términos de manejo de datos.",
        "wrong": [
          "Solo el precio, lo que cueste la licencia al año",
          "Solo las funciones, lo que la herramienta puede hacer por nosotros",
          "Nada si es popular — todos los demás ya lo usan, así que debe ser seguro"
        ]
      },
      "09e7903d-26c3-4366-8f76-9d3c48ae0ba6": {
        "q": "¿Qué es el modelo en cascada (waterfall)?",
        "a": "Fases secuenciales, cada una termina antes de la siguiente",
        "x": "Requisitos, diseño, implementación, verificación, mantenimiento; volver a fases anteriores es costoso.",
        "wrong": [
          "Sprints iterativos, ciclos cortos con demos regulares",
          "Todo en paralelo, todas las fases al mismo tiempo",
          "Construir primero y planificar sobre la marcha"
        ]
      },
      "74bceb38-abe3-4159-bf84-83b3a00c2f87": {
        "q": "¿Qué es el desarrollo ágil?",
        "a": "Entrega iterativa e incremental con estrecha colaboración del cliente",
        "x": "Software funcionando en ciclos cortos; los requisitos evolucionan con la retroalimentación.",
        "wrong": [
          "Desarrollo sin documentación de ningún tipo",
          "Una gran entrega al final del todo",
          "Cascada con reuniones, las mismas fases renombradas"
        ]
      },
      "0286888d-bbf2-4542-b128-6b1a1c2420c5": {
        "q": "¿Cuáles son las responsabilidades (roles) de Scrum?",
        "a": "Product Owner, Scrum Master y los Desarrolladores",
        "x": "La Guía de Scrum (2020) nombra tres responsabilidades: el Product Owner ordena el backlog, el Scrum Master elimina impedimentos y los Desarrolladores construyen cada incremento.",
        "wrong": [
          "Gerente, probador, cliente — el trío habitual de proyecto",
          "Admin, usuario, auditor — el trío de operaciones juntos",
          "CEO, CTO, CISO — todo el equipo de liderazgo ejecutivo juntos"
        ]
      },
      "eefa6fb8-a5c4-42f3-9cbe-33acc058b325": {
        "q": "¿Cuáles son las ceremonias de Scrum?",
        "a": "Sprint Planning, Daily Scrum, Sprint Review y Sprint Retrospective",
        "x": "La Guía de Scrum (2020) los llama eventos. Los cuatro ocurren dentro del Sprint, que es en sí el evento contenedor.",
        "wrong": [
          "Las evaluaciones anuales, una vez al año con RR. HH.",
          "Los comités asesores de cambios, que aprueban formalmente cada cambio de producción",
          "Las pruebas de penetración, atacar el sistema de verdad"
        ]
      },
      "74ec406b-642d-49b0-8b1c-0d37bd03917a": {
        "q": "¿Qué es el modelo en espiral?",
        "a": "Desarrollo iterativo con análisis de riesgos en cada ciclo",
        "x": "Cada vuelta: planificar, evaluar el riesgo, diseñar, evaluar. Bueno para proyectos grandes y arriesgados.",
        "wrong": [
          "Una estrategia de copias para restaurar datos perdidos rápidamente",
          "Una topología de red, cómo están conectados los dispositivos",
          "Un tipo de malware que infecta documentos de oficina en silencio"
        ]
      },
      "82c5e673-9d0c-4835-a5b6-b1278aee5ab6": {
        "q": "¿Qué es RAD (desarrollo rápido de aplicaciones)?",
        "a": "Guiado por prototipos, iteraciones rápidas, mucha participación del usuario",
        "x": "La velocidad conlleva riesgo de controles de seguridad débiles si no se diseñan desde el inicio.",
        "wrong": [
          "Un protocolo de enrutamiento para intercambiar rutas de red",
          "Un método de copia para copiar datos cada noche",
          "Un conjunto de reglas de cortafuegos que bloquea todo tráfico no deseado en el borde"
        ]
      },
      "3c429113-6ca0-43f2-8821-e2326d8a1575": {
        "q": "¿SAST o DAST?",
        "a": "SAST lee el código fuente; DAST prueba la aplicación en ejecución",
        "x": "SAST encuentra fallas temprano; DAST encuentra problemas en tiempo de ejecución que SAST no puede ver. Usa ambos.",
        "wrong": [
          "SAST y DAST son la misma prueba",
          "SAST prueba redes en busca de puertos y servicios abiertos",
          "DAST lee el código fuente; SAST prueba la aplicación en ejecución, brevemente"
        ]
      },
      "2968ba4b-c272-4d59-9bc7-2858e0723dfa": {
        "q": "Cascada o ágil: ¿dónde encaja la seguridad?",
        "a": "Cascada: compuertas por fase; ágil: cada sprint",
        "x": "De cualquier modo, la seguridad es continua, no una fase final.",
        "wrong": [
          "Solo en cascada, nunca en un proyecto ágil",
          "Solo en ágil, nunca en un proyecto en cascada, tal como se describe aquí",
          "La seguridad no encaja en ninguno, siempre viene después de la entrega"
        ]
      },
      "5f2f1e2c-860c-4e49-8d99-4820f890e47a": {
        "q": "¿Qué es la «definición de terminado» desde el punto de vista de la seguridad?",
        "a": "Criterios de aceptación que incluyen comprobaciones de seguridad",
        "x": "Hace de la seguridad una compuerta de lanzamiento en equipos ágiles.",
        "wrong": [
          "El código compila limpiamente, sin errores del compilador",
          "Existen pruebas, al menos unas pocas",
          "La demo se ve bien, las pantallas están pulidas"
        ]
      },
      "fe75cec5-0082-48ac-834e-0a3ddb54ab8d": {
        "q": "¿Qué es un campeón de seguridad?",
        "a": "Un desarrollador que promueve prácticas seguras en su equipo",
        "x": "Escala AppSec integrando conocimiento de seguridad en cada equipo.",
        "wrong": [
          "El CISO, el ejecutivo a cargo de la seguridad general",
          "Un probador de penetración, que ataca sistemas para encontrar sus fallas",
          "Un administrador de cortafuegos que revisa cambios de reglas, en operación rutinaria"
        ]
      }
    },
    "puzzles": {
      "a163d6db-d3f3-4fe5-8e68-423b44b043de": {
        "prompt": "Ordena los niveles de madurez CMMI del 1 al 5.",
        "x": "La madurez crece del trabajo ad hoc a procesos medidos y en mejora continua.",
        "items": [
          "Inicial",
          "Gestionado",
          "Definido",
          "Gestionado cuantitativamente",
          "En optimización"
        ]
      }
    }
  },
  "cissp-d8b": {
    "cards": {
      "42a56e4b-97ee-4036-83f3-7e13229ac2ae": {
        "a": "Mover modelado de amenazas y requisitos de seguridad al diseño",
        "q": "La revisión de seguridad ocurre solo la semana antes del lanzamiento, y las fallas de diseño siguen enviándose. ¿Mejor cambio?",
        "wrong": [
          "Añadir una prueba de penetración más larga justo antes de cada versión",
          "Contratar más probadores para revisar el producto terminado con fuerza",
          "Congelar todas las funciones antes para dar más tiempo a las pruebas"
        ],
        "x": "Las fallas decididas en el diseño son más baratas de corregir allí. Una revisión tardía solo puede pagar arreglos cosméticos, así que requisitos de seguridad, casos de abuso y modelado de amenazas pertenecen a requisitos y diseño."
      },
      "4bbc28c8-6a7a-4d10-9c09-65f42dd718ac": {
        "a": "Añadir criterios de seguridad a la definición de terminado",
        "q": "Un equipo ágil dice que la seguridad frena los sprints, y las historias no llevan criterios de seguridad. ¿Mejor movimiento gerencial?",
        "wrong": [
          "Ejecutar una gran auditoría de seguridad al final de cada trimestre",
          "Dejar que cada desarrollador decida la seguridad por historia solo",
          "Mover todas las comprobaciones a un sprint separado de endurecimiento"
        ],
        "x": "Ágil toma la seguridad en piezas pequeñas: criterios de aceptación en las historias y una definición de terminado que incluye revisión, escaneo y pruebas. Un sprint de endurecimiento diferido rara vez se programa."
      },
      "ef5b1093-ede6-4171-b799-0308ac841859": {
        "a": "Usar SAMM como hoja de ruta, BSIMM para comparar con pares",
        "q": "El liderazgo quiere una hoja de ruta de seguridad de software y una comparación con firmas pares. ¿Qué par encaja?",
        "wrong": [
          "Usar el nivel cinco de CMMI como prueba de que el código es seguro",
          "Contar vulnerabilidades corregidas cada mes como prueba de madurez",
          "Pedir a auditores que califiquen a desarrolladores por velocidad"
        ],
        "x": "OWASP SAMM es una hoja de ruta abierta y prescriptiva de madurez; BSIMM describe lo que las firmas reales hacen, así que compara. CMMI califica madurez de proceso y por sí solo no prueba nada sobre código seguro."
      },
      "992284b6-1467-45d1-80b0-4ed93801deb6": {
        "a": "Enmascarar o sintetizar datos de prueba; producción controlada",
        "q": "Los desarrolladores copian la base de datos de producción al entorno de prueba para datos realistas. ¿Mejor respuesta?",
        "wrong": [
          "Permitirlo, ya que los desarrolladores ya tienen acceso a producción",
          "Cifrar la copia y enviar la clave por correo al líder del equipo",
          "Copiar solo los viernes y borrarla cada lunes por la mañana siempre"
        ],
        "x": "Una copia de prueba con registros reales de clientes es una brecha de producción tras controles más débiles. Enmascarar o datos sintéticos dan realismo sin exponer datos de producción."
      },
      "002ad14f-e883-4485-b4ee-588460bb651e": {
        "a": "Revocar y rotar los secretos, luego purgar y añadir escaneo",
        "q": "Se encuentran claves de nube codificadas en todo el historial del repositorio. ¿Cuál es la respuesta correcta?",
        "wrong": [
          "Borrar el archivo en una confirmación nueva y seguir adelante en silencio",
          "Hacer privado el repositorio y seguir usando las mismas claves de nube",
          "Renombrar las variables para que los escáneres dejen de marcarlas ya"
        ],
        "x": "Todo lo confirmado debe tratarse como comprometido: revocar y rotar primero, luego purgar el historial, mover secretos a una bóveda y bloquear empujes con escaneo de secretos."
      },
      "7062d4c9-28d0-4ff2-8979-86abff077bd1": {
        "a": "Rastrearla en el SBOM con un responsable y plazo de parche",
        "q": "Una dependencia con una vulnerabilidad crítica conocida no tiene responsable ni fecha de parche. ¿Mejor control?",
        "wrong": [
          "Esperar la próxima versión mayor para actualizar todo el conjunto ya",
          "Quitar la alerta del escáner para que el panel se mantenga verde",
          "Fijar la versión vieja para siempre y evitar cambios que rompan algo"
        ],
        "x": "El análisis de composición de software más un SBOM convierte fallas de cadena de suministro en trabajo con responsable y fecha. Ocultar la alerta o fijar para siempre intercambia una vulnerabilidad conocida por comodidad."
      },
      "4f251e6f-6062-4ed2-b186-710e965107f9": {
        "a": "El análisis estático no puede probar la autorización en ejecución",
        "q": "SAST reporta limpio, pero una prueba de penetración encuentra una falla de autorización en ejecución. ¿Cuál es la lección?",
        "wrong": [
          "Las herramientas SAST son inútiles y deben retirarse por completo ya",
          "Los probadores solo deben reprobar lo que los escáneres ya reportaron",
          "Escaneos limpios significan que la versión no necesita más pruebas"
        ],
        "x": "Cada técnica prueba una porción distinta: SAST encuentra patrones peligrosos en el código fuente, mientras la lógica de autorización, la configuración y el comportamiento en ejecución necesitan DAST, revisión y pruebas de penetración."
      },
      "148336bc-7e98-47fe-9849-b86df5b36e26": {
        "a": "Desplegar solo por CI/CD con identidad individual y auditada",
        "q": "Los desarrolladores despliegan directo a producción desde portátiles usando credenciales compartidas. ¿Mejor corrección?",
        "wrong": [
          "Compartir una contraseña más fuerte solo entre desarrolladores sénior",
          "Permitir despliegues desde portátil los viernes con menos tráfico",
          "Registrar despliegues en una hoja que el equipo actualiza semanalmente"
        ],
        "x": "El pipeline es infraestructura de producción: despliega con su propia identidad auditada, con puertas de pruebas y escaneos. Las credenciales compartidas de portátil destruyen la atribución y evaden cada puerta."
      },
      "40072425-05d4-4679-9140-495ffb35d326": {
        "a": "Dejar de registrar secretos; proteger y centralizar el almacén",
        "q": "Los registros de aplicación contienen contraseñas y tokens de sesión, guardados en cada servidor. ¿Mejor respuesta?",
        "wrong": [
          "Guardar los registros más tiempo para investigar incidentes pasados",
          "Restringir el acceso a registros a quienes escribieron el código",
          "Comprimir registros viejos para que los secretos ocupen menos disco"
        ],
        "x": "Los registros pertenecen a un almacén central, con acceso restringido y resistente a manipulación, y nunca deben contener secretos; de lo contrario, el propio almacén de registros se convierte en la brecha."
      },
      "642e2a07-1067-4ede-983f-a4c23efbbf2f": {
        "a": "Seguir reaperturas y defectos escapados, no velocidad de cierre, sobre esta base",
        "q": "Los tickets de vulnerabilidad cierran rápido pero siguen reabriéndose tras el lanzamiento. ¿Qué métrica dice la verdad?",
        "wrong": [
          "Recompensar equipos por cerrar tickets en un día laborable siempre",
          "Reportar solo hallazgos críticos a la alta gerencia cada mes ya",
          "Cerrar hallazgos automáticamente tras treinta días tranquilos ya"
        ],
        "x": "La velocidad de cierre por sí sola recompensa arreglos superficiales. Defectos escapados, tasas de reapertura y tiempo de remediación por severidad muestran si los arreglos realmente se sostienen."
      },
      "e12c4a1f-acbf-4153-80a8-35af38085ae1": {
        "a": "Alimentar entrada mal formada para hallar caídas y fallas",
        "q": "¿Para qué es realmente el fuzzing en un programa de desarrollo seguro?",
        "wrong": [
          "Cifrar el tráfico de prueba para que atacantes no lean las cargas",
          "Comprobar que cada función tenga un caso de prueba unitaria igual",
          "Medir el tiempo de respuesta bajo carga pesada simulada de usuarios"
        ],
        "x": "El fuzzing lanza entrada mal formada e inesperada a analizadores e interfaces para sacar caídas, fallas de memoria y casos no manejados que las pruebas normales nunca alcanzan."
      },
      "bafa2c07-a272-4c11-b1bd-c98d46093921": {
        "a": "Exigir revisión independiente; los autores nunca aprueban lo suyo",
        "q": "Para cumplir un plazo, un desarrollador aprueba y fusiona su propia solicitud de cambios. ¿Mejor respuesta gerencial?",
        "wrong": [
          "Permitir autoaprobación cuando el cambio parece pequeño y seguro ya",
          "Dejar que el servidor de construcción apruebe tras pasar las pruebas",
          "Revisar el código tras el lanzamiento si los usuarios reportan fallas"
        ],
        "x": "La evidencia de revisión depende de la independencia. La protección de ramas debe exigir un segundo par de ojos; la presión de plazos es exactamente cuando la autoaprobación hace su daño."
      },
      "e8286e14-ee6b-4168-9c97-4f0c063dbf13": {
        "a": "Evaluar la salud de mantenimiento y planear reemplazo o bifurcación",
        "q": "Una biblioteca popular de código abierto la mantiene un voluntario y no ha lanzado en dos años. ¿Mejor enfoque?",
        "wrong": [
          "Adoptarla igual porque la licencia no cuesta nada a la empresa hoy, para esta red",
          "Incorporar el código y nunca revisarlo de nuevo tras la adopción",
          "Ocultar su uso para que los auditores nunca hagan preguntas difíciles"
        ],
        "x": "La evaluación de código abierto sopesa licencia, actividad de mantenedores, cadencia de lanzamientos y respuesta a vulnerabilidades. Una dependencia que sostiene peso sin mantenedor necesita plan de reemplazo o bifurcación."
      },
      "61531c5f-ef1b-495b-9680-8fbd3f66d004": {
        "a": "Exigir evidencia y términos contractuales, o elegir otro proveedor",
        "q": "Un proveedor de software comercial crítico se niega a compartir ninguna práctica de seguridad. ¿Mejor decisión?",
        "wrong": [
          "Aceptar la garantía verbal del equipo de ventas y seguir adelante ya",
          "Comprarlo y depender solo de controles perimetrales para la seguridad",
          "Omitir la evaluación porque el software comercial siempre es seguro"
        ],
        "x": "El software adquirido hereda el ciclo de vida del proveedor. Sin evidencia, compromisos de divulgación y términos contractuales, las opciones honestas son controles compensatorios con aceptación formal u otro proveedor."
      },
      "14756f10-f955-4a14-a852-1661f8a66876": {
        "a": "Revisar SOC 2, términos, subprocesadores y salida/exportación",
        "q": "Un producto SaaS procesará datos de clientes. ¿Qué debe revisarse antes de adoptarlo?",
        "wrong": [
          "Revisar la página de precios y la tabla completa de comparación ya",
          "Preguntar si la interfaz admite modo oscuro para el personal de hoy",
          "Confirmar que la oficina del proveedor esté en nuestra zona horaria"
        ],
        "x": "Los servicios gestionados desplazan las operaciones, no la responsabilidad. Revisa informes de aseguramiento, manejo de datos, subprocesadores, credenciales de integración y cómo vuelven los datos al salir."
      },
      "17e25e68-dad2-40d8-80ed-349145082a6a": {
        "a": "Tratar el código generado como no confiable: revisar, escanear, probar",
        "q": "Un asistente de codificación de IA genera código que los desarrolladores fusionan sin revisar. ¿Cuál es el control del riesgo?",
        "wrong": [
          "Confiar, ya que el modelo entrenó con millones de muestras de código hoy",
          "Fusionar más rápido y corregir solo si los usuarios se quejan luego",
          "Prohibir toda herramienta y volver a escribir código solo a mano ya"
        ],
        "x": "El código generado puede cargar patrones inseguros, problemas de licencia y dependencias inventadas. Pasa la misma revisión, escaneo y pruebas que el código humano; la responsabilidad recae en quien lo fusiona."
      },
      "de8ab2ae-b814-4421-9f86-bbe876572db6": {
        "a": "Usar consultas parametrizadas en cada llamada a la base de datos",
        "q": "¿Cuál es la defensa principal correcta contra la inyección SQL en código de aplicación?",
        "wrong": [
          "Bloquear la palabra SELECT en cada campo de entrada de usuario ya",
          "Ocultar errores de base de datos tras una página genérica de error",
          "Renombrar tablas para que los atacantes no adivinen sus nombres ya"
        ],
        "x": "Las consultas parametrizadas separan código de datos por construcción. Listas de bloqueo, tablas renombradas y errores ocultos son capas cosméticas que un atacante rodea."
      },
      "161f0222-fa40-4a37-bc50-9209b77ea123": {
        "a": "Comprobar la propiedad del objeto en el servidor en cada solicitud",
        "q": "Cambiar el ID de registro en una URL de API devuelve registros de otros clientes. ¿Cuál es la falla y la corrección?",
        "wrong": [
          "Usar identificadores de registro más largos y difíciles de adivinar",
          "Ocultar el identificador dentro de una cookie en vez de la URL ya, en sí",
          "Advertir en los términos que no se acceda a registros de otros ya"
        ],
        "x": "Esto es autorización a nivel de objeto rota: la autenticación pasó, pero el servidor nunca comprobó que el llamante posee el objeto. ID inadivinables son oscuridad, no autorización."
      },
      "77e87ee4-86c6-4a96-8f4f-8dfaedfde7ab": {
        "a": "Aplicar límites de agregación, vistas e instanciación múltiple",
        "q": "Un analista deduce salarios individuales desde consultas agregadas permitidas a la base de datos. ¿Qué controles encajan?",
        "wrong": [
          "Cifrar los archivos de base de datos y rotar claves cada trimestre",
          "Dar a analistas acceso directo a tablas para informes más rápidos ya",
          "Respaldar la base de datos cada noche a una biblioteca de cintas ya"
        ],
        "x": "Los ataques de inferencia extraen valores protegidos desde consultas permitidas. Umbrales de agregación, vistas restringidas e instanciación múltiple entre niveles de clasificación limitan lo que puede deducirse."
      },
      "7f85ce29-3ff4-48a4-b0c3-9b156d60dd46": {
        "a": "Firmar artefactos y verificar firmas antes de la instalación",
        "q": "Un servidor de actualizaciones comprometido empuja una construcción troyanizada a cada estación. ¿Qué control lo previene?",
        "wrong": [
          "Escanear actualizaciones con antivirus después de que se instalen ya",
          "Publicar sumas de verificación en el mismo servidor de descargas ya",
          "Confiar en actualizaciones que llegan en horario laboral normal hoy"
        ],
        "x": "La firma de código con verificación antes de instalar significa que un punto de distribución comprometido no puede sustituir código malicioso. Las sumas alojadas junto a la descarga no prueban nada."
      }
    },
    "summary": "SDLC seguro y DevSecOps, repositorios de código y cadena de suministro, codificación segura y API, bases de datos, código malicioso y seguridad de IA/ML.",
    "title": "Dominio 8: Desarrollo de software en profundidad (10 %)"
  },
  "cissp-cap-d1": {
    "title": "Capstone D1: Juicio en escenarios",
    "summary": "Decisiones centradas en el riesgo: controles compensatorios, vacíos del BIA y excepciones a políticas.",
    "cards": {
      "ae4eeb83-807f-4a86-bd22-ca02ab5c832c": {
        "q": "Escenario: una evaluación de riesgos encuentra una vulnerabilidad crítica en la base de datos de pedidos, pero no existe parche y el negocio no puede apagarla. ¿Cuál es la MEJOR acción inmediata?",
        "a": "Aplicar un control compensatorio y documentar el riesgo residual",
        "x": "Cuando no puedes remediar, compensas: reduce la probabilidad o el impacto de otra manera, regístralo y obtén aceptación formal del riesgo. No hacer nada no es una opción.",
        "wrong": [
          "Desconectar la base de datos de inmediato sin importar el impacto en el negocio",
          "Aceptar el riesgo informalmente sin documentarlo",
          "Esperar el parche del proveedor antes de tomar cualquier acción, para este diseño"
        ]
      },
      "3ea5f34d-314c-4604-8b06-15ea6178fa7e": {
        "q": "Escenario: el BIA fija un RTO de 4 horas para el procesamiento de pedidos, pero el plan DR lo restaura en 12 horas. ¿Qué debes hacer PRIMERO?",
        "a": "Informar la brecha a la dirección, revisar la estrategia",
        "x": "El BIA define el requisito; el plan debe cumplirlo. La brecha es una decisión de riesgo para la dirección, no algo para aceptar en silencio o reconstruir unilateralmente.",
        "wrong": [
          "Comprar hardware de copias más rápido de inmediato, cueste lo que cueste",
          "Aceptar en silencio el RTO de 12 horas y no decir nada",
          "Reescribir tú mismo todo el plan DR durante el fin de semana"
        ]
      },
      "e10513ff-3325-41d0-84aa-020c91dd1e64": {
        "q": "Escenario: una nueva regulación de privacidad entra en vigor en seis meses y afecta tus datos de clientes de la UE. Como gerente de seguridad, ¿qué haces PRIMERO?",
        "a": "Realizar un análisis de brechas de los controles actuales frente a la regulación",
        "x": "No puedes planificar la remediación hasta saber qué falta. Evalúa primero, luego hoja de ruta, luego implementación.",
        "wrong": [
          "Contratar un delegado de protección de datos de inmediato",
          "Cifrar cada base de datos hoy",
          "Esperar a que el equipo legal te diga exactamente qué hacer sobre la regulación, para el uso diario"
        ]
      },
      "d7b6747a-55db-4267-9bb4-7fe24d2fca03": {
        "q": "Escenario: un ejecutivo senior pide una excepción a la política MFA por conveniencia. ¿Cuál es la MEJOR respuesta?",
        "a": "Aceptación formal documentada del riesgo, con controles compensatorios",
        "x": "Las excepciones a políticas solo son legítimas mediante el proceso de excepción: documentadas, limitadas en el tiempo, con riesgo aceptado. «Porque soy senior» no es un control.",
        "wrong": [
          "Concederla — los ejecutivos son objetivos de bajo riesgo, casi nunca atacados",
          "Concederla en silencio para evitar conflicto con el jefe",
          "Quitar MFA para todos para que la política sea «justa»"
        ]
      }
    }
  },
  "cissp-cap-d2": {
    "title": "Capstone D2: Juicio en escenarios",
    "summary": "Manejo de datos bajo presión: personal que se va, datos de prueba y retenciones legales.",
    "cards": {
      "9087edda-7af3-40bd-b12d-f2afc8e700e5": {
        "q": "Escenario: un empleado con acceso a datos personales de clientes renuncia hoy. Desde el punto de vista de la seguridad de datos, ¿qué importa PRIMERO?",
        "a": "Revocar el acceso de inmediato, luego sanitizar o reasignar los dispositivos",
        "x": "Contención antes que limpieza: corta el acceso para que nada más pueda salir, luego trata la remanencia de datos en el hardware.",
        "wrong": [
          "Formatear rápidamente su portátil para el próximo empleado",
          "Dejar que conserve el portátil hasta su último día",
          "Eliminar su cuenta de usuario solo la próxima semana, nunca antes"
        ]
      },
      "86ca8a1d-0350-48bf-9f73-a6e7b7003c4d": {
        "q": "Escenario: Marketing pide copiar datos de clientes de producción al entorno de prueba para «acelerar QA». ¿Cuál es la MEJOR respuesta?",
        "a": "Negarse — usar en su lugar datos enmascarados, anonimizados o sintéticos",
        "x": "Los entornos de prueba rara vez tienen controles de nivel de producción. Datos personales reales en pruebas son una brecha esperando a que un auditor (o un atacante) la encuentre.",
        "wrong": [
          "Permitirlo — las pruebas más rápidas ayudan al negocio",
          "Permitir una copia parcial para limitar la exposición",
          "Permitirlo si prometen eliminarla después, por escrito"
        ]
      },
      "505c5155-aecb-47ff-9daf-b52852c00e2c": {
        "q": "Escenario: Legal emite una retención legal que cubre seis meses de correo. ¿Qué debe ocurrir PRIMERO?",
        "a": "Suspender la retención y la destrucción de los datos afectados",
        "x": "Una retención legal prevalece sobre el calendario de retención. Destruir datos retenidos es expoliación, con graves consecuencias legales.",
        "wrong": [
          "Eliminar buzones viejos para liberar espacio rápidamente",
          "Archivar todo en cinta fuera de línea para guardarlo fuera del sitio",
          "Enviar a todo el personal los detalles de la demanda por correo"
        ]
      }
    }
  },
  "cissp-cap-d3": {
    "title": "Capstone D3: Juicio en escenarios",
    "summary": "Compromisos de arquitectura: diseño que falla de forma segura, controles en capas y gestión de claves.",
    "cards": {
      "c83c6d2e-4b63-4982-8003-4396d926eed4": {
        "q": "Escenario: estás revisando el diseño de una nueva aplicación de pagos. Si un componente falla inesperadamente, ¿cuál es la propiedad de diseño MÁS importante?",
        "a": "Fallar de forma segura (fail closed): las fallas deniegan el acceso en lugar de concederlo",
        "x": "Una falla que abre el acceso convierte cada error en una vulnerabilidad. Deniega por defecto, incluso — especialmente — cuando las cosas se rompen.",
        "wrong": [
          "Fallar abierto, para proteger la disponibilidad por encima de todo",
          "Registrar errores detallados directamente en pantalla para el usuario final",
          "Reintentar la operación fallida indefinidamente, para siempre si debe seguir intentando, en esta plataforma"
        ]
      },
      "ab451fe5-3535-4ef1-9dbd-19a5b881f93e": {
        "q": "Escenario: el equipo debate cortafuegos o IPS para el borde del centro de datos. ¿Cuál es la MEJOR recomendación?",
        "a": "Desplegar ambos: cortafuegos para acceso, IPS para amenazas",
        "x": "Son funciones de control distintas, no sustitutos. Las capas hacen que lo que un control pierde, otro lo atrape.",
        "wrong": [
          "Un cortafuegos de nueva generación solo es suficiente",
          "Un IPS en línea puede reemplazar el cortafuegos",
          "Ninguno: EDR en cada servidor basta"
        ]
      },
      "5d4fcf36-a202-4b64-a4f6-0fd6787bbf95": {
        "q": "Escenario: un diseño en la nube almacena las claves de cifrado junto a los datos cifrados en la misma cuenta con los mismos administradores. ¿Qué está mal?",
        "a": "Las claves necesitan su propio dominio de seguridad (KMS/HSM, separación de funciones)",
        "x": "Quien comprometa la cuenta obtiene la cerradura y la llave. Las claves y los datos deben tener caminos de acceso distintos.",
        "wrong": [
          "Nada — es conveniente y barato, así que déjalo",
          "Las claves pertenecen en cambio al código fuente de la aplicación, codificadas en texto claro",
          "Nada, mientras la cuenta tenga MFA activado"
        ]
      }
    }
  },
  "cissp-cap-d4": {
    "title": "Capstone D4: Juicio en escenarios",
    "summary": "Escenarios de defensa de red: VPN, evasión y segmentación.",
    "cards": {
      "e838c721-e774-43a8-a8e7-bf971a9ea529": {
        "q": "Escenario: el tráfico de una oficina sucursal a la sede debe cruzar Internet público. ¿Cuál es la protección MÁS apropiada?",
        "a": "Una VPN IPsec de sitio a sitio",
        "x": "Las VPN proporcionan confidencialidad e integridad sobre redes no confiables — la respuesta estándar para interconexión de sitios.",
        "wrong": [
          "Etiquetado VLAN a través de Internet",
          "Redirección de puertos en el enrutador de la sucursal",
          "Filtrado de direcciones MAC"
        ]
      },
      "c5a524bf-7a87-4974-b159-e10714e5ded0": {
        "q": "Escenario: tu IDS está perdiendo ataques que usan paquetes fragmentados especialmente diseñados para evadir firmas. ¿Cuál es la MEJOR defensa?",
        "a": "Normalizar y reensamblar fragmentos antes de la inspección",
        "x": "La evasión por fragmentación solo funciona si la inspección ve fragmentos. Reensambla primero, luego compara firmas.",
        "wrong": [
          "Ignorar los fragmentos — son inofensivos, solo ruido de red",
          "Bloquear todo ICMP en todas partes, en cada interfaz",
          "Apagar el IDS para detener el ruido"
        ]
      },
      "b0c1bbfd-5038-4300-8479-c5578dca8b83": {
        "q": "Escenario: el Wi-Fi de invitados y la LAN corporativa compartirán los mismos conmutadores y cortafuegos. ¿Cuál es el PRIMER paso de diseño?",
        "a": "Segmentarlos en VLAN y zonas de cortafuegos separadas",
        "x": "Los invitados no son confiables por definición. La segmentación contiene el movimiento lateral antes de ajustar cualquier otra cosa.",
        "wrong": [
          "Solo dar a los invitados una contraseña Wi-Fi fuerte, en esta plataforma",
          "Monitorear de cerca el tráfico de invitados",
          "Poner a los invitados en la misma VLAN que el personal por simplicidad"
        ]
      }
    }
  },
  "cissp-cap-d5": {
    "title": "Capstone D5: Juicio en escenarios",
    "summary": "Decisiones de identidad: federación, robo de sesión y secretos expuestos.",
    "cards": {
      "3e39f693-7852-4b94-b90a-b264e82977d9": {
        "q": "Escenario: una nueva herramienta SaaS de RR. HH. debe permitir al personal iniciar sesión con credenciales corporativas, pero las contraseñas nunca deben compartirse con el proveedor. ¿Cuál es el MEJOR estándar a usar?",
        "a": "Federación SAML (u OIDC) contra el proveedor de identidad corporativo",
        "x": "La federación delega la autenticación al IdP; la aplicación nunca ve una contraseña. SAML para SSO empresarial, OIDC para aplicaciones web modernas.",
        "wrong": [
          "Almacenar contraseñas corporativas en la propia aplicación SaaS",
          "Emitir una sola cuenta de servicio compartida a todo el personal",
          "Enviar contraseñas temporales directamente a los nuevos usuarios por correo"
        ]
      },
      "ce4c893f-8710-43c0-8dc7-34b2e0b31963": {
        "q": "Escenario: la sesión de un administrador fue secuestrada aunque MFA se aplicaba al iniciar sesión. ¿Qué control habría limitado MEJOR el daño?",
        "a": "Tiempos de espera cortos y reautenticación reforzada para acciones privilegiadas, en circunstancias ordinarias",
        "x": "MFA prueba la identidad al iniciar sesión; los controles de sesión limitan el radio de impacto tras un robo. Cuanto más poderosa la sesión, más corta su correa.",
        "wrong": [
          "Contraseñas más largas y complejas para administradores, rotadas cada mes",
          "Solicitudes MFA en cada clic que hagan",
          "Quitar MFA para reducir la fricción para los usuarios"
        ]
      },
      "0449aef1-3f75-4aa3-8ced-1e52c4e1e8a0": {
        "q": "Escenario: un desarrollador subió una clave API de producción a un repositorio público hace una hora. ¿Qué haces PRIMERO?",
        "a": "Revocar y rotar la clave de inmediato, luego investigar",
        "x": "Un secreto publicado es un secreto comprometido. La contención (rotación) no puede esperar a que termine la investigación.",
        "wrong": [
          "Eliminar el repositorio y esperar que nadie la haya visto",
          "Monitorear la clave en busca de mal uso antes de revocarla",
          "Programar la rotación para la próxima ventana de mantenimiento"
        ]
      }
    }
  },
  "cissp-cap-d6": {
    "title": "Capstone D6: Juicio en escenarios",
    "summary": "Triaje de pruebas: pruebas de penetración, priorización de hallazgos y afirmaciones de proveedores.",
    "cards": {
      "bf3f8518-d652-463f-b385-1fd498913b34": {
        "q": "Escenario: antes de un lanzamiento mayor quieres la MEJOR garantía contra vulnerabilidades en la aplicación en ejecución. ¿Qué prueba eliges?",
        "a": "Prueba de penetración",
        "x": "Las pruebas de penetración simulan atacantes reales contra el sistema en ejecución. SAST examina el código fuente; DAST automatiza comprobaciones de caja negra; ninguno reemplaza las pruebas adversariales.",
        "wrong": [
          "Solo una revisión del código fuente",
          "Un escaneo de vulnerabilidades de red",
          "Pruebas de aceptación de usuario"
        ]
      },
      "85391b1c-a8ba-40d5-93b9-186e06ed1033": {
        "q": "Escenario: un escaneo de vulnerabilidades devuelve 500 hallazgos en todo el parque. ¿Cómo priorizas PRIMERO?",
        "a": "Por riesgo: explotabilidad más impacto en el negocio, expuestos a Internet primero",
        "x": "Los escáneres informan la gravedad técnica, no tu riesgo. Un crítico en una caja de laboratorio aislada importa menos que un alto en el servidor de pagos.",
        "wrong": [
          "Corregirlos en orden alfabético, de la A a la Z",
          "Corregir cada «crítico» sin importar exposición, contexto o explotabilidad",
          "Ignorar todo lo encontrado hace más de 90 días"
        ]
      },
      "a08651af-fdff-4ed4-af5f-1d3b6961ce5e": {
        "q": "Escenario: un proveedor afirma cumplir SOC 2 durante la adquisición. Antes de firmar, ¿qué debes hacer?",
        "a": "Leer el informe SOC 2: alcance, período, salvedades",
        "x": "La gestión de riesgos de terceros funciona con evidencia, no afirmaciones. Verifica qué se auditó, cuándo y qué salvedades puso el auditor.",
        "wrong": [
          "Tomar la afirmación al pie de la letra, confiando completamente en el proveedor",
          "Pedir un descuento mayor en lugar de evidencia",
          "Exigir también ISO 27001 sin verla, a ciegas"
        ]
      }
    }
  },
  "cissp-cap-d7": {
    "title": "Capstone D7: Juicio en escenarios",
    "summary": "Operaciones bajo fuego: contención, triaje de alertas y aprendizaje.",
    "cards": {
      "24829796-20b3-4749-97fd-7c80bbb58fc9": {
        "q": "Escenario: el SOC observa ransomware cifrando activamente recursos compartidos de archivos AHORA MISMO. ¿Cuál es la PRIMERA acción?",
        "a": "Aislar los sistemas afectados de la red",
        "x": "La respuesta a incidentes sigue contener → erradicar → recuperar. Detener la propagación va antes que la forense, las copias o las culpas.",
        "wrong": [
          "Pagar el rescate de inmediato",
          "Empezar primero por restaurar desde la copia",
          "Eliminar los archivos cifrados para detener la propagación del ransomware"
        ]
      },
      "80d8fb7e-6eff-4281-9cfa-c9a81d6fa2b9": {
        "q": "Escenario: una alerta a las 3 a. m. informa un solo inicio de sesión fallido de un usuario. ¿Cómo debe tratarla el SOC?",
        "a": "Prioridad baja: ruido de fondo salvo corroboración",
        "x": "El triaje trata de fidelidad. Un inicio fallido es ruido de fondo esperado; quinientos desde una IP son un incidente.",
        "wrong": [
          "Despertar al CISO de inmediato",
          "Bloquear inmediatamente la IP de origen, antes de verificar nada",
          "Desactivar todas las alertas como inútiles, solo gritan que viene el lobo"
        ]
      },
      "6eb5d672-fa7e-49b0-9cb7-5b58e823faa7": {
        "q": "Escenario: un incidente está resuelto y los sistemas restaurados. ¿Cuál es el paso MÁS importante antes de cerrarlo?",
        "a": "Revisión de lecciones aprendidas, luego actualizar playbooks y controles",
        "x": "Sin la revisión posterior al incidente, el mismo incidente se repetirá. La mejora — no la velocidad de cierre — es el objetivo.",
        "wrong": [
          "Eliminar los tickets para mantener las métricas limpias",
          "Disciplinar duramente al usuario que hizo clic en el enlace, como advertencia",
          "Cerrarlo rápido para proteger la métrica MTTR"
        ]
      }
    }
  },
  "cissp-cap-d8": {
    "title": "Capstone D8: Juicio en escenarios",
    "summary": "Decisiones de desarrollo seguro: cadena de suministro, secretos y shift-left.",
    "cards": {
      "8335f93f-cda3-430f-bcc2-a186ec54dc11": {
        "q": "Escenario: los desarrolladores quieren adoptar una biblioteca de código abierto popular. ¿Qué debe ocurrir PRIMERO?",
        "a": "Evaluar su licencia, salud de mantenimiento y vulnerabilidades conocidas (SCA)",
        "x": "Diligencia debida de la cadena de suministro: compatibilidad de licencia, actividad de commits e historial CVE antes de que se entregue una línea.",
        "wrong": [
          "Usarla — el código abierto popular es inherentemente seguro, ese es todo el punto",
          "Reescribir la funcionalidad desde cero",
          "Comprobar solo el número de estrellas en GitHub"
        ]
      },
      "ce8ae154-d158-4540-b41f-8e691f8f9f8a": {
        "q": "Escenario: una revisión de código encuentra claves AWS codificadas en el repositorio. ¿Cuál es la MEJOR corrección inmediata?",
        "a": "Revocar las claves, mover los secretos a una bóveda, añadir escaneo",
        "x": "El secreto subido está comprometido en el momento en que se empuja. Revoca primero, luego corrige el proceso para que no pueda repetirse.",
        "wrong": [
          "Eliminar las claves del último commit y seguir adelante",
          "Restringir el acceso al repositorio y seguir usando las claves de todos modos",
          "Enviar un correo al equipo pidiéndole que no use las claves"
        ]
      },
      "b4c87d0d-dd26-4496-8eef-738286432e7b": {
        "q": "Escenario: la dirección pregunta dónde en el SDLC es más barato corregir un error de seguridad. ¿Cuál es la respuesta correcta?",
        "a": "Lo antes posible: requisitos y diseño",
        "x": "El costo de remediación crece exponencialmente a lo largo del ciclo de vida. El modelado de amenazas en diseño es órdenes de magnitud más barato que un parche de emergencia en producción.",
        "wrong": [
          "En producción — la retroalimentación del mundo real es la más rápida",
          "Durante la prueba de penetración previa al lanzamiento, justo antes de salir",
          "El costo es el mismo en cada fase"
        ]
      }
    }
  }
};
