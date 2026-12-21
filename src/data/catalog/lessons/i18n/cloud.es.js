// Traducción es (español neutro, registro « tú ») de las lecciones
// de Cloud (9/9: cl-concepts … cl-sre; cl-concepts …
// cl-containers-iac traducidas el 2026-12-20, cl-security,
// cl-ccsp y cl-sre el 2026-12-21 — las tarjetas
// de cl-concepts ya estaban en free-decks.es.js) — solo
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
  },
  "cl-core-services": {
    "cheatSheet": [
      [
        "VM",
        "EC2 · Azure VMs · Compute Engine"
      ],
      [
        "Almacén de objetos",
        "S3 · Blob Storage · Cloud Storage"
      ],
      [
        "Bloque / archivos",
        "EBS (una instancia) / EFS (compartido)"
      ],
      [
        "Archivo",
        "S3 Glacier (Deep Archive el más barato)"
      ],
      [
        "BD relacional",
        "RDS/Aurora · Azure SQL · Cloud SQL"
      ],
      [
        "NoSQL",
        "DynamoDB · Cosmos DB · Firestore/Bigtable"
      ],
      [
        "Red",
        "VPC · VNet · VPC (global en GCP)"
      ],
      [
        "Identidad",
        "IAM · Entra ID · Cloud IAM"
      ],
      [
        "Auditoría de API",
        "CloudTrail · Activity Log · Cloud Audit Logs"
      ],
      [
        "Monitoreo",
        "CloudWatch · Azure Monitor · Cloud Monitoring"
      ],
      [
        "Kubernetes",
        "EKS · AKS · GKE"
      ],
      [
        "AWS Organizations",
        "Gestión multicuenta con SCP"
      ]
    ],
    "examples": [
      {
        "code": "Necesidad          AWS            Azure                 Google Cloud\n-----------------  -------------  --------------------  ---------------\nMáquinas virtuales EC2            Virtual Machines      Compute Engine\nAlmacén de objetos S3             Blob Storage          Cloud Storage\nFunciones serverless Lambda         Functions             Cloud Run functions\nSQL gestionado     RDS            Azure SQL Database    Cloud SQL\nKubernetes         EKS            AKS                   GKE",
        "explanation": "Los conceptos se transfieren entre proveedores; aprende primero la categoría y después el nombre del producto.",
        "title": "La misma necesidad, tres nubes"
      }
    ],
    "further_reading": [
      {
        "title": "AWS documentation",
        "url": "https://docs.aws.amazon.com/"
      },
      {
        "title": "Google Cloud products",
        "url": "https://cloud.google.com/products"
      },
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Las máquinas virtuales son EC2 en AWS, Virtual Machines en Azure y Compute Engine en GCP. Kubernetes gestionado es EKS, AKS y GKE.",
          "El almacenamiento de objetos (S3, Azure Blob Storage, Google Cloud Storage) guarda archivos como objetos en buckets, accesibles por HTTPS: barato, duradero y prácticamente ilimitado. El almacenamiento en bloque (EBS en AWS) es un disco virtual conectado a una instancia; EFS ofrece almacenamiento de archivos compartido. Para archivos rara vez consultados, las clases S3 Glacier son mucho más baratas, con Deep Archive la más barata, pero la recuperación tarda de minutos a horas."
        ],
        "heading": "Cómputo y almacenamiento"
      },
      {
        "body": [
          "Las bases de datos relacionales gestionadas (RDS y Aurora en AWS, Azure SQL Database, Cloud SQL) se encargan de parches, copias de seguridad y conmutación por error. Los almacenes clave-valor NoSQL gestionados incluyen DynamoDB, Cosmos DB y Firestore o Bigtable.",
          "Tu red virtual aislada es una VPC en AWS, una VNet en Azure y una VPC en GCP (donde las VPC son globales en vez de regionales)."
        ],
        "heading": "Bases de datos y redes"
      },
      {
        "body": [
          "La identidad es IAM en AWS (con IAM Identity Center para inicio de sesión único), Microsoft Entra ID en Azure y Cloud IAM en GCP. Cada llamada a la API puede registrarse para auditoría: CloudTrail en AWS, Activity Log en Azure y Cloud Audit Logs en GCP. Las métricas y registros van a CloudWatch, Azure Monitor o Cloud Monitoring y Logging.",
          "AWS Organizations gestiona centralmente muchas cuentas con Service Control Policies. Cuentas separadas para producción, desarrollo y seguridad son el límite de aislamiento recomendado, porque un problema en una cuenta no puede tocar directamente otra."
        ],
        "heading": "Identidad, auditoría y monitoreo"
      },
      {
        "body": [
          "Toma una aplicación simple de tres niveles y coloca cada parte en los servicios anteriores. El frontend estático —HTML, CSS e imágenes— vive en almacenamiento de objetos, servido directamente por HTTPS sin servidor que parchear. La lógica de la aplicación corre en máquinas virtuales o contenedores detrás de un balanceador de carga, así una instancia fallida nunca tumba el sitio.",
          "Los datos de usuario viven en una base de datos relacional gestionada, que maneja copias y conmutación por ti, mientras el estado de sesión va en un almacén clave-valor gestionado. El DNS apunta el dominio al balanceador, y cada llamada a la API se registra en la pista de auditoría para responder después «¿quién cambió esto?».",
          "Lo importante es el patrón, no el proveedor: contenido estático en almacenamiento de objetos, cómputo sin estado, datos gestionados y pista de auditoría. Aprende a dibujar esa imagen una vez y podrás reconstruirla en cualquier nube cambiando los nombres de producto de la tabla anterior."
        ],
        "heading": "Un ejemplo trabajado: una pequeña aplicación web"
      }
    ],
    "overview": [
      "Cada nube ofrece las mismas piezas con nombres distintos: máquinas virtuales, almacenamiento, bases de datos, redes, identidad y registro. Cuando conoces las categorías y los nombres de un proveedor, los demás se corresponden rápido.",
      "Esta lección corresponde los servicios principales entre AWS, Azure y Google Cloud, cubre las clases de almacenamiento y las bases de datos gestionadas, y explica por qué la organización multicuenta es el verdadero límite de aislamiento."
    ]
  },
  "cl-billing-support": {
    "cheatSheet": [
      [
        "Spot",
        "Hasta ~90 % menos; aviso de reclamación de 2 minutos"
      ],
      [
        "Reserved / Savings Plans",
        "Comprometer 1–3 años por descuentos"
      ],
      [
        "Salida (egress)",
        "Los datos salientes cuestan; la entrada suele ser gratis"
      ],
      [
        "Etiquetas",
        "owner, environment, cost-center"
      ],
      [
        "Alerta de presupuesto",
        "Ponla el primer día"
      ],
      [
        "Redimensionamiento",
        "Ajustar el tamaño al uso real"
      ],
      [
        "FinOps",
        "Informar, optimizar, operar"
      ],
      [
        "TCO",
        "Incluir electricidad, personal, renovación de hardware"
      ],
      [
        "Cuenta root",
        "MFA, bajo llave, nunca a diario"
      ],
      [
        "Landing zone",
        "Base multicuenta segura (Control Tower)"
      ]
    ],
    "examples": [
      {
        "code": "Concepto                     Cant.       Precio unitario (ejemplo) Mensual\n---------------------------  ----------  ---------------------  -------\nVM (2 vCPU, 8 GB), 24/7     730 h       $0.083/h               $60.59\nAlmacenamiento en bloque     100 GB      $0.08/GB-mes           $8.00\nAlmacenamiento de objetos    500 GB      $0.023/GB-mes          $11.50\nTransferencia de datos salida 200 GB     $0.09/GB               $18.00\nTotal                                                           ~$98",
        "explanation": "Los precios varían por región y cambian; usa la calculadora de precios del proveedor. Observa que la salida es una partida real, mientras la transferencia entrante suele ser gratuita.",
        "title": "Estimar una factura mensual pequeña"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Cost Explorer documentation",
        "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"
      },
      {
        "title": "Microsoft Learn — Azure Cost Management and Billing",
        "url": "https://learn.microsoft.com/en-us/azure/cost-management-billing/"
      },
      {
        "title": "FinOps Foundation",
        "url": "https://www.finops.org/"
      }
    ],
    "learn": [
      {
        "body": [
          "El precio bajo demanda (on-demand) es flexible y el más caro por hora. Reserved Instances y Savings Plans dan grandes descuentos por comprometer un uso estable de uno a tres años. Las instancias Spot son las más baratas, hasta cerca de un 90 % menos, pero AWS puede reclamarlas con dos minutos de aviso, así que convienen a trabajos interrumpibles como procesamiento por lotes y CI.",
          "La salida (egress), los datos que salen de la nube a Internet o cruzan regiones, se cobra; la entrada suele ser gratuita. Las arquitecturas que sacan muchos datos pueden costar mucho más que el cómputo."
        ],
        "heading": "Modelos de precios"
      },
      {
        "body": [
          "Etiqueta cada recurso (owner, environment, cost-center) para asignación de costos, propiedad, automatización y políticas. Pon una alerta de presupuesto el primer día de cualquier cuenta, para que te avise cuando el gasto cruce un umbral.",
          "El redimensionamiento (rightsizing), ajustar el tamaño de instancia al uso real, suele ser la ganancia de costo más rápida. FinOps es la gestión financiera colaborativa de la nube entre ingeniería y finanzas, en un ciclo de informar, optimizar y operar. Las comparaciones de TCO (costo total de propiedad) deben incluir costos ocultos locales como electricidad, refrigeración, personal y renovación de hardware."
        ],
        "heading": "Mantener los costos visibles"
      },
      {
        "body": [
          "La cuenta root tiene poder sin restricción y no puede limitarse con políticas IAM. Activa MFA en ella, guarda las credenciales bajo llave y haz el trabajo diario con cuentas de administración basadas en roles.",
          "Una landing zone es una base multicuenta segura y preconfigurada (cuentas, registro, barreras, redes) desde la que parte cada carga nueva. AWS Control Tower y Azure Landing Zones construyen una por ti."
        ],
        "heading": "Gobierno de cuentas"
      },
      {
        "body": [
          "Los proveedores venden niveles de soporte. El básico cubre preguntas de facturación y documentación. Los planes de nivel desarrollador añaden ayuda técnica en horario laboral. Los planes business o producción añaden soporte 24/7 con respuestas más rápidas para casos de producción caída. Los planes enterprise añaden un gerente técnico de cuenta nombrado y revisiones de arquitectura. El precio suele ser un porcentaje de la factura mensual con un mínimo, así que revisa la página actual del proveedor.",
          "Elige el nivel por el impacto de una caída, no por costumbre. Un proyecto personal solo necesita soporte básico; un sistema que genera ingresos suele justificar un plan con respuesta en una hora para casos que afectan producción. Sea cual sea el nivel, usa primero el panel de salud del proveedor y la página de cuotas: muchas «caídas» resultan ser un límite de cuota que puedes subir tú mismo."
        ],
        "heading": "Planes de soporte y cuándo usarlos"
      }
    ],
    "overview": [
      "Las facturas de la nube sorprenden porque todo se mide y nada te impide gastar. El control de costos y el gobierno básico de cuentas pertenecen al primer día, no después de la primera factura impactante.",
      "Esta lección cubre modelos de precios, etiquetado, presupuestos, cargos de salida, redimensionamiento, FinOps y TCO, proteger la cuenta root y las landing zones."
    ]
  },
  "cl-networking": {
    "architecture": {
      "caption": "Una VPC clásica de dos niveles en dos zonas de disponibilidad. Solo el balanceador de carga es alcanzable desde Internet.",
      "diagram": "                      Internet\n                         |\n                 [ Internet Gateway ]\n                         |\n   AZ a                  |                  AZ b\n +--- subred pública -----+--- subred pública -----+\n |  [ nodo ALB ]  [ NAT GW ]      [ nodo ALB ]   |\n +-----------------------------------------------+\n        |   (SG: 443 solo desde el ALB)   |\n +--- subred privada ------ subred privada -------+\n |  [ app ]  [ app ]            [ app ]  [ app ] |   salida vía NAT GW\n |  [ BD primaria ]  == sync ==  [ BD en espera ] |   S3 vía punto de enlace\n +-----------------------------------------------+"
    },
    "cheatSheet": [
      [
        "Subred pública",
        "Tabla de rutas → Internet Gateway"
      ],
      [
        "Puerta NAT",
        "Solo salida desde subredes privadas"
      ],
      [
        "Grupo de seguridad",
        "Con estado, nivel instancia, solo permitir"
      ],
      [
        "ACL de red",
        "Sin estado, nivel subred, permitir + denegar, por número de regla"
      ],
      [
        "Emparejamiento de VPC",
        "Privado, no transitivo (Transit Gateway escala)"
      ],
      [
        "Direct Connect",
        "Enlace dedicado al sitio local (ExpressRoute, Interconnect)"
      ],
      [
        "Punto de enlace de VPC",
        "Acceso privado a servicios (PrivateLink)"
      ],
      [
        "ALB / NLB",
        "Enrutamiento por ruta en capa 7 / rendimiento en capa 4"
      ],
      [
        "Route 53",
        "DNS + comprobaciones de salud + políticas de enrutamiento"
      ],
      [
        "Session Manager",
        "Acceso de administración sin puertos entrantes"
      ],
      [
        "Flow Logs",
        "Metadatos de tráfico, sin cargas útiles"
      ]
    ],
    "examples": [
      {
        "code": "VPC 10.0.0.0/16\n  public-a  10.0.1.0/24   ruta 0.0.0.0/0 -> internet gateway   (balanceador de carga, puerta NAT)\n  public-b  10.0.2.0/24   ruta 0.0.0.0/0 -> internet gateway\n  private-a 10.0.11.0/24  ruta 0.0.0.0/0 -> NAT gateway        (app, base de datos)\n  private-b 10.0.12.0/24  ruta 0.0.0.0/0 -> NAT gateway",
        "explanation": "Una subred es «pública» solo porque su tabla de rutas apunta a una internet gateway. Las subredes privadas salen por NAT pero no pueden alcanzarse desde Internet.",
        "title": "Un diseño de VPC de dos niveles"
      }
    ],
    "further_reading": [
      {
        "title": "Amazon VPC documentation",
        "url": "https://docs.aws.amazon.com/vpc/"
      },
      {
        "title": "Microsoft Learn — Azure Virtual Network",
        "url": "https://learn.microsoft.com/en-us/azure/virtual-network/"
      },
      {
        "title": "Google Cloud VPC documentation",
        "url": "https://cloud.google.com/vpc/docs"
      }
    ],
    "learn": [
      {
        "body": [
          "En AWS una subred es «pública» solo porque su tabla de rutas tiene una ruta a una Internet Gateway. Las subredes privadas no tienen esa ruta; salen a Internet por una puerta NAT, que permite conexiones salientes (para parches y llamadas a la API) pero nunca deja que Internet inicie una conexión hacia dentro.",
          "Planifica el espacio IP centralmente antes de construir: las VPC con bloques CIDR solapados no pueden emparejarse ni enrutarse limpiamente, y corregirlo después significa reconstruir."
        ],
        "heading": "Subredes y enrutamiento"
      },
      {
        "body": [
          "Los grupos de seguridad tienen estado (stateful) y se conectan a instancias (interfaces de red): el tráfico de retorno se permite automáticamente y las reglas solo pueden permitir. Las ACL de red no tienen estado (stateless) y aplican a subredes enteras: pueden permitir y denegar, se evalúan en orden de número de regla y necesitan reglas explícitas para el retorno.",
          "VPC Flow Logs registra metadatos de tráfico IP (origen, destino, puertos, bytes, aceptado o rechazado) de las interfaces de red. Es esencial para investigaciones, pero no contiene cargas útiles."
        ],
        "heading": "Filtrar el tráfico"
      },
      {
        "body": [
          "El emparejamiento de VPC (peering) conecta en privado dos VPC pero no es transitivo: A a B y B a C no da A a C. Transit Gateway escala a un diseño hub-and-spoke. Direct Connect (AWS), ExpressRoute (Azure) y Cloud Interconnect (GCP) son enlaces privados dedicados desde el sitio local.",
          "Los puntos de enlace de VPC (PrivateLink) alcanzan servicios de la nube en privado sin Internet público: puntos de enlace de puerta para S3 y DynamoDB, de interfaz para la mayoría de los demás.",
          "El Application Load Balancer trabaja en capa 7 con enrutamiento por ruta y host; el Network Load Balancer trabaja en capa 4 con rendimiento extremo e IP estáticas. Route 53 ofrece DNS con comprobaciones de salud y enrutamiento por latencia, ponderado, de conmutación y por geolocalización."
        ],
        "heading": "Conectar redes y servicios"
      },
      {
        "body": [
          "Un bastión es una máquina de salto reforzada por la que los administradores pasan con SSH. La alternativa moderna, AWS Systems Manager Session Manager, no necesita puertos entrantes abiertos y registra cada sesión."
        ],
        "heading": "Acceso de administración"
      }
    ],
    "overview": [
      "Las redes en la nube se parecen a las locales con los cables reemplazados por llamadas a la API. Aplican los mismos conceptos (subredes, rutas, cortafuegos, DNS), pero una sola entrada en la tabla de rutas puede exponer una base de datos a Internet.",
      "Esta lección cubre subredes públicas y privadas, puertas NAT, grupos de seguridad frente a ACL de red, conectar VPC y redes locales, puntos de enlace privados, balanceadores de carga, Route 53, planificación IP, acceso de administración seguro y registros de flujo."
    ]
  },
  "cl-architecture": {
    "cheatSheet": [
      [
        "6 pilares",
        "Excelencia op., seguridad, fiabilidad, rendimiento, costos, sostenibilidad"
      ],
      [
        "Pilar más reciente",
        "Sostenibilidad (2021)"
      ],
      [
        "Horizontal frente a vertical",
        "Más instancias frente a una instancia más grande"
      ],
      [
        "Nivel sin estado",
        "Sesiones en caché/BD compartida"
      ],
      [
        "Acoplamiento débil",
        "Colas/API: SQS, SNS, EventBridge"
      ],
      [
        "Grupo de Auto Scaling",
        "Número correcto, reemplaza las no saludables"
      ],
      [
        "BD multi-AZ",
        "Espera síncrona, conmutación automática"
      ],
      [
        "Réplica de lectura",
        "Escalar lecturas (a menudo asíncrona)"
      ],
      [
        "Escala DR",
        "Copia/restauración → pilot light → warm standby → activo/activo"
      ],
      [
        "Infra inmutable",
        "Reemplazar, no parchear en el sitio"
      ],
      [
        "Azul/verde frente a canary",
        "Cambiar todo frente a desplazar primero una parte"
      ],
      [
        "VPC / VNet",
        "Red virtual aislada; las subredes dividen los niveles."
      ],
      [
        "Grupo de seguridad",
        "Cortafuegos virtual por nivel."
      ],
      [
        "Balanceador de carga",
        "Reparte el tráfico; la salud retira instancias muertas."
      ],
      [
        "Almacenamiento de objetos",
        "Copias, medios, registros: escala sin servidores."
      ]
    ],
    "examples": [
      {
        "code": "Pilar                    Pregunta de ejemplo\n-----------------------  -----------------------------------------------\nExcelencia operativa     ¿Cómo despliegas cambios y los reviertes?\nSeguridad                ¿Cómo gestionas identidades y permisos?\nFiabilidad               ¿Cómo sobrevive la carga a un fallo de AZ?\nEficiencia de rendimiento ¿Cómo eliges los tipos de instancia?\nOptimización de costos   ¿Cómo sigues el gasto por equipo?\nSostenibilidad           ¿Cómo reduces los recursos ociosos?",
        "explanation": "Los seis pilares dan una lista de comprobación para revisiones de diseño; los compromisos entre ellos, como costo frente a fiabilidad, se deciden explícitamente.",
        "title": "Preguntas de revisión Well-Architected"
      }
    ],
    "further_reading": [
      {
        "title": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/userguide/"
      },
      {
        "title": "Microsoft Cloud Adoption Framework",
        "url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/"
      },
      {
        "title": "Google Cloud Architecture Framework",
        "url": "https://cloud.google.com/architecture/framework"
      }
    ],
    "learn": [
      {
        "body": [
          "El marco de AWS tiene seis pilares: excelencia operativa, seguridad, fiabilidad, eficiencia de rendimiento, optimización de costos y sostenibilidad, el más reciente (añadido en 2021), que minimiza el impacto ambiental de las cargas. Azure y Google publican marcos equivalentes."
        ],
        "heading": "El Well-Architected Framework"
      },
      {
        "body": [
          "El escalado horizontal añade más instancias; el vertical hace una instancia más grande. El horizontal necesita niveles de aplicación sin estado, donde cualquier instancia puede atender cualquier solicitud, así que guarda las sesiones en una caché o base de datos compartida. Un grupo de Auto Scaling mantiene y ajusta el número de instancias según salud y demanda, reemplazando automáticamente las fallidas.",
          "El acoplamiento débil significa que los componentes interactúan por colas o API para que un fallo no se propague en cascada. SQS (colas), SNS (pub/sub) y EventBridge (eventos) desacoplan servicios en AWS.",
          "Un despliegue de base de datos multi-AZ mantiene una réplica en espera síncrona en otra AZ con conmutación automática. Las réplicas de lectura son distintas: escalan lecturas, suelen ser asíncronas y no garantizan la conmutación."
        ],
        "heading": "Patrones de escalado y resiliencia"
      },
      {
        "body": [
          "La hoja siguiente es un mapa de una: una red virtual (una VPC o VNet, 10.0.0.0/16) dividida en tres subredes: pública (10.0.1.0/24) para el nivel web, app (10.0.2.0/24) para contenedores y el clúster de Kubernetes, y datos (10.0.3.0/24) para la base de datos. Cada subred lleva su propio grupo de seguridad, un cortafuegos virtual que solo permite lo que ese nivel necesita, así la subred de base de datos nunca acepta tráfico de Internet.",
          "El tráfico entra por un cortafuegos/WAF de protección contra amenazas y luego un balanceador de carga (capa 7, HTTP/HTTPS, con comprobaciones de salud) lo reparte entre las instancias web sin estado: el escalado horizontal de la sección anterior hecho concreto, con las instancias muertas retiradas de rotación automáticamente. El almacenamiento de objetos guarda copias, medios y registros, escalando sin servidor que gestionar.",
          "Dos cosas mantienen unido el conjunto. La gestión de identidad y acceso decide quién y qué puede tocar cada pieza, y el monitoreo —métricas, registros, trazas y alertas— lo vigila todo. El cifrado usa TLS 1.3 en tránsito y AES-256 en reposo, y los administradores se conectan por una VPN cifrada, nunca por Internet abierto. Ejecuta la misma pila en más de una zona de disponibilidad y el fallo de una zona se convierte en conmutación, no en caída: el diseño multi-AZ que la referencia califica con 99,9 % de disponibilidad."
        ],
        "heading": "La anatomía de una arquitectura en la nube"
      },
      {
        "body": [
          "De la más barata y lenta a la más cara y rápida: copia de seguridad y restauración; piloto encendido (pilot light: datos centrales replicados y servicios mínimos en marcha, escalados al conmutar); espera cálida (warm standby: una copia reducida pero totalmente funcional); y multisitio activo/activo. Elige según el RTO y el RPO que el negocio realmente necesita."
        ],
        "heading": "Estrategias de recuperación ante desastres"
      },
      {
        "body": [
          "La infraestructura inmutable reemplaza servidores con imágenes nuevas en vez de parchearlos en su sitio, eliminando la deriva de configuración. El despliegue azul/verde ejecuta dos entornos y cambia el tráfico al nuevo, con vuelta atrás instantánea cambiando de nuevo. Una versión canary desplaza primero una pequeña parte del tráfico a la versión nueva y vigila las métricas antes de seguir."
        ],
        "heading": "Desplegar con seguridad"
      }
    ],
    "overview": [
      "La nube abarata construir sistemas que sobreviven a fallos, pero solo si diseñas para ello. El Well-Architected Framework y unos pocos patrones (sin estado, acoplamiento débil, multi-AZ, despliegues inmutables) cubren casi todo lo que significa una buena arquitectura en la nube.",
      "Esta lección cubre los seis pilares, el escalado horizontal y los niveles sin estado, el acoplamiento débil, Auto Scaling, las bases de datos multi-AZ, las cuatro estrategias de recuperación ante desastres, la infraestructura inmutable y los patrones de despliegue seguro."
    ]
  },
  "cl-containers-iac": {
    "cheatSheet": [
      [
        "Contenedor frente a VM",
        "Kernel compartido (ligero) frente a SO completo (aislado)"
      ],
      [
        "Dockerfile",
        "Receta de imagen; cada instrucción una capa"
      ],
      [
        "Pod",
        "Unidad más pequeña; contenedores comparten red/almacenamiento"
      ],
      [
        "Deployment",
        "Réplicas + actualizaciones progresivas"
      ],
      [
        "Service",
        "IP/DNS estables hacia los pods"
      ],
      [
        "Secrets",
        "Solo base64 salvo cifrado en reposo"
      ],
      [
        "NetworkPolicy",
        "Los pods están abiertos hasta restringirlos"
      ],
      [
        "Readiness / liveness",
        "Retener tráfico / reiniciar atascados"
      ],
      [
        "terraform plan",
        "Previsualizar cambios; revisar en PR"
      ],
      [
        "Estado remoto + bloqueo",
        "Compartir seguro; cifrarlo"
      ],
      [
        "GitOps",
        "Git es la verdad; Argo CD / Flux reconcilian"
      ],
      [
        "Contenedores no root",
        "Limitar el radio de impacto"
      ]
    ],
    "examples": [
      {
        "code": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd --uid 10001 --no-create-home app\nUSER app                      # nunca ejecutar como root\nCMD [\"python\", \"server.py\"]",
        "explanation": "Las dependencias se copian antes que el código, así la capa lenta de instalación queda en caché cuando solo cambia el código.",
        "title": "Un Dockerfile reforzado"
      },
      {
        "code": "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: api-allow-frontend\nspec:\n  podSelector:\n    matchLabels: { app: api }\n  policyTypes: [Ingress]\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels: { app: frontend }\n      ports:\n        - port: 8080",
        "explanation": "Cuando una política selecciona los pods api, solo los pods frontend pueden alcanzarlos en 8080. Todo lo demás se deniega.",
        "title": "Denegar por defecto y luego permitir una ruta (NetworkPolicy de Kubernetes)"
      },
      {
        "code": "terraform init\nterraform fmt -check && terraform validate\nterraform plan -out=tfplan      # revisar esto en la pull request\nterraform apply tfplan",
        "explanation": "Aplicar un plan guardado garantiza desplegar exactamente lo revisado.",
        "title": "El ciclo de revisión de Terraform"
      }
    ],
    "further_reading": [
      {
        "title": "Kubernetes documentation",
        "url": "https://kubernetes.io/docs/home/"
      },
      {
        "title": "Docker documentation",
        "url": "https://docs.docker.com/"
      },
      {
        "title": "Terraform documentation",
        "url": "https://developer.hashicorp.com/terraform/docs"
      }
    ],
    "learn": [
      {
        "body": [
          "Los contenedores comparten el kernel del anfitrión, mientras cada máquina virtual ejecuta un sistema operativo completo. Eso hace los contenedores más ligeros y rápidos de arrancar; las VM dan un aislamiento más fuerte.",
          "Un Dockerfile es la receta para construir una imagen y cada instrucción crea una capa en caché. Ejecuta contenedores como usuario no root, retira las capacidades de Linux innecesarias y usa sistemas de archivos de solo lectura cuando sea posible, para limitar el daño si un contenedor se ve comprometido."
        ],
        "heading": "Contenedores"
      },
      {
        "body": [
          "El Pod es la unidad desplegable más pequeña: uno o más contenedores que comparten red y almacenamiento. Un Deployment mantiene un número deseado de réplicas de pods en marcha y hace actualizaciones progresivas, usando ReplicaSets por debajo. Un Service da una IP y un nombre DNS estables que balancean entre un conjunto de pods (tipos ClusterIP, NodePort y LoadBalancer).",
          "Dos valores por defecto sorprenden. Los Secrets de Kubernetes solo están codificados en base64 salvo que configures cifrado en reposo para etcd o uses un gestor de secretos externo. Y los pods pueden hablarse libremente hasta que una NetworkPolicy restringe qué pods pueden hablar con cuáles.",
          "Comprobaciones de salud: una sonda de disponibilidad (readiness) mantiene el tráfico lejos de un pod hasta que puede servir; una sonda de vida (liveness) reinicia un contenedor atascado."
        ],
        "heading": "Objetos de Kubernetes"
      },
      {
        "body": [
          "`terraform plan` muestra los cambios que Terraform haría sin hacerlos; revisa el plan en pull requests antes de `terraform apply`. Guarda el estado de Terraform en remoto con bloqueo para evitar corrupción concurrente. El estado puede contener secretos, así que cífralo y restringe el acceso.",
          "GitOps hace de Git la fuente de verdad: un agente como Argo CD o Flux reconcilia continuamente el clúster con lo que hay en el repositorio, así cada cambio es un commit revisado y la deriva se corrige automáticamente."
        ],
        "heading": "Infraestructura como código y GitOps"
      }
    ],
    "overview": [
      "Los contenedores empaquetan una aplicación con todo lo que necesita; Kubernetes los ejecuta a escala; la infraestructura como código define el entorno donde corren. Juntos hacen los despliegues repetibles e introducen sus propios valores de seguridad por defecto que debes corregir.",
      "Esta lección cubre contenedores frente a VM, Dockerfiles, los objetos principales de Kubernetes, Secrets y NetworkPolicies, el plan y el estado de Terraform, GitOps y el refuerzo de contenedores."
    ]
  },
  "cl-security": {
    "cheatSheet": [
      [
        "Evaluación IAM",
        "Denegación implícita → allow explícito → el deny explícito gana"
      ],
      [
        "SCP",
        "Permisos máximos; no concede nada"
      ],
      [
        "Roles frente a claves",
        "Corta duración y rotados frente a estáticas y filtrables"
      ],
      [
        "Federación OIDC",
        "La CI obtiene roles sin claves almacenadas"
      ],
      [
        "Cifrado envolvente",
        "Clave de datos cifrada por una clave maestra de KMS"
      ],
      [
        "CSPM",
        "Detección de malas configuraciones (CIS)"
      ],
      [
        "CIEM",
        "Permisos excesivos"
      ],
      [
        "CNAPP",
        "Plataforma CSPM + CWPP + CIEM"
      ],
      [
        "GuardDuty",
        "Detección de amenazas desde CloudTrail, flujos y DNS"
      ],
      [
        "IMDSv2",
        "El token de sesión bloquea SSRF (Capital One 2019)"
      ],
      [
        "S3 Block Public Access",
        "Anula ACL/políticas públicas"
      ],
      [
        "Cuenta break-glass",
        "Admin de emergencia: MFA, monitoreada"
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\"],\n      \"Resource\": \"arn:aws:s3:::reports-bucket/*\"\n    },\n    {\n      \"Effect\": \"Deny\",\n      \"Action\": \"s3:*\",\n      \"Resource\": [\"arn:aws:s3:::reports-bucket\", \"arn:aws:s3:::reports-bucket/*\"],\n      \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n    }\n  ]\n}",
        "explanation": "Acceso de solo lectura a un bucket, y cualquier solicitud por HTTP simple se deniega explícitamente, lo que anula el permiso.",
        "title": "Política de mínimo privilegio con barrera de denegación explícita"
      },
      {
        "code": "aws ec2 modify-instance-metadata-options \\\n  --instance-id i-0abc123 \\\n  --http-tokens required --http-endpoint enabled",
        "explanation": "Con los tokens exigidos, un simple GET desde un fallo SSRF ya no puede leer las credenciales de la instancia.",
        "title": "Exigir IMDSv2 en una instancia existente (AWS CLI)"
      }
    ],
    "further_reading": [
      {
        "title": "Documentación de AWS Identity and Access Management",
        "url": "https://docs.aws.amazon.com/iam/"
      },
      {
        "title": "Documentación de Microsoft Entra",
        "url": "https://learn.microsoft.com/en-us/entra/"
      },
      {
        "title": "Cloud Security Alliance — Cloud Controls Matrix",
        "url": "https://cloudsecurityalliance.org/research/cloud-controls-matrix"
      }
    ],
    "learn": [
      {
        "body": [
          "La evaluación de IAM en AWS parte de una denegación implícita: nada está permitido hasta que una política lo permite explícitamente. Un Deny explícito en cualquier lugar siempre gana y anula cualquier Allow.",
          "Las Service Control Policies de AWS Organizations fijan los permisos máximos de las cuentas. Las SCP nunca conceden nada; son barreras de protección, como «nadie en esta cuenta puede desactivar CloudTrail».",
          "Prefiere los roles IAM a las claves de acceso de larga duración. Los roles proporcionan credenciales de corta duración, rotadas automáticamente; úsalos para EC2, Lambda y pipelines de CI mediante federación OIDC, para que no exista ninguna clave estática que filtrar."
        ],
        "heading": "Cómo decide IAM"
      },
      {
        "body": [
          "El cifrado envolvente cifra los datos con una clave de datos y luego cifra esa clave de datos con una clave maestra guardada en KMS. El cifrado en masa ocurre localmente y rápido, mientras la clave maestra nunca sale de KMS y cada uso queda registrado."
        ],
        "heading": "Cifrado y claves"
      },
      {
        "body": [
          "CSPM (cloud security posture management) detecta continuamente malas configuraciones frente a referencias como CIS. CIEM gestiona los derechos en la nube para encontrar permisos excesivos; la mayoría de las identidades en la nube usa una fracción mínima de lo que se les concede. CNAPP (cloud-native application protection platform) unifica CSPM, CWPP (protección de cargas de trabajo), CIEM y más en una sola plataforma.",
          "Los servicios de detección de amenazas analizan CloudTrail, VPC Flow Logs y registros DNS en busca de ataques: GuardDuty en AWS, Microsoft Defender for Cloud en Azure, Security Command Center en GCP."
        ],
        "heading": "Postura y derechos de acceso"
      },
      {
        "body": [
          "Exige IMDSv2 en EC2. Requiere un token de sesión para el servicio de metadatos de instancia, lo que bloquea la mayoría de los robos de credenciales por SSRF; la brecha de Capital One en 2019 usó SSRF contra los metadatos de instancia. Activa S3 Block Public Access a nivel de cuenta: anula cualquier ACL o política de bucket pública.",
          "Mantén una cuenta break-glass: una cuenta de administrador de emergencia estrictamente controlada, protegida con MFA, monitoreada y usada solo cuando el acceso normal falla."
        ],
        "heading": "Valores predeterminados que previenen brechas"
      }
    ],
    "overview": [
      "En la nube, la identidad y la configuración son el perímetro. La mayoría de las brechas en la nube vienen de IAM demasiado permisivo, claves filtradas y recursos públicos, no de exploits exóticos: son prevenibles con los valores predeterminados correctos.",
      "Esta lección cubre la evaluación de políticas IAM, las barreras SCP, roles frente a claves de acceso, el cifrado envolvente con KMS, la gestión de postura y las siglas de herramientas (CSPM, CIEM, CNAPP), la detección de amenazas, IMDSv2, S3 Block Public Access y las cuentas break-glass."
    ]
  },
  "cl-ccsp": {
    "cheatSheet": [
      [
        "Ciclo de vida de datos",
        "Crear, almacenar, usar, compartir, archivar, destruir"
      ],
      [
        "Crypto-shredding",
        "Destruir claves para sanitizar datos"
      ],
      [
        "Soberanía de datos",
        "Aplican las leyes del país de almacenamiento"
      ],
      [
        "BYOK / HYOK",
        "Aportar tu clave / mantenerla fuera del proveedor"
      ],
      [
        "Riesgo multi-tenant",
        "Fallo de aislamiento entre clientes"
      ],
      [
        "E-discovery",
        "Los contratos deben cubrir el legal hold"
      ],
      [
        "SLA",
        "Disponibilidad, soporte, remedios; créditos ≠ pérdidas"
      ],
      [
        "Derecho a auditar",
        "Depender de SOC 2, ISO 27001, FedRAMP"
      ],
      [
        "CSA CCM / STAR",
        "Marco de controles en la nube / registro de evaluaciones"
      ],
      [
        "FedRAMP",
        "Gob. de EE. UU.: Low, Moderate, High (NIST 800-53)"
      ]
    ],
    "examples": [
      {
        "code": "Fase      Ejemplo de control\n--------  ----------------------------------------\nCrear     clasificar al crear, etiquetado\nAlmacenar cifrado en reposo, políticas de acceso\nUsar      DLP, monitoreo de actividad\nCompartir IRM, URL firmadas que expiran\nArchivar  almacenamiento inmutable, reglas de retención\nDestruir  crypto-shredding (eliminar las claves)",
        "explanation": "En la nube no puedes desmagnetizar los discos del proveedor, así que destruir las claves de cifrado (crypto-shredding) es la forma práctica de hacer los datos irrecuperables.",
        "title": "Ciclo de vida de datos en la nube con controles"
      }
    ],
    "further_reading": [
      {
        "title": "Certificación ISC2 CCSP",
        "url": "https://www.isc2.org/certifications/ccsp"
      },
      {
        "title": "Cloud Security Alliance — Security Guidance v4",
        "url": "https://cloudsecurityalliance.org/artifacts/security-guidance-v4"
      },
      {
        "title": "Texto completo del RGPD",
        "url": "https://gdpr-info.eu/"
      }
    ],
    "learn": [
      {
        "body": [
          "La Cloud Security Alliance define seis etapas del ciclo de vida de los datos. Aplica controles en cada una.",
          {
            "stack": {
              "items": [
                {
                  "badge": "1",
                  "does": "Los datos se generan o capturan. Clasifícalos aquí.",
                  "name": "Crear"
                },
                {
                  "badge": "2",
                  "does": "Se guardan en almacenamiento. Cífralos y controla el acceso.",
                  "name": "Almacenar"
                },
                {
                  "badge": "3",
                  "does": "Se consultan o procesan. Aplica mínimo privilegio y registra el acceso.",
                  "name": "Usar"
                },
                {
                  "badge": "4",
                  "does": "Se ponen a disposición de otros. Aplica DLP y transferencia segura.",
                  "name": "Compartir"
                },
                {
                  "badge": "5",
                  "does": "Pasan a almacenamiento a largo plazo. Sigue las reglas de retención.",
                  "name": "Archivar"
                },
                {
                  "badge": "6",
                  "does": "Se eliminan permanentemente. Sanitiza o haz crypto-shredding.",
                  "name": "Destruir"
                }
              ],
              "title": "El ciclo de vida de los datos según la CSA"
            }
          },
          "No puedes desmagnetizar los discos de un proveedor, así que el crypto-shredding es la forma práctica de sanitizar datos en la nube: destruye las claves de cifrado y los datos cifrados se vuelven irrecuperables."
        ],
        "heading": "El ciclo de vida de los datos y su destrucción"
      },
      {
        "body": [
          "La soberanía de datos significa que los datos están sujetos a las leyes del país donde se almacenan. Impulsa la selección de regiones y los controles de residencia de datos.",
          "BYOK (bring your own key) te permite aportar la clave que el proveedor usa para cifrar; HYOK (hold your own key) la mantiene por completo fuera del proveedor. Más control sobre las claves significa más responsabilidad operativa: pierde la clave y pierdes los datos."
        ],
        "heading": "Soberanía y control de claves"
      },
      {
        "body": [
          "El riesgo del multi-tenant es que un fallo de aislamiento exponga los datos de un cliente a otro; los proveedores lo mitigan con aislamiento del hipervisor y aislamiento lógico. El e-discovery es más difícil en la nube porque los datos están distribuidos, son multi-tenant y los controla el proveedor: los contratos deben definir el soporte para legal holds y el acceso a los datos."
        ],
        "heading": "Infraestructura compartida y proceso legal"
      },
      {
        "body": [
          "Un SLA en la nube debe definir objetivos de disponibilidad, tiempos de respuesta de soporte y remedios. Los créditos de servicio rara vez cubren las pérdidas reales del negocio, así que planifica la resiliencia por tu cuenta.",
          "Los proveedores rara vez permiten auditorías individuales de clientes (el problema del «derecho a auditar»), así que dependes de atestaciones de terceros: SOC 2, ISO 27001 y FedRAMP. La Cloud Controls Matrix de la CSA es un marco de controles específico para la nube, y el registro CSA STAR publica autoevaluaciones y auditorías de proveedores frente a ella.",
          "FedRAMP es el programa de autorización del gobierno de EE. UU. para servicios en la nube, con líneas base Low, Moderate y High construidas sobre los controles NIST SP 800-53."
        ],
        "heading": "Aseguramiento"
      }
    ],
    "overview": [
      "Mover datos a la nube no mueve la responsabilidad legal. Las preguntas de gobierno (dónde viven los datos, quién puede auditar, cómo se destruyen) son el centro de la certificación CCSP, y lo que preguntan reguladores y clientes.",
      "Esta lección cubre el ciclo de vida de los datos en la nube, el crypto-shredding, la soberanía de datos, las opciones de gestión de claves, la Cloud Controls Matrix de la CSA, el multi-tenant, el e-discovery, los SLA, el derecho a auditar y FedRAMP."
    ]
  },
  "cl-sre": {
    "cheatSheet": [
      [
        "SLI / SLO / SLA",
        "Medición / meta interna / contrato"
      ],
      [
        "Presupuesto de error",
        "Falta de confiabilidad permitida: 99,9 % ≈ 43 min/mes"
      ],
      [
        "Tres pilares",
        "Métricas, registros, trazas"
      ],
      [
        "OpenTelemetry",
        "Estándar abierto para telemetría"
      ],
      [
        "Señales doradas",
        "Latencia, tráfico, errores, saturación"
      ],
      [
        "Alerta accionable",
        "Impacto en el usuario + respuesta clara"
      ],
      [
        "Rastreo distribuido",
        "Encontrar el salto lento"
      ],
      [
        "Ingeniería del caos",
        "Inyectar fallos; radio de impacto pequeño"
      ],
      [
        "Postmortem sin culpa",
        "Sistemas, no personas"
      ],
      [
        "Toil",
        "Trabajo manual repetitivo; bajo el 50 %"
      ],
      [
        "Readiness / liveness",
        "Retener tráfico / reiniciar atascados"
      ]
    ],
    "examples": [
      {
        "code": "SLO 99,9 % en 30 días\n30 días x 24 h x 60 min = 43.200 minutos\nPresupuesto de error = 0,1 % x 43.200 = 43,2 minutos\n\nSLO 99,99 %  ->  4,3 minutos por mes",
        "explanation": "Cada nueve extra reduce el presupuesto a la décima parte, por eso la meta debe coincidir con lo que los usuarios realmente necesitan.",
        "title": "Aritmética del presupuesto de error"
      }
    ],
    "further_reading": [
      {
        "title": "Site Reliability Engineering — Google SRE Book",
        "url": "https://sre.google/sre-book/table-of-contents/"
      },
      {
        "title": "The Site Reliability Workbook",
        "url": "https://sre.google/workbook/table-of-contents/"
      },
      {
        "title": "AWS Well-Architected Framework — pilar de confiabilidad",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Un SLI (service level indicator) es una medición, como la proporción de solicitudes servidas en menos de 300 ms. Un SLO (objective) es la meta interna, como 99,9 % de solicitudes bajo 300 ms en 30 días. Un SLA (agreement) es la promesa contractual a los clientes, con penalizaciones, y suele ser más laxo que el SLO.",
          "El presupuesto de error es la falta de confiabilidad que el SLO permite. Al 99,9 % en un mes de 30 días, eso es unos 43 minutos de inactividad. Mientras quede presupuesto, entrega funciones; cuando se agote, prioriza el trabajo de confiabilidad."
        ],
        "heading": "SLI, SLO, SLA y presupuestos de error"
      },
      {
        "body": [
          "Los tres pilares son métricas (números en el tiempo), registros (eventos discretos) y trazas (el recorrido de una solicitud entre servicios). OpenTelemetry es el estándar abierto para recopilar los tres. El rastreo distribuido encuentra el salto lento o fallido en una solicitud que cruza muchos servicios.",
          "Las cuatro señales doradas de Google son latencia, tráfico, errores y saturación. Una alerta accionable señala impacto real en el usuario y tiene una respuesta clara: alerta sobre síntomas, como la tasa de consumo del SLO, en lugar de sobre cada causa posible."
        ],
        "heading": "Observabilidad"
      },
      {
        "body": [
          "La ingeniería del caos inyecta fallos deliberadamente, como matar instancias o añadir latencia, para probar la resiliencia. Empieza pequeño, en staging, con un radio de impacto definido.",
          "Un postmortem sin culpa revisa un incidente en términos de sistemas y procesos, no de individuos, lo que fomenta reportes honestos y correcciones reales. El toil es trabajo operativo manual, repetitivo y automatizable; Google SRE busca mantenerlo bajo el 50 % del tiempo de un ingeniero y automatizar el resto.",
          "En Kubernetes, una sonda de readiness mantiene el tráfico lejos de un pod hasta que puede servir, y una sonda de liveness reinicia un contenedor atascado."
        ],
        "heading": "Cultura y práctica"
      }
    ],
    "overview": [
      "La ingeniería de confiabilidad de sitios (SRE) trata la confiabilidad como un problema de ingeniería con números. En lugar de «nunca caerse», los equipos acuerdan cuán confiable debe ser un servicio, lo miden y gastan el margen restante en entregar cambios.",
      "Esta lección cubre SLI, SLO y SLA, presupuestos de error, observabilidad y las señales doradas, alertas accionables, ingeniería del caos, postmortems sin culpa, toil y sondas de salud de Kubernetes."
    ]
  }
};
