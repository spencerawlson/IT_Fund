// Traducción al español de las lecciones de Kubernetes (8/8:
// k8s-basics … k8s-security en orden de lecciones, completada el
// 2026-12-23) — solo fuente de autoría, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, igual que el inglés. Estructura
// estrictamente paralela a ../kubernetes.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código y
// las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "k8s-basics": {
    overview: [
      "Docker enseñó al mundo a empaquetar aplicaciones como contenedores; Kubernetes responde a la siguiente pregunta: ¿quién los ejecuta cuando hay cientos, repartidos en decenas de máquinas, y nunca deben caerse? Es una plataforma que programa contenedores, los repara cuando fallan, los escala con la demanda y los conecta en red, todo impulsado por declaraciones de lo que quieres en lugar de comandos que describen cómo hacerlo.",
      "Esta lección presenta las dos mitades del clúster, los componentes del plano de control, el pod como unidad atómica y el modelo declarativo que hace que todo funcione.",
    ],
    learn: [
      {
        heading: "Dos mitades: cerebro y músculo",
        body: [
          "Cada clúster tiene un plano de control (control plane) y nodos de trabajo (worker nodes). El plano de control es el cerebro: el servidor de API con el que habla cada comando, el planificador (scheduler) que asigna pods a nodos, el controller-manager que ejecuta los bucles de reconciliación y etcd, el almacén clave-valor que guarda todo el estado deseado del clúster, su única fuente de verdad. Haz copias de seguridad; perder etcd es perder la memoria del clúster.",
          "Los nodos de trabajo son el músculo. Cada uno ejecuta un kubelet —el agente que recibe las asignaciones de pods del plano de control y las ejecuta mediante el runtime de contenedores— más las piezas de red que conectan los pods entre sí. Tus aplicaciones nunca se ejecutan en el plano de control en una configuración sensata; se ejecutan en los nodos, y el único trabajo del plano de control es decidir dónde y mantenerlo así.",
        ],
      },
      {
        heading: "Declara el estado deseado; deja que los controladores reconcilien",
        body: [
          "Kubernetes es declarativo por diseño, y esa palabra carga toda la filosofía: describes lo que debe existir —tres réplicas de esta aplicación, esta configuración, este puerto— y los controladores comparan continuamente la realidad con tu declaración, corrigiendo la deriva para siempre. Un pod caído no es un incidente que clasificar; es deriva, y el controlador lo recrea como rutina.",
          "kubectl es cómo hablas con el servidor de API: apply para declarar, get para observar, describe para investigar, logs para leer. El pod —uno o unos pocos contenedores estrechamente acoplados que comparten red y almacenamiento— es lo más pequeño que puedes desplegar. Rara vez crearás pods directamente, sin embargo; controladores como los Deployments lo hacen por ti, y ahí comienza la siguiente lección.",
        ],
      },
      {
        heading: "Trabajar con kubectl y contextos",
        body: [
          "kubectl lee sus datos de conexión de un archivo kubeconfig (`~/.kube/config` por defecto), que puede contener varios clústeres, usuarios y espacios de nombres combinados en contextos. `kubectl config get-contexts` los enumera y `kubectl config use-context staging` cambia; comprobar el contexto actual antes de ejecutar un comando destructivo evita cambios en el clúster equivocado. `kubectl config set-context --current --namespace=shop` establece un espacio de nombres por defecto.",
          "Algunas opciones hacen kubectl mucho más útil: `-o wide` añade columnas de nodo e IP, `-o yaml` muestra el objeto completo tal como está almacenado, `-l app=web` filtra por etiqueta y `--dry-run=client -o yaml` imprime el manifiesto que un comando crearía sin crearlo, una forma rápida de generar YAML inicial. `kubectl api-resources` enumera todos los tipos de recurso que el clúster admite.",
        ],
      },
    ],
    examples: [
      {
        title: "Explorar un clúster",
        code: "$ kubectl get nodes\nNAME     STATUS   ROLES           VERSION\ncp-1     Ready    control-plane   v1.31.2\nwork-1   Ready    <none>          v1.31.2\n$ kubectl get pods -A\n$ kubectl describe pod web-7c9d-abc12   # los eventos explican la programación y los errores de descarga de imagen\n$ kubectl explain deployment.spec.replicas",
        explanation: "get enumera, describe explica (incluidos los eventos) y explain documenta cualquier campo sin salir de la terminal.",
      },
    ],
    cheatSheet: [
      ["Plano de control", "Servidor de API, scheduler, controller-manager, etcd: el cerebro"],
      ["Nodo de trabajo", "Ejecuta cargas mediante el kubelet y el runtime de contenedores"],
      ["etcd", "Almacén clave-valor de todo el estado del clúster; haz copias"],
      ["Pod", "Unidad desplegable más pequeña; uno o más contenedores que comparten red y almacenamiento"],
      ["kubectl", "CLI del servidor de API: apply / get / describe / logs"],
      ["kubelet", "Agente del nodo que ejecuta los pods asignados"],
      ["Declarativo", "Describe el estado deseado; los controladores reconcilian la realidad con él"],
      ["Reconciliación", "Los controladores corrigen la deriva continuamente: los pods caídos se recrean"],
    ],
    further_reading: [
      { title: "Visión general de Kubernetes", url: "https://kubernetes.io/docs/concepts/overview/" },
      { title: "Componentes de Kubernetes", url: "https://kubernetes.io/docs/concepts/overview/components/" },
      { title: "Tutorial de fundamentos de Kubernetes", url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/" },
    ],
  },
  "k8s-workloads": {
    overview: [
      "Los pods son los átomos de Kubernetes, pero los átomos solos no hacen un sistema. En producción nunca gestionas pods uno a uno: declaras un Deployment y este mantiene vivo el número correcto de pods idénticos, los actualiza con suavidad y revierte cuando una actualización sale mal.",
      "Esta lección cubre el pod, por qué los pods desnudos son una mala idea y la maquinaria Deployment/ReplicaSet, además de las etiquetas y selectores que mantienen discretamente unido todo el modelo.",
    ],
    learn: [
      {
        heading: "El pod: pequeño, compartido, efímero",
        body: [
          "Un pod agrupa uno o más contenedores que van juntos: contenedores que comparten el mismo espacio de nombres de red (una IP, localhost entre ellos) y opcionalmente los mismos volúmenes de almacenamiento. El pod multicontenedor clásico es una aplicación principal más un ayudante: un sidecar de registros, un proxy. Pero los pods son mortales por diseño: las IP cambian, los nodos mueren, los pods se reprograman. Nunca construyas nada que suponga que un pod vivirá mucho.",
          "Esa mortalidad es exactamente la razón por la que no creas pods desnudos en producción. Un pod desnudo no tiene ningún controlador vigilándolo: si su nodo muere, nadie lo reprograma y tu aplicación simplemente se detiene. Los controladores existen para hacer promesas sobre el futuro, y el Deployment es el que más usarás.",
        ],
      },
      {
        heading: "Deployments: pods con futuro",
        body: [
          "Un Deployment declara «quiero N pods idénticos de esta especificación» y un ReplicaSet debajo hace la cuenta: añade pods cuando hay demasiado pocos y los retira cuando hay demasiados. Escala con `kubectl scale deploy/name --replicas=5` o editando el manifiesto; en cualquier caso, el ReplicaSet hace converger la realidad al número.",
          "El pegamento son las etiquetas y los selectores: los pods llevan etiquetas y el selector del Deployment coincide con ellas. Esta indirección —los controladores encuentran sus pods por etiqueta en lugar de por nombre— es cómo Kubernetes se mantiene flexible, y también es cómo los Services los encontrarán en la lección de redes. La autorreparación sale gratis: un pod muerto significa que la cuenta está mal, así que se programa un reemplazo en un nodo sano sin alertar a nadie.",
        ],
      },
      {
        heading: "Pods multicontenedor y ciclo de vida del pod",
        body: [
          "La mayoría de los pods ejecutan un contenedor de aplicación, pero los ayudantes son comunes. Los contenedores de inicialización (init containers) se ejecutan hasta completarse antes de que arranque la aplicación, por ejemplo para esperar una base de datos o ejecutar una migración. Los contenedores sidecar se ejecutan junto a la aplicación durante la vida del pod, como un enviador de registros o un proxy de malla de servicios; Kubernetes 1.29+ admite sidecars nativos como contenedores de inicialización con `restartPolicy: Always`, de modo que arrancan antes que el contenedor principal y se detienen después.",
          "La fase de un pod pasa de Pending (programado, descargando imágenes) a Running y termina como Succeeded o Failed. Los problemas comunes aparecen en el estado del contenedor: `ImagePullBackOff` significa que el nombre, la etiqueta o las credenciales del registro de la imagen están mal; `CrashLoopBackOff` significa que el contenedor sigue saliendo; `OOMKilled` significa que superó su límite de memoria. `kubectl describe pod` muestra esto con los eventos que lo explican.",
        ],
      },
    ],
    examples: [
      {
        title: "Un Deployment",
        code: "apiVersion: apps/v1\nkind: Deployment\nmetadata: { name: web }\nspec:\n  replicas: 3\n  selector: { matchLabels: { app: web } }\n  template:\n    metadata: { labels: { app: web } }\n    spec:\n      containers:\n      - name: web\n        image: nginx:1.27\n        ports: [{ containerPort: 80 }]\n        resources:\n          requests: { cpu: 100m, memory: 128Mi }\n          limits:   { memory: 256Mi }",
        explanation: "El Deployment gestiona un ReplicaSet que mantiene tres pods en ejecución; elimina uno y se crea un reemplazo.",
      },
    ],
    cheatSheet: [
      ["Pod", "Átomo de K8s: contenedores que comparten IP y almacenamiento, programados juntos"],
      ["Pod desnudo", "Sin controlador: no se reprograma si el nodo falla; evítalo en producción"],
      ["Deployment", "Número de réplicas deseado + actualizaciones progresivas y reversiones"],
      ["ReplicaSet", "Garantiza que se ejecuten N réplicas de pod; lo gestionan los Deployments"],
      ["Etiquetas / selectores", "Cómo controladores y Services encuentran sus pods"],
      ["kubectl apply -f", "Creación/actualización declarativa desde un manifiesto"],
      ["kubectl scale", "Cambiar el número de réplicas: scale deploy/name --replicas=5"],
      ["Autorreparación", "Los pods muertos se reemplazan automáticamente para restaurar la cuenta"],
    ],
    further_reading: [
      { title: "Pods", url: "https://kubernetes.io/docs/concepts/workloads/pods/" },
      { title: "Deployments", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
      { title: "DaemonSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/" },
    ],
  },
  "k8s-config": {
    overview: [
      "Todo en Kubernetes es un objeto descrito en YAML, y la forma de ese YAML es la misma en todas partes, desde un espacio de nombres de dos líneas hasta un Deployment de cien líneas. Aprende la forma una vez y podrás leer cualquier manifiesto jamás escrito.",
      "Esta lección cubre los cuatro campos de cada manifiesto, los espacios de nombres para organizar y la pareja ConfigMap/Secret para meter configuración en los pods sin hornearla en las imágenes.",
    ],
    learn: [
      {
        heading: "El manifiesto: apiVersion, kind, metadata, spec",
        body: [
          "Cuatro campos de nivel superior, siempre. apiVersion y kind dicen qué es el objeto («esto es un Deployment, API apps v1»). metadata lleva su nombre, espacio de nombres y etiquetas. Y spec es el corazón: el estado deseado que declaras —la imagen, el número de réplicas, los puertos—. Los controladores leen spec y lo hacen real; status, que verás en la salida de describe, es de solo lectura e informa de lo que realmente existe.",
          "Aplica un solo archivo o un directorio entero con `kubectl apply -f`: volver a aplicar el mismo manifiesto converge en lugar de duplicar, y por eso los flujos GitOps pueden tratar el repositorio como la fuente de verdad. Los espacios de nombres luego dividen el clúster lógicamente: dev, staging, team-a, delimitando nombres, cuotas y acceso sin necesitar más clústeres.",
        ],
      },
      {
        heading: "ConfigMaps, Secrets y la frontera configuración/imagen",
        body: [
          "Un ConfigMap guarda configuración no sensible como pares clave-valor; un Secret guarda datos sensibles, codificados en base64 y con acceso controlado. Ambos llegan a los pods por las mismas vías: inyectados como variables de entorno (mediante valueFrom) o montados como archivos. El principio nunca cambia: la misma imagen debe ejecutarse en cada entorno, con configuración específica del entorno inyectada al desplegar. Un cambio de configuración nunca debería exigir una reconstrucción.",
          "Una advertencia que las tarjetas subrayan con razón: un Secret de Kubernetes está codificado en base64, no cifrado, en etcd por defecto. Trátalo en consecuencia: activa el cifrado en reposo, bloquéalo con RBAC y, para los secretos verdaderamente críticos, recurre a un gestor de secretos externo. Las etiquetas, mientras tanto, hacen el trabajo organizativo discreto: metadata.labels es cómo los Services seleccionan pods, cómo los Deployments encuentran los suyos, cómo consultas y agrupas todo. En Kubernetes, las etiquetas son el pegamento.",
        ],
      },
      {
        heading: "Etiquetas, selectores y gestión de manifiestos",
        body: [
          "Las etiquetas son pares clave-valor que unen los objetos de Kubernetes. El selector de un Deployment elige sus pods por etiqueta, un Service enruta a pods por etiqueta y una NetworkPolicy se aplica a pods por etiqueta, de modo que un error tipográfico en una etiqueta rompe la conexión en silencio. Usa un conjunto coherente, como las recomendadas `app.kubernetes.io/name`, `app.kubernetes.io/version` y `app.kubernetes.io/component`. Las anotaciones guardan metadatos no identificativos, como información de compilación.",
          "Aplica manifiestos de forma declarativa con `kubectl apply -f dir/` y guárdalos en Git para que cada cambio se revise. `kubectl diff -f dir/` muestra qué cambiaría antes de aplicar. Para variar entre entornos, Kustomize (integrado en kubectl con `-k`) superpone parches sobre una base, y Helm empaqueta manifiestos como charts con plantillas y archivos de valores.",
        ],
      },
    ],
    examples: [
      {
        title: "ConfigMap y Secret como entorno",
        code: "kubectl create configmap app-cfg --from-literal=LOG_LEVEL=info\nkubectl create secret generic db --from-literal=PASSWORD='s3cr3t'\n\n# en la especificación del pod:\nenvFrom:\n- configMapRef: { name: app-cfg }\nenv:\n- name: DB_PASSWORD\n  valueFrom: { secretKeyRef: { name: db, key: PASSWORD } }",
        explanation: "Los Secrets solo están codificados en base64 por defecto; activa el cifrado en reposo para etcd y restringe quién puede leerlos con RBAC.",
      },
    ],
    cheatSheet: [
      ["apiVersion/kind/metadata/spec", "Los cuatro campos de cada manifiesto; spec es el estado deseado"],
      ["Espacio de nombres", "División lógica: dev, staging, team-a; delimita nombres y cuotas"],
      ["ConfigMap", "Configuración no secreta en clave-valor; inyecta como entorno o archivos"],
      ["Secret", "Datos sensibles, codificados en base64; activa cifrado en reposo + RBAC"],
      ["valueFrom", "Inyecta valores de ConfigMap/Secret como variables de entorno"],
      ["Etiquetas", "Pegamento de agrupación/selección: Services y Deployments encuentran pods por etiqueta"],
      ["kubectl apply -f ./dir/", "Aplica cada manifiesto de un directorio"],
      ["Frontera configuración/imagen", "La misma imagen en todas partes; configuración inyectada por entorno"],
    ],
    further_reading: [
      { title: "ConfigMaps", url: "https://kubernetes.io/docs/concepts/configuration/configmap/" },
      { title: "Secrets", url: "https://kubernetes.io/docs/concepts/configuration/secret/" },
      { title: "Visión general de la configuración", url: "https://kubernetes.io/docs/concepts/configuration/overview/" },
    ],
  },
  "k8s-networking": {
    overview: [
      "Los pods nacen con direcciones IP y mueren sin ceremonia, así que nada dentro de un clúster debería codificar jamás la IP de un pod. Los Services lo resuelven poniéndose delante de los pods con una IP virtual y un nombre estables, balanceando la carga entre los pods que coincidan en cada momento. Las redes en Kubernetes son el arte de los puntos de conexión estables sobre un sustrato efímero.",
      "Esta lección cubre los tipos de Service, cómo los Services encuentran pods, el DNS del clúster e Ingress para el tráfico HTTP del mundo exterior.",
    ],
    learn: [
      {
        heading: "Services: la puerta principal estable",
        body: [
          "Un Service selecciona pods por etiqueta y los presenta tras una sola IP virtual estable. ClusterIP —el tipo por defecto— solo es alcanzable dentro del clúster, que es todo lo que necesita la mayoría del tráfico interno. NodePort abre un puerto estático en la IP de cada nodo para un acceso externo sencillo. LoadBalancer pide al proveedor de nube que aprovisione un balanceador de carga externo real delante del Service: la respuesta estándar para el tráfico de producción en clústeres gestionados.",
          "Detrás de la IP virtual están los endpoints: las IP y puertos reales de los pods que respaldan actualmente el Service, actualizados automáticamente a medida que los pods van y vienen. Los clientes nunca siguen esa rotación; apuntan al nombre del Service y dejan que kube-proxy y los endpoints hagan el resto. Y como los nombres están delimitados por espacio de nombres, dos equipos pueden tener cada uno un Service llamado «api» sin colisión.",
        ],
      },
      {
        heading: "DNS, Ingress y el mundo exterior",
        body: [
          "El descubrimiento de servicios funciona con el DNS del clúster: dentro de su espacio de nombres, un Service es alcanzable por su nombre desnudo («db»), y totalmente cualificado como db.mynamespace.svc.cluster.local desde cualquier lugar. CoreDNS sirve todo, y por eso el consejo de la lección anterior —los servicios se alcanzan por nombre— funciona sin cableado manual.",
          "Para el tráfico HTTP del exterior, Ingress es la puerta principal: un punto de entrada que enruta por host y ruta a los Services correctos, con terminación TLS en el camino. El detalle crítico que los principiantes pasan por alto: un objeto Ingress por sí solo no hace nada; un controlador Ingress (nginx, Traefik o el de tu nube) debe estar ejecutándose en el clúster para implementar las reglas. Sin controlador, no hay enrutamiento.",
        ],
      },
      {
        heading: "Controlar el tráfico con NetworkPolicy",
        body: [
          "Por defecto, cada pod puede hablar con cada otro pod del clúster, entre espacios de nombres. Una NetworkPolicy restringe eso: en cuanto cualquier política selecciona un pod para tráfico entrante, solo puede llegarle el tráfico que las políticas permitan. Un patrón común es una política de denegación por defecto por espacio de nombres (`podSelector: {}` con `policyTypes: [Ingress, Egress]` y sin reglas), seguida de políticas que permiten flujos específicos, como los pods web a los pods de API en el puerto 8080 y la salida DNS a kube-system.",
          "NetworkPolicy la aplica el complemento de red, no Kubernetes en sí, así que solo funciona con un CNI que la admita, como Calico o Cilium. Prueba las políticas después de aplicarlas: `kubectl exec` en un pod e intenta llegar a un servicio que debería estar bloqueado. La API Gateway es la sucesora de Ingress para enrutar tráfico externo, con enrutamiento más rico y roles más claros.",
        ],
      },
    ],
    examples: [
      {
        title: "Service e Ingress",
        code: "apiVersion: v1\nkind: Service\nmetadata: { name: web }\nspec:\n  selector: { app: web }\n  ports: [{ port: 80, targetPort: 80 }]\n---\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata: { name: web }\nspec:\n  rules:\n  - host: shop.example.com\n    http:\n      paths:\n      - { path: /, pathType: Prefix, backend: { service: { name: web, port: { number: 80 } } } }",
        explanation: "El Service da a los pods un nombre e IP estables (web.<namespace>.svc); el Ingress enruta hacia él el HTTP externo por host y ruta. Debe instalarse un controlador Ingress.",
      },
    ],
    cheatSheet: [
      ["Service", "IP virtual/nombre estable delante de pods efímeros; selecciona por etiqueta"],
      ["ClusterIP", "IP virtual solo interna; el tipo de Service por defecto"],
      ["NodePort", "Expone el Service en un puerto estático de cada nodo"],
      ["LoadBalancer", "Aprovisiona un balanceador de carga en la nube; estándar para producción"],
      ["Endpoints", "Las IP/puertos reales de pods tras un Service; se actualizan automáticamente"],
      ["DNS del clúster", "db → db.ns.svc.cluster.local; lo sirve CoreDNS"],
      ["Ingress", "Enrutamiento HTTP(S) por host/ruta hacia Services; necesita un controlador"],
      ["Controlador Ingress", "Implementa las reglas Ingress (nginx, Traefik); sin él, nada enruta"],
    ],
    further_reading: [
      { title: "Services", url: "https://kubernetes.io/docs/concepts/services-networking/service/" },
      { title: "Ingress", url: "https://kubernetes.io/docs/concepts/services-networking/ingress/" },
      { title: "DNS para Services y Pods", url: "https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/" },
    ],
  },
  "k8s-storage": {
    overview: [
      "Los contenedores son efímeros y los pods mortales: una combinación fatal para los datos a menos que la planifiques. Kubernetes responde con un modelo de almacenamiento construido sobre la misma filosofía declarativa que todo lo demás: describe el almacenamiento que quieres y deja que el clúster lo aprovisione y lo vincule.",
      "Esta lección cubre por qué los sistemas de archivos de los contenedores no bastan, el baile PersistentVolume/PersistentVolumeClaim, las StorageClasses, los modos de acceso y qué volumen elegir cuándo.",
    ],
    learn: [
      {
        heading: "PV, PVC y el modelo de reclamación",
        body: [
          "Un PersistentVolume es un trozo de almacenamiento del clúster —aprovisionado por un administrador o dinámicamente— esperando en el clúster a ser usado. Un PersistentVolumeClaim es la petición de un pod: «necesito 10Gi, lectura-escritura, clase SSD». Kubernetes vincula un PV coincidente a la reclamación y el pod monta el PVC, nunca el PV directamente. La indirección es deliberada: los desarrolladores piden lo que necesitan y la plataforma decide cómo proporcionarlo.",
          "Las StorageClasses hacen la magia dinámica. Define una clase que describa un tipo de almacenamiento —SSD rápido, disco giratorio barato— y los nuevos PVC activan el aprovisionamiento automático de PV bajo demanda, sin ticket al administrador. Es la misma filosofía de autoservicio que el resto de Kubernetes, aplicada a los discos.",
        ],
      },
      {
        heading: "Elegir el volumen correcto",
        body: [
          "No todo necesita persistencia. Un volumen emptyDir vive exactamente lo que vive su pod: perfecto para espacio temporal y cachés, desaparece cuando el pod muere. Todo lo que deba sobrevivir a una reprogramación recibe un PVC: bases de datos, subidas de archivos, cualquier cosa que respaldarías.",
          "Otras dos distinciones importan. Los modos de acceso describen la montabilidad: ReadWriteOnce significa que un nodo lo monta en lectura-escritura; ReadWriteMany permite muchos nodos, pero solo si el backend de almacenamiento lo admite. Y el tipo de carga sigue a los datos: las aplicaciones sin estado se ejecutan como Deployments con pods intercambiables, mientras que las bases de datos y las colas —todo lo que necesita identidad estable más su propio almacenamiento— pertenecen a un StatefulSet con PVC por pod. Nunca guardes archivos de base de datos en la imagen; las imágenes son de solo lectura, compartidas y el lugar equivocado para cualquier cosa escribible o duradera.",
        ],
      },
      {
        heading: "StatefulSets, instantáneas y seguridad de datos",
        body: [
          "Para bases de datos y otras cargas con estado, un StatefulSet usa `volumeClaimTemplates` para dar a cada réplica su propio PersistentVolumeClaim (`data-db-0`, `data-db-1`), y la reclamación sigue el nombre estable del pod si se reprograma. Reducir la escala no elimina esas reclamaciones, así que los datos siguen ahí cuando vuelves a escalar.",
          "Revisa la política de recuperación (reclaim policy) de la StorageClass: `Delete` elimina el disco subyacente cuando se borra la reclamación y `Retain` lo conserva para recuperación manual. Para datos de producción, usa `Retain` o asegúrate de que existan copias de seguridad. Los VolumeSnapshots (con un controlador CSI que los admita) toman copias en un punto en el tiempo, y herramientas como Velero respaldan tanto los objetos de Kubernetes como los datos de volúmenes en almacenamiento de objetos. Ejecutar una base de datos de producción en Kubernetes es posible, pero un servicio de base de datos gestionado suele ser más sencillo.",
        ],
      },
    ],
    examples: [
      {
        title: "PersistentVolumeClaim",
        code: "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata: { name: data }\nspec:\n  accessModes: [ReadWriteOnce]\n  storageClassName: standard\n  resources: { requests: { storage: 10Gi } }\n---\n# especificación del pod\nvolumes: [{ name: data, persistentVolumeClaim: { claimName: data } }]\ncontainers: [{ name: db, image: postgres:16, volumeMounts: [{ name: data, mountPath: /var/lib/postgresql/data }] }]",
        explanation: "La reclamación pide almacenamiento; la StorageClass aprovisiona un volumen dinámicamente. Los datos sobreviven a reinicios y reprogramaciones del pod.",
      },
    ],
    cheatSheet: [
      ["Almacenamiento efímero", "Los sistemas de archivos de contenedor/pod mueren con el pod: planifícalo"],
      ["PersistentVolume (PV)", "Recurso de almacenamiento del clúster, aprovisionado estática o dinámicamente"],
      ["PersistentVolumeClaim (PVC)", "La petición de almacenamiento de un pod; se vincula a un PV coincidente"],
      ["StorageClass", "Permite aprovisionamiento dinámico de PV por PVC; define niveles de almacenamiento"],
      ["emptyDir", "Espacio temporal de la vida del pod; se elimina con el pod"],
      ["ReadWriteOnce", "Montado en lectura-escritura por un solo nodo (RWM necesita soporte del backend)"],
      ["StatefulSet", "Identidad estable + almacenamiento por pod para bases de datos y colas"],
      ["Nunca en la imagen", "Los archivos de base de datos necesitan PVC escribibles y duraderos, no capas de imagen"],
    ],
    further_reading: [
      { title: "Volúmenes persistentes", url: "https://kubernetes.io/docs/concepts/storage/persistent-volumes/" },
      { title: "Clases de almacenamiento", url: "https://kubernetes.io/docs/concepts/storage/storage-classes/" },
      { title: "Volúmenes", url: "https://kubernetes.io/docs/concepts/storage/volumes/" },
    ],
  },
  "k8s-deployments": {
    overview: [
      "Publicar software solía significar ventanas de inactividad y dedos cruzados. Kubernetes convierte el despliegue en rutina: los pods nuevos salen gradualmente mientras los viejos siguen sirviendo, las sondas de estado deciden qué está realmente listo y una mala versión se revierte con un solo comando.",
      "Esta lección cubre las actualizaciones progresivas, las tres sondas, el escalado automático y las solicitudes y límites de recursos que mantienen un clúster justo y estable.",
    ],
    learn: [
      {
        heading: "Actualizaciones progresivas: publicar sin parar",
        body: [
          "La estrategia por defecto de un Deployment reemplaza los pods gradualmente: los nuevos suben, los viejos se drenan y el Service sigue enrutando a pods sanos todo el tiempo. Los usuarios no notan nada. Si la nueva versión se comporta mal, `kubectl rollout undo` rebobina a la revisión anterior: los Deployments guardan ese historial precisamente para que un mal despliegue del viernes sea una recuperación de un comando, no un incidente.",
          "`kubectl rollout status` te dice si el despliegue terminó realmente, lo que lo convierte en la puerta natural en un pipeline CI/CD: no declares victoria hasta que cada pod nuevo esté listo. Las actualizaciones progresivas son el defecto porque codifican el compromiso correcto —progreso con red de seguridad—, pero la maquinaria solo funciona si el clúster puede distinguir lo sano de lo insano, y para eso están las sondas.",
        ],
      },
      {
        heading: "Sondas, escalado automático y partes justas",
        body: [
          "Tres sondas, tres preguntas. Liveness: «¿sigue vivo este contenedor?»; un fallo lo reinicia. Readiness: «¿debería recibir tráfico ya?»; un pod no listo se retira discretamente de los endpoints del Service hasta que lo esté. Startup: «¿ha terminado de arrancar este iniciador lento?»; retiene la sonda liveness durante inicializaciones largas para que los contenedores sanos pero lentos no mueran por ser deliberados.",
          "El escalado y la justicia completan el panorama. El Horizontal Pod Autoscaler ajusta el número de réplicas a partir de métricas como la CPU, pero necesita metrics-server en ejecución para ver algo. Y las solicitudes (requests) frente a límites (limits) son el contrato de justicia: las solicitudes guían la colocación del planificador, los límites limitan lo que un pod puede consumir. Un contenedor que supera su límite de memoria es eliminado por OOM; el exceso de CPU se estrangula en su lugar. Establece ambos, siempre: los pods sin límites dejan que una carga deje sin recursos al nodo y a todos en él.",
        ],
      },
      {
        heading: "Ajustar despliegues y proteger la disponibilidad",
        body: [
          "La actualización progresiva de un Deployment se controla con `maxSurge` (cuántos pods extra pueden crearse por encima del número deseado) y `maxUnavailable` (cuántos pueden faltar). `maxSurge: 1, maxUnavailable: 0` añade un pod nuevo antes de retirar uno viejo, manteniendo la capacidad completa a costa de recursos extra. `minReadySeconds` hace que Kubernetes espere hasta que un pod nuevo lleve listo un tiempo antes de continuar, lo que atrapa pods que fallan poco después de arrancar.",
          "Un PodDisruptionBudget protege la disponibilidad durante interrupciones voluntarias como drenajes de nodos: `minAvailable: 2` impide que un drenaje desaloje pods si quedarían menos de dos. Para versiones más arriesgadas, las estrategias canary y blue-green envían primero una pequeña parte del tráfico a la nueva versión; herramientas como Argo Rollouts o una malla de servicios las automatizan con reversión automática ante errores.",
        ],
      },
    ],
    examples: [
      {
        title: "Desplegar y revertir",
        code: "$ kubectl set image deploy/web web=nginx:1.27.1\n$ kubectl rollout status deploy/web\nWaiting for deployment \"web\" rollout to finish: 1 of 3 updated replicas are available...\n$ kubectl rollout history deploy/web\n$ kubectl rollout undo deploy/web          # vuelta al ReplicaSet anterior",
        explanation: "Las actualizaciones progresivas reemplazan pods gradualmente, condicionadas por las sondas readiness; una mala versión puede deshacerse en un comando.",
      },
    ],
    cheatSheet: [
      ["Actualización progresiva", "Reemplazo gradual de pods; la aplicación sigue disponible todo el tiempo"],
      ["kubectl rollout undo", "Reversión en un comando a la revisión anterior"],
      ["kubectl rollout status", "¿Terminó el despliegue? Condiciona los pipelines CD a ello"],
      ["Sonda liveness", "Insano → el contenedor se reinicia"],
      ["Sonda readiness", "No listo → retirado de los endpoints del Service (sin tráfico)"],
      ["Sonda startup", "Retrasa las comprobaciones liveness en contenedores de arranque lento"],
      ["HPA", "Escala réplicas automáticamente según métricas (necesita metrics-server)"],
      ["Solicitudes / límites", "Las solicitudes guían la programación; los límites limitan el uso (OOM al superar memoria)"],
    ],
    further_reading: [
      { title: "Deployments", url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" },
      { title: "ReplicaSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/" },
      { title: "StatefulSets", url: "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/" },
    ],
  },
  "k8s-operations": {
    overview: [
      "Los Deployments cubren el caso común, pero los clústeres reales ejecutan cargas más extrañas: bases de datos que necesitan nombres estables, agentes que deben ejecutarse en cada nodo, trabajos por lotes que deben ejecutarse una vez y parar. Operar bien Kubernetes significa conocer todo el zoológico de cargas y tener una rutina de depuración tranquila para cuando las cosas salgan mal, porque saldrán mal.",
      "Esta lección cubre StatefulSets, DaemonSets y Jobs, el manual de depuración, el mantenimiento de nodos y el bucle controlador que une todo el sistema.",
    ],
    learn: [
      {
        heading: "Más allá de los Deployments: el zoológico de cargas",
        body: [
          "Recurre a un StatefulSet cuando los pods necesitan identidad: bases de datos, colas, todo donde «la réplica 3» debe ser la misma réplica 3 tras un reinicio, cada una con su propio nombre estable (app-0, app-1) y su propio PVC. Un DaemonSet resuelve el problema opuesto —una copia de un pod en cada nodo (o un subconjunto elegido)—, que es exactamente lo que quieren los agentes de nodo: recolectores de registros, demonios de monitorización, complementos CNI. Y un Job ejecuta pods hasta completarse para trabajo por lotes, saliendo cuando termina; un CronJob programa Jobs como cron programa scripts.",
          "Elegir bien importa porque cada controlador codifica promesas distintas. Los Deployments prometen réplicas intercambiables; los StatefulSets prometen identidad estable; los DaemonSets prometen cobertura por nodo; los Jobs prometen finalización. Haz coincidir la promesa con la carga y el clúster hace el resto.",
        ],
      },
      {
        heading: "Depurar como un operador",
        body: [
          "Cuando un pod se comporta mal, sigue la rutina en orden. `kubectl logs` primero: ¿qué dijo la aplicación antes de morir? `kubectl describe pod` segundo: la sección de eventos revela fallos de programación, errores de descarga de imagen y fallos de sondas que los registros nunca muestran. `kubectl exec -it` te mete dentro de un pod en ejecución para inspeccionar desde dentro, y `kubectl get events` da la vista de todo el clúster: desalojos, programación fallida, el parte meteorológico de todo el sistema.",
          "Aprende a reconocer CrashLoopBackOff: un pod que falla y se reinicia con retrasos crecientes entre intentos, casi siempre un problema de aplicación (mala configuración, dependencia ausente), diagnosticado con logs y describe. Para mantenimiento de nodos, cordon marca un nodo como no programable y drain desaloja sus pods para que se reprogramen en otro lugar: la forma elegante de apagar una máquina. Debajo de todo corre el mismo bucle que sigue cada controlador: observar el estado real, comparar con el deseado, actuar para reconciliar, para siempre. Ese bucle es Kubernetes.",
        ],
      },
      {
        heading: "Observabilidad para clústeres",
        body: [
          "`kubectl top pods` y `kubectl top nodes` muestran el uso actual de CPU y memoria, siempre que metrics-server esté instalado. Para historial y alertas, la mayoría de clústeres ejecutan Prometheus para recopilar métricas del kubelet, kube-state-metrics y las aplicaciones, con paneles Grafana y reglas de alerta para síntomas como pods reiniciándose, nodos no listos, volúmenes persistentes llenándose y Deployments con réplicas no disponibles.",
          "Los registros de contenedores desaparecen cuando se elimina un pod, así que envíalos fuera del nodo con un agente como Fluent Bit ejecutándose como DaemonSet. `kubectl get events --sort-by=.lastTimestamp` da una línea de tiempo rápida de lo que ha estado haciendo el clúster. Para un contenedor caído, `kubectl logs <pod> --previous` muestra la salida de la última ejecución fallida, y `kubectl debug` adjunta un contenedor de depuración efímero a un pod en ejecución.",
        ],
      },
    ],
    examples: [
      {
        title: "Drenar un nodo para mantenimiento",
        code: "$ kubectl cordon work-1                 # no se programan pods nuevos aquí\n$ kubectl drain work-1 --ignore-daemonsets --delete-emptydir-data\n# ...parchear y reiniciar...\n$ kubectl uncordon work-1",
        explanation: "Drain desaloja pods para que los controladores los recreen en otro lugar, respetando los PodDisruptionBudgets para que el servicio siga en pie.",
      },
    ],
    cheatSheet: [
      ["StatefulSet", "Identidad estable + PVC por pod para bases de datos y colas"],
      ["DaemonSet", "Un pod por nodo; para agentes: registros, monitorización, CNI"],
      ["Job / CronJob", "Trabajo por lotes hasta completarse; CronJob lo programa"],
      ["kubectl logs / describe", "Errores de aplicación primero, luego eventos: programación, descargas, sondas"],
      ["kubectl exec -it", "Shell dentro de un pod en ejecución para inspección en vivo"],
      ["CrashLoopBackOff", "Fallo-reinicio repetido con espera creciente; revisa logs/describe"],
      ["cordon / drain", "Marcar no programable / desalojar pods; mantenimiento elegante del nodo"],
      ["Bucle controlador", "Observar → comparar → reconciliar, para siempre; así se autorrepara K8s"],
    ],
    further_reading: [
      { title: "Depurar un clúster", url: "https://kubernetes.io/docs/tasks/debug/debug-cluster/" },
      { title: "Administración del clúster", url: "https://kubernetes.io/docs/concepts/cluster-administration/" },
      { title: "Referencia de kubectl", url: "https://kubernetes.io/docs/reference/kubectl/" },
    ],
  },
  "k8s-security": {
    overview: [
      "Un clúster Kubernetes por defecto es permisivo: cualquier pod puede hablar con cualquier pod, la cuenta de servicio por defecto a menudo tiene más derechos de los que necesita y los Secrets están meramente codificados, no cifrados. La seguridad de producción no es una función que activas: es una serie de elecciones deliberadas, cada una cerrando una puerta que los valores por defecto dejaron abierta.",
      "Esta lección cubre RBAC, cuentas de servicio, política de red, endurecimiento de pods y seguridad de la cadena de suministro: las cinco puertas y cómo cerrarlas.",
    ],
    learn: [
      {
        heading: "RBAC: quién puede hacer qué",
        body: [
          "El control de acceso basado en roles (Role-Based Access Control) responde a la pregunta más importante del clúster: qué identidades pueden realizar qué acciones sobre qué recursos. Los Roles (por espacio de nombres) y ClusterRoles (de todo el clúster) conceden verbos —get, list, create, delete— y los RoleBindings los adjuntan a usuarios, grupos o cuentas de servicio. Cada pod obtiene una identidad ServiceAccount para hablar con el servidor de API, y la disciplina es siempre el mínimo privilegio: cada carga recibe su propia cuenta de servicio mínima, porque un pod comprometido con cluster-admin es un clúster comprometido.",
          "La cuenta de servicio por defecto merece sospecha, no confianza. Existe en cada espacio de nombres y en muchas configuraciones lleva derechos más amplios de los que necesita cualquier carga individual. Reemplázala por carga, delimítala estrechamente y audita los vínculos como auditarías reglas de cortafuegos, porque eso es lo que son.",
        ],
      },
      {
        heading: "Endurecer pods, redes y la cadena de suministro",
        body: [
          "Empieza por el pod. Ejecuta como no root (runAsNonRoot con un runAsUser distinto de cero), nunca establezcas privileged: true —concede acceso casi de host y los Pod Security Standards lo prohíben en perfiles restringidos— y abandona las capacidades Linux innecesarias. Aplica esos estándares por espacio de nombres mediante control de admisión para que el endurecimiento se imponga, no se sugiera. Luego segmenta la red: una NetworkPolicy puede restringir qué pods y espacios de nombres pueden hablar entre sí, pero recuerda que el defecto es permitir todo hasta que una política selecciona un pod: la primera política que escribes es la que empieza a aplicar.",
          "Por último, guarda la cadena de suministro. Escanea imágenes en busca de CVE, fija digests para que «la misma etiqueta» no pueda convertirse en silencio en software distinto y exige políticas de admisión que bloqueen imágenes sin firmar o sin escanear. Los secretos llegan a los pods mediante el objeto Secret —con cifrado etcd en reposo y RBAC guardando el acceso— o mejor, desde un gestor de secretos externo; nunca se hornean en imágenes ni se confirman en repositorios. Las cuotas y LimitRanges por espacio de nombres limitan lo que cualquier inquilino puede consumir, porque la disponibilidad también es una propiedad de seguridad.",
        ],
      },
      {
        heading: "Proteger el propio clúster",
        body: [
          "Protege el plano de control: mantén el servidor de API privado o restringido a redes conocidas, autentica usuarios mediante un proveedor de identidad (OIDC) en lugar de certificados compartidos, activa el registro de auditoría y cifra los Secrets en reposo en etcd, idealmente con un proveedor KMS. Mantén Kubernetes y las imágenes de nodos parcheados; las versiones menores reciben parches ascendentes durante unos 14 meses.",
          "Limita lo que las cargas pueden alcanzar. Desactiva el montaje automático del token de cuenta de servicio para pods que no llaman a la API (`automountServiceAccountToken: false`) y nunca vincules `cluster-admin` a cuentas de aplicación. Las políticas de admisión, mediante ValidatingAdmissionPolicy, Kyverno u OPA Gatekeeper, pueden bloquear pods privilegiados, imágenes de registros no fiables y límites de recursos ausentes. El CIS Kubernetes Benchmark, comprobado con kube-bench, da una lista de verificación completa.",
        ],
      },
    ],
    examples: [
      {
        title: "RBAC de mínimo privilegio y un pod restringido",
        code: "kind: Role\nmetadata: { name: read-pods, namespace: shop }\nrules:\n- apiGroups: [\"\"]\n  resources: [\"pods\", \"pods/log\"]\n  verbs: [\"get\", \"list\"]\n---\n# etiqueta de espacio de nombres para Pod Security Admission\npod-security.kubernetes.io/enforce: restricted\n# los contenedores deben ejecutarse como no root, abandonar TODAS las capacidades, sin escalada de privilegios",
        explanation: "Los Roles conceden solo los verbos necesarios en un espacio de nombres; el Pod Security Standard restringido bloquea ajustes de pod arriesgados en la admisión.",
      },
    ],
    cheatSheet: [
      ["RBAC", "Roles/ClusterRoles conceden verbos; los vínculos los adjuntan a identidades"],
      ["ServiceAccount", "Identidad del pod para el servidor de API; delimita cada carga al mínimo"],
      ["NetworkPolicy", "Restringe tráfico pod a pod/espacio de nombres; el defecto es permitir todo"],
      ["runAsNonRoot", "Endurecimiento securityContext; nunca ejecutes como root sin razón"],
      ["privileged: true", "Acceso casi de host; prohibido por los Pod Security Standards restringidos"],
      ["Pod Security Standards", "Valores de admisión impuestos: no root, sin escalada, capacidades abandonadas"],
      ["Escaneo de imágenes + digests", "Bloquea imágenes vulnerables/manipuladas; las políticas de admisión lo imponen"],
      ["Secrets", "Mediante objetos Secret (cifrado etcd + RBAC) o gestores externos; nunca en imágenes"],
    ],
    further_reading: [
      { title: "Buenas prácticas de RBAC", url: "https://kubernetes.io/docs/concepts/security/rbac-good-practices/" },
      { title: "Pod Security Standards", url: "https://kubernetes.io/docs/concepts/security/pod-security-standards/" },
      { title: "ServiceAccounts", url: "https://kubernetes.io/docs/concepts/security/service-accounts/" },
    ],
  },
};
