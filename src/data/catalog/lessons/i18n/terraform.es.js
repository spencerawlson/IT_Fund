// Traducción es (español neutro, registro « tú ») de las lecciones
// Terraform & Infrastructure as Code (9/9: tf-iac-basics …
// tf-prod-security en orden de lecciones, completadas el 2026-12-22) — fuente de autoría
// únicamente, leída por scripts/export-content.mjs. Nunca importar
// desde el código de la aplicación: los cuerpos premium traducidos
// pasan por la API de contenido con derecho de acceso, como el
// inglés. Estructura estrictamente paralela a ../terraform.js — la
// prueba de paridad src/i18n/lessonI18n.test.js lo verifica. Los
// comandos, el código y las siglas quedan en inglés; los
// comentarios y etiquetas se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "tf-iac-basics": {
    "cheatSheet": [
      [
        "IaC",
        "Infraestructura gestionada mediante archivos de configuración versionados y legibles por máquina."
      ],
      [
        "Declarativo",
        "Describe el estado final deseado; la herramienta calcula los pasos."
      ],
      [
        "HCL",
        "HashiCorp Configuration Language; las configuraciones de Terraform usan archivos .tf."
      ],
      [
        "Proveedor (provider)",
        "Plugin que permite a Terraform gestionar una plataforma concreta (AWS, Azure, Kubernetes)."
      ],
      [
        "Recurso",
        "Un bloque que describe un objeto de infraestructura que Terraform gestiona."
      ],
      [
        "Idempotencia",
        "Reaplicar la misma configuración converge en el mismo estado sin cambios extra."
      ],
      [
        "Archivo de estado",
        "terraform.tfstate — relaciona bloques de configuración con ID de recursos reales."
      ],
      [
        "Terraform vs Ansible",
        "Terraform aprovisiona infraestructura declarativamente; Ansible la configura procedimentalmente."
      ]
    ],
    "examples": [
      {
        "code": "# main.tf\nresource \"aws_s3_bucket\" \"logs\" {\n  bucket = \"acme-logs-prod\"\n  tags   = { owner = \"platform\" }\n}\n\n$ terraform init\n$ terraform plan\n  + aws_s3_bucket.logs will be created\nPlan: 1 to add, 0 to change, 0 to destroy.\n$ terraform apply",
        "explanation": "Declaras el estado final deseado; Terraform lo compara con el archivo de estado y la infraestructura real y muestra el plan antes de cambiar nada.",
        "title": "Declarar, planificar, aplicar"
      }
    ],
    "further_reading": [
      {
        "title": "Introducción a Terraform",
        "url": "https://developer.hashicorp.com/terraform/intro"
      },
      {
        "title": "Lenguaje Terraform",
        "url": "https://developer.hashicorp.com/terraform/language"
      },
      {
        "title": "Tutorial de inicio de Terraform con AWS",
        "url": "https://developer.hashicorp.com/terraform/tutorials/aws-get-started"
      }
    ],
    "learn": [
      {
        "body": [
          "Toda infraestructura tiene dos futuros posibles: documentada en la memoria de alguien, o documentada en un repositorio. La infraestructura como código — IaC — es la disciplina de gestionar servidores, redes, almacenamiento y servicios mediante archivos de configuración legibles por máquina, versionados y revisados por pares como el código de aplicación. Cuando un entorno se rompe a las 2 de la madrugada, la solución no es una sesión heroica en la consola; es una pull request.",
          "La recompensa es la repetibilidad. Una configuración que construye staging puede construir producción, porque la descripción es la misma y la máquina la sigue fielmente. Los entornos dejan de desviarse entre sí. Los cambios se revisan antes de ocurrir, se revierten cuando se comportan mal y se auditan mucho después. El conocimiento de la plataforma sigue importando — IaC no te absuelve de entender la nube — pero convierte ese conocimiento en un artefacto que todo el equipo puede leer."
        ],
        "heading": "De los clics al código"
      },
      {
        "body": [
          "Terraform es declarativo. Escribes el estado final deseado — esta VPC, estas subredes, esa base de datos — y Terraform calcula los pasos para llegar allí. Tú dices *qué*; la herramienta averigua *cómo*. Es lo opuesto a un script imperativo, que lista cada comando en orden y se rompe en cuanto la realidad diverge de los supuestos del script.",
          "La recompensa es la idempotencia: aplicar la misma configuración dos veces converge en el mismo resultado, con la segunda ejecución sin cambiar nada. Un script que crea un bucket fallará si el bucket ya existe; una configuración de Terraform que describe un bucket simplemente se asegura de que esté allí. Esa propiedad hace que Terraform sea seguro de ejecutar continuamente — en CI, con horario, por mucha gente — sin miedo a efectos secundarios aplicados dos veces.",
          "Terraform habla HCL, el HashiCorp Configuration Language: legible para humanos, estructurado en bloques, fácil de leer y escribir. Cada archivo terminado en .tf en un directorio se carga y se fusiona en una sola configuración, así que puedes dividir un entorno grande entre main.tf, networking.tf y variables.tf solo por tu propia cordura. A la máquina no le importa; ve un solo grafo."
        ],
        "heading": "Declarativo: describe el destino, no el viaje"
      },
      {
        "body": [
          "Terraform en sí no sabe nada de AWS, Azure o DNS. Todo el conocimiento de las plataformas vive en los proveedores (providers): plugins que traducen las operaciones genéricas de Terraform en llamadas API reales. Un bloque provider configura credenciales y región; los recursos debajo son los objetos reales que gestionas, cada uno descrito en un bloque resource con un tipo y un nombre local. Una aws_instance llamada «web» se convierte en la dirección aws_instance.web, y desde ahí puede referenciarse en cualquier parte.",
          "Terraform recuerda lo que construyó en un archivo de estado, terraform.tfstate. El estado es la correspondencia entre tu configuración y el mundo real: este bloque de recurso corresponde a ese ID de instancia en esa cuenta. Es por eso que un segundo apply no hace nada, por qué Terraform puede mostrarte un plan antes de actuar, y por qué debe protegerse: el estado contiene secretos y la topología completa de tu infraestructura."
        ],
        "heading": "Proveedores, recursos y el archivo de estado"
      }
    ],
    "overview": [
      "Terraform convierte la infraestructura de algo que haces clic en algo que escribes. En lugar de aprovisionar servidores, redes y bases de datos a mano desde una consola, describes la infraestructura que quieres en archivos de configuración, y Terraform la construye, la mantiene y la cambia por ti.",
      "Esta lección cubre qué significa infraestructura como código, por qué el modelo declarativo de Terraform gana frente a los scripts imperativos, el lenguaje HCL que habla, y los proveedores, recursos y archivos de estado que hacen girar toda la máquina."
    ]
  },
  "tf-core-workflow": {
    "cheatSheet": [
      [
        "terraform init",
        "Prepara el directorio de trabajo: proveedores, módulos, backend."
      ],
      [
        "terraform plan",
        "Ensayo en seco: muestra los cambios sin hacerlos."
      ],
      [
        "terraform apply",
        "Ejecuta el plan sobre la infraestructura real (pregunta primero)."
      ],
      [
        "terraform destroy",
        "Elimina todos los recursos rastreados; plan -destroy lo previsualiza."
      ],
      [
        "terraform fmt",
        "Reescribe la configuración al estilo canónico; impone con -check en CI."
      ],
      [
        "terraform validate",
        "Comprobación de sintaxis y coherencia; no toca proveedores ni infraestructura."
      ],
      [
        "+ / ~ / - / -/+",
        "Crear / actualizar en el sitio / destruir / reemplazar (destruir + recrear)."
      ],
      [
        "-auto-approve",
        "Salta la pregunta de confirmación: solo para pipelines CI revisados."
      ],
      [
        "plan -out",
        "Guarda el plan para que apply ejecute exactamente lo revisado."
      ]
    ],
    "examples": [
      {
        "code": "terraform fmt -check\nterraform validate\nterraform plan -out=tfplan\nterraform show -no-color tfplan > plan.txt   # adjuntar a la PR para revisión\nterraform apply tfplan                      # aplica exactamente lo revisado",
        "explanation": "Guardar el plan garantiza que el apply coincide con lo que aprobaron los revisores, aunque el código o la nube cambiaran entretanto.",
        "title": "Archivo de plan en CI"
      }
    ],
    "further_reading": [
      {
        "title": "terraform init — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/init"
      },
      {
        "title": "terraform plan — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/plan"
      },
      {
        "title": "terraform apply — CLI",
        "url": "https://developer.hashicorp.com/terraform/cli/commands/apply"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada sesión de Terraform se abre con terraform init. Prepara el directorio de trabajo: descarga los plugins proveedores que tu configuración declara, instala módulos y configura el backend donde vivirá el estado. Ejecútalo una vez al empezar, y de nuevo cada vez que cambien proveedores, módulos o el backend: un init obsoleto es la fuente de la mitad de los errores confusos.",
          "Luego viene terraform plan, el ensayo en seco. El plan compara tu configuración deseada con el estado actual e imprime la diferencia: qué se crearía, actualizaría o destruiría. Nada toca la nube. Es el momento en que un humano revisa el cambio — en una pull request, en la salida de CI, en un terminal — y es el hábito más importante del mundo Terraform: nunca apliques lo que no has leído.",
          "Por último, terraform apply ejecuta el plan sobre la infraestructura real. Muestra el plan una vez más y pide confirmación, porque aplicar es el punto de no retorno. En automatización puedes pasar -auto-approve para saltar la pregunta, lo que es exactamente tan peligroso como suena: bien en un pipeline que ya revisó el plan, imprudente en cualquier otro sitio."
        ],
        "heading": "init, plan, apply: los tres tiempos"
      },
      {
        "body": [
          "La salida del plan es un pequeño lenguaje en sí, y dominarlo rinde. Un + junto a un recurso significa que se creará. Un ~ significa actualizado en el sitio: el recurso sobrevive, cambian uno o más argumentos. Un - significa destruido. Y -/+ significa reemplazado: destruido y recreado, porque cambiaste un argumento que la plataforma trata como inmutable, como la AMI de un tipo de instancia en algunos proveedores.",
          "El reemplazo merece respeto. Es la forma que tiene el plan de decirte que habrá un hueco: el objeto viejo muere antes de que el nuevo viva. Cuando ese hueco significa interrupción, usa create_before_destroy en el bloque lifecycle, o reconsidera el cambio. El plan es Terraform negociando contigo; léelo como un contrato.",
          "Para mayor seguridad, guarda el plan con terraform plan -out=planfile y luego ejecuta terraform apply planfile. El apply ejecuta exactamente el plan que revisaste: sin deriva entre previsualización y ejecución, sin sorpresas de un estado que se movió mientras leías."
        ],
        "heading": "Leer el plan"
      },
      {
        "body": [
          "Dos comandos mantienen honesta una base de código. terraform fmt reescribe tus archivos al estilo canónico — sangría coherente, signos igual alineados — para que los diffs muestren cambios reales en lugar de ruido de formato. Ejecútalo antes de cada commit, o impone terraform fmt -check en CI para que el código sin formato nunca se fusione.",
          "terraform validate comprueba que la configuración es sintácticamente válida e internamente coherente: las referencias se resuelven, los argumentos requeridos están presentes, los tipos encajan. No habla con ningún proveedor ni toca infraestructura, lo que lo hace rápido y perfecto para CI. Validate responde «¿está bien formado?»; solo plan puede responder «¿es prudente?».",
          "Y cuando el entorno ha cumplido su propósito, terraform destroy lo derriba todo: un apply dirigido a un estado deseado vacío. Planifica primero, pregunta primero y elimina cada recurso rastreado. Previsualiza una destrucción igual que previsualizas todo lo demás: terraform plan -destroy muestra exactamente qué desaparecería."
        ],
        "heading": "Higiene: fmt, validate, destroy"
      }
    ],
    "overview": [
      "El ritmo diario de Terraform son tres comandos: init, plan, apply. Forman un bucle — preparar, previsualizar, ejecutar — que hace que los cambios de infraestructura sean revisables antes de tocar nada real.",
      "Esta lección recorre el flujo de principio a fin: qué hace cada comando, cómo leer la salida del plan, por qué fmt y validate pertenecen a CI, y cómo destruir y previsualizar con seguridad."
    ]
  },
  "tf-resources": {
    "cheatSheet": [
      [
        "Dirección de recurso",
        "type.name, p. ej. aws_instance.web: identificador único en la configuración."
      ],
      [
        "Referencia",
        "type.name.attribute pasa valores y crea una dependencia implícita."
      ],
      [
        "Dependencia implícita",
        "Orden que Terraform deduce de las referencias; no hace falta declararla."
      ],
      [
        "depends_on",
        "Orden explícito para dependencias que ninguna referencia puede expresar."
      ],
      [
        "Fuente de datos",
        "Búsqueda de solo lectura de infraestructura existente: data.<type>.<name>.<attr>."
      ],
      [
        "Argumento vs atributo",
        "Los argumentos son entradas que defines; los atributos son valores exportados tras la creación."
      ],
      [
        "Bloque terraform",
        "Configura el propio Terraform: versiones, proveedores, backend."
      ],
      [
        "required_providers",
        "Fija las versiones de los proveedores (p. ej. \"~> 5.0\") para que las versiones no puedan sorprenderte."
      ],
      [
        "~> 5.1",
        "Restricción pesimista: >= 5.1, < 6.0 (usa ~> 5.1.0 para solo parches)."
      ]
    ],
    "examples": [
      {
        "code": "resource \"aws_vpc\" \"main\" { cidr_block = \"10.0.0.0/16\" }\n\nresource \"aws_subnet\" \"app\" {\n  vpc_id     = aws_vpc.main.id      # dependencia implícita\n  cidr_block = \"10.0.1.0/24\"\n}\n\ndata \"aws_ami\" \"al2023\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n  filter {\n    name   = \"name\"\n    values = [\"al2023-ami-*-x86_64\"]\n  }\n}",
        "explanation": "Referenciar aws_vpc.main.id le dice a Terraform que cree primero la VPC. Las fuentes de datos leen objetos existentes sin gestionarlos.",
        "title": "Las referencias crean dependencias"
      }
    ],
    "further_reading": [
      {
        "title": "Recursos de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/resources"
      },
      {
        "title": "Proveedores de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/providers"
      },
      {
        "title": "Fuentes de datos de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/data-sources"
      }
    ],
    "learn": [
      {
        "body": [
          "Un bloque de recurso tiene dos etiquetas: resource \"aws_instance\" \"web\" nombra primero el tipo y luego un nombre local que tú eliges. Juntos forman una dirección —aws_instance.web— que identifica el objeto de forma única en cualquier otro lugar de la configuración. Los tipos vienen del proveedor; los nombres son tuyos, así que hazlos descriptivos: «web» supera a «i1».",
          "Los recursos se hablan mediante referencias. Escribir aws_vpc.main.id dentro de un bloque de subred hace dos cosas a la vez: pasa el ID de la VPC a la subred y le dice a Terraform que la subred depende de la VPC. Ese segundo efecto —la dependencia implícita— es el genio silencioso del diseño. Terraform construye un grafo de cada referencia y crea los recursos en el único orden que funciona, sin que escribas nunca «primero esto, luego aquello».",
          "Las entradas y salidas de un bloque tienen nombres distintos por una razón. Los argumentos son lo que defines: el ami, el instance_type, las etiquetas. Los atributos son lo que Terraform aprende tras la creación: el id, la public_ip, el arn. Escribes argumentos; lees atributos. Confundir los dos es el error de principiante más común, y los mensajes de error te lo enseñarán rápido."
        ],
        "heading": "Bloques, direcciones y referencias"
      },
      {
        "body": [
          "Las dependencias implícitas cubren casi todo, porque casi toda relación de orden puede expresarse como una referencia. Pero algunas dependencias son reales sin ser referenciales: un recurso que debe existir primero por razones operativas, sin que ningún atributo fluya entre ellos. Para esos casos, depends_on declara el orden explícitamente.",
          "Trata depends_on como un bisturí, no como un hábito. Sembrarlo por todas partes oculta la verdadera forma de tu grafo y hace las configuraciones más difíciles de leer: un revisor debería poder ver por qué las cosas están ordenadas siguiendo las referencias. Recurre a él solo cuando Terraform genuinamente no puede deducir lo que tú sabes."
        ],
        "heading": "Cuando el grafo necesita ayuda: depends_on"
      },
      {
        "body": [
          "No todo en tu mundo lo gestiona tu configuración, y no todo debería hacerlo. Una fuente de datos es una búsqueda de solo lectura: data \"aws_ami\" \"latest\" pide al proveedor que encuentre una AMI existente y expone su ID como data.aws_ami.latest.id. Terraform nunca la crea, actualiza ni destruye: solo lee.",
          "Las fuentes de datos son la forma en que las configuraciones se mantienen desacopladas. En lugar de codificar un ID de AMI que se pudre, buscas «la última imagen de Amazon Linux 2023» en el momento del plan. En lugar de duplicar un ID de VPC entre equipos, la configuración de un equipo lo expone y otro lo lee. El patrón mantiene cada configuración dueña de exactamente lo que debe poseer, y toma prestado el resto.",
          "Dos bloques de mantenimiento completan el panorama. El bloque terraform configura el propio Terraform: el required_version, los required_providers con sus fijaciones de versión y el backend. Fija las versiones de tus proveedores con restricciones como ~> 5.0, porque un proveedor sin fijar es una promesa de que la versión de mañana se comportará exactamente como la de hoy, y ninguna versión mantiene esa promesa para siempre."
        ],
        "heading": "Fuentes de datos: leer lo que no gestionas"
      }
    ],
    "overview": [
      "Los recursos son los sustantivos de Terraform: los servidores, buckets y registros que gestionas. Las fuentes de datos son sus contrapartes de solo lectura: ventanas a la infraestructura que existe fuera de tu configuración.",
      "Esta lección cubre cómo se direccionan y referencian los bloques de recursos, cómo Terraform deduce el orden a partir de esas referencias, cuándo declarar las dependencias explícitamente y cómo las fuentes de datos te permiten consumir información que no posees."
    ]
  },
  "tf-variables": {
    "cheatSheet": [
      [
        "Bloque variable",
        "Declara una entrada; se referencia como var.<name>."
      ],
      [
        "Precedencia de valores",
        "-var > -var-file > terraform.tfvars/*.auto.tfvars > TF_VAR_* > predeterminado > pregunta."
      ],
      [
        "terraform.tfvars",
        "Valores de variables cargados automáticamente; otros .tfvars necesitan -var-file."
      ],
      [
        "TF_VAR_name",
        "Fuente en variable de entorno para variables de entrada; buena para secretos de CI."
      ],
      [
        "local.<name>",
        "Expresión con nombre calculada una vez, reutilizada internamente; no es una entrada."
      ],
      [
        "output",
        "Valor expuesto tras el apply; la API de la configuración hacia los llamantes."
      ],
      [
        "sensitive = true",
        "Oculta solo en la salida CLI: el estado aún guarda texto plano."
      ],
      [
        "nullable = false",
        "Prohíbe null para que siempre se use el valor predeterminado."
      ]
    ],
    "examples": [
      {
        "code": "variable \"environment\" {\n  type = string\n  validation {\n    condition     = contains([\"dev\", \"staging\", \"prod\"], var.environment)\n    error_message = \"environment debe ser dev, staging o prod.\"\n  }\n}\nvariable \"db_password\" {\n  type      = string\n  sensitive = true      # oculto en la salida del plan (aún guardado en el estado)\n}\noutput \"bucket_arn\" { value = aws_s3_bucket.logs.arn }",
        "explanation": "La validación falla rápido ante una entrada mala. sensitive oculta los valores en la salida pero no en el estado, así que protege el archivo de estado.",
        "title": "Variable tipada con validación"
      }
    ],
    "further_reading": [
      {
        "title": "Variables de entrada de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/variables"
      },
      {
        "title": "Valores de salida de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/outputs"
      },
      {
        "title": "Valores locales de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/values/locals"
      }
    ],
    "learn": [
      {
        "body": [
          "Una variable de entrada se declara con un bloque variable: un nombre y, opcionalmente, un tipo, un valor predeterminado y una descripción. Dentro de la configuración la lees como var.region. La declaración es un contrato: esta configuración necesita una región, y esto es lo que pasa si no proporcionas una.",
          "Los valores llegan mediante una precedencia bien definida. Una bandera -var explícita gana; luego los archivos -var-file; luego terraform.tfvars y *.auto.tfvars, que se cargan automáticamente; luego las variables de entorno con prefijo TF_VAR_; y por último, si la variable no tiene valor predeterminado y nada suministró un valor, Terraform pregunta interactivamente, o falla directamente en CI, donde no hay nadie a quien preguntar. La estratificación es deliberada: valores predeterminados confirmados para lo ordinario, variables de entorno para los secretos, banderas para lo excepcional.",
          "Los tipos son tu sistema de alerta temprana. Declarar type = string o una forma de objeto más rica significa que los errores aparecen en el momento de validate, con un mensaje claro, en lugar de en el momento del apply contra una cuenta real de la nube. Los tipos disponibles —string, number, bool, list, set, map, object, tuple— cubren todo, desde un nombre de región hasta una especificación completa de subred."
        ],
        "heading": "Entradas: variables y de dónde vienen los valores"
      },
      {
        "body": [
          "Los valores locales son expresiones con nombre calculadas una vez y reutilizadas: local.common_tags, referenciado como local.common_tags donde se necesite. No son entradas —nadie los pasa—, son la forma de dejar de repetirte dentro de una configuración. Un prefijo de nombres calculado, un mapa de etiquetas fusionado, una lista derivada: si lo escribes dos veces, hazlo un valor local.",
          "Las salidas van en la dirección opuesta: valores que una configuración expone después del apply. Un bloque output publica algo —el nombre DNS de un balanceador de carga, el punto de conexión de una base de datos—, visible mediante terraform output y, crucialmente, consumible por los módulos padre. Las salidas son la API de tu infraestructura: definen de qué pueden depender los llamantes, y todo lo demás permanece interno.",
          "Marcar una variable o salida sensitive = true la oculta en la salida del plan y del apply, lo que mantiene los secretos fuera de los registros de CI y del desplazamiento del terminal. Pero entiende precisamente lo que no hace: no cifra el valor en el estado. El estado aún lo guarda en texto plano. Sensitive es un control de visualización, no un control de seguridad: la protección real es un backend remoto cifrado con acceso restringido."
        ],
        "heading": "Valores locales y salidas: el cableado interno"
      },
      {
        "body": [
          "Marcar una variable o salida `sensitive = true` la oculta en la salida del plan y del apply, pero Terraform aún escribe el valor en el archivo de estado en texto plano. Trata el estado como sensible: guárdalo en un backend remoto cifrado con acceso restringido, y nunca confirmes `terraform.tfstate` ni archivos `.tfvars` que contengan secretos en el control de versiones.",
          "Mejor aún, mantén los secretos fuera de las variables. Léelos en el momento del apply desde un gestor de secretos con una fuente de datos (por ejemplo `aws_secretsmanager_secret_version`), o deja que el servicio los genere y gestione; muchos recursos de AWS pueden crear y rotar una contraseña de base de datos en Secrets Manager por ti. Terraform 1.10 añadió valores y recursos efímeros, que se usan durante una ejecución pero nunca se guardan en el plan ni en el estado, y 1.11 añadió argumentos de solo escritura con el mismo fin."
        ],
        "heading": "Manejar secretos y valores sensibles"
      }
    ],
    "overview": [
      "Los valores codificados hacen las configuraciones frágiles; cada entorno termina siendo una bifurcación. Las variables, los valores locales y las salidas son la forma en que las configuraciones de Terraform se vuelven reutilizables: el mismo código, parametrizado para desarrollo, pruebas y producción.",
      "Esta lección cubre las variables de entrada y de dónde vienen sus valores, los valores locales para la reutilización interna, las salidas para exponer resultados y lo único que todo el mundo entiende mal sobre los valores sensibles."
    ]
  },
  "tf-expressions": {
    "cheatSheet": [
      [
        "condition ? a : b",
        "Condicional ternario; mantén las ramas simples."
      ],
      [
        "Expresiones for",
        "[for x in list : f(x)] transforma listas; { } construye mapas."
      ],
      [
        "Splat [*]",
        "aws_instance.web[*].id: un atributo de cada instancia."
      ],
      [
        "length()",
        "Número de elementos para listas, mapas, cadenas."
      ],
      [
        "lookup(map, key, default)",
        "Lectura de mapa con un valor predeterminado de respaldo."
      ],
      [
        "coalesce(a, b, c)",
        "Primer argumento no nulo, no vacío."
      ],
      [
        "jsondecode / jsonencode",
        "Convertir entre texto JSON y valores de Terraform."
      ],
      [
        "templatefile(path, vars)",
        "Renderizar un archivo plantilla con variables inyectadas."
      ],
      [
        "try()",
        "Primer argumento que se evalúa sin error."
      ],
      [
        "${ ... }",
        "Interpolación de cadenas; prefiere referencias desnudas donde funcionen."
      ]
    ],
    "examples": [
      {
        "code": "variable \"buckets\" {\n  default = { logs = \"GLACIER\", media = \"STANDARD_IA\" }\n}\nresource \"aws_s3_bucket\" \"b\" {\n  for_each = var.buckets\n  bucket   = \"acme-${each.key}\"\n}\noutput \"names\" { value = [for k, b in aws_s3_bucket.b : b.bucket] }",
        "explanation": "for_each indexa las instancias por nombre (aws_s3_bucket.b[\"logs\"]), así que quitar una entrada no desplaza ni recrea las demás, a diferencia de count.",
        "title": "for_each sobre un mapa"
      }
    ],
    "further_reading": [
      {
        "title": "Expresiones de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/expressions"
      },
      {
        "title": "Funciones de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/functions"
      },
      {
        "title": "Metaargumento for_each de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/for_each"
      }
    ],
    "learn": [
      {
        "body": [
          "El condicional ternario —condition ? a : b— es el if de Terraform, y pertenece exactamente a los lugares donde un recurso entero sería excesivo. var.prod ? \"m5.large\" : \"t3.micro\" elige un tipo de instancia según el entorno en una línea. Mantén las ramas simples; si el condicional se extiende, la lógica probablemente merece un valor local o una entrada de módulo en su lugar.",
          "Las expresiones for transforman colecciones: [for s in var.names : upper(s)] toma una lista y devuelve una lista con cada elemento en mayúsculas. Cambia los corchetes por llaves y construyes un mapa en su lugar. Son el caballo de batalla para convertir una forma de datos en otra: una lista de CIDR de subredes en un mapa indexado por zona de disponibilidad, un conjunto de puertos en reglas de grupo de seguridad.",
          "La expresión splat es el caso común hecho conciso. aws_instance.web[*].id recoge el id de cada instancia del recurso, exactamente como si hubieras escrito la expresión for en forma larga. Cuando veas [*], léelo como «cada uno de estos, dame ese atributo»: es el idioma para difundir las salidas de un recurso a muchos consumidores."
        ],
        "heading": "Ramificar y transformar"
      },
      {
        "body": [
          "Terraform incluye una biblioteca estándar de funciones, y una docena de ellas hace la mayor parte del trabajo. length() cuenta elementos. lookup(map, key, default) lee con un respaldo. coalesce(a, b, c) devuelve el primer argumento que no es ni null ni vacío: el patrón «usa esto, si no aquello». jsondecode() y jsonencode() cruzan la frontera entre el texto JSON y los valores de Terraform. templatefile(path, vars) renderiza una plantilla de archivo —scripts user-data, documentos de política— con variables inyectadas.",
          "Dos merecen atención especial para la programación defensiva. try() evalúa sus argumentos en orden y devuelve el primero que no da error, lo que doma los atributos opcionales que pueden no existir. can() es su hermana booleana para la validación. Juntas permiten a las configuraciones tolerar los bordes irregulares de los datos reales de los proveedores sin colapsar.",
          "La interpolación de cadenas —incrustar ${ ... } dentro de comillas— lo pega todo: \"web-${var.env}\". Una cuestión de etiqueta: donde una referencia desnuda funciona, úsala. name = var.prefix es más limpio que name = \"${var.prefix}\", y el Terraform moderno te lo dirá. La interpolación es para componer, no para decorar."
        ],
        "heading": "Funciones que vale la pena memorizar"
      },
      {
        "body": [
          "Algunos recursos contienen bloques anidados repetidos, como las reglas ingress de un grupo de seguridad. Un bloque `dynamic` los genera desde una colección: `dynamic \"ingress\" { for_each = var.ports  content { from_port = ingress.value  to_port = ingress.value  protocol = \"tcp\"  cidr_blocks = [\"10.0.0.0/8\"] } }`. Úsalo con moderación: unos pocos bloques explícitos son más fáciles de leer que un bucle astuto.",
          "Cuando una expresión se complica, pruébala antes de usarla en un recurso. `terraform console` abre un indicador interactivo donde puedes evaluar funciones y variables contra tu configuración; por ejemplo, `cidrsubnet(\"10.0.0.0/16\", 8, 2)` devuelve `10.0.2.0/24`. Funciones como `try()` y `can()` manejan valores opcionales, y `lookup(map, key, default)` lee un mapa con un respaldo."
        ],
        "heading": "Bloques dynamic y probar expresiones"
      }
    ],
    "overview": [
      "Las configuraciones de Terraform no son documentos estáticos: calculan. Las expresiones te permiten ramificar según el entorno, transformar colecciones y construir cadenas a partir de variables, todo dentro de HCL.",
      "Esta lección cubre la caja de herramientas de expresiones: condicionales, expresiones for, el atajo splat, las funciones integradas que realmente usarás y la interpolación bien hecha."
    ]
  },
  "tf-state-backends": {
    "cheatSheet": [
      [
        "Estado",
        "terraform.tfstate: la correspondencia entre la configuración y la infraestructura real."
      ],
      [
        "Backend",
        "Dónde se guarda el estado y cómo se coordinan las operaciones (s3, remote, etc.)."
      ],
      [
        "Bloqueo de estado",
        "Impide que applies simultáneos corrompan el estado compartido."
      ],
      [
        "terraform state list",
        "Cada dirección de recurso rastreada: el inventario gestionado."
      ],
      [
        "terraform state mv",
        "Renombrar una dirección en el estado sin destruir el recurso."
      ],
      [
        "terraform state rm",
        "Dejar de gestionar un recurso; el objeto real sobrevive."
      ],
      [
        "terraform import",
        "Traer un recurso existente bajo la gestión de Terraform."
      ],
      [
        "Deriva",
        "La infraestructura real cambió fuera de Terraform; el plan detecta, el apply reconcilia."
      ],
      [
        "terraform_remote_state",
        "Fuente de datos de solo lectura para compartir salidas entre pilas."
      ],
      [
        "Nunca edites el estado a mano",
        "Usa los comandos de estado; nunca confirmes el estado en git."
      ]
    ],
    "examples": [
      {
        "code": "terraform {\n  backend \"s3\" {\n    bucket       = \"acme-tfstate\"\n    key          = \"network/prod.tfstate\"\n    region       = \"eu-west-1\"\n    encrypt      = true\n    use_lockfile = true    # Terraform 1.10+; no hace falta tabla DynamoDB\n  }\n}",
        "explanation": "El estado remoto compartido y cifrado permite a un equipo trabajar de forma segura; el bloqueo impide que dos applies se ejecuten a la vez. Activa el versionado del bucket para recuperarte de errores.",
        "title": "Estado remoto con bloqueo nativo de S3"
      }
    ],
    "further_reading": [
      {
        "title": "Estado de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/state"
      },
      {
        "title": "Backends de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/backend"
      },
      {
        "title": "Estado remoto de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/state/remote"
      }
    ],
    "learn": [
      {
        "body": [
          "Un archivo de estado en la portátil de un ingeniero es un pasivo disfrazado. Diverge en el momento en que dos personas aplican, filtra secretos a cualquiera con el disco y no puede ser la única fuente de verdad para un equipo. El estado remoto —en S3, Terraform Cloud o cualquier backend compatible— pone una copia autoritativa donde cada ejecución puede alcanzarla, con cifrado y control de acceso que la portátil nunca tuvo.",
          "Pero el estado compartido introduce un nuevo modo de fallo: dos applies compitiendo, cada uno leyendo el mismo estado, cada uno escribiendo su propia versión, uno sobrescribiendo silenciosamente al otro. El bloqueo de estado lo impide. Antes de una operación que escribe el estado, Terraform toma un bloqueo; cualquiera que intente la misma operación espera o falla rápido. El backend S3, por ejemplo, se coordina mediante DynamoDB o el bloqueo nativo de S3. Un bloqueo atascado tras una ejecución que se estrelló es el único momento en que pensarás en desbloquear a mano, e incluso entonces, confirma primero que ningún apply está realmente en curso.",
          "El bloque backend declara ambas mitades de esto: dónde vive el estado y cómo se coordinan las operaciones. Es la rara pieza de configuración de Terraform que no puede parametrizarse a sí misma: el backend debe conocerse antes de que cualquier otra cosa se ejecute, así que solo toma valores literales."
        ],
        "heading": "Por qué estado remoto, y por qué bloqueado"
      },
      {
        "body": [
          "Un puñado de comandos hace legible el estado. terraform state list imprime cada dirección de recurso rastreada: un inventario rápido de lo que Terraform cree poseer. Cuando la realidad y la creencia divergen, esa divergencia tiene un nombre: deriva. Alguien cambió un grupo de seguridad en la consola; un plan o un refresh detecta la deriva, y el siguiente apply la reconcilia. La deriva no es corrupción: es información, y Terraform está diseñado para absorberla.",
          "A veces la propia correspondencia necesita cirugía, y para eso hay bisturíes, no martillos. terraform state mv renombra la dirección de un recurso en el estado —después de refactorizar un módulo, digamos— para que Terraform no destruya y recree un objeto perfectamente bueno solo porque su dirección cambió. terraform state rm quita una dirección del estado sin tocar el recurso real, para el día en que decidas que Terraform debería dejar de gestionar algo. Y terraform import trae un recurso existente, construido a mano, bajo gestión: escribes la configuración correspondiente, importas el ID al estado y desde entonces Terraform lo posee.",
          "La única regla: nunca edites terraform.tfstate a mano. El archivo es una base de datos con invariantes que tu editor no puede ver; una coma extraviada o un ajuste bienintencionado puede corromper la correspondencia de formas que aparecen horas después como reemplazos misteriosos. Usa los comandos de estado: existen precisamente para que nunca necesites el editor.",
          "Siguen dos corolarios. Nunca confirmes el estado en git: contiene secretos, ID cambiantes y la topología completa de tu infraestructura: un objetivo principal disfrazado de control de versiones. Y comparte valores entre configuraciones con terraform_remote_state, la fuente de datos de solo lectura que permite a una pila consumir las salidas de otra sin que ninguna posea a la otra."
        ],
        "heading": "Leer, reparar y respetar el estado"
      },
      {
        "body": [
          "Refactorizar el código cambia las direcciones de los recursos, y Terraform destruiría en caso contrario la dirección antigua y crearía una nueva. Un bloque `moved` le dice que el recurso fue renombrado: `moved { from = aws_instance.web  to = aws_instance.app }`. El plan muestra entonces un movimiento, no un reemplazo. Los bloques moved son revisables en las pull requests, lo que los hace más seguros que ejecutar `terraform state mv` a mano.",
          "Para traer infraestructura existente bajo Terraform, usa un bloque `import` con la dirección del recurso y su ID, luego ejecuta `terraform plan -generate-config-out=generated.tf` para producir una configuración inicial. Revisa y limpia el código generado antes de aplicar. Para dejar de gestionar un recurso sin eliminarlo, usa un bloque `removed` (Terraform 1.7+) o `terraform state rm`. Haz una copia de seguridad del estado, y asegúrate de que el versionado esté activado para el bucket del backend, antes de cualquier cambio manual de estado."
        ],
        "heading": "Mover e importar recursos de forma segura"
      }
    ],
    "overview": [
      "El estado es la memoria de Terraform: la correspondencia entre tu configuración y la infraestructura real que gestiona. Todo lo que Terraform hace —planificar, aplicar, destruir— es una conversación con el estado.",
      "Esta lección explica por qué los equipos mantienen el estado remoto y bloqueado, cómo funcionan los backends, los comandos para inspeccionar y reparar el estado, y la única regla que nunca debes romper."
    ]
  },
  "tf-modules": {
    "cheatSheet": [
      [
        "Módulo",
        "Contenedor reutilizable de archivos .tf; cada configuración es el módulo raíz."
      ],
      [
        "Bloque module",
        "Llama a un módulo: module \"name\" { source = \"...\" }; las salidas se leen como module.name.<output>."
      ],
      [
        "source",
        "Ruta local, dirección de registro o URL git."
      ],
      [
        "Fijación de versión",
        "Fija las versiones de los módulos para que las versiones no puedan cambiar la infraestructura inesperadamente."
      ],
      [
        "output",
        "Cómo un módulo expone valores a su llamante."
      ],
      [
        "Buen límite",
        "Unidad cohesiva, contrato de entrada/salida claro: «una vpc», no «toda la prod»."
      ],
      [
        "Composición",
        "Los módulos pueden llamar a módulos; mantén el árbol poco profundo."
      ],
      [
        "Registro",
        "registry.terraform.io: catálogo público de proveedores y módulos."
      ],
      [
        "Configuración del proveedor",
        "Vive en el módulo raíz; los hijos reciben proveedores explícitamente."
      ]
    ],
    "examples": [
      {
        "code": "module \"vpc\" {\n  source  = \"terraform-aws-modules/vpc/aws\"\n  version = \"~> 5.8\"          # >= 5.8, < 6.0\n  name    = \"prod\"\n  cidr    = \"10.0.0.0/16\"\n  azs             = [\"eu-west-1a\", \"eu-west-1b\"]\n  private_subnets = [\"10.0.1.0/24\", \"10.0.2.0/24\"]\n}\noutput \"vpc_id\" { value = module.vpc.vpc_id }",
        "explanation": "Fijar la versión del módulo significa que las actualizaciones son deliberadas; las salidas del módulo se leen como module.<name>.<output>.",
        "title": "Llamar a un módulo versionado"
      }
    ],
    "further_reading": [
      {
        "title": "Módulos de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/modules"
      },
      {
        "title": "Registro de Terraform",
        "url": "https://developer.hashicorp.com/terraform/registry"
      },
      {
        "title": "Desarrollar módulos",
        "url": "https://developer.hashicorp.com/terraform/language/modules/develop"
      }
    ],
    "learn": [
      {
        "body": [
          "Llamas a un módulo con un bloque module: module \"vpc\" { source = \"./modules/vpc\" } más los argumentos de entrada que el módulo declare. Dentro, el módulo los lee como var.algo; fuera, lees sus resultados como module.vpc.<output>. La simetría es toda la idea: los módulos toman entradas y devuelven salidas, exactamente como las funciones, y el módulo raíz es solo la llamada más externa.",
          "El argumento source es notablemente flexible: una ruta local para el código que posees, una dirección de registro como \"terraform-aws-modules/vpc/aws\" para código de la comunidad, una URL git para cualquier otra cosa. Sea cual sea la fuente, fija la versión. Un módulo sin fijar es una invitación permanente a que la versión de otra persona rediseñe tu infraestructura de la noche a la mañana: las restricciones de versión son el seguro más barato del ecosistema.",
          "Los módulos se componen. Un módulo puede llamar a otros módulos, formando un árbol enraizado en tu configuración. La disciplina es mantener el árbol poco profundo y cada nodo honesto: un módulo vpc que construye una red, un módulo app que despliega un servicio. El anidamiento profundo convierte el árbol en un laberinto; la composición plana mantiene cada capa legible."
        ],
        "heading": "Llamar y componer"
      },
      {
        "body": [
          "Un buen límite de módulo es una unidad cohesiva con un contrato claro: «una VPC», no «toda la producción». La prueba es si puedes describir lo que hace en una frase y listar sus entradas en una mano. Un recurso por módulo suele ser demasiado fino; un módulo para todo es solo el módulo raíz disfrazado.",
          "La configuración del proveedor pertenece al módulo raíz. Los módulos hijos deberían declarar lo que necesitan y recibir proveedores explícitamente cuando deban, pero las credenciales, las regiones y los alias viven en la parte superior, donde un revisor puede ver todo el radio de impacto en un solo lugar. Un módulo hijo que configura silenciosamente su propio proveedor es un módulo hijo que te sorprenderá exactamente en el entorno equivocado.",
          "El Registro público de Terraform en registry.terraform.io es donde viven los módulos de la comunidad, con la autoría verificada marcada. Trata los módulos del registro como cualquier dependencia de terceros: lee el código fuente, fija la versión y prefiere los aburridos y ampliamente usados. Un módulo con diez mil descargas y un README claro ha sido depurado por extraños en tu nombre."
        ],
        "heading": "Diseñar módulos que vale la pena reutilizar"
      },
      {
        "body": [
          "Un módulo usado por muchos equipos necesita pruebas. `terraform validate` detecta errores de sintaxis y de tipo; `terraform test` (Terraform 1.6+) ejecuta archivos `.tftest.hcl` que planifican o aplican el módulo con entradas de prueba y verifican aserciones sobre el resultado, como que el bucket tenga el cifrado activado. Los bloques `validation` de variables y las comprobaciones `precondition` y `postcondition` dentro de los recursos dan a los usuarios errores claros en el momento del plan.",
          "Publica los módulos con una versión para cada cambio, siguiendo el versionado semántico: parche para correcciones, menor para adiciones compatibles hacia atrás, mayor para cambios que rompen. Incluye un README con entradas, salidas y un ejemplo, y un `versions.tf` que declare las versiones requeridas de Terraform y de los proveedores. Los llamantes fijan entonces un rango como `~> 2.3` y actualizan deliberadamente."
        ],
        "heading": "Probar y publicar módulos"
      }
    ],
    "overview": [
      "Un módulo es la unidad de reutilización de Terraform: una carpeta de archivos de configuración con un contrato claro de entradas y salidas. Cada configuración que hayas escrito ya es un módulo: el módulo raíz. Los módulos con nombre solo te permiten usar el patrón deliberadamente.",
      "Esta lección cubre llamar módulos, elegir fuentes, el versionado, diseñar buenos límites y dónde pertenece la configuración del proveedor."
    ]
  },
  "tf-meta-lifecycle": {
    "cheatSheet": [
      [
        "count",
        "N copias indexadas count.index; frágil cuando la lista cambia de forma."
      ],
      [
        "for_each",
        "Una instancia por clave de mapa/conjunto; identidades estables: prefiérelo a count."
      ],
      [
        "each.key / each.value",
        "Clave y valor actuales dentro de un recurso for_each."
      ],
      [
        "create_before_destroy",
        "Orden de reemplazo: nuevo recurso primero, sin hueco de inactividad."
      ],
      [
        "prevent_destroy",
        "Terraform da error antes que destruir; barandilla para recursos críticos."
      ],
      [
        "ignore_changes",
        "Dejar de reconciliar los atributos listados tras la creación."
      ],
      [
        "Bloque dynamic",
        "Generar bloques anidados repetidos desde una colección."
      ],
      [
        "Provisioners",
        "Último recurso: imperativos, no rastreados en el estado; prefiere cloud-init o herramientas de configuración."
      ],
      [
        "terraform_data",
        "Reemplazo moderno de null_resource; hogar limpio para soluciones basadas en disparadores."
      ]
    ],
    "examples": [
      {
        "code": "resource \"aws_db_instance\" \"main\" {\n  # ...\n  lifecycle {\n    prevent_destroy       = true          # el plan da error si fuera a destruirse\n    ignore_changes        = [tags[\"LastBackup\"]]\n  }\n}\nresource \"aws_instance\" \"web\" {\n  # ...\n  lifecycle { create_before_destroy = true }\n}",
        "explanation": "prevent_destroy protege los recursos con estado de un reemplazo accidental; create_before_destroy evita el tiempo de inactividad cuando un recurso debe recrearse.",
        "title": "Reglas de ciclo de vida"
      }
    ],
    "further_reading": [
      {
        "title": "Metaargumento lifecycle de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle"
      },
      {
        "title": "Metaargumento depends_on de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/depends_on"
      },
      {
        "title": "Metaargumento count de Terraform",
        "url": "https://developer.hashicorp.com/terraform/language/meta-arguments/count"
      }
    ],
    "learn": [
      {
        "body": [
          "El metaargumento count crea N copias de un recurso, cada una direccionable como <resource>[0], <resource>[1], y así sucesivamente, con count.index disponible dentro. Es simple y perfectamente adecuado cuando las copias son verdaderamente intercambiables: tres workers idénticos, digamos. Pero count tiene un corazón frágil: quita el elemento del medio de la lista y todo lo que sigue se reindexa, lo que Terraform lee como un trasiego de destruir y recrear sobre recursos que en realidad nunca cambiaron.",
          "for_each existe para corregir exactamente eso. Crea una instancia por clave en un mapa o conjunto, direccionada por claves estables en lugar de posiciones: <resource>[\"api\"], <resource>[\"worker\"]. Dentro, each.key y each.value exponen la entrada actual. Quita «worker» del mapa y solo el worker se destruye; el resto mantiene sus identidades. Prefiere for_each siempre que las instancias tengan nombres, lo que en producción es casi siempre."
        ],
        "heading": "Muchos desde uno: count y for_each"
      },
      {
        "body": [
          "El bloque lifecycle gobierna los momentos que Terraform manejaría en caso contrario de forma contundente. create_before_destroy = true invierte el orden de reemplazo: el nuevo recurso se crea antes de que el antiguo muera, cerrando el hueco que en caso contrario significaría tiempo de inactividad. Es la diferencia entre una actualización progresiva y una interrupción disfrazada de plan.",
          "prevent_destroy = true es el instinto opuesto hecho declarativo: Terraform dará error antes que destruir este recurso, punto final. Ponlo en las cosas que no pueden volver: bases de datos de producción, buckets de estado, las llaves del reino. No hace inmortal al recurso; hace que destruirlo sea un acto consciente y deliberado en lugar de un accidente.",
          "ignore_changes le dice a Terraform que deje de reconciliar atributos específicos tras la creación: etiquetas que otro sistema muta, digamos, o una contraseña que una rotación externa maneja. Úsalo quirúrgicamente: los atributos ignorados son invisibles para la detección de deriva, que es el punto, pero también el riesgo. Ignora el atributo, nunca el recurso."
        ],
        "heading": "Lifecycle: barandillas para los momentos peligrosos"
      },
      {
        "body": [
          "Un bloque dynamic genera bloques anidados repetibles desde una colección —una docena de reglas ingress desde una lista de puertos, por ejemplo— de la forma en que for_each genera recursos. Mantiene las configuraciones DRY precisamente donde copiar y pegar se reproduciría en caso contrario: dentro de las estrofas repetidas que solo difieren en valores.",
          "Los provisioners merecen su reputación de último recurso, y la razón es arquitectónica: son comandos imperativos que solo se ejecutan en el momento de crear o destruir, y Terraform no rastrea sus efectos en el estado. Un provisioner que instala software no deja registro de haberlo hecho; el siguiente plan no puede verlo, el siguiente ingeniero no puede auditarlo. Prefiere recursos de proveedores, datos user-data de cloud-init o una herramienta de configuración adecuada: cualquier cosa cuyos resultados vivan en el mundo que Terraform entiende. Cuando nada más encaja, el recurso terraform_data (sucesor del antiguo null_resource) al menos da a la solución alternativa un hogar limpio, sin proveedor."
        ],
        "heading": "Bloques dynamic y la advertencia sobre los provisioners"
      }
    ],
    "overview": [
      "La mayoría de los recursos se declaran una vez y existen una vez. Los metaargumentos son la forma de romper esa regla con intención: crear muchas copias, controlar el comportamiento de reemplazo y generar bloques repetitivos, todo sin copiar y pegar.",
      "Esta lección cubre count y for_each, las barandillas del bloque lifecycle, los bloques dynamic y por qué los provisioners son la herramienta de último recurso."
    ]
  },
  "tf-prod-security": {
    "cheatSheet": [
      [
        "Espacios de trabajo",
        "Múltiples estados con nombre para una configuración; conveniencia, no aislamiento."
      ],
      [
        "Aislamiento de entornos",
        "Configuraciones, estado y cuentas separados por entorno para límites reales."
      ],
      [
        "terraform import",
        "Traer recursos existentes no gestionados bajo la gestión de Terraform."
      ],
      [
        "Políticas como código",
        "Sentinel/OPA: barandillas automatizadas de planes (sin buckets públicos, regiones aprobadas)."
      ],
      [
        "tfsec / Checkov / Trivy",
        "Escáneres estáticos que detectan configuración insegura antes del apply."
      ],
      [
        "Credenciales de CI",
        "Secretos inyectados de corta vida u OIDC; nunca claves confirmadas."
      ],
      [
        "Orden del pipeline",
        "fmt/validate → plan (guardar) → escaneo de políticas+seguridad → apply filtrado de ese plan."
      ],
      [
        "Reversión",
        "Revierte la configuración en git y aplica; no hay comando terraform rollback."
      ],
      [
        "Protección del estado",
        "Cifra, restringe el acceso, versiona el bucket: el estado contiene secretos y topología."
      ]
    ],
    "examples": [
      {
        "code": "$ terraform plan -out=tfplan && terraform show -json tfplan > plan.json\n$ checkov -f plan.json\nCheck: CKV_AWS_18 \"Ensure the S3 bucket has access logging enabled\"\n  FAILED for resource: aws_s3_bucket.logs\n$ trivy config .",
        "explanation": "Los escáneres de políticas detectan ajustes inseguros antes del apply. Ejecútalos en el pipeline y usa roles OIDC para CI en lugar de claves de nube guardadas.",
        "title": "Escanear y filtrar un plan"
      }
    ],
    "further_reading": [
      {
        "title": "Variables de Terraform Cloud",
        "url": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/variables"
      },
      {
        "title": "Backend S3",
        "url": "https://developer.hashicorp.com/terraform/language/backend/s3"
      },
      {
        "title": "Tareas de ejecución de HCP Terraform",
        "url": "https://developer.hashicorp.com/terraform/cloud-docs/workspaces/settings/run-tasks"
      }
    ],
    "learn": [
      {
        "body": [
          "Los espacios de trabajo dan a una configuración múltiples estados con nombre: terraform workspace new staging, y el mismo código ahora gestiona un segundo entorno, con terraform.workspace exponiendo el nombre actual para la lógica condicional. Son convenientes para variantes ligeras: el arenero de un desarrollador, un banco de pruebas de corta vida.",
          "Pero los espacios de trabajo no son aislamiento. Comparten la configuración, el backend y las credenciales; un error en un espacio de trabajo está a un error tipográfico del estado de otro. Para una separación real de entornos —desarrollo frente a pruebas frente a producción— prefiere configuraciones separadas con estado separado, backends separados e idealmente cuentas separadas. Los espacios de trabajo son una conveniencia para variantes; los límites son para producción.",
          "Sea cual sea la disposición, hay que dar cuenta del pasado. La infraestructura construida a mano antes de que llegara Terraform no desaparece; terraform import la trae bajo gestión. Escribes la configuración para que coincida con la realidad, importas el ID del recurso al estado y desde ese momento Terraform lo posee. El Terraform moderno incluso admite bloques import, así que la propia importación vive en el código y se revisa como todo lo demás."
        ],
        "heading": "Entornos: espacios de trabajo y sus límites"
      },
      {
        "body": [
          "Los humanos revisan los planes; las máquinas también deberían. Las políticas como código —Sentinel, OPA o el equivalente nativo de tu nube— evalúan cada plan contra reglas antes de permitir el apply: sin buckets de almacenamiento públicos, solo regiones aprobadas, etiquetas obligatorias. Una política violada hace fallar la ejecución de la forma en que una prueba fallida hace fallar una compilación, y la retroalimentación llega cuando es más barata: antes de crear nada.",
          "Los escáneres estáticos como tfsec, Checkov y Trivy desempeñan un papel complementario: leen tus archivos de configuración y señalan patrones inseguros —grupos de seguridad abiertos, almacenamiento sin cifrar, registro ausente— con la especificidad de un linter. Ejecútalos en cada pull request, junto a fmt y validate. Entre las puertas de políticas y los escáneres, los errores obvios nunca llegan a un revisor humano, lo que deja a los revisores libres para pensar en los no obvios."
        ],
        "heading": "Barandillas antes del apply: políticas y escaneo"
      },
      {
        "body": [
          "Un pipeline seguro de Terraform tiene una forma fija. Primero, fmt y validate: ¿está bien formado? Luego plan, guardado en un archivo: ¿qué cambiaría exactamente? Luego escaneos de políticas y seguridad contra ese plan: ¿está permitido? Luego un humano revisa la salida del plan en la pull request. Y por último, apply ejecuta el plan guardado exacto —no un plan nuevo, el revisado— para que lo aprobado sea lo que sucede.",
          "Las credenciales en este pipeline vienen de secretos inyectados de corta vida o de la federación OIDC, nunca del repositorio. Codificar una clave en un archivo .tf no es un atajo; es una brecha con un hash de confirmación. Y cuando algo sale mal, recuerda que no hay comando terraform rollback: reviertes la configuración en el control de versiones y aplicas el estado anterior del código. El historial de git es el botón de deshacer: una razón más para que cada cambio fluya por él.",
          "Protege el estado como las joyas de la corona, porque eso es lo que es: secretos, topología, el mapa completo de tu infraestructura. Cífralo en reposo, restringe quién puede leerlo y activa el versionado en el bucket de almacenamiento para que un estado corrupto pueda rebobinarse. Ejecuta terraform plan en cada pull request incluso cuando nada parece relacionado con Terraform: el plan es barato, y la sorpresa que detecta nunca lo es."
        ],
        "heading": "El pipeline en el que puedes confiar"
      }
    ],
    "overview": [
      "Escribir Terraform es la mitad fácil. Ejecutarlo en producción —de forma segura, repetidamente, con otros humanos— es la disciplina de la que trata esta lección: aislamiento, importar el pasado, barandillas automatizadas y pipelines que hacen del camino seguro el camino fácil.",
      "Esta lección cubre los espacios de trabajo y sus límites, traer la infraestructura existente bajo gestión, las políticas como código, el escaneo de seguridad y la anatomía de un pipeline CI/CD de Terraform en el que puedes confiar."
    ]
  }
};
