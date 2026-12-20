// Traducción es (español neutro, registro « tú ») de las lecciones
// de Cloud (1/9: cl-concepts, la lección gratuita del recorrido,
// traducida el 2026-12-20 — era la última lección gratuita solo en
// inglés; sus tarjetas ya estaban en free-decks.es.js) — solo
// fuente de autoría, leída por scripts/export-content.mjs. Nunca
// importar desde el código de la aplicación: el cuerpo gratuito
// traducido entra en el paquete público vía freeLessonContentI18n,
// como net-osi/sec-concepts/lx-cli/py-basics. Estructura
// estrictamente paralela a ../cloud.js — lo verifica la prueba de
// paridad src/i18n/lessonI18n.test.js. Los comandos, el código y
// las siglas quedan en inglés; los comentarios y rótulos se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "cl-concepts": {
    "cheatSheet": [
      [
        "NIST 800-145",
        "5 características: autoservicio, acceso a la red, agrupación, elasticidad, medido"
      ],
      [
        "IaaS — Infrastructure as a Service",
        "El cliente gestiona el SO y hacia arriba"
      ],
      [
        "PaaS — Platform as a Service",
        "El proveedor opera el SO y el runtime"
      ],
      [
        "FaaS — Function as a Service",
        "Funciones serverless, p. ej. Lambda"
      ],
      [
        "SaaS — Software as a Service",
        "El cliente conserva datos, usuarios, acceso"
      ],
      [
        "Híbrida / comunitaria",
        "Local + pública / compartida por un sector"
      ],
      [
        "Responsabilidad compartida",
        "Proveedor: de la nube; cliente: en la nube"
      ],
      [
        "CapEx → OpEx",
        "Pagar por uso"
      ],
      [
        "Elasticidad",
        "Escalado automático en ambas direcciones"
      ],
      [
        "Región frente a AZ",
        "Geografía frente a centros de datos aislados"
      ],
      [
        "Ubicación perimetral",
        "Caché de CDN cerca de los usuarios"
      ],
      [
        "Dependencia (lock-in)",
        "Mitigar: estándares abiertos, contenedores, IaC"
      ]
    ],
    "examples": [
      {
        "code": "Capa            Local     IaaS        PaaS        SaaS\n--------------  --------  ----------  ----------  ----------\nDatos y acceso  Tú        Tú          Tú          Tú\nAplicación      Tú        Tú          Tú          Proveedor\nRuntime / SO    Tú        Tú          Proveedor   Proveedor\nVirtualización  Tú        Proveedor   Proveedor   Proveedor\nHardware        Tú        Proveedor   Proveedor   Proveedor",
        "explanation": "Cada paso de IaaS a SaaS entrega más capas al proveedor, pero tus datos y quién puede acceder a ellos siempre son tuyos.",
        "title": "Quién gestiona qué"
      }
    ],
    "further_reading": [
      {
        "title": "NIST SP 800-145: The NIST Definition of Cloud Computing",
        "url": "https://csrc.nist.gov/pubs/sp/800/145/final"
      },
      {
        "title": "NIST SP 800-144: Guidelines on Security and Privacy in Public Cloud Computing",
        "url": "https://csrc.nist.gov/pubs/sp/800/144/final"
      },
      {
        "title": "Cloud Security Alliance — Security Guidance v4",
        "url": "https://cloudsecurityalliance.org/artifacts/security-guidance-v4"
      }
    ],
    "learn": [
      {
        "body": [
          "El NIST SP 800-145 define cinco características esenciales: autoservicio bajo demanda, acceso amplio a la red, agrupación de recursos, elasticidad rápida y servicio medido. Si no puedes aprovisionarlo tú mismo en minutos y pagar por uso, es alojamiento, no nube.",
          "Elasticidad significa que los recursos suben y bajan automáticamente con la demanda. La escalabilidad es la capacidad de crecer; la elasticidad es hacerlo automáticamente, en ambas direcciones. En lo financiero, la nube traslada el gasto de CapEx (comprar hardware por adelantado) a OpEx (pagar por uso)."
        ],
        "heading": "Qué hace que algo sea «nube»"
      },
      {
        "body": [
          "Los tres modelos de servicio son una escala gradual de quién gestiona qué: cuanto más arriba de la pila alquilas, menos operas, y menos controlas.",
          {
            "stack": {
              "items": [
                {
                  "badge": "IaaS",
                  "does": "El proveedor opera el hardware, la virtualización y las instalaciones; tú gestionas el sistema operativo, el runtime, el middleware, los datos y las aplicaciones. El mayor control, la mayor responsabilidad, incluido aplicar tú mismo los parches del SO.",
                  "examples": "EC2, máquinas virtuales de Azure — examen: tú aplicas los parches del SO",
                  "name": "IaaS — Infrastructure as a Service",
                  "tag": "tú gestionas: el SO y hacia arriba",
                  "tone": 2
                },
                {
                  "badge": "PaaS",
                  "does": "El proveedor suma el SO, el runtime y el middleware a su lado; tú despliegas código y datos. Dejas de aplicar parches a servidores, pero sigues siendo dueño de la aplicación, su configuración y sus vulnerabilidades.",
                  "examples": "App Service, Elastic Beanstalk — examen: nunca tocas el SO",
                  "name": "PaaS — Platform as a Service",
                  "tag": "tú gestionas: código y datos",
                  "tone": 4
                },
                {
                  "badge": "FaaS",
                  "does": "Serverless: un paso más allá de PaaS. Despliegas funciones sueltas; el proveedor las ejecuta, las escala y las factura por milisegundo. Sin servidores en los que pensar, pero cuidado con los arranques en frío, los tiempos límite de ejecución y la dependencia del proveedor.",
                  "examples": "Lambda, Azure Functions — examen: facturado por invocación",
                  "name": "FaaS — Function as a Service",
                  "tag": "tú gestionas: solo funciones",
                  "tone": 5
                },
                {
                  "badge": "SaaS",
                  "does": "El proveedor opera toda la aplicación; tú la configuras y eres dueño de tus datos, tus usuarios y el acceso. La menor carga operativa, pero un ajuste de uso compartido mal configurado sigue siendo tu brecha, no la suya.",
                  "examples": "Microsoft 365, Salesforce — examen: los datos y el acceso siguen siendo tuyos",
                  "name": "SaaS — Software as a Service",
                  "tag": "tú gestionas: datos y usuarios",
                  "tone": 6
                }
              ],
              "title": "Modelos de servicio en la nube: quién gestiona qué"
            }
          },
          "El despliegue es una pregunta separada del modelo de servicio: dónde vive físicamente la nube y con quién se comparte.",
          {
            "stack": {
              "items": [
                {
                  "badge": "Pub",
                  "does": "Capacidad de cómputo vendida a cualquiera por Internet en infraestructura compartida. La más barata y la más elástica; compartes el edificio con desconocidos, aislado por los controles del proveedor.",
                  "examples": "Startups, dev/test, cargas web elásticas",
                  "name": "Nube pública",
                  "tag": "propiedad del proveedor",
                  "tone": 1
                },
                {
                  "badge": "Priv",
                  "does": "Infraestructura en la nube operada únicamente para una organización, en las instalaciones o alojada. Más control y aislamiento, pero cargas con la planificación de capacidad que la nube pública debía eliminar.",
                  "examples": "Datos regulados, reglas estrictas de residencia",
                  "name": "Nube privada",
                  "tag": "un solo inquilino",
                  "tone": 2
                },
                {
                  "badge": "Comm",
                  "does": "Compartida por varias organizaciones con preocupaciones comunes: hospitales, agencias gubernamentales, consorcios de investigación. Reparte el costo y el esfuerzo de cumplimiento entre miembros con necesidades similares.",
                  "examples": "Salud, gobierno, grupos de investigación",
                  "name": "Nube comunitaria",
                  "tag": "compartida por un sector",
                  "tone": 3
                },
                {
                  "badge": "Hyb",
                  "does": "Las instalaciones propias o la nube privada trabajando junto con la nube pública: desbordar a la pública en los picos de demanda y mantener los datos regulados en casa. El modelo que la mayoría de las empresas reales opera en la práctica.",
                  "examples": "Datos sensibles en local, desborde a la pública",
                  "name": "Nube híbrida",
                  "tag": "mixta",
                  "tone": 4
                }
              ],
              "title": "Modelos de despliegue en la nube"
            }
          }
        ],
        "heading": "Modelos de servicio y de despliegue"
      },
      {
        "body": [
          "El proveedor protege la nube en sí (centros de datos, hardware, la capa de virtualización); el cliente protege lo que pone en la nube. La división se mueve con el modelo: en IaaS aplicas los parches del SO; en SaaS, no.",
          "Algunas responsabilidades nunca se mueven. En todos los modelos, el cliente es dueño de sus datos, sus usuarios y la configuración de acceso. Un contenedor de almacenamiento público mal configurado siempre es problema del cliente."
        ],
        "heading": "Responsabilidad compartida"
      },
      {
        "body": [
          "Una región es un área geográfica; una zona de disponibilidad (AZ) es uno o más centros de datos aislados dentro de una región, con energía y red independientes. Reparte las cargas entre AZ para alta disponibilidad, y entre regiones para recuperación ante desastres. Las ubicaciones perimetrales guardan contenido en caché cerca de los usuarios como parte de un CDN, como CloudFront, Azure Front Door o Cloud CDN.",
          "La dependencia del proveedor (vendor lock-in) es depender de los servicios propietarios de un solo proveedor. Redúcela con estándares abiertos, contenedores e infraestructura como código portable, y acéptala deliberadamente donde un servicio gestionado lo vale."
        ],
        "heading": "Dónde se ejecuta la nube"
      }
    ],
    "overview": [
      "La computación en la nube cambió cómo las organizaciones compran y operan la TI: capacidad bajo demanda, pagada según se usa, gestionada mediante API. También cambió quién es responsable de qué, y malinterpretar esa división está detrás de muchas brechas en la nube.",
      "Esta lección cubre la definición del NIST, los modelos de servicio y de despliegue, el modelo de responsabilidad compartida, CapEx frente a OpEx, la elasticidad, las regiones, las zonas de disponibilidad y las ubicaciones perimetrales (edge), y la dependencia del proveedor (vendor lock-in)."
    ]
  }
};
