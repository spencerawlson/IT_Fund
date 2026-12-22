// Traducción al español (registro « tú ») de las lecciones de
// AWS Solutions Architect – Associate (11/11: saa-iam …
// saa-storage-cost en orden de lecciones, últimas 3 añadidas el
// 2026-12-22) — fuente de autor únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../aws-saa.js; la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código y
// las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "saa-iam": {
    "cheatSheet": [
      [
        "Rol de IAM",
        "Identidad con credenciales temporales de STS; preferida frente a claves de larga duración."
      ],
      [
        "Perfil de instancia",
        "Asocia un rol a EC2 para que las aplicaciones reciban credenciales rotativas automáticamente."
      ],
      [
        "Política de identidad",
        "Asociada a usuarios, grupos o roles; declara qué puede hacer la identidad."
      ],
      [
        "Política de recurso",
        "Asociada a un recurso (bucket de S3, clave de KMS); declara quién puede usarlo."
      ],
      [
        "Denegación explícita",
        "Gana sobre todo Allow en la evaluación de políticas, sin excepciones."
      ],
      [
        "Límite de permisos",
        "Barrera de permisos máximos; los derechos efectivos son la intersección con las políticas de identidad."
      ],
      [
        "SCP",
        "Política de control de servicios: barrera a nivel de organización que filtra permisos pero no concede ninguno."
      ],
      [
        "IAM Identity Center",
        "Inicio de sesión único del personal entre cuentas y aplicaciones."
      ],
      [
        "Federación OIDC",
        "Proveedores de identidad externos (p. ej., GitHub Actions) asumen roles, sin claves de AWS almacenadas."
      ],
      [
        "iam:PassRole",
        "Controla quién puede entregar un rol a un servicio de AWS; una vía silenciosa de escalada si se concede de más."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": [\"s3:GetObject\", \"s3:PutObject\"],\n    \"Resource\": \"arn:aws:s3:::invoices-prod/uploads/*\"\n  }]\n}",
        "explanation": "Concede solo las acciones y el prefijo de recurso exacto que la aplicación necesita. Asóciala a un rol que la instancia EC2 o Lambda asuma, nunca a claves de acceso de larga duración.",
        "title": "Política de IAM de mínimo privilegio"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de IAM — Introducción",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
      },
      {
        "title": "Políticas de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html"
      },
      {
        "title": "Roles de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
      }
    ],
    "learn": [
      {
        "body": [
          "El hábito de IAM más importante es también el más sencillo: nunca uses credenciales de larga duración donde un rol basta. Un rol de IAM es una identidad sin contraseña permanente y sin clave de acceso permanente. En su lugar, el Security Token Service emite credenciales temporales que caducan —en minutos u horas— y cada servicio de AWS sabe pedirlas. Cuando una pregunta describe a desarrolladores, aplicaciones o pipelines que necesitan acceso a AWS, la respuesta correcta del examen es casi siempre un rol.",
          "Para las aplicaciones en EC2, el mecanismo es el perfil de instancia: un rol asociado a la instancia, desde el cual la aplicación recibe de forma transparente credenciales temporales que rotan. Nada se guarda en disco, nada se incrusta en archivos de configuración y no hay nada que filtrar. El mismo patrón cubre la sesión de depuración de dos horas —asumir un rol de alcance reducido vía STS en lugar de crear un usuario— y el pipeline de CI/CD, donde la federación OIDC permite que GitHub Actions o un servidor de compilación asuma un rol sin ninguna clave de AWS almacenada.",
          "Identity Center es la cara orientada al personal de la misma idea: inicio de sesión único para humanos entre cuentas y aplicaciones, reemplazando la proliferación de usuarios de IAM creados por persona y por cuenta. Y la cuenta raíz queda fuera de todo esto: no puede ser restringida por políticas de IAM, que es exactamente por lo que recibe MFA, credenciales guardadas bajo llave y nunca se usa para el trabajo diario."
        ],
        "heading": "Roles, no claves: el modelo de credenciales"
      },
      {
        "body": [
          "Dos tipos de políticas gobiernan el acceso. Las políticas de identidad se asocian a usuarios, grupos y roles y declaran qué puede hacer esa identidad. Las políticas de recurso se asocian al recurso mismo —las políticas de bucket de S3 y las políticas de clave de KMS son los ejemplos clásicos— y declaran quién puede usarlo. El acceso entre cuentas necesita que ambos lados estén de acuerdo: una política de confianza en el rol de la cuenta destino más una política de recurso (o de identidad) que permita la acción. Un solo lado nunca basta.",
          "La evaluación sigue reglas estrictas. Un Deny explícito en cualquier política aplicable gana sobre todo Allow, en todas partes: no hay anulación ni excepción de administrador. Un límite de permisos fija un máximo: los permisos efectivos son la intersección del límite y las políticas de identidad, lo que convierte a los límites en la herramienta adecuada para delegar la administración sin delegar las joyas de la corona. Las políticas de control de servicios juegan el mismo papel un nivel más arriba, como barreras sobre cuentas enteras o unidades organizativas; filtran lo que es posible pero no conceden nada por sí mismas.",
          "Las condiciones afilan todo esto. Una sola clave de condición puede restringir una acción a un rango de IP de origen, exigir MFA o limitar el acceso a recursos con una etiqueta específica. Al examen le encanta la variante del endpoint de VPC: una política de bucket que deniega a todo principal excepto las solicitudes que llegan por un endpoint de VPC nombrado, aplicada con la condición aws:sourceVpce: acceso privado a S3 sin superficie pública alguna."
        ],
        "heading": "Cómo se evalúan realmente los permisos"
      },
      {
        "body": [
          "El mínimo privilegio fracasa en la práctica por una razón: los permisos son fáciles de conceder y tediosos de revisar. El examen espera que conozcas la maquinaria que hace viable la revisión. Cuando dos ingenieros necesitan permisos idénticos que cambian con frecuencia, no clonas políticas: pones a ambos ingenieros en un grupo y gestionas la política una sola vez. Los grupos son la unidad del acceso humano compartido; los roles son la unidad del acceso temporal y entre cuentas.",
          "IAM Access Analyzer cierra el círculo encontrando permisos sin usar. Analiza el historial de CloudTrail y produce hallazgos que muestran qué acciones concedidas nunca se ejercieron, para que las políticas puedan ajustarse hacia lo que realmente se usa. Combinado con límites de permisos para administradores delegados y SCP a nivel de organización, así es una arquitectura de mínimo privilegio en producción: en capas, revisada y encogiéndose hacia lo necesario.",
          "Dos permisos merecen atención especial porque son fáciles de juzgar mal. iam:PassRole no concede acceso a nada directamente: controla quién puede entregar un rol a un servicio de AWS, razón por la cual un usuario que puede pasar un rol demasiado potente a EC2 puede en la práctica escalar privilegios. Y las claves de acceso, donde aún existen, deberían rotarse según un calendario, pero la mejor respuesta, la que el examen recompensa, es eliminarlas por completo en favor de los roles."
        ],
        "heading": "El mínimo privilegio como práctica, no como eslogan"
      }
    ],
    "overview": [
      "Toda arquitectura de AWS se apoya en la identidad. Antes de que se enrute un solo paquete o se almacene un solo byte, alguien —una persona, una aplicación, un pipeline de despliegue— debe probar quién es y qué tiene permitido hacer. IAM es ese guardián, y el examen lo trata como el fundamento de todo el dominio de seguridad: aproximadamente un tercio de tu puntuación descansa en diseñar arquitecturas seguras, y la mayoría de esas preguntas empiezan con una decisión de identidad.",
      "Esta lección cubre los bloques de IAM con los que el examen espera que razones con fluidez: usuarios, grupos y roles; políticas de identidad frente a políticas de recurso; cómo las denegaciones explícitas y los límites de permisos dan forma a los permisos efectivos; y los patrones modernos —credenciales de corta duración, federación, Identity Center y barreras organizativas— que reemplazan la vieja costumbre de repartir claves de acceso."
    ]
  },
  "saa-network-security": {
    "cheatSheet": [
      [
        "Grupo de seguridad",
        "Con estado, solo Allow, asociado a recursos; el tráfico de retorno es automático."
      ],
      [
        "NACL",
        "Filtro de subred sin estado; reglas numeradas evaluadas de menor a mayor; admite Deny explícito."
      ],
      [
        "Puertos efímeros",
        "Las NACL deben permitir explícitamente el tráfico de retorno en puertos altos: no tienen estado."
      ],
      [
        "Endpoint de gateway",
        "Ruta privada por tabla de rutas hacia S3/DynamoDB; sin NAT, sin Internet."
      ],
      [
        "PrivateLink",
        "Endpoint de interfaz que expone un servicio en privado dentro de tu VPC."
      ],
      [
        "aws:sourceVpce",
        "Condición de política que restringe el acceso a un endpoint de VPC específico."
      ],
      [
        "AWS WAF",
        "Firewall de capa 7 para SQLi/XSS; asociar a ALB, CloudFront, API Gateway."
      ],
      [
        "Shield Standard",
        "Protección anti-DDoS de capa de red gratuita y automática para todos."
      ],
      [
        "Shield Advanced",
        "De pago: equipo de respuesta 24/7, telemetría de ataque, protección de costos DDoS."
      ],
      [
        "S3 Block Public Access",
        "Anulación a nivel de cuenta o bucket que bloquea cualquier exposición pública."
      ]
    ],
    "examples": [
      {
        "code": "sg-web  inbound: 443 from 0.0.0.0/0\nsg-app  inbound: 8080 from sg-web        <- la fuente es un grupo, no una IP\nsg-db   inbound: 5432 from sg-app\n\nNACL (subred, sin estado): permitir explícitamente el tráfico de retorno 1024-65535",
        "explanation": "Referenciar grupos de seguridad mantiene las reglas correctas a medida que las instancias entran y salen. Los grupos de seguridad tienen estado; las NACL no lo tienen y necesitan reglas para el tráfico de retorno.",
        "title": "Grupo de seguridad que referencia a otro grupo"
      }
    ],
    "further_reading": [
      {
        "title": "Grupos de seguridad de VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "title": "ACL de red de VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
      },
      {
        "title": "Guía del desarrollador de AWS WAF",
        "url": "https://docs.aws.amazon.com/waf/latest/developerguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Los grupos de seguridad y las ACL de red filtran el tráfico, y confundirlos es una de las trampas favoritas del examen. Un grupo de seguridad tiene estado y se asocia a recursos: deja entrar el tráfico y la respuesta sale automáticamente. Solo habla en Allow —no existe regla de denegación— y evalúa todas las reglas juntas, así que gana la regla coincidente más permisiva. Cuando un servidor web debe aceptar HTTPS solo desde Internet, el grupo de seguridad lleva una regla de entrada para el puerto 443 desde 0.0.0.0/0 y nada más.",
          "Una NACL no tiene estado y se asocia a la subred: cada paquete se juzga por sí solo, entrada y salida por separado, lo que significa que el tráfico de retorno necesita su propia regla explícita, incluidos los puertos efímeros que los clientes usan para las respuestas. Las reglas están numeradas y se evalúan de menor a mayor, decidiendo la primera coincidencia; a diferencia de los grupos de seguridad, las NACL admiten Deny explícito. Eso convierte a la NACL en la herramienta adecuada cuando el requisito dice «permiso con estado más denegación explícita en la frontera de la subred».",
          "La defensa en profundidad significa usar ambos. El grupo de seguridad expresa la intención por carga de trabajo —esta base de datos acepta tráfico solo desde el grupo de seguridad del nivel de aplicación, referenciado por ID y no por dirección— mientras la NACL aporta una red de seguridad gruesa a nivel de subred. Y cuando una instancia está comprometida, la contención a nivel de red más rápida no es un cambio de regla de firewall: es cambiar el grupo de seguridad de la instancia por un grupo de cuarentena que corta su conectividad al instante."
        ],
        "heading": "Dos filtros, dos temperamentos"
      },
      {
        "body": [
          "El tráfico que nunca sale de AWS no puede ser interceptado en la Internet pública, y el examen recompensa los diseños que explotan esto. Las instancias en subredes privadas llegan a S3 y DynamoDB mediante endpoints de gateway: una entrada en la tabla de rutas, no una puerta de enlace NAT ni un salto por Internet. Para otros servicios de AWS y para API privadas, los endpoints de interfaz (PrivateLink) colocan una interfaz de red elástica dentro de tu VPC, para que las llamadas al servicio viajen por la red troncal de AWS con un nombre DNS privado.",
          "El mismo razonamiento se extiende al acceso híbrido. Los usuarios locales llegan a un balanceador de carga interno por VPN o Direct Connect en lugar de por un endpoint público, y una empresa que inspecciona centralmente todo el tráfico saliente de sus VPC construye una VPC de inspección —normalmente precedida por un Gateway Load Balancer que encadena flotas de appliances— con VPC satélite enrutando su salida a través de ella. Centralizado, registrado y coherente.",
          "Una función Lambda colocada dentro de una VPC pierde su acceso a Internet por defecto, lo que sorprende a la gente exactamente una vez: para llamar a una API HTTPS de terceros necesita una ruta hacia una puerta de enlace NAT en una subred pública. Y el acceso a S3 puede cercarse a una sola VPC combinando un endpoint de gateway con una política de bucket basada en la condición aws:sourceVpce, el mismo patrón de condición que asegura el acceso privado entre servicios en todo el examen."
        ],
        "heading": "Mantener el tráfico fuera de Internet"
      },
      {
        "body": [
          "Lo que no puede hacerse privado debe endurecerse en el borde. AWS WAF es el firewall de capa 7: inspecciona las solicitudes HTTP en busca de inyección SQL, scripts entre sitios y patrones de bots, y se asocia al Application Load Balancer, CloudFront y API Gateway. No es un servicio anti-DDoS ni un firewall de red: es la capa de aplicación web, y el examen comprobará que lo colocas ahí.",
          "La protección anti-DDoS viene de Shield. Shield Standard es automático y gratuito para cada cliente: absorción en las capas de red y transporte que ya tienes. Shield Advanced es el nivel de pago: equipo de respuesta las 24 horas, telemetría de ataque más profunda y protección de costos frente al pico de uso que causa un ataque. La pareja canónica que pide el examen —protección anti-DDoS más firewall de aplicación web— es Shield Advanced delante de WAF.",
          "Dos barreras más completan el panorama. S3 Block Public Access, activado a nivel de cuenta, anula cualquier política de bucket o ACL que expusiera datos: el freno de emergencia contra la publicidad accidental. Y para la detección en lugar de la prevención, GuardDuty señala claves de acceso expuestas y actividad anómala de API mientras IAM Access Analyzer saca a la luz accesos entre cuentas no deseados: los servicios que te dicen que algo ya salió mal."
        ],
        "heading": "Proteger lo que debe dar la cara al público"
      }
    ],
    "overview": [
      "Una VPC es una red privada que controlas por completo, y la seguridad de red en AWS es la disciplina de decidir, paquete a paquete, qué puede cruzar sus fronteras. El examen la evalúa como defensa en capas: ningún control único es de fiar por sí solo, y cada nivel de la arquitectura —borde, subred, instancia— recibe su propio filtrado.",
      "Esta lección cubre los dos filtros de paquetes y en qué difieren, las opciones de conectividad privada que mantienen el tráfico fuera de Internet y los servicios de borde —WAF, Shield y GuardDuty— que protegen lo que debe dar la cara al público. El hilo conductor es la defensa en profundidad: filtros con estado y sin estado, solapados, para que una sola mala configuración nunca sea toda la historia."
    ]
  },
  "saa-data-protection": {
    "cheatSheet": [
      [
        "Cifrado de sobre",
        "La clave de datos cifra los datos; una clave de KMS cifra la clave de datos."
      ],
      [
        "SSE-S3",
        "Claves AES-256 gestionadas por S3; lo más sencillo, sin cargos de KMS."
      ],
      [
        "SSE-KMS",
        "Claves gestionadas por KMS con pista de auditoría y políticas de clave; costo de KMS por solicitud."
      ],
      [
        "SSE-C",
        "Aportas la clave en cada solicitud; asumes su almacenamiento y rotación."
      ],
      [
        "Política de clave de KMS",
        "Política de recurso sobre la clave; cada uso se registra en CloudTrail."
      ],
      [
        "CloudHSM",
        "Almacenamiento de claves en hardware de un solo inquilino para cumplimiento estricto."
      ],
      [
        "Secrets Manager",
        "Secretos cifrados con rotación automática; el hogar de las credenciales de base de datos."
      ],
      [
        "Parameter Store",
        "Almacén de configuración y secretos más barato; elígelo cuando la rotación es manual."
      ],
      [
        "ACM",
        "Certificados TLS públicos gratuitos con renovación automática; termina TLS en el borde."
      ],
      [
        "S3 Object Lock",
        "Inmutabilidad WORM; el modo Cumplimiento no puede acortarlo nadie."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Effect\": \"Deny\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:*\",\n  \"Resource\": [\"arn:aws:s3:::payroll\", \"arn:aws:s3:::payroll/*\"],\n  \"Condition\": { \"Bool\": { \"aws:SecureTransport\": \"false\" } }\n}",
        "explanation": "Un Deny de política de bucket sobre aws:SecureTransport=false rechaza las solicitudes HTTP en claro. Combínalo con cifrado SSE-KMS por defecto para los datos en reposo.",
        "title": "Imponer el cifrado en tránsito en S3"
      }
    ],
    "further_reading": [
      {
        "title": "Conceptos de AWS KMS",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
      },
      {
        "title": "Cifrado de datos de S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "title": "Introducción a AWS Secrets Manager",
        "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
      }
    ],
    "learn": [
      {
        "body": [
          "AWS cifra con cifrado de sobre: una clave de datos única cifra los datos y una clave de KMS cifra la clave de datos. La clave de datos cifrada viaja con los datos; la clave de KMS nunca sale de KMS. Esta separación hace tratables la rotación y la auditoría: nunca hace falta recifrar petabytes, porque rotar la clave de KMS solo vuelve a envolver las pequeñas claves de datos.",
          "Cada clave de KMS lleva una política de clave, que es una política de recurso: declara quién puede usar y administrar la clave, y cada uso se registra en CloudTrail: quién la llamó, cuándo, desde dónde. Esa pista de auditoría es la respuesta del examen para probar el uso de claves. Las claves gestionadas por el cliente pueden activar la rotación anual automática; las claves gestionadas por AWS rotan según su propio calendario. Cuando el cumplimiento exige claves en hardware de un solo inquilino, la respuesta es CloudHSM, y las cargas que necesitan criptografía validada FIPS 140-2 usan los endpoints de KMS validados FIPS.",
          "Una regla operativa importa más que las demás: las claves de KMS son regionales. Los datos replicados entre regiones solo siguen siendo descifrables si allí existe una clave réplica; las claves multirregión existen precisamente para esto. Los diseños de recuperación ante desastres que replican datos cifrados con KMS sin planificar la replicación de claves fracasan en el peor momento posible."
        ],
        "heading": "Cifrado de sobre y KMS"
      },
      {
        "body": [
          "S3 ofrece tres modos del lado del servidor, y el examen evalúa directamente el compromiso. SSE-S3 usa claves AES-256 gestionadas por S3: la opción más sencilla, sin gestión de claves ni cargos de KMS por solicitud. SSE-KMS usa claves que controlas en KMS: ganas una pista de auditoría de cada descifrado, políticas de clave granulares y la capacidad de revocar, a costa de cargos de API de KMS y cuotas de solicitudes. SSE-C te permite aportar tu propia clave en cada solicitud: control máximo, pero asumes el transporte seguro, el almacenamiento y la rotación de esa clave sin ayuda de AWS.",
          "La postura por defecto se ha simplificado: los buckets nuevos cifran automáticamente con SSE-S3. Los requisitos de cumplimiento empujan hacia SSE-KMS por la pista de auditoría, y hacia SSE-C solo cuando un regulador o un contrato insiste en que el proveedor en la nube nunca guarde la clave. Para EBS, el cifrado por defecto a nivel de cuenta elimina la decisión por completo; una base de datos RDS existente sin cifrar se arregla haciendo una instantánea, copiándola con el cifrado activado y restaurando: no hay interruptor en el sitio."
        ],
        "heading": "Elegir el cifrado del lado del servidor para S3"
      },
      {
        "body": [
          "Las credenciales de base de datos pertenecen a Secrets Manager, no al código, no a variables de entorno, no a un wiki. Secrets Manager las guarda cifradas y —la función decisiva— las rota automáticamente según un calendario, incluso para RDS. Systems Manager Parameter Store es la alternativa más barata para configuración y secretos que rotan rara vez o manualmente; el examen lo plantea como la elección consciente del costo cuando no se requiere rotación automática.",
          "Los certificados TLS vienen de ACM: certificados públicos gratuitos con renovación automática, asociados a balanceadores de carga, distribuciones de CloudFront y API Gateway. Termina TLS en el borde —el ALB o CloudFront— en lugar de pasar el tráfico cifrado hasta instancias en las que luego debes gestionar certificados. Para descubrir qué datos sensibles ya existen, Macie aplica aprendizaje automático a los buckets de S3 para encontrar datos personales a gran escala.",
          "La resiliencia al ransomware es un diseño de protección de datos, no solo un plan de respaldo. El versionado de S3 convierte sobrescrituras y borrados en versiones nuevas en lugar de destrucción; MFA Delete —activable solo por la cuenta raíz— exige un token de hardware para borrar versiones permanentemente; y S3 Object Lock en modo Cumplimiento hace los objetos inmutables durante el periodo de retención, imposibles de borrar por nadie, incluido el usuario raíz. Juntos significan que un atacante con credenciales robadas aún no puede destruir los datos."
        ],
        "heading": "Secretos, certificados y sobrevivir al ransomware"
      }
    ],
    "overview": [
      "La protección de datos en AWS es cifrado más gestión de claves más la disciplina operativa alrededor de ambos. El examen no te pide implementar criptografía; te pide elegir correctamente entre las opciones gestionadas —qué modo SSE, qué almacén de claves, qué almacén de secretos— y saber quién guarda las claves y quién puede probar que se usaron correctamente.",
      "Esta lección cubre el cifrado de sobre y KMS, los tres modos de cifrado del lado del servidor de S3, dónde viven los secretos y certificados, y las funciones de S3 que protegen los datos contra el borrado y el ransomware. El tema recurrente es el control: AWS puede gestionar la maquinaria, pero tú decides la frontera de confianza."
    ]
  },
  "saa-ha-compute": {
    "cheatSheet": [
      [
        "Base multi-AZ",
        "Producción abarca 2 o más AZ; los diseños de una sola AZ no superan el listón de resiliencia."
      ],
      [
        "ALB",
        "Balanceador de capa 7: enrutamiento por ruta/host para niveles web HTTP(S)."
      ],
      [
        "NLB",
        "Balanceador de capa 4: IP estáticas, latencia ultrabaja, preserva la IP de origen."
      ],
      [
        "GWLB",
        "Encadena appliances virtuales de terceros (firewalls, IDS) en el tráfico."
      ],
      [
        "Seguimiento de objetivo",
        "Política de ASG que mantiene una métrica —p. ej., solicitudes por objetivo— en un valor fijado."
      ],
      [
        "Gancho de ciclo de vida",
        "Pausa el crecimiento/reducción para acciones personalizadas de calentamiento o drenaje."
      ],
      [
        "Retraso de desregistro",
        "Deja que las solicitudes en curso terminen antes de retirar un objetivo."
      ],
      [
        "RDS Multi-AZ",
        "Standby síncrono con conmutación automática; no recibe lecturas."
      ],
      [
        "Réplica de lectura",
        "Copia asíncrona legible para escalar lecturas; promovible, no automática."
      ],
      [
        "Route 53 ARC",
        "Comprobaciones de preparación más controles de enrutamiento para una conmutación disciplinada."
      ]
    ],
    "examples": [
      {
        "code": "aws autoscaling create-auto-scaling-group \\\n  --auto-scaling-group-name web-asg \\\n  --launch-template LaunchTemplateName=web-lt \\\n  --min-size 2 --max-size 6 --desired-capacity 2 \\\n  --vpc-zone-identifier \"subnet-az1a,subnet-az1b\" \\\n  --target-group-arns arn:aws:elasticloadbalancing:...:targetgroup/web/abc \\\n  --health-check-type ELB --health-check-grace-period 120",
        "explanation": "Dos subredes en AZ distintas más las comprobaciones de salud ELB significan que una instancia fallida o la caída de una AZ entera se reemplaza automáticamente.",
        "title": "Grupo de Auto Scaling multi-AZ"
      }
    ],
    "further_reading": [
      {
        "title": "EC2 Auto Scaling — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html"
      },
      {
        "title": "Elastic Load Balancing — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html"
      },
      {
        "title": "Regiones y zonas de disponibilidad",
        "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-regions-availability-zones.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La red resiliente mínima viable abarca dos zonas de disponibilidad; las VPC de producción abarcan rutinariamente tres. Cada nivel que puede ser multi-AZ debería serlo: cómputo en un grupo de Auto Scaling entre zonas, datos en un almacén replicado y nada con estado atrapado en una sola instancia. La pregunta de resiliencia más contundente del examen —sobrevivir al fallo de una AZ sin intervención manual— se responde con esta forma cada vez.",
          "El estado es el enemigo del escalado horizontal. Una aplicación web que guarda sesiones en el disco local se rompe en cuanto el balanceador envía a un usuario que regresa a otra instancia, así que las sesiones se mudan a ElastiCache o DynamoDB y las instancias se vuelven intercambiables. Donde la afinidad es genuinamente necesaria, se configura en el balanceador como persistencia: una elección deliberada, no un accidente de discos locales.",
          "Para el nivel de base de datos, RDS Multi-AZ ofrece conmutación automática a un standby síncrono en otra zona; el standby no recibe lecturas y existe solo para ser promovido. Las réplicas de lectura son otra herramienta: copias asíncronas que absorben tráfico de lectura y pueden promoverse manualmente, incluso entre regiones. El examen evalúa la distinción sin descanso —conmutación automática significa Multi-AZ, escalado de lectura significa réplicas— y para Aurora, un endpoint de lector balancea las lecturas entre réplicas mientras el clúster maneja la conmutación."
        ],
        "heading": "Diseñar para la zona que falla"
      },
      {
        "body": [
          "Los balanceadores vienen en tres sabores, elegidos por capa. El Application Load Balancer trabaja en la capa 7: enrutamiento por ruta y por host para HTTP y HTTPS, el predeterminado para niveles web. El Network Load Balancer trabaja en la capa 4: direcciones IP estáticas, latencia ultrabaja, preservación de la IP de origen del cliente y millones de solicitudes por segundo: la elección para cargas TCP y para todo lo que deba presentar una IP fija. El Gateway Load Balancer existe para una tarea: encadenar appliances virtuales de terceros, como firewalls y detección de intrusiones, en la ruta del tráfico.",
          "Los grupos de Auto Scaling mantienen la flota en el tamaño y la salud correctos. Una política de seguimiento de objetivo mantiene una métrica en un valor fijado —el conteo de solicitudes por objetivo es el ejemplo canónico— escalando hacia fuera bajo carga y hacia dentro en calma. Las comprobaciones de salud hacen la limpieza: cuando una instancia falla sus comprobaciones, el grupo la termina y lanza un reemplazo sin que se lo pidan. Los ganchos de ciclo de vida pausan esas transiciones para acciones personalizadas: calentar una caché al lanzar, drenar conexiones al terminar.",
          "La reducción merece el mismo cuidado que el crecimiento. Terminar una instancia a mitad de solicitud pierde trabajo, así que el retraso de desregistro del balanceador da tiempo a que las solicitudes en curso terminen antes de retirar el objetivo. Y para la aplicación heredada que no puede escalar en absoluto, el examen aún tiene respuesta: un grupo de Auto Scaling con mínimo, máximo y capacidad deseada todos en uno, repartido entre zonas: no puede crecer, pero se autorrecupera."
        ],
        "heading": "Balancear y escalar la flota"
      },
      {
        "body": [
          "Route 53 es más que una guía telefónica; sus políticas de enrutamiento son maquinaria de conmutación. El enrutamiento de conmutación empareja un registro primario con uno secundario, cambiando el tráfico cuando las comprobaciones declaran el primario no saludable: la forma estándar de los diseños multirregión activo/pasivo. El enrutamiento ponderado divide el tráfico por proporción, lo que lo convierte en la herramienta para despliegues azul/verde y lanzamientos canary. El enrutamiento por latencia envía a cada usuario a la región que responde más rápido.",
          "Las comprobaciones de salud son los sentidos de este sistema y deben vigilar lo que los usuarios realmente experimentan: una comprobación contra el endpoint de la aplicación, no solo un ping al host. Las comprobaciones de grupo objetivo y las de Route 53 sirven a amos distintos —las primeras deciden si un balanceador envía tráfico a una instancia, las segundas si el DNS envía tráfico a una región— y un diseño resiliente usa ambas.",
          "Para una conmutación disciplinada a escala organizativa, Route 53 Application Recovery Controller añade comprobaciones de preparación —verificación continua de que el entorno de recuperación realmente puede asumir— y controles de enrutamiento, los interruptores autorizados que los operadores accionan durante un evento. El enrutamiento por geolocalización responde según la ubicación del usuario para cumplimiento y localización; la geoproximidad añade un mando de sesgo para dirigir el tráfico hacia una región o lejos de ella por distancia."
        ],
        "heading": "DNS como plano de control"
      }
    ],
    "overview": [
      "Las arquitecturas resilientes asumen el fallo. Una zona de disponibilidad tendrá tarde o temprano un mal día, y el examen espera que tus diseños lo sobrevivan sin que nadie reciba una alerta: el tráfico se reenruta, las instancias no saludables se reemplazan y la base de datos conmuta por sí sola. Aproximadamente un cuarto del examen evalúa este dominio, y casi cada pregunta es una variación sobre un tema: ningún punto único de fallo.",
      "Esta lección cubre los tres pilares del cómputo de alta disponibilidad: repartir el trabajo entre zonas, balancearlo y escalarlo automáticamente, y rodear el fallo con DNS. Los detalles importan —ALB frente a NLB, Multi-AZ frente a réplica de lectura, seguimiento de objetivo frente a escalado por pasos— porque el examen distingue los diseños por exactamente estas elecciones."
    ]
  },
  "saa-decoupling": {
    "cheatSheet": [
      [
        "SQS estándar",
        "Al menos una vez, orden de mejor esfuerzo, rendimiento casi ilimitado."
      ],
      [
        "SQS FIFO",
        "Exactamente una vez, ordenado por grupo de mensajes; menor rendimiento."
      ],
      [
        "Tiempo de visibilidad",
        "Cuánto se oculta un mensaje recibido; debe superar el tiempo de procesamiento."
      ],
      [
        "Cola de mensajes muertos",
        "Aísla mensajes que fallan repetidamente; reenviar tras corregir."
      ],
      [
        "SNS",
        "Difusión pub/sub: un mensaje empujado a muchos suscriptores."
      ],
      [
        "Patrón de difusión",
        "Tema SNS que alimenta una cola SQS por equipo consumidor."
      ],
      [
        "Step Functions",
        "Orquesta flujos secuenciales con reintentos y aprobación humana."
      ],
      [
        "EventBridge",
        "Bus de eventos con reglas por contenido, registro de esquemas, fuentes SaaS."
      ],
      [
        "Idempotencia",
        "Seguro de procesar dos veces; requerido porque las colas entregan al menos una vez."
      ],
      [
        "Kinesis Data Streams",
        "Flujos ordenados y reproducibles; elígelo sobre SQS a escala de streaming."
      ]
    ],
    "examples": [
      {
        "code": "aws sqs create-queue --queue-name orders-dlq\naws sqs create-queue --queue-name orders --attributes '{\n  \"VisibilityTimeout\": \"60\",\n  \"RedrivePolicy\": \"{\\\"deadLetterTargetArn\\\":\\\"arn:aws:sqs:us-east-1:111122223333:orders-dlq\\\",\\\"maxReceiveCount\\\":\\\"5\\\"}\"\n}'",
        "explanation": "La cola absorbe picos para que el nivel web y los trabajadores escalen independientemente. Tras cinco recepciones fallidas, un mensaje venenoso pasa a la DLQ en lugar de bloquear el procesamiento.",
        "title": "Cola SQS con cola de mensajes muertos"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del desarrollador de Amazon SQS",
        "url": "https://docs.aws.amazon.com/sqs/latest/dg/welcome.html"
      },
      {
        "title": "Guía del desarrollador de Amazon SNS",
        "url": "https://docs.aws.amazon.com/sns/latest/dg/welcome.html"
      },
      {
        "title": "Amazon EventBridge — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html"
      }
    ],
    "learn": [
      {
        "body": [
          "SQS es un búfer de extracción entre productores y consumidores. Cuando un nivel web tiene un pico y el backend no puede seguir el ritmo, los mensajes esperan en la cola en lugar de abrumar a los trabajadores; cuando una API posterior te limita la tasa, la cola dosifica el trabajo a un ritmo que puede aceptar. Los consumidores consultan, procesan y borran, y si el procesamiento falla, el mensaje simplemente vuelve a ser visible para otro intento.",
          "Dos tipos de cola sirven a dos contratos. Las colas estándar ofrecen entrega al menos una vez, orden de mejor esfuerzo y rendimiento casi ilimitado: el predeterminado para trabajo desacoplado. Las colas FIFO ofrecen procesamiento exactamente una vez y orden estricto dentro de un grupo de mensajes, con menor rendimiento: la elección cuando los mensajes deben procesarse en orden exacto por cliente, con el ID del cliente como grupo de mensajes. La retención se extiende a 14 días, y la consulta larga —esperar mensajes en lugar de volver vacía— reduce tanto el costo como la latencia frente a la consulta corta.",
          "SNS es la forma complementaria: publicación/suscripción por empuje. Un mensaje publicado en un tema se difunde a cada suscriptor —colas SQS, funciones Lambda, endpoints de correo— simultáneamente. El patrón canónico de difusión es un tema SNS que alimenta una cola SQS por consumidor, para que inventario, facturación y envíos procesen cada uno el mismo evento de pedido a su ritmo, en su cola, con sus reintentos."
        ],
        "heading": "Las colas absorben, los temas difunden"
      },
      {
        "body": [
          "Toda cola recibe tarde o temprano un mensaje que ningún consumidor puede procesar: datos mal formados, una píldora venenosa que derriba a cada trabajador que la toca. Sin protección, ese mensaje gira para siempre, consumiendo capacidad. La cola de mensajes muertos es la sala de aislamiento: tras un número configurado de recepciones fallidas, el mensaje se aparta para inspección y, una vez corregido el error, puede reenviarse a la cola principal.",
          "Como las colas estándar entregan al menos una vez, los duplicados son un hecho de la vida: un consumidor puede caer después de procesar pero antes de borrar, y el mensaje regresa. Los consumidores deben por tanto ser idempotentes: procesar el mismo mensaje dos veces produce el mismo resultado que una. Las claves de deduplicación, las escrituras condicionales y las bandejas de salida transaccionales son la implementación; el examen evalúa el principio, que es que los reintentos solo son seguros cuando la repetición es inofensiva.",
          "El tiempo de espera de visibilidad es el mecanismo que hace funcionar todo esto. Cuando un consumidor recibe un mensaje, este se vuelve invisible para otros consumidores durante el periodo de espera, el tiempo suficiente para terminar de procesar. Ponlo demasiado corto y el mensaje de un consumidor lento reaparece a mitad del procesamiento, creando duplicados; ponlo generoso en relación con el tiempo real de procesamiento y el sistema se mantiene tranquilo."
        ],
        "heading": "Píldoras venenosas e idempotencia"
      },
      {
        "body": [
          "Algunos flujos no son una cola sino una secuencia: paso uno, luego paso dos, con reintentos, ramificaciones y ocasionalmente una aprobación humana en el medio. Step Functions orquesta estos: máquinas de estado que coordinan funciones Lambda y servicios, reintentan pasos fallidos con espera creciente y se pausan para entrada humana mediante devoluciones de llamada. Una saga entre microservicios, donde cada paso necesita una acción compensatoria ante un fallo, es el caso de libro.",
          "EventBridge es el bus de eventos para sistemas débilmente acoplados: los productores emiten eventos, las reglas los enrutan a destinos según el contenido y un registro de esquemas mantiene a todos honestos sobre la forma. Elígelo sobre SNS cuando la lógica de enrutamiento importa —eventos filtrados por tipo, transformados en el camino o procedentes de aplicaciones SaaS— y guarda SNS para la difusión simple. EventBridge Scheduler, el sucesor de las reglas programadas de CloudWatch, dispara horarios únicos o recurrentes sin ejecutar infraestructura alguna.",
          "Dos patrones de integración unen la caja de herramientas. Cuando Lambda se estrangula ante una ráfaga de subidas a S3, insertar una cola SQS entre la notificación de evento de S3 y la función absorbe el pico: los datos esperan en lugar de perderse. Y cuando la carga es un flujo verdadero —ordenado, reproducible, consumido por muchas aplicaciones analíticas a escala— Kinesis Data Streams reemplaza la cola con un registro fragmentado y reproducible. Las colas llevan mensajes discretos; los flujos llevan historia ordenada."
        ],
        "heading": "Orquestación y eventos"
      }
    ],
    "overview": [
      "Las arquitecturas estrechamente acopladas fallan juntas: un componente lento se acumula en el siguiente hasta que todo el sistema se atasca. Las arquitecturas desacopladas fallan por separado: una cola absorbe la oleada, un mensaje fallido se aísla y se reintenta, y cada nivel escala a su propio ritmo. Este es el corazón del dominio de resiliencia, y el examen vuelve a él constantemente.",
      "Esta lección cubre la caja de herramientas del desacoplamiento: colas SQS que amortiguan, temas SNS que difunden, EventBridge para enrutamiento por eventos y Step Functions para flujos orquestados. La habilidad evaluada es la selección —saber qué servicio encaja con qué forma de problema— y los modos de fallo que cada uno existe para contener."
    ]
  },
  "saa-backup-dr": {
    "cheatSheet": [
      [
        "RTO / RPO",
        "Cuánto puede tardar la recuperación / cuánta pérdida de datos es tolerable."
      ],
      [
        "Respaldo y restauración",
        "Recuperación más barata; la más lenta: reconstruir desde respaldos ante un fallo."
      ],
      [
        "Luz piloto",
        "Núcleo mínimo en ralentí en la región de recuperación; escalar en la conmutación."
      ],
      [
        "Espera cálida",
        "Copia viva reducida; cambio más rápido que la luz piloto."
      ],
      [
        "Multisitio activo/activo",
        "Plena capacidad en 2 o más regiones; recuperación más rápida, costo más alto."
      ],
      [
        "AWS Backup",
        "Políticas de respaldo centralizadas entre EC2, RDS, EFS, DynamoDB."
      ],
      [
        "Vault Lock",
        "Bloqueo de cumplimiento WORM; los respaldos sobreviven incluso a administradores comprometidos."
      ],
      [
        "Aurora Global Database",
        "Clústeres entre regiones, retraso de replicación típicamente inferior al segundo."
      ],
      [
        "Respaldo automatizado de RDS",
        "Recuperación a un punto en el tiempo; retenido hasta 35 días."
      ],
      [
        "Instantánea frente a AMI",
        "Instantánea = copia de disco. AMI = imagen lanzable (instantáneas + metadatos de arranque)."
      ]
    ],
    "examples": [
      {
        "code": "Estrategia         RTO          RPO          Costo\n-----------------  -----------  -----------  ------\nRespaldo+restaurar horas        horas        $\nLuz piloto         decenas min  minutos      $$\nEspera cálida      minutos      segundos     $$$\nMultisitio activo  casi cero    casi cero    $$$$\n\nRequisito: RTO 30 min, RPO 5 min  -> luz piloto o espera cálida",
        "explanation": "Parte del RTO y el RPO del negocio y elige la estrategia más barata que cumpla ambos.",
        "title": "Elegir una estrategia de recuperación desde RTO/RPO"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del desarrollador de AWS Backup",
        "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
      },
      {
        "title": "Recuperación ante desastres de cargas en AWS",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
      },
      {
        "title": "Replicación de S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication.html"
      }
    ],
    "learn": [
      {
        "body": [
          "El RTO —objetivo de tiempo de recuperación— es cuánto puede esperar el negocio a que el sistema vuelva. El RPO —objetivo de punto de recuperación— es cuánta pérdida de datos es tolerable, medida como la edad del respaldo restaurable más reciente. Un RPO de segundos exige replicación continua; un RPO de 24 horas se satisface con respaldos nocturnos. Cada pregunta de recuperación del examen se responde ajustando el costo y el perfil de recuperación de la estrategia a estos dos números.",
          "Las cuatro estrategias forman una escalera. Respaldo y restauración es la más barata y lenta: los datos se respaldan, la infraestructura se reconstruye desde cero ante un fallo, bien para entornos de desarrollo y cargas tolerantes. La luz piloto mantiene un núcleo mínimo funcionando en la región de recuperación —la base de datos replicando, los servicios esenciales en ralentí— y escala a plena capacidad en la conmutación. La espera cálida ejecuta una copia reducida pero totalmente funcional, cambiando más rápido. El multisitio activo/activo sirve tráfico desde dos o más regiones continuamente: la recuperación más rápida y la factura más alta.",
          "La trampa clásica del examen es recomendar activo/activo para una carga cuyo RTO tolera horas. La optimización de costos también se aplica a la resiliencia: compra la velocidad de recuperación que el caso de negocio requiere, ni un minuto más rápido."
        ],
        "heading": "RTO, RPO y el espectro de estrategias"
      },
      {
        "body": [
          "AWS Backup es el plano de control centralizado: un solo lugar para definir políticas, horarios y retención de respaldo entre EC2, RDS, EFS y DynamoDB, en lugar de scripts por servicio que derivan. Para resistencia al ransomware, Vault Lock pone los respaldos en modo de cumplimiento WORM: inmutables durante el periodo de retención, imposibles de borrar incluso por una cuenta administradora comprometida. La regla 3-2-1 se traduce limpiamente: S3 versionado como segunda copia, replicación entre regiones como tercera fuera del sitio, respaldos bloqueados en bóveda como último recurso inmutable.",
          "RDS ofrece dos formas de respaldo con trabajos distintos. Los respaldos automatizados dan recuperación a un punto en el tiempo dentro de la ventana de retención —hasta 35 días— y desaparecen con la instancia. Las instantáneas manuales persisten hasta borrarse, son la unidad de copia entre regiones y sirven para sembrar entornos nuevos. Las instantáneas de EBS funcionan igual: incrementales, guardadas en S3, copiadas entre regiones para recuperación.",
          "Conoce la diferencia entre una instantánea y una AMI, porque el examen la pregunta. Una instantánea es una copia de un disco en un punto en el tiempo. Una AMI es una imagen lanzable: instantáneas más los metadatos que describen cómo arrancarlas. Para una recuperación rápida de instancias, mantén las AMI al día con pipelines de EC2 Image Builder que reconstruyen imágenes doradas según un horario, para que la conmutación lance el software de hoy, no el del trimestre pasado."
        ],
        "heading": "Respaldos que sobreviven al peor día"
      },
      {
        "body": [
          "La replicación de datos fija el suelo del RPO. La replicación entre regiones de S3 copia objetos —incluidos, con la configuración adecuada, objetos existentes y marcadores de borrado— a una segunda región, sustentando la recuperación de sitios estáticos y lagos de datos. Para datos relacionales con RPO de segundos, Aurora Global Database mantiene clústeres entre regiones con un retraso de replicación típicamente inferior al segundo y conmutación gestionada medida en segundos, no horas.",
          "La conmutación de tráfico es trabajo de Route 53: las comprobaciones de salud contra endpoints reales de aplicación impulsan el enrutamiento de conmutación a la región de recuperación, o los controles de enrutamiento de Application Recovery Controller cambian el tráfico bajo mando del operador. El runbook es la mitad humana del sistema: nombra quién decide, la secuencia exacta de pasos, cómo verificar cada uno y los criterios de reversión, y se prueba, no se archiva.",
          "Probar sin impactar producción es un requisito de diseño, no un lujo. Conmuta a entornos aislados, ejecuta días de juego contra la región de recuperación y usa las comprobaciones de preparación de ARC para verificar continuamente que el entorno de recuperación podría asumir hoy. Un plan de recuperación sin probar es una hipótesis; el examen trata el ensayo como parte de la arquitectura."
        ],
        "heading": "Mecánica de conmutación y ensayo"
      }
    ],
    "overview": [
      "Toda decisión de recuperación ante desastres es una negociación entre dos números: cuánto tiempo puedes estar caído y cuántos datos puedes permitirte perder. El examen enmarca todo el panorama de respaldo y recuperación mediante RTO y RPO, y el diseño ganador es el más barato que aún cumple ambos, no el más elaborado que puedas dibujar.",
      "Esta lección cubre las cuatro estrategias de recuperación en orden de costo, la maquinaria de respaldo que las hace reales y la disciplina operativa —pruebas, runbooks, ensayo— que separa un plan de una esperanza. La recuperación es un sistema que operas, no un documento que archivas."
    ]
  },
  "saa-storage": {
    "cheatSheet": [
      [
        "EBS",
        "Almacenamiento de bloque persistente para una instancia en una AZ."
      ],
      [
        "Almacenamiento de instancia",
        "Discos conectados efímeros; los más rápidos, pero los datos mueren con el host."
      ],
      [
        "gp3",
        "SSD de propósito general; IOPS y rendimiento ajustados independientemente del tamaño."
      ],
      [
        "io2",
        "SSD de IOPS aprovisionadas para bases sensibles a la latencia (hasta 64.000 IOPS)."
      ],
      [
        "EFS",
        "Sistema de archivos POSIX compartido entre AZ; nivel IA para archivos fríos."
      ],
      [
        "FSx",
        "Sistemas de archivos gestionados: Windows (SMB), Lustre (HPC), ONTAP, OpenZFS."
      ],
      [
        "S3",
        "Almacenamiento de objetos con fuerte consistencia; el predeterminado del lago de datos."
      ],
      [
        "EBS Multi-Attach",
        "Compartir volúmenes io1/io2 entre instancias; solo para sistemas de archivos en clúster."
      ],
      [
        "Subida multiparte",
        "Subidas paralelas y reanudables para objetos grandes."
      ],
      [
        "AWS Snowball",
        "Dispositivo de transferencia masiva sin conexión para decenas de terabytes."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Rules\": [{\n    \"ID\": \"logs-tiering\",\n    \"Filter\": { \"Prefix\": \"logs/\" },\n    \"Status\": \"Enabled\",\n    \"Transitions\": [\n      { \"Days\": 30,  \"StorageClass\": \"STANDARD_IA\" },\n      { \"Days\": 90,  \"StorageClass\": \"GLACIER\" }\n    ],\n    \"Expiration\": { \"Days\": 365 }\n  }]\n}",
        "explanation": "Los registros se leen a menudo al principio y rara vez después. Las reglas de ciclo de vida los mueven automáticamente a clases más baratas y los borran cuando termina la retención.",
        "title": "Regla de ciclo de vida de S3"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de Amazon S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
      },
      {
        "title": "Volúmenes de Amazon EBS",
        "url": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html"
      },
      {
        "title": "Amazon EFS — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "EBS es almacenamiento de bloque conectado por red para una sola instancia en una sola zona de disponibilidad: el disco duro virtual detrás de EC2. Los volúmenes persisten independientemente de la instancia, razón por la cual las bases de datos y aplicaciones con estado viven en ellos. Dentro de EBS, gp3 es el predeterminado de propósito general —3.000 IOPS de base con rendimiento e IOPS ajustables independientemente del tamaño— mientras io2 sirve a bases sensibles a la latencia que necesitan hasta 64.000 IOPS aprovisionadas. El almacenamiento de instancia es la forma opuesta: discos físicamente conectados y efímeros, rápidos y gratuitos pero que pierden todo al detener o terminar: espacio temporal, cachés, nada que no puedas reconstruir.",
          "EFS es la opción de archivo compartido: un sistema de archivos POSIX que cientos de instancias montan simultáneamente entre zonas de disponibilidad, con bloqueo de archivos intacto: la respuesta para el clúster CMS o los cien servidores web que comparten subidas. La gestión del ciclo de vida de Acceso Infrecuente mueve archivos fríos a un nivel más barato automáticamente. Cuando la carga necesita recursos SMB de Windows, es FSx for Windows File Server; cuando necesita rendimiento bruto para una granja de renderizado o temporal HPC, FSx for Lustre; ONTAP y OpenZFS cubren las formas de archivo empresarial restantes.",
          "S3 es almacenamiento de objetos: plano, efectivamente ilimitado, con fuerte consistencia de lectura tras escritura para todas las operaciones. Es el hogar del lago de datos —Athena, EMR y Redshift Spectrum lo consultan en el sitio— y el nivel duradero al que todo lo demás archiva. Las preguntas de selección de almacenamiento del examen suelen decidirse aquí: POSIX compartido significa EFS, SMB significa FSx Windows, analítica sobre un lago significa S3, el disco de una sola instancia significa EBS."
        ],
        "heading": "Tres formas de almacenamiento"
      },
      {
        "body": [
          "Los volúmenes EBS se conectan a una instancia, con una excepción. Multi-Attach permite que volúmenes io1 e io2 se conecten a varias instancias en la misma AZ, que es como los sistemas de archivos en clúster y los clústeres de bases estrechamente acoplados comparten almacenamiento de bloque. Es una función especialista para software especialista; recurrir a ella para compartir ordinario es un olor de diseño, y el examen ofrecerá EFS como alternativa correcta.",
          "Las instantáneas de EBS son el mecanismo de copia: copias incrementales en un punto en el tiempo guardadas en S3, así que solo los bloques cambiados se cobran tras la primera. Son la unidad de respaldo, de recuperación entre regiones para instancias con estado y de migración de volúmenes. Una AMI se apoya en ellas —instantáneas más los metadatos de lanzamiento que convierten una copia de disco en imagen arrancable— razón por la cual los pipelines de imágenes doradas capturan, registran y prueban según un horario.",
          "S3 tiene sus propias herramientas de selección para sacar datos selectivamente. S3 Select filtra y recupera un subconjunto de los datos de un objeto sin descargar todo: ideal para extraer unas columnas de un CSV grande. Athena es el instrumento más pesado: SQL entre muchos objetos y prefijos. La regla práctica es el alcance: un objeto, S3 Select; un conjunto de datos, Athena."
        ],
        "heading": "Compartir discos y copiarlos"
      },
      {
        "body": [
          "Las subidas grandes desde un solo host pasan por la subida multiparte: el objeto se divide, las partes suben en paralelo y la transferencia es reanudable: las subidas interrumpidas continúan donde se detuvieron en lugar de empezar de nuevo. Para clientes lejos de la región del bucket, Transfer Acceleration enruta las subidas por la ubicación de borde de CloudFront más cercana sobre la red troncal de AWS, lo que supera a la Internet pública a través de océanos.",
          "Las arquitecturas híbridas puentean el almacenamiento local con Storage Gateway: modos de puerta de enlace de archivo, volumen y cinta que presentan interfaces familiares localmente mientras escalonan a S3 tras bambalinas. Es la respuesta para la carga que aún no puede mudarse pero debe dejar de crecer localmente. Y para la migración de 50 TB sobre un enlace restringido, la respuesta del examen es sin conexión: un dispositivo Snowball envía los datos físicamente, porque ningún protocolo ingenioso supera a un camión lleno de discos cuando el ancho de banda es la restricción.",
          "S3 Object Lambda añade un último giro: transformar datos al recuperarlos. En lugar de guardar una copia redactada, una miniatura y una completa, guarda un objeto y deja que Object Lambda derive las variantes a medida que se piden: menos duplicación, una fuente de verdad, transformaciones aplicadas al leer."
        ],
        "heading": "Mover datos a velocidad y a escala"
      }
    ],
    "overview": [
      "Las preguntas de almacenamiento recompensan un modelo mental simple: el almacenamiento de bloque, archivo y objeto resuelven problemas distintos, y el examen evalúa si puedes ajustar la carga a la forma. Una base de datos quiere bloque. Cien servidores web que comparten subidas quieren archivo. Un lago de datos consultado por Athena quiere objeto. Acierta la forma y la elección del servicio suele seguir.",
      "Esta lección mapea el portafolio de almacenamiento —EBS y almacenamiento de instancia, EFS y FSx, S3— y las herramientas de movimiento de datos que meten y sacan bytes a velocidad. El hilo conductor es la idoneidad para el propósito: cada servicio tiene una carga para la que fue construido y varias que apenas tolera."
    ]
  },
  "saa-databases": {
    "cheatSheet": [
      [
        "RDS",
        "Motores relacionales gestionados; AWS maneja parches, respaldos, mecánica de conmutación."
      ],
      [
        "Aurora",
        "Relacional nativo de la nube: conmutación más rápida, almacenamiento que crece solo, clústeres globales."
      ],
      [
        "Réplica de lectura",
        "Copia asíncrona legible para escalar lecturas; promovible, no conmutación automática."
      ],
      [
        "DynamoDB",
        "NoSQL serverless; milisegundos de un dígito a cualquier escala; el diseño de la clave de partición es la disciplina."
      ],
      [
        "Partición caliente",
        "Clave de baja cardinalidad que canaliza tráfico; se corrige con claves de mayor cardinalidad."
      ],
      [
        "DAX",
        "Caché en memoria de microsegundos dedicada a DynamoDB."
      ],
      [
        "ElastiCache Redis",
        "Estructuras ricas (conjuntos ordenados, pub/sub) con opciones de persistencia."
      ],
      [
        "ElastiCache Memcached",
        "Caché multihilo simple; sin replicación, sin persistencia."
      ],
      [
        "RDS Proxy",
        "Agrupación de conexiones que protege RDS de tormentas de conexiones Lambda."
      ],
      [
        "AWS DMS",
        "Migración con mínima caída mediante carga completa más captura continua de cambios."
      ]
    ],
    "examples": [
      {
        "code": "                 Multi-AZ (instancia)    Réplica de lectura\n---------------  ----------------------  --------------------------\nPropósito        alta disponibilidad     escalado de lectura\nReplicación      síncrona                asíncrona\n¿Sirve lecturas? no (standby)            sí\nConmutación      automática, mismo punto promoción manual\n¿Entre regiones? no                      sí",
        "explanation": "Multi-AZ protege contra el fallo de una AZ; las réplicas de lectura descargan lecturas. Muchas bases de producción usan ambos.",
        "title": "Multi-AZ frente a réplica de lectura"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de Amazon RDS",
        "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
      },
      {
        "title": "Guía del desarrollador de DynamoDB — Introducción",
        "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
      },
      {
        "title": "ElastiCache para Redis — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "RDS es un servicio de base de datos relacional gestionada en el sentido directo: mantienes tu motor —PostgreSQL, MySQL, MariaDB, Oracle, SQL Server— y AWS maneja parches, respaldos y la mecánica de conmutación. Elígelo cuando la carga es relacional pero ordinaria: rendimiento moderado, necesidades de disponibilidad estándar y un presupuesto que aprecia el menor precio de RDS. Aurora es el hermano nativo de la nube: misma compatibilidad de cable con PostgreSQL y MySQL, pero una capa de almacenamiento distribuida que ofrece mayor rendimiento, conmutación más rápida y almacenamiento que crece automáticamente.",
          "Escalar lecturas y sobrevivir al fallo son mecanismos separados. Las réplicas de lectura son copias asíncronas que absorben tráfico de lectura —incluso entre regiones— y pueden promoverse a primarias independientes; no ofrecen conmutación automática. El standby Multi-AZ es el mecanismo de conmutación: una copia síncrona en otra zona que asume automáticamente pero no sirve lecturas. Aurora unifica más de esto: un endpoint de lector de Aurora balancea lecturas entre réplicas mientras el clúster gestiona la conmutación internamente.",
          "Dos funciones resuelven dolores específicos que al examen le gusta sondear. Aurora Serverless v2 escala la capacidad en unidades finas para cargas variables o impredecibles: paga por las ACU que usas, no por la instancia que dimensionaste. RDS Proxy se sienta entre flotas de aplicaciones y la base como agrupador de conexiones: miles de invocaciones Lambda comparten un pequeño grupo de conexiones en lugar de abrumar el motor con una tormenta de conexiones, exactamente el modo de fallo que las aplicaciones serverless golpean a escala."
        ],
        "heading": "Relacional: RDS y Aurora"
      },
      {
        "body": [
          "DynamoDB es la respuesta NoSQL serverless para acceso clave-valor a cualquier escala: lecturas y escrituras de un dígito de milisegundos, esquema flexible, rendimiento que escala sin servidores. La disciplina de diseño es la clave de partición: las claves de alta cardinalidad reparten la carga uniformemente, mientras una clave de baja cardinalidad canaliza el tráfico a una partición caliente que estrangula. La facturación sigue el patrón de acceso: capacidad aprovisionada con escalado automático para cargas predecibles, bajo demanda para tráfico con picos o desconocido; las tablas globales replican entre regiones para aplicaciones activo-activo.",
          "Las capas de caché se sientan frente a la base, no a su lado. DAX es la caché en memoria dedicada de DynamoDB, bajando lecturas a microsegundos para las claves más calientes. ElastiCache es la caché general: elige Redis para estructuras de datos ricas —conjuntos ordenados que alimentan clasificaciones, canales pub/sub, opciones de persistencia— y Memcached para caché clave-valor simple y multihilo sin necesidad de replicación ni persistencia.",
          "Los motores restantes poseen cada uno un patrón. Neptune recorre relaciones en milisegundos para detección de fraude y grafos de recomendación. DocumentDB sirve cargas documentales compatibles con MongoDB. Timestream está construido para telemetría de series temporales. Redshift es el almacén OLAP de petabytes para uniones analíticas complejas. La formulación del examen es la pista: recorridos de grafos en milisegundos significan Neptune, uniones de petabytes significan Redshift, lecturas en milisegundos con esquema flexible significan DynamoDB."
        ],
        "heading": "Motores especializados"
      },
      {
        "body": [
          "Mover una base de producción es una migración, no una copia, y al examen le importa la caída. AWS Database Migration Service realiza la carga completa de los datos existentes y luego replica continuamente los cambios —captura de datos cambiados— para que la ventana de cambio se reduzca a minutos: la respuesta clásica para migrar Oracle a Aurora PostgreSQL sin corte extendido. La herramienta de conversión de esquemas maneja la mitad heterogénea, traduciendo esquemas y señalando las construcciones que necesitan atención humana.",
          "La decisión RDS frente a DynamoDB merece su propio marco porque recurre en todo el examen. Elige RDS cuando la carga necesita el modelo relacional: uniones complejas, SQL ad hoc, transacciones entre entidades y un esquema que el negocio ya entiende. Elige DynamoDB cuando el patrón de acceso es por clave a escala: formas de consulta conocidas, latencia de un dígito de milisegundos, esquema flexible y tráfico que exigiría refragmentar constantemente un motor relacional.",
          "Una última nota operativa: cifra la base y planifícalo temprano. Una instancia RDS existente sin cifrar no puede cambiarse en el sitio: el camino es instantánea, copiar la instantánea con cifrado activado, restaurar, una razón más para que las bases nuevas arranquen cifradas por defecto y sigan así."
        ],
        "heading": "Migración con mínima caída"
      }
    ],
    "overview": [
      "La selección de bases de datos es la prueba más pura del juicio arquitectónico del examen: una docena de motores gestionados, cada uno con una carga que domina y varias que apenas sobrevive. Las preguntas describen patrones de acceso —búsquedas por clave en milisegundos a escala planetaria, uniones de petabytes, recorridos de grafos— y la respuesta correcta es el motor construido para ese patrón.",
      "Esta lección cubre el núcleo relacional (RDS y Aurora), los motores especializados (DynamoDB, ElastiCache, Neptune, Redshift y el resto) y la migración con mínima caída. El marco de decisión es constante en todo: ajusta primero el modelo de datos y el patrón de acceso, y deja que el costo y las operaciones sigan."
    ]
  },
  "saa-caching-cdn": {
    "cheatSheet": [
      [
        "CloudFront",
        "CDN global que almacena en caché en ubicaciones perimetrales para entrega de baja latencia."
      ],
      [
        "Origin Access Control",
        "Permite a CloudFront servir contenido privado de S3 de forma segura."
      ],
      [
        "URL/cookies firmadas",
        "Tokens de acceso de duración limitada para contenido privado de CloudFront."
      ],
      [
        "CloudFront Functions",
        "Código perimetral ligero en la solicitud/respuesta del visitante."
      ],
      [
        "Lambda@Edge",
        "Lambda completo en más activadores perimetrales; más pesado que CF Functions."
      ],
      [
        "Global Accelerator",
        "IP anycast estáticas para TCP/UDP; enrutamiento al punto óptimo fuera de internet."
      ],
      [
        "Cache-aside",
        "La app consulta la caché, recurre a la base de datos y rellena si falla; ideal con muchas lecturas."
      ],
      [
        "ElastiCache Redis",
        "Estructuras ricas (conjuntos ordenados, pub/sub) con opciones de persistencia."
      ],
      [
        "ElastiCache Memcached",
        "Caché simple multihilo; sin replicación ni persistencia."
      ],
      [
        "Clases de precio",
        "Restringen las ubicaciones perimetrales de CloudFront para recortar costos con audiencias regionales."
      ]
    ],
    "examples": [
      {
        "code": "def get_product(pid):\n    key = f'product:{pid}'\n    cached = redis.get(key)\n    if cached:\n        return json.loads(cached)          # acierto de caché\n    row = db.query('SELECT * FROM products WHERE id=%s', (pid,))\n    redis.setex(key, 300, json.dumps(row))  # caché 5 min\n    return row",
        "explanation": "La aplicación consulta primero la caché y la rellena si falla. El TTL acota cuán obsoletos pueden estar los datos; las escrituras deben eliminar o actualizar la clave.",
        "title": "Cache-aside con ElastiCache"
      }
    ],
    "further_reading": [
      {
        "title": "Guía para desarrolladores de CloudFront — Introducción",
        "url": "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html"
      },
      {
        "title": "ElastiCache para Redis — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/WhatIs.html"
      },
      {
        "title": "Caché de API Gateway",
        "url": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-caching.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudFront es la red de entrega de contenido: una malla global de ubicaciones perimetrales que almacenan respuestas en caché cerca de los visitantes, para que un usuario en Sídney no espere a un origen en Virginia. Sirve activos estáticos por defecto y también acelera el contenido dinámico, y los orígenes privados de S3 se mantienen privados mediante Origin Access Control: la política del bucket concede acceso a la distribución de CloudFront, nunca al público.",
          "El contenido restringido usa URL firmadas o cookies firmadas: tokens de duración limitada, opcionalmente vinculados a una IP, que conceden acceso sin exponer el origen. Cuando los despliegues cambian el contenido, la invalidación purga la caché perimetral: eficaz pero medida y facturada, razón por la que los nombres de archivo versionados (app-v2.js en lugar de app.js) son el patrón más limpio: los nombres nuevos evitan la caché de forma natural, sin purga. La conmutación por error de origen añade resiliencia: un grupo de orígenes primario con uno secundario que toma el relevo cuando las comprobaciones de estado fallan.",
          "El cómputo perimetral se divide por peso. CloudFront Functions ejecuta JavaScript ligero en la solicitud y la respuesta del visitante: reescrituras de encabezados, redirecciones simples, comprobaciones de tokens. Lambda@Edge ejecuta funciones Lambda completas en más puntos de activación, incluida la solicitud y la respuesta de origen, para trabajo más pesado como flujos de autenticación y transformación de contenido. La distinción del examen es el alcance: simple y orientado al visitante significa CloudFront Functions; complejo o que toca el origen significa Lambda@Edge."
        ],
        "heading": "CloudFront como puerta de entrada"
      },
      {
        "body": [
          "CloudFront habla HTTP y HTTPS. Para todo lo demás —protocolos de juegos, VoIP, TCP y UDP personalizados— Global Accelerator proporciona dos direcciones IP anycast estáticas que enrutan a cada usuario al punto de conexión óptimo de AWS. Las IP estáticas resuelven problemas operativos reales: los firewalls de los clientes pueden incluirlas en listas de permitidos, el retraso de propagación DNS desaparece de la conmutación por error y los usuarios obtienen la red troncal de AWS en lugar de la internet pública desde el perímetro más cercano.",
          "El enrutamiento basado en latencia de Route 53 es el complemento en la capa DNS: cada usuario se resuelve a la región con la latencia medida más baja. La caché de API Gateway desempeña el mismo papel una capa más arriba, almacenando respuestas de API en la puerta de enlace para que las llamadas idénticas repetidas nunca lleguen al backend. El patrón es constante: identifica el trabajo repetido e interceptalo lo más cerca posible del solicitante.",
          "Las clases de precio son la palanca de costo de CloudFront: restringe la distribución a menos ubicaciones perimetrales —solo Norteamérica y Europa, por ejemplo— cuando la audiencia es regional y la huella global es gasto desperdiciado. El diseño de rendimiento y el diseño de costos son el mismo ejercicio aquí, razón por la que el examen coloca las preguntas de caché tanto en el dominio de rendimiento como en el de costos."
        ],
        "heading": "Cuando la CDN no basta"
      },
      {
        "body": [
          "Detrás del perímetro, las cachés de aplicación protegen la base de datos. Cache-aside es la estrategia predeterminada para cargas con muchas lecturas: la aplicación consulta la caché, recurre a la base de datos si falla y rellena la caché con el resultado: la página de catálogo que se lee mil veces por cada escritura. Write-through conviene a necesidades de coherencia con muchas escrituras, pero es más raro en los escenarios del examen. ElastiCache implementa ambas: Redis para estructuras de datos y persistencia, Memcached para velocidad simple multihilo.",
          "Cada caché introduce dos modos de fallo que el examen sondea. Datos obsoletos: los TTL deben reflejar cuán fresca debe ser la respuesta, y la invalidación debe ser una ruta diseñada, no una ocurrencia tardía. La estampida (thundering herd): cuando expira una clave popular, mil fallos simultáneos golpean la base de datos; se mitiga con TTL con jitter, expiraciones escalonadas, fusión de solicitudes o sirviendo datos ligeramente obsoletos mientras se actualiza en segundo plano.",
          "Dos detalles de costo se esconden en los diseños de caché. La transferencia de datos entre AZ se factura, así que los servicios habladores —niveles de aplicación martilleando un clúster de caché— deben estar en la misma AZ que su caché, o usar puntos de conexión zonales para mantener el tráfico local. Y DAX frente a ElastiCache es una cuestión de alcance: DAX es la caché dedicada de microsegundos de DynamoDB, mientras que ElastiCache sirve cualquier carga: elige al especialista cuando la base de datos es DynamoDB y al generalista en caso contrario."
        ],
        "heading": "La caché dentro de la arquitectura"
      }
    ],
    "overview": [
      "El rendimiento en AWS rara vez trata de instancias más grandes; trata de acercar los datos a la solicitud. Las cachés perimetrales absorben el tráfico global, las cachés en memoria absorben la carga de la base de datos, y cada capa que añades multiplica la capacidad de las capas que tiene debajo. El examen evalúa la caché como arquitectura: dónde se sitúa la caché, qué guarda y qué ocurre cuando falla.",
      "Esta lección cubre CloudFront y Global Accelerator en el perímetro, las estrategias de caché dentro de la arquitectura y los compromisos de costo y coherencia que introduce cada caché. Una caché es una decisión de rendimiento con una factura de corrección adjunta: la lección está en leer ambos lados."
    ]
  },
  "saa-compute-cost": {
    "cheatSheet": [
      [
        "On-Demand",
        "Sin compromiso; para cargas impredecibles, con picos o de corta vida."
      ],
      [
        "Spot",
        "Capacidad sobrante hasta ~90 % menos; para batch tolerante a interrupciones."
      ],
      [
        "Compute Savings Plan",
        "Compromete $/hora por 1–3 años; flexible entre familia, región, Fargate, Lambda."
      ],
      [
        "EC2 Instance Savings Plan",
        "Descuento más profundo bloqueado a una familia de instancias y una región."
      ],
      [
        "Compute Optimizer",
        "Recomendaciones de ajuste de tamaño con ML desde el historial de CloudWatch."
      ],
      [
        "Graviton",
        "Instancias ARM con precio-rendimiento materialmente mejor para cargas compatibles."
      ],
      [
        "Instance Scheduler",
        "Detiene recursos dev/test según un horario en lugar de 24/7."
      ],
      [
        "CUR",
        "Cost and Usage Report: detalle línea por línea para análisis profundo de costos."
      ],
      [
        "Facturación consolidada",
        "Una cuenta pagadora agrega descuentos por volumen entre cuentas."
      ],
      [
        "Dedicated Hosts",
        "Servidores físicos completos para licencias BYOL basadas en sockets."
      ]
    ],
    "examples": [
      {
        "code": "Carga                          Opción              Ahorro típico vs On-Demand\n-----------------------------  ------------------  --------------------------\nBase web estable 24/7          Savings Plan (1-3a) hasta ~72 %\nBatch que puede reiniciarse    Spot                hasta ~90 %\nPicos impredecibles            On-Demand           0 %\nServidor atado a licencia      Dedicated Host      (cumplimiento, no costo)",
        "explanation": "Cubre la base predecible con compromisos, ejecuta el trabajo interrumpible en Spot y deja los picos en On-Demand.",
        "title": "Mezclar opciones de compra"
      }
    ],
    "further_reading": [
      {
        "title": "Ciclo de vida de las instancias EC2",
        "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html"
      },
      {
        "title": "Guía para desarrolladores de AWS Lambda",
        "url": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
      },
      {
        "title": "Optimización de costos — Ajuste de tamaño",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/cost-optimization-laying-the-foundation/right-size.html"
      }
    ],
    "learn": [
      {
        "body": [
          "On-Demand es lo alto de la escala: sin compromiso, precio más alto, la elección correcta para cargas impredecibles, con picos o de corta vida: la startup cuyo tráfico no se puede prever compra aquí flexibilidad. Las instancias Spot son lo bajo: capacidad EC2 sobrante con descuentos de hasta alrededor del 90 %, recuperable con dos minutos de aviso, perfecta para trabajos batch tolerantes a fallos que se ejecutan de noche y toleran la interrupción. Los Spot Fleets mejoran las solicitudes únicas diversificando entre grupos de instancias y manteniendo la capacidad objetivo cuando cambian los precios.",
          "Las cargas estables se comprometen. Las Reserved Instances bloquean una configuración por uno o tres años con un descuento profundo; los Savings Plans comprometen en cambio un gasto en dólares por hora, razón por la que el examen los prefiere: un Compute Savings Plan se aplica entre familias de instancias, regiones, sistemas operativos, Fargate e incluso Lambda, cambiando un descuento algo menor por mucha más flexibilidad. Un EC2 Instance Savings Plan profundiza más pero sigue siendo estrecho: una familia, una región.",
          "El nivel web que funciona 24/7 durante dos años es el caso de compromiso de manual: un Compute Savings Plan para flexibilidad, o un EC2 Instance Savings Plan si la familia es segura. El tráfico impredecible se queda en On-Demand. El batch nocturno interrumpible va a Spot. Las preguntas de costos del examen son casi siempre este ejercicio de emparejamiento disfrazado."
        ],
        "heading": "La escala de precios"
      },
      {
        "body": [
          "La instancia más cara es la que no hace nada. Compute Optimizer aplica aprendizaje automático al historial de CloudWatch y recomienda tipos de instancia más pequeños, y el examen espera que recurras a él cada vez que una pregunta mencione flotas sobreaprovisionadas o infrautilizadas. La versión más silenciosa del mismo desperdicio es el mínimo de Auto Scaling sobreaprovisionado: la capacidad que nunca se reduce sigue facturando las 24 horas.",
          "La programación ataca la dimensión temporal. Un entorno de desarrollo usado ocho horas al día entre semana no tiene por qué ejecutarse las otras 128 horas: Instance Scheduler detiene e inicia recursos según un horario, y el escalado programado ajusta los mínimos de ASG para patrones conocidos. Los recursos inactivos que nadie recuerda se encuentran con Cost Explorer y Trusted Advisor, que señalan los volúmenes sin adjuntar y las instancias olvidadas que acumula cada cuenta.",
          "Graviton cambia las propias matemáticas de precio-rendimiento: instancias basadas en ARM que ofrecen un precio-rendimiento materialmente mejor —AWS cita hasta un 40 %— para cargas compatibles, que cada vez son la mayoría. Y Lambda invierte la comparación para API con picos: cuando el tráfico es intermitente, pagar por solicitud supera a pagar por hora una instancia que espera entre solicitudes. Fargate está en medio: contenedores de pago por uso sin gestión de servidores, más baratos que EC2 inactivo con baja utilización, más caros que EC2 bien empaquetado con utilización alta sostenida."
        ],
        "heading": "Ajuste de tamaño y programación"
      },
      {
        "body": [
          "Varias cuentas de AWS son una herramienta de gestión de costos, no solo de seguridad. Las cuentas separadas aíslan el gasto de cada equipo para la refacturación, permiten que las políticas de control de servicios vigilen las acciones caras y aun así se agregan bajo la facturación consolidada para que los descuentos por volumen se apliquen en toda la organización. El Cost and Usage Report aporta el detalle línea por línea —cada hora de cada recurso— que alimenta el análisis serio y la detección de anomalías.",
          "La tenencia dedicada tiene su propia forma de precios que conviene conocer. Las Dedicated Instances se ejecutan en hardware aislado facturado por instancia: la respuesta de cumplimiento ante vecinos ruidosos. Los Dedicated Hosts asignan servidores físicos completos, facturados por host, y existen para licencias basadas en sockets: trae tus propias licencias de Oracle o Windows Server y la visibilidad a nivel de host satisface a los auditores.",
          "El Free Tier merece un párrafo de advertencia porque el examen pone trampas ahí. El nivel cubre cantidades específicas de uso de servicios específicos, y nada más. Los recursos olvidados siguen facturando tras terminar el proyecto de prueba, y los servicios que el nivel no cubre, como las horas de puerta de enlace NAT y la transferencia de datos, facturan desde el primer byte. La trampa es suponer que «free tier» significa «cuenta gratuita»."
        ],
        "heading": "Estructura y visibilidad"
      }
    ],
    "overview": [
      "El cómputo suele ser la línea más grande de una factura de AWS, y el examen trata la optimización de costos como una disciplina de diseño, no como una ocurrencia contable tardía. La misma carga puede costar el triple o un tercio según tres decisiones: qué modelo de precios encaja con su forma, si está bien dimensionada y si solo se ejecuta cuando hace falta.",
      "Esta lección cubre la escala de precios de EC2, los instrumentos de compromiso, el ajuste de tamaño y la programación, y los compromisos de serverless. El modelo mental es simple: paga por flexibilidad donde la necesitas, comprométete donde estás seguro y nunca pagues por inactividad."
    ]
  },
  "saa-storage-cost": {
    "cheatSheet": [
      [
        "Política de ciclo de vida",
        "Automatiza transiciones de nivel y expiración por edad, prefijo o etiqueta."
      ],
      [
        "S3 Intelligent-Tiering",
        "Mueve objetos automáticamente según el acceso; para acceso desconocido o cambiante."
      ],
      [
        "Glacier Deep Archive",
        "Retención a largo plazo más barata; recuperación 12–48 h, mínimo 180 días."
      ],
      [
        "One Zone-IA",
        "IA más barato en una sola AZ; solo para datos reproducibles."
      ],
      [
        "Duraciones mínimas",
        "IA 30 días, Glacier Flexible 90, Deep Archive 180: eliminar antes factura el resto."
      ],
      [
        "Subidas multipart incompletas",
        "Facturadas hasta abortarlas; añade una regla de ciclo de vida para limpiarlas."
      ],
      [
        "S3 Storage Lens",
        "Visibilidad a escala de la organización del uso, la actividad y los impulsores de costo de S3."
      ],
      [
        "Precios de Athena",
        "Por TB escaneado; Parquet más particionamiento recorta la factura drásticamente."
      ],
      [
        "Transferencia de datos SALIENTE",
        "La salida a internet se factura; AWS a AWS en la misma región es generalmente gratuita."
      ],
      [
        "Etiquetas de asignación de costos",
        "Actívalas en Billing para dividir el gasto por equipo o proyecto en Cost Explorer."
      ]
    ],
    "examples": [
      {
        "code": "Patrón de acceso                  Clase\n--------------------------------  ----------------------------\nDesconocido / cambiante           S3 Intelligent-Tiering\nLectura mensual, ms necesario     S3 Standard-IA\nLectura anual, minutos OK         S3 Glacier Flexible Retrieval\nArchivo de cumplimiento, 12 h OK  S3 Glacier Deep Archive",
        "explanation": "Las clases más baratas cobran por recuperación y tienen duraciones mínimas de almacenamiento, así que ajusta la clase a la frecuencia y rapidez con que se leen los datos.",
        "title": "Comparar clases de almacenamiento para 10 TB"
      }
    ],
    "further_reading": [
      {
        "title": "Clases de almacenamiento de S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html"
      },
      {
        "title": "Consideraciones de transición del ciclo de vida de S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-transition-general-considerations.html"
      },
      {
        "title": "Guía para desarrolladores de AWS Backup",
        "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Las políticas de ciclo de vida de S3 automatizan la curva de temperatura: los registros recientes están en Standard, envejecen a Infrequent Access tras 30 días, luego a Glacier Flexible y por fin a Deep Archive para la cola de cumplimiento de siete años. Cada nivel cambia velocidad de recuperación por precio, y cada uno lleva una duración mínima de almacenamiento —30 días para IA, 90 para Glacier Flexible, 180 para Deep Archive— facturada a prorrata si eliminas antes. Pasar a Deep Archive datos que recuperarás la próxima semana no es ahorro; es una penalización con pasos extra.",
          "Elige el nivel por patrón de acceso, no solo por etiqueta de precio. S3 Intelligent-Tiering supervisa el acceso y mueve objetos automáticamente entre niveles frecuente e infrecuente: la respuesta cuando los patrones son desconocidos o cambiantes, por una pequeña tarifa de supervisión. Standard-IA frente a One Zone-IA es una cuestión de durabilidad: One Zone-IA es más barato porque almacena en una sola AZ, apto solo para datos reproducibles como medios transcodificados. Glacier Deep Archive, a aproximadamente un dólar por terabyte-mes, es la retención más barata para el conjunto de copias de auditoría anual, con recuperación de 12 a 48 horas que las auditorías anuales toleran con facilidad.",
          "Dos sutilezas atrapan a la gente. Los objetos pequeños en niveles Glacier incurren en tamaños mínimos facturables, así que archivar millones de archivos diminutos cuesta más de lo que sugieren los bytes: agrega primero. Y Object Lock en modo Compliance convierte la retención en un compromiso de costo: nadie puede eliminar objetos antes de tiempo, así que un periodo de retención demasiado largo factura completo sin escapatoria."
        ],
        "heading": "Clasificación en niveles como estrategia"
      },
      {
        "body": [
          "S3 cobra por solicitud además de por byte, y las cargas con muchas solicitudes pueden gastar más en GET y LIST que en almacenamiento. Las correcciones son arquitectónicas: menos objetos más grandes en lugar de millones de diminutos; reglas de ciclo de vida en lugar de transiciones impulsadas por la aplicación; CloudFront delante de objetos calientes para que el perímetro absorba las solicitudes repetidas. Una carga que hace diez millones de lecturas pequeñas al día es un problema de costo de solicitudes con disfraz de almacenamiento.",
          "Las subidas multipart incompletas son desperdicio puro: cada parte subida hasta ahora se factura hasta que la subida se completa o se aborta. La respuesta del examen es una regla de ciclo de vida que aborta las subidas incompletas tras N días: configúrala en cada bucket que reciba subidas grandes. La replicación duplica la factura de almacenamiento más las tarifas de transferencia entre regiones, así que replica selectivamente con filtros por prefijo o etiqueta en lugar de buckets enteros.",
          "La transferencia de datos tiene su propia geografía. La transferencia hacia AWS es gratuita; la transferencia de salida a internet se factura; la transferencia entre AZ se factura; las transferencias en la misma región entre servicios de AWS —EC2 a S3 en la misma región, por ejemplo— son generalmente gratuitas. CloudFront reduce la factura de salida de dos maneras: el contenido en caché se sirve desde el perímetro y las clases de precio recortan la huella perimetral para audiencias regionales. Las instantáneas de EBS facturan incrementalmente por gigabyte-mes de bloques cambiados, razón por la que las políticas de retención de instantáneas importan tanto como sus calendarios."
        ],
        "heading": "Los medidores ocultos: solicitudes y transferencia"
      },
      {
        "body": [
          "Athena factura por terabyte escaneado, lo que convierte el formato de datos en una decisión de costo. Particionar por fecha permite a las consultas saltar prefijos enteros; los formatos columnares como Parquet permiten leer solo las columnas necesarias; la compresión reduce todo. La misma consulta sobre CSV puede costar órdenes de magnitud más que sobre Parquet particionado: la pregunta de costos del lago de datos del examen siempre se responde con formato y particionamiento, nunca con un presupuesto mayor.",
          "El ajuste de tamaño de EBS sigue el mismo bucle de «medir, luego ajustar» que el cómputo: CloudWatch revela los IOPS y el rendimiento reales, gp3 te permite ajustar los IOPS y el rendimiento aprovisionados independientemente del tamaño del volumen, y los IOPS aprovisionados sin usar en volúmenes io son dinero a cambio de nada. Reducir es seguro cuando las métricas lo respaldan; el desperdicio está en los volúmenes que nadie midió.",
          "La visibilidad cierra el bucle. S3 Storage Lens da una visión a escala de la organización del uso, los patrones de acceso y los impulsores de costo en cada bucket: la herramienta para encontrar anomalías. Las etiquetas de asignación de costos, activadas en la consola Billing, permiten a Cost Explorer desglosar el gasto por equipo o proyecto para refacturación. Y antes de construir nada, la AWS Pricing Calculator modela el costo de la arquitectura para que la estimación exista antes que la factura."
        ],
        "heading": "Economía de formatos y consultas"
      }
    ],
    "overview": [
      "Las facturas de almacenamiento se esconden en los detalles: el nivel en el que está un objeto, las solicitudes contra él, las transferencias que lo mueven y las consultas que lo escanean. S3 es barato por gigabyte y caro por error: las preguntas de costos del examen sondean exactamente los errores: objetos en el nivel equivocado, patrones de solicitud habladores, subidas multipart olvidadas y consultas de Athena escaneando terabytes de CSV.",
      "Esta lección cubre la clasificación en niveles impulsada por el ciclo de vida, los medidores ocultos de solicitudes y transferencia, y la economía de los formatos de datos. La disciplina es pensar en ciclo de vida: los datos tienen una temperatura, y cada temperatura tiene un precio."
    ]
  }
};
