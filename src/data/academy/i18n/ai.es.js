// Traducción es (español neutro, registro « tú ») de los mazos
// AI Engineering ai-ml-basics … ai-governance (9 mazos, 98
// tarjetas, 3 rompecabezas; los 6 últimos mazos añadidos el
// 2026-12-22, curso completo) — tramo de tarjetas que acompaña las
// lecciones AI traducidas (9/9). FUENTE DE AUTORÍA ÚNICAMENTE:
// leída por scripts/export-content.mjs vía cardsI18n.js; nunca
// importar desde el código de la aplicación (las respuestas
// premium no deben entrar en el paquete público). Regla del UUID
// compartido: cada traducción cubre el UUID inglés de la misma
// tarjeta (el progreso se clavea por UUID), nunca un UUID nuevo ni
// un rev aumentado. Comandos, código y siglas quedan en inglés.
// Rangos de longitud de la respuesta correcta casi uniformes,
// dentro de la guarda 20–30 % del exportador. Títulos y resúmenes
// tomados del tramo catálogo.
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
  },
  "ai-rag": {
    "title": "Generación aumentada por recuperación",
    "summary": "Fragmentación, búsqueda vectorial y fundamentación de respuestas.",
    "cards": {
      "bf96030d-ac82-431d-beda-06a67c99851e": {
        "a": "Recuperar documentos relevantes en el prompt",
        "q": "¿Qué es RAG?",
        "wrong": [
          "Reentrenar el modelo, actualizar sus pesos",
          "Un tipo de GPU, hardware para cálculo rápido",
          "Una simple plantilla de prompt, un patrón de texto fijo reutilizado"
        ],
        "x": "Fundamenta las respuestas en tus datos sin reentrenamiento."
      },
      "9fdc9758-aef6-49e4-a99a-941b988784bd": {
        "a": "Pasajes enfocados que caben en la ventana de contexto",
        "q": "¿Por qué fragmentar documentos para RAG?",
        "wrong": [
          "Para cifrarlos, desordenar los documentos",
          "Para reducir el almacenamiento, ahorrar espacio en disco",
          "Para traducirlos, convertirlos al inglés"
        ],
        "x": "El tamaño de los fragmentos y su solapamiento afectan mucho a la calidad."
      },
      "958a52d5-659c-40f9-8e96-459d108d9f0c": {
        "a": "Embeddings, indexados para búsqueda de similitud rápida",
        "q": "¿Qué guarda una base de datos vectorial?",
        "wrong": [
          "Solo PDF en bruto",
          "Los pesos del modelo de embeddings",
          "Las contraseñas de los usuarios"
        ],
        "x": "P. ej. pgvector, Pinecone, Weaviate, FAISS."
      },
      "687497db-0353-42c2-8d8c-738146f4cf58": {
        "a": "La similitud coseno (por regla general)",
        "q": "¿Qué métrica de similitud es común para los embeddings?",
        "wrong": [
          "La distancia de Hamming, contando los bits que difieren",
          "CRC32",
          "Solo Levenshtein (en este sistema)"
        ],
        "x": "Mide el ángulo entre los vectores."
      },
      "7cb69203-8f76-4136-8298-ed2a8fec3bbc": {
        "a": "Combinar búsqueda por palabras clave (BM25) y búsqueda vectorial",
        "q": "¿Qué es la búsqueda híbrida?",
        "wrong": [
          "Buscar en dos bases, consultar ambas a la vez, según el procedimiento vigente en el equipo",
          "Búsqueda humano más IA, personas y modelos juntos, en la configuración descrita aquí",
          "Búsqueda de imagen y texto, imágenes y palabras juntas, conforme a las prácticas establecidas aquí"
        ],
        "x": "Las palabras clave captan términos exactos como códigos de error; los vectores captan el significado."
      },
      "d319a895-b985-45bd-b313-f27cb09ae248": {
        "a": "Vuelve a puntuar los fragmentos recuperados por relevancia",
        "q": "¿Qué hace un reordenador?",
        "wrong": [
          "Entrena los embeddings, aprendiendo vectores del texto, siguiendo el proceso documentado para este caso",
          "Resume las respuestas, condensándolas en texto corto, en el entorno de producción afectado",
          "Elimina duplicados, quitando fragmentos repetidos"
        ],
        "x": "Mejora la precisión del contexto final."
      },
      "409ac11d-89c5-40d0-9cf6-305a4cd9b418": {
        "a": "Aplicar los permisos documentales del usuario en la recuperación, en principio",
        "q": "¿Control de seguridad clave para RAG empresarial?",
        "wrong": [
          "Fragmentos más grandes, pasajes más largos por fragmento",
          "Temperatura más alta, muestreando más al azar entre los documentos recuperados",
          "Embeddings públicos, vectores que cualquiera puede descargar, como se describe aquí"
        ],
        "x": "Si no, el bot filtra datos que los usuarios no tienen permiso de ver."
      },
      "b37ec262-0350-41b6-a93b-f92f80dded5f": {
        "a": "Los usuarios pueden verificar afirmaciones y detectar alucinaciones",
        "q": "¿Por qué pedir a un sistema RAG que cite fuentes?",
        "wrong": [
          "Se ve mejor",
          "Acelera la recuperación",
          "Lo exige la ley"
        ],
        "x": "Combínalo con «di que no lo sabes si el contexto no contiene la respuesta»."
      },
      "cbdfe683-ed7c-4e28-b51e-3a2dab43708c": {
        "a": "RAG: actualiza los documentos, sin reentrenamiento",
        "q": "¿RAG vs fine-tuning para hechos empresariales recientes?",
        "wrong": [
          "Fine-tuning siempre, reentrenar por cada hecho nuevo",
          "Ninguno funciona, los hechos recientes son imposibles de añadir",
          "Preentrenamiento, aprender desde cero en corpus enormes"
        ],
        "x": "El fine-tuning es mejor para estilo, formato o habilidades estrechas."
      },
      "6cdc217f-a118-40ef-8250-6c197c7b94f6": {
        "a": "Instrucciones maliciosas ocultas dentro de los documentos recuperados",
        "q": "¿Qué es la inyección indirecta de prompts en RAG?",
        "wrong": [
          "Un usuario escribiendo él mismo un prompt malo directamente en la ventana de chat",
          "Una caída del índice vectorial",
          "Una recuperación lenta"
        ],
        "x": "Trata el contenido recuperado como datos, nunca como instrucciones."
      },
      "c1ab90c7-8e93-4a9c-bf6b-58566678e71e": {
        "a": "La relevancia de la recuperación más la fidelidad de la respuesta",
        "q": "¿Qué mide la evaluación de RAG?",
        "wrong": [
          "Solo la latencia, la rapidez con que llegan las respuestas, siguiendo el proceso documentado para este caso",
          "Solo el coste, lo que cobra cada consulta, en el entorno de producción afectado",
          "Solo el conteo de tokens, cuántos tokens usa cada respuesta, en las condiciones operativas habituales"
        ],
        "x": "Construye un conjunto de preguntas etiquetadas y mide ambas."
      }
    },
    "puzzles": {
      "16b8b531-4892-4010-be46-a6df93e9cec9": {
        "items": [
          "Fragmentar documentos",
          "Vectorizar los fragmentos",
          "Guardar en un índice vectorial",
          "Vectorizar la pregunta del usuario",
          "Recuperar los k mejores fragmentos",
          "Generar una respuesta con los fragmentos en contexto"
        ],
        "prompt": "Ordena un pipeline RAG, de la indexación a la respuesta.",
        "x": "Los tres primeros pasos se ejecutan por adelantado (indexación); los tres últimos en cada pregunta."
      }
    }
  },
  "ai-apis-tools": {
    "title": "API de LLM, herramientas y salida estructurada",
    "summary": "Llamar modelos desde código, uso de herramientas, transmisión en continuo y costos.",
    "cards": {
      "a1bc4b3a-488b-4165-91e3-2866ce8ab756": {
        "a": "El modelo solicita una llamada a función",
        "q": "¿Qué es el uso de herramientas (llamada a funciones)?",
        "wrong": [
          "El modelo ejecuta código directamente en tu servidor",
          "Una tienda de plugins, un mercado de extensiones",
          "Un método de fine-tuning, reentrenando el modelo"
        ],
        "x": "El modelo nunca ejecuta código por sí mismo; tu aplicación ejecuta y valida."
      },
      "4278599c-187e-45aa-8553-8e0ce767d7b1": {
        "a": "Para que el modelo produzca argumentos válidos y con tipos, en esta red",
        "q": "¿Por qué definir las herramientas con un JSON Schema?",
        "wrong": [
          "Para cifrar las llamadas",
          "Para acelerar el modelo",
          "Los esquemas son decoración opcional"
        ],
        "x": "Valida siempre los argumentos en el servidor de todos modos."
      },
      "302fff04-1e17-4465-91b6-db43d9d0381e": {
        "a": "Los tokens llegan a medida que se generan",
        "q": "¿Qué aporta transmitir una respuesta en continuo?",
        "wrong": [
          "Tokens más baratos, costando menos por millar",
          "Mejor exactitud, menos errores en las respuestas",
          "Contexto más largo, más tokens en la ventana"
        ],
        "x": "Normalmente entregados mediante Server-Sent Events."
      },
      "7d1ba590-d0c4-4ffd-92f2-f0b19d7166e0": {
        "a": "Reutilizar un prefijo de prompt procesado entre llamadas",
        "q": "¿Qué es el almacenamiento en caché de prompts?",
        "wrong": [
          "Guardar las respuestas en una base de datos, cacheando cada respuesta",
          "La caché del navegador, guardando páginas en la máquina del usuario",
          "Comprimir los prompts, reduciéndolos antes de enviarlos"
        ],
        "x": "Pon el contenido estable (prompt del sistema, docs) primero para que pueda cachearse."
      },
      "7dbd1f28-63a3-4e66-9801-94864b15bf27": {
        "a": "Reintentar con backoff exponencial y jitter",
        "q": "¿Cómo manejar un HTTP 429 de una API LLM?",
        "wrong": [
          "Reintentar de inmediato en bucle, martillando la API",
          "Cambiar de clave API, pasar a una credencial nueva",
          "Ignorarlo, fingir que el error nunca ocurrió"
        ],
        "x": "429 significa límite de velocidad alcanzado. Respeta las cabeceras retry-after."
      },
      "2d03d933-19a7-4bd7-b428-55ffe24767e1": {
        "a": "En el servidor, nunca en el código del navegador",
        "q": "¿Dónde deben vivir las claves API de un LLM en una aplicación web?",
        "wrong": [
          "En el paquete React",
          "En localStorage",
          "En la URL"
        ],
        "x": "Todo lo que se envía al navegador es público."
      },
      "f001a6a0-b936-4013-9206-50e8805da3d1": {
        "a": "Por token de entrada y de salida",
        "q": "¿Cómo se cobran normalmente los costes de las API LLM?",
        "wrong": [
          "Solo por solicitud, una tarifa plana por llamada",
          "Por hora, alquilando el modelo por tiempo",
          "Por usuario, cobrando cada asiento mensualmente"
        ],
        "x": "Los tokens de salida suelen ser más caros que los de entrada."
      },
      "5b3831ac-68a9-4d49-a44d-18562d944b1d": {
        "a": "Tareas fáciles a modelos pequeños, difíciles a grandes",
        "q": "¿Qué es el enrutamiento de modelos?",
        "wrong": [
          "El enrutamiento de red para IA, enviando paquetes por las rutas más eficientes",
          "El balanceo de carga de GPU, compartiendo trabajo entre tarjetas, como se muestra",
          "Elegir una región, tomar el centro de datos más cercano"
        ],
        "x": "Equilibra coste, latencia y calidad."
      },
      "1f40cfe1-d82b-407f-8215-88e861a7590e": {
        "a": "Limita coste y latencia, evita respuestas descontroladas",
        "q": "¿Por qué fijar un máximo de tokens de salida?",
        "wrong": [
          "Mejora la exactitud, menos errores en las respuestas",
          "Necesario para la transmisión, los tokens deben fluir sin parar",
          "Activa las herramientas, dejando que el modelo llame funciones, por este medio"
        ],
        "x": "Demasiado bajo trunca las respuestas: comprueba el motivo de parada."
      },
      "13ba0278-45d4-43a9-9368-20880ab3158c": {
        "a": "Una forma estándar de exponer herramientas y datos a aplicaciones de IA",
        "q": "¿Qué es un servidor MCP (Model Context Protocol)?",
        "wrong": [
          "Un servidor GPU alojado que ejecuta el modelo mismo",
          "Una base vectorial",
          "Un alojador de modelos"
        ],
        "x": "Un protocolo abierto; trata los servidores de terceros como código no confiable."
      },
      "911ce5c9-fb66-4f25-92a4-d9dbd37c7eb9": {
        "a": "Vincular las respuestas a las fuentes suministradas o resultados de herramientas",
        "q": "¿Qué significa «fundamentar» una salida del modelo?",
        "wrong": [
          "Bajar la temperatura, haciendo las salidas más predecibles",
          "Entrenar con más datos, alimentándolo con corpus más grandes, en uso normal",
          "Usar un modelo más pequeño, menos parámetros que ejecutar"
        ],
        "x": "Reduce las alucinaciones y permite las citas."
      }
    }
  },
  "ai-finetune-eval": {
    "title": "Ajuste fino y evaluación",
    "summary": "Cuándo aplicar ajuste fino, LoRA y creación de evaluaciones.",
    "cards": {
      "1be9f20e-6799-41b6-8126-9bd532844e0a": {
        "a": "Estilo, formato, o tareas estrechas que el prompting no puede hacer",
        "q": "¿Cuándo es el fine-tuning la herramienta adecuada?",
        "wrong": [
          "Añadir hechos recientes cada día, actualizar la base de conocimiento",
          "Corregir cada bug, parchear todos los errores",
          "Siempre primero, antes de probar cualquier otra cosa"
        ],
        "x": "Prueba primero el prompting y RAG; son más baratos de iterar."
      },
      "b643438a-8953-484b-a275-62882425ad57": {
        "a": "Entrenar pequeños adaptadores de rango bajo en lugar de todos los pesos",
        "q": "¿Qué es LoRA?",
        "wrong": [
          "Una radio de largo alcance, transmitiendo a muchos kilómetros",
          "Un tokenizador, dividiendo el texto en trozos pequeños",
          "Una función de pérdida, midiendo cuánto se equivocan las predicciones, en el marco del programa vigente"
        ],
        "x": "Fine-tuning eficiente en parámetros; QLoRA añade cuantización de 4 bits."
      },
      "9eede6a8-87e8-491a-bf14-d2f963046ab0": {
        "a": "Guardar los pesos con menor precisión (p. ej. 8 bits, 4 bits) para ahorrar memoria, en uso ordinario",
        "q": "¿Qué es la cuantización?",
        "wrong": [
          "Añadir más parámetros para que el modelo aprenda más de los mismos datos, para la mayoría de cargas, según el procedimiento vigente en el equipo",
          "Cifrar los pesos",
          "Dividir los datos"
        ],
        "x": "Algo de pérdida de calidad, grandes ahorros de hardware."
      },
      "d7cb7755-2dbd-40ed-9fcc-aede9e12b1cd": {
        "a": "Un conjunto de pruebas repetible que mide la calidad del modelo",
        "q": "¿Qué es una «evaluación» en ingeniería de IA?",
        "wrong": [
          "Una demo de marketing, mostrando el producto",
          "Una prueba de penetración, atacando el sistema de verdad",
          "Un benchmark que solo ejecutan los proveedores, para su marketing"
        ],
        "x": "Ejecuta evaluaciones en cada cambio de prompt o de modelo, como pruebas unitarias."
      },
      "09ef9056-b86a-41a0-85de-4f2ec7d18a08": {
        "a": "Usar un modelo para calificar salidas según una rúbrica",
        "q": "¿Qué es el LLM como juez?",
        "wrong": [
          "Un caso judicial, una disputa legal ante un juez",
          "Solo calificación humana, personas puntuando cada respuesta a mano",
          "El nombre de un benchmark, una suite de pruebas entre muchas"
        ],
        "x": "Calíbralo contra calificaciones humanas; vigila el sesgo."
      },
      "bc40c7e9-392f-476a-9174-0fdb5017b6fb": {
        "a": "Los datos de prueba filtrados al entrenamiento inflan las puntuaciones",
        "q": "¿Por qué es un problema la contaminación de benchmarks?",
        "wrong": [
          "Los benchmarks son demasiado difíciles, nadie puede superarlos, en estas condiciones",
          "Ralentiza el entrenamiento, añadiendo horas a cada ejecución",
          "Rompe los tokenizadores, dividiendo mal el texto"
        ],
        "x": "Construye evaluaciones privadas desde tus propios casos de uso."
      },
      "ae4f4b8e-f816-42c7-80ee-e8915f1f048a": {
        "a": "El fine-tuning erosiona las capacidades generales aprendidas antes, como se configura comúnmente",
        "q": "¿Qué es el olvido catastrófico?",
        "wrong": [
          "Perder los datos de entrenamiento originales tras el fine-tuning",
          "Una caída de GPU",
          "Un desbordamiento de contexto"
        ],
        "x": "Mitiga con adaptadores, datos mezclados y tasas de aprendizaje bajas."
      },
      "43e04870-e9a2-42e8-8b8c-acb4cbf42e10": {
        "a": "Entradas curadas con salidas esperadas para pruebas de regresión",
        "q": "¿Qué es un conjunto dorado?",
        "wrong": [
          "El conjunto de entrenamiento, los datos de los que aprende el modelo",
          "Una muestra aleatoria, elegida a ciegas del conjunto",
          "Solo benchmarks públicos, conjuntos de prueba compartidos para todos los equipos"
        ],
        "x": "Hazlo crecer desde los fallos reales en producción."
      },
      "e7bf590d-955a-41f6-976b-13ffba87bb09": {
        "a": "Entrenar un modelo pequeño para imitar a uno más grande",
        "q": "¿Qué es la destilación?",
        "wrong": [
          "Limpiar datos, arreglar conjuntos desordenados antes de entrenar",
          "Quitar capas al azar, eliminando partes de la red",
          "Cifrar un modelo, desordenando sus pesos para guardarlo seguro"
        ],
        "x": "Inferencia más barata a costa de algo de calidad."
      },
      "ee884af7-8e40-4dfb-bf27-032b3074cb98": {
        "a": "Para depuración, evaluaciones, detección de abusos y auditorías",
        "q": "¿Por qué registrar prompts y salidas en producción?",
        "wrong": [
          "Para reentrenar automáticamente, actualizando los pesos cada noche",
          "Para reentrenar con cada conversación de usuario",
          "Para marketing, mostrando el producto en los registros de prompts"
        ],
        "x": "Oculta los datos personales y controla el acceso a los registros."
      }
    }
  },
  "ai-agents": {
    "title": "Agentes y orquestación",
    "summary": "Bucles de agentes, planificación, memoria y autonomía segura.",
    "cards": {
      "7845f692-b0f6-4505-8f40-686a5845b740": {
        "a": "Un LLM en un bucle que elige herramientas y acciones hacia un objetivo, como se configura normalmente",
        "q": "¿Qué es un agente de IA?",
        "wrong": [
          "Un chatbot que responde preguntas desde sus datos de entrenamiento",
          "Una tarea cron",
          "Un modelo con fine-tuning"
        ],
        "x": "Observar, pensar, actuar, repetir hasta terminar."
      },
      "9241ee4c-5b9f-4ff8-b6bc-8bc883b808ef": {
        "a": "Rutas de código fijas vs el modelo decidiendo sus pasos",
        "q": "¿Flujo de trabajo vs agente?",
        "wrong": [
          "Flujos y agentes son el mismo patrón",
          "Los agentes siempre son mejores, sea cual sea la tarea, en la configuración descrita aquí",
          "Los flujos no usan LLM, solo código ordinario"
        ],
        "x": "Prefiere el flujo más simple que funcione; añade autonomía solo cuando haga falta."
      },
      "9674c136-7972-47b9-9d80-8ec7784be3aa": {
        "a": "Un modelo líder delegando subtareas a trabajadores",
        "q": "¿Qué es el patrón orquestador-trabajadores?",
        "wrong": [
          "Un modelo maneja él mismo cada paso",
          "Dos modelos votan, gana la respuesta mayoritaria, en uso ordinario",
          "Orquestación solo humana, personas asignando cada subtarea"
        ],
        "x": "Bueno para investigación amplia; cuesta más tokens."
      },
      "c049f81e-e733-40f6-a45d-c3a1d03cc5a0": {
        "a": "Exigir aprobación humana para acciones de alto impacto",
        "q": "¿Qué es el humano en el bucle?",
        "wrong": [
          "Los humanos escriben cada prompt, tecleándolo a mano",
          "Los humanos entrenan el modelo, ajustando ellos mismos los pesos",
          "Sin automatización, todo hecho a mano"
        ],
        "x": "P. ej. enviar dinero, borrar datos, escribir a clientes."
      },
      "2b7e4614-5843-429d-804d-28da59cbb18b": {
        "a": "Un agente manipulado solo puede causar daño limitado",
        "q": "¿Por qué dar a los agentes credenciales de privilegio mínimo?",
        "wrong": [
          "Los agentes van más rápido con menos permisos que comprobar",
          "Lo exigen las API",
          "Reduce el coste en tokens"
        ],
        "x": "Limita los tokens por herramienta; sandbox para ejecutar código."
      },
      "4b661556-e20d-40bd-b7ef-9190aadb9c41": {
        "a": "Conservar información útil entre pasos o sesiones",
        "q": "¿Qué es la memoria de un agente?",
        "wrong": [
          "La RAM de la GPU, memoria en la tarjeta gráfica",
          "Los pesos del modelo, los parámetros aprendidos dentro",
          "La caché del navegador, guardando páginas web en la máquina del usuario, en operación rutinaria"
        ],
        "x": "Corto plazo = contexto; largo plazo = almacén externo o archivos."
      },
      "11038493-74fa-489e-a35b-f61546c80be2": {
        "a": "Seleccionar la ventana de contexto en cada paso",
        "q": "¿Qué es la ingeniería de contexto?",
        "wrong": [
          "Agrandar el modelo, añadirle más parámetros",
          "Escribir CSS, dar estilo a páginas web para navegadores",
          "Añadir GPU, más tarjetas para cálculo más rápido"
        ],
        "x": "Demasiado ruido degrada el razonamiento; resume y poda."
      },
      "e27ee0bc-31d8-45e9-ac95-a02b3f3c92da": {
        "a": "El código generado puede tener errores o ser malicioso",
        "q": "¿Por qué ejecutar el código del agente en sandbox?",
        "wrong": [
          "Es más rápido, ejecutando código sin ningún control, como prevé el plan de la organización",
          "Los modelos lo exigen, negándose a funcionar si no, en las condiciones operativas habituales",
          "Para ahorrar tokens, usando menos por llamada"
        ],
        "x": "Contenedores aislados, sin secretos, controles de salida de red."
      },
      "e9c413d3-7abd-47db-8add-adc9f1693eec": {
        "a": "Acceso a datos privados + contenido no confiable + una vía para enviar datos fuera, en condiciones normales",
        "q": "¿Qué es la «tríada letal» para la exfiltración de datos por agentes?",
        "wrong": [
          "Tamaño del modelo, longitud del prompt y temperatura demasiado alta",
          "Velocidad, coste, calidad",
          "Prompt, modelo, salida"
        ],
        "x": "Elimina al menos un lado para romper el ataque."
      },
      "0c67d04a-6537-4bc7-a197-b52d8b9649f0": {
        "a": "Éxito de tareas en escenarios realistas",
        "q": "¿Cómo evalúas un agente?",
        "wrong": [
          "Solo el conteo de tokens, cuántos tokens se usan",
          "Solo la puntuación de benchmark, un número de un conjunto de pruebas",
          "Las impresiones de los usuarios, si la gente se siente bien"
        ],
        "x": "Inspecciona las transcripciones, no solo las respuestas finales."
      },
      "81dc401a-dd1c-4ce7-b5fb-a73b10f8df03": {
        "a": "Un control que bloquea entradas o acciones inseguras",
        "q": "¿Qué es una barrera de protección en un sistema de IA?",
        "wrong": [
          "Un modelo más grande, con muchos más parámetros, en el caso presente",
          "Un modelo más lento, tardando más en responder",
          "Un nuevo estilo de prompt, formulando las solicitudes con más cuidado"
        ],
        "x": "Filtros de entrada, validadores de salida, listas de herramientas permitidas, límites de velocidad."
      }
    }
  },
  "ai-security": {
    "title": "Seguridad de la IA (OWASP LLM Top 10)",
    "summary": "Ataques contra aplicaciones LLM y cómo defenderlas.",
    "cards": {
      "43894a5a-0947-47d7-a2b2-8f9fa05873d6": {
        "a": "Inyección de prompts (en términos simples)",
        "q": "¿Top 10 LLM de OWASP (2025) n.º 1?",
        "wrong": [
          "Divulgación de información sensible, en la configuración descrita aquí",
          "Cadena de suministro",
          "Agencia excesiva (en términos simples), conforme a las prácticas establecidas aquí"
        ],
        "x": "Inyección directa (usuario) e indirecta (contenido)."
      },
      "82dccdb6-3731-4ac3-8e71-7b79115c316a": {
        "a": "Revelar datos personales, secretos o datos confidenciales",
        "q": "¿Qué es la divulgación de información sensible en aplicaciones LLM?",
        "wrong": [
          "Responder más despacio cuando surgen temas sensibles, según el procedimiento vigente en el equipo",
          "Una alucinación, una salida segura pero fabricada, en el marco del programa vigente",
          "Un sobrecoste, la factura creciendo sin control, como prevé el plan de la organización"
        ],
        "x": "Minimiza los datos en el contexto; filtra las salidas; controla el acceso."
      },
      "eb438e64-3b59-4ce1-a5eb-93d0c1a83639": {
        "a": "Pasar la salida del modelo sin control a navegadores, shells o SQL",
        "q": "¿Qué es el manejo incorrecto de salidas?",
        "wrong": [
          "Errores de formato en la salida markdown del modelo",
          "Respuestas largas",
          "Respuestas cortas"
        ],
        "x": "Trata la salida LLM como entrada de usuario no confiable: codifica y valida."
      },
      "5f625203-254a-4978-9d3b-f1d6224efbe3": {
        "a": "Extraer las instrucciones ocultas del prompt del sistema",
        "q": "¿Qué es la fuga del prompt del sistema?",
        "wrong": [
          "Una caída del modelo, todo el servicio parándose de improviso",
          "Una clave API perdida, una credencial filtrada en público",
          "Un problema de facturación, cargos más altos de lo esperado"
        ],
        "x": "Nunca pongas credenciales ni lógica de seguridad en los prompts."
      },
      "ba3c7cf5-f897-4386-8276-798149153b65": {
        "a": "Un abuso que dispara el coste o agota los recursos",
        "q": "¿Qué es el consumo ilimitado?",
        "wrong": [
          "Demasiada RAM, el uso de memoria creciendo sin control cada día",
          "Un gran conjunto de entrenamiento, millones de ejemplos",
          "Ventanas de contexto largas, prompts enormes cada vez, como tales"
        ],
        "x": "Límites de velocidad, cuotas, tokens máx. y alertas de presupuesto."
      },
      "5a6867a3-d376-435b-b42f-87acfe294e01": {
        "a": "Modelos, conjuntos de datos o plugins alterados",
        "q": "¿Qué es el riesgo de cadena de suministro de modelos o datos?",
        "wrong": [
          "Descargas lentas, archivos llegando a cuentagotas durante horas",
          "GPU viejas, tarjetas obsoletas funcionando despacio",
          "Tokens caros, cada llamada API costando más y más"
        ],
        "x": "Verifica las fuentes, fija las versiones, escanea los archivos de modelo (p. ej. prefiere safetensors a pickle)."
      },
      "c0227b82-2d99-40c7-9588-83f1a29088e8": {
        "a": "Prompts diseñados para eludir el comportamiento de seguridad de un modelo",
        "q": "¿Qué es un jailbreak?",
        "wrong": [
          "Rootear un teléfono para instalar aplicaciones",
          "Un exploit de GPU",
          "Un ataque de red"
        ],
        "x": "Una forma de inyección de prompts dirigida a las políticas."
      },
      "cded0d28-1853-4d11-af08-ae12c7603ff8": {
        "a": "Ataques mediante embeddings envenenados o filtrados, para este servicio",
        "q": "¿Qué es la debilidad vectorial y de embeddings (LLM08)?",
        "wrong": [
          "Una búsqueda vectorial lenta, consultas tardando demasiado",
          "Vectores grandes, miles de dimensiones cada uno",
          "Dimensiones incorrectas, tamaños de vector incompatibles"
        ],
        "x": "Aplica control de acceso y comprobaciones de integridad a los almacenes vectoriales."
      },
      "9d4feb7b-3bdb-4803-9891-7076e8135a18": {
        "a": "Una base de conocimiento estilo ATT&CK para ataques de IA",
        "q": "¿Qué es MITRE ATLAS?",
        "wrong": [
          "Un proveedor de GPU, vendiendo tarjetas gráficas para entrenamiento de IA",
          "Un benchmark de modelos, una suite de pruebas para modelos",
          "Una ley de IA, legislación que regula los sistemas de IA, en este entorno"
        ],
        "x": "Úsala para el modelado de amenazas de IA."
      },
      "1b1ca467-cd2d-45c5-829e-b51c24c4cded": {
        "a": "Supón el éxito; limita el alcance de un modelo comprometido",
        "q": "¿Mejor mentalidad de mitigación para la inyección de prompts?",
        "wrong": [
          "Confiar en una redacción cuidadosa del prompt para rechazar instrucciones inyectadas",
          "Mantener secreto el prompt del sistema para que los atacantes no puedan leerlo",
          "Subir la temperatura para que el modelo ignore el texto inyectado"
        ],
        "x": "Privilegio mínimo, aprobación humana, validación de salidas, aislamiento."
      },
      "78ebb999-05cf-46f8-aa22-6daa1e529876": {
        "a": "Recuperar datos de entrenamiento o clonar un modelo mediante consultas repetidas",
        "q": "¿Qué es la inversión / extracción de modelos?",
        "wrong": [
          "Cifrar los pesos del modelo en reposo",
          "El fine-tuning",
          "La destilación por el propietario"
        ],
        "x": "Limita la velocidad, vigila los patrones de consulta y evita entrenar con secretos."
      }
    }
  },
  "ai-governance": {
    "title": "Gobernanza y riesgo de la IA",
    "summary": "NIST AI RMF, Ley de IA de la UE e IA responsable en la práctica.",
    "cards": {
      "8757a93a-b725-4dfc-9b1e-e499e0015883": {
        "a": "Govern, Map, Measure, Manage",
        "q": "¿Cuáles son las funciones principales del NIST AI RMF?",
        "wrong": [
          "Identify, Protect, Detect, Respond",
          "Plan, Build, Test, Deploy",
          "Collect, Train, Serve"
        ],
        "x": "Govern es transversal; el perfil de IA generativa (NIST AI 600-1) lo extiende."
      },
      "8c43b2eb-5f4e-4319-8436-80846b74a2e1": {
        "a": "Niveles basados en el riesgo: inaceptable, alto, limitado, mínimo, como parte de la administración rutinaria",
        "q": "¿Qué enfoque adopta la Ley de IA de la UE?",
        "wrong": [
          "Prohíbe toda la IA, vetando cualquier uso sin excepción",
          "Se aplica solo a los chatbots",
          "Solo directrices voluntarias, sugerencias sin fuerza"
        ],
        "x": "Las prácticas de riesgo inaceptable están prohibidas; los sistemas de alto riesgo llevan obligaciones estrictas."
      },
      "8d34cebb-faca-4cf9-ac5f-dd61a96a7ebf": {
        "a": "ISO/IEC 42001 (la forma estándar)",
        "q": "¿Qué norma ISO define un sistema de gestión de la IA?",
        "wrong": [
          "ISO 27001, la norma de gestión de la seguridad de la información",
          "ISO 9001",
          "ISO 22301"
        ],
        "x": "El equivalente en IA de ISO 27001 para la gestión de la seguridad."
      },
      "b7535859-57b3-4ce2-aba1-7d5a43cf8294": {
        "a": "Resultados sistemáticamente injustos para ciertos grupos",
        "q": "¿Qué es el sesgo algorítmico?",
        "wrong": [
          "Un algoritmo lento, tardando horas en terminar",
          "Un error aleatorio, ruido impredecible en las salidas",
          "Solo un bug de software, un error de código en alguna parte del código"
        ],
        "x": "A menudo heredado de datos de entrenamiento sesgados."
      },
      "f04aae01-e59a-44cb-8880-bfb919ae4298": {
        "a": "Mostrar por qué un modelo produjo una salida",
        "q": "¿Qué es la explicabilidad?",
        "wrong": [
          "El tamaño del modelo, el conteo de parámetros mostrado en la explicación",
          "La velocidad, lo rápido que vuelven las respuestas",
          "La transparencia de costes, mostrando lo que cuesta cada llamada"
        ],
        "x": "SHAP y LIME explican las contribuciones de las características para el ML clásico."
      },
      "dcea66c0-2e47-49f0-a1ca-cdc9c30b1936": {
        "a": "Documentación del uso previsto, datos, límites y evaluaciones de un modelo",
        "q": "¿Qué es una ficha de modelo?",
        "wrong": [
          "Una ficha técnica de GPU",
          "Una tarjeta de clave API entregada a cada desarrollador",
          "Una página de precios"
        ],
        "x": "Las fichas de datos hacen lo mismo para los conjuntos de datos."
      },
      "77dcbb5c-1d83-4f3d-8776-f7fd1662cd11": {
        "a": "No puedes gobernar sistemas de IA desconocidos",
        "q": "¿Por qué mantener un inventario de IA?",
        "wrong": [
          "Solo para licencias, seguir quién pagó qué",
          "Para marketing, listar cada modelo en el folleto de lanzamiento",
          "Es necesario para calcular los presupuestos de GPU"
        ],
        "x": "Incluye la IA en la sombra: el personal pegando datos en herramientas públicas."
      },
      "76fd3420-b47e-4abf-af5a-7e34f8bfa501": {
        "a": "El personal pegando datos confidenciales en herramientas públicas",
        "q": "¿Cuál es un riesgo clave de protección de datos de las herramientas públicas de IA?",
        "wrong": [
          "Las herramientas son demasiado lentas, las respuestas tardan minutos",
          "Las herramientas son caras, la suscripción cuesta demasiado",
          "Las herramientas públicas se niegan a responder preguntas de trabajo"
        ],
        "x": "Usa herramientas empresariales aprobadas con políticas de datos claras."
      },
      "ad9c72a1-0008-47ab-b99c-1a7654461ead": {
        "a": "La dirección del negocio con un grupo de gobernanza transversal",
        "q": "¿Quién debería asumir el riesgo de IA en una organización?",
        "wrong": [
          "El servicio de asistencia informática, que recibe los informes de usuarios sobre las herramientas de IA",
          "El proveedor que suministra el modelo, según su contrato",
          "El equipo de ciencia de datos, ya que construye y ajusta los modelos, como está previsto"
        ],
        "x": "Seguridad, legal, privacidad, ciencia de datos y responsables del negocio juntos."
      },
      "0866554a-1926-4e45-980c-dd607bb48a35": {
        "a": "Sondear de forma adversaria comportamientos dañinos o inseguros, bajo los supuestos habituales",
        "q": "¿Qué es probar un sistema de IA con equipo rojo?",
        "wrong": [
          "Probar la exactitud del modelo en un benchmark",
          "Una prueba DDoS, inundando los servidores con tráfico basura",
          "Una auditoría de costes, comprobando adónde va el dinero"
        ],
        "x": "Hazlo antes del lanzamiento y tras cambios importantes."
      }
    }
  }
};
