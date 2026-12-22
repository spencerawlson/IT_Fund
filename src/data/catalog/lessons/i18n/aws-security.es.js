// Traducción es (español neutro, registro « tú ») de las lecciones
// AWS Security – Specialty (10/10: awss-threat-detect …
// awss-governance en orden de lecciones, completadas el
// 2026-12-22) — fuente de autoría únicamente, leída por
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
  },
  "awss-network-security": {
    "cheatSheet": [
      [
        "Grupos de seguridad",
        "Con estado, solo permiso; retorno automático; referencia grupos pares por ID."
      ],
      [
        "NACL",
        "Sin estado, permiso y denegación; evaluadas en orden ascendente de regla, gana la primera coincidencia."
      ],
      [
        "VPC de tres niveles",
        "Subredes públicas solo para balanceadores; aplicación y datos privados en 2+ AZ."
      ],
      [
        "Puntos de enlace de puerta de enlace vs. interfaz",
        "Puerta de enlace (S3, DynamoDB): destinos de tabla de rutas gratuitos. Interfaz: ENI, cargos por hora más datos."
      ],
      [
        "WAF",
        "Filtrado de capa 7 (SQLi, XSS, bots) para CloudFront/ALB/API Gateway; grupos administrados más reglas personalizadas."
      ],
      [
        "Modo Count",
        "Registra coincidencias de WAF sin bloquear: ajusta con seguridad tras falsos positivos."
      ],
      [
        "Shield Standard vs. Advanced",
        "Standard: protección DDoS automática gratuita. Advanced: acceso DRT, mitigaciones L7, protección de costos."
      ],
      [
        "Network Firewall",
        "Inspección centralizada con estado L3-7 con reglas Suricata; colócalo en una VPC de seguridad."
      ],
      [
        "Firewall Manager",
        "Despliega de forma centralizada WAF, Shield Advanced y políticas de grupos de seguridad en Organizations."
      ],
      [
        "Bloqueo de acceso público a nivel de cuenta",
        "Ningún bucket de la cuenta puede volverse público, sin importar los ajustes del bucket."
      ]
    ],
    "examples": [
      {
        "code": "Tabla de rutas (subred privada):  pl-s3-prefix-list -> vpce-0123 (punto de enlace de puerta de enlace)\n\nCondición de política de bucket:\n\"Condition\": { \"StringNotEquals\": { \"aws:SourceVpce\": \"vpce-0123\" } }\n-> con Effect: Deny, el bucket solo es alcanzable por ese punto de enlace",
        "explanation": "El tráfico permanece en la red de AWS sin puerta de enlace NAT, y el bucket rechaza solicitudes de cualquier otro lugar.",
        "title": "Acceso privado a S3 con un punto de enlace de VPC"
      }
    ],
    "further_reading": [
      {
        "title": "Grupos de seguridad de VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html"
      },
      {
        "title": "Registros de flujo de VPC",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html"
      },
      {
        "title": "Guía del desarrollador de AWS WAF",
        "url": "https://docs.aws.amazon.com/waf/latest/developerguide/"
      }
    ],
    "learn": [
      {
        "body": [
          "Los grupos de seguridad y las listas de control de acceso de red (NACL) filtran el tráfico, y se comportan de forma distinta en lo que importa. Los grupos de seguridad tienen estado: el tráfico de retorno de una conexión permitida se autoriza automáticamente, así que nunca piensas en puertos efímeros. También son solo de permiso: no hay regla de denegación en un grupo de seguridad. Las NACL no tienen estado: cada dirección se evalúa de forma independiente, así que una NACL que permite tráfico web entrante también debe permitir el rango de puertos efímeros saliente para la respuesta. Y las NACL admiten reglas de denegación explícitas, evaluadas en orden ascendente de número de regla, ganando la primera coincidencia.",
          "La disposición canónica de tres niveles coloca los balanceadores de carga en subredes públicas y los niveles de aplicación y datos en subredes privadas en al menos dos zonas de disponibilidad, con puertas de enlace NAT que dan acceso a Internet solo de salida. Un grupo de seguridad web permite 443 desde Internet; el grupo de seguridad de aplicación permite tráfico solo desde el grupo de seguridad web, referenciado por ID de grupo de seguridad, no por IP, así que las reglas siguen siendo correctas cuando las instancias escalan. Ninguna instancia que los usuarios alcancen directamente debería guardar datos.",
          "Para acceder a servicios de AWS sin exposición a Internet, los puntos de enlace de VPC mantienen el tráfico en la red privada de AWS. Los puntos de enlace de puerta de enlace para S3 y DynamoDB son destinos de tabla de rutas y gratuitos; los puntos de enlace de interfaz para la mayoría de los demás servicios son interfaces de red elásticas con cargos por hora y por datos. Las políticas de punto de enlace añaden otro control: incluso con permisos IAM amplios, una política de punto de enlace puede denegar el acceso a buckets sensibles, conteniendo las vías de exfiltración. Y una instancia sin ruta a Internet aún puede gestionarse: subredes privadas con puntos de enlace de interfaz para SSM, EC2 Messages y SSM Messages te dan Session Manager sin ningún camino a Internet."
        ],
        "heading": "Filtrado: grupos de seguridad y NACL"
      },
      {
        "body": [
          "AWS WAF filtra el tráfico web de capa 7 — inyección SQL, scripting entre sitios (XSS), control de bots — delante de CloudFront, Application Load Balancers y API Gateway. No es un firewall de red; nunca ve las capas 3 y 4 como lo hacen los grupos de seguridad. Empieza con los grupos de reglas administrados por AWS para amenazas comunes como el Top 10 de OWASP, y luego añade reglas personalizadas para la lógica de negocio: bloquear rutas, encabezados o geografías específicas. Si una actualización de una regla administrada empieza a bloquear tráfico legítimo, cámbiala a modo Count: las coincidencias se registran pero no se bloquean, dándote visibilidad para ajustar exclusiones sin una interrupción.",
          "La protección DDoS viene en dos niveles. Shield Standard es automático y gratuito para CloudFront, Route 53, ALB y Elastic IP. Shield Advanced añade costo pero trae acceso 24/7 al equipo de respuesta DDoS (DDoS Response Team), mitigaciones de capa 7 más profundas y protección de costos contra cargos de escalado durante un ataque. El emparejamiento del examen es deliberado: las reglas de WAF basadas en tasa manejan inundaciones de solicitudes de capa de aplicación por IP, mientras Shield Advanced maneja ataques volumétricos de capas 3, 4 y 7. Usa ambos; ninguno reemplaza al otro.",
          "Para inspección centralizada con estado entre VPC — reglas compatibles con Suricata en las capas 3 a 7 — AWS Network Firewall se sitúa como punto de inspección de tránsito, típicamente en una VPC de seguridad dedicada en un diseño Transit Gateway de concentrador y radios. AWS Firewall Manager despliega luego reglas de WAF, protecciones de Shield Advanced y políticas de grupos de seguridad de forma centralizada en toda la organización.",
          "Por último, el límite de red más fuerte en AWS no es una regla de firewall sino una cuenta. Cuentas separadas por entorno, gobernadas por SCP con CloudTrail y Config separados, eliminan clases enteras de vías accidentales de privilegio entre entornos. Combinada con el bloqueo de acceso público de S3 a nivel de cuenta — que garantiza que ningún bucket puede volverse público mediante ACL o políticas sin importar los ajustes individuales — la estructura multicuenta es la base sobre la que descansa todo otro control de red."
        ],
        "heading": "WAF, Shield y el límite de cuenta"
      },
      {
        "body": [
          "El filtrado decide qué se permite; la inspección y el registro te dicen qué pasó en realidad. Los VPC Flow Logs registran conexiones aceptadas y rechazadas a nivel de interfaz de red (direcciones, puertos, bytes, acción) pero no el contenido de los paquetes. AWS Network Firewall añade inspección con estado, filtrado de dominios y reglas IPS compatibles con Suricata para el tráfico entre VPC o hacia Internet.",
          "Traffic Mirroring copia paquetes desde la interfaz de red de una instancia a un dispositivo de monitoreo cuando se necesita captura completa de paquetes. El firewall DNS de Route 53 Resolver bloquea búsquedas de dominios maliciosos conocidos, lo que detiene mucho tráfico de comando y control antes de que se haga una conexión. Envía estos registros al archivo central y alerta sobre rechazos de fuentes internas, que a menudo indican escaneo."
        ],
        "heading": "Inspeccionar y registrar el tráfico"
      }
    ],
    "overview": [
      "La seguridad de red en AWS es una pila de controles que se solapan, y el examen comprueba si sabes qué capa responde a qué amenaza. Los grupos de seguridad protegen las instancias, las NACL protegen las subredes, WAF protege las aplicaciones web, Shield protege contra DDoS, y los límites de cuenta lo protegen todo. Coloca mal un control — esperar que WAF detenga una inundación volumétrica, o que una NACL se comporte como un grupo de seguridad — y la arquitectura falla donde importa.",
      "Esta lección mapea la pila de seguridad de red: filtrado con estado frente a sin estado, diseño de VPC de tres niveles, conectividad privada mediante puntos de enlace, protección de capa 7 con WAF, DDoS con Shield, y por qué la estructura multicuenta es en sí misma una decisión de seguridad de red. (SCS-C03 Dominio 3: Seguridad de infraestructura.)"
    ]
  },
  "awss-iam-advanced": {
    "cheatSheet": [
      [
        "SCP",
        "Permisos máximos a nivel de organización; nunca conceden y no se aplican a la cuenta de gestión."
      ],
      [
        "Límites de permisos",
        "Limitan lo que los administradores delegados pueden conceder dentro de una cuenta: delegación segura."
      ],
      [
        "Patrón de rol entre cuentas",
        "Política de confianza limitada a la cuenta socia más un ID externo único, con alcance al recurso."
      ],
      [
        "Diputado confundido (confused deputy)",
        "El atacante engaña a tu rol mediante un tercero; se evita exigiendo un ID externo."
      ],
      [
        "Identity Center",
        "SSO centralizado del personal entre cuentas y aplicaciones con conjuntos de permisos."
      ],
      [
        "Cognito",
        "Los User Pools autentican usuarios; los Identity Pools federan identidades a credenciales temporales de AWS."
      ],
      [
        "Federación OIDC",
        "CI/CD asume roles de corta duración: sin claves de acceso estáticas en pipelines."
      ],
      [
        "aws:PrincipalOrgID",
        "Clave de condición que restringe políticas de recurso a llamantes dentro de tu Organization."
      ],
      [
        "Autoridad de la política de clave KMS",
        "El uso KMS entre cuentas requiere que la política de clave lo permita; el permiso IAM solo es insuficiente."
      ],
      [
        "Rol vinculado al servicio vs. rol de servicio",
        "Los roles vinculados al servicio son predefinidos por AWS y no editables; los roles de servicio los crea el cliente."
      ]
    ],
    "examples": [
      {
        "code": "Los desarrolladores pueden crear roles solo si adjuntan este límite:\n\"Condition\": { \"StringEquals\": {\n  \"iam:PermissionsBoundary\": \"arn:aws:iam::111122223333:policy/dev-boundary\" } }\n\ndev-boundary permite: s3, dynamodb, lambda, logs\nPermisos efectivos = política de identidad Y límite",
        "explanation": "Los desarrolladores pueden crear roles para sus aplicaciones sin poder conceder más de lo que permite el límite, así que no hay escalada de privilegios.",
        "title": "Límite de permisos para administradores delegados"
      }
    ],
    "further_reading": [
      {
        "title": "Límites de permisos de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html"
      },
      {
        "title": "Políticas de control de servicio de Organizations",
        "url": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html"
      },
      {
        "title": "Proveedores de identidad OIDC de IAM",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Las políticas de control de servicio (SCP) son el techo de la organización. Adjuntas a unidades organizativas o cuentas en AWS Organizations, definen los permisos máximos disponibles, y la limitación crítica es que nunca conceden nada. Una SCP que permite una acción no significa nada sin una política de identidad que también la permita; el permiso efectivo es la intersección. Las SCP tampoco se aplican a la cuenta de gestión, lo que es una razón más para que esa cuenta permanezca bloqueada y sin cargas de trabajo.",
          "Los límites de permisos resuelven un problema distinto: la delegación segura dentro de una sola cuenta. Un desarrollador que necesita crear roles para su servicio recibe una política IAM que limita los permisos máximos que cualquier rol que cree puede tener jamás. Es libre de iterar dentro del límite y estructuralmente incapaz de superarlo: delegación sin el riesgo permanente de un administrador descontrolado.",
          "Ambos se componen de forma natural. Las SCP limitan lo que la cuenta entera puede hacer; los límites de permisos limitan lo que los administradores delegados pueden conceder dentro de ella. Dos techos, dos alcances, ningún conflicto, y el examen te pedirá colocar cada uno en la capa correcta."
        ],
        "heading": "Barreras: SCP y límites de permisos"
      },
      {
        "body": [
          "Cuando un socio necesita acceso a uno de tus buckets S3, el patrón seguro es un rol IAM entre cuentas con una política de confianza limitada a la cuenta del socio, con alcance a ese bucket, y un ID externo. El ID externo existe para derrotar el problema del diputado confundido (confused deputy): sin él, una parte maliciosa que también hace negocios con el socio podría engañar a tu rol para que actúe en su nombre. Toda política de confianza de terceros sin un ID externo único es una respuesta incorrecta en el examen.",
          "Para el acceso del personal en muchas cuentas, IAM Identity Center (el sucesor de AWS SSO) proporciona inicio de sesión único centralizado con conjuntos de permisos: una identidad, muchas cuentas, ninguna clave de larga duración en ninguna parte. Para aplicaciones orientadas al cliente, Amazon Cognito divide el trabajo en dos: los User Pools manejan la autenticación (registro, inicio de sesión, MFA), mientras los Identity Pools federan esas identidades en credenciales temporales de AWS. Los User Pools son el directorio; los Identity Pools son el intermediario hacia el acceso a AWS.",
          "Las identidades de máquina merecen el mismo tratamiento de cero secretos. Los pipelines CI/CD deberían autenticarse en AWS mediante federación OIDC — GitHub Actions asumiendo un rol de corta duración, por ejemplo — así no hay claves de acceso estáticas que rotar, filtrar o encontrar en un repositorio seis meses después.",
          "Dos controles avanzados más completan el panorama. La clave de condición aws:PrincipalOrgID restringe una política de recurso a llamantes dentro de tu organización: una barrera de perímetro de datos que bloquea la exfiltración a cuentas externas incluso cuando las credenciales se filtran. Y KMS es el servicio donde mandan las políticas de clave: el descifrado entre cuentas requiere que la política de clave permita explícitamente la cuenta externa, porque KMS por defecto se rige por la autoridad de la política de clave de una forma que la mayoría de los servicios no hacen."
        ],
        "heading": "Confiar en externos: roles entre cuentas y federación"
      },
      {
        "body": [
          "A medida que las cuentas crecen, escribir una política por equipo no escala. El control de acceso basado en atributos (ABAC) usa etiquetas: un principal etiquetado `project=atlas` puede actuar sobre recursos etiquetados `project=atlas`, usando una condición como `\"StringEquals\": {\"aws:ResourceTag/project\": \"${aws:PrincipalTag/project}\"}`. Los nuevos recursos y personas obtienen acceso al ser etiquetados correctamente, sin ediciones de políticas.",
          "ABAC solo funciona si las etiquetas son confiables. Restringe quién puede cambiar etiquetas con las condiciones `aws:TagKeys` y `aws:RequestTag`, exige etiquetas requeridas con políticas de etiquetas y SCP, y pasa atributos del proveedor de identidad como etiquetas de sesión al iniciar sesión. De lo contrario, un usuario que puede reetiquetar un recurso puede concederse acceso a él."
        ],
        "heading": "Control de acceso basado en atributos con etiquetas"
      }
    ],
    "overview": [
      "IAM básico responde «quién puede hacer qué». IAM avanzado responde las preguntas más difíciles: cómo limitas lo que una cuenta entera puede hacer, delegas administración sin delegar las llaves del reino, confías en identidades fuera de tu organización y eliminas credenciales de larga duración de máquinas que nunca debieron tenerlas.",
      "Esta lección cubre el conjunto de herramientas IAM de nivel especialidad: políticas de control de servicio (SCP), límites de permisos, roles entre cuentas y el problema del diputado confundido (confused deputy), Cognito, IAM Identity Center y federación OIDC para cargas de trabajo. (SCS-C03 Dominio 4: Gestión de identidades y accesos.)"
    ]
  },
  "awss-data-protection": {
    "cheatSheet": [
      [
        "Claves administradas por el cliente",
        "Controlas política, rotación, auditoría: la respuesta de examen para datos regulados."
      ],
      [
        "Política de clave KMS",
        "Puerta principal; el uso entre cuentas requiere que la política de clave lo permita."
      ],
      [
        "Cifrado de sobre",
        "Datos cifrados con una clave de datos; la clave de datos cifrada por la clave KMS."
      ],
      [
        "Concesiones KMS (grants)",
        "Delegación temporal, con alcance, programática sin editar la política de clave."
      ],
      [
        "SSE-S3 vs. SSE-KMS vs. SSE-C",
        "Claves AWS (gratis) vs. tus claves KMS (auditoría CloudTrail por descifrado) vs. tus claves por completo."
      ],
      [
        "Claves de bucket S3",
        "Clave de datos KMS a nivel de bucket reutilizada por objeto; recorta costos KMS hasta 99 %."
      ],
      [
        "CloudHSM",
        "HSM dedicado de un solo inquilino, FIPS 140-2 Nivel 3; para mandatos donde el personal AWS no debe alcanzar claves."
      ],
      [
        "Criptodestrucción",
        "Destruye el material de clave para hacer el texto cifrado permanentemente irrecuperable."
      ],
      [
        "ACM",
        "Certificados públicos validados por DNS con renovación automática; claves privadas nunca exportables."
      ],
      [
        "Secrets Manager",
        "Rotación automática y uso compartido entre cuentas; vence a Parameter Store para secretos verdaderos."
      ]
    ],
    "examples": [
      {
        "code": "Declaración 1  Principal: role/KeyAdmins   Acciones: kms:Create*, kms:Describe*, kms:Enable*, kms:Put*, kms:ScheduleKeyDeletion ...\nDeclaración 2  Principal: role/AppRole     Acciones: kms:Encrypt, kms:Decrypt, kms:GenerateDataKey*\n(ningún principal obtiene ambas)",
        "explanation": "Los administradores de clave pueden gestionar la clave pero no usarla para descifrar datos, y la aplicación puede usarla pero no cambiarla: separación de funciones.",
        "title": "Política de clave KMS que separa administradores y usuarios"
      }
    ],
    "further_reading": [
      {
        "title": "Conceptos de AWS KMS",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html"
      },
      {
        "title": "Cifrado de datos S3",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryption.html"
      },
      {
        "title": "Guía del usuario de Macie — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/macie/latest/userguide/what-is-macie.html"
      }
    ],
    "learn": [
      {
        "body": [
          "KMS ofrece tres tipos de claves. Las claves administradas por AWS son el valor por defecto: AWS controla la política y la rotación. Las claves administradas por el cliente te dan control de la política de clave, la rotación y la granularidad de auditoría, y el examen las espera para datos regulados o muy sensibles. Las claves propiedad de AWS viven por completo dentro de los servicios para su uso interno. La diferencia práctica que más importa: con claves administradas por AWS no puedes ver ni editar la política de clave, lo que limita tanto el control como la auditabilidad.",
          "KMS evalúa la política de clave como puerta principal. El descifrado entre cuentas solo funciona si la política de clave permite explícitamente la cuenta externa: un permiso IAM en la cuenta del llamante es insuficiente, una inversión de la intuición habitual de «cualquier lado permite» de S3. Las concesiones (grants) proporcionan delegación temporal y programática sin editar la política duradera: un servicio de AWS que necesita uso limitado de la clave recibe una concesión con alcance y expirable en lugar de un cambio de política.",
          "El cifrado de sobre es la razón por la que KMS escala. Tus datos se cifran con una clave de datos; la clave de datos se cifra con la clave KMS. GenerateDataKey devuelve tanto la clave de datos en texto plano (úsala y luego descártala de la memoria) como la versión cifrada (guárdala junto al texto cifrado). El material de clave en texto plano nunca reposa en ningún lugar más tiempo del necesario. La rotación automática de claves administradas por el cliente genera nuevo material de respaldo cada año conservando el antiguo, así que el texto cifrado existente sigue descifrándose: rotación sin recifrado masivo."
        ],
        "heading": "KMS: claves, políticas y cifrado de sobre"
      },
      {
        "body": [
          "Para S3, la familia SSE es una escalera de control. SSE-S3 es gratuito y simple con claves administradas por AWS. SSE-KMS usa tus claves KMS y te da la pista de auditoría — cada descifrado registrado en CloudTrail con la identidad solicitante — al costo de llamadas a la API de KMS, que las claves de bucket de S3 (Bucket Keys) reducen hasta un 99 % reutilizando una clave de datos a nivel de bucket. SSE-C significa que administras las claves por completo. Exige cifrado con cifrado por defecto del bucket y una política de bucket que deniegue PutObject sin el encabezado de cifrado; exige TLS en tránsito con una política que deniegue solicitudes donde aws:SecureTransport es falso.",
          "Para los requisitos más estrictos — donde ni siquiera el personal de AWS debe poder acceder al material de clave — CloudHSM proporciona hardware dedicado de un solo inquilino FIPS 140-2 Nivel 3 que tú administras, o KMS con un almacén de claves externo. KMS estándar es multiinquilino y administrado por AWS; elige CloudHSM para mandatos regulatorios y KMS para todo lo demás. Y cuando los datos deben ser demostrablemente irrecuperables, la criptodestrucción (crypto-shredding) — destruir el material de clave KMS para que el texto cifrado nunca pueda descifrarse — es la respuesta aceptada; eliminar solo objetos S3 deja copias replicadas atrás.",
          "Los certificados y secretos completan el panorama. Los certificados públicos de ACM con validación DNS se renuevan automáticamente mientras persista el registro de validación, y sus claves privadas nunca pueden exportarse: una característica de seguridad, no una limitación. Los secretos de aplicación pertenecen a Secrets Manager con rotación automática, recuperados mediante el SDK en tiempo de ejecución; gana frente a Parameter Store SecureString cuando necesitas rotación, uso compartido entre cuentas o rotación integrada con RDS. Las variables de entorno y archivos de configuración nunca son la respuesta.",
          "Dos controles de inmutabilidad merecen mención juntos. S3 Object Lock en modo de cumplimiento da garantías WORM — los objetos no pueden eliminarse ni sobrescribirse hasta que expira la retención, ni siquiera por root — para retención regulatoria. Macie cierra el ciclo de descubrimiento: más allá de la clasificación inicial de PII/PHI en S3, monitorea continuamente datos sensibles nuevos y enruta hallazgos a Security Hub, porque la protección de datos es una postura que deriva."
        ],
        "heading": "Cifrado en la práctica: S3, EBS, TLS y secretos"
      },
      {
        "body": [
          "El cifrado protege la confidencialidad; la disponibilidad necesita controles separados. El versionado de S3 (Versioning) conserva versiones anteriores de objetos sobrescritos o eliminados, y S3 Object Lock en modo de cumplimiento impide que cualquiera, incluido el usuario root, elimine una versión hasta su fecha de retención. MFA Delete añade un segundo factor para eliminaciones permanentes.",
          "Para copias de seguridad entre servicios, AWS Backup con bloqueo de bóveda hace inmutables los puntos de recuperación, y copiar copias a una cuenta separada significa que un atacante que compromete credenciales de producción no puede también eliminar las copias. Monitorea también KMS: la eliminación programada de clave tiene un período de espera de 7 a 30 días precisamente para que una alarma en `ScheduleKeyDeletion` te dé tiempo de cancelar una solicitud maliciosa o errónea."
        ],
        "heading": "Proteger datos contra eliminación y ransomware"
      }
    ],
    "overview": [
      "La protección de datos es el dominio donde el examen es más implacable, porque las distinciones son precisas y la elección incorrecta falla en silencio. SSE-S3 frente a SSE-KMS no es una pregunta de trivia: determina si cada descifrado se registra con una identidad adjunta. Una política de clave no es solo otra política: para KMS es la puerta principal, y malentender eso rompe arquitecturas entre cuentas.",
      "Esta lección cubre el conjunto completo de cifrado y secretos: tipos de claves KMS y políticas, cifrado de sobre, la familia SSE, CloudHSM, gestión de certificados con ACM, Secrets Manager y el ciclo de descubrimiento de datos con Macie. (SCS-C03 Dominio 5: Protección de datos.)"
    ]
  },
  "awss-secure-compute": {
    "cheatSheet": [
      [
        "Inspector",
        "Evaluación de vulnerabilidades y alcanzabilidad de red para EC2, imágenes ECR, código Lambda."
      ],
      [
        "GuardDuty vs. Inspector",
        "GuardDuty encuentra comportamiento malicioso activo; Inspector encuentra CVE parcheables."
      ],
      [
        "Patch Manager",
        "Parcheo automatizado programado con líneas base e informes de cumplimiento."
      ],
      [
        "Session Manager",
        "Acceso shell autenticado por IAM sin claves; sin puertos entrantes, totalmente registrado."
      ],
      [
        "IMDSv2",
        "Servicio de metadatos orientado a sesión resistente a SSRF; impónlo vía SCP más regla Config."
      ],
      [
        "Lección Capital One",
        "SSRF contra IMDSv1 más rol demasiado amplio: impone IMDSv2 y mínimo privilegio."
      ],
      [
        "Refuerzo EKS",
        "Punto de enlace de clúster privado; Pod Identity/IRSA para permisos IAM por pod."
      ],
      [
        "Refuerzo Lambda",
        "Rol de mínimo privilegio, VPC sin Internet salvo necesidad, variables de entorno cifradas con KMS."
      ],
      [
        "Image Builder",
        "AMI reforzadas, probadas, versionadas automatizadas: imágenes doradas, sin copos de nieve."
      ],
      [
        "Nitro Enclaves",
        "Cómputo aislado atestiguado para procesamiento muy sensible; sin acceso admin."
      ]
    ],
    "examples": [
      {
        "code": "aws ec2 modify-instance-metadata-options --instance-id i-0abc123 \\\n  --http-tokens required --http-put-response-hop-limit 1\n\n# La llamada IMDSv2 necesita primero un token de sesión:\nTOKEN=<redacted>\n  -H 'X-aws-ec2-metadata-token-ttl-seconds: 300')\ncurl -s -H \"X-aws-ec2-metadata-token: $TOKEN\" \\\n  http://169.254.169.254/latest/meta-data/iam/security-credentials/",
        "explanation": "El paso PUT-para-token y el límite de salto de 1 derrotan la mayoría de ataques SSRF que intentaban leer credenciales de instancia mediante IMDSv1.",
        "title": "Exigir IMDSv2"
      }
    ],
    "further_reading": [
      {
        "title": "Systems Manager — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html"
      },
      {
        "title": "Guía del usuario de Inspector — Introducción",
        "url": "https://docs.aws.amazon.com/inspector/latest/userguide/inspector_introduction.html"
      },
      {
        "title": "Seguridad de Lambda",
        "url": "https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html"
      }
    ],
    "learn": [
      {
        "body": [
          "Amazon Inspector evalúa lo que GuardDuty no: vulnerabilidades de software y alcanzabilidad de red en instancias EC2, imágenes de contenedores ECR y código de funciones Lambda. GuardDuty encuentra comportamiento malicioso activo; Inspector encuentra los CVE parcheables que un atacante explotaría después. Operacionalízalo a escala agregando hallazgos a Security Hub, priorizando por explotabilidad en lugar de gravedad bruta, y conduciendo la remediación mediante Systems Manager Patch Manager: parcheo programado y automatizado con líneas base e informes de cumplimiento en toda la flota. Hallazgos sin pipeline de remediación son solo ruido.",
          "Desplaza también el escaneo a la izquierda: ejecuta Inspector en imágenes ECR en el pipeline CI/CD para que las compilaciones fallen ante CVE críticos antes de que imágenes vulnerables lleguen a producción. Y produce las imágenes mismas de forma segura con EC2 Image Builder, que construye automáticamente AMI reforzadas, probadas y versionadas: cada instancia arranca desde una base conocida buena en lugar de un servidor copo de nieve que alguien configuró a mano hace tres años.",
          "Para el acceso diario, SSM Session Manager reemplaza por completo SSH con pares de claves: sin puertos entrantes, sin claves de larga duración, sesiones autenticadas por IAM con registro completo en CloudTrail y CloudWatch. Elimina todo el problema de gestión de claves SSH — distribución, rotación, salida de personal — en un solo movimiento arquitectónico."
        ],
        "heading": "Encontrar y corregir: Inspector y Systems Manager"
      },
      {
        "body": [
          "El servicio de metadatos de instancia merece su reputación. La brecha de Capital One de 2019 enseñó el patrón a la industria: una falsificación de solicitud del lado del servidor (SSRF) contra IMDSv1 permitió a un atacante robar las credenciales del rol de la instancia, y un rol demasiado amplio convirtió el robo en una brecha masiva de datos. La corrección es IMDSv2 — orientado a sesión, resistente a SSRF — impuesto a escala con una SCP o política IAM que deniegue RunInstances a menos que IMDSv2 sea requerido, más una regla de Config vigilando la deriva.",
          "Haz lo seguro por defecto a nivel de flota: las plantillas de lanzamiento de Auto Scaling deberían imponer IMDSv2 y volúmenes EBS cifrados, así cada instancia que la flota lanza hereda automáticamente la base. Las correcciones por instancia no sobreviven al siguiente evento de escalado.",
          "Las cargas de contenedor y sin servidor tienen sus propias listas de refuerzo. Los puntos de enlace de clúster EKS deberían ser privados, alcanzables por redes autorizadas, VPN o bastión, nunca un punto de enlace público abierto al mundo. EKS Pod Identity (y su predecesor IRSA) da a cada pod permisos IAM finos sin compartir las credenciales del rol de nodo. Una función Lambda que procesa PII necesita tres cosas juntas: un rol de ejecución de mínimo privilegio, despliegue en VPC sin camino a Internet salvo que se requiera, y variables de entorno cifradas con KMS. Delimita identidad, red y secretos como un solo diseño, no tres ideas tardías.",
          "Para el procesamiento más sensible, Nitro Enclaves proporciona entornos de cómputo aislados y atestiguados en EC2 — sin almacenamiento persistente, sin acceso de administrador, atestiguación criptográfica del código que corre dentro — para cargas como manejo de claves donde ni siquiera el anfitrión debe ser confiable."
        ],
        "heading": "Reforzar el tiempo de ejecución: IMDSv2, EKS y Lambda"
      },
      {
        "body": [
          "Para contenedores, escanea imágenes en Amazon ECR (Inspector se integra con él), usa imágenes base mínimas, ejecuta como usuario no root y pon el sistema de archivos raíz en solo lectura donde la aplicación lo permita. Da a cada tarea ECS o pod EKS su propio rol IAM (roles de tarea, o EKS Pod Identity / IRSA) en lugar de compartir el rol del nodo, así un contenedor comprometido no hereda cada permiso del anfitrión.",
          "Para Lambda, da a cada función su propio rol de ejecución de alcance estrecho, guarda secretos en Secrets Manager o Parameter Store en lugar de variables de entorno en texto plano, fija concurrencia reservada para limitar abuso, y habilita firma de código para que solo corran paquetes de despliegue aprobados. Inspector también escanea funciones Lambda en busca de dependencias vulnerables."
        ],
        "heading": "Reforzar cargas de contenedor y sin servidor"
      }
    ],
    "overview": [
      "El cómputo es donde las vulnerabilidades se vuelven brechas. Una biblioteca sin parchear, una instancia alcanzable por SSH desde Internet, un servicio de metadatos que entrega credenciales con demasiada libertad: cada uno es una pequeña mala configuración hasta que un atacante los ensambla en un camino. El examen de especialidad trata el refuerzo de cargas de trabajo como una disciplina con herramientas AWS específicas, no consejos generales.",
      "Esta lección cubre el conjunto de seguridad de cómputo: Inspector para evaluación de vulnerabilidades, Systems Manager para parcheo y acceso sin claves, imposición de IMDSv2 y la brecha que lo hizo famoso, refuerzo de EKS y Lambda, y el pipeline de imagen dorada que hace lo seguro por defecto. (SCS-C03 Dominio 3: Seguridad de infraestructura.)"
    ]
  },
  "awss-governance": {
    "cheatSheet": [
      [
        "Estructura de cuentas",
        "Cuenta de gestión más cuentas por carga/entorno; SCP y registro centralizado."
      ],
      [
        "Cuenta de gestión",
        "Sin cargas de trabajo nunca; superficie de ataque mínima para facturación, Organizations, SCP."
      ],
      [
        "Account Factory",
        "Aprovisionamiento estandarizado de cuentas conformes con líneas base aplicadas automáticamente."
      ],
      [
        "Preventivo vs. detectivo",
        "Preventivo (SCP) bloquea; detectivo (reglas Config) señala después."
      ],
      [
        "Administrador delegado",
        "Gestión central de herramientas de seguridad sin uso diario de la cuenta de gestión."
      ],
      [
        "Cuenta de archivo de registros",
        "Registros CloudTrail/Config centralizados inmutables; MFA Delete contra manipulación."
      ],
      [
        "Paquetes de conformidad",
        "Líneas base de cumplimiento del benchmark CIS desplegables; el historial se exporta como evidencia de auditoría."
      ],
      [
        "Audit Manager",
        "Recopilación continua de evidencia mapeada a CIS, PCI, HIPAA."
      ],
      [
        "Artifact",
        "Informes de terceros bajo demanda (SOC 2, ISO 27001) para aseguramiento."
      ],
      [
        "Pista de auditoría mínima",
        "CloudTrail validado en toda la organización a archivo bloqueado, Config en todas partes, retención 1+ año."
      ]
    ],
    "examples": [
      {
        "code": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    { \"Effect\": \"Deny\", \"Action\": \"organizations:LeaveOrganization\", \"Resource\": \"*\" },\n    { \"Effect\": \"Deny\", \"NotAction\": [\"iam:*\", \"sts:*\", \"organizations:*\", \"support:*\"],\n      \"Resource\": \"*\",\n      \"Condition\": { \"StringNotEquals\": { \"aws:RequestedRegion\": [\"eu-west-1\", \"us-east-1\"] } } }\n  ]\n}",
        "explanation": "Las SCP fijan los permisos máximos para cada cuenta miembro, incluido su usuario root. Los servicios globales se excluyen para que la barrera de región no rompa IAM.",
        "title": "SCP que bloquea salir de la organización y regiones sin uso"
      }
    ],
    "further_reading": [
      {
        "title": "Organizations — Introducción",
        "url": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html"
      },
      {
        "title": "AWS Config — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html"
      },
      {
        "title": "Control Tower — ¿Qué es?",
        "url": "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html"
      }
    ],
    "learn": [
      {
        "body": [
          "La estructura recomendada es una cuenta de gestión más cuentas separadas por carga de trabajo y entorno, gobernadas por SCP con registro centralizado. El límite de cuenta es el aislamiento más fuerte que ofrece AWS: una carga comprometida nunca puede alcanzar facturación, Organizations o controles SCP si esos viven en una cuenta que no ejecuta nada. La cuenta más privilegiada hace lo menos: sin cargas de trabajo en la cuenta de gestión, nunca.",
          "Las cuentas nuevas deberían nacer conformes. Account Factory de Control Tower aprovisiona cuentas estandarizadas y preaprobadas con líneas base aplicadas automáticamente — destinos de registro, barreras, valores por defecto de cifrado — así los equipos nunca parten de una cuenta vacía y sin gobierno. Las barreras vienen en dos sabores: las preventivas (SCP) bloquean acciones no conformes antes de que ocurran, mientras las detectivas (reglas Config) las señalan después. Prevén lo que puedas; detecta el resto.",
          "Las operaciones diarias de seguridad corren desde una cuenta de administrador delegado, no la cuenta de gestión. GuardDuty, Security Hub y Macie se gestionan centralmente desde la cuenta delegada, manteniendo mínima la superficie de ataque de la cuenta de gestión. Y la pista de auditoría vive en una cuenta dedicada de archivo de registros: registros CloudTrail y Config inmutables y centralizados de cada cuenta, protegidos con MFA Delete para que ni un administrador comprometido pueda borrar el historial."
        ],
        "heading": "La base multicuenta"
      },
      {
        "body": [
          "El cumplimiento a escala es continuo o es ficción. Despliega paquetes de conformidad de Config — el paquete del benchmark CIS, por ejemplo — en toda la organización mediante un agregador Config, y los recursos no conformes más su historial se vuelven evidencia exportable. La evidencia continua vence a las capturas puntuales, y es lo que los auditores realmente quieren: prueba de que el control se mantuvo cada día, no solo el día de la evaluación.",
          "AWS Audit Manager convierte datos de Config y CloudTrail en informes listos para auditores mapeados a marcos como CIS, PCI e HIPAA. AWS Artifact suministra la otra mitad de la diligencia debida: informes de auditoría de terceros bajo demanda — SOC 2, ISO 27001 — probando los propios controles de AWS sin auditar tú al proveedor.",
          "La gobernanza necesita una línea base escrita contra la cual automatizar: las SCP requeridas, reglas Config, destinos de registro, valores por defecto de cifrado y patrones de red, codificados e impuestos en lugar de documentados y esperados. Una estrategia de etiquetado pertenece a esa línea base e impuesta por política, porque SCP, reglas Config, asignación de costos y enrutamiento de hallazgos se basan en etiquetas consistentes: los recursos sin etiquetar escapan por completo a la gobernanza.",
          "Durante un incidente, la arquitectura se paga sola: CloudTrail entre cuentas se consulta desde la cuenta de archivo de registros con Athena o CloudTrail Lake sobre el bucket centralizado: una superficie de consulta para cada cuenta. Los hallazgos se enrutan automáticamente mediante perspectivas personalizadas de Security Hub y reglas EventBridge, dirigidos por cuenta, gravedad y etiquetas de recurso al canal del equipo propietario. Y la pista de auditoría mínima que un arquitecto SCS-C03 debería diseñar es explícita: CloudTrail en toda la organización con validación de registros a un archivo bloqueado, Config registrando en todas partes y al menos un año de retención. No puedes investigar lo que no registraste."
        ],
        "heading": "Cumplimiento continuo y evidencia de auditoría"
      },
      {
        "body": [
          "Los auditores esperan cada vez más evidencia durante un período, no una instantánea. AWS Audit Manager mapea controles de marcos como CIS, PCI DSS o SOC 2 a evidencia automatizada recopilada de Config, CloudTrail y Security Hub, y ensambla informes de evaluación. AWS Artifact proporciona los propios informes de cumplimiento de AWS, como sus informes SOC y certificaciones, para la mitad del proveedor del modelo compartido.",
          "Los estándares de seguridad de Security Hub dan una puntuación continua por cuenta y control, que funciona bien como métrica de gobernanza cuando se sigue en el tiempo. Combínalo con remediación automática para hallazgos de bajo riesgo y alto volumen (por ejemplo, habilitar el bloqueo de acceso público de S3) y con excepciones documentadas en un registro con propietarios y fechas de vencimiento."
        ],
        "heading": "Probar el cumplimiento continuamente"
      }
    ],
    "overview": [
      "La seguridad a escala de una cuenta es una lista de verificación. La seguridad a escala de cien cuentas es un sistema de gobierno: quién puede crear cuentas, qué barreras se aplican automáticamente, dónde vive la pista de auditoría y cómo pruebas todo eso a un regulador. El examen de especialidad trata la gobernanza como arquitectura, no papeleo.",
      "Esta lección cubre gobernar AWS a escala: la estructura multicuenta, el papel austero de la cuenta de gestión, las barreras de Control Tower, la administración delegada, el cumplimiento continuo con Config y el pipeline de evidencia de auditoría. (SCS-C03 Dominio 6: Fundamentos de seguridad y gobernanza.)"
    ]
  }
};
