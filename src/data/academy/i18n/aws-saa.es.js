// Traducción al español (registro « tú ») de los mazos de
// AWS Solutions Architect – Associate saa-iam … saa-databases
// (8 mazos, 144 tarjetas, sin rompecabezas) — tramo de tarjetas del
// 2026-12-22, que acompaña las lecciones AWS SAA traducidas (8/11).
// FUENTE DE AUTOR ÚNICAMENTE: leída por scripts/export-content.mjs
// vía cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el paquete público).
// Regla del UUID compartido: cada traducción recubre el UUID inglés
// de la misma tarjeta (el progreso se clavea por UUID), nunca un
// UUID nuevo ni un rev aumentado. Los comandos, el código y las
// siglas quedan en inglés. Rangos de longitud de la respuesta
// correcta uniformes en este tramo (36/36/36/36 de más larga a más
// corta), dentro de la barrera 20–30 % del exportador. Títulos y
// resúmenes tomados del tramo de catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "saa-iam": {
    "title": "IAM: identidad y acceso",
    "summary": "Usuarios, roles, políticas, MFA y diseño de mínimo privilegio. (Dominio 1)",
    "cards": {
      "546ede8a-77c7-4cc9-acc3-63ce717a1dca": {
        "a": "Roles de IAM con credenciales temporales de corta duración",
        "q": "Una empresa quiere que los desarrolladores accedan a AWS, pero nunca con credenciales de larga duración. ¿Qué deberían usar?",
        "wrong": [
          "Usuarios de IAM con claves de acceso rotadas anualmente, según el modelo de despliegue descrito en la pregunta dada",
          "La cuenta raíz con MFA",
          "Grupos de IAM con políticas en línea, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Los roles emiten credenciales temporales vía STS; nunca incrustes claves de acceso en el código ni en EC2."
      },
      "55c875ad-df79-4f48-88e6-7adf30cd3eb6": {
        "a": "Las políticas de identidad se asocian a usuarios, grupos y roles; las políticas de recurso se asocian a recursos como buckets de S3",
        "q": "¿Cuál es la diferencia entre una política de identidad de IAM y una política de recurso?",
        "wrong": [
          "Las políticas de identidad son solo para S3",
          "Las políticas de recurso se asocian a usuarios, en la cuenta en cuestión, para la carga descrita en este caso, en la arquitectura descrita, para los usuarios en cuestión",
          "Las políticas de identidad se asocian a recursos como buckets; las políticas de recurso se asocian a usuarios, grupos y roles, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Las políticas de bucket de S3 y de clave de KMS son políticas de recurso; la mayoría de los demás servicios usan políticas de identidad."
      },
      "02b61685-76c0-4fdc-acd5-fe4c30c56613": {
        "a": "Acceso denegado, sin importar ningún Allow, en la región seleccionada, para el servicio descrito aquí",
        "q": "Un Deny explícito en cualquier política de IAM aplicable resulta en…",
        "wrong": [
          "Acceso permitido si otra política lo permite",
          "Acceso permitido para administradores",
          "Una advertencia, pero el acceso se concede"
        ],
        "x": "La denegación explícita siempre gana en la lógica de evaluación de políticas."
      },
      "f4c05e97-9651-4f78-8f4d-a594b9f8b55a": {
        "a": "Un rol de IAM asociado mediante un perfil de instancia",
        "q": "¿Cómo debería una aplicación en EC2 acceder a un bucket de S3?",
        "wrong": [
          "Incrustar una clave de acceso en la configuración de la aplicación",
          "Usar las credenciales de la cuenta raíz, en la región seleccionada, para el servicio descrito aquí",
          "Abrir el bucket a lectura pública"
        ],
        "x": "La instancia recibe credenciales temporales automáticamente; ninguna clave guardada en disco."
      },
      "1deaf524-d526-494c-b346-bf59477c7168": {
        "a": "El borrado permanente, accidental o malicioso, de versiones de objetos, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Qué protege MFA Delete en S3?",
        "wrong": [
          "Borrar objetos sin versionar, que no tienen copia anterior que restaurar una vez desaparecen",
          "El acceso de lectura pública al bucket",
          "El retraso de replicación entre regiones"
        ],
        "x": "Exige MFA para borrar versiones o cambiar el estado del versionado; debe activarlo la cuenta raíz."
      },
      "7c330c9d-9ec0-49d3-b498-433ec5e5740f": {
        "a": "Asumir un rol con permisos reducidos usando STS, según el modelo de despliegue descrito en la pregunta dada",
        "q": "Un desarrollador necesita acceso de lectura a S3 durante 2 horas para depurar producción. ¿Buena práctica?",
        "wrong": [
          "Crear un usuario de IAM con S3FullAccess",
          "Compartir temporalmente las credenciales raíz",
          "Hacer el bucket público durante 2 horas y luego cerrarlo"
        ],
        "x": "Temporal, de mínimo privilegio y auditable; evita permisos permanentes."
      },
      "2cfed5a0-e669-47ff-a6c8-979340efbfac": {
        "a": "Una barrera de permisos máximos para una entidad de IAM, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Qué es un límite de permisos de IAM?",
        "wrong": [
          "Una regla de firewall de red",
          "Un tipo de grupo de seguridad que filtra el tráfico de red hacia una instancia",
          "Un límite de facturación"
        ],
        "x": "Los permisos efectivos son la intersección del límite y las políticas de identidad."
      },
      "a0d1eeb2-1666-42b9-a29f-5053681eaa6f": {
        "a": "IAM Access Analyzer con hallazgos de acceso sin usar",
        "q": "¿Cómo encuentras permisos de IAM sin usar para ajustar hacia el mínimo privilegio?",
        "wrong": [
          "CloudWatch Logs Insights",
          "Solo reglas de AWS Config, en la arquitectura descrita, para los usuarios en cuestión",
          "Revisión manual en hoja de cálculo, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Analiza CloudTrail para sugerir refinamientos de políticas."
      },
      "aba21b4f-0f5d-4a68-a7e2-fb7ce95a1cdc": {
        "a": "Un rol en la cuenta B que la cuenta A pueda asumir, más una política de bucket que lo permita",
        "q": "Acceso entre cuentas: la Lambda de la cuenta A debe leer el bucket de S3 de la cuenta B. ¿Qué se requiere?",
        "wrong": [
          "Un usuario de IAM en la cuenta A con S3FullAccess, ya que un usuario de la misma cuenta puede llegar a cualquier bucket por nombre",
          "Emparejamiento de VPC entre cuentas",
          "Copiar el bucket a la cuenta A"
        ],
        "x": "Política de confianza en el rol más política de recurso en el bucket; ambos lados deben permitir."
      },
      "cd44a10f-1ecd-4c67-845e-fff1c136b419": {
        "a": "La raíz no puede ser restringida por políticas de IAM y tiene pleno poder",
        "q": "¿Por qué el usuario raíz de AWS debe tener MFA activado y sus claves guardadas?",
        "wrong": [
          "La raíz es más lenta sin MFA, en la arquitectura descrita, para los usuarios en cuestión",
          "MFA es requerido para la facturación, en la región seleccionada, para el servicio descrito aquí",
          "La raíz no puede usar la consola de otro modo, porque la consola misma rechaza el inicio de sesión sin MFA"
        ],
        "x": "Las políticas de IAM no pueden restringir la raíz (las SCP sí, pero solo en cuentas miembro). Activa MFA, nunca uses la raíz a diario y usa roles de administrador de emergencia."
      },
      "6fdc0600-ff5a-4ff8-8068-05b3398729b6": {
        "a": "Acceso central del personal a varias cuentas de AWS y aplicaciones",
        "q": "¿Para qué se usa IAM Identity Center?",
        "wrong": [
          "Gestionar pares de claves EC2, para que los desarrolladores puedan entrar por SSH a instancias de cada cuenta",
          "Cifrar volúmenes EBS",
          "Un concentrador VPN"
        ],
        "x": "Una identidad, conjuntos de permisos por cuenta; reemplaza usuarios de IAM por cuenta."
      },
      "47536848-e027-4368-aa44-eb06de3e5637": {
        "a": "aws:SourceVpce (o aws:SourceVpc)",
        "q": "Una política de bucket de S3 deniega a todos los principales excepto un endpoint de VPC específico. ¿Qué condición lo hace funcionar?",
        "wrong": [
          "Un grupo de seguridad",
          "Una NACL",
          "Un límite de permisos de IAM, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Mantiene el tráfico de S3 fuera de la Internet pública restringiendo qué redes llegan al bucket."
      },
      "b50d886c-8a00-4858-bece-2d41d4b6253a": {
        "a": "Fijar permisos máximos entre cuentas en una organización",
        "q": "¿Qué hacen las políticas de control de servicios (SCP)?",
        "wrong": [
          "Conceder administración a todos los usuarios, en la arquitectura descrita, para los usuarios en cuestión",
          "Reemplazar las políticas de IAM en cada cuenta miembro, en la región seleccionada, para el servicio descrito aquí",
          "Cifrar registros de CloudTrail"
        ],
        "x": "Las SCP nunca conceden permisos; filtran lo que las políticas de identidad pueden permitir."
      },
      "55bb4b7e-a62e-4750-b4bc-5084b31fe775": {
        "a": "Federación OIDC con un rol de IAM (sin secretos almacenados), para la carga de trabajo descrita en el escenario presentado, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "Un pipeline de CI/CD en GitHub Actions debe desplegar en AWS. ¿Enfoque más seguro?",
        "wrong": [
          "Una clave de acceso de larga duración en los secretos del repositorio, rotada una vez al año y compartida por cada ejecución del pipeline",
          "La clave de acceso raíz",
          "Credenciales codificadas en el flujo de trabajo"
        ],
        "x": "Tokens de corta duración vía el proveedor OIDC; nada que rotar ni filtrar."
      },
      "87197014-2226-40e7-8302-438b50e6e423": {
        "a": "Restringir cuándo, dónde y cómo aplica un permiso (IP, MFA, hora, etiquetas)",
        "q": "¿Cuál es el propósito de las condiciones de política de IAM?",
        "wrong": [
          "Cifrar el documento de política para que nadie sin la clave pueda leer lo que permite",
          "Acelerar la evaluación de políticas, según el modelo de despliegue descrito en la pregunta dada",
          "Compartir políticas entre cuentas, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "P. ej., condiciones aws:MultiFactorAuthPresent o aws:SourceIp."
      },
      "0cf5abcf-ae42-4c54-ba07-a2d7859b4b01": {
        "a": "Un grupo de IAM (o rol) con políticas gestionadas asociadas una vez",
        "q": "Dos ingenieros necesitan permisos idénticos que cambian a menudo. ¿Cómo gestionar esto?",
        "wrong": [
          "Copiar políticas en línea a cada usuario, editando cada copia a mano cada vez que cambian los permisos",
          "Compartir un solo usuario de IAM, en la región seleccionada, para el servicio descrito aquí",
          "Usar la cuenta raíz, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Cambia la política en un lugar; los usuarios la heredan."
      },
      "229a006b-f94e-4884-9cc8-94b7b0fa340d": {
        "a": "Quién puede pasar un rol a un servicio de AWS (p. ej., EC2, Lambda), según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Qué controla el permiso iam:PassRole?",
        "wrong": [
          "Pasar dispositivos MFA entre usuarios, para que el nuevo ingeniero los herede",
          "Compartir contraseñas",
          "La replicación entre regiones"
        ],
        "x": "Sin él, un usuario podría escalar asociando un rol privilegiado a un recurso que controla."
      },
      "c87694db-81b7-49e3-9113-45a79025d9d2": {
        "a": "Regularmente (p. ej., cada 90 días), y prefiere roles para eliminar las claves, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Con qué frecuencia deben rotarse las claves de acceso de IAM, según buenas prácticas?",
        "wrong": [
          "Nunca; las claves no caducan, así que una clave emitida una vez sigue válida toda la vida del usuario",
          "Cada 5 años",
          "Solo después de una brecha"
        ],
        "x": "Borra las claves sin usar; rota las claves activas según un calendario."
      }
    }
  },
  "saa-network-security": {
    "title": "VPC y seguridad de red",
    "summary": "Grupos de seguridad frente a NACL, WAF, Shield, PrivateLink y conectividad privada. (Dominio 1)",
    "cards": {
      "0a58b919-2162-4fe9-acfe-616d2b8ea236": {
        "a": "Grupo de seguridad que permite 443 de entrada desde 0.0.0.0/0",
        "q": "Un servidor web en una subred pública debe aceptar HTTPS solo desde Internet. ¿Cómo?",
        "wrong": [
          "NACL que deniega toda salida",
          "Grupo de seguridad que permite todos los puertos, para que HTTPS y cada otro servicio respondan en la misma instancia",
          "No se necesita grupo de seguridad, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Los grupos de seguridad tienen estado y son a nivel de instancia; úsalos como filtro principal."
      },
      "4f42f78c-c03c-42ce-9bf3-5e0a6c2ca37a": {
        "a": "Los grupos de seguridad tienen estado y se asocian a instancias/ENI; las NACL no tienen estado y se asocian a subredes, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Cuál es la diferencia clave entre grupos de seguridad y NACL?",
        "wrong": [
          "Las NACL tienen estado",
          "Los grupos de seguridad se asocian a subredes, filtrando todo el tráfico de cada instancia dentro de la subred a la vez",
          "Son idénticos"
        ],
        "x": "Los grupos de seguridad solo evalúan reglas Allow; las NACL evalúan reglas Allow y Deny numeradas."
      },
      "94e40e02-7640-465f-aada-d7396b6fbfdb": {
        "a": "Grupo de seguridad de la base que permite entrada solo desde el grupo de seguridad de los servidores de aplicación",
        "q": "Una base de datos en una subred privada debe ser alcanzable solo desde servidores de aplicación. ¿Mejor diseño?",
        "wrong": [
          "Abrir el puerto de la base a 0.0.0.0/0",
          "Poner la base de datos en una subred pública",
          "Una NACL en la subred de la base que permite el CIDR de la subred de aplicación en todos los puertos, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Referenciar ID de grupos de seguridad es más robusto que rangos de IP."
      },
      "4c6734f2-8966-4fdb-b87d-ec49eab67562": {
        "a": "Un endpoint de gateway de VPC para S3",
        "q": "¿Cómo pueden las instancias EC2 en subredes privadas llegar a S3 sin atravesar Internet?",
        "wrong": [
          "Una puerta de enlace de Internet",
          "Se requiere una puerta de enlace NAT, enrutando el tráfico hacia Internet y de vuelta a S3",
          "Una conexión VPN"
        ],
        "x": "Los endpoints de gateway son gratuitos y mantienen el tráfico en la red de AWS."
      },
      "46bdd647-7ac2-47c5-b6db-a1b174f2ef3b": {
        "a": "Ataques de capa 7 como inyección SQL y XSS",
        "q": "¿Contra qué protege AWS WAF?",
        "wrong": [
          "Inundaciones DDoS volumétricas, absorbiendo millones de solicitudes por segundo antes de que lleguen a los servidores",
          "Correos de phishing",
          "Malware en EC2"
        ],
        "x": "Asócialo a ALB, CloudFront o API Gateway; usa reglas gestionadas de AWS."
      },
      "caa438a0-d52f-4293-8bf2-f3c5bfc73456": {
        "a": "Standard es protección anti-DDoS automática gratuita; Advanced añade soporte DRT 24/7 y protección de costos",
        "q": "¿Cuál es la diferencia entre AWS Shield Standard y Advanced?",
        "wrong": [
          "Standard es de pago",
          "Advanced es gratuito",
          "Es el mismo servicio, así que el nivel gratuito ya incluye el equipo de respuesta y la protección de costos, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Advanced también trae mitigaciones personalizadas para ataques mayores y sofisticados."
      },
      "8a4097dc-6cb0-443d-b9a7-c1d430959d55": {
        "a": "Shield Advanced para DDoS L3/L4 más WAF para reglas L7",
        "q": "Una aplicación necesita protección anti-DDoS más un firewall de aplicación web. ¿Qué combinación?",
        "wrong": [
          "WAF solo para todo, bloqueando inundaciones e inyecciones por igual",
          "Shield Standard para L7, según el modelo de despliegue descrito en la pregunta dada",
          "Grupos de seguridad para DDoS, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Se complementan en capas distintas."
      },
      "51b94f41-a872-4d10-81aa-e9372ed8a2d2": {
        "a": "VPC de salida con appliances firewall detrás de un Gateway Load Balancer",
        "q": "Una empresa quiere inspeccionar centralmente todo el tráfico saliente de VPC. ¿Qué arquitectura?",
        "wrong": [
          "Abrir toda salida en cada VPC, dejando que cada carga llegue a Internet directamente sin inspección",
          "Una puerta de enlace NAT por subred",
          "Puertas de enlace de Internet en todas partes"
        ],
        "x": "Enruta el tráfico de VPC satélite por la VPC de inspección vía Transit Gateway."
      },
      "819569f2-4ce7-460b-8da2-429943cee3c2": {
        "a": "Conectividad privada a servicios de AWS o SaaS sin exposición a Internet",
        "q": "¿Para qué se usa AWS PrivateLink (endpoints de interfaz de VPC)?",
        "wrong": [
          "Acceso a la Internet pública, llegando al servicio por su endpoint público desde dentro de la VPC",
          "Emparejamiento entre regiones, en la región seleccionada, para el servicio descrito aquí",
          "Un tipo de VPN"
        ],
        "x": "El tráfico permanece en la red de AWS vía interfaces de red del endpoint."
      },
      "a20e53b9-0e0d-4100-97cb-3fcd5f6317de": {
        "a": "El número de regla más bajo primero; la primera coincidencia gana, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿En qué orden se evalúan las reglas NACL?",
        "wrong": [
          "El número más alto primero",
          "Orden aleatorio",
          "Las reglas Deny siempre primero, para que una denegación en cualquier lugar supere todo Allow de la lista"
        ],
        "x": "Usa incrementos pequeños (100, 110) para poder insertar reglas después."
      },
      "73f07dba-0adf-41d6-a9da-bfbd073858f1": {
        "a": "ACL de red, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "Necesitas reglas de denegación explícita en la frontera de la subred. ¿Qué control?",
        "wrong": [
          "Grupo de seguridad, en el marco del escenario descrito en la pregunta planteada",
          "WAF",
          "Tabla de rutas"
        ],
        "x": "Las NACL son el filtro sin estado a nivel de subred con reglas Allow y Deny numeradas; los grupos de seguridad tienen estado y solo Allow, así que no pueden denegar."
      },
      "44fb5110-b827-4ed9-b3bd-f8e0de547c7f": {
        "a": "AWS Client VPN o VPN sitio a sitio hacia la VPC, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "¿Cómo obtienen los usuarios locales acceso privado a un ALB interno?",
        "wrong": [
          "Hacer el ALB orientado a Internet, pública y permanentemente",
          "Usar CloudFront",
          "Abrir el ALB a 0.0.0.0/0"
        ],
        "x": "Client VPN ofrece acceso autenticado con TLS mutuo a recursos de la VPC."
      },
      "a0c49dda-3006-4d21-ab4c-68343b5e17a3": {
        "a": "Anula cualquier política de bucket o ACL que hiciera públicos los buckets",
        "q": "¿Qué hace activar S3 Block Public Access a nivel de cuenta?",
        "wrong": [
          "Cifra todos los objetos, para que su contenido siga secreto aunque una política de bucket los abra",
          "Activa el versionado, en la región seleccionada, para el servicio descrito aquí",
          "Borra los buckets públicos, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Una barrera preventiva; actívala por defecto en cada cuenta."
      },
      "8b3d3967-29a3-49a9-83b2-df07b040660a": {
        "a": "Cambiar su grupo de seguridad para aislarla (quitar entrada y salida)",
        "q": "Una instancia EC2 fue comprometida. ¿Cuál es la contención a nivel de red más rápida?",
        "wrong": [
          "Borrar la VPC, dejando fuera de línea cada instancia, base de datos y balanceador dentro de ella a la vez",
          "Reiniciar la instancia, en la región seleccionada, para el servicio descrito aquí",
          "Ignorarlo"
        ],
        "x": "Más rápido y reversible que terminarla; preserva la instancia para análisis forense."
      },
      "693ed71d-b6e4-43a9-a01e-c0c2ec973e1e": {
        "a": "IAM Access Analyzer",
        "q": "¿Qué servicio señala claves de acceso expuestas y accesos entre cuentas no deseados?",
        "wrong": [
          "GuardDuty, en la arquitectura descrita, para los usuarios en cuestión",
          "Macie",
          "Inspector, que escanea instancias EC2 e imágenes de contenedores en busca de vulnerabilidades de software y rutas de red expuestas"
        ],
        "x": "También valida políticas frente a buenas prácticas."
      },
      "f05a4fd9-7e76-47ac-b5a6-db38c94c57c4": {
        "a": "En varias capas: grupos de seguridad, NACL, WAF y firewalls de host",
        "q": "Para defensa en profundidad, ¿dónde debe ocurrir el filtrado de paquetes?",
        "wrong": [
          "Solo en la NACL",
          "Solo en WAF",
          "El filtrado es innecesario con cifrado, ya que el cifrado protege todo"
        ],
        "x": "Ningún control único debería ser la única barrera."
      },
      "4dccc8d0-3126-45fa-8424-37426e364d17": {
        "a": "Una puerta de enlace NAT (o endpoint de VPC) para salida a Internet desde subredes privadas, en la región seleccionada, para el servicio descrito aquí",
        "q": "Una Lambda en una VPC debe llamar a una API HTTPS de terceros. ¿Qué se requiere?",
        "wrong": [
          "Una puerta de enlace de Internet en la Lambda, conectando la función directamente a la Internet pública",
          "Una IP pública en la Lambda",
          "Nada; Lambda siempre tiene Internet"
        ],
        "x": "Lambda en una VPC pierde el acceso a Internet por defecto; ofrece una ruta de salida."
      },
      "ed47ae68-acc9-43b5-a843-90bb42e3636e": {
        "a": "Condición de política de bucket sobre aws:SourceVpc o aws:SourceVpce",
        "q": "¿Cómo restringes el acceso a S3 para que solo funcione desde tu VPC?",
        "wrong": [
          "Un grupo de seguridad en el bucket, filtrando solicitudes por IP de origen antes de que S3 evalúe la llamada",
          "Una NACL en S3, para la carga de trabajo descrita en el escenario presentado, en la arquitectura descrita, para los usuarios en cuestión",
          "Solo usuarios de IAM, en la región seleccionada, para el servicio descrito aquí, en entorno de producción, para el servicio en cuestión aquí"
        ],
        "x": "Combinado con un endpoint de VPC, S3 nunca atraviesa la Internet pública."
      }
    }
  },
  "saa-data-protection": {
    "title": "Cifrado y protección de datos",
    "summary": "KMS, opciones SSE, Secrets Manager, ACM y protección de S3. (Dominio 1)",
    "cards": {
      "e268ebda-46e8-4688-91e3-47554d679baa": {
        "a": "SSE-S3 usa claves gestionadas por S3; SSE-KMS usa claves de KMS que controlas con pistas de auditoría",
        "q": "¿Cuál es la diferencia entre SSE-S3 y SSE-KMS?",
        "wrong": [
          "SSE-S3 es del lado del cliente, en la cuenta en cuestión, para la carga descrita en este caso, en la región seleccionada, para el servicio descrito aquí",
          "SSE-KMS es gratuito, según los requisitos precisos enunciados en la pregunta dada, según el modelo de despliegue descrito en la pregunta dada",
          "Son idénticos, ambos usando claves que S3 gestiona sin control del cliente ni pista de auditoría, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "SSE-KMS añade registro en CloudTrail del uso de claves y políticas de clave granulares."
      },
      "6cfbd00a-5140-4fd7-97fa-54cc524f924a": {
        "a": "Cuando debes aportar y gestionar tus propias claves de cifrado en cada solicitud",
        "q": "¿Cuándo deberías usar SSE-C en lugar de SSE-S3?",
        "wrong": [
          "Cuando quieres que S3 genere y rote las claves por ti, en la arquitectura descrita, para los usuarios en cuestión",
          "Para rotación automática, en la cuenta en cuestión, para la carga descrita en este caso, en la región seleccionada, para el servicio descrito aquí",
          "SSE-C está obsoleto, para la carga de trabajo descrita en el escenario presentado, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Aportas la clave en cada solicitud; S3 nunca la guarda."
      },
      "c50799a7-33c9-4af0-8cf8-4e061f913aa6": {
        "a": "Datos cifrados con una clave de datos que a su vez está cifrada por una clave maestra de KMS",
        "q": "¿Qué es el cifrado de sobre?",
        "wrong": [
          "Cifrar paquetes de red, envolviendo la clave de cifrado de cada paquete dentro de la clave de sesión TLS que protege la conexión",
          "Doble hash de contraseñas, según los requisitos precisos enunciados en la pregunta dada, según el modelo de despliegue descrito en la pregunta dada",
          "Terminación TLS"
        ],
        "x": "Las claves de datos hacen el cifrado masivo localmente; KMS protege las claves."
      },
      "e15ed8f6-1247-4037-9cca-0a07fb83f060": {
        "a": "Rotación automática para claves simétricas gestionadas por el cliente",
        "q": "Una empresa necesita rotación automática y programada de sus claves de cifrado. ¿Qué función de KMS?",
        "wrong": [
          "Reemplazo manual de claves, creando una clave nueva cada año y recifrando todo a mano",
          "Solo SSE-S3",
          "CloudHSM exclusivamente"
        ],
        "x": "Actívala en la clave gestionada por el cliente; el periodo es configurable (90–2.560 días, un año por defecto) y la rotación es transparente para las aplicaciones."
      },
      "e363ce3a-ef4c-475c-8467-60f7dbf8ccfc": {
        "a": "AWS Secrets Manager con rotación automática, según los requisitos precisos enunciados en la pregunta dada, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "¿Dónde deben guardarse las credenciales de base de datos de una aplicación?",
        "wrong": [
          "Codificadas en el código fuente",
          "En un bucket de S3",
          "En variables de entorno en texto claro, legibles por cualquiera que pueda inspeccionar el proceso en ejecución"
        ],
        "x": "Parameter Store SecureString es más barato para configuración sin rotación; Secrets Manager rota."
      },
      "94634f30-da16-44c4-bf58-29bf7e434e47": {
        "a": "Secrets Manager añade rotación automática y compartición entre cuentas; Parameter Store es más barato para configuración simple, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Secrets Manager frente a Systems Manager Parameter Store?",
        "wrong": [
          "Parameter Store rota secretos",
          "Parameter Store añade rotación automática y compartición entre cuentas; Secrets Manager es más barato para configuración simple",
          "Secrets Manager es gratuito"
        ],
        "x": "Usa Parameter Store para configuración no secreta, Secrets Manager para credenciales."
      },
      "5cca4960-828e-4962-93d1-b54381d1259e": {
        "a": "CloudTrail registra cada llamada a la API de KMS (con SSE-KMS, no SSE-S3)",
        "q": "¿Cómo pruebas quién accedió a una clave de KMS y cuándo?",
        "wrong": [
          "Métricas de CloudWatch",
          "Registros de acceso de S3",
          "No puede auditarse, ya que el uso de claves no deja registro en ninguna parte de la cuenta"
        ],
        "x": "La auditoría del uso de claves es una razón mayor para elegir SSE-KMS sobre SSE-S3."
      },
      "08d6fb5b-6429-44e4-846a-e87a65514cfd": {
        "a": "Certificados TLS públicos gratuitos con renovación automática para servicios de AWS",
        "q": "¿Qué ofrece ACM (Certificate Manager)?",
        "wrong": [
          "Certificados de firma de código, usados para firmar binarios para que los sistemas operativos confíen en el software",
          "Claves SSH",
          "Un servicio DNS"
        ],
        "x": "Úsalo con ALB, CloudFront y API Gateway; CA privada disponible para certificados internos."
      },
      "4a28fa22-081e-486b-8ec8-d4b33a677d18": {
        "a": "Activar el cifrado EBS por defecto en la región (o por volumen con una clave de KMS), en la región seleccionada, para el servicio descrito aquí",
        "q": "Los volúmenes EBS deben cifrarse por cumplimiento. ¿Cómo?",
        "wrong": [
          "Cifrar solo después de la creación, ya que el ajuste de cifrado de un volumen no puede cambiarse mientras existe",
          "EBS no puede cifrarse",
          "Usar almacenamiento de instancia en su lugar"
        ],
        "x": "Las instantáneas de volúmenes cifrados también están cifradas."
      },
      "6427cf99-f4df-4b22-a53c-4bcd55791d63": {
        "a": "Cumplimiento WORM: impedir el borrado o modificación de objetos durante un periodo de retención",
        "q": "¿Para qué se usa S3 Object Lock?",
        "wrong": [
          "Subidas más rápidas",
          "Almacenamiento más barato para objetos que deben guardarse mucho tiempo, en la arquitectura descrita, para los usuarios en cuestión",
          "Compartición pública"
        ],
        "x": "El modo Gobierno permite borrados privilegiados; el modo Cumplimiento bloquea incluso a la raíz."
      },
      "7cfec907-ac3a-4a62-bc18-4cd2d32a2df0": {
        "a": "Los objetos borrados o sobrescritos siguen recuperables como versiones anteriores",
        "q": "¿Cómo ayuda el versionado de S3 contra el ransomware?",
        "wrong": [
          "El versionado cifra objetos, según el modelo de despliegue descrito en la pregunta dada, en el marco del escenario descrito en la pregunta planteada",
          "Impide todos los borrados",
          "Solo sirve para registros, guardando archivos de registro antiguos mientras otros objetos se sobrescriben"
        ],
        "x": "Combínalo con MFA Delete y Object Lock para una protección fuerte."
      },
      "a245fcc2-5468-4004-9f17-2598f9631626": {
        "a": "Política de recurso que controla quién puede usar y administrar la clave",
        "q": "Una política de clave de KMS es una…",
        "wrong": [
          "Política de identidad, asociada a un usuario o rol para concederle permiso de usar la clave",
          "SCP, según los requisitos precisos enunciados en la pregunta dada, en la región seleccionada, para el servicio descrito aquí",
          "Grupo de seguridad, en la cuenta en cuestión, para la carga descrita en este caso, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Administradores de clave frente a usuarios de clave; el uso entre cuentas exige permiso de la política de clave."
      },
      "2adba537-c5ff-4325-82dc-113b519a58c4": {
        "a": "Descubre y clasifica datos sensibles (datos personales, credenciales) en S3",
        "q": "¿Qué hace AWS Macie?",
        "wrong": [
          "Cifra EBS",
          "Gestiona IAM, controlando qué usuarios y roles pueden leer los datos sensibles en S3",
          "Un firewall"
        ],
        "x": "Usa aprendizaje automático; alerta sobre datos sensibles expuestos."
      },
      "62528aa8-927e-4a3e-a4be-4c56dd568a46": {
        "a": "En el ALB o CloudFront, con HTTPS hacia los backends según haga falta",
        "q": "¿Dónde debe terminarse TLS para una aplicación orientada a Internet?",
        "wrong": [
          "En cada EC2 manualmente, en la región seleccionada, para el servicio descrito aquí",
          "TLS es innecesario internamente, ya que el tráfico interno permanece privado",
          "En la puerta de enlace NAT, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Descarga la criptografía de las instancias; ACM ofrece certificados gratuitos."
      },
      "a419bcfe-7508-43da-94d7-910b07d88e0d": {
        "a": "Tomar una instantánea, copiarla con el cifrado activado, restaurar a una instancia nueva",
        "q": "¿Cómo cifras una base de datos RDS existente sin cifrar?",
        "wrong": [
          "Activar una casilla en la base en vivo, cifrando la instancia en ejecución en el sitio sin reinicio",
          "Reiniciar la instancia",
          "Se cifra automáticamente, en la cuenta en cuestión, para la carga descrita en este caso, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "No puedes cifrar una instancia existente en el sitio."
      },
      "d628cacc-ec19-4fdb-9590-461b107157cc": {
        "a": "CloudHSM (HSM dedicado) o KMS con almacén de claves externo",
        "q": "Una empresa debe guardar claves de cifrado en hardware de un solo inquilino. ¿Qué opción?",
        "wrong": [
          "SSE-S3, según el modelo de despliegue descrito en la pregunta dada",
          "Claves por defecto gestionadas por AWS, que corren en hardware dedicado de un solo inquilino para cada cliente",
          "ACM, para la carga de trabajo descrita en el escenario presentado, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "CloudHSM da control exclusivo del hardware; los almacenes de claves personalizados de KMS pueden apoyarse en CloudHSM."
      },
      "54ec26d3-e69c-44a4-bea5-f685cce581c6": {
        "a": "Cifra automáticamente todos los objetos nuevos con SSE-S3 o SSE-KMS",
        "q": "¿Qué hace activar el cifrado por defecto de un bucket de S3?",
        "wrong": [
          "Cifra objetos existentes retroactivamente, recifrando todo lo que ya está en el bucket de una vez",
          "Desactiva el versionado, en la región seleccionada, para el servicio descrito aquí",
          "Hace público el bucket"
        ],
        "x": "Desde enero de 2023, S3 aplica SSE-S3 a todos los objetos nuevos por defecto; fijar el predeterminado del bucket te permite elegir SSE-KMS en su lugar. Aplica a subidas nuevas, no a objetos existentes."
      },
      "7de83cf0-8992-4d6f-a988-571b430fbbf5": {
        "a": "Usar KMS con endpoints FIPS en una región conforme, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "Una aplicación necesita criptografía validada FIPS. ¿Qué consideración de KMS?",
        "wrong": [
          "Solo SSE-S3",
          "Ninguna acción especial, ya que cada endpoint está validado",
          "Desactivar CloudTrail"
        ],
        "x": "Los HSM de KMS están validados FIPS 140-3 Nivel 3, y KMS ofrece endpoints FIPS; comprueba el alcance de cumplimiento de la región."
      }
    }
  },
  "saa-ha-compute": {
    "title": "Cómputo de alta disponibilidad",
    "summary": "Multi-AZ, ALB/NLB, Auto Scaling y enrutamiento de Route 53. (Dominio 2)",
    "cards": {
      "b300be4d-db54-40f6-a412-512a7c3e2078": {
        "a": "Despliegue multi-AZ: ALB entre AZ con un grupo de Auto Scaling que abarca subredes",
        "q": "Una aplicación debe sobrevivir al fallo de una AZ sin intervención manual. ¿Qué diseño?",
        "wrong": [
          "Una sola AZ con respaldos, restaurando toda la pila desde el respaldo si esa AZ falla",
          "Una instancia EC2 grande",
          "Runbook de conmutación manual, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "El ALB enruta alrededor de AZ fallidas; el ASG reemplaza instancias automáticamente."
      },
      "7397e4b5-e76d-4ee2-86de-3945294a6b2c": {
        "a": "Rendimiento extremo, IP estáticas o tráfico TCP/UDP no HTTP, en la región seleccionada, para el servicio descrito aquí",
        "q": "ALB frente a NLB: ¿cuándo elegir NLB?",
        "wrong": [
          "Se necesita enrutamiento por ruta",
          "Se necesita enrutamiento por host",
          "Solo para cargas HTTP, ya que inspecciona rutas y encabezados para enrutar cada solicitud"
        ],
        "x": "El NLB maneja millones de solicitudes por segundo en la capa 4 con latencia ultrabaja."
      },
      "d9da9fee-068c-4a8e-955f-b9a0a62ed938": {
        "a": "Los grupos objetivo comprueban la salud de instancias para el balanceador; Route 53 comprueba endpoints para conmutación DNS",
        "q": "¿Cuál es la diferencia entre comprobaciones de salud de grupo objetivo y de Route 53?",
        "wrong": [
          "Son lo mismo",
          "Route 53 solo comprueba S3, consultando la salud de cada bucket antes de responder cualquier consulta DNS del dominio, en la región seleccionada, para el servicio descrito aquí",
          "Los grupos objetivo comprueban DNS"
        ],
        "x": "Ambos retiran objetivos no saludables de la rotación en su propia capa."
      },
      "1923e875-9398-44c3-bf08-c5158a1eafd4": {
        "a": "Escalado de seguimiento de objetivo sobre ALBRequestCountPerTarget",
        "q": "Un grupo de Auto Scaling debe escalar según el conteo de solicitudes por objetivo. ¿Qué política?",
        "wrong": [
          "Solo escalado programado",
          "Escalado manual por el equipo de guardia",
          "Escalado por pasos solo sobre CPU"
        ],
        "x": "Mantiene carga estable por instancia añadiendo o quitando capacidad."
      },
      "f1148afe-5707-4587-8378-ecd540a25b87": {
        "a": "La termina y lanza un reemplazo desde la plantilla de lanzamiento",
        "q": "¿Cómo reemplaza un ASG una instancia no saludable?",
        "wrong": [
          "Repara el sistema operativo en el sitio y lo reinicia",
          "Reinicia para siempre",
          "Notifica pero no actúa"
        ],
        "x": "Las comprobaciones de salud combinan estado EC2 con comprobaciones ELB opcionales."
      },
      "773419be-942e-4183-8bfc-a37d02b6a286": {
        "a": "Conmutación DNS activo-pasivo a un endpoint de reserva",
        "q": "El enrutamiento de conmutación de Route 53 se usa para…",
        "wrong": [
          "Balanceo de carga igual entre cada endpoint saludable, en la arquitectura descrita, para los usuarios en cuestión",
          "Restricción geográfica",
          "Menor latencia siempre"
        ],
        "x": "Las comprobaciones de salud determinan cuándo cambiar al secundario."
      },
      "3e58a425-69ef-4a2f-941b-285288e5f097": {
        "a": "Despliegues azul/verde y lanzamientos canary vía DNS",
        "q": "El enrutamiento ponderado en Route 53 es útil para…",
        "wrong": [
          "Bloquear países, rechazando respuestas DNS para usuarios en regiones que la aplicación no sirve",
          "Solo conmutación, en la arquitectura descrita, para los usuarios en cuestión",
          "Sitios web estáticos, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Desplaza el 10 % del tráfico a la versión nueva y luego aumenta."
      },
      "430657be-bc08-4aad-a7c3-b8b72f0d8069": {
        "a": "La geolocalización enruta por ubicación del usuario; la geoproximidad enruta por distancia con control de sesgo",
        "q": "¿Enrutamiento por geolocalización frente a geoproximidad?",
        "wrong": [
          "Son idénticos",
          "La geolocalización es más rápida",
          "La geoproximidad necesita CloudFront, ya que solo el CDN sabe a qué distancia está cada usuario de un endpoint"
        ],
        "x": "La geoproximidad puede desplazar tráfico gradualmente entre regiones."
      },
      "1c8ccb68-db2c-43fb-92b5-8a7b9093dfb1": {
        "a": "Las sesiones se pierden cuando las solicitudes llegan a instancias o reemplazos distintos",
        "q": "Una aplicación web con estado guarda sesiones en disco local. ¿Qué se rompe al escalar?",
        "wrong": [
          "Nada se rompe, porque el ALB copia sesiones entre instancias, en la arquitectura descrita, para los usuarios en cuestión",
          "El ALB falla",
          "Las sesiones se replican automáticamente"
        ],
        "x": "Arreglo: guardar sesiones en ElastiCache/DynamoDB, o activar persistencia del ALB."
      },
      "78c0ac00-3597-4582-a1f0-90c4341ecfef": {
        "a": "Pausar el lanzamiento o terminación de instancias para ejecutar acciones personalizadas (calentamiento, drenaje de registros)",
        "q": "¿Cuál es el propósito de los ganchos de ciclo de vida del ASG?",
        "wrong": [
          "Lanzamientos más rápidos, saltando el calentamiento para que las instancias nuevas sirvan tráfico en cuanto arrancan, en la región seleccionada, para el servicio descrito aquí",
          "Instancias más baratas, en la cuenta en cuestión, para la carga descrita en este caso, según el modelo de despliegue descrito en la pregunta dada",
          "Cifrar volúmenes"
        ],
        "x": "P. ej., terminar solicitudes en curso antes de la terminación."
      },
      "f02cd9ae-64b7-4d07-8883-25fde89cdcfa": {
        "a": "El standby Multi-AZ (síncrono) conmuta automáticamente; las réplicas de lectura no",
        "q": "RDS Multi-AZ frente a réplica de lectura: ¿cuál ofrece conmutación automática?",
        "wrong": [
          "Las réplicas de lectura conmutan automáticamente, promoviendo una réplica en cuanto la primaria deja de responder",
          "Ninguno ofrece alta disponibilidad, en la arquitectura descrita, para los usuarios en cuestión",
          "Ambos son idénticos, para la carga de trabajo descrita en el escenario presentado, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Las réplicas de lectura escalan lecturas y pueden promoverse manualmente."
      },
      "70966ed3-563a-4486-9245-5b34323a3f0c": {
        "a": "Al menos dos; tres preferidas",
        "q": "¿Cuántas AZ debe abarcar como mínimo una VPC de producción?",
        "wrong": [
          "Una basta",
          "Todas las AZ de la región, según el modelo de despliegue descrito en la pregunta dada",
          "Las AZ no importan"
        ],
        "x": "Dos AZ sobreviven al fallo de una AZ; tres tolera más y equilibra mejor el ASG."
      },
      "c586326d-cb6d-4ec8-97ce-0c0cd1366f0b": {
        "a": "Desplegar appliances virtuales de terceros (firewalls, IDS) transparentemente",
        "q": "¿Para qué se usa un Gateway Load Balancer?",
        "wrong": [
          "Enrutamiento de tráfico web, enviando solicitudes HTTP al backend correcto según ruta y host",
          "Resolución DNS",
          "Almacenamiento de objetos, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Encapsulación GENEVE; escala appliances con la demanda."
      },
      "3513bf79-d92a-48a5-a623-6476c459a0d8": {
        "a": "Persistencia del grupo objetivo del ALB (cookies por duración)",
        "q": "Una aplicación necesita afinidad de sesión. ¿Dónde se configura?",
        "wrong": [
          "Registros ponderados de Route 53 con TTL corto, en la región seleccionada, para el servicio descrito aquí",
          "Solo CloudFront, en el marco del escenario descrito en la pregunta planteada",
          "Grupos de seguridad, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Prefiere diseño sin estado; usa persistencia solo cuando se requiere."
      },
      "0bef487a-77f9-44ca-95c2-0b6aa43d3abb": {
        "a": "El drenaje de conexiones (retraso de desregistro) les permite completar, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Qué pasa con las solicitudes en curso durante una reducción del ASG?",
        "wrong": [
          "Se matan al instante, cortando cada conexión abierta en cuanto la instancia deja el grupo",
          "Reintentan automáticamente",
          "El ASG se pausa"
        ],
        "x": "300 s por defecto en grupos objetivo del ALB; ajústalo a las necesidades de la aplicación."
      },
      "4a12e448-d616-4e3c-92af-d73a8de9ebfb": {
        "a": "Colocarla tras un ALB en un ASG con min=1/max=1",
        "q": "Una aplicación heredada de una instancia no puede escalar pero debe autorrecuperarse del fallo de una AZ. ¿Cómo?",
        "wrong": [
          "Instancia más grande, en la arquitectura descrita, para los usuarios en cuestión",
          "Más EBS, en la región seleccionada, para el servicio descrito aquí",
          "Nada puede hacerse, ya que una sola instancia no tiene reserva que asuma cuando su AZ falla"
        ],
        "x": "El ASG reemplaza la instancia automáticamente si la AZ o la instancia falla."
      },
      "0a042660-0464-45c6-bdd7-98c84b6d125e": {
        "a": "Comprobaciones de preparación y controles de enrutamiento para conmutación multirregión, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Para qué se usa Route 53 Application Recovery Controller?",
        "wrong": [
          "Un firewall DNS, bloqueando dominios maliciosos antes de que cualquier consulta salga de la VPC",
          "Un CDN",
          "Un servicio de respaldo"
        ],
        "x": "El desplazamiento zonal aleja rápidamente el tráfico de una AZ deteriorada."
      },
      "7983c578-5e6b-415a-8905-d9cffe8e192b": {
        "a": "Recuperación automática si una AZ tiene problemas, sin costo extra",
        "q": "¿Por qué repartir instancias del ASG entre AZ incluso para una carga de desarrollo?",
        "wrong": [
          "Es más caro, porque cada AZ se factura por separado, en la arquitectura descrita, para los usuarios en cuestión",
          "Desarrollo nunca necesita alta disponibilidad, en la región seleccionada, para el servicio descrito aquí",
          "Las AZ son más lentas, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "AZ equilibradas son la buena práctica por defecto."
      }
    }
  },
  "saa-decoupling": {
    "title": "Desacoplamiento con colas y eventos",
    "summary": "SQS, SNS, EventBridge y Step Functions para flujos resilientes. (Dominio 2)",
    "cards": {
      "0d188eca-1ef4-45d5-9c98-bc9b1a491d38": {
        "a": "Cola SQS entre el nivel web y los trabajadores (amortiguación)",
        "q": "Un nivel web recibe picos de tráfico que abruman el backend. ¿Qué patrón absorbe las ráfagas?",
        "wrong": [
          "Instancias EC2 más grandes, en la arquitectura descrita, para los usuarios en cuestión",
          "Llamadas API síncronas, dejando que el nivel web espere cada respuesta del backend antes de responder al usuario",
          "Más ALB, en la cuenta en cuestión, para la carga descrita en este caso, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "La cola desacopla productores de consumidores; los trabajadores escalan independientemente."
      },
      "b846c2c3-b190-482c-93fc-bc773ef56841": {
        "a": "Estándar: orden de mejor esfuerzo, al menos una vez; FIFO: orden estricto y deduplicación",
        "q": "¿Colas SQS estándar frente a FIFO?",
        "wrong": [
          "FIFO es más barato",
          "Estándar garantiza el orden",
          "Son idénticas, ambas entregando cada mensaje exactamente una vez en orden, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "FIFO tiene menor rendimiento (300 TPS por defecto, más en modo por lotes)."
      },
      "c5ce6742-b8e0-42bc-bd86-2bef0894ec6e": {
        "a": "Aislar mensajes que fallan el procesamiento tras el máximo de recepciones, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Para qué sirve una cola de mensajes muertos de SQS?",
        "wrong": [
          "Borrar mensajes antiguos, limpiando todo lo que ha estado en la cola más allá de su periodo de retención",
          "Entrega más rápida",
          "Cifrado"
        ],
        "x": "Te alerta de mensajes venenosos sin bloquear la cola."
      },
      "83ac9964-92c5-40bd-9ebb-efbd25b2db08": {
        "a": "Difusión: un mensaje a muchos suscriptores (modelo de empuje)",
        "q": "¿Cuándo deberías usar SNS en lugar de SQS?",
        "wrong": [
          "Se necesita orden estricto, en la región seleccionada, para el servicio descrito aquí",
          "Trabajadores de extracción que consultan trabajos a su ritmo, en la arquitectura descrita, para los usuarios en cuestión",
          "Se requiere exactamente una vez, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Los temas SNS empujan a colas SQS, Lambda, correo, SMS y endpoints HTTP."
      },
      "d1dcdd31-265a-4bff-bbc5-d97014a324f6": {
        "a": "Un mensaje recibido se oculta durante la espera; si no se borra, reaparece",
        "q": "¿Cómo impiden los tiempos de visibilidad de SQS el procesamiento duplicado?",
        "wrong": [
          "Borran mensajes, según los requisitos precisos enunciados en la pregunta dada, según el modelo de despliegue descrito en la pregunta dada",
          "Cifran mensajes, en la cuenta en cuestión, para la carga descrita en este caso, en el marco del escenario descrito en la pregunta planteada",
          "Ordenan mensajes, clasificando la cola para que cada consumidor los reciba en secuencia"
        ],
        "x": "Pon la espera más larga que el tiempo de procesamiento; usa latidos para trabajos largos."
      },
      "f60f004d-a880-4c78-a58e-8c596bf5a8db": {
        "a": "Step Functions (orquestación por máquina de estados)",
        "q": "Un flujo de pedidos tiene pasos secuenciales con reintentos y aprobación humana. ¿Qué servicio?",
        "wrong": [
          "Solo SQS, encadenando colas para que la salida de cada paso sea la entrada del siguiente",
          "Solo SNS, en la arquitectura descrita, para los usuarios en cuestión",
          "Cron de EC2, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Flujos visuales con manejo de errores, reintentos y estados de espera integrados."
      },
      "517f96a6-fd7b-46d7-8621-b2875946f713": {
        "a": "Enrutamiento por eventos con reglas, filtrado y fuentes de eventos SaaS",
        "q": "EventBridge frente a SNS: ¿cuándo elegir EventBridge?",
        "wrong": [
          "Solo difusión simple, copiando cada evento a cada suscriptor sin filtrado ni reglas",
          "Se necesita FIFO, en la arquitectura descrita, para los usuarios en cuestión",
          "Entrega SMS"
        ],
        "x": "Los buses de eventos enrutan eventos a destinos según patrones; geniales para coreografía."
      },
      "982a2231-613e-4875-a128-6947702fd020": {
        "a": "Manejar entregas duplicadas con seguridad; las colas estándar entregan al menos una vez, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Qué hace idempotentes a los consumidores y por qué SQS lo requiere?",
        "wrong": [
          "SQS nunca duplica",
          "Rechazar mensajes duplicados en la cola; las colas FIFO y estándar entregan ambas exactamente una vez",
          "Solo FIFO lo necesita"
        ],
        "x": "Diseña trabajadores para que reprocesar el mismo mensaje sea inofensivo."
      },
      "0f9e9e3c-6856-498e-93e3-cbbecb2b655c": {
        "a": "Evento S3 → cola SQS → Lambda (amortiguado, con DLQ y reintentos)",
        "q": "Una Lambda procesa subidas de S3 pero el estrangulamiento causa pérdida de datos. ¿Qué lo arregla?",
        "wrong": [
          "Más memoria Lambda, dejando que cada invocación procese lotes mayores antes de que el estrangulamiento entre",
          "Buckets de S3 más grandes, según el modelo de despliegue descrito en la pregunta dada",
          "Desactivar el versionado"
        ],
        "x": "S3→Lambda directo tiene reintentos limitados; una cola absorbe picos."
      },
      "476448bf-7c95-40ea-b71a-590fa1e997d0": {
        "a": "La consulta larga espera hasta 20 s por mensajes, reduciendo costo y latencia",
        "q": "¿Consulta corta frente a larga en SQS?",
        "wrong": [
          "La consulta corta es más barata, ya que vuelve inmediatamente en lugar de mantener la conexión abierta",
          "Sin diferencia",
          "La consulta larga pierde mensajes, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "La consulta larga es casi siempre la elección correcta."
      },
      "1ac5e71d-2382-4944-af55-820818105fca": {
        "a": "Tema SNS con tres suscripciones de colas SQS, según los requisitos precisos enunciados en la pregunta dada, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Cómo difundes un evento de pedido a trabajadores de inventario, facturación y envíos?",
        "wrong": [
          "Una cola SQS compartida, dejando que inventario, facturación y envíos extraigan cada uno los mismos mensajes",
          "Invocaciones Lambda directas",
          "Notificaciones por correo"
        ],
        "x": "Cada equipo consume independientemente; añade o quita suscriptores libremente."
      },
      "f492f4f6-0f88-4734-844d-596f91bdcbdf": {
        "a": "Step Functions con captura/reintento y estados compensatorios",
        "q": "Una saga entre microservicios necesita compensación ante fallos. ¿Qué servicio de AWS?",
        "wrong": [
          "SQS FIFO con una cola de mensajes muertos para fallos, según el modelo de despliegue descrito en la pregunta dada",
          "RDS",
          "CloudFront"
        ],
        "x": "Orquesta transacciones distribuidas con lógica de reversión."
      },
      "96722e8f-5d6c-441d-9400-14b91a7f3ba2": {
        "a": "Invocaciones programadas tipo cron de más de 200 destinos de AWS",
        "q": "¿Para qué se usa EventBridge Scheduler?",
        "wrong": [
          "Iniciar y detener instancias EC2 según un horario solamente, en la región seleccionada, para el servicio descrito aquí",
          "Actualizaciones DNS",
          "Una cola"
        ],
        "x": "Reemplaza las reglas programadas de CloudWatch Events con más flexibilidad."
      },
      "bd059a7e-df84-4bab-9285-0b44bdf03d64": {
        "a": "SQS FIFO con MessageGroupId por cliente",
        "q": "Los mensajes deben procesarse en orden exacto por cliente. ¿Qué diseño?",
        "wrong": [
          "SQS estándar, según el modelo de despliegue descrito en la pregunta dada",
          "SNS, en la arquitectura descrita, para los usuarios en cuestión",
          "Kinesis es la única opción, ya que solo un flujo puede mantener los registros de un cliente en orden"
        ],
        "x": "El orden está garantizado dentro de un grupo; los grupos procesan en paralelo."
      },
      "46aba19d-a9b9-4107-8750-b5c1e009ea21": {
        "a": "SQS con concurrencia de consumidores estrangulada más espera exponencial",
        "q": "¿Cómo manejas una API posterior que limita la tasa de tus trabajadores?",
        "wrong": [
          "Más trabajadores, procesando mensajes más rápido para que la API posterior nunca se abrume",
          "Instancias más grandes, en la arquitectura descrita, para los usuarios en cuestión",
          "Ignorar los límites"
        ],
        "x": "La cola suaviza ráfagas; la espera respeta los límites de la API."
      },
      "06f78a55-09e2-4f48-b694-a997adb96096": {
        "a": "14 días",
        "q": "¿Cuál es el periodo máximo de retención de mensajes SQS?",
        "wrong": [
          "1 día, en la arquitectura descrita, para los usuarios en cuestión",
          "Ilimitado",
          "30 días, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "El predeterminado es 4 días; las DLQ preservan mensajes fallidos para análisis."
      },
      "43cc218a-e766-4e95-af7f-08e8f15c71c7": {
        "a": "Streaming ordenado, reproducible y de alto rendimiento con varios consumidores",
        "q": "¿Cuándo elegirías Kinesis Data Streams sobre SQS?",
        "wrong": [
          "Colas de tareas simples donde cada mensaje va a un trabajador",
          "Bajo rendimiento",
          "Semántica exactamente una vez"
        ],
        "x": "Kinesis retiene registros de 24 h a 365 días y admite analítica en tiempo real."
      },
      "ee59b609-d5f3-49b7-8c3a-ce11d23fa196": {
        "a": "El fallo o lentitud de un componente no se propaga a otros",
        "q": "¿El principal beneficio de resiliencia de una arquitectura desacoplada?",
        "wrong": [
          "Es más barato, en la arquitectura descrita, para los usuarios en cuestión",
          "Es más simple, en la región seleccionada, para el servicio descrito aquí",
          "No se necesita monitoreo, ya que los componentes desacoplados reportan sus propios fallos sin paneles"
        ],
        "x": "Las colas y patrones asíncronos aíslan fallos y permiten escalado independiente."
      }
    }
  },
  "saa-backup-dr": {
    "title": "Respaldo y recuperación ante desastres",
    "summary": "RTO/RPO, estrategias de DR, Aurora Global y automatización de respaldos. (Dominio 2)",
    "cards": {
      "6c5f7ab4-c718-4b28-8337-cb55d7327601": {
        "a": "RTO: qué tan rápido recuperar; RPO: cuánta pérdida de datos es aceptable",
        "q": "¿RTO frente a RPO?",
        "wrong": [
          "Lo mismo, en la cuenta en cuestión, para la carga descrita en este caso, en la arquitectura descrita, para los usuarios en cuestión",
          "El RTO trata del costo, midiendo cuánto cuesta la recuperación misma al negocio por hora",
          "El RPO trata de la velocidad, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "RTO 4 h / RPO 1 h significa de vuelta en línea en 4 horas perdiendo como máximo 1 hora de datos."
      },
      "e6e29700-b4db-4bee-a49c-b4509b1b9e87": {
        "a": "Respaldo y restauración, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Estrategia de recuperación más barata, y la más lenta en recuperar?",
        "wrong": [
          "Multisitio",
          "Espera cálida, con una copia reducida ya funcionando y lista para tomar tráfico",
          "Luz piloto"
        ],
        "x": "Luego luz piloto, espera cálida y multisitio activo/activo en costo y velocidad crecientes."
      },
      "e87dff4b-749e-4725-a799-3a62b58448c7": {
        "a": "Núcleo mínimo (p. ej., base replicada) siempre funcionando; escalar en la conmutación, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Qué es la recuperación de luz piloto?",
        "wrong": [
          "Un entorno duplicado completo funcionando a capacidad de producción en una segunda región",
          "Sin replicación",
          "Respaldos en cinta"
        ],
        "x": "Más rápida que respaldo/restauración, más barata que la espera cálida."
      },
      "c97c378c-4518-436b-8270-291963be10db": {
        "a": "La espera cálida corre reducida; activo/activo corre a plena capacidad en ambos",
        "q": "¿Espera cálida frente a multisitio activo/activo?",
        "wrong": [
          "Son idénticos",
          "La espera cálida es más rápida, ya que su copia reducida ya sirve tráfico real, según el modelo de despliegue descrito en la pregunta dada",
          "Activo/activo es más barato, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Activo/activo tiene RTO casi cero pero aproximadamente el doble de costo."
      },
      "a6f9930c-472d-434c-a2ac-c48095e5c09b": {
        "a": "Copia asíncrona de objetos a otra región para conmutación regional",
        "q": "¿Cómo ayuda la replicación entre regiones de S3 a la recuperación?",
        "wrong": [
          "Es síncrona, así que una región de conmutación siempre guarda una copia exacta de cada objeto",
          "Reemplaza los respaldos, según el modelo de despliegue descrito en la pregunta dada",
          "Solo misma región, para la aplicación concreta de la que se trata en este caso, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Requiere versionado; puede replicar a varios destinos."
      },
      "adb3fbbb-214a-4333-9324-2ab7ab58274c": {
        "a": "Automatizados: retención de 1–35 días con recuperación a un punto en el tiempo; las instantáneas manuales persisten hasta borrarse",
        "q": "¿Respaldos automatizados de RDS frente a instantáneas manuales?",
        "wrong": [
          "Lo manual es automático, según los requisitos precisos enunciados en la pregunta dada, en la arquitectura descrita, para los usuarios en cuestión",
          "Sin diferencia",
          "Lo automatizado dura para siempre, guardando cada respaldo automatizado hasta que alguien lo borra a mano, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Copia instantáneas entre regiones para recuperación."
      },
      "c54a56c0-057b-4bd1-a15f-a2671f64242e": {
        "a": "Respaldo centralizado por políticas entre EC2, RDS, EFS, DynamoDB y S3",
        "q": "¿Para qué se usa AWS Backup?",
        "wrong": [
          "Respaldar solo instancias EC2, mediante AMI, en la región seleccionada, para el servicio descrito aquí",
          "Solo S3",
          "Una herramienta de monitoreo, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "Un horario, retención e informe de cumplimiento para muchos servicios."
      },
      "7d099c5b-a417-48e8-912b-806dbcfc7f4f": {
        "a": "Ejercicios de conmutación en un entorno aislado",
        "q": "¿Cómo pruebas un plan de recuperación sin impactar producción?",
        "wrong": [
          "Nunca probar",
          "Probar en producción, conmutando el sistema real durante horas de negocio para probar que funciona",
          "Confiar en la documentación"
        ],
        "x": "Prueba restauraciones regularmente; respaldos sin probar no son respaldos."
      },
      "b2211c19-51a7-4ea7-be08-809391ed628f": {
        "a": "Réplicas de lectura entre regiones con retraso inferior al segundo y conmutación rápida",
        "q": "Aurora Global Database ofrece…",
        "wrong": [
          "Solo una región, guardando cada réplica en la misma región que el clúster primario, en la arquitectura descrita, para los usuarios en cuestión",
          "Sin réplicas, en la cuenta en cuestión, para la carga descrita en este caso, según el modelo de despliegue descrito en la pregunta dada",
          "Respaldo en cinta, para la carga de trabajo descrita en el escenario presentado, en entorno de producción, para el servicio en cuestión aquí"
        ],
        "x": "RPO de alrededor de 1 segundo, RTO de alrededor de 1 minuto para recuperación regional."
      },
      "2b4af9a7-932b-46c2-8c2d-f81be155992a": {
        "a": "3 copias, 2 medios/tipos, 1 fuera del sitio (p. ej., entre regiones), en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Qué es la regla de respaldo 3-2-1 en términos de AWS?",
        "wrong": [
          "Mínimo 3 regiones",
          "Máximo 2 cuentas",
          "1 respaldo por día, guardando una sola copia diaria sin segundo medio ni copia fuera del sitio"
        ],
        "x": "Versionado de S3 + replicación entre regiones + Backup Vault Lock."
      },
      "f5886df2-32ab-415e-aaf9-315a39404719": {
        "a": "WORM: impide borrar respaldos antes de que expire la retención",
        "q": "¿Cómo ayuda AWS Backup Vault Lock contra el ransomware?",
        "wrong": [
          "Cifra respaldos con una clave que solo el usuario raíz guarda, según el modelo de despliegue descrito en la pregunta dada",
          "Acelera restauraciones, en la arquitectura descrita, para los usuarios en cuestión",
          "Solo es para S3"
        ],
        "x": "Incluso credenciales de administrador comprometidas no pueden borrar puntos de recuperación bloqueados."
      },
      "ce905785-c4d0-4c3c-997e-e770af5ad3db": {
        "a": "Aurora Global Database o tablas globales de DynamoDB, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "Una aplicación necesita RPO de segundos entre regiones para su base de datos. ¿Qué opción?",
        "wrong": [
          "Instantáneas diarias, restaurando la base al estado de ayer tras una caída regional",
          "Versionado de S3",
          "Instantáneas EBS"
        ],
        "x": "Ambos ofrecen replicación multirregión con conmutación rápida."
      },
      "a2dfa0a1-a171-4648-971f-490aa4daa89e": {
        "a": "Pasos exactos, comprobaciones de verificación, plan de reversión y lista de contactos, según el modelo de despliegue descrito en la pregunta dada",
        "q": "¿Qué debe contener un runbook de conmutación?",
        "wrong": [
          "Solo números de teléfono",
          "No se necesita reversión, ya que una conmutación que sale mal puede simplemente dejarse funcionando",
          "Solo el RTO"
        ],
        "x": "Automatiza con Systems Manager o Step Functions donde sea posible."
      },
      "ffef05d1-8625-4cd4-bd38-0a0cd4ea597d": {
        "a": "Pipeline automatizado de AMI (p. ej., EC2 Image Builder) según un horario",
        "q": "¿Cómo mantienes las AMI al día para una recuperación rápida de instancias?",
        "wrong": [
          "Construcciones manuales anuales, reconstruyendo cada imagen a mano una vez al año haya cambiado o no",
          "No se necesitan AMI",
          "Usar almacenamiento de instancia"
        ],
        "x": "AMI obsoletas significan largos parches durante la recuperación."
      },
      "74f5d7fe-50d2-40c7-b277-9262ca9cae86": {
        "a": "El endpoint real de la aplicación, no solo el servidor",
        "q": "Las comprobaciones de salud de Route 53 para conmutación de recuperación deben vigilar…",
        "wrong": [
          "Las métricas de CPU y memoria del servidor, en la región seleccionada, para el servicio descrito aquí",
          "La facturación",
          "Nada"
        ],
        "x": "Conmuta solo cuando la aplicación está realmente no saludable; usa umbrales para evitar oscilaciones."
      },
      "32b980a4-52eb-4bc7-bad5-e94daa7c6133": {
        "a": "Instantánea: copia de disco en un punto en el tiempo; AMI: instantánea más metadatos de lanzamiento",
        "q": "¿Cuál es la diferencia entre una instantánea y una AMI?",
        "wrong": [
          "Son idénticos, en la cuenta en cuestión, para la carga descrita en este caso, en la arquitectura descrita, para los usuarios en cuestión",
          "Las AMI son más baratas, según los requisitos precisos enunciados en la pregunta dada, en la región seleccionada, para el servicio descrito aquí",
          "Las instantáneas lanzan instancias, arrancando un servidor nuevo directamente desde una copia de disco en un punto en el tiempo"
        ],
        "x": "Las AMI lanzan instancias; las instantáneas restauran volúmenes."
      },
      "6f9f4af6-9b1c-41a6-a828-6569d9b7ebbe": {
        "a": "Enrutamiento de conmutación de Route 53 con comprobaciones de salud",
        "q": "Para una aplicación web multirregión activo/pasivo, ¿cómo se conmuta el tráfico?",
        "wrong": [
          "Ediciones DNS manuales, cambiando los registros a mano después de que alguien nota la caída",
          "Solo anycast BGP, en la región seleccionada, para el servicio descrito aquí",
          "Solo CloudFront"
        ],
        "x": "El TTL de DNS controla qué tan rápido cambian los clientes; mantén TTL bajos."
      },
      "66e3a6c6-6c18-4040-869b-e680f3764440": {
        "a": "La región destino necesita acceso a una clave de KMS válida",
        "q": "¿Por qué los datos cifrados con KMS replicados entre regiones deben planificarse con cuidado?",
        "wrong": [
          "El cifrado bloquea la replicación, así que los objetos cifrados no pueden replicarse entre regiones",
          "KMS es global, según el modelo de despliegue descrito en la pregunta dada",
          "No se necesita acción, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Usa claves multirregión o recifra con claves de la región destino."
      }
    }
  },
  "saa-storage": {
    "title": "Selección de almacenamiento",
    "summary": "S3 frente a EBS, EFS y almacenamiento de instancia: elegir el adecuado. (Dominio 3)",
    "cards": {
      "a7eca3c3-dca7-42b6-8f2a-3d9f378d1458": {
        "a": "Amazon EFS, el sistema de archivos compartido gestionado",
        "q": "Una carga necesita almacenamiento de archivos compartido para 100 instancias EC2 entre AZ. ¿Qué servicio?",
        "wrong": [
          "EBS, el almacenamiento de bloque de una instancia, en la región seleccionada, para el servicio descrito aquí",
          "Almacenamiento de instancia efímero",
          "Solo S3, el almacenamiento de objetos"
        ],
        "x": "Sistema de archivos compartido NFS, escala automáticamente, multi-AZ."
      },
      "e77fe7b9-72c1-4226-97ca-4e55642b16ab": {
        "a": "EBS persiste independientemente de la instancia; el almacenamiento de instancia es efímero",
        "q": "EBS frente a almacenamiento de instancia: ¿la diferencia clave de durabilidad?",
        "wrong": [
          "El almacenamiento de instancia está replicado",
          "EBS es efímero",
          "Ambos persisten, pero el almacenamiento de instancia es más rápido y sobrevive a detenciones"
        ],
        "x": "Nunca pongas datos irreemplazables en almacenamiento de instancia."
      },
      "33574013-2cc5-44fb-8dd0-ddd2febe2866": {
        "a": "io2 Block Express, el SSD de IOPS aprovisionadas",
        "q": "¿Qué volumen EBS para una base sensible a la latencia que necesita 64.000 IOPS?",
        "wrong": [
          "gp2, que llega muy por debajo de 64.000 IOPS sin importar cuánto crezca el volumen",
          "st1, el disco duro optimizado para rendimiento, en la región seleccionada, para el servicio descrito aquí",
          "sc1, el disco duro frío"
        ],
        "x": "Latencia inferior al milisegundo y alta durabilidad; gp3 es el predeterminado de propósito general."
      },
      "7a421cba-b5be-4524-874b-9d5ad0b5bb62": {
        "a": "Archivos accedidos rara vez pero que necesitan recuperación en milisegundos",
        "q": "¿Cuándo es EFS Acceso Infrecuente la elección correcta?",
        "wrong": [
          "Archivos calientes, accedidos constantemente y que necesitan la recuperación más rápida que ofrece el sistema de archivos",
          "Solo archivo",
          "Almacenamiento de bloque, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Las políticas de ciclo de vida mueven archivos fríos automáticamente; más barato que Estándar."
      },
      "af6b5b7a-e032-40b8-b5ac-d170dc32ae1c": {
        "a": "Amazon FSx for Windows File Server, el recurso SMB gestionado",
        "q": "Una carga Windows necesita almacenamiento compartido SMB en AWS. ¿Qué servicio?",
        "wrong": [
          "EFS, que sirve los mismos archivos compartidos a clientes Windows por el protocolo SMB",
          "S3, el almacenamiento de objetos, en la arquitectura descrita, para los usuarios en cuestión",
          "EBS, el almacenamiento de bloque"
        ],
        "x": "SMB nativo con integración AD; FSx for Lustre conviene a HPC."
      },
      "76b6f5cf-b59c-46f2-912b-95e026aa48da": {
        "a": "S3, el almacenamiento de objetos del lago de datos",
        "q": "S3 frente a EFS frente a EBS: ¿cuál para un lago de datos consultado por Athena?",
        "wrong": [
          "EBS, el disco de una instancia",
          "EFS, el archivo compartido POSIX",
          "Almacenamiento de instancia efímero, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Almacenamiento de objetos a escala ilimitada; Athena consulta S3 directamente."
      },
      "03fe2aae-e0b4-40c2-9660-8b8b495d562f": {
        "a": "Subidas más rápidas a largas distancias vía ubicaciones de borde de CloudFront",
        "q": "¿Para qué se usa S3 Transfer Acceleration?",
        "wrong": [
          "Descargas más rápidas mediante una caché regional en cada AZ, según el modelo de despliegue descrito en la pregunta dada",
          "Almacenamiento más barato, para los usuarios previstos por el escenario presentado aquí, en la región seleccionada, para el servicio descrito aquí",
          "Cifrado"
        ],
        "x": "Ayuda a subidores distribuidos; combínalo con subida multiparte."
      },
      "c59b00ed-9c57-4625-973c-ac422847c88a": {
        "a": "Subida multiparte (partes paralelas)",
        "q": "¿Cómo aceleras subidas grandes a S3 desde un host?",
        "wrong": [
          "Instancia más grande, empujando más rendimiento de red por un host mayor para subir más rápido",
          "Más buckets",
          "Versionado"
        ],
        "x": "Mejora el rendimiento y la granularidad de reintento para objetos grandes."
      },
      "6873fba3-edfa-4015-b1a6-db6d27c1a2b6": {
        "a": "gp3 desacopla IOPS y rendimiento del tamaño y cuesta menos",
        "q": "EBS gp3 frente a gp2: ¿qué cambió?",
        "wrong": [
          "gp2 es más barato, ya que su precio antiguo da el mismo rendimiento por menos dinero",
          "Sin diferencia",
          "gp3 es disco duro"
        ],
        "x": "3.000 IOPS de base incluidas; aprovisiona extra independientemente."
      },
      "746eda96-b6c6-43bd-81d1-48de7ca12014": {
        "a": "EFS, el sistema de archivos POSIX compartido",
        "q": "Un CMS necesita almacenamiento POSIX compartido entre AZ con bloqueo de archivos. ¿Cuál?",
        "wrong": [
          "S3, el almacenamiento de objetos",
          "EBS Multi-Attach (limitado)",
          "Glacier, el archivo frío"
        ],
        "x": "NFSv4 con fuerte consistencia; se monta en muchas instancias a la vez."
      },
      "3800fa59-7f8c-4a09-8ef6-0aed32555a82": {
        "a": "Transformar objetos de S3 al recuperarlos (redactar datos personales, redimensionar imágenes)",
        "q": "¿Para qué sirve S3 Object Lambda?",
        "wrong": [
          "Subidas más rápidas, empujando objetos al bucket en partes paralelas para más velocidad, según el modelo de despliegue descrito en la pregunta dada",
          "Cifrado, en la cuenta en cuestión, para la carga descrita en este caso, en el marco del escenario descrito en la pregunta planteada",
          "Replicación, para los usuarios previstos por el escenario presentado aquí, en entorno de producción, para el servicio en cuestión aquí"
        ],
        "x": "Sin duplicación de datos; Lambda modifica la respuesta GET."
      },
      "5c78fb7a-aaec-4648-85eb-5eab149925fc": {
        "a": "Híbrido: las aplicaciones locales necesitan almacenamiento de archivo, volumen o cinta respaldado en la nube",
        "q": "¿Cuándo deberías usar AWS Storage Gateway?",
        "wrong": [
          "Aplicaciones solo en la nube, para la carga de trabajo descrita en el escenario presentado, según el modelo de despliegue descrito en la pregunta dada",
          "Nunca",
          "Solo para migrar bases locales a RDS, en la cuenta en cuestión, para la carga descrita en este caso, en el marco del escenario descrito en la pregunta planteada"
        ],
        "x": "File Gateway presenta S3 como NFS/SMB."
      },
      "2839f111-c3ed-41c6-88d4-c187ccc69988": {
        "a": "Respaldos incrementales a nivel de bloque guardados en S3",
        "q": "Las instantáneas de EBS son…",
        "wrong": [
          "Copias completas cada vez, copiando cada bloque del volumen a S3 en cada instantánea",
          "Guardadas en el volumen, según el modelo de despliegue descrito en la pregunta dada",
          "Nunca cifradas"
        ],
        "x": "La primera instantánea es completa; las posteriores guardan solo bloques cambiados."
      },
      "b9f28df5-1d88-4581-8fd3-15a2fa291c95": {
        "a": "EBS Multi-Attach (io1/io2, instancias Nitro, misma AZ), en la arquitectura descrita, para los usuarios en cuestión",
        "q": "¿Cómo pueden dos instancias compartir un volumen EBS para un sistema de archivos en clúster?",
        "wrong": [
          "Cualquier tipo EBS, conectando el mismo volumen a instancias en clúster sin importar tipo o host",
          "Entre AZ",
          "Con S3"
        ],
        "x": "El software de clúster debe manejar escrituras concurrentes."
      },
      "673741ed-76f8-491c-90f8-56c010263114": {
        "a": "Recuperar un subconjunto de filas o columnas de un solo objeto",
        "q": "S3 Select frente a Athena: ¿cuándo es mejor S3 Select?",
        "wrong": [
          "Uniones entre buckets, combinando filas de muchos objetos en distintos buckets en un resultado",
          "Lago de datos completo, según el modelo de despliegue descrito en la pregunta dada",
          "Sin filtrado, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "S3 Select filtra un objeto del lado del servidor; Athena consulta muchos objetos con SQL. Nota que AWS cerró S3 Select a clientes nuevos en julio de 2024 y recomienda Athena o S3 Object Lambda en su lugar."
      },
      "7652c10e-43a1-448e-9bb4-f86c1d3bef6a": {
        "a": "Patrones seguros de lectura inmediatamente después de escribir sin rodeos",
        "q": "¿Qué permite la fuerte consistencia de lectura tras escritura de S3?",
        "wrong": [
          "Solo consistencia eventual, según el modelo de despliegue descrito en la pregunta dada",
          "Los objetos ya no pueden sobrescribirse una vez escritos, en la región seleccionada, para el servicio descrito aquí",
          "Solo para buckets nuevos, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Aplica a todas las operaciones de S3."
      },
      "4631e05f-4a48-415e-b726-e6be13461b2d": {
        "a": "FSx for Lustre, el sistema de archivos HPC",
        "q": "Una granja de renderizado de video necesita espacio temporal compartido de alto rendimiento. ¿Qué FSx?",
        "wrong": [
          "FSx for Windows, el recurso SMB, en la región seleccionada, para el servicio descrito aquí",
          "EFS, el archivo compartido POSIX, en la arquitectura descrita, para los usuarios en cuestión",
          "S3 Estándar, el almacenamiento de objetos, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Optimizado para HPC, se integra con S3 como almacén duradero."
      },
      "a28ad018-56ad-480e-b4d8-ad134f6128fe": {
        "a": "AWS DataSync (en línea) o Snowball (envío sin conexión)",
        "q": "¿Cómo mueves 50 TB desde local a S3 con ancho de banda limitado?",
        "wrong": [
          "Subidas manuales, según el modelo de despliegue descrito en la pregunta dada",
          "Correo, en la región seleccionada, para el servicio descrito aquí",
          "Solo Direct Connect, moviendo los 50 TB completos por el enlace privado sin importar cuánto tarde"
        ],
        "x": "DataSync automatiza y valida; Snowball envía petabytes físicamente."
      }
    }
  },
  "saa-databases": {
    "title": "Selección de bases de datos",
    "summary": "RDS frente a Aurora, DynamoDB y Redshift: el motor adecuado. (Dominio 3)",
    "cards": {
      "a1c28a74-b53a-4176-87fe-dccc1e711062": {
        "a": "DynamoDB, el almacén NoSQL gestionado",
        "q": "Una carga necesita lecturas de un dígito de milisegundos a escala masiva con esquema flexible. ¿Qué base de datos?",
        "wrong": [
          "RDS MySQL relacional, en la arquitectura descrita, para los usuarios en cuestión",
          "Redshift, el almacén analítico, según el modelo de despliegue descrito en la pregunta dada",
          "Aurora relacional, en entorno de producción, para el servicio en cuestión aquí"
        ],
        "x": "Almacén clave-valor/documento NoSQL gestionado."
      },
      "8091565e-260a-46b0-a184-459d49373940": {
        "a": "Necesitas mayor rendimiento, conmutación en menos de 30 s o Global Database",
        "q": "RDS frente a Aurora: ¿cuándo vale Aurora la prima?",
        "wrong": [
          "Siempre más barato, costando menos que RDS para cada carga a cualquier escala",
          "Nunca",
          "Solo para NoSQL, para la carga de trabajo descrita en el escenario presentado, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Aurora replica 6 veces entre 3 AZ con respaldo continuo a S3."
      },
      "6c3e2b88-5651-4442-b5bf-197f32b4392e": {
        "a": "Redshift (almacén de datos analítico)",
        "q": "Una carga de informes ejecuta uniones complejas sobre petabytes. ¿Qué servicio?",
        "wrong": [
          "DynamoDB, ejecutando uniones complejas sobre petabytes con su motor clave-valor",
          "RDS relacional",
          "ElastiCache, la caché en memoria"
        ],
        "x": "Almacenamiento en columnas y MPP para analítica; no para OLTP."
      },
      "836fe897-781f-434e-a40c-a88dbe045e00": {
        "a": "Las réplicas escalan lecturas (asíncronas, promovibles); el standby es para conmutación de alta disponibilidad (síncrono)",
        "q": "¿Cómo difieren las réplicas de lectura de RDS de un standby Multi-AZ?",
        "wrong": [
          "Las réplicas son para conmutación de alta disponibilidad (síncrono); el standby escala lecturas (asíncrono, promovible), en la región seleccionada, para el servicio descrito aquí",
          "El standby escala lecturas",
          "Las réplicas conmutan automáticamente"
        ],
        "x": "Propósitos distintos: rendimiento frente a disponibilidad."
      },
      "17783da4-e0f9-4d6a-a083-7fc0f3161720": {
        "a": "Acceso desigual concentrado en unos pocos valores de clave, en la arquitectura descrita, para los usuarios en cuestión",
        "q": "Diseño de clave de partición de DynamoDB: ¿qué causa particiones calientes?",
        "wrong": [
          "Demasiadas claves, repartiendo solicitudes tan finamente que ninguna partición puede seguir el ritmo",
          "Elementos grandes",
          "Los GSI"
        ],
        "x": "Usa claves de alta cardinalidad; añade fragmentación de escritura para claves calientes."
      },
      "0c3dd8b3-c798-4c96-8c6c-93087d555deb": {
        "a": "Caché en memoria para DynamoDB (lecturas en microsegundos), en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Qué es DynamoDB Accelerator (DAX)?",
        "wrong": [
          "Una herramienta de respaldo, copiando tablas de DynamoDB a S3 según un horario para recuperación ante desastres",
          "Una capa SQL",
          "Replicación entre regiones"
        ],
        "x": "Escritura a través; sin cambios de aplicación más allá del endpoint."
      },
      "47e7f3c2-6c54-4a0a-845b-e2a8fbe54e29": {
        "a": "Uniones complejas, transacciones multitabla o una aplicación SQL existente",
        "q": "¿Cuándo deberías elegir RDS sobre DynamoDB?",
        "wrong": [
          "Escala impredecible, ya que una base relacional absorbe picos repentinos de tráfico mejor que DynamoDB",
          "Acceso clave-valor",
          "Solo serverless"
        ],
        "x": "El modelo relacional encaja con datos estructurados y relacionales."
      },
      "663c4095-f815-4e92-8308-275d16b57012": {
        "a": "Capacidad relacional con escalado automático para cargas variables",
        "q": "¿Para qué sirve Aurora Serverless v2?",
        "wrong": [
          "Instancias de capacidad fija para cargas estables, según el modelo de despliegue descrito en la pregunta dada",
          "NoSQL",
          "Almacenamiento de datos, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Escala en incrementos finos; paga por ACU-segundo."
      },
      "2c65c249-d069-4c08-8f65-6db92b6d3028": {
        "a": "AWS DMS con replicación continua de cambios",
        "q": "Migrar Oracle a Aurora PostgreSQL con mínima caída. ¿Qué servicio?",
        "wrong": [
          "Volcado manual",
          "Sincronización S3, en la región seleccionada, para el servicio descrito aquí",
          "Solo respaldo/restauración, volcando la base y recargándola tras una ventana de mantenimiento"
        ],
        "x": "DMS migra y replica cambios hasta el cambio; SCT convierte el esquema."
      },
      "b99b5194-f7ce-4937-ac46-7f2df8264d66": {
        "a": "Necesitas persistencia, pub/sub, conjuntos ordenados o replicación",
        "q": "ElastiCache Redis frente a Memcached: ¿cuándo Redis?",
        "wrong": [
          "Nunca",
          "Siempre Memcached, ya que su motor más simple maneja también persistencia y replicación",
          "Para SQL, en la cuenta en cuestión, para la carga descrita en este caso, en la arquitectura descrita, para los usuarios en cuestión"
        ],
        "x": "Memcached es más simple para caché pura; Redis es más rico."
      },
      "82f91503-a0bc-44d0-a334-0651270912ea": {
        "a": "Caché DAX más capacidad bajo demanda o con escalado automático, en la región seleccionada, para el servicio descrito aquí",
        "q": "¿Cómo reduces costos de DynamoDB para tráfico de lectura con picos?",
        "wrong": [
          "Aprovisionar capacidad de lectura para el pico y mantenerla ahí",
          "Añadir más índices secundarios globales para repartir las lecturas, en el marco del escenario descrito en la pregunta planteada",
          "Mover la tabla a una clase de instancia más grande"
        ],
        "x": "La caché absorbe picos; evita RCU sobreaprovisionadas."
      },
      "47fedc64-f4b3-4043-97c5-327a0d9bc4e3": {
        "a": "Balancear lecturas entre las réplicas del clúster",
        "q": "¿Para qué se usa un endpoint de lector de Aurora?",
        "wrong": [
          "Escrituras a la primaria",
          "Respaldos del clúster",
          "Solo conmutación"
        ],
        "x": "El endpoint escritor va a la primaria; el lector reparte los SELECT."
      },
      "8a8aa2c7-9dc0-4cda-9eb9-7fb3cdf1fa0a": {
        "a": "Neptune, la base de grafos especializada",
        "q": "Una carga de detección de fraude necesita recorridos de grafos en milisegundos. ¿Qué base de datos?",
        "wrong": [
          "Redshift, el almacén analítico",
          "DynamoDB, el almacén clave-valor, según el modelo de despliegue descrito en la pregunta dada",
          "DocumentDB, el almacén documental, en la región seleccionada, para el servicio descrito aquí"
        ],
        "x": "Base de grafos especializada; los motores relacionales no pueden recorrer eficientemente."
      },
      "3522da3c-d220-4b91-a365-0d6e84af54aa": {
        "a": "Cargas documentales compatibles con MongoDB",
        "q": "DocumentDB es mejor para…",
        "wrong": [
          "Uniones relacionales, ejecutando uniones multitabla entre tablas normalizadas en el almacén documental",
          "Almacén de datos",
          "Caché"
        ],
        "x": "Documentos JSON con esquema flexible en infraestructura gestionada."
      },
      "f9d45b6f-27e3-4ed2-8226-f4883f167f02": {
        "a": "Agrupación de conexiones: reutiliza conexiones a la base entre invocaciones",
        "q": "¿Cómo ayuda RDS Proxy a cargas pesadas en Lambda?",
        "wrong": [
          "Consultas más rápidas, según el modelo de despliegue descrito en la pregunta dada",
          "Instancias más grandes, según los requisitos precisos enunciados en la pregunta dada, en la región seleccionada, para el servicio descrito aquí",
          "Sin beneficio, ya que cada invocación Lambda ya abre su propia conexión barata"
        ],
        "x": "Impide el agotamiento de conexiones por miles de funciones concurrentes."
      },
      "b2da19c7-2858-437d-bd44-2b60270716a5": {
        "a": "Replicación activo-activo multirregión con latencia inferior al segundo",
        "q": "¿Cuál es el propósito de las tablas globales de DynamoDB?",
        "wrong": [
          "Respaldos de tabla",
          "Una sola región, guardando cada copia en una región para que las lecturas nunca crucen una frontera",
          "Caché"
        ],
        "x": "Para aplicaciones distribuidas globalmente que necesitan lecturas y escrituras locales."
      },
      "9afe8b62-c267-4a77-bb2d-132aeac33f1e": {
        "a": "Datos de series temporales (IoT, métricas) con escalonamiento automático",
        "q": "Timestream está diseñado para…",
        "wrong": [
          "Relaciones de grafos entre dispositivos conectados",
          "Documentos JSON",
          "Relacional"
        ],
        "x": "Especializado; más barato que relacional para datos con marca de tiempo."
      },
      "36ebc99a-eef1-4dc6-96b6-663ab4e8b2d5": {
        "a": "Bajo demanda para impredecible/con picos; aprovisionado (+ escalado automático) para estable predecible",
        "q": "¿Elegir entre DynamoDB aprovisionado y bajo demanda?",
        "wrong": [
          "Siempre bajo demanda, según los requisitos precisos enunciados en la pregunta dada, en la arquitectura descrita, para los usuarios en cuestión",
          "Siempre aprovisionado, en la cuenta en cuestión, para la carga descrita en este caso, en el marco del escenario descrito en la pregunta planteada",
          "Sin diferencia, ya que ambos modos cobran el mismo precio por solicitud para cada lectura y escritura, según el modelo de despliegue descrito en la pregunta dada"
        ],
        "x": "Bajo demanda cuesta más por solicitud pero no necesita planificación de capacidad."
      }
    }
  }
};
