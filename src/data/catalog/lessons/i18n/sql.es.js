// Traducción al español (registro « tú ») de las lecciones de SQL
// Databases (8/8: sql-basics … sql-transactions-security en orden de
// lecciones, completada el 2026-12-23) — fuente de autoría
// únicamente, leída por scripts/export-content.mjs. Nunca importar
// desde el código de la aplicación: los cuerpos premium traducidos
// pasan por la API de contenido con derecho de acceso, como el
// inglés. Estructura estrictamente paralela a ../sql.js — la prueba
// de paridad src/i18n/lessonI18n.test.js lo verifica. Los comandos,
// el código y las siglas se quedan en inglés; los comentarios y
// etiquetas se traducen.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "sql-basics": {
    overview: [
      "Casi todas las aplicaciones que has usado guardan sus datos en una base de datos relacional, y SQL — el Structured Query Language, lenguaje de consulta estructurado — es la forma de hablar con ella. Es una de las habilidades de mayor palanca en tecnología: las mismas pocas decenas de palabras clave consultan libros bancarios, historiales hospitalarios y redes sociales por igual.",
      "Esta lección cubre cómo se organizan los datos relacionales en tablas de filas y columnas, la naturaleza declarativa de SQL, la lectura de datos con `SELECT`, las claves primarias, el significado de `NULL` y qué garantiza una clave primaria.",
    ],
    learn: [
      {
        heading: "Tablas, filas y mentalidad declarativa",
        body: [
          "Una base de datos relacional organiza los datos en tablas: cada fila es un registro, cada columna es un atributo de ese registro. Una tabla `users` puede tener columnas para id, nombre y correo; cada fila es un usuario. El sistema que gestiona todo esto — PostgreSQL, MySQL, SQL Server — es el SGBDR, el sistema de gestión de bases de datos relacionales.",
          "SQL es declarativo: describes lo que quieres, no cómo obtenerlo. `SELECT name FROM users;` dice « dame los nombres » — el planificador de consultas decide si escanea la tabla, usa un índice o paraleliza. Es lo opuesto al código imperativo, y es por eso que la misma consulta puede ir rápida o lenta según el diseño del esquema, algo que las lecciones siguientes abordan.",
          "La sentencia de lectura es `SELECT`, la tabla la nombra `FROM`: `SELECT * FROM users;` devuelve cada columna de cada fila. El `*` significa « todas las columnas » — cómodo para explorar, pero evítalo en consultas de producción, donde nombrar las columnas explícitamente te protege de cambios de esquema y de ancho de banda desperdiciado. Las sentencias terminan convencionalmente con un punto y coma.",
        ],
      },
      {
        heading: "Claves, NULL e identidad",
        body: [
          "Una clave primaria es la columna — o el conjunto de columnas — que identifica de forma única cada fila. Debe ser única y nunca nula: dos usuarios no comparten un id, y ningún usuario carece de uno. Otras tablas la referencian mediante claves foráneas, y así es como las relaciones entre tablas se imponen en lugar de simplemente esperarse.",
          "`NULL` es el valor más mal entendido de SQL. No significa cero, y no significa una cadena vacía — significa desconocido o ausente. Por eso, `NULL = NULL` no es verdadero; es desconocido. Para comprobar valores ausentes debes escribir `WHERE col IS NULL`, nunca `= NULL`. Interioriza esto pronto y toda una categoría de « por qué mi consulta está mal » se evapora.",
        ],
      },
      {
        heading: "Tipos de datos y restricciones",
        body: [
          "Cada columna tiene un tipo, y elegirlo bien previene clases enteras de errores. Usa tipos enteros para contadores e identificadores, `DECIMAL(10,2)` o `NUMERIC` para dinero (nunca coma flotante, que no puede guardar 0,10 exactamente), `VARCHAR(n)` o `TEXT` para cadenas, `DATE` y `TIMESTAMP` para el tiempo, y `BOOLEAN` donde la base lo admita. Guarda las fechas como fechas, no como texto, para que la ordenación y la aritmética de fechas funcionen.",
          "Las restricciones permiten que la base imponga reglas sin importar qué aplicación escriba los datos. `PRIMARY KEY` identifica cada fila, `FOREIGN KEY` garantiza que una fila referenciada existe, `NOT NULL` exige un valor, `UNIQUE` impide duplicados como dos cuentas con un mismo correo, y `CHECK (price >= 0)` rechaza valores imposibles. Los nombres de tipos exactos y los comportamientos varían entre PostgreSQL, MySQL, SQL Server y SQLite, así que consulta la documentación de tu base.",
        ],
      },
    ],
    examples: [
      {
        title: "Crear, insertar y consultar",
        code: "CREATE TABLE customers (\n  id    INTEGER PRIMARY KEY,\n  name  TEXT NOT NULL,\n  city  TEXT\n);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ana', 'Lisbon'), (2, 'Ben', 'Leeds');\nSELECT name FROM customers WHERE city = 'Lisbon';\n-- Ana",
        explanation: "Las tablas tienen columnas con tipo y una clave primaria que identifica cada fila de forma única.",
      },
    ],
    cheatSheet: [
      ["SQL", "Structured Query Language — el lenguaje estándar de las bases de datos relacionales."],
      ["Tabla", "Filas (registros) × columnas (campos); una fila = un registro."],
      ["Declarativo", "Describe QUÉ quieres; el planificador decide CÓMO obtenerlo."],
      ["SELECT ... FROM ...", "Leer datos: `SELECT name FROM users;`."],
      ["SELECT *", "Todas las columnas — bien para explorar, evítalo en producción."],
      ["Clave primaria", "Identifica cada fila de forma única; debe ser única y no nula."],
      ["NULL", "Desconocido/ausente — no cero, no cadena vacía; comprueba con `IS NULL`."],
      ["SGBDR", "Sistema de gestión de bases de datos relacionales, p. ej. PostgreSQL, MySQL."],
      [";", "Terminador de sentencia en la mayoría de los clientes."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — tutorial de PostgreSQL", url: "https://www.postgresql.org/docs/current/tutorial.html" },
      { title: "SQLite language reference — referencia del lenguaje SQLite", url: "https://www.sqlite.org/lang.html" },
      { title: "MySQL tutorial — tutorial de MySQL", url: "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html" },
    ],
  },
  "sql-select": {
    overview: [
      "Leer datos es el primer 90 % de SQL. La sentencia `SELECT` más un puñado de cláusulas — `WHERE`, `ORDER BY`, `LIMIT`, `DISTINCT` — responde a una gama enorme de preguntas reales, desde « qué usuarios se registraron hoy » hasta « cuáles son nuestros diez mejores productos ».",
      "Esta lección cubre filtrar filas con `WHERE`, ordenar con `ORDER BY`, deduplicar con `DISTINCT`, limitar resultados, coincidencia de patrones con `LIKE`, comprobar `NULL`, rangos con `BETWEEN`, alias de columnas y combinar condiciones con `AND`/`OR`/`NOT`.",
    ],
    learn: [
      {
        heading: "Filtrar y dar forma al resultado",
        body: [
          "`WHERE` es cómo filtras filas: `WHERE age >= 18` conserva solo adultos. Combina condiciones con `AND`, `OR` y `NOT`, usando paréntesis para controlar la precedencia exactamente como en aritmética. `WHERE id IN (1, 2, 3)` es una abreviatura de una cadena de comparaciones `OR` — « id es igual a alguno de estos ».",
          "El texto obtiene coincidencia de patrones mediante `LIKE`, con `%` coincidiendo con cualquier secuencia y `_` con un solo carácter: `WHERE name LIKE 'A%'` encuentra nombres que empiezan por A. Los rangos numéricos usan `BETWEEN 10 AND 20`, que incluye ambos extremos — un detalle que vale la pena memorizar porque los errores de uno de más o de menos adoran esconderse ahí.",
          "Los valores ausentes necesitan su propia sintaxis: `WHERE col IS NULL` (o `IS NOT NULL`). Escribir `WHERE col = NULL` no devuelve nada en silencio, porque comparar cualquier cosa con desconocido da desconocido. Es el error de principiante más común en SQL, y ahora nunca lo cometerás.",
        ],
      },
      {
        heading: "Ordenar, deduplicar y presentar",
        body: [
          "`ORDER BY column DESC` ordena los resultados de forma descendente; ascendente (`ASC`) es el predeterminado. Ordenar suele ir acompañado de `LIMIT n` — « los diez pedidos más recientes » es `ORDER BY created_at DESC LIMIT 10`. (SQL Server lo escribe `TOP n` en lugar de `LIMIT`.)",
          "`DISTINCT` elimina las filas duplicadas del resultado: `SELECT DISTINCT country FROM users` lista cada país una vez. Y cuando un nombre de columna es feo o un valor calculado necesita una etiqueta, ponle un alias: `SELECT price AS cost` renombra la columna en la salida. Los alias también nombran columnas calculadas, algo que importa en cuanto empiezas a hacer aritmética en `SELECT`.",
        ],
      },
      {
        heading: "Patrones, rangos y filtros seguros ante NULL",
        body: [
          "Más allá de la igualdad, unos pocos operadores cubren la mayoría de los filtros. `BETWEEN 10 AND 20` incluye ambos extremos. `IN ('UK', 'IE', 'FR')` reemplaza una cadena de OR. `LIKE 'Ana%'` coincide con valores que empiezan por 'Ana', con `%` representando cualquier serie de caracteres y `_` exactamente uno; un comodín inicial como `LIKE '%son'` suele impedir que la base use un índice. La sensibilidad a mayúsculas de LIKE depende de la base y de la intercalación.",
          "NULL necesita su propio cuidado. `WHERE discount <> 10` excluye en silencio las filas donde discount es NULL, porque las comparaciones con NULL son desconocidas, no verdaderas. Escribe `WHERE discount <> 10 OR discount IS NULL` cuando quieras incluirlas, o usa `COALESCE(discount, 0)` para sustituir un valor por defecto. `CASE WHEN total > 100 THEN 'large' ELSE 'small' END` deriva etiquetas en la lista de selección.",
        ],
      },
    ],
    examples: [
      {
        title: "Filtrar, ordenar y limitar",
        code: "SELECT name, total\nFROM orders\nWHERE status = 'paid'\n  AND created_at >= '2026-01-01'\n  AND coupon IS NULL          -- no '= NULL'\nORDER BY total DESC\nLIMIT 5;",
        explanation: "NULL nunca es igual a nada, ni siquiera a NULL, así que usa IS NULL. Las cláusulas se escriben SELECT-FROM-WHERE-ORDER BY pero se evalúan FROM primero.",
      },
    ],
    cheatSheet: [
      ["WHERE", "Filtra filas: `WHERE age >= 18`."],
      ["ORDER BY col DESC", "Ordena descendente; `ASC` es el predeterminado."],
      ["DISTINCT", "Elimina las filas duplicadas del resultado."],
      ["LIMIT n", "Limita las filas devueltas (`TOP n` en SQL Server); combínalo con `ORDER BY`."],
      ["LIKE", "Coincidencia de patrón: `%` = cualquier secuencia, `_` = un carácter."],
      ["IN (1, 2, 3)", "Coincide con cualquier valor de la lista."],
      ["IS NULL / IS NOT NULL", "La única forma correcta de comprobar valores ausentes."],
      ["BETWEEN 10 AND 20", "Rango inclusivo — ambos extremos cuentan."],
      ["AS", "Alias de columna: `SELECT price AS cost`."],
      ["AND / OR / NOT", "Combina condiciones; los paréntesis controlan la precedencia."],
    ],
    further_reading: [
      { title: "PostgreSQL — Queries — consultas", url: "https://www.postgresql.org/docs/current/queries.html" },
      { title: "PostgreSQL — SELECT", url: "https://www.postgresql.org/docs/current/sql-select.html" },
      { title: "MySQL — SELECT statement — sentencia SELECT", url: "https://dev.mysql.com/doc/refman/8.4/en/select.html" },
    ],
  },
  "sql-aggregates": {
    overview: [
      "Las filas individuales responden « qué pasó »; los agregados responden « qué significa ». `COUNT`, `SUM` y `AVG` reducen miles de filas a los números únicos que impulsan paneles, informes y decisiones.",
      "Esta lección cubre las funciones de agregación, `GROUP BY` para el cálculo por grupo, y la distinción crucial `WHERE` frente a `HAVING` — la línea entre filtrar filas y filtrar grupos.",
    ],
    learn: [
      {
        heading: "Las funciones de agregación",
        body: [
          "`COUNT(*)` cuenta filas; `COUNT(col)` cuenta valores no nulos de esa columna — la diferencia importa exactamente cuando hay nulos presentes. `SUM(col)` totaliza una columna numérica, `AVG(col)` la promedia, `MIN` y `MAX` toman los extremos (así que `MAX(date)` es la fecha más reciente). Cada agregado excepto `COUNT(*)` ignora los `NULL`, que suele ser lo que quieres pero conviene saber explícitamente.",
          "`COUNT(DISTINCT col)` cuenta valores únicos no nulos — « cuántos países distintos pidieron » en lugar de « cuántos pedidos ». Es una de esas funciones a las que recurres constantemente una vez que sabes que existe.",
        ],
      },
      {
        heading: "Agrupación, y la divisoria WHERE/HAVING",
        body: [
          "`GROUP BY` reduce las filas a grupos para que los agregados se calculen por grupo: ventas totales por región, valor medio de pedido por mes. En una consulta agrupada, la lista `SELECT` solo puede contener las columnas de agrupación y los agregados — pedir una columna suelta no agrupada es un error en SQL estricto, porque la base no puede saber el valor de qué fila quieres decir.",
          "Aquí está la divisoria que tropieza a todo el mundo una vez: `WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después de la agregación. « Regiones con ventas totales superiores a 1000 » es `GROUP BY region HAVING SUM(sales) > 1000` — no puedes poner un agregado en `WHERE`, porque en el momento en que `WHERE` se ejecuta, los grupos aún no existen. `WHERE` acota la materia prima; `HAVING` juzga los grupos terminados.",
        ],
      },
      {
        heading: "Errores de agrupación comunes",
        body: [
          "Cada columna de la lista de selección debe aparecer en `GROUP BY` o estar dentro de un agregado. `SELECT customer_id, city, COUNT(*) FROM orders GROUP BY customer_id` es un error en PostgreSQL y SQL Server porque `city` no tiene un valor único por grupo; MySQL puede aceptarlo y devolver una ciudad arbitraria, lo que oculta el error. Agrupa por cada columna no agregada, o agrégala.",
          "Vigila NULL y los duplicados. `COUNT(*)` cuenta filas, `COUNT(email)` cuenta correos no NULL, y `AVG(rating)` ignora las valoraciones NULL en lugar de tratarlas como cero. Unir antes de agregar puede multiplicar filas, de modo que un cliente con tres pedidos y dos direcciones produce seis filas unidas y sumas infladas. Agrega primero en una subconsulta o CTE, y luego une los totales.",
        ],
      },
    ],
    examples: [
      {
        title: "GROUP BY con HAVING",
        code: "SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent\nFROM orders\nWHERE status = 'paid'          -- filtra filas antes de agrupar\nGROUP BY customer_id\nHAVING SUM(total) > 1000       -- filtra grupos después\nORDER BY spent DESC;",
        explanation: "WHERE no puede usar agregados porque se ejecuta antes de agrupar; HAVING se ejecuta después y sí puede.",
      },
    ],
    cheatSheet: [
      ["COUNT(*) / COUNT(col)", "Filas frente a valores no nulos de una columna."],
      ["SUM / AVG / MIN / MAX", "Total, media, extremos; todos ignoran los NULL."],
      ["COUNT(DISTINCT col)", "Valores únicos no nulos."],
      ["GROUP BY", "Reduce las filas a grupos para agregados por grupo."],
      ["WHERE", "Filtra filas ANTES de agrupar."],
      ["HAVING", "Filtra grupos DESPUÉS de la agregación (ahí van los agregados)."],
      ["Regla del SELECT agrupado", "Solo columnas de agrupación y agregados en la lista de selección."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Aggregates — agregados", url: "https://www.postgresql.org/docs/current/tutorial-agg.html" },
      { title: "PostgreSQL — Aggregate functions — funciones de agregación", url: "https://www.postgresql.org/docs/current/functions-aggregate.html" },
      { title: "MySQL — Aggregate functions — funciones de agregación", url: "https://dev.mysql.com/doc/refman/8.4/en/group-by-functions.html" },
    ],
  },
  "sql-joins": {
    overview: [
      "Las bases reales reparten los datos entre muchas tablas — clientes en una, pedidos en otra — y las uniones son cómo los reensamblas. Si `SELECT` es el primer 90 % de SQL, las uniones son la mayor parte del 10 % restante.",
      "Esta lección cubre `INNER JOIN`, `LEFT JOIN` (y encontrar filas sin coincidencia con él), condiciones de unión, autouniones, el temido `CROSS JOIN` accidental, `FULL OUTER JOIN`, y las claves foráneas que hacen fiables las uniones.",
    ],
    learn: [
      {
        heading: "La familia de las uniones",
        body: [
          "Un `INNER JOIN` devuelve solo filas con coincidencia en ambas tablas — la intersección. Un `LEFT JOIN` (abreviatura de left outer join) devuelve cada fila de la tabla izquierda más las coincidencias de la derecha, con `NULL` donde no existe coincidencia. Ese comportamiento NULL es una característica: `LEFT JOIN orders ... WHERE orders.id IS NULL` encuentra clientes sin pedidos, uno de los patrones de consulta más útiles que existen.",
          "La condición de unión en `ON` enuncia cómo se relacionan las tablas — normalmente una clave foránea a una clave primaria, como `ON orders.customer_id = customers.id`. Omítela y obtienes un `CROSS JOIN`: cada fila emparejada con cada fila, el producto cartesiano. A veces intencionado, normalmente un `ON` ausente. Un `FULL OUTER JOIN` devuelve todo de ambos lados, emparejado donde sea posible — izquierda más derecha más la intersección.",
          "Una tabla incluso puede unirse consigo misma — una autounión, con alias para distinguir los dos papeles. Empleados unidos a empleados por `e.manager_id = m.id` empareja a cada persona con su jefe. Y cuando dos tablas comparten un nombre de columna como `id`, califícalo (`u.id`) para que la base — y el siguiente lector — sepa cuál quieres decir. Puedes encadenar tantas uniones como exijan las relaciones.",
        ],
      },
      {
        heading: "Qué hace fiables las uniones",
        body: [
          "Una unión es tan fiable como la relación que sigue. Esa relación la impone una clave foránea: una columna de una tabla que referencia la clave primaria de otra, con la base garantizando que cada referencia apunta a algo real. Esto es la integridad referencial, y es lo que separa una base de datos de un montón de hojas de cálculo.",
          "Sin claves foráneas, las uniones se ejecutan igual — SQL unirá alegremente con cualquier condición — pero nada impide que filas huérfanas o referencias colgantes corrompan tus resultados en silencio. Diseña las claves primero; las uniones se cuidan solas después.",
        ],
      },
      {
        heading: "Otros tipos de unión y pensamiento de conjuntos",
        body: [
          "`RIGHT JOIN` es un LEFT JOIN escrito al revés, y la mayoría de la gente lo reescribe como LEFT JOIN por legibilidad. `FULL OUTER JOIN` conserva las filas sin coincidencia de ambos lados, lo que es útil para conciliar dos listas: las filas con NULL en un lado existen solo en una lista. `CROSS JOIN` empareja cada fila con cada otra fila; a veces es útil para generar combinaciones, y se crea accidentalmente por una condición ON ausente.",
          "Para encontrar filas sin coincidencia, usa un LEFT JOIN y comprueba el lado derecho en busca de NULL, o `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`. Evita `NOT IN` con una subconsulta que pueda devolver NULL: si algún valor es NULL, `NOT IN` no devuelve ninguna fila. Une siempre por la clave completa, y comprueba los recuentos de filas antes y después de unir.",
        ],
      },
    ],
    examples: [
      {
        title: "INNER frente a LEFT JOIN",
        code: "-- customers: Ana(1), Ben(2), Cy(3); hay pedidos solo para 1 y 2\nSELECT c.name, o.id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id;\n-- Ana 101 | Ben 102 | Cy NULL\n\n-- clientes sin pedidos:\n... LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;   -- Cy",
        explanation: "INNER JOIN conserva solo coincidencias; LEFT JOIN conserva cada fila izquierda y rellena NULL, lo que facilita las consultas de « encontrar los que faltan ».",
      },
    ],
    cheatSheet: [
      ["INNER JOIN", "Solo filas que coinciden en AMBAS tablas."],
      ["LEFT JOIN", "Todas las filas izquierdas + coincidencias; NULL donde no hay — usa `IS NULL` para encontrar las sin coincidencia."],
      ["ON", "La condición de unión, normalmente clave foránea = clave primaria."],
      ["Autounión", "Una tabla unida consigo misma mediante alias (p. ej. empleado → jefe)."],
      ["CROSS JOIN", "Producto cartesiano — cada fila × cada fila; normalmente un `ON` ausente."],
      ["FULL OUTER JOIN", "Todas las filas de ambas tablas, emparejadas donde sea posible."],
      ["u.id", "Califica las columnas ambiguas con alias de tabla."],
      ["Clave foránea", "Referencia la clave primaria de otra tabla; impone la integridad referencial."],
      ["Uniones encadenadas", "Varias cláusulas `JOIN ... ON` en una consulta."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Joins — uniones", url: "https://www.postgresql.org/docs/current/tutorial-join.html" },
      { title: "PostgreSQL — Table expressions — expresiones de tabla", url: "https://www.postgresql.org/docs/current/queries-table-expressions.html" },
      { title: "MySQL — Joins — uniones", url: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },
    ],
  },
  "sql-ddl-dml": {
    overview: [
      "Hasta ahora leías datos. Ahora los cambias: crear tablas, insertar filas, actualizar valores y — con cuidado — borrarlos. Aquí es donde SQL obtiene el poder de destruir, así que la disciplina importa tanto como la sintaxis.",
      "Esta lección cubre el DDL (`CREATE`/`ALTER`/`DROP TABLE`), el DML (`INSERT`/`UPDATE`/`DELETE`), las restricciones (`NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`), y la diferencia entre `DELETE` y `TRUNCATE`.",
    ],
    learn: [
      {
        heading: "Definir la estructura: el DDL",
        body: [
          "`CREATE TABLE users (id INT PRIMARY KEY, name TEXT NOT NULL, ...)` hace existir una tabla — esto es el Data Definition Language, la parte de SQL que da forma a la propia base. `ALTER TABLE` modifica esa forma después: añadir una columna, eliminar una restricción, cambiar un tipo. `DROP TABLE` elimina la tabla por completo, estructura y datos a la vez.",
          "Las restricciones son la base imponiendo tus reglas para que tu aplicación no tenga que hacerlo. `NOT NULL` prohíbe valores ausentes; `UNIQUE` prohíbe duplicados; `DEFAULT` suministra un valor cuando una inserción omite la columna (como `created_at TIMESTAMP DEFAULT now()`); `CHECK (price >= 0)` rechaza cualquier fila que viole una condición booleana. Declara restricciones con generosidad — los datos que no pueden estar mal nunca necesitan limpieza.",
        ],
      },
      {
        heading: "Cambiar datos: el DML, y el WHERE que te salva",
        body: [
          "`INSERT INTO users (name, email) VALUES ('Ada', 'ada@x.io')` añade una fila. `UPDATE users SET email = 'new@x.io' WHERE id = 7` cambia una. `DELETE FROM users WHERE id = 7` elimina una. Fíjate en el patrón: `UPDATE` y `DELETE` sin cláusula `WHERE` golpean cada fila de la tabla. No es un riesgo teórico — es uno de los desastres de producción más comunes del sector, y la defensa es un hábito: nunca ejecutes un `UPDATE` o `DELETE` desnudo; escribe siempre el `WHERE` primero.",
          "`DELETE` elimina filas seleccionadas y queda registrado y es reversible dentro de una transacción. `TRUNCATE` vacía la tabla entera mucho más rápido pero sin granularidad y, en la mayoría de los sistemas, sin deshacer fácil. Herramientas distintas, trabajos distintos: `DELETE` para precisión, `TRUNCATE` para reinicios al por mayor.",
        ],
      },
      {
        heading: "Cambiar esquemas con seguridad",
        body: [
          "`ALTER TABLE` cambia una tabla en producción: `ALTER TABLE customers ADD COLUMN phone VARCHAR(30);` suele ser rápido, pero añadir una columna NOT NULL con un predeterminado calculado, cambiar un tipo o añadir un índice en una tabla grande puede bloquearla o reescribirla por completo. Comprueba cómo maneja tu base cada operación, y ejecuta los cambios grandes en una ventana de mantenimiento o con herramientas en línea como `CREATE INDEX CONCURRENTLY` en PostgreSQL.",
          "Guarda los cambios de esquema en archivos de migración versionados (Flyway, Liquibase, Alembic, migraciones de Rails), aplicados en orden a cada entorno, para que desarrollo, prueba y producción nunca diverjan. Haz los cambios retrocompatibles por pasos: añade la columna nueva, despliega código que escriba ambas, rellena, cambia las lecturas, y solo entonces elimina la columna vieja. `UPSERT` (`INSERT ... ON CONFLICT` en PostgreSQL, `MERGE` en SQL Server) maneja insertar-o-actualizar en una sentencia.",
        ],
      },
    ],
    examples: [
      {
        title: "UPDATE seguro",
        code: "BEGIN;\nSELECT id, price FROM products WHERE category = 'cables';   -- comprueba qué cambiará\nUPDATE products SET price = price * 1.05 WHERE category = 'cables';\n-- 42 filas actualizadas (coincide con el SELECT)\nCOMMIT;   -- o ROLLBACK si el recuento está mal",
        explanation: "Un UPDATE o DELETE sin WHERE cambia cada fila. Previsualizar con SELECT dentro de una transacción te deja comprobar el recuento antes de confirmar.",
      },
    ],
    cheatSheet: [
      ["DDL", "Definición de datos: `CREATE` / `ALTER` / `DROP TABLE`."],
      ["DML", "Manipulación de datos: `INSERT` / `UPDATE` / `DELETE`."],
      ["NOT NULL / UNIQUE", "Prohibir valores ausentes / prohibir duplicados."],
      ["DEFAULT", "Valor usado cuando un INSERT omite la columna."],
      ["CHECK (cond)", "Rechaza filas que violan una condición booleana."],
      ["UPDATE/DELETE + WHERE", "Acota siempre con `WHERE` — las sentencias desnudas golpean cada fila."],
      ["DELETE frente a TRUNCATE", "`DELETE`: selectivo, registrado, reversible. `TRUNCATE`: vaciado rápido de toda la tabla."],
    ],
    further_reading: [
      { title: "PostgreSQL — Data Definition — definición de datos", url: "https://www.postgresql.org/docs/current/ddl.html" },
      { title: "PostgreSQL — Data Manipulation — manipulación de datos", url: "https://www.postgresql.org/docs/current/dml.html" },
      { title: "PostgreSQL — CREATE TABLE", url: "https://www.postgresql.org/docs/current/sql-createtable.html" },
    ],
  },
  "sql-subqueries": {
    overview: [
      "Algunas preguntas no pueden responderse en una sola consulta plana: « clientes cuyos pedidos superan la media », « productos nunca comprados ». Las subconsultas — consultas anidadas dentro de consultas — y las CTE te dejan construir la respuesta en capas componibles.",
      "Esta lección cubre las subconsultas escalares y `IN`, `EXISTS`, las subconsultas correlacionadas, las expresiones de tabla comunes (`WITH`), y los operadores de conjunto `UNION`, `INTERSECT` y `EXCEPT`.",
    ],
    learn: [
      {
        heading: "Consultas dentro de consultas",
        body: [
          "Una subconsulta es una consulta completa anidada dentro de otra — en `WHERE`, `FROM` o incluso `SELECT`. `WHERE x IN (SELECT id FROM ...)` conserva las filas cuyo valor aparece en el resultado interno. `EXISTS (SELECT ...)` comprueba solo si la consulta interna devuelve algo, lo que a menudo es más rápido y claro que `IN` para preguntas de « hay al menos uno ».",
          "Una subconsulta escalar devuelve exactamente una fila y una columna — un único valor utilizable dondequiera que se espere un valor. Una subconsulta correlacionada va más lejos: referencia una columna de la consulta externa y se reevalúa por cada fila externa. Potente, expresiva — y potencialmente lenta, ya que la consulta interna se ejecuta una vez por fila. Recurre a ella deliberadamente, no por defecto.",
        ],
      },
      {
        heading: "CTE y operadores de conjunto",
        body: [
          "Una expresión de tabla común — `WITH monthly AS (SELECT ...)` — nombra un resultado temporal que puedes referenciar en la consulta principal, como una variable para conjuntos de resultados. Las CTE convierten una consulta anidada enredada en pasos nombrados y legibles, y las CTE recursivas incluso pueden recorrer jerarquías como organigramas. Existen para el lector tanto como para la máquina.",
          "Los operadores de conjunto combinan conjuntos de resultados enteros: `UNION` apila las filas de dos consultas y elimina duplicados (`UNION ALL` los conserva y va más rápido), `INTERSECT` devuelve filas presentes en ambas, `EXCEPT` devuelve filas de la primera pero no de la segunda. El contrato: ambas consultas deben devolver el mismo número de columnas con tipos compatibles, y los nombres de columna vienen de la primera consulta.",
        ],
      },
      {
        heading: "CTE recursivas y elegir la herramienta adecuada",
        body: [
          "Una CTE recursiva recorre jerarquías como un organigrama o un árbol de categorías. Tiene una consulta ancla que selecciona las filas iniciales y una parte recursiva que se une de vuelta a la CTE: `WITH RECURSIVE chain AS (SELECT id, manager_id, name FROM staff WHERE id = 42 UNION ALL SELECT s.id, s.manager_id, s.name FROM staff s JOIN chain c ON s.id = c.manager_id) SELECT * FROM chain;` lista un empleado y cada jefe por encima de él. La recursión se detiene cuando la parte recursiva no devuelve filas.",
          "Subconsultas, CTE y uniones a menudo pueden expresar la misma pregunta. Prefiere una unión cuando necesites columnas de ambas tablas, `EXISTS` cuando solo necesites saber si existe una coincidencia, y una CTE cuando nombrar un paso intermedio haga la consulta más fácil de leer. Comprueba el rendimiento con `EXPLAIN` en lugar de suponer que una forma es más rápida.",
        ],
      },
    ],
    examples: [
      {
        title: "Subconsulta y CTE",
        code: "-- clientes que gastaron más que la media\nWITH spend AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders GROUP BY customer_id\n)\nSELECT customer_id, spent\nFROM spend\nWHERE spent > (SELECT AVG(spent) FROM spend);",
        explanation: "Una CTE nombra un resultado intermedio para que la consulta se lea de arriba abajo; la subconsulta escalar calcula la media una vez para comparar.",
      },
    ],
    cheatSheet: [
      ["Subconsulta", "Una consulta anidada dentro de otra; alimenta `WHERE`, `FROM` o `SELECT`."],
      ["IN (SELECT ...)", "Conserva filas que coinciden con cualquier valor de la consulta interna."],
      ["EXISTS", "Verdadero si la subconsulta devuelve al menos una fila."],
      ["Subconsulta correlacionada", "Referencia la consulta externa; se reevalúa por fila externa — potente pero lenta."],
      ["CTE (`WITH x AS (...)`)", "Resultado temporal nombrado; divide consultas complejas en pasos legibles."],
      ["UNION / UNION ALL", "Apila conjuntos de resultados; `ALL` conserva duplicados y es más rápido."],
      ["INTERSECT / EXCEPT", "Filas en ambas / filas en la primera pero no en la segunda."],
      ["Regla de operadores de conjunto", "Mismo número de columnas y tipos compatibles; nombres de la primera consulta."],
      ["Subconsulta escalar", "Una fila, una columna — utilizable dondequiera que vaya un valor."],
    ],
    further_reading: [
      { title: "PostgreSQL — Subqueries — subconsultas", url: "https://www.postgresql.org/docs/current/queries-subqueries.html" },
      { title: "PostgreSQL — Subquery expressions — expresiones de subconsulta", url: "https://www.postgresql.org/docs/current/functions-subquery.html" },
      { title: "MySQL — Subqueries — subconsultas", url: "https://dev.mysql.com/doc/refman/8.4/en/subqueries.html" },
    ],
  },
  "sql-indexes-norm": {
    overview: [
      "Una consulta que vuelve en milisegundos con mil filas puede tardar minutos con diez millones. La diferencia es casi siempre la indexación — y detrás de la indexación está el diseño del esquema: la normalización, la disciplina de guardar cada hecho exactamente una vez.",
      "Esta lección cubre cómo funcionan los índices y qué cuestan, los escaneos completos de tabla, las formas normales hasta la 3NF, por qué normalizar, cuándo desnormalizar deliberadamente, los índices compuestos, y leer planes de ejecución con `EXPLAIN`.",
    ],
    learn: [
      {
        heading: "Índices: la analogía del índice del libro, hecha real",
        body: [
          "Un índice es una estructura de datos — normalmente un árbol B — que permite a la base encontrar filas por valor de columna sin escanear toda la tabla, exactamente como el índice de un libro te deja encontrar un tema sin leer cada página. La compensación es fundamental: los índices hacen las lecturas más rápidas pero las escrituras más lentas, porque cada `INSERT` y `UPDATE` debe mantener cada índice, y consumen almacenamiento. Indexa las columnas por las que filtras y unes; no indexes todo.",
          "Sin un índice utilizable, la base recurre a un escaneo completo de tabla — leer cada fila para responder la consulta. En tablas pequeñas está bien; en grandes es el precipicio de rendimiento. Un índice compuesto en `(a, b)` sirve consultas que filtran por `a`, o por `a` y `b` juntos (la regla del prefijo más a la izquierda) — pero no consultas solo por `b`. Cuando una consulta es lenta, `EXPLAIN` (o `EXPLAIN ANALYZE`) muestra el plan de ejecución real del planificador: qué escaneos, qué uniones, qué índices se usaron, y a qué coste. Es la primera herramienta a la que recurres, siempre.",
        ],
      },
      {
        heading: "Normalización: un hecho, un lugar",
        body: [
          "La normalización es la disciplina de eliminar la redundancia. La primera forma normal exige valores atómicos — nada de matrices ni grupos repetitivos metidos en una sola celda, un valor por columna por fila. La tercera forma normal va más lejos, eliminando dependencias transitivas: cada atributo no clave debe depender de la clave, de toda la clave, y de nada más que la clave. La recompensa es la integridad — un hecho guardado en un lugar no puede contradecirse, y las actualizaciones no pueden dejar copias obsoletas detrás.",
          "Pero la normalización optimiza para la corrección, no para la velocidad, y las consultas de informes que unen una docena de tablas lo pagan. La desnormalización deliberada — aceptar algo de redundancia para evitar uniones — es una técnica de rendimiento legítima, común en analítica. La regla: normaliza por defecto para la integridad, desnormaliza por medición cuando las lecturas lo exijan. Nunca desnormalices por corazonada.",
        ],
      },
      {
        heading: "Índices compuestos y cuándo desnormalizar",
        body: [
          "Un índice de varias columnas se usa desde la izquierda. Un índice en `(customer_id, created_at)` sirve `WHERE customer_id = 42` y `WHERE customer_id = 42 AND created_at > '2026-01-01'`, pero no `WHERE created_at > '2026-01-01'` solo. Pon la columna usada para igualdad primero y la de rango segunda. Un índice que contiene cada columna que una consulta necesita (un índice de cobertura) permite a la base responder sin leer la tabla.",
          "La normalización hasta la tercera forma normal es el predeterminado correcto para sistemas transaccionales. Los sistemas de informes y analítica a menudo desnormalizan a propósito, por ejemplo un esquema en estrella con una tabla de hechos ancha y tablas de dimensiones, o un total de pedido guardado, porque las lecturas superan con creces a las escrituras. Desnormaliza deliberadamente, y mantén las copias coherentes con disparadores, trabajos programados o vistas materializadas.",
        ],
      },
    ],
    examples: [
      {
        title: "Ver un índice cambiar el plan",
        code: "EXPLAIN SELECT * FROM orders WHERE customer_id = 42;\n-- Seq Scan on orders  (cost=0.00..18334.00 rows=10)\nCREATE INDEX idx_orders_customer ON orders (customer_id);\nEXPLAIN SELECT * FROM orders WHERE customer_id = 42;\n-- Index Scan using idx_orders_customer on orders  (cost=0.42..12.60 rows=10)",
        explanation: "Sin índice la base lee cada fila; con él, salta a las coincidencias. Los índices aceleran lecturas pero frenan escrituras, así que añádelos para patrones de consulta reales.",
      },
    ],
    cheatSheet: [
      ["Índice", "Estructura de árbol B que acelera búsquedas en columnas indexadas — como el índice de un libro."],
      ["Compensación de índices", "Lecturas más rápidas; escrituras más lentas y más almacenamiento."],
      ["Escaneo completo de tabla", "Leer cada fila — el precipicio de rendimiento en tablas grandes."],
      ["1NF", "Valores atómicos: un valor por columna por fila, sin grupos repetitivos."],
      ["3NF", "Sin dependencias transitivas: los atributos no clave dependen solo de la clave."],
      ["Normalizar", "Eliminar redundancia; un hecho en un lugar; previene anomalías de actualización."],
      ["Desnormalizar", "Aceptar redundancia por velocidad de lectura — por medición, nunca por corazonada."],
      ["Índice compuesto (a, b)", "Sirve filtros por `a` o `a`+`b`; no `b` solo (prefijo más a la izquierda)."],
      ["EXPLAIN", "Muestra el plan de consulta — escaneos, uniones, uso de índices, coste. Primera herramienta de diagnóstico."],
      ["Clave primaria frente a foránea", "La primaria identifica filas en su tabla; la foránea referencia la primaria de otra."],
    ],
    further_reading: [
      { title: "PostgreSQL — Indexes — índices", url: "https://www.postgresql.org/docs/current/indexes.html" },
      { title: "PostgreSQL — Constraints — restricciones", url: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
      { title: "Use The Index, Luke — usa el índice, Luke", url: "https://use-the-index-luke.com/" },
    ],
  },
  "sql-transactions-security": {
    overview: [
      "Las bases de datos no solo guardan datos — los garantizan. Las transacciones hacen atómicos los cambios de varios pasos, las vistas dan forma a lo que distintos usuarios pueden ver, y una postura de seguridad disciplinada impide que los atacantes conviertan tu base en su patio de recreo.",
      "Esta lección cubre las transacciones y ACID, `COMMIT` y `ROLLBACK`, las vistas, las funciones de ventana, la inyección SQL y sus defensas, las cuentas de mínimo privilegio, los niveles de aislamiento, y el almacenamiento de contraseñas.",
    ],
    learn: [
      {
        heading: "Transacciones: todo o nada",
        body: [
          "Una transacción agrupa sentencias en una sola unidad: o todas se confirman, o ninguna. Transferir dinero — debitar una cuenta, acreditar otra — nunca debe completarse a medias, y las transacciones son el mecanismo que lo garantiza. `BEGIN` abre una, `COMMIT` hace permanentes sus cambios, `ROLLBACK` deshace todo desde la última confirmación.",
          "Las garantías tienen nombre: ACID. Atomicidad (todo o nada), Consistencia (la base pasa entre estados válidos), Aislamiento (las transacciones concurrentes no se corrompen entre sí), Durabilidad (los datos confirmados sobreviven a los fallos). El aislamiento merece una mirada más cercana: las transacciones concurrentes pueden producir lecturas sucias, lecturas no repetibles y lecturas fantasma a menos que el nivel de aislamiento las impida — un aislamiento mayor significa menos anomalías pero menos concurrencia, una compensación que ajustas deliberadamente.",
        ],
      },
      {
        heading: "Vistas, ventanas y la postura de seguridad",
        body: [
          "Una vista es un `SELECT` guardado que consultas como una tabla — normalmente no guarda datos en sí. Las vistas simplifican consultas complejas y, crucialmente, pueden restringir qué columnas ven distintos usuarios: el equipo de informes obtiene la vista sin la columna de salario. Las funciones de ventana como `ROW_NUMBER() OVER (...)` calculan sobre filas relacionadas con la fila actual sin reducirlas, a diferencia de `GROUP BY` — clasificación, totales acumulados y medias móviles sin perder detalle.",
          "Luego el adversario. La inyección SQL — colar SQL malicioso mediante entrada sin sanear — sigue siendo una vulnerabilidad web principal décadas después de entenderse. La defensa es innegociable: consultas parametrizadas (sentencias preparadas), donde el controlador envía los datos separados del SQL para que la entrada nunca pueda convertirse en código. Complétala con cuentas de base de mínimo privilegio — un usuario de informes que solo puede leer, un usuario de aplicación que no puede `DROP` — para que un compromiso quede contenido. Y las contraseñas nunca se guardan como texto: guarda un hash con sal con bcrypt o argon2, porque cualquier brecha que exponga contraseñas reversibles ya ha perdido.",
        ],
      },
      {
        heading: "Niveles de aislamiento y prevenir la inyección SQL",
        body: [
          "Los niveles de aislamiento deciden qué pueden ver las transacciones concurrentes. Read committed, el predeterminado en PostgreSQL y SQL Server, impide lecturas sucias pero permite que una fila cambie entre dos lecturas de la misma transacción. Repeatable read impide eso, y serializable hace que las transacciones concurrentes se comporten como si se ejecutaran una a una, a costa de más conflictos que la aplicación debe reintentar. Elige el nivel más débil que mantenga tus datos correctos.",
          "La inyección SQL ocurre cuando la entrada del usuario se concatena en el texto de la consulta. La solución son las consultas parametrizadas en cada lenguaje, por ejemplo `cursor.execute(\"SELECT * FROM users WHERE email = %s\", (email,))`, nunca el formato de cadenas. Apóyala con cuentas de base de mínimo privilegio para cada aplicación, ninguna cuenta administrativa en las cadenas de conexión de la aplicación, y validación de entrada como segunda capa.",
        ],
      },
    ],
    examples: [
      {
        title: "Transferencia atómica con usuario de mínimo privilegio",
        code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;   -- ambos o ninguno\n\nCREATE ROLE app_rw LOGIN PASSWORD '...';\nGRANT SELECT, INSERT, UPDATE ON accounts TO app_rw;   -- sin DROP, sin DELETE",
        explanation: "La transacción hace atómica la transferencia; la cuenta de la aplicación obtiene solo los privilegios que necesita, limitando el daño de una inyección SQL.",
      },
    ],
    cheatSheet: [
      ["Transacción", "Sentencias que tienen éxito o fallan como una unidad: `BEGIN` … `COMMIT` / `ROLLBACK`."],
      ["ACID", "Atomicidad, Consistencia, Aislamiento, Durabilidad."],
      ["ROLLBACK", "Deshace todos los cambios sin confirmar de la transacción actual."],
      ["Vista", "`SELECT` guardado que se consulta como tabla; simplifica consultas, restringe columnas."],
      ["Función de ventana", "Calcula sobre filas relacionadas SIN reducirlas (a diferencia de `GROUP BY`)."],
      ["Inyección SQL", "SQL malicioso mediante entrada sin sanear — un riesgo OWASP principal."],
      ["Consultas parametrizadas", "La defensa principal: datos enviados separados del SQL, nunca concatenados."],
      ["Mínimo privilegio", "Concede solo los derechos necesarios; limita el radio de impacto de un compromiso."],
      ["Niveles de aislamiento", "Impiden lecturas sucias/no repetibles/fantasma; mayor = más seguro pero más lento."],
      ["Almacenamiento de contraseñas", "Hash con sal (bcrypt/argon2) — nunca en claro, nunca codificación reversible."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Transactions — transacciones", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html" },
      { title: "PostgreSQL — Transaction isolation — aislamiento de transacciones", url: "https://www.postgresql.org/docs/current/transaction-iso.html" },
      { title: "PostgreSQL — GRANT", url: "https://www.postgresql.org/docs/current/sql-grant.html" },
    ],
  },
};
