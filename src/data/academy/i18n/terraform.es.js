// Traducción es (español neutro, registro « tú ») de los mazos
// Terraform tf-iac-basics … tf-prod-security (9 mazos, 93 tarjetas,
// 3 rompecabezas) — tramo de tarjetas del 2026-12-22, que
// acompaña las lecciones Terraform traducidas (9/9). FUENTE DE
// AUTORÍA ÚNICAMENTE: leída por scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el paquete público).
// Regla del UUID compartido: cada traducción cubre el UUID inglés
// de la misma tarjeta (el progreso se clavea por UUID), nunca un
// UUID nuevo ni un rev aumentado. Comandos, código y siglas quedan
// en inglés. Rangos de longitud de la respuesta correcta casi
// uniformes, dentro de la guarda 20–30 % del exportador. Títulos y
// resúmenes tomados del tramo catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "tf-iac-basics": {
    "title": "Fundamentos de IaC y Terraform",
    "summary": "Qué es la infraestructura como código y dónde encaja Terraform.",
    "cards": {
      "08df06f3-5cf2-4015-a277-d65a15391023": {
        "a": "Infraestructura gestionada mediante archivos de configuración",
        "q": "¿Qué es la infraestructura como código (IaC)?",
        "wrong": [
          "Un lenguaje de programación para escribir aplicaciones",
          "Un proveedor en la nube, alquilando servidores por hora",
          "Un tipo de máquina virtual"
        ],
        "x": "La configuración se versiona, se revisa y es reproducible como el código de aplicación."
      },
      "0d0ea476-5035-4f8e-831e-520b48b494ea": {
        "a": "Declarativo: describes el estado final deseado",
        "q": "¿Terraform es declarativo o imperativo?",
        "wrong": [
          "Imperativo: listas cada paso en orden",
          "Ambos por igual, mitad declarativo y mitad imperativo",
          "Ninguno; es orientado a eventos, reaccionando a cambios, en estas condiciones"
        ],
        "x": "Tú dices *qué* quieres; Terraform averigua los pasos para llegar allí."
      },
      "1650c52d-a7bd-4640-ac22-2f6f7086d697": {
        "a": "HCL (HashiCorp Configuration Language), en este contexto",
        "q": "¿Qué lenguaje usa la configuración de Terraform?",
        "wrong": [
          "YAML, el formato de datos basado en sangría",
          "Python, el lenguaje de programación de propósito general, en la situación descrita",
          "XML, el lenguaje de marcado con ángulos"
        ],
        "x": "HCL es legible para humanos; Terraform también puede leer JSON (.tf.json)."
      },
      "e6556757-a2a2-49dd-82ea-ebd6f4edc6c3": {
        "a": ".tf",
        "q": "¿Qué extensión de archivo usan las configuraciones de Terraform?",
        "wrong": [
          ".yaml",
          ".tfstate",
          "Solo .hcl"
        ],
        "x": "Terraform carga cada archivo .tf del directorio de trabajo y los fusiona."
      },
      "303ac50d-df63-42f5-b4ae-df4d3852ddb5": {
        "a": "Un plugin que permite a Terraform gestionar una plataforma concreta (AWS, Azure, Kubernetes…), en despliegues típicos",
        "q": "¿Qué es un proveedor de Terraform?",
        "wrong": [
          "La cuenta en la nube y las credenciales donde Terraform despliega",
          "Un backend remoto",
          "Un módulo reutilizable"
        ],
        "x": "Los proveedores exponen recursos y fuentes de datos para su API."
      },
      "76e8ba74-f8cf-4f38-b077-73cbc02b7774": {
        "a": "Se autentica ante la API de destino",
        "q": "¿Qué hace un proveedor con tus credenciales?",
        "wrong": [
          "Las guarda en el estado para siempre, en texto claro",
          "Las envía por correo a HashiCorp para su custodia",
          "Nada; Terraform está sin conexión, nunca llama a API"
        ],
        "x": "Las credenciales vienen de variables de entorno, archivos compartidos o el bloque provider: nunca las escribas en el código."
      },
      "e78a8fe2-d938-4a97-8e9e-25f8eefdd8a9": {
        "a": "No hace falta entender la plataforma en la nube",
        "q": "¿Cuál NO es un beneficio de IaC?",
        "wrong": [
          "Entornos reproducibles, idénticos cada vez que construyes uno",
          "Cambios revisables por pares, revisados como código de aplicación",
          "Infraestructura bajo control de versiones, rastreada en el historial de Git"
        ],
        "x": "IaC aporta versionado, repetibilidad y revisión, pero aún necesitas conocer la plataforma."
      },
      "e3213fc5-1615-4921-8a7d-1dd492702515": {
        "a": "La misma configuración converge repetidamente en el mismo estado",
        "q": "¿Qué es la «idempotencia» en Terraform?",
        "wrong": [
          "Ejecutar apply solo una vez, nunca más después",
          "Borrar todo en cada ejecución, empezando de cero",
          "Aleatorizar los nombres de recursos, nuevos cada vez"
        ],
        "x": "Un segundo apply sin cambio de configuración no hace nada."
      },
      "c43ced08-7e3a-4824-b33c-ec22eba6b100": {
        "a": "En un archivo de estado (terraform.tfstate)",
        "q": "¿Dónde registra Terraform lo que ha creado?",
        "wrong": [
          "Solo en el proveedor",
          "En los archivos .tf",
          "No rastrea nada en absoluto"
        ],
        "x": "El estado relaciona tu configuración con ID de recursos reales."
      },
      "4d336141-6707-4429-b010-609957c0dc1c": {
        "a": "Terraform aprovisiona infraestructura (estado declarativo); Ansible la configura (procedimental)",
        "q": "¿Terraform vs Ansible, en una línea?",
        "wrong": [
          "Ansible aprovisiona infraestructura (estado declarativo); Terraform la configura (procedimental), como se implementa típicamente",
          "Ansible aprovisiona, Terraform configura",
          "Ambos solo gestionan contenedores"
        ],
        "x": "Son complementarios: Terraform construye el servidor, Ansible instala el software en él."
      },
      "c63ce83e-3ec8-4a65-b792-3ff26bbedff5": {
        "a": "Un bloque que describe un objeto de infraestructura",
        "q": "¿Qué es un «recurso» de Terraform?",
        "wrong": [
          "Una credencial, un secreto usado para autenticarse, por regla general",
          "Un comando CLI, tecleado en el terminal",
          "Un archivo de registro, anotando todo lo que pasó, como prevé el plan de la organización"
        ],
        "x": "P. ej. una aws_instance, un registro DNS, un bucket de almacenamiento."
      }
    }
  },
  "tf-core-workflow": {
    "title": "El flujo de trabajo principal",
    "summary": "init → plan → apply, además de fmt, validate y destroy.",
    "cards": {
      "339d83b4-37cc-432c-9b56-4fbc6af45068": {
        "a": "Inicializa el directorio de trabajo, descarga los proveedores",
        "q": "¿Qué hace `terraform init`?",
        "wrong": [
          "Crea los recursos, construyendo infraestructura real",
          "Borra el estado, eliminando el registro de todo lo rastreado",
          "Formatea tu código, ordenando sangría y espaciado"
        ],
        "x": "Ejecútalo primero, y de nuevo cada vez que cambien proveedores, módulos o el backend."
      },
      "62bff052-4350-42f9-b401-ec2784af082a": {
        "a": "Muestra los cambios que Terraform haría",
        "q": "¿Qué hace `terraform plan`?",
        "wrong": [
          "Aplica los cambios, creando y actualizando recursos",
          "Descarga los proveedores, trayendo plugins del registro",
          "Destruye todo, eliminando todos los recursos rastreados"
        ],
        "x": "Un ensayo en seco: compara la configuración deseada con el estado actual."
      },
      "aabf03fb-f2da-41f6-9581-bb7ddb075426": {
        "a": "Ejecuta el plan para crear, actualizar o eliminar recursos reales",
        "q": "¿Qué hace `terraform apply`?",
        "wrong": [
          "Solo previsualiza cambios",
          "Solo inicializa el directorio",
          "Reformatea los archivos"
        ],
        "x": "Muestra el plan y pide confirmación salvo que -auto-approve esté definido."
      },
      "1c5bb109-2f78-451e-b24e-b6e0019af8a8": {
        "a": "Elimina todos los recursos rastreados en el estado",
        "q": "¿Qué hace `terraform destroy`?",
        "wrong": [
          "Elimina solo el archivo de estado, conservando los recursos",
          "Elimina los archivos .tf, borrando la configuración",
          "Reinicia los recursos, relanzando cada instancia"
        ],
        "x": "Es un `apply` hacia un estado deseado vacío; también muestra un plan primero."
      },
      "d02821ec-99bc-4c8c-b2a5-bee370f77fdf": {
        "a": "Reescribe los archivos de configuración al estilo canónico",
        "q": "¿Qué hace `terraform fmt`?",
        "wrong": [
          "Valida la sintaxis, comprobando que la configuración se analiza",
          "Formatea el archivo de estado, ordenando su diseño JSON",
          "Planifica los cambios, previsualizando lo que pasaría"
        ],
        "x": "Mantiene limpios los diffs; ejecútalo (o -check) en CI."
      },
      "7ebdcc22-57ab-45fe-a99a-027612e52235": {
        "a": "Comprueba que la configuración es sintácticamente válida",
        "q": "¿Qué hace `terraform validate`?",
        "wrong": [
          "Comprueba que los recursos en la nube existen, llamando a las API en vivo",
          "Aplica la configuración, creando recursos reales",
          "Descarga los módulos, trayéndolos del registro"
        ],
        "x": "No habla con ningún proveedor ni comprueba la infraestructura real."
      },
      "26a153f4-d9d1-4abb-8977-c478b60a21e0": {
        "a": "Se creará un recurso",
        "q": "En la salida de `plan`, ¿qué significa un `+`?",
        "wrong": [
          "Actualización en el sitio, modificando el recurso existente",
          "Destrucción",
          "Sin cambios"
        ],
        "x": "`~` significa actualización en el sitio, `-` destrucción, `-/+` reemplazo."
      },
      "7d604b62-c7a8-42eb-874e-3e422f1a6810": {
        "a": "Destruido y recreado (reemplazado)",
        "q": "En la salida de `plan`, ¿qué significa `-/+`?",
        "wrong": [
          "Actualizado en el sitio, modificado sin ser reemplazado",
          "Solo creado, sin destruir nada",
          "Solo destruido, nada se crea para reemplazarlo"
        ],
        "x": "Un argumento inmutable cambiado fuerza el reemplazo."
      },
      "b6798689-6448-4fdb-bdb7-f25ecae47e89": {
        "a": "terraform plan -destroy",
        "q": "¿Cómo previsualizar una destrucción sin hacerla?",
        "wrong": [
          "terraform destroy --dry (en conjunto)",
          "terraform validate",
          "terraform init -destroy (en términos simples)"
        ],
        "x": "Muestra exactamente qué se eliminaría."
      },
      "68e753e6-e27b-459b-ac37-82e056bdc353": {
        "a": "Salta la confirmación interactiva «yes»",
        "q": "¿Qué hace `-auto-approve` en apply?",
        "wrong": [
          "Formatea automáticamente el código, ordenando la sangría",
          "Aprueba una pull request, fusionándola en main",
          "Revierte ante un error, deshaciendo el apply fallido"
        ],
        "x": "Útil en CI; peligroso en interactivo: aplica de inmediato."
      },
      "74426fd9-eaa9-4e1f-b57b-096e956b21de": {
        "a": "Para que `apply` ejecute exactamente ese plan revisado",
        "q": "¿Por qué guardar un archivo de plan (`terraform plan -out`)?",
        "wrong": [
          "Para formatear el plan, ordenar su diseño y espaciado, en el marco del programa vigente",
          "Para cifrar el estado, desordenándolo con una clave",
          "No tiene efecto, el archivo de plan se ignora, como práctica estándar"
        ],
        "x": "Garantiza que lo que revisaste es lo que se aplica."
      }
    },
    "puzzles": {
      "79d3697e-a2cf-4b0a-8d2b-40ecc8c7b25c": {
        "items": [
          "terraform init",
          "terraform validate",
          "terraform plan",
          "terraform apply"
        ],
        "prompt": "Pon el flujo básico de Terraform en orden para una primera ejecución.",
        "x": "init descarga los proveedores y configura el backend, validate comprueba la configuración, plan previsualiza el cambio, apply lo hace real."
      },
      "b924b0a4-ed3c-4ad3-9611-20d451343bf3": {
        "prompt": "¿Cuántos recursos aplica en total un plan que muestra «2 to add, 1 to change, 0 to destroy» (add + change + destroy)?",
        "x": "Un plan resume las acciones: 2 creaciones + 1 actualización + 0 eliminaciones = 3 acciones de recursos."
      }
    }
  },
  "tf-resources": {
    "cards": {
      "34ace0a2-7d4d-42a9-b897-2de6995ff9f8": {
        "a": "Los argumentos son entradas que defines; los atributos son valores exportados tras la creación",
        "q": "¿Diferencia entre un argumento y un atributo?",
        "wrong": [
          "Los atributos son entradas que defines; los argumentos son valores exportados tras la creación, por regla general",
          "Los atributos son entradas",
          "Los argumentos son de solo lectura"
        ],
        "x": "P. ej. defines `ami`; lees el `id` exportado."
      },
      "45be9f67-9ab4-4d44-a8b3-236a2ff0b010": {
        "a": ">= 5.1 y < 6.0 (actualizaciones menores y parches dentro de 5.x), en operación rutinaria",
        "q": "¿Qué permite la restricción `~> 5.1`?",
        "wrong": [
          ">= 5.1.0 y < 5.2.0 (solo parches)",
          "Exactamente 5.1.0, ninguna otra versión, en la configuración de producción descrita en la pregunta",
          "Cualquier versión 5.1 o superior, incluida 6.x, según la práctica estándar de los equipos de plataforma"
        ],
        "x": "El operador pesimista solo deja aumentar la parte más a la derecha indicada: ~> 5.1 permite 5.x desde 5.1; ~> 5.1.0 solo permitiría 5.1.x."
      },
      "46b5b449-3d5c-4587-9590-5dcf58953cf4": {
        "a": "Para dependencias ocultas, no expresadas por referencias",
        "q": "¿Cuándo necesitas `depends_on`?",
        "wrong": [
          "En cada recurso que tiene dependencias",
          "Nunca: está obsoleto, eliminado de Terraform, como se esperaba",
          "Solo dentro de variables, nunca en recursos reales"
        ],
        "x": "Fuerza un orden que Terraform no puede deducir."
      },
      "4d28581c-01c8-45a9-9c3a-4a35704a7454": {
        "a": "El tipo de recurso (aws_instance) y un nombre local (web)",
        "q": "¿Cuáles son las dos etiquetas en `resource \"aws_instance\" \"web\" {}`?",
        "wrong": [
          "Proveedor y región, en el supuesto presentado en esta lección",
          "Módulo y variable",
          "Dos etiquetas aplicadas a la instancia, en la configuración descrita aquí"
        ],
        "x": "Juntos forman la dirección aws_instance.web."
      },
      "6e95a24a-152a-4c2e-a7b0-79eb8fffab25": {
        "a": "Los ajustes propios de Terraform: versiones y backend",
        "q": "¿Para qué es el bloque `terraform`?",
        "wrong": [
          "Declarar recursos, la infraestructura por construir",
          "Definir variables, entradas que la configuración aceptará",
          "Escribir salidas, valores expuestos tras el apply"
        ],
        "x": "Configura la herramienta, no la infraestructura."
      },
      "94475f78-e5ef-4ca1-8fa3-636eb0d63f01": {
        "a": "Las nuevas versiones no pueden romper silenciosamente tu configuración",
        "q": "¿Por qué fijar las versiones de `required_providers`?",
        "wrong": [
          "Para hacer init más rápido, descargando menos cada vez, en esta situación",
          "Terraform se niega a inicializar sin fijaciones, en la configuración descrita aquí",
          "Para ocultar credenciales, mantener secretos fuera del código, normalmente"
        ],
        "x": "Fija con restricciones de versión como \"~> 5.0\"."
      },
      "acfa9c88-61e1-483b-8833-61d5a6523ce6": {
        "a": "Una dependencia deducida de un recurso que referencia a otro",
        "q": "¿Qué es una dependencia implícita?",
        "wrong": [
          "Una dependencia que siempre debes declarar a mano",
          "Un plugin proveedor, descargado cuando se ejecuta init",
          "Una referencia circular, dos recursos que se necesitan mutuamente, como tal"
        ],
        "x": "Terraform construye un grafo y ordena la creación automáticamente."
      },
      "bcfd0c3f-2c7a-4bc7-94ff-2a181fa580f6": {
        "a": "<type>.<name>.<attribute>, p. ej. aws_vpc.main.id (como se usa comúnmente)",
        "q": "¿Cómo referencias el atributo de otro recurso?",
        "wrong": [
          "Solo el nombre del recurso, p. ej. main, según la práctica estándar de los equipos de plataforma",
          "var.<name>, es decir, la forma corta usada para las variables de entrada en este contexto",
          "module.<name> únicamente, según la práctica estándar de los equipos de plataforma"
        ],
        "x": "Referenciar un atributo también crea una dependencia implícita."
      },
      "be70f029-4800-4388-912b-15f298956082": {
        "a": "Una búsqueda de solo lectura de información externa",
        "q": "¿Qué es una fuente de datos?",
        "wrong": [
          "Un recurso que Terraform crea, gestionándolo en el estado",
          "Un archivo de variables, con valores para la configuración",
          "Un backend, que guarda el estado remotamente para el equipo"
        ],
        "x": "P. ej. data \"aws_ami\" \"latest\" encuentra un ID de imagen existente."
      },
      "fef118ca-f941-4442-aca3-84f0daea76fd": {
        "a": "data.<type>.<name>.<attribute>",
        "q": "¿Cómo referencias una fuente de datos?",
        "wrong": [
          "<type>.<name>, en este contexto",
          "var.<name>",
          "data.<name> únicamente, en este caso"
        ],
        "x": "P. ej. data.aws_ami.latest.id."
      }
    },
    "summary": "Bloques de recursos, referencias, dependencias y lectura de infraestructura existente.",
    "title": "Recursos y fuentes de datos"
  },
  "tf-variables": {
    "cards": {
      "0760bf4b-6d16-4b9c-880f-8ce6058b3c10": {
        "a": "var.<name>",
        "q": "¿Cómo referencias una variable de entrada?",
        "wrong": [
          "variable.<name>",
          "input.<name>",
          "$<name>"
        ],
        "x": "P. ej. var.region."
      },
      "3cc9dc84-3150-4c53-932d-cb8339a8a720": {
        "a": "Una expresión con nombre calculada una vez y reutilizada, referenciada como local.<name>",
        "q": "¿Qué es un valor `local`?",
        "wrong": [
          "Una variable de entrada que los llamantes definen con -var, en el supuesto presentado en esta lección",
          "Un alias de proveedor, en la configuración de producción descrita en la pregunta de esta lección",
          "Una entrada del archivo de estado, según la práctica estándar de los equipos de plataforma"
        ],
        "x": "Los valores locales reducen la repetición; no son entradas."
      },
      "5ab10b06-440a-4f7f-93f3-3ce662b7e285": {
        "a": "Un valor que una configuración expone tras el apply",
        "q": "¿Qué es un `output`?",
        "wrong": [
          "Una entrada al módulo, suministrada por el llamante",
          "Una línea de registro, impresa durante la ejecución del apply",
          "Un ajuste de backend, donde el estado se guarda remotamente"
        ],
        "x": "Mostrado por `terraform output`; usado para conectar módulos entre sí."
      },
      "76d90681-db2c-4046-b12a-b5af4a0de4d2": {
        "a": "Marca la variable o salida `sensitive = true`",
        "q": "¿Cómo ocultas un valor sensible en la salida CLI?",
        "wrong": [
          "Cifra el archivo .tf, revolviendo toda la configuración",
          "Usa un comentario, anotando que es secreto",
          "Renómbrala secret_, prefijando el nombre de la variable, en realidad"
        ],
        "x": "Se oculta en la salida del plan/apply (pero aún se guarda en el estado)."
      },
      "7c0437ba-9e7d-4012-b399-2ec073631571": {
        "a": "Prefíjala con TF_VAR_, p. ej. TF_VAR_region=us-east-1",
        "q": "¿Cómo defines una variable desde una variable de entorno?",
        "wrong": [
          "ENV_region, la variable de entorno simple",
          "TERRAFORM_region, la variable de entorno más larga",
          "var.region en el shell, escrito antes de que se ejecute el comando"
        ],
        "x": "Útil para secretos y CI."
      },
      "875b8b38-f8a3-4b3a-a62f-a4da41000132": {
        "a": "Prohíbe null, para que siempre se use un valor predeterminado",
        "q": "¿Qué hace `nullable = false` en una variable?",
        "wrong": [
          "La hace obligatoria, no se permite valor predeterminado, en general",
          "La hace sensible, oculta en la salida CLI",
          "Permite null explícitamente, anulando el valor predeterminado, normalmente"
        ],
        "x": "Impide que null se propague a los recursos."
      },
      "886044d5-47e7-4226-9535-d41fd0b40439": {
        "a": "No: el estado aún lo guarda en texto plano",
        "q": "¿`sensitive = true` cifra el valor en el estado?",
        "wrong": [
          "Sí, totalmente cifrado, AES-256 en el archivo de estado",
          "Sí, con AES-256, cifrado fuerte en todo",
          "Lo mantiene fuera del archivo de estado"
        ],
        "x": "Usa un backend remoto cifrado y controles de acceso restringidos."
      },
      "e13e865a-7fce-4b74-bb13-954d6e9f9248": {
        "a": "terraform.tfvars (y *.auto.tfvars)",
        "q": "¿Qué archivo se carga automáticamente para los valores de variables?",
        "wrong": [
          "variables.tf, donde se declaran las variables",
          "main.tf, donde suelen declararse los recursos",
          "outputs.tf, donde suelen declararse las salidas"
        ],
        "x": "Otros archivos .tfvars necesitan -var-file."
      },
      "ea8213e6-3633-42af-948f-313c1ef0706d": {
        "a": "Un bloque `variable \"name\" {}`, opcionalmente con tipo, valor predeterminado y descripción (en la práctica estándar)",
        "q": "¿Cómo declaras una variable de entrada?",
        "wrong": [
          "Un bloque `locals` que lista cada entrada con su valor predeterminado, según la práctica estándar de los equipos de plataforma",
          "Un bloque `output`, es decir, en la configuración de producción descrita en la pregunta de esta lección sobre variables de entrada",
          "Un bloque de recurso, es decir, en la configuración de producción descrita en la pregunta de esta lección sobre variables de entrada"
        ],
        "x": "Referénciala como var.name."
      },
      "f99578fa-6cee-41ff-a7cc-41349f241351": {
        "a": "string, number, bool, list, set, map, object y tuple",
        "q": "¿Qué tipos de variables puedes declarar?",
        "wrong": [
          "Solo string y number; las listas y mapas no tienen tipo, en el caso presente",
          "Solo mapas",
          "Cualquiera, solo sin tipo"
        ],
        "x": "Las restricciones de tipo detectan errores temprano."
      },
      "fff2759f-bbb8-43d4-8525-d897ef076d52": {
        "a": "Terraform lo pregunta, o da error de forma no interactiva",
        "q": "¿Qué pasa si una variable no tiene valor predeterminado y no se suministra ningún valor?",
        "wrong": [
          "Vale null por defecto sin advertencia",
          "El apply se omite, nada se crea ni cambia, en este caso, aquí",
          "Usa una cadena vacía, como si hubieras escrito una, normalmente"
        ],
        "x": "Proporciona valores mediante -var, un archivo .tfvars o variables de entorno."
      }
    },
    "summary": "Parametrizar configuraciones con entradas, valores locales y salidas.",
    "title": "Variables, salidas y valores locales"
  },
  "tf-expressions": {
    "cards": {
      "0313a04f-1104-46a3-bf79-5a2818f6b3fd": {
        "a": "jsondecode(str): convierte el texto JSON en un valor de Terraform, en operación cotidiana",
        "q": "¿Cómo lees un valor desde una cadena JSON?",
        "wrong": [
          "parsejson(str), devolviendo un mapa de cadenas, como se configura comúnmente en este tipo de despliegue",
          "fromjson()",
          "read_json()"
        ],
        "x": "jsonencode() va en la otra dirección."
      },
      "25d00f6f-38be-46c4-8d67-fbc289d84d45": {
        "a": "Transforma una colección en otra",
        "q": "¿Qué hace una expresión `for`?",
        "wrong": [
          "Recorre un recurso, creando una copia por elemento",
          "Declara una variable, una entrada para la configuración",
          "Importa el estado, trayendo recursos bajo gestión"
        ],
        "x": "Usa { } para construir un mapa en lugar de una lista."
      },
      "3eb48bfc-416a-40f3-8864-2fb29f7b27e9": {
        "a": "El número de elementos (por regla general)",
        "q": "¿Qué devuelve `length()` para una lista?",
        "wrong": [
          "El último elemento, el elemento final de la lista",
          "Un booleano, verdadero o falso según la entrada",
          "La suma, sumando todos los elementos juntos"
        ],
        "x": "También funciona en mapas y cadenas."
      },
      "465ba209-488a-43a8-838d-dc912789d350": {
        "a": "Incrustar una expresión en una cadena con ${ ... }",
        "q": "¿Qué es la interpolación de cadenas en HCL?",
        "wrong": [
          "Usar + para unir cadenas, concatenándolas juntas",
          "El formato %s, marcadores rellenados más tarde",
          "Plantillas con comillas invertidas, literales de cadena estilo JavaScript"
        ],
        "x": "P. ej. \"web-${var.env}\". Evítala donde una referencia desnuda funciona."
      },
      "7182024d-2bf6-49d0-a61b-cad90806f2ff": {
        "a": "El primer argumento no nulo, no vacío",
        "q": "¿Qué devuelve `coalesce(a, b, c)`?",
        "wrong": [
          "El último argumento, lo que venga al final",
          "Una concatenación, uniendo todos los argumentos juntos",
          "Siempre el primer argumento, incluso si es null"
        ],
        "x": "Ideal para «usa esto, si no recurre a aquello»."
      },
      "778882f9-27ed-437d-a534-ba194520bdc7": {
        "a": "Devuelve el primer argumento que se evalúa sin error",
        "q": "¿Qué hace la función `try()`?",
        "wrong": [
          "Reintenta un apply fallido, ejecutándolo una vez más",
          "Atrapa errores del proveedor, manejándolos con gracia",
          "Valida tipos, comprobando que los valores coinciden con sus tipos declarados"
        ],
        "x": "Útil para atributos opcionales/quizá ausentes."
      },
      "7ecf3255-30c9-49a8-8896-3e5a93486aa6": {
        "a": "El valor del mapa para la clave, o el predeterminado si falta",
        "q": "¿Qué hace `lookup(map, key, default)`?",
        "wrong": [
          "Encuentra un recurso, buscando en el archivo de estado",
          "Lee el estado, cargando el registro de infraestructura guardado",
          "Valida un tipo, comprobando que un valor coincide con su tipo declarado"
        ],
        "x": "Prefiere map[key] con una clave conocida; lookup añade un respaldo."
      },
      "88620fb3-b765-465f-b889-7d4a5f1d7ebe": {
        "a": "Renderiza un archivo plantilla con las variables dadas en una cadena, como práctica estándar",
        "q": "¿Qué hace `templatefile(path, vars)`?",
        "wrong": [
          "Lee el archivo de estado, en la configuración de producción descrita en la pregunta de esta lección",
          "Formatea un archivo plantilla al estilo canónico, en la configuración de producción descrita en la pregunta",
          "Crea un recurso"
        ],
        "x": "Usado para user-data, archivos de configuración, documentos de política."
      },
      "a80a2f15-ec05-4303-9d3b-f0b351989d4b": {
        "a": "Una lista del atributo id de cada instancia de ese recurso",
        "q": "¿Qué te da la expresión splat `aws_instance.web[*].id`?",
        "wrong": [
          "El id de la primera instancia únicamente, en la configuración descrita aquí",
          "Una sola cadena, en la configuración de producción descrita en la pregunta",
          "El número count, según la práctica estándar de los equipos de plataforma"
        ],
        "x": "Atajo para [for i in aws_instance.web : i.id]."
      },
      "a8e5e07a-32a6-475c-bd29-c6f15560662e": {
        "a": "condition ? true_value : false_value",
        "q": "¿Cuál es la sintaxis condicional ternaria de Terraform?",
        "wrong": [
          "Bloques if/else, ramificando en una condición",
          "Sentencias switch, coincidiendo con uno de varios casos",
          "cond(a, b, c), una llamada de función de tres argumentos"
        ],
        "x": "P. ej. var.prod ? \"m5.large\" : \"t3.micro\"."
      }
    },
    "summary": "Condicionales, expresiones for y funciones integradas.",
    "title": "Expresiones y funciones"
  },
  "tf-state-backends": {
    "cards": {
      "027370fe-f085-4340-badf-36b51e385504": {
        "a": "Cuando la infraestructura real cambia fuera de Terraform, divergiendo del estado, en esta configuración",
        "q": "¿Qué es la «deriva»?",
        "wrong": [
          "Un archivo .tf corrupto",
          "Una actualización de proveedor que cambia los esquemas de recursos",
          "Un estado bloqueado"
        ],
        "x": "Un plan (o un refresh) la detecta; el apply la reconcilia."
      },
      "10550ca4-45da-4dae-bff0-52448c526633": {
        "a": "Dónde se guarda el estado y cómo se ejecutan las operaciones",
        "q": "¿Qué es un backend de Terraform?",
        "wrong": [
          "Un proveedor de nube, que alquila servidores y almacenamiento por hora",
          "Un registro de módulos, que lista módulos reutilizables, para la mayoría de cargas",
          "Un sistema CI, que ejecuta pruebas en cada push"
        ],
        "x": "P. ej. el backend s3 guarda el estado en un bucket."
      },
      "31cb9bf0-67de-45c0-b4e2-8dbdc1b327f8": {
        "a": "Leer las salidas del estado de otra configuración",
        "q": "¿Qué te permite hacer `terraform_remote_state`?",
        "wrong": [
          "Editar otro estado, cambiando sus recursos directamente",
          "Fusionar dos estados, combinándolos en un archivo",
          "Bloquear el backend, dejando a todos fuera"
        ],
        "x": "Una forma de solo lectura de compartir valores entre pilas."
      },
      "640cacf0-ef20-49da-95bf-095f8e85c3cc": {
        "a": "Puedes corromper la correspondencia; usa los comandos de estado en su lugar",
        "q": "¿Por qué NUNCA editar terraform.tfstate a mano?",
        "wrong": [
          "Está cifrado",
          "Es de solo lectura de todos modos",
          "Las ediciones a mano se recomiendan, el archivo está hecho para editarse directamente"
        ],
        "x": "Usa terraform state mv/rm/import y el plan para reconciliar."
      },
      "7db82bab-d36c-44d7-b25f-bb5354ddaac2": {
        "a": "No: contiene secretos; usa un backend remoto",
        "q": "¿Debería confirmarse el archivo de estado en git?",
        "wrong": [
          "Sí, siempre, confírmalo con el código",
          "Solo el .tf.json, la forma JSON de la configuración",
          "Sí, pero cifrado en git, a salvo de miradas indiscretas"
        ],
        "x": "Añade terraform.tfstate* a .gitignore."
      },
      "b92e0317-621b-4865-be16-ed2951a9c5ce": {
        "a": "Impide que dos applies modifiquen el mismo estado",
        "q": "¿Por qué es importante el bloqueo de estado?",
        "wrong": [
          "Cifra el código, revolviendo la configuración",
          "Acelera el apply, ejecutando cambios en paralelo",
          "Fija los proveedores, bloqueando sus versiones en su lugar"
        ],
        "x": "P. ej. el backend S3 ahora bloquea con un archivo de bloqueo S3 (use_lockfile, Terraform 1.10+); el antiguo bloqueo con tabla DynamoDB está obsoleto."
      },
      "c36ba81a-ef01-4f0e-af42-a9603b924a1b": {
        "a": "Cada dirección de recurso que Terraform rastrea en el estado",
        "q": "¿Qué muestra `terraform state list`?",
        "wrong": [
          "Los archivos .tf, el código fuente de la configuración",
          "El plan, la vista previa de los cambios por venir",
          "Las versiones de los proveedores, qué plugins están instalados exactamente"
        ],
        "x": "Un inventario rápido de los recursos gestionados."
      },
      "d6e4d4fc-9c72-4fd7-a637-a427b6f13f6e": {
        "a": "Quita un recurso del estado, conservando el real",
        "q": "¿Qué hace `terraform state rm <addr>`?",
        "wrong": [
          "Elimina el recurso real, derribándolo en la nube",
          "Lo importa, trayéndolo bajo la gestión de Terraform, sobre esta base",
          "Renombra el archivo, cambiando el nombre del archivo .tf"
        ],
        "x": "Terraform deja entonces de gestionarlo."
      },
      "d8679082-a074-4a93-9452-1465aea98c14": {
        "a": "Para que todos compartan una fuente de verdad y las ejecuciones no se sobrescriban entre sí",
        "q": "¿Por qué los equipos deberían usar estado remoto en lugar de un archivo local?",
        "wrong": [
          "Los planes se ejecutan más rápido contra un backend remoto",
          "Lo requiere HCL",
          "Para evitar escribir proveedores"
        ],
        "x": "El estado local en portátiles diverge y filtra secretos."
      },
      "e983262b-3aac-40c0-afbe-41a96c4aaa37": {
        "a": "Renombra la dirección de un recurso en el estado",
        "q": "¿Qué hace `terraform state mv`?",
        "wrong": [
          "Lo mueve a otra región, a través de la nube",
          "Descarga el estado, obteniéndolo del backend",
          "Aplica cambios, creando y actualizando recursos"
        ],
        "x": "Evita un destruir/recrear innecesario cuando renombras."
      }
    },
    "summary": "Estado remoto, bloqueo y por qué importa el estado.",
    "title": "Estado y backends"
  },
  "tf-modules": {
    "cards": {
      "56001ff0-b726-4f76-9788-33c04a334388": {
        "a": "Archivos .tf reutilizables con entradas y salidas, en uso ordinario",
        "q": "¿Qué es un módulo de Terraform?",
        "wrong": [
          "Un plugin proveedor, descargado durante el apply",
          "Un solo recurso, un objeto en la nube",
          "Un archivo de estado, que rastrea todo lo que Terraform gestiona"
        ],
        "x": "Cada configuración es en sí misma el «módulo raíz»."
      },
      "560da7ec-8a02-4f4d-9a28-fd4dcbbe5319": {
        "a": "Un bloque `module \"name\" { source = \"...\" }`",
        "q": "¿Cómo llamas a un módulo?",
        "wrong": [
          "Un bloque de recurso, que declara infraestructura por construir",
          "Un comando import, que trae recursos bajo gestión",
          "Una fuente de datos, una búsqueda de información de solo lectura"
        ],
        "x": "Referencia sus salidas como module.name.<output>."
      },
      "751724c5-09bd-4e6f-b5ae-cf468edea214": {
        "a": "Una unidad cohesiva y reutilizable con un contrato de entrada/salida claro",
        "q": "¿Qué hace un buen límite de módulo?",
        "wrong": [
          "Uno por recurso siempre",
          "Un módulo gigante que contiene todo el entorno",
          "Uno por proveedor"
        ],
        "x": "P. ej. un módulo «vpc», no «toda la prod»."
      },
      "8ba80daf-260b-4f11-966d-220085876730": {
        "a": "Para que las nuevas versiones del módulo no puedan cambiar tu infraestructura",
        "q": "¿Por qué fijar una `version` de módulo?",
        "wrong": [
          "Para hacerlo público, publicándolo abiertamente",
          "Los módulos no pueden versionarse, no tienen versiones",
          "Para omitir init, evitando el paso de descarga"
        ],
        "x": "Las restricciones de versión funcionan como las de los proveedores."
      },
      "a41f6c7c-3938-4cf3-ac58-01130fcdca60": {
        "a": "Declara un `output` en el módulo",
        "q": "¿Cómo expones un valor de un módulo a su llamante?",
        "wrong": [
          "Un bloque variable, que declara una entrada para el módulo",
          "Un valor local, una expresión con nombre calculada una vez",
          "Un alias de proveedor, una segunda configuración para un proveedor"
        ],
        "x": "El padre lee module.<name>.<output>."
      },
      "b17ade22-c9f2-4f33-820b-cf49a7582aa2": {
        "a": "Sí: los módulos se componen en un árbol",
        "q": "¿Puede un módulo llamar a otros módulos?",
        "wrong": [
          "No, solo la raíz puede, los hijos permanecen planos",
          "Solo dos niveles, la raíz y una capa hija",
          "Solo módulos del registro, nunca locales"
        ],
        "x": "Mantén el anidamiento poco profundo para la legibilidad."
      },
      "c0acd622-b7f8-4707-bc50-a089584822f1": {
        "a": "Módulo raíz; pasa proveedores a los hijos si hace falta",
        "q": "¿Dónde debería vivir la configuración del proveedor?",
        "wrong": [
          "En cada módulo hijo, cada uno con su propia copia",
          "En el archivo de estado, junto a los propios registros de recursos",
          "En .tfvars, con los demás valores de variables"
        ],
        "x": "Los módulos hijos no deberían definir sus propios bloques provider para uso normal."
      },
      "c1ee3d62-fd6a-45a7-a230-0800722e99c6": {
        "a": "Define sus entradas como argumentos en el bloque module",
        "q": "¿Cómo pasas datos A un módulo?",
        "wrong": [
          "Mediante salidas, valores que el módulo expone",
          "Mediante el backend, donde se guarda el estado",
          "Los módulos no toman entradas, son totalmente autónomos"
        ],
        "x": "El módulo las lee como var.<name>."
      },
      "cabd00b4-995a-4042-aee9-bb5d98f71727": {
        "a": "Un catálogo público de proveedores y módulos reutilizables",
        "q": "¿Qué es el Registro de Terraform?",
        "wrong": [
          "Un backend de estado, que guarda el estado remotamente para el equipo",
          "Una herramienta CI, que ejecuta pruebas en cada push",
          "La caché CLI, que guarda los proveedores descargados localmente"
        ],
        "x": "registry.terraform.io; los módulos verificados están marcados."
      },
      "ee555124-0d89-450e-99c9-26525bc39fff": {
        "a": "Una ruta local, una dirección de registro, una URL git, etc.",
        "q": "¿Qué acepta el argumento `source`?",
        "wrong": [
          "Solo rutas locales dentro del repositorio",
          "Solo el registro",
          "Un nombre de proveedor"
        ],
        "x": "P. ej. \"./modules/vpc\" o \"terraform-aws-modules/vpc/aws\"."
      }
    },
    "summary": "Bloques de infraestructura reutilizables y componibles.",
    "title": "Módulos"
  },
  "tf-meta-lifecycle": {
    "cards": {
      "12910bce-07e3-4a75-b896-59c7aa3c0eaf": {
        "a": "Ignora la deriva en atributos específicos tras la creación",
        "q": "¿Qué hace `ignore_changes`?",
        "wrong": [
          "Ignora todo el recurso tras la creación",
          "Desactiva el estado, Terraform lo olvida todo",
          "Ignora el plan, aplicando sin vista previa"
        ],
        "x": "P. ej. ignorar etiquetas mutadas por otro sistema."
      },
      "24f5cbdd-96a9-4c45-be92-3183deec39ba": {
        "a": "Una instancia por clave de mapa/conjunto",
        "q": "¿Qué hace `for_each`, y por qué preferirlo a count?",
        "wrong": [
          "Nada que count no pueda hacer, son idénticos",
          "Recorre el proveedor, configurándolo repetidamente",
          "Está obsoleto, eliminado de versiones más recientes"
        ],
        "x": "Con count, quitar un elemento del medio reindexa y trasiega recursos."
      },
      "346b35e0-f411-4ed2-902a-b1da05299c7f": {
        "a": "La clave y el valor actuales que se están iterando",
        "q": "Dentro de un recurso for_each, ¿qué son each.key y each.value?",
        "wrong": [
          "El índice count, el número de la copia",
          "Variables globales, compartidas en toda la configuración",
          "El id del recurso, asignado después de crearse"
        ],
        "x": "Úsalos para configurar cada instancia."
      },
      "370cb762-d31d-4f90-8324-f3e45e8ae795": {
        "a": "Crea el reemplazo antes de destruir el antiguo",
        "q": "¿Qué hace `lifecycle { create_before_destroy = true }`?",
        "wrong": [
          "Impide cualquier destrucción, bloqueando cada intento de eliminación",
          "Ignora todos los cambios, sin actualizar nunca nada",
          "Destruye primero, luego crea el reemplazo después"
        ],
        "x": "Evita el tiempo de inactividad cuando un cambio fuerza el reemplazo."
      },
      "6f35534d-45e5-4144-ba8a-05c6c7088073": {
        "a": "Imperativos, se ejecutan solo al crear/destruir, no rastreados en el estado",
        "q": "¿Por qué los provisioners son un «último recurso»?",
        "wrong": [
          "Son el predeterminado recomendado, úsalos en todas partes siempre",
          "Reemplazan a los módulos, haciendo todo lo que hacen los módulos",
          "Cifran el estado, revolviéndolo con una clave"
        ],
        "x": "Prefiere recursos de proveedores, cloud-init o herramientas de configuración en su lugar."
      },
      "708f40e7-bda8-4911-b446-fd1f833151db": {
        "a": "El patrón null_resource, sin el proveedor null",
        "q": "¿Qué reemplaza el recurso `terraform_data`?",
        "wrong": [
          "El backend de estado, que guarda el estado remotamente para el equipo",
          "Un módulo, un conjunto reutilizable de recursos",
          "El bloque provider, que configura el plugin proveedor, en condiciones estándar"
        ],
        "x": "Guarda una entrada y expone un argumento triggers_replace."
      },
      "897e4ae6-b446-4558-a236-04a65abf5f80": {
        "a": "Ejecuta provisioners o disparadores ligados a valores arbitrarios, sin nada que crear",
        "q": "¿Qué hace comúnmente un `null_resource` (o terraform_data)?",
        "wrong": [
          "Elimina el estado",
          "Define un proveedor",
          "Crea una VM mínima usada para ejecutar scripts"
        ],
        "x": "Una solución alternativa cuando ningún recurso real encaja."
      },
      "bc7f9971-0833-48e5-bd1a-f092a03e7aa6": {
        "a": "Hace que Terraform dé error antes que destruir ese recurso",
        "q": "¿Qué hace `prevent_destroy = true`?",
        "wrong": [
          "Omite el recurso en cada plan",
          "Lo elimina silenciosamente",
          "Fija su versión"
        ],
        "x": "Una barandilla para recursos críticos como una base de datos."
      },
      "e56557ff-e554-4758-ae2f-95a2663098f9": {
        "a": "Generar bloques anidados repetibles desde una colección",
        "q": "¿Para qué es un bloque `dynamic`?",
        "wrong": [
          "Tipado dinámico, variables sin ningún tipo declarado, en esencia",
          "Proveedores en tiempo de ejecución, elegidos mientras se ejecuta el apply",
          "Un tipo de módulo, un conjunto reutilizable de recursos"
        ],
        "x": "Recorre bloques anidados de la forma en que for_each recorre recursos."
      },
      "f72f2165-de54-4111-99ed-dc6071d943d0": {
        "a": "Crea N copias de un recurso, indexadas count.index, para esta plataforma",
        "q": "¿Qué hace el metaargumento `count`?",
        "wrong": [
          "Cuenta cuántas veces se ha ejecutado apply",
          "Limita los proveedores",
          "Define un tiempo de espera"
        ],
        "x": "Direcciónalas como <res>[0], <res>[1]…"
      }
    },
    "summary": "count, for_each, lifecycle, bloques dynamic y provisioners.",
    "title": "Metaargumentos y ciclo de vida"
  },
  "tf-prod-security": {
    "cards": {
      "0a611a78-e663-44e3-a33c-69f2dc02c6f1": {
        "a": "Múltiples instancias de estado con nombre para una configuración",
        "q": "¿Qué son los espacios de trabajo de Terraform?",
        "wrong": [
          "Cuentas separadas, una por entorno",
          "Ramas git, una por entorno",
          "Alias de proveedores, múltiples configuraciones por proveedor"
        ],
        "x": "terraform.workspace expone el nombre actual; NO son un aislamiento fuerte."
      },
      "1b075ad3-a469-4ffe-8047-188f9941e00a": {
        "a": "fmt/validate → plan (guardar) → escaneo de políticas/seguridad → apply filtrado de ese plan",
        "q": "Un pipeline CI seguro de Terraform ejecuta, en orden:",
        "wrong": [
          "apply luego plan",
          "destroy luego apply",
          "plan → apply en cada push → fmt/validate → escaneo de seguridad después"
        ],
        "x": "Los humanos revisan el plan; el apply usa el archivo de plan revisado exacto."
      },
      "41f4cff8-c265-4cd3-b039-06281eeeb420": {
        "a": "Barandillas que hacen pasar o fallar los planes contra reglas",
        "q": "¿Qué son las «políticas como código» (Sentinel / OPA)?",
        "wrong": [
          "Reglas de formato, cómo debería indentarse el código",
          "Un backend de estado, que guarda el estado remotamente para equipos, como se configura comúnmente",
          "Una característica del proveedor, integrada en el propio plugin, en una configuración convencional"
        ],
        "x": "P. ej. «sin buckets S3 públicos», «solo regiones aprobadas»."
      },
      "4b7cdb1c-27bf-468d-840c-a3fadab2aeb2": {
        "a": "Trae un recurso existente, no gestionado, bajo la gestión de Terraform en el estado",
        "q": "¿Qué hace `terraform import`?",
        "wrong": [
          "Crea un recurso nuevo",
          "Copia un módulo del registro al proyecto",
          "Descarga proveedores"
        ],
        "x": "Aún escribes la configuración correspondiente; el Terraform moderno admite bloques import."
      },
      "54718774-e75b-42f2-b578-2636b1f3ee55": {
        "a": "Para revisar el impacto en la infraestructura antes de fusionar",
        "q": "¿Por qué ejecutar `terraform plan` en cada pull request?",
        "wrong": [
          "Para formatear el código, ordenando la indentación y el espaciado",
          "Para descargar módulos, obteniéndolos del registro",
          "No hace falta cuando CI ejecuta apply"
        ],
        "x": "Detecta sorpresas (reemplazos, eliminaciones) durante la revisión de código."
      },
      "5ca6d2d1-4a09-4b77-beba-12c2a4ea5d95": {
        "a": "Contiene secretos y la topología completa de la infraestructura: un objetivo principal",
        "q": "¿Mayor riesgo de un estado remoto sin proteger?",
        "wrong": [
          "Ralentiza los planes",
          "Rompe fmt",
          "Nada; el estado es público por diseño"
        ],
        "x": "Cífralo, restringe el acceso y activa el versionado en el bucket."
      },
      "705fb522-266f-4dc4-bf61-64979662ad2d": {
        "a": "Escanean estáticamente Terraform en busca de configuraciones inseguras",
        "q": "¿Qué hacen herramientas como tfsec / Checkov / Trivy?",
        "wrong": [
          "Formatean el código, ordenando la indentación y el espaciado limpiamente",
          "Ejecutan el apply, creando infraestructura real",
          "Gestionan el bloqueo de estado, bloqueando applies simultáneos"
        ],
        "x": "P. ej. grupos de seguridad abiertos, almacenamiento sin cifrar: detectados antes del apply."
      },
      "b0afdb88-746b-4fad-8518-1b8a82b22512": {
        "a": "Revierte la configuración en el control de versiones y vuelve a aplicar",
        "q": "¿Cómo reviertes un mal cambio de Terraform?",
        "wrong": [
          "terraform rollback, un comando que deshace applies, en general",
          "Restaura el archivo de estado desde una instantánea",
          "Se revierte automáticamente al dar error, deshaciéndose solo cada vez"
        ],
        "x": "No hay deshacer automático; el historial de git es tu reversión."
      },
      "cab3a5b5-7fbb-43c5-8131-56518e8d058f": {
        "a": "De secretos inyectados de corta vida o de la federación OIDC",
        "q": "¿De dónde deberían venir las credenciales de nube en CI?",
        "wrong": [
          "Codificadas en main.tf, escritas en la configuración",
          "En terraform.tfstate, guardadas con los registros de recursos",
          "En un módulo público, compartidas con todo el mundo, como se entiende comúnmente"
        ],
        "x": "Codificar claves en .tf o en el estado es una brecha esperando a suceder."
      },
      "fa490f62-3607-4946-bd84-484f6f275f43": {
        "a": "No: backend y configuración compartidos, como se esperaba",
        "q": "¿Son los espacios de trabajo CLI un buen aislamiento para prod frente a dev?",
        "wrong": [
          "Sí, cada espacio de trabajo está totalmente aislado",
          "Sí, con bloqueo, impidiendo cambios simultáneos",
          "Cifran prod, manteniendo seguros los secretos de producción"
        ],
        "x": "Los espacios de trabajo convienen a variantes ligeras, no a límites duros de prod."
      }
    },
    "puzzles": {
      "b852aa0d-8b4a-46a5-a525-25432e48acd0": {
        "items": [
          "terraform fmt y validate",
          "terraform plan -out=plan",
          "escaneo de políticas y seguridad",
          "revisión humana del plan",
          "terraform apply plan filtrado"
        ],
        "prompt": "Ordena las etapas de un pipeline CI seguro de Terraform.",
        "x": "Formatea y valida, produce un plan guardado, escanéalo, deja que un humano lo revise y luego aplica exactamente ese plan revisado."
      }
    },
    "summary": "Espacios de trabajo, import, políticas como código, escaneo y CI/CD.",
    "title": "Producción y seguridad"
  }
};
