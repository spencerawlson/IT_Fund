// Traducción es (español neutro, registro « tú ») de las lecciones
// Terraform & Infrastructure as Code (2/9: tf-iac-basics,
// tf-core-workflow en orden de lecciones, añadidas el 2026-12-22;
// tf-resources … tf-prod-security quedan) — fuente de autoría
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
  }
};
