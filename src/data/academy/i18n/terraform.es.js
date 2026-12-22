// Traducción es (español neutro, registro « tú ») de los mazos
// Terraform tf-iac-basics, tf-core-workflow (2 mazos, 22 tarjetas,
// 2 rompecabezas) — tramo de tarjetas del 2026-12-22, que
// acompaña las lecciones Terraform traducidas (2/9). FUENTE DE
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
  }
};
