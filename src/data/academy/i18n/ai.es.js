// Traducción es (español neutro, registro « tú ») de los mazos
// AI Engineering ai-ml-basics … ai-llm-basics (3 mazos, 34
// tarjetas, 2 rompecabezas) — tranche de tarjetas del 2026-12-22,
// que acompaña las lecciones AI traducidas (3/9). FUENTE DE
// AUTORÍA ÚNICAMENTE: leída por scripts/export-content.mjs vía
// cardsI18n.js; nunca importar desde el código de la aplicación
// (las respuestas premium no deben entrar en el paquete público).
// Regla del UUID compartido: cada traducción recubre el UUID
// inglés de la misma tarjeta (el progreso se clavea por UUID),
// nunca un UUID nuevo ni un rev aumentado. Comandos, código y
// siglas quedan en inglés. Rangos de longitud de la respuesta
// correcta casi uniformes, dentro de la barrera 20–30 % del
// exportador. Títulos y resúmenes tomados de la tranche de
// catálogo.
// Authoring source only — exporter-read; shared-UUID overlays, see cardsI18n.js.
export default {
  "ai-ml-basics": {
    "title": "Fundamentos del aprendizaje automático",
    "summary": "Supervisado frente a no supervisado, entrenamiento y sobreajuste.",
    "cards": {
      "0b3cdbb8-d93f-4d12-a7ca-cc04375cff45": {
        "a": "Aprendizaje no supervisado",
        "q": "Agrupar clientes sin etiquetas es…",
        "wrong": [
          "Aprendizaje supervisado (como diseñado)",
          "Aprendizaje por refuerzo",
          "Regresión"
        ],
        "x": "k-means es un algoritmo clásico de agrupamiento."
      },
      "12a6b491-e057-4616-b7a2-1c9a6e36e3b7": {
        "a": "Regresión",
        "q": "Predecir un precio de casa es ¿qué tarea?",
        "wrong": [
          "Clasificación",
          "Agrupamiento (en condiciones normales)",
          "Clasificación por ranking"
        ],
        "x": "Predecir una categoría (spam/no spam) es clasificación."
      },
      "1dbec57c-2888-4cc5-a54d-8de3fee729a4": {
        "a": "Un modelo demasiado simple para capturar el patrón",
        "q": "¿Qué es el subajuste?",
        "wrong": [
          "Memorizar los datos de entrenamiento exactamente como prevé la configuración descrita",
          "Demasiados datos, más de los que puede procesar jamás",
          "Demasiadas características, confundiendo el modelo, como se espera"
        ],
        "x": "Exactitud pobre en datos de entrenamiento y validación."
      },
      "35365a5c-8daa-4142-9559-a38e99bdfd7d": {
        "a": "Para afinar en un conjunto y medir verdadera generalización en datos no vistos",
        "q": "¿Por qué dividir datos en conjuntos de entrenamiento, validación y prueba?",
        "wrong": [
          "Para entrenar tres modelos en paralelo y quedarse con el más rápido",
          "Para reducir almacenamiento",
          "Lo requiere Python"
        ],
        "x": "Nunca afines en el conjunto de prueba, o su puntuación ya no es honesta."
      },
      "494ae20a-1e83-46e1-8ef5-825bfdd9d100": {
        "a": "Qué tan equivocadas están las predicciones del modelo, en esta red",
        "q": "¿Qué mide una función de pérdida?",
        "wrong": [
          "Tamaño del modelo, contando parámetros que entrena la función de pérdida",
          "Tiempo de entrenamiento, cuánto tarda el ajuste",
          "Calidad de datos, qué tan limpio está el conjunto"
        ],
        "x": "El entrenamiento minimiza la pérdida."
      },
      "68064a69-9560-43b6-9495-5e36eee09c35": {
        "a": "Predecir la clase mayoritaria, perdiendo la clase rara, en este contexto",
        "q": "¿Por qué la exactitud puede engañar en datos desequilibrados?",
        "wrong": [
          "La exactitud siempre tiene razón, como sean los datos",
          "El desequilibrio acelera entrenamiento, menos ejemplos que procesar",
          "La exactitud ignora la mayoría, enfocándose en casos raros"
        ],
        "x": "Si 1 % es fraude, «nunca fraude» es 99 % exacto."
      },
      "865eec2f-24ba-420d-923f-9c23a4c02bd0": {
        "a": "Memorizar datos de entrenamiento, fallar en datos nuevos",
        "q": "¿Qué es el sobreajuste?",
        "wrong": [
          "Un modelo demasiado simple para aprender, perdiendo el patrón",
          "Un conjunto grande de datos, millones de ejemplos de entrenamiento",
          "Un modelo rápido, respondiendo en milisegundos"
        ],
        "x": "Síntoma: exactitud de entrenamiento alta, exactitud de validación baja."
      },
      "938ccffb-3346-425a-8202-cdde73e1d32a": {
        "a": "Una variable de entrada que usa el modelo",
        "q": "¿Qué es una característica?",
        "wrong": [
          "La predicción, lo que produce el modelo",
          "La pérdida",
          "El optimizador"
        ],
        "x": "La etiqueta es la salida que quieres predecir."
      },
      "964d52e6-b234-4976-8012-2a8940526509": {
        "a": "Aprendizaje por refuerzo",
        "q": "Aprender por ensayo y recompensa es…",
        "wrong": [
          "Aprendizaje supervisado (como generalmente definido)",
          "Agrupamiento",
          "Reducción de dimensionalidad"
        ],
        "x": "RLHF lo usa para alinear modelos de lenguaje con preferencias humanas."
      },
      "998810a8-ed75-4c30-ab57-99e7005af1b2": {
        "a": "Precisión = pocas falsas alarmas; exhaustividad = pocas amenazas perdidas (en resumen)",
        "q": "¿Por qué precisión vs. exhaustividad importa para un detector de malware?",
        "wrong": [
          "Precisión = pocas amenazas perdidas; exhaustividad = pocas falsas alarmas (en este diseño)",
          "Solo importa la exactitud",
          "La exhaustividad mide velocidad"
        ],
        "x": "Suele haber un compromiso; F1 equilibra ambos."
      },
      "b9f3e11e-4f33-437f-ac60-bb8251333997": {
        "a": "Ajustar parámetros paso a paso para reducir pérdida",
        "q": "¿Qué es el descenso de gradiente?",
        "wrong": [
          "Un método de limpieza de datos, corrigiendo conjuntos desordenados, en esencia",
          "Un tipo de red neuronal, capas de unidades conectadas",
          "Una forma de dividir datos, separándolos en subconjuntos"
        ],
        "x": "La tasa de aprendizaje fija el tamaño del paso."
      },
      "e6081c42-baa2-4d2c-a0e4-58b00b903c47": {
        "a": "Ejemplos etiquetados (entradas con respuestas conocidas)",
        "q": "El aprendizaje supervisado usa…",
        "wrong": [
          "Sin datos, el modelo aprende de nada",
          "Solo datos sin etiquetar, no se dan respuestas, en este entorno",
          "Recompensas y penalizaciones, aprendizaje por ensayo y error"
        ],
        "x": "Clasificación y regresión son supervisadas."
      }
    },
    "puzzles": {
      "3f6d8bf7-8e68-4302-813d-598a5972f147": {
        "items": [
          "Recopilar y limpiar datos",
          "Dividir entrenamiento / validación / prueba",
          "Entrenar el modelo",
          "Afinar en validación",
          "Evaluar una vez en prueba",
          "Desplegar y monitorear"
        ],
        "prompt": "Ordena un flujo de trabajo ML básico.",
        "x": "Toca el conjunto de prueba solo una vez, al final, o su puntuación deja de ser honesta."
      },
      "e74a683c-0a6f-4d7d-8d8d-24ccd1f850b6": {
        "prompt": "Un modelo antimalware marca 50 archivos: 40 son realmente maliciosos, 10 están limpios. ¿Cuál es su precisión (%)?",
        "x": "Precisión = TP / (TP + FP) = 40 / 50 = 80 %. No dice nada del malware que perdió; eso es la exhaustividad."
      }
    }
  },
  "ai-dl-basics": {
    "title": "Redes neuronales y aprendizaje profundo",
    "summary": "Neuronas, retropropagación y arquitecturas.",
    "cards": {
      "155f2c53-ce84-46c9-836b-20389e6370f1": {
        "a": "Redes neuronales convolucionales (CNN), para este diseño",
        "q": "¿Qué arquitectura fue clásica para imágenes?",
        "wrong": [
          "RNN, redes con bucles para secuencias",
          "Árboles de decisión, dividiendo datos por reglas simples",
          "k-means, agrupando datos en clústeres"
        ],
        "x": "Los vision transformers ahora compiten fuertemente."
      },
      "34498585-9cfa-4e5e-8086-b430c60b8cdd": {
        "a": "Una pasada completa sobre los datos de entrenamiento",
        "q": "¿Qué es una época?",
        "wrong": [
          "Una actualización de peso",
          "Una capa",
          "Una predicción"
        ],
        "x": "Un lote es un subconjunto procesado en un paso."
      },
      "35ed91b8-a27b-4d1b-9396-67412c467ec2": {
        "a": "Pesar la relevancia de cada token para cada otro",
        "q": "¿Qué deja hacer la autoatención a un modelo?",
        "wrong": [
          "Comprimir imágenes, reduciendo archivos para almacenamiento más barato",
          "Guardar archivos, salvándolos en disco con seguridad",
          "Ordenar datos, arreglándolos en orden ascendente"
        ],
        "x": "Captura contexto de largo alcance en paralelo."
      },
      "4ac0c0a3-3eb0-4353-8616-42a9e91b9e71": {
        "a": "No linealidad, para que redes aprendan patrones complejos",
        "q": "¿Qué añade una función de activación?",
        "wrong": [
          "Linealidad, relaciones en línea recta solo",
          "Datos, los ejemplos de los que aprende la red",
          "Regularización, penalizando pesos grandes durante entrenamiento"
        ],
        "x": "ReLU es el defecto común: max(0, x)."
      },
      "4b765a45-8e6a-45be-ae32-fb7475087fe5": {
        "a": "Desactivar neuronas al azar durante entrenamiento para reducir sobreajuste, para este sistema",
        "q": "¿Qué es el dropout?",
        "wrong": [
          "Eliminar una parte aleatoria de datos de entrenamiento cada época",
          "Detener entrenamiento temprano",
          "Bajar la tasa de aprendizaje"
        ],
        "x": "Desactivado en tiempo de inferencia."
      },
      "6cf1d5cf-e23e-4308-849b-2d0a18ddef3e": {
        "a": "Gradientes de la pérdida, vía la regla de la cadena",
        "q": "¿Qué es la retropropagación?",
        "wrong": [
          "Ejecutar el modelo hacia adelante, haciendo predicciones desde entradas",
          "Cargar datos, leyendo ejemplos del disco",
          "Podar pesos, quitando conexiones sin importancia"
        ],
        "x": "El micrograd de Karpathy lo construye desde cero."
      },
      "800918d0-88a3-4d31-8618-08fffe460b43": {
        "a": "Adaptar un modelo preentrenado a una tarea nueva",
        "q": "¿Qué es el aprendizaje por transferencia?",
        "wrong": [
          "Mover datos entre nubes, migrando entre proveedores de almacenamiento",
          "Copiar pesos al azar, mezclándolos antes de entrenar",
          "Entrenar dos modelos a la vez, en paralelo"
        ],
        "x": "Muchos menos datos y cómputo que entrenar desde cero."
      },
      "82ccd005-306e-426e-b9ee-19d24fe9729a": {
        "a": "El Transformer (la forma convencional)",
        "q": "¿Qué arquitectura subyace a los LLM modernos?",
        "wrong": [
          "CNN",
          "Solo LSTM",
          "Bosque aleatorio, muchos árboles de decisión votando juntos"
        ],
        "x": "Introducido en «Attention Is All You Need» (2017)."
      },
      "899e844b-017d-422d-be51-162f09e42dbb": {
        "a": "Operaciones matriciales masivas corren en paralelo",
        "q": "¿Por qué se usan GPU para aprendizaje profundo?",
        "wrong": [
          "Tienen más almacenamiento, terabytes de espacio en disco",
          "Son más baratas que CPU, costando menos por unidad",
          "Ejecutan Python más rápido, ejecutando código más rápidamente"
        ],
        "x": "TPU y otros aceleradores hacen lo mismo."
      },
      "add18a05-50cc-4357-a541-12c05dbf268e": {
        "a": "Un ajuste elegido antes del entrenamiento",
        "q": "¿Qué es un hiperparámetro?",
        "wrong": [
          "Un peso aprendido, actualizado durante entrenamiento",
          "El valor de pérdida, qué tan equivocado está el modelo",
          "Una salida, lo que produce el modelo en la situación presentada por la pregunta"
        ],
        "x": "Afínalos en el conjunto de validación."
      },
      "c1997380-fd30-46bf-9393-2f24181562c5": {
        "a": "Un peso o sesgo aprendido",
        "q": "¿Qué es un parámetro en una red neuronal?",
        "wrong": [
          "Una característica de entrada",
          "Un hiperparámetro como tasa de aprendizaje",
          "Un ejemplo de entrenamiento"
        ],
        "x": "El tamaño del modelo a menudo se cita en parámetros, p. ej. 70B."
      }
    }
  },
  "ai-llm-basics": {
    "title": "Fundamentos de los LLM",
    "summary": "Tokens, ventanas de contexto, muestreo y redacción de prompts.",
    "cards": {
      "111dfb10-9b7e-4261-9a08-f618afa3fc5c": {
        "a": "Incluir ejemplos de entrada y salida deseadas en el prompt, para este servicio",
        "q": "¿Qué es la redacción few-shot?",
        "wrong": [
          "Entrenar con pocas GPU",
          "Mantener prompts muy cortos para que el modelo responda rápido según la configuración vigente",
          "Preguntar a varios modelos en el marco del despliegue descrito aquí para este tipo de carga de trabajo"
        ],
        "x": "Zero-shot no da ejemplos."
      },
      "19bd167a-4f1e-425e-8506-676ac403b5b4": {
        "a": "Instrucciones que fijan rol y reglas del modelo",
        "q": "¿Qué es un prompt de sistema?",
        "wrong": [
          "El primer mensaje de usuario",
          "Los datos de entrenamiento del modelo",
          "Una clave API"
        ],
        "x": "Pon ahí guía y restricciones persistentes."
      },
      "39c49483-85f1-45de-a4f4-b5a0d4ead6f8": {
        "a": "La fecha después de la cual el modelo no tiene datos de entrenamiento, en línea con la práctica estándar",
        "q": "¿Qué es una fecha límite de conocimiento?",
        "wrong": [
          "El número máximo de tokens en una solicitud para el perímetro afectado por esta pregunta como prevé la configuración descrita",
          "Un límite de tasa",
          "Un filtro de seguridad en la situación presentada por la pregunta en este contexto preciso para el entorno descrito"
        ],
        "x": "Usa búsqueda o recuperación para hechos más recientes."
      },
      "3d62e8ac-a473-4ecb-b123-189f53bee9d9": {
        "a": "Un vector que representa significado",
        "q": "¿Qué es un embedding?",
        "wrong": [
          "Un archivo comprimido",
          "Un conteo de tokens",
          "Un formato de imagen"
        ],
        "x": "Usado para búsqueda semántica y RAG."
      },
      "4aa84518-eb92-4132-9fe9-d702eeaa1859": {
        "a": "Para que el código pueda analizar la salida de forma confiable",
        "q": "¿Por qué pedir a un modelo responder en JSON estructurado?",
        "wrong": [
          "Es más barato, costando menos tokens por llamada",
          "Evita alucinaciones por completo, garantizando respuestas verdaderas",
          "Hace respuestas más largas, añadiendo detalle extra"
        ],
        "x": "Muchas API ofrecen salidas estructuradas o esquemas de herramientas para imponerlo."
      },
      "978fe03f-ef19-4b94-98bc-a347fb98de76": {
        "a": "Pesos descargables vs. acceso solo API",
        "q": "¿Modelo de pesos abiertos vs. cerrado?",
        "wrong": [
          "Gratis vs. pagado solo",
          "Pequeño vs. grande",
          "Viejo vs. nuevo"
        ],
        "x": "Compromiso: control y privacidad vs. capacidad y operaciones gestionadas."
      },
      "ae196fe0-ab08-4a6e-b6cb-2008065f2238": {
        "a": "Un fragmento de texto que procesa el modelo, en esta plataforma",
        "q": "¿Qué es un token?",
        "wrong": [
          "Una contraseña, un secreto usado para iniciar sesión",
          "Una oración entera, completa con punto final",
          "Un núcleo GPU, una unidad de procesamiento en la tarjeta en este contexto preciso"
        ],
        "x": "Precios y límites se cuentan en tokens."
      },
      "c6331ea3-4fa1-42b9-aad8-f970ec5d5aef": {
        "a": "Aprende lenguaje prediciendo el siguiente token, para este sistema",
        "q": "¿Qué hace el preentrenamiento?",
        "wrong": [
          "Alinea el modelo a valores humanos, haciéndolo más seguro en las condiciones operativas descritas",
          "Añade herramientas, dejando que el modelo llame funciones según los ajustes actualmente vigentes aquí",
          "Comprime el modelo, reduciéndolo para despliegue"
        ],
        "x": "Ajuste fino y RLHF dan forma luego al comportamiento."
      },
      "efc15ab8-bbc4-4ce2-aa02-36d65398ae26": {
        "a": "El máximo de tokens que el modelo puede considerar a la vez",
        "q": "¿Qué es la ventana de contexto?",
        "wrong": [
          "La cantidad de datos de entrenamiento que vio el modelo para el entorno descrito",
          "Tamaño de pantalla",
          "Tiempo de respuesta"
        ],
        "x": "Incluye prompt de sistema, conversación, documentos y salida."
      },
      "f66446f7-6f20-4ec7-8eb3-94232190411d": {
        "a": "Salida segura pero falsa o fabricada",
        "q": "¿Qué es una alucinación?",
        "wrong": [
          "Un fallo, el programa deteniéndose inesperadamente",
          "Una respuesta lenta, el modelo tardando minutos en responder una pregunta simple",
          "Un rechazo, declinando responder la pregunta"
        ],
        "x": "Reduce con anclaje (RAG), citas y verificación."
      },
      "fc266f86-275e-4989-9f6c-fc0c0abe316d": {
        "a": "Aleatoriedad del muestreo",
        "q": "¿Qué controla la temperatura?",
        "wrong": [
          "Tamaño del modelo, el conteo de parámetros que fija la temperatura de muestreo",
          "Longitud de respuesta, cuántos tokens produce",
          "Costo, cuánto cobra cada llamada API"
        ],
        "x": "Baja = enfocado y repetible; alta = más variado."
      }
    }
  }
};
