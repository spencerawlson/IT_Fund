// Traducción es (español neutro, registro « tú ») de las lecciones
// AI Engineering (3/9: ai-ml-basics … ai-llm-basics en orden de
// lecciones, añadidas el 2026-12-22; ai-rag … ai-governance
// quedan) — fuente de autoría únicamente, leída por
// scripts/export-content.mjs. Nunca importar desde el código de la
// aplicación: los cuerpos premium traducidos pasan por la API de
// contenido con derecho de acceso, como el inglés. Estructura
// estrictamente paralela a ../ai.js — la prueba de paridad
// src/i18n/lessonI18n.test.js lo verifica. Los comandos, el código
// y las siglas quedan en inglés; los comentarios y etiquetas se
// traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "ai-ml-basics": {
    "cheatSheet": [
      [
        "Supervisado",
        "Datos etiquetados: regresión, clasificación"
      ],
      [
        "No supervisado",
        "Sin etiquetas: agrupamiento (k-means)"
      ],
      [
        "Refuerzo",
        "Ensayo y recompensa (RLHF)"
      ],
      [
        "Característica / etiqueta",
        "Variable de entrada / salida objetivo"
      ],
      [
        "Pérdida",
        "Qué tan equivocadas están las predicciones"
      ],
      [
        "Descenso de gradiente",
        "Paso cuesta abajo; tasa de aprendizaje = tamaño del paso"
      ],
      [
        "Sobreajuste",
        "Exactitud entrenamiento alta, validación baja"
      ],
      [
        "Entrenamiento / val / prueba",
        "Ajustar / afinar / puntuación honesta final"
      ],
      [
        "Precisión",
        "Pocas falsas alarmas"
      ],
      [
        "Exhaustividad",
        "Pocas amenazas perdidas"
      ],
      [
        "Datos desequilibrados",
        "La exactitud engaña; usa precisión/exhaustividad/F1"
      ]
    ],
    "examples": [
      {
        "code": "from sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, stratify=y, random_state=42)\n\nmodel = RandomForestClassifier(n_estimators=200)\nmodel.fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test)))   # precisión, exhaustividad, F1",
        "explanation": "`stratify=y` mantiene la proporción de la clase rara igual en ambas divisiones, lo que importa para datos de seguridad desequilibrados.",
        "title": "Entrenar y evaluar un clasificador honestamente (scikit-learn)"
      }
    ],
    "further_reading": [
      {
        "title": "Curso intensivo de aprendizaje automático — Google Developers",
        "url": "https://developers.google.com/machine-learning/crash-course"
      },
      {
        "title": "Guía del usuario de scikit-learn",
        "url": "https://scikit-learn.org/stable/user_guide.html"
      },
      {
        "title": "Aprendizaje supervisado — scikit-learn",
        "url": "https://scikit-learn.org/stable/supervised_learning.html"
      }
    ],
    "learn": [
      {
        "body": [
          "El aprendizaje supervisado usa ejemplos etiquetados, entradas con respuestas conocidas. Predecir un número (un precio de casa) es regresión; predecir una categoría (spam o no spam) es clasificación. El aprendizaje no supervisado encuentra estructura sin etiquetas, como agrupar clientes con k-means. El aprendizaje por refuerzo aprende por ensayo y recompensa; RLHF (aprendizaje por refuerzo a partir de retroalimentación humana) lo usa para alinear modelos de lenguaje con preferencias humanas.",
          "Una característica es una variable de entrada que usa el modelo; la etiqueta es la salida que quieres predecir."
        ],
        "heading": "Tres formas de aprender"
      },
      {
        "body": [
          "Una función de pérdida mide qué tan equivocadas están las predicciones del modelo, y el entrenamiento la minimiza. El descenso de gradiente ajusta los parámetros paso a paso en la dirección que reduce la pérdida, con la tasa de aprendizaje fijando el tamaño del paso: demasiado grande y el entrenamiento diverge, demasiado pequeña y avanza a rastras."
        ],
        "heading": "Cómo funciona el entrenamiento"
      },
      {
        "body": [
          "El sobreajuste es memorizar los datos de entrenamiento y fallar en datos nuevos: exactitud de entrenamiento alta, exactitud de validación baja. El subajuste es un modelo demasiado simple para capturar el patrón, puntuando mal en ambos.",
          "Divide los datos en conjuntos de entrenamiento, validación y prueba. Entrena en el primero, ajusta elecciones en el segundo y mide la verdadera generalización una vez en el tercero. Nunca ajustes en el conjunto de prueba, o su puntuación ya no es honesta."
        ],
        "heading": "Generalización"
      },
      {
        "body": [
          "La exactitud engaña en datos desequilibrados. Si el 1 % de las transacciones son fraude, un modelo que siempre dice «no fraude» es 99 % exacto e inútil.",
          "Para un detector de malware, la precisión significa pocas falsas alarmas (de todo lo marcado, cuánto era realmente malicioso), y la exhaustividad (recall) significa pocas amenazas perdidas (de todo el malware, cuánto se atrapó). Suele haber un compromiso, fijado por el umbral de decisión; F1 equilibra ambos."
        ],
        "heading": "Medir lo que importa"
      }
    ],
    "overview": [
      "El aprendizaje automático construye programas a partir de ejemplos en lugar de reglas escritas a mano. Los filtros de spam, puntuaciones de fraude y clasificadores de malware funcionan así, y entender cómo se entrenan y miden te dice cuándo confiar en ellos.",
      "Esta lección cubre los tres tipos de aprendizaje, regresión y clasificación, características y etiquetas, entrenamiento con pérdida y descenso de gradiente, sobreajuste y divisiones de datos, y las métricas que importan para casos de uso de seguridad."
    ]
  },
  "ai-dl-basics": {
    "cheatSheet": [
      [
        "Activación (ReLU)",
        "Añade no linealidad: max(0, x)"
      ],
      [
        "Retropropagación",
        "Gradientes vía la regla de la cadena"
      ],
      [
        "Parámetro",
        "Peso o sesgo aprendido (p. ej. 70B)"
      ],
      [
        "Hiperparámetro",
        "Elegido antes del entrenamiento (tasa de aprendizaje)"
      ],
      [
        "Época / lote",
        "Pasada completa / subconjunto de un paso"
      ],
      [
        "Dropout",
        "Desactivación aleatoria para reducir sobreajuste"
      ],
      [
        "CNN",
        "Arquitectura clásica de imágenes"
      ],
      [
        "Transformer",
        "2017; base de los LLM"
      ],
      [
        "Autoatención",
        "Cada token pesa cada otro token"
      ],
      [
        "Aprendizaje por transferencia",
        "Adaptar un modelo preentrenado"
      ],
      [
        "GPU",
        "Matemáticas matriciales en paralelo"
      ]
    ],
    "examples": [
      {
        "code": "import torch, torch.nn as nn\nmodel = nn.Sequential(nn.Linear(4, 16), nn.ReLU(), nn.Linear(16, 3))\nloss_fn = nn.CrossEntropyLoss()\nopt = torch.optim.Adam(model.parameters(), lr=1e-3)\n\nfor x, y in loader:\n    opt.zero_grad()\n    loss = loss_fn(model(x), y)   # pasada hacia adelante\n    loss.backward()               # retropropagación\n    opt.step()                    # actualizar pesos",
        "explanation": "Cada bucle de entrenamiento tiene los mismos cuatro pasos: pasada hacia adelante, pérdida, retropropagar gradientes, actualizar pesos. Vigila la pérdida de validación para atrapar el sobreajuste.",
        "title": "Una red neuronal diminuta en PyTorch"
      }
    ],
    "further_reading": [
      {
        "title": "Introducción — Tutoriales de PyTorch",
        "url": "https://docs.pytorch.org/tutorials/beginner/basics/intro.html"
      },
      {
        "title": "Entrenar un clasificador — Tutoriales de PyTorch",
        "url": "https://docs.pytorch.org/tutorials/beginner/blitz/neural_networks_tutorial.html"
      },
      {
        "title": "Clasificación básica con Keras — tutoriales de TensorFlow",
        "url": "https://www.tensorflow.org/tutorials/keras/classification"
      }
    ],
    "learn": [
      {
        "body": [
          "Cada neurona calcula una suma ponderada de sus entradas más un sesgo, luego aplica una función de activación. La activación añade no linealidad, sin la cual una red profunda colapsaría en una sola ecuación lineal. ReLU, `max(0, x)`, es el valor por defecto común.",
          "Los parámetros son los pesos y sesgos aprendidos; el tamaño del modelo se cita en parámetros, como 70B. Los hiperparámetros son ajustes elegidos antes del entrenamiento, como la tasa de aprendizaje y el tamaño de lote, y se afina en el conjunto de validación.",
          "La retropropagación calcula el gradiente de la pérdida de cada peso usando la regla de la cadena, trabajando hacia atrás desde la salida; el descenso de gradiente actualiza luego los pesos. El micrograd de Andrej Karpathy lo construye desde cero en unas cien líneas y es la mejor forma de verlo encajar."
        ],
        "heading": "Neuronas y aprendizaje"
      },
      {
        "body": [
          "Una época es una pasada completa sobre los datos de entrenamiento; un lote es el subconjunto procesado en un paso. El dropout desactiva neuronas al azar durante el entrenamiento para que la red no pueda depender de ningún camino único, reduciendo el sobreajuste; se apaga en tiempo de inferencia.",
          "Las GPU ejecutan cantidades masivas de operaciones matriciales en paralelo, que es exactamente lo que necesitan las redes neuronales. Las TPU y otros aceleradores hacen lo mismo."
        ],
        "heading": "Vocabulario de entrenamiento"
      },
      {
        "body": [
          "Las redes neuronales convolucionales (CNN) fueron la arquitectura clásica para imágenes, aprendiendo filtros que detectan patrones locales; los vision transformers ahora compiten fuertemente.",
          "El Transformer, introducido en «Attention Is All You Need» (2017), subyace a los LLM modernos. Su mecanismo de autoatención deja que cada token pese qué tan relevante es cada otro token, capturando contexto de largo alcance y procesando secuencias en paralelo.",
          "El aprendizaje por transferencia parte de un modelo preentrenado y lo adapta a una tarea nueva, necesitando muchos menos datos y cómputo que entrenar desde cero."
        ],
        "heading": "Arquitecturas"
      }
    ],
    "overview": [
      "El aprendizaje profundo apila muchas unidades simples en redes que aprenden sus propias características: bordes y formas en imágenes, gramática y significado en texto. Es lo que hizo posibles la visión, el habla y los modelos de lenguaje modernos.",
      "Esta lección cubre neuronas y funciones de activación, retropropagación, vocabulario de entrenamiento, las arquitecturas principales desde CNN hasta el Transformer, autoatención, aprendizaje por transferencia, dropout y por qué importan las GPU."
    ]
  },
  "ai-llm-basics": {
    "cheatSheet": [
      [
        "Token",
        "Fragmento de texto; unidad de precios y límites"
      ],
      [
        "Ventana de contexto",
        "Tokens máx. entrada + salida a la vez"
      ],
      [
        "Preentrenamiento",
        "Predicción del siguiente token en enormes corpus"
      ],
      [
        "Temperatura",
        "Baja = enfocado; alta = variado"
      ],
      [
        "Prompt de sistema",
        "Rol y reglas persistentes"
      ],
      [
        "Few-shot / zero-shot",
        "Con / sin ejemplos"
      ],
      [
        "Alucinación",
        "Falsedad segura; ancla y verifica"
      ],
      [
        "Fecha límite de conocimiento",
        "Sin datos después de esta fecha"
      ],
      [
        "Embedding",
        "Significado como vector"
      ],
      [
        "Salida estructurada",
        "JSON que el código puede validar"
      ],
      [
        "Pesos abiertos vs. cerrado",
        "Control autoalojado vs. capacidad API"
      ]
    ],
    "examples": [
      {
        "code": "Sistema: Eres un asistente SOC. Clasifica cada alerta. Responde solo con JSON,\n        coincidiendo con {\"severity\": \"low|medium|high\", \"reason\": string}.\n\nUsuario:   Alerta de ejemplo: 5 inicios fallidos para un usuario en 10 minutos\nAsistente: {\"severity\": \"low\", \"reason\": \"Contraseña mal escrita típica\"}\n\nUsuario:   Alerta: 400 inicios fallidos en 380 cuentas desde una IP en 5 minutos",
        "explanation": "Rol y formato en el prompt de sistema, un ejemplo (few-shot), luego la entrada real. Una temperatura baja mantiene la salida consistente.",
        "title": "Un prompt que obtiene salida confiable y analizable"
      }
    ],
    "further_reading": [
      {
        "title": "Generación de texto — docs de OpenAI",
        "url": "https://developers.openai.com/api/docs/guides/text"
      },
      {
        "title": "Tutorial LLM — Hugging Face Transformers",
        "url": "https://huggingface.co/docs/transformers/en/llm_tutorial"
      },
      {
        "title": "Attention Is All You Need (arXiv:1706.03762)",
        "url": "https://arxiv.org/abs/1706.03762"
      }
    ],
    "learn": [
      {
        "body": [
          "Un token es un fragmento de texto, a menudo parte de una palabra, y es la unidad que procesan los modelos. Los precios y límites se cuentan en tokens. La ventana de contexto es el número máximo de tokens que el modelo puede considerar a la vez, e incluye todo: prompt de sistema, conversación, documentos y la salida misma.",
          "El preentrenamiento enseña lenguaje general prediciendo el siguiente token en enormes corpus de texto. El ajuste fino y RLHF dan forma luego al comportamiento como asistente útil. Un modelo no sabe nada después de su fecha límite de conocimiento, así que usa búsqueda o recuperación para hechos más recientes."
        ],
        "heading": "Tokens, contexto y entrenamiento"
      },
      {
        "body": [
          "La temperatura controla la aleatoriedad del muestreo: valores bajos dan salida enfocada y repetible; valores altos dan salida más variada.",
          "Un prompt de sistema fija el rol y las reglas del modelo para toda la conversación, así que pon ahí la guía y restricciones persistentes. La redacción few-shot incluye ejemplos de la entrada y salida deseadas; zero-shot no da ninguno. Pedir JSON estructurado deja que el código analice y valide la respuesta de forma confiable, y muchas API pueden imponer un esquema mediante salidas estructuradas o definiciones de herramientas."
        ],
        "heading": "Controlar la salida"
      },
      {
        "body": [
          "Una alucinación es salida segura pero falsa o fabricada, resultado natural de generar texto plausible. Redúcela con anclaje (RAG), pidiendo citas y verificando afirmaciones que importan.",
          "Un embedding es un vector que representa significado, así que textos similares caen cerca en el espacio vectorial. Los embeddings impulsan la búsqueda semántica y la generación aumentada por recuperación."
        ],
        "heading": "Alucinaciones y embeddings"
      },
      {
        "body": [
          "Los modelos de pesos abiertos pueden descargarse y autoalojarse; los modelos cerrados solo se acceden mediante una API. El compromiso es control y privacidad frente a capacidad y operaciones gestionadas."
        ],
        "heading": "Elegir un modelo"
      }
    ],
    "overview": [
      "Los grandes modelos de lenguaje predicen texto un token a la vez, y ese mecanismo simple explica la mayoría de sus fortalezas y modos de fallo. Saber cómo funcionan los tokens, el contexto y el muestreo te hace mucho mejor usándolos y construyendo sobre ellos.",
      "Esta lección cubre tokens y ventanas de contexto, preentrenamiento, muestreo y temperatura, técnicas de redacción de prompts, alucinaciones y fechas límite de conocimiento, embeddings, salida estructurada y modelos de pesos abiertos frente a cerrados."
    ]
  }
};
