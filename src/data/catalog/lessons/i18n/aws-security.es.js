// Traducción es (español neutro, registro « tú ») de las lecciones
// AWS Security – Specialty (5/10: awss-threat-detect …
// awss-monitor-analyze en orden de lecciones, añadidas el
// 2026-12-22; awss-network-security … awss-governance quedan) —
// fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../aws-security.js — la prueba de
// paridad src/i18n/lessonI18n.test.js lo verifica. Los comandos, el
// código y las siglas quedan en inglés; los comentarios y etiquetas
// se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "awss-threat-detect": {
    "cheatSheet": [
      [
        "GuardDuty",
        "Detección de amenazas con aprendizaje automático sin agentes sobre CloudTrail, VPC Flow Logs, registros DNS; regional, habilítalo en todas partes vía administrador delegado."
      ],
      [
        "Planes de protección",
        "S3, malware EBS, RDS, Lambda, EKS: habilitados y facturados por separado de la detección fundamental."
      ],
      [
        "Hallazgo IAM de gravedad alta",
        "Trátalo como credenciales comprometidas hasta demostrar lo contrario."
      ],
      [
        "Contención",
        "Aísla vía grupo de seguridad que deniega todo, instantánea para forense: nunca elimines primero."
      ],
      [
        "Security Hub",
        "Agrega hallazgos en ASFF; ejecuta comprobaciones del benchmark CIS; no detecta nada por sí mismo."
      ],
      [
        "Hallazgo vs. perspectiva",
        "Un hallazgo es un evento de detección; una perspectiva agrupa hallazgos relacionados en un patrón."
      ],
      [
        "Macie",
        "Descubrimiento y clasificación con aprendizaje automático de PII/PHI en S3; los hallazgos fluyen a Security Hub."
      ],
      [
        "Detective",
        "Grafos visuales de entidades y líneas de tiempo que vinculan hallazgos con usuarios, roles, IP en el tiempo."
      ],
      [
        "Administrador delegado",
        "Gestión central de GuardDuty/Security Hub/Macie sin usar la cuenta de gestión a diario."
      ],
      [
        "ASFF",
        "AWS Security Finding Format: gravedad, recursos, remediación normalizados entre productos."
      ]
    ],
    "examples": [
      {
        "code": "Tipo:       UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration.OutsideAWS\nGravedad:   High\nRecurso:    role/web-ec2-role, instancia i-0abc123\nDetalle:    las credenciales emitidas para esta instancia se usaron desde 203.0.113.50\nAcción:     revocar sesiones del rol, rotar, investigar la instancia (¿SSRF?)",
        "explanation": "Las credenciales de rol de instancia usadas desde fuera de AWS suelen significar que fueron robadas, a menudo vía SSRF al servicio de metadatos. IMDSv2 hace eso mucho más difícil.",
        "title": "Leer un hallazgo de GuardDuty"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de GuardDuty — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html"
      },
      {
        "title": "Guía del usuario de Security Hub — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html"
      },
      {
        "title": "Guía del usuario de Macie — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/macie/latest/userguide/what-is-macie.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Amazon GuardDuty es un servicio de detección de amenazas que nunca instala nada en tus cargas de trabajo. Analiza fuentes de registros que AWS ya recopila —eventos de gestión de CloudTrail, VPC Flow Logs y registros de consultas DNS— con aprendizaje automático e inteligencia de amenazas, buscando signos de compromiso: una instancia EC2 hablando con un dominio de comando y control conocido, llamadas API desde una geografía inusual, un usuario exfiltrando datos a un bucket S3 desconocido.",
          "GuardDuty es regional. Habilitarlo en us-east-1 no protege nada en eu-west-1. El examen probará esto sin descanso: la respuesta correcta multicuenta y multirregión es siempre habilitar GuardDuty en cada región mediante AWS Organizations con una cuenta de administrador delegado, lo que da un solo panel sin que nadie inicie sesión en cincuenta consolas.",
          "Más allá de las fuentes fundamentales, GuardDuty ofrece planes de protección habilitados por separado que cuestan extra por su volumen de datos: protección S3 para eventos de datos a nivel de objeto, protección contra malware EBS, protección RDS, protección Lambda y protección EKS que cubre registros de auditoría y monitoreo en tiempo de ejecución. Los hallazgos llevan una gravedad: alta significa actuar ahora, y un hallazgo IAM de gravedad alta (llamadas API anómalas, uso inusual de credenciales) debe tratarse como credenciales comprometidas hasta demostrar lo contrario.",
          "La contención recomendada para una instancia EC2 comprometida es instructiva sobre la respuesta a incidentes nativa de AWS: aísla la instancia cambiando su grupo de seguridad por uno que deniegue todo el tráfico, luego toma instantáneas para el análisis forense. No la elimines primero: la eliminación destruye la evidencia que necesitas para responder qué tocó el atacante."
        ],
        "heading": "GuardDuty: detección sin agentes"
      },
      {
        "body": [
          "Si GuardDuty es el sensor, AWS Security Hub es el tablero. Agrega hallazgos de GuardDuty, Inspector, Macie, IAM Access Analyzer y productos asociados en el AWS Security Finding Format —ASFF—, un esquema normalizado con campos estándar de gravedad, recurso y remediación. La normalización es el punto: la automatización y los SIEM pueden analizar cualquier hallazgo uniformemente en vez de aprender el dialecto de cada producto.",
          "Security Hub también ejecuta comprobaciones de seguridad automatizadas contra estándares como el CIS AWS Foundations Benchmark, así que sirve además como herramienta de postura: no solo «qué ocurrió» sino «qué está mal configurado». Sus perspectivas (insights) agrupan hallazgos relacionados en patrones —cada hallazgo vinculado a una instancia, por ejemplo—, que es como priorizas durante un incidente en vez de ahogarte en cincuenta pestañas.",
          "Conoce la distinción de vocabulario de memoria: un hallazgo (finding) es un evento de detección único; una perspectiva (insight) es una colección agrupada de hallazgos que coinciden con un patrón. Security Hub no detecta nada por sí mismo: agrega, normaliza y prioriza."
        ],
        "heading": "Security Hub: una consola, un formato"
      },
      {
        "body": [
          "Amazon Macie responde una pregunta distinta: ¿qué datos sensibles tenemos realmente? Usa aprendizaje automático para descubrir y clasificar PII, PHI y otros tipos de datos sensibles en buckets S3: números de identificación nacional sin cifrar en un bucket de registros, por ejemplo. El patrón de remediación es siempre los mismos dos movimientos: corregir la exposición (habilitar cifrado predeterminado, restringir el acceso con políticas de bucket y Block Public Access), luego proteger la clase de datos en adelante. Macie también alimenta hallazgos a Security Hub para monitoreo continuo a medida que llegan objetos nuevos.",
          "Amazon Detective es la herramienta de investigación. Donde GuardDuty dice «esta instancia habló con un dominio malicioso», Detective construye un grafo visual de entidades —las direcciones IP, usuarios y roles que interactuaron en el tiempo— para que un analista pueda responder «qué más tocó este actor» sin correlacionar registros manualmente. Acorta las investigaciones de horas de consultas Athena a clics.",
          "Juntos, los cuatro forman la historia de detección que el examen espera que cuentes: GuardDuty encuentra, Security Hub consolida, Macie vigila los datos, Detective reconstruye el ataque. Cualquier pregunta sobre centralizar la detección de amenazas en muchas cuentas se resuelve con Organizations más administración delegada: el patrón de gestión, no una consola más grande."
        ],
        "heading": "Macie y Detective: datos e investigación"
      }
    ],
    "overview": [
      "La detección de amenazas en AWS no es un servicio sino un sistema en capas: algo que encuentra las amenazas, algo que recopila los hallazgos, algo que protege los datos que esas amenazas atacan, y algo que reconstruye la historia después. En SCS-C03, esos papeles los juegan GuardDuty, Security Hub, Macie y Detective, y el examen espera que sepas exactamente cuál responde qué pregunta.",
      "Esta lección cubre la capa de detección de extremo a extremo: cómo GuardDuty encuentra compromisos sin agentes, cómo Security Hub normaliza y prioriza todo en una consola, cómo Macie clasifica los datos sensibles que vale la pena robar, y cómo Detective convierte hallazgos dispersos en una línea de tiempo de investigación. (SCS-C03 Dominio 1: Detección.)"
    ]
  },
  "awss-logging": {
    "cheatSheet": [
      [
        "Eventos de gestión vs. datos",
        "Llamadas API del plano de control (gratis, predeterminadas) vs. llamadas del plano de datos como acceso a objetos S3 (facturadas por evento, habilita selectivamente)."
      ],
      [
        "Trail de organización",
        "Registra todas las regiones y cuentas miembro a un bucket central; cubre regiones futuras automáticamente."
      ],
      [
        "Cuenta de archivo de registros",
        "Cuenta dedicada y bloqueada para registros con MFA Delete: separación de funciones contra manipulación."
      ],
      [
        "Validación de archivos de registro",
        "Archivos resumen con hashes que prueban que los registros entregados no se modificaron."
      ],
      [
        "CloudTrail Lake",
        "Almacenamiento de eventos gestionado, inmutable, consultable con SQL hasta 7 años; Athena es la alternativa hazlo tú mismo en S3."
      ],
      [
        "Filtro de métricas + alarma",
        "Extrae métricas de patrones de registro, luego alarma sobre ellas: el patrón de detección de uso de root."
      ],
      [
        "Retención de registros predeterminada",
        "Los grupos de registros de CloudWatch guardan registros para siempre a menos que fijes un período de retención."
      ],
      [
        "VPC Flow Logs",
        "Solo metadatos (IP, puertos, bytes, acción): sin cargas útiles de paquetes; archiva en S3 para análisis con Athena."
      ],
      [
        "CloudTrail Insights",
        "Detección estadística de anomalías en actividad API, no coincidencia de firmas."
      ],
      [
        "Object Lock modo cumplimiento",
        "Almacenamiento WORM para registros: no eliminable hasta que caduque la retención, ni por root."
      ]
    ],
    "examples": [
      {
        "code": "aws cloudtrail create-trail --name org-trail \\\n  --s3-bucket-name org-cloudtrail-logs \\\n  --is-organization-trail --is-multi-region-trail \\\n  --enable-log-file-validation \\\n  --kms-key-id alias/cloudtrail\naws cloudtrail start-logging --name org-trail",
        "explanation": "Un trail cubre cada cuenta y región; la validación de archivos de registro detecta la manipulación. Mantén el bucket en una cuenta separada de archivo de registros con Object Lock.",
        "title": "Trail de organización a un bucket bloqueado"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de CloudTrail",
        "url": "https://docs.aws.amazon.com/cloudtrail/latest/userguide/cloudtrail-user-guide.html"
      },
      {
        "title": "CloudWatch Logs — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html"
      },
      {
        "title": "CloudWatch — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudTrail registra la actividad API en tu cuenta: quién llamó qué, desde dónde y cuándo. Los eventos de gestión cubren llamadas del plano de control (lanzar instancias, cambiar políticas) y se registran por defecto sin cargo extra. Los eventos de datos cubren llamadas del plano de datos —acceso a nivel de objeto S3, invocaciones Lambda— y se facturan por evento, por eso el examen espera que los habilites selectivamente en recursos sensibles en vez de en todas partes.",
          "Un trail que cubre una región es un trail con puntos ciegos. La arquitectura correcta es un trail de organización, creado en la cuenta de gestión, que registra todas las regiones para cada cuenta miembro y entrega a un bucket S3 central. Las regiones futuras se incluyen automáticamente, lo que cierra la brecha que un atacante explotaría operando donde el registro nunca se habilitó.",
          "Los registros deben ser evidentes ante manipulación. Guárdalos en una cuenta dedicada de archivo de registros —no las cuentas de cargas de trabajo— con acceso de escritura restringido y MFA Delete, para que un administrador comprometido no pueda borrar su propio rastro. Habilita la validación de archivos de registro, que escribe archivos resumen con hashes que prueban que los registros entregados no se modificaron después. Y para análisis en meses de historia, CloudTrail Lake ofrece almacenamiento gestionado, inmutable y consultable con SQL con hasta siete años de retención; Athena contra el bucket S3 crudo es la alternativa flexible de hazlo tú mismo."
        ],
        "heading": "CloudTrail: el plano de control en registro"
      },
      {
        "body": [
          "CloudWatch Logs recopila los registros; el valor de seguridad viene de lo que extraes de ellos. Un filtro de métricas vigila un grupo de registros buscando un patrón —digamos, la cadena «AccessDenied» o fallos de inicio de sesión en consola— y publica una métrica numérica cada vez que coincide. Una alarma de CloudWatch evalúa luego esa métrica: más de cinco inicios de consola fallidos en diez minutos, avisa al equipo de seguridad. La alarma canónica de uso de root del examen es exactamente este patrón: trail de organización, filtro de métricas para llamadas API de root, alarma a SNS.",
          "Dos valores predeterminados merecen atención. Los grupos de registros de CloudWatch retienen registros indefinidamente («Never Expire») a menos que fijes un período de retención: gratis solo en el sentido de que nadie lo configuró, y caro en almacenamiento y en delimitación de incidentes. Fija la retención deliberadamente. Y las alarmas no son solo notificaciones: pueden invocar acciones EC2 (reiniciar, detener, terminar, recuperar una instancia deteriorada), políticas de Auto Scaling o reglas de EventBridge, lo que las convierte en el puente del monitoreo a la respuesta automatizada.",
          "Para automatización orientada a eventos, EventBridge es el sucesor evolucionado de CloudWatch Events: el mismo concepto de bus de eventos con integraciones SaaS, registro de esquemas y archivos. Los hallazgos de GuardDuty, cambios de cumplimiento de Config y cambios de estado de alarma fluyen todos por EventBridge a Lambda o runbooks de Systems Manager Automation, que es como la detección se convierte en respuesta en segundos."
        ],
        "heading": "CloudWatch: del texto de registro a las alarmas"
      },
      {
        "body": [
          "Los VPC Flow Logs registran metadatos de red: IP de origen y destino, puertos, protocolo, bytes y si el tráfico fue aceptado o rechazado. No contienen cargas útiles de paquetes; muestran quién habló con quién, nunca qué se dijo. Para análisis a largo plazo, envíalos a S3 en vez de CloudWatch Logs: S3 es mucho más barato para almacenamiento de alto volumen y larga retención y se consulta directamente con Athena.",
          "El diseño del archivo lo une todo. Siete años de CloudTrail para auditoría cuestan menos como trail de organización a S3 con políticas de ciclo de vida que transicionan registros antiguos a Glacier y Deep Archive: la retención de cumplimiento no necesita almacenamiento caliente y consultable. Para prueba de manipulación más allá de la validación por resumen, S3 Object Lock en modo de cumplimiento hace el bucket de registros WORM: ni siquiera el usuario root puede eliminar objetos hasta que caduque la retención.",
          "Otro favorito del examen: CloudTrail Insights detecta actividad API inusual —picos de volumen de llamadas, patrones anómalos— estadísticamente en vez de por firma. No encontrará malware ni buckets abiertos; encuentra comportamiento que se desvía, que suele ser la primera señal de que las credenciales se están usando mal."
        ],
        "heading": "Visibilidad de red y el archivo inmutable"
      }
    ],
    "overview": [
      "No puedes asegurar lo que no puedes ver, y en AWS, la visibilidad es una decisión de diseño. CloudTrail, CloudWatch Logs y VPC Flow Logs registran cada uno una porción distinta de la realidad —actividad API, registros de aplicaciones y sistema, metadatos de red— y el trabajo del arquitecto de seguridad es asegurarse de que cada porción se recopile, sea evidente ante manipulación, esté centralizada y sea consultable cuando un incidente lo exija.",
      "Esta lección cubre los fundamentos de registro sobre los que el examen construye todo: eventos de gestión vs. de datos, trails de organización, validación de archivos de registro, CloudTrail Lake y Athena para análisis, filtros de métricas y alarmas de CloudWatch, y el archivo de registros inmutable que hace confiable todo el edificio. (SCS-C03 Dominio 1: Detección.)"
    ]
  },
  "awss-iam-foundations": {
    "cheatSheet": [
      [
        "Denegación explícita",
        "Siempre gana en la evaluación de políticas, sobre todo tipo de permiso."
      ],
      [
        "Política de identidad vs. recurso",
        "Las políticas de identidad se adjuntan a usuarios/grupos/roles; las de recurso se adjuntan a buckets S3, claves KMS, etc."
      ],
      [
        "Roles sobre claves",
        "Credenciales temporales de rotación automática vía servicio de metadatos: sin secretos de larga duración que robar."
      ],
      [
        "Perfil de instancia",
        "Pasa un rol IAM a una instancia EC2."
      ],
      [
        "Condición MFA",
        "aws:MultiFactorAuthPresent en una política de confianza controla asumir roles privilegiados."
      ],
      [
        "Usuario root",
        "Sin límite por políticas IAM; una SCP puede limitarlo en una cuenta miembro (no la de gestión). Bloquéalo con MFA, nunca lo uses a diario, alarma ante cualquier uso."
      ],
      [
        "Informe de credenciales",
        "Edad de claves/contraseñas, estado MFA, último uso: encuentra rápido credenciales obsoletas."
      ],
      [
        "Simulador de políticas",
        "Prueba resultados permitir/denegar antes de desplegar cambios de política."
      ],
      [
        "Access Analyzer",
        "Encuentra permisos sin usar; genera políticas desde actividad real de CloudTrail."
      ],
      [
        "Action / Resource / Condition",
        "Elementos de política: qué API, dónde aplica, bajo qué restricciones."
      ]
    ],
    "examples": [
      {
        "code": "1. ¿Denegación explícita en algún lugar (SCP, RCP, límite, identidad, recurso)? -> DENEGADO\n2. ¿Las SCP / RCP lo permiten?                        no -> DENEGADO\n3. ¿La política de recurso lo permite?                 sí -> PERMITIDO (misma cuenta)\n4. ¿El límite de permisos lo permite?                  no -> DENEGADO\n5. ¿La política de sesión lo permite?                  no -> DENEGADO\n6. ¿La política de identidad lo permite?               sí -> PERMITIDO, si no denegación implícita",
        "explanation": "Una denegación explícita siempre gana; todo lo demás debe permitirse en cada capa que aplique. Este orden explica la mayoría de los enigmas de «¿por qué se deniega esto?».",
        "title": "Cómo evalúa AWS una solicitud"
      }
    ],
    "further_reading": [
      {
        "title": "Guía del usuario de IAM — Introducción",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
      },
      {
        "title": "Autenticación multifactor de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
      },
      {
        "title": "Políticas de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada llamada API pasa por la evaluación de políticas IAM, y el orden es fijo: empieza con una denegación implícita, luego busca un permiso explícito, luego deja que cualquier denegación explícita anule todo. La frase a memorizar es que una denegación explícita siempre gana. Gana sobre permisos en políticas de identidad, políticas de recurso, SCP y límites de permisos por igual, por eso las barreras basadas en denegación son la forma confiable de trazar líneas que nadie puede cruzar.",
          "Dos tipos de política se adjuntan a dos tipos de cosas. Las políticas basadas en identidad se adjuntan a usuarios, grupos y roles y describen qué puede hacer esa identidad. Las políticas basadas en recursos se adjuntan a recursos —buckets S3, claves KMS, funciones Lambda— y describen quién puede actuar sobre ese recurso. El acceso entre cuentas típicamente necesita que ambos lados estén de acuerdo: la política de identidad permite la acción, y la política de recurso confía en el principal externo.",
          "Dentro de una política, los elementos tienen trabajos distintos. Action nombra las llamadas API, Resource delimita dónde aplican, Condition restringe cuándo, y Effect permite o deniega. Una política que permite s3:GetObject sobre arn:aws:s3:::data/* permite leer objetos dentro del bucket pero no listar el bucket mismo: los ARN de S3 distinguen permisos a nivel de bucket de los de nivel de objeto, y el examen te atrapará si los confundes."
        ],
        "heading": "Cómo se decide la autorización"
      },
      {
        "body": [
          "Las aplicaciones que corren en EC2 —o Lambda, ECS o cualquier otro lugar— deben usar roles IAM, nunca claves de acceso incrustadas. Un rol entrega credenciales temporales mediante el servicio de metadatos de instancia que rotan automáticamente; no hay secreto que filtrar, commitear a un repositorio u olvidar rotar. Un perfil de instancia es simplemente el contenedor que pasa un rol a una instancia EC2. Cuando una persona necesita acceso elevado por dos horas, aplica el mismo principio: asume un rol y deja que las credenciales caduquen, en vez de ampliar un permiso permanente.",
          "MFA protege contra el robo de credenciales: una contraseña robada sola ya no basta. Exígela para acceso a consola y especialmente para asumir roles privilegiados: una condición de política de confianza sobre aws:MultiFactorAuthPresent hace de MFA una puerta antes de que empiece cualquier sesión. Y el usuario root merece trato especial: ninguna política IAM puede limitarlo, pero una SCP sí: en una cuenta miembro, una SCP restringe incluso al usuario root; solo el root de la cuenta de gestión queda fuera de las SCP. Así que bloquea root con MFA, nunca lo uses para trabajo diario, y alarma ante cualquier actividad API de root. El uso de root debería ser tan raro que cada ocurrencia valga un aviso.",
          "La higiene es una práctica, no un proyecto. El informe de credenciales IAM muestra edad de contraseñas y claves, estado MFA y marcas de último uso de cada usuario: la forma más rápida de encontrar claves obsoletas y cuentas sin MFA. IAM Access Analyzer va más lejos, identificando permisos sin usar y generando políticas desde la actividad real de CloudTrail para que puedas ajustar hacia el privilegio mínimo basado en comportamiento observado en vez de conjeturas. Y antes de desplegar cualquier cambio de política, pásalo por el simulador de políticas IAM: responde «¿esto permitiría o denegaría esa acción?» sin tocar producción."
        ],
        "heading": "Roles, no claves; MFA, no esperanza"
      },
      {
        "body": [
          "El privilegio mínimo suele alcanzarse recortando, no con primeros borradores perfectos. IAM Access Analyzer informa recursos compartidos fuera de tu cuenta u organización y puede generar una política basada en las acciones que un rol realmente usó en CloudTrail. La información de último acceso de la consola IAM muestra servicios que un usuario o rol no ha tocado en meses, candidatos a eliminación.",
          "La higiene de credenciales importa tanto como las políticas. Usa el informe de credenciales para encontrar claves de acceso de más de 90 días, claves nunca usadas y usuarios sin MFA. Reemplaza usuarios IAM humanos con IAM Identity Center e inicio federado, reemplaza claves de aplicación con roles, y mantén el usuario root bloqueado con MFA de hardware y sin claves de acceso."
        ],
        "heading": "Encontrar y eliminar permisos excesivos"
      }
    ],
    "overview": [
      "La identidad es la principal frontera de seguridad en AWS. No hay cortafuegos corporativo que importe más que la pregunta de quién —o qué— puede llamar qué API sobre qué recurso. Cada historia de brecha en la nube se resuelve eventualmente en una pregunta de identidad: una clave que no debería haber existido, una política más amplia de lo que el trabajo requería, un rol asumido desde donde nunca debería haberlo sido.",
      "Esta lección construye el modelo mental de IAM que el examen de especialidad supone que ya tienes: orden de evaluación de políticas, roles vs. claves de larga duración, políticas de identidad vs. de recurso, MFA, y las prácticas de higiene —informes de credenciales, simulación de políticas, privilegio mínimo— que mantienen limpio el plano de identidad. (SCS-C03 Dominio 4: Gestión de identidades y accesos.)"
    ]
  },
  "awss-incident-response": {
    "cheatSheet": [
      [
        "Orden de respuesta",
        "Detectar y delimitar, contener, recopilar forense, erradicar, recuperar, lecciones aprendidas."
      ],
      [
        "Contención",
        "Cambia a un grupo de seguridad que deniega todo; aísla antes de erradicar."
      ],
      [
        "Instantáneas forenses",
        "Instantáneas EBS copiadas a una cuenta forense dedicada; nunca analices en la cuenta comprometida."
      ],
      [
        "Revocación de sesiones",
        "Denegación sobre aws:TokenIssueTime: eliminar claves solo no mata sesiones vivas."
      ],
      [
        "Respuesta automatizada",
        "EventBridge sobre hallazgos de GuardDuty dispara runbooks Lambda o SSM Automation."
      ],
      [
        "Detective",
        "Líneas de tiempo preconstruidas de actividad de IP, usuario y rol: responde «qué más tocaron»."
      ],
      [
        "Día de juego",
        "Incidente simulado que ensaya detección, runbooks y coordinación del equipo."
      ],
      [
        "Automatización de privilegio mínimo",
        "Delimita roles Lambda/SSM de respuesta exactamente a las acciones del playbook."
      ],
      [
        "AWS Artifact",
        "Informes de cumplimiento bajo demanda (SOC 2, ISO) para evidencia de notificación de brecha."
      ],
      [
        "Sin servicio forense gestionado",
        "El patrón es instantáneas más análisis Inspector/Detective en una cuenta aislada."
      ]
    ],
    "examples": [
      {
        "code": "aws ec2 modify-instance-attribute --instance-id i-0abc123 \\\n  --groups sg-isolation                      # sin reglas de entrada/salida\naws ec2 create-snapshot --volume-id vol-0def456 \\\n  --description 'IR-2026-07 evidence'\naws autoscaling detach-instances --instance-ids i-0abc123 \\\n  --auto-scaling-group-name web-asg --should-decrement-desired-capacity",
        "explanation": "Cambia a un grupo de seguridad de aislamiento, instantánea de los volúmenes para forense y desvincula del ASG para que no se termine. Las conexiones rastreadas existentes pueden persistir, así que añade una denegación NACL si hace falta.",
        "title": "Aislar una instancia EC2 comprometida"
      }
    ],
    "further_reading": [
      {
        "title": "Guía de respuesta a incidentes de seguridad de AWS",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-security-incident-response-guide/welcome.html"
      },
      {
        "title": "Hallazgos de GuardDuty",
        "url": "https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings.html"
      },
      {
        "title": "Estándares de seguridad de Security Hub",
        "url": "https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-standards.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Para una instancia EC2 comprometida, la secuencia es: detectar y delimitar, contener, recopilar evidencia forense, erradicar, recuperar, luego lecciones aprendidas. El orden soporta la carga. La contención —aislar la instancia reemplazando su grupo de seguridad por uno que deniega todo— detiene el movimiento lateral y la exfiltración. La recopilación forense —instantáneas EBS tomadas antes de cualquier remediación— preserva la evidencia que te dice qué hizo el atacante. Erradicar primero destruye ambas.",
          "Las imágenes forenses pertenecen a una cuenta forense dedicada, no a la comprometida. Crea instantáneas EBS, compártelas o cópialas a la cuenta aislada y restringe el acceso: las instantáneas son de un punto en el tiempo e inmutables, y la separación mantiene la cadena de custodia. Vigila las técnicas del atacante en el proceso: los playbooks de ransomware incluyen específicamente comprobar volúmenes cifrados e instantáneas o AMI desconocidas compartidas desde otras cuentas, porque los atacantes plantan sus propias imágenes.",
          "Las credenciales comprometidas necesitan más que un cambio de contraseña. Eliminar las claves de acceso de un usuario IAM no invalida los tokens de sesión temporales ya emitidos: la sesión existente del atacante sigue funcionando. La eliminación confiable es una política en línea con denegación explícita claveada en aws:TokenIssueTime, que invalida cada sesión emitida antes de un momento elegido, o eliminar y desactivar el usuario y las claves juntos. Trata los hallazgos IAM de GuardDuty de gravedad alta como compromiso de credenciales hasta demostrar lo contrario, y rota todo lo que la identidad comprometida podía alcanzar: para una función Lambda, eso significa los secretos alcanzables de su rol de ejecución, variables de entorno y el propio código si fue alterado."
        ],
        "heading": "El orden de operaciones"
      },
      {
        "body": [
          "De la detección a la contención debería medirse en segundos, lo que significa automatización. Las reglas de EventBridge que coinciden con hallazgos de GuardDuty pueden disparar funciones Lambda o runbooks de Systems Manager Automation —aislar la instancia, instantánea de volúmenes, revocar sesiones— sin esperar a que una persona termine de leer la alerta. Durante un incidente multicuenta, las perspectivas de Security Hub agrupan hallazgos relacionados para que los respondedores trabajen una cola priorizada en vez de decenas de consolas.",
          "Amazon Detective comprime la investigación misma: precorrelaciona hallazgos de GuardDuty en líneas de tiempo de actividad de IP, usuario y rol entre cuentas, para que los analistas pivoten de un hallazgo al radio de impacto completo en clics en vez de horas de correlación manual de registros.",
          "Nada de esto importa si el equipo nunca lo ha ejecutado. Un día de juego (game day) —un incidente simulado que ejercita detección, runbooks y coordinación— es como descubres que al rol de automatización le falta un permiso o que nadie conoce el procedimiento de emergencia de la cuenta forense a las 2 a. m. El examen espera preparación sobre improvisación, y espera que la propia automatización siga el privilegio mínimo: un rol de remediación demasiado permisivo es a la vez una ruta de ataque y una caída esperando ocurrir. Delimita los roles de respuesta Lambda y SSM exactamente a las acciones que necesita el playbook.",
          "Después de que se asiente el polvo, AWS Artifact ofrece los informes de cumplimiento —SOC 2, ISO 27001— que reguladores y clientes exigirán como evidencia de notificación de brecha. Ten acceso a ellos antes de necesitarlos; «todavía estamos reuniendo nuestros informes de auditoría» no es una frase que quieras decir durante un incidente."
        ],
        "heading": "Automatiza la respuesta, ensaya al equipo"
      },
      {
        "body": [
          "La mayor parte de la respuesta a incidentes ocurre antes del incidente. Configura una cuenta dedicada de herramientas de seguridad con roles entre cuentas que los respondedores puedan asumir, con permisos acordados de antemano. Precrea un grupo de seguridad de aislamiento sin reglas en cada VPC, habilita CloudTrail en toda la organización, GuardDuty y Security Hub en cada región, y guarda registros en una cuenta de archivo separada.",
          "Escribe y prueba playbooks para los casos probables: claves de acceso expuestas, una instancia EC2 comprometida, un bucket S3 público y actividad root sospechosa. Ejecuta días de juego en una cuenta sandbox para que los respondedores practiquen tomar instantáneas, aislar instancias y revocar sesiones. La propia guía de respuesta a incidentes de AWS recomienda exactamente esta preparación, porque un equipo aprendiendo la consola durante un incidente pierde horas."
        ],
        "heading": "Prepararse antes de un incidente"
      }
    ],
    "overview": [
      "La respuesta a incidentes en AWS recompensa la preparación y castiga la improvisación. La plataforma te da una palanca extraordinaria —instantáneas en segundos, automatización que aísla equipos más rápido que cualquier persona, registros centralizados por arquitectura— pero solo si los runbooks, roles y cuentas forenses existen antes de que se dispare la alerta. El examen prueba si tomarías los bloques correctos en el orden correcto.",
      "Esta lección cubre el playbook de respuesta de AWS: el orden correcto de operaciones, preservación forense con instantáneas EBS, revocación de sesiones que realmente funciona, contención automatizada impulsada por EventBridge, y la disciplina de ensayo que hace todo real. (SCS-C03 Dominio 2: Respuesta a incidentes.)"
    ]
  },
  "awss-monitor-analyze": {
    "cheatSheet": [
      [
        "Config vs. CloudTrail",
        "Config sigue configuración y cumplimiento de recursos en el tiempo; CloudTrail registra quién hizo qué."
      ],
      [
        "Regla de Config",
        "Evaluación continua de cumplimiento; gestionada o personalizada respaldada por Lambda."
      ],
      [
        "Paquete de conformidad",
        "Reglas de Config agrupadas más remediación, por ejemplo el paquete del benchmark CIS."
      ],
      [
        "Agregador de Config",
        "Vista central de cumplimiento entre cuentas y regiones."
      ],
      [
        "Athena en S3",
        "Análisis SQL de registros de flujo y datos de trail a escala; particiona por fecha."
      ],
      [
        "CloudTrail Lake",
        "Almacenamiento de eventos gestionado inmutable consultable con SQL, hasta 7 años de retención."
      ],
      [
        "Logs Insights",
        "Consultas ad hoc sobre grupos de registros de CloudWatch durante investigaciones."
      ],
      [
        "Detectar-notificar-remediar",
        "Regla de Config más EventBridge ante cambio de cumplimiento enruta a SNS/Lambda."
      ],
      [
        "Eventos de lectura vs. escritura",
        "Registra siempre llamadas que mutan; registra lecturas selectivamente para controlar volumen."
      ],
      [
        "Retención de 7 años más barata",
        "Trail de organización a S3 con políticas de ciclo de vida a Glacier/Deep Archive."
      ]
    ],
    "examples": [
      {
        "code": "Filtro de métricas en el grupo de registros de CloudTrail:\n{ $.userIdentity.type = \"Root\" && $.userIdentity.invokedBy NOT EXISTS && $.eventType != \"AwsServiceEvent\" }\n\nMétrica: RootUsageCount   Alarma: >= 1 en 5 min -> SNS security-alerts",
        "explanation": "Root casi nunca debería usarse. Esta comprobación del CIS AWS Foundations convierte cualquier actividad root en alerta inmediata.",
        "title": "Alarmar ante uso de la cuenta root"
      }
    ],
    "further_reading": [
      {
        "title": "CloudWatch — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html"
      },
      {
        "title": "AWS Config — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
      },
      {
        "title": "CloudWatch Logs — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html"
      }
    ],
    "learn": [
      {
        "body": [
          "CloudTrail te dice quién hizo qué; AWS Config te dice en qué se convirtió el recurso. Registra el historial de configuración y evalúa el estado de cumplimiento continuamente: este bucket S3 era conforme ayer, un cambio de política a las 14:32 lo hizo no conforme, y aquí está la llamada API responsable. La vista de línea de tiempo te da atribución más historial de estado en un lugar, que es exactamente lo que necesitan auditores y respondedores a incidentes.",
          "Las reglas de Config son las evaluaciones: reglas gestionadas para comprobaciones comunes, reglas personalizadas respaldadas por Lambda para las tuyas. Un paquete de conformidad (conformance pack) agrupa reglas y acciones de remediación en un paquete desplegable, como el benchmark CIS, para que el cumplimiento base llegue entre cuentas rápidamente. Y un agregador de Config recopila datos de configuración y cumplimiento de múltiples cuentas y regiones en una vista central, que es la única forma sensata de gobernar una organización de cien cuentas.",
          "Conoce cómo Config se relaciona con sus vecinos. Las reglas de Config evalúan el cumplimiento de recursos continuamente; Security Hub agrega esas evaluaciones entre sus hallazgos. Config es el sensor; Security Hub es uno de los tableros que lo consume. Son complementarios, no competidores."
        ],
        "heading": "Config: el sensor de cumplimiento"
      },
      {
        "body": [
          "Treinta días de VPC Flow Logs en una flota no es un conjunto de datos que abras en una consola. El patrón es S3 más Athena: registros de flujo entregados a un bucket particionado por fecha, consultados con SQL para las conversaciones de la IP comprometida. El particionado importa: un escaneo completo de datos sin particionar es lento y se factura por byte escaneado. CloudTrail Lake es la alternativa gestionada cuando quieres almacenamiento de eventos inmutable y consultable con hasta siete años de retención sin gestionar el ciclo de vida S3 tú mismo.",
          "Para investigación interactiva de registros centralizados, CloudWatch Logs Insights ejecuta consultas ad hoc sobre grupos de registros —todos los 403 de una IP en la última hora— más rápido que exportar cuando los registros ya están en su lugar. Compartir grupos de registros cifrados con KMS con una cuenta central de seguridad requiere ambas mitades del permiso: una política de destino de registros basada en recurso y políticas de clave KMS que concedan a la cuenta central derechos de descifrado.",
          "El monitoreo cierra el ciclo cuando una detección dispara acción. Una regla de Config marca la política de bucket que acaba de volverse no conforme; EventBridge captura el evento de cambio de cumplimiento y lo enruta a SNS o una Lambda que remedia. Esa cadena detectar-notificar-remediar —regla de Config más EventBridge más respuesta— es la respuesta estándar del examen para detección de deriva casi en tiempo real, ya sea la deriva una política S3, un volumen sin cifrar o un grupo de seguridad que alguien abrió al mundo.",
          "La disciplina de costos pertenece al diseño. Los eventos de datos son de alto volumen y se facturan por evento, así que habilítalos en recursos sensibles en vez de en todas partes. Los eventos de gestión ya cubren el plano de control gratis. Y cuando la retención trata de auditoría en vez de investigación, el almacenamiento clase Glacier tras políticas de ciclo de vida supera en precio a cualquier almacén consultable."
        ],
        "heading": "Análisis a escala, y cerrar el ciclo"
      },
      {
        "body": [
          "Los registros crudos solo son útiles si puedes hacerles preguntas rápidamente. CloudWatch Logs Insights ejecuta consultas sobre grupos de registros, por ejemplo contar errores `AccessDenied` por principal en la última hora. Para datos a largo plazo de CloudTrail y VPC Flow Log guardados en S3, Amazon Athena consulta los archivos en su lugar con SQL, y particionar por fecha y región mantiene las consultas rápidas y baratas.",
          "Una consulta típica de investigación encuentra cada llamada API hecha con una clave de acceso sospechosa: filtra CloudTrail por `userIdentity.accessKeyId`, ordena por `eventTime`, y lista `eventName`, `sourceIPAddress` y `errorCode`. Guardar tales consultas como parte de un playbook significa que el próximo respondedor empieza con respuestas, no sintaxis."
        ],
        "heading": "Consultar registros con Athena y CloudWatch Logs Insights"
      }
    ],
    "overview": [
      "El registro recopila la evidencia; el monitoreo la convierte en juicio. Esta es la capa de control detectivo del programa de seguridad: evaluar continuamente si los recursos están configurados como exige la política, analizar datos de red y API a una escala que ninguna persona puede leer en crudo, y sacar a la superficie la deriva entre «aprobado» y «real» antes de que un atacante la explote.",
      "Esta lección cubre el conjunto de herramientas de monitoreo: AWS Config y sus reglas, paquetes de conformidad y agregadores; análisis de registros a gran escala con Athena y CloudTrail Lake; y el cableado de EventBridge que convierte un cambio de cumplimiento en notificación o corrección automática. (SCS-C03 Dominio 1: Detección.)"
    ]
  }
};
