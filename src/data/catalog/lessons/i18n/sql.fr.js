// Traduction fr-FR (français de France, registre « vous ») des leçons
// SQL Databases (8/8 : sql-basics … sql-transactions-security en ordre
// de leçons, complétée le 2026-12-23) — source d'auteur uniquement,
// lue par scripts/export-content.mjs. Ne jamais importer depuis le
// code de l'application : les corps premium traduits passent par
// l'API de contenu avec droit d'accès, comme l'anglais. Structure
// strictement parallèle à ../sql.js — le test de parité
// src/i18n/lessonI18n.test.js le vérifie. Les commandes, le code et
// les acronymes restent en anglais ; les commentaires et libellés
// sont traduits.

/** @type {Record<string, import('../../schema').LessonContent>} */
export default {
  "sql-basics": {
    overview: [
      "Presque toutes les applications que vous avez utilisées stockent leurs données dans une base de données relationnelle, et SQL — le Structured Query Language, langage de requête structuré — est la façon de lui parler. C'est l'une des compétences à plus fort levier en technologie : les mêmes quelques dizaines de mots-clés interrogent les registres bancaires, les dossiers hospitaliers et les réseaux sociaux.",
      "Cette leçon couvre l'organisation des données relationnelles en tables de lignes et de colonnes, la nature déclarative de SQL, la lecture de données avec `SELECT`, les clés primaires, la signification de `NULL` et ce qu'une clé primaire garantit.",
    ],
    learn: [
      {
        heading: "Tables, lignes et état d'esprit déclaratif",
        body: [
          "Une base de données relationnelle organise les données en tables : chaque ligne est un enregistrement, chaque colonne est un attribut de cet enregistrement. Une table `users` peut avoir des colonnes pour l'id, le nom et l'e-mail ; chaque ligne est un utilisateur. Le système qui gère tout cela — PostgreSQL, MySQL, SQL Server — est le SGBDR, le système de gestion de base de données relationnelle.",
          "SQL est déclaratif : vous décrivez ce que vous voulez, pas comment le récupérer. `SELECT name FROM users;` dit « donnez-moi les noms » — le planificateur de requêtes décide s'il faut balayer la table, utiliser un index ou paralléliser. C'est l'opposé du code impératif, et c'est pourquoi la même requête peut être rapide ou lente selon la conception du schéma, ce que les leçons suivantes abordent.",
          "L'instruction de lecture est `SELECT`, la table est nommée par `FROM` : `SELECT * FROM users;` renvoie chaque colonne de chaque ligne. Le `*` signifie « toutes les colonnes » — pratique pour explorer, mais évitez-le dans les requêtes de production, où nommer les colonnes explicitement vous protège des changements de schéma et du gaspillage de bande passante. Les instructions se terminent conventionnellement par un point-virgule.",
        ],
      },
      {
        heading: "Clés, NULL et identité",
        body: [
          "Une clé primaire est la colonne — ou l'ensemble de colonnes — qui identifie de façon unique chaque ligne. Elle doit être unique et jamais nulle : deux utilisateurs ne partagent pas un id, et aucun utilisateur n'en est dépourvu. D'autres tables la référencent par des clés étrangères, et c'est ainsi que les relations entre tables sont imposées plutôt que simplement espérées.",
          "`NULL` est la valeur la plus mal comprise de SQL. Elle ne signifie pas zéro, et elle ne signifie pas une chaîne vide — elle signifie inconnu ou manquant. Pour cette raison, `NULL = NULL` n'est pas vrai ; c'est inconnu. Pour tester les valeurs manquantes, vous devez écrire `WHERE col IS NULL`, jamais `= NULL`. Intériorisez cela tôt et toute une catégorie de « pourquoi ma requête est-elle fausse » s'évapore.",
        ],
      },
      {
        heading: "Types de données et contraintes",
        body: [
          "Chaque colonne a un type, et bien le choisir prévient des classes entières de bogues. Utilisez les types entiers pour les compteurs et les identifiants, `DECIMAL(10,2)` ou `NUMERIC` pour l'argent (jamais la virgule flottante, qui ne peut pas stocker 0,10 exactement), `VARCHAR(n)` ou `TEXT` pour les chaînes, `DATE` et `TIMESTAMP` pour le temps, et `BOOLEAN` là où la base le prend en charge. Stockez les dates comme des dates, pas comme du texte, afin que le tri et l'arithmétique des dates fonctionnent.",
          "Les contraintes permettent à la base d'imposer des règles quelle que soit l'application qui écrit les données. `PRIMARY KEY` identifie chaque ligne, `FOREIGN KEY` garantit qu'une ligne référencée existe, `NOT NULL` exige une valeur, `UNIQUE` empêche les doublons comme deux comptes avec un même e-mail, et `CHECK (price >= 0)` rejette les valeurs impossibles. Les noms de types exacts et les comportements varient entre PostgreSQL, MySQL, SQL Server et SQLite, alors vérifiez la documentation de votre base.",
        ],
      },
    ],
    examples: [
      {
        title: "Créer, insérer et interroger",
        code: "CREATE TABLE customers (\n  id    INTEGER PRIMARY KEY,\n  name  TEXT NOT NULL,\n  city  TEXT\n);\nINSERT INTO customers (id, name, city) VALUES (1, 'Ana', 'Lisbon'), (2, 'Ben', 'Leeds');\nSELECT name FROM customers WHERE city = 'Lisbon';\n-- Ana",
        explanation: "Les tables ont des colonnes typées et une clé primaire qui identifie chaque ligne de façon unique.",
      },
    ],
    cheatSheet: [
      ["SQL", "Structured Query Language — le langage standard des bases de données relationnelles."],
      ["Table", "Lignes (enregistrements) × colonnes (champs) ; une ligne = un enregistrement."],
      ["Déclaratif", "Décrivez CE QUE vous voulez ; le planificateur décide COMMENT le récupérer."],
      ["SELECT ... FROM ...", "Lire des données : `SELECT name FROM users;`."],
      ["SELECT *", "Toutes les colonnes — bien pour explorer, à éviter en production."],
      ["Clé primaire", "Identifie chaque ligne de façon unique ; doit être unique et non nulle."],
      ["NULL", "Inconnu/manquant — pas zéro, pas chaîne vide ; testez avec `IS NULL`."],
      ["SGBDR", "Système de gestion de base de données relationnelle, par ex. PostgreSQL, MySQL."],
      [";", "Terminateur d'instruction dans la plupart des clients."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — tutoriel PostgreSQL", url: "https://www.postgresql.org/docs/current/tutorial.html" },
      { title: "SQLite language reference — référence du langage SQLite", url: "https://www.sqlite.org/lang.html" },
      { title: "MySQL tutorial — tutoriel MySQL", url: "https://dev.mysql.com/doc/refman/8.4/en/tutorial.html" },
    ],
  },
  "sql-select": {
    overview: [
      "Lire des données, c'est les premiers 90 % de SQL. L'instruction `SELECT` plus une poignée de clauses — `WHERE`, `ORDER BY`, `LIMIT`, `DISTINCT` — répond à un éventail énorme de questions réelles, de « quels utilisateurs se sont inscrits aujourd'hui » à « quels sont nos dix meilleurs produits ».",
      "Cette leçon couvre le filtrage des lignes avec `WHERE`, le tri avec `ORDER BY`, la déduplication avec `DISTINCT`, la limitation des résultats, la correspondance de motifs avec `LIKE`, le test de `NULL`, les intervalles avec `BETWEEN`, les alias de colonnes et la combinaison de conditions avec `AND`/`OR`/`NOT`.",
    ],
    learn: [
      {
        heading: "Filtrer et façonner le résultat",
        body: [
          "`WHERE` est la façon de filtrer les lignes : `WHERE age >= 18` ne garde que les adultes. Combinez les conditions avec `AND`, `OR` et `NOT`, en utilisant des parenthèses pour contrôler la priorité exactement comme en arithmétique. `WHERE id IN (1, 2, 3)` est un raccourci pour une chaîne de comparaisons `OR` — « id égale l'une de celles-ci ».",
          "Le texte obtient la correspondance de motifs via `LIKE`, avec `%` correspondant à n'importe quelle séquence et `_` à un seul caractère : `WHERE name LIKE 'A%'` trouve les noms commençant par A. Les intervalles numériques utilisent `BETWEEN 10 AND 20`, qui inclut les deux bornes — un détail à mémoriser car les erreurs de décalage d'un aiment s'y cacher.",
          "Les valeurs manquantes ont leur propre syntaxe : `WHERE col IS NULL` (ou `IS NOT NULL`). Écrire `WHERE col = NULL` ne renvoie silencieusement rien, parce que comparer quoi que ce soit à inconnu donne inconnu. C'est l'erreur de débutant la plus courante en SQL, et désormais vous ne la ferez jamais.",
        ],
      },
      {
        heading: "Trier, dédupliquer et présenter",
        body: [
          "`ORDER BY column DESC` trie les résultats par ordre décroissant ; l'ordre croissant (`ASC`) est le défaut. Le tri est habituellement associé à `LIMIT n` — « les dix commandes les plus récentes » s'écrit `ORDER BY created_at DESC LIMIT 10`. (SQL Server l'écrit `TOP n` au lieu de `LIMIT`.)",
          "`DISTINCT` supprime les lignes en double du résultat : `SELECT DISTINCT country FROM users` liste chaque pays une fois. Et quand un nom de colonne est laid ou qu'une valeur calculée a besoin d'une étiquette, aliasez-la : `SELECT price AS cost` renomme la colonne dans la sortie. Les alias nomment aussi les colonnes calculées, ce qui compte dès que vous commencez à faire de l'arithmétique dans `SELECT`.",
        ],
      },
      {
        heading: "Motifs, intervalles et filtres sûrs face à NULL",
        body: [
          "Au-delà de l'égalité, quelques opérateurs couvrent la plupart des filtres. `BETWEEN 10 AND 20` inclut les deux bornes. `IN ('UK', 'IE', 'FR')` remplace une chaîne de OR. `LIKE 'Ana%'` correspond aux valeurs commençant par 'Ana', `%` tenant lieu de n'importe quelle suite de caractères et `_` d'exactement un ; un joker en tête comme `LIKE '%son'` empêche habituellement la base d'utiliser un index. La sensibilité à la casse de LIKE dépend de la base et de la collation.",
          "NULL demande son propre soin. `WHERE discount <> 10` exclut silencieusement les lignes où discount est NULL, parce que les comparaisons avec NULL sont inconnues, pas vraies. Écrivez `WHERE discount <> 10 OR discount IS NULL` quand vous voulez les inclure, ou utilisez `COALESCE(discount, 0)` pour substituer une valeur par défaut. `CASE WHEN total > 100 THEN 'large' ELSE 'small' END` dérive des étiquettes dans la liste de sélection.",
        ],
      },
    ],
    examples: [
      {
        title: "Filtrer, trier et limiter",
        code: "SELECT name, total\nFROM orders\nWHERE status = 'paid'\n  AND created_at >= '2026-01-01'\n  AND coupon IS NULL          -- pas '= NULL'\nORDER BY total DESC\nLIMIT 5;",
        explanation: "NULL n'est jamais égal à quoi que ce soit, y compris NULL, alors utilisez IS NULL. Les clauses s'écrivent SELECT-FROM-WHERE-ORDER BY mais s'évaluent FROM d'abord.",
      },
    ],
    cheatSheet: [
      ["WHERE", "Filtre les lignes : `WHERE age >= 18`."],
      ["ORDER BY col DESC", "Trie par ordre décroissant ; `ASC` est le défaut."],
      ["DISTINCT", "Supprime les lignes en double du résultat."],
      ["LIMIT n", "Plafonne les lignes renvoyées (`TOP n` dans SQL Server) ; à associer à `ORDER BY`."],
      ["LIKE", "Correspondance de motif : `%` = n'importe quelle séquence, `_` = un caractère."],
      ["IN (1, 2, 3)", "Correspond à n'importe quelle valeur de la liste."],
      ["IS NULL / IS NOT NULL", "La seule façon correcte de tester les valeurs manquantes."],
      ["BETWEEN 10 AND 20", "Intervalle inclusif — les deux bornes comptent."],
      ["AS", "Alias de colonne : `SELECT price AS cost`."],
      ["AND / OR / NOT", "Combine les conditions ; les parenthèses contrôlent la priorité."],
    ],
    further_reading: [
      { title: "PostgreSQL — Queries — requêtes", url: "https://www.postgresql.org/docs/current/queries.html" },
      { title: "PostgreSQL — SELECT", url: "https://www.postgresql.org/docs/current/sql-select.html" },
      { title: "MySQL — SELECT statement — instruction SELECT", url: "https://dev.mysql.com/doc/refman/8.4/en/select.html" },
    ],
  },
  "sql-aggregates": {
    overview: [
      "Les lignes individuelles répondent à « que s'est-il passé » ; les agrégats répondent à « qu'est-ce que cela signifie ». `COUNT`, `SUM` et `AVG` réduisent des milliers de lignes aux nombres uniques qui pilotent les tableaux de bord, les rapports et les décisions.",
      "Cette leçon couvre les fonctions d'agrégation, `GROUP BY` pour le calcul par groupe, et la distinction cruciale `WHERE` contre `HAVING` — la ligne entre filtrer des lignes et filtrer des groupes.",
    ],
    learn: [
      {
        heading: "Les fonctions d'agrégation",
        body: [
          "`COUNT(*)` compte les lignes ; `COUNT(col)` compte les valeurs non nulles de cette colonne — la différence compte exactement quand des NULL sont présents. `SUM(col)` totalise une colonne numérique, `AVG(col)` en fait la moyenne, `MIN` et `MAX` prennent les extrêmes (donc `MAX(date)` est la date la plus récente). Chaque agrégat sauf `COUNT(*)` ignore les `NULL`, ce qui est habituellement ce que vous voulez mais mérite d'être su explicitement.",
          "`COUNT(DISTINCT col)` compte les valeurs uniques non nulles — « combien de pays différents ont commandé » plutôt que « combien de commandes ». C'est l'une de ces fonctions vers lesquelles on se tourne constamment une fois qu'on sait qu'elle existe.",
        ],
      },
      {
        heading: "Regroupement, et la ligne de partage WHERE/HAVING",
        body: [
          "`GROUP BY` réduit les lignes en groupes afin que les agrégats se calculent par groupe : ventes totales par région, valeur moyenne des commandes par mois. Dans une requête regroupée, la liste `SELECT` ne peut contenir que les colonnes de regroupement et les agrégats — demander une colonne nue non regroupée est une erreur en SQL strict, parce que la base ne peut pas savoir la valeur de quelle ligne vous voulez dire.",
          "Voici la ligne de partage qui piège tout le monde une fois : `WHERE` filtre les lignes avant le regroupement ; `HAVING` filtre les groupes après l'agrégation. « Régions avec des ventes totales supérieures à 1000 » s'écrit `GROUP BY region HAVING SUM(sales) > 1000` — vous ne pouvez pas mettre un agrégat dans `WHERE`, parce qu'au moment où `WHERE` s'exécute, les groupes n'existent pas encore. `WHERE` restreint la matière première ; `HAVING` juge les groupes finis.",
        ],
      },
      {
        heading: "Erreurs de regroupement courantes",
        body: [
          "Chaque colonne de la liste de sélection doit soit apparaître dans `GROUP BY`, soit être dans un agrégat. `SELECT customer_id, city, COUNT(*) FROM orders GROUP BY customer_id` est une erreur dans PostgreSQL et SQL Server parce que `city` n'a pas de valeur unique par groupe ; MySQL peut l'accepter et renvoyer une ville arbitraire, ce qui masque le bogue. Regroupez par chaque colonne non agrégée, ou agrégez-la.",
          "Surveillez NULL et les doublons. `COUNT(*)` compte les lignes, `COUNT(email)` compte les e-mails non NULL, et `AVG(rating)` ignore les notes NULL plutôt que de les traiter comme zéro. Joindre avant d'agréger peut multiplier les lignes, si bien qu'un client avec trois commandes et deux adresses produit six lignes jointes et des sommes gonflées. Agrégez d'abord dans une sous-requête ou une CTE, puis joignez les totaux.",
        ],
      },
    ],
    examples: [
      {
        title: "GROUP BY avec HAVING",
        code: "SELECT customer_id, COUNT(*) AS orders, SUM(total) AS spent\nFROM orders\nWHERE status = 'paid'          -- filtre les lignes avant le regroupement\nGROUP BY customer_id\nHAVING SUM(total) > 1000       -- filtre les groupes après\nORDER BY spent DESC;",
        explanation: "WHERE ne peut pas utiliser d'agrégats parce qu'il s'exécute avant le regroupement ; HAVING s'exécute après et le peut.",
      },
    ],
    cheatSheet: [
      ["COUNT(*) / COUNT(col)", "Lignes contre valeurs non nulles d'une colonne."],
      ["SUM / AVG / MIN / MAX", "Total, moyenne, extrêmes ; tous ignorent les NULL."],
      ["COUNT(DISTINCT col)", "Valeurs uniques non nulles."],
      ["GROUP BY", "Réduit les lignes en groupes pour des agrégats par groupe."],
      ["WHERE", "Filtre les lignes AVANT le regroupement."],
      ["HAVING", "Filtre les groupes APRÈS l'agrégation (c'est là que vont les agrégats)."],
      ["Règle du SELECT regroupé", "Seules les colonnes de regroupement et les agrégats sont admis dans la liste de sélection."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Aggregates — agrégats", url: "https://www.postgresql.org/docs/current/tutorial-agg.html" },
      { title: "PostgreSQL — Aggregate functions — fonctions d'agrégation", url: "https://www.postgresql.org/docs/current/functions-aggregate.html" },
      { title: "MySQL — Aggregate functions — fonctions d'agrégation", url: "https://dev.mysql.com/doc/refman/8.4/en/group-by-functions.html" },
    ],
  },
  "sql-joins": {
    overview: [
      "Les vraies bases répartissent les données sur de nombreuses tables — les clients dans l'une, les commandes dans une autre — et les jointures sont la façon de les réassembler. Si `SELECT` est les premiers 90 % de SQL, les jointures sont l'essentiel des 10 % restants.",
      "Cette leçon couvre `INNER JOIN`, `LEFT JOIN` (et la recherche de lignes sans correspondance avec lui), les conditions de jointure, les jointures réflexives, le redouté `CROSS JOIN` accidentel, `FULL OUTER JOIN`, et les clés étrangères qui rendent les jointures fiables.",
    ],
    learn: [
      {
        heading: "La famille des jointures",
        body: [
          "Un `INNER JOIN` ne renvoie que les lignes ayant une correspondance dans les deux tables — l'intersection. Un `LEFT JOIN` (abréviation de left outer join) renvoie chaque ligne de la table de gauche plus les correspondances de droite, avec des `NULL` là où aucune correspondance n'existe. Ce comportement NULL est une fonctionnalité : `LEFT JOIN orders ... WHERE orders.id IS NULL` trouve les clients sans commandes, l'un des motifs de requête les plus utiles qui soient.",
          "La condition de jointure dans `ON` énonce comment les tables se relient — habituellement une clé étrangère vers une clé primaire, comme `ON orders.customer_id = customers.id`. Omettez-la et vous obtenez un `CROSS JOIN` : chaque ligne appariée à chaque ligne, le produit cartésien. Parfois intentionnel, habituellement un `ON` manquant. Un `FULL OUTER JOIN` renvoie tout des deux côtés, apparié là où c'est possible — gauche plus droite plus l'intersection.",
          "Une table peut même se joindre à elle-même — une jointure réflexive, avec des alias pour distinguer les deux rôles. Les employés joints aux employés sur `e.manager_id = m.id` apparient chaque personne à son manager. Et quand deux tables partagent un nom de colonne comme `id`, qualifiez-le (`u.id`) afin que la base — et le prochain lecteur — sache lequel vous voulez dire. Vous pouvez enchaîner autant de jointures que les relations l'exigent.",
        ],
      },
      {
        heading: "Ce qui rend les jointures fiables",
        body: [
          "Une jointure n'est fiable qu'à la hauteur de la relation qu'elle suit. Cette relation est imposée par une clé étrangère : une colonne d'une table qui référence la clé primaire d'une autre, la base garantissant que chaque référence pointe vers quelque chose de réel. C'est l'intégrité référentielle, et c'est ce qui sépare une base de données d'un tas de tableurs.",
          "Sans clés étrangères, les jointures s'exécutent quand même — SQL joindra joyeusement sur n'importe quelle condition — mais rien n'empêche les lignes orphelines ou les références pendantes de corrompre silencieusement vos résultats. Concevez les clés d'abord ; les jointures se débrouillent ensuite toutes seules.",
        ],
      },
      {
        heading: "Autres types de jointures et pensée ensembliste",
        body: [
          "`RIGHT JOIN` est un LEFT JOIN écrit dans l'autre sens, et la plupart des gens le réécrivent en LEFT JOIN pour la lisibilité. `FULL OUTER JOIN` garde les lignes sans correspondance des deux côtés, ce qui est utile pour rapprocher deux listes : les lignes avec NULL d'un côté n'existent que dans une liste. `CROSS JOIN` apparie chaque ligne à chaque autre ligne ; il est parfois utile pour générer des combinaisons, et créé accidentellement par une condition ON manquante.",
          "Pour trouver les lignes sans correspondance, utilisez un LEFT JOIN et testez le côté droit pour NULL, ou `WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`. Évitez `NOT IN` avec une sous-requête pouvant renvoyer NULL : si une valeur est NULL, `NOT IN` ne renvoie aucune ligne du tout. Joignez toujours sur la clé complète, et vérifiez les nombres de lignes avant et après la jointure.",
        ],
      },
    ],
    examples: [
      {
        title: "INNER contre LEFT JOIN",
        code: "-- customers : Ana(1), Ben(2), Cy(3) ; des commandes existent pour 1 et 2 seulement\nSELECT c.name, o.id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id;\n-- Ana 101 | Ben 102 | Cy NULL\n\n-- clients sans commandes :\n... LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;   -- Cy",
        explanation: "INNER JOIN ne garde que les correspondances ; LEFT JOIN garde chaque ligne de gauche et remplit des NULL, ce qui rend faciles les requêtes « trouver les manquants ».",
      },
    ],
    cheatSheet: [
      ["INNER JOIN", "Seules les lignes correspondantes dans les DEUX tables."],
      ["LEFT JOIN", "Toutes les lignes de gauche + correspondances ; NULL là où il n'y en a pas — utilisez `IS NULL` pour trouver les sans-correspondance."],
      ["ON", "La condition de jointure, habituellement clé étrangère = clé primaire."],
      ["Jointure réflexive", "Une table jointe à elle-même via des alias (par ex. employé → manager)."],
      ["CROSS JOIN", "Produit cartésien — chaque ligne × chaque ligne ; habituellement un `ON` manquant."],
      ["FULL OUTER JOIN", "Toutes les lignes des deux tables, appariées là où c'est possible."],
      ["u.id", "Qualifiez les colonnes ambiguës avec des alias de table."],
      ["Clé étrangère", "Référence la clé primaire d'une autre table ; impose l'intégrité référentielle."],
      ["Jointures enchaînées", "Plusieurs clauses `JOIN ... ON` dans une requête."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Joins — jointures", url: "https://www.postgresql.org/docs/current/tutorial-join.html" },
      { title: "PostgreSQL — Table expressions — expressions de table", url: "https://www.postgresql.org/docs/current/queries-table-expressions.html" },
      { title: "MySQL — Joins — jointures", url: "https://dev.mysql.com/doc/refman/8.4/en/join.html" },
    ],
  },
  "sql-ddl-dml": {
    overview: [
      "Jusqu'ici vous lisiez des données. Maintenant vous les modifiez : créer des tables, insérer des lignes, mettre à jour des valeurs et — avec prudence — les supprimer. C'est là que SQL obtient le pouvoir de détruire, alors la discipline compte autant que la syntaxe.",
      "Cette leçon couvre le DDL (`CREATE`/`ALTER`/`DROP TABLE`), le DML (`INSERT`/`UPDATE`/`DELETE`), les contraintes (`NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`), et la différence entre `DELETE` et `TRUNCATE`.",
    ],
    learn: [
      {
        heading: "Définir la structure : le DDL",
        body: [
          "`CREATE TABLE users (id INT PRIMARY KEY, name TEXT NOT NULL, ...)` fait exister une table — c'est le Data Definition Language, la partie de SQL qui façonne la base elle-même. `ALTER TABLE` modifie cette forme ensuite : ajouter une colonne, supprimer une contrainte, changer un type. `DROP TABLE` supprime la table entièrement, structure et données à la fois.",
          "Les contraintes sont la base imposant vos règles afin que votre application n'ait pas à le faire. `NOT NULL` interdit les valeurs manquantes ; `UNIQUE` interdit les doublons ; `DEFAULT` fournit une valeur quand une insertion omet la colonne (comme `created_at TIMESTAMP DEFAULT now()`) ; `CHECK (price >= 0)` rejette toute ligne violant une condition booléenne. Déclarez les contraintes généreusement — des données qui ne peuvent pas être fausses n'ont jamais besoin d'être nettoyées.",
        ],
      },
      {
        heading: "Modifier les données : le DML, et le WHERE qui vous sauve",
        body: [
          "`INSERT INTO users (name, email) VALUES ('Ada', 'ada@x.io')` ajoute une ligne. `UPDATE users SET email = 'new@x.io' WHERE id = 7` en modifie une. `DELETE FROM users WHERE id = 7` en supprime une. Remarquez le motif : `UPDATE` et `DELETE` sans clause `WHERE` touchent chaque ligne de la table. Ce n'est pas un risque théorique — c'est l'un des désastres de production les plus courants du secteur, et la défense est une habitude : n'exécutez jamais un `UPDATE` ou un `DELETE` nu ; écrivez toujours le `WHERE` d'abord.",
          "`DELETE` supprime des lignes sélectionnées et est journalisé et annulable dans une transaction. `TRUNCATE` vide la table entière bien plus vite mais sans granularité et, dans la plupart des systèmes, sans annulation facile. Des outils différents, des tâches différentes : `DELETE` pour la précision, `TRUNCATE` pour les remises à zéro en gros.",
        ],
      },
      {
        heading: "Modifier les schémas en sécurité",
        body: [
          "`ALTER TABLE` modifie une table en production : `ALTER TABLE customers ADD COLUMN phone VARCHAR(30);` est habituellement rapide, mais ajouter une colonne NOT NULL avec un défaut calculé, changer un type ou ajouter un index sur une grande table peut la verrouiller ou la réécrire entièrement. Vérifiez comment votre base gère chaque opération, et exécutez les grands changements dans une fenêtre de maintenance ou avec des outils en ligne comme `CREATE INDEX CONCURRENTLY` dans PostgreSQL.",
          "Gardez les changements de schéma dans des fichiers de migration versionnés (Flyway, Liquibase, Alembic, migrations Rails), appliqués dans l'ordre à chaque environnement, afin que développement, test et production ne divergent jamais. Rendez les changements rétrocompatibles par étapes : ajoutez la nouvelle colonne, déployez le code qui écrit les deux, remplissez, basculez les lectures, et seulement ensuite supprimez l'ancienne colonne. `UPSERT` (`INSERT ... ON CONFLICT` dans PostgreSQL, `MERGE` dans SQL Server) gère l'insertion-ou-mise-à-jour en une instruction.",
        ],
      },
    ],
    examples: [
      {
        title: "UPDATE sûr",
        code: "BEGIN;\nSELECT id, price FROM products WHERE category = 'cables';   -- vérifiez ce qui va changer\nUPDATE products SET price = price * 1.05 WHERE category = 'cables';\n-- 42 lignes mises à jour (correspond au SELECT)\nCOMMIT;   -- ou ROLLBACK si le compte est faux",
        explanation: "Un UPDATE ou DELETE sans WHERE modifie chaque ligne. Prévisualiser avec SELECT dans une transaction vous laisse vérifier le compte avant de valider.",
      },
    ],
    cheatSheet: [
      ["DDL", "Définition de données : `CREATE` / `ALTER` / `DROP TABLE`."],
      ["DML", "Manipulation de données : `INSERT` / `UPDATE` / `DELETE`."],
      ["NOT NULL / UNIQUE", "Interdire les valeurs manquantes / interdire les doublons."],
      ["DEFAULT", "Valeur utilisée quand un INSERT omet la colonne."],
      ["CHECK (cond)", "Rejette les lignes violant une condition booléenne."],
      ["UPDATE/DELETE + WHERE", "Cadrez toujours avec `WHERE` — les instructions nues touchent chaque ligne."],
      ["DELETE contre TRUNCATE", "`DELETE` : sélectif, journalisé, annulable. `TRUNCATE` : vidage rapide de toute la table."],
    ],
    further_reading: [
      { title: "PostgreSQL — Data Definition — définition de données", url: "https://www.postgresql.org/docs/current/ddl.html" },
      { title: "PostgreSQL — Data Manipulation — manipulation de données", url: "https://www.postgresql.org/docs/current/dml.html" },
      { title: "PostgreSQL — CREATE TABLE", url: "https://www.postgresql.org/docs/current/sql-createtable.html" },
    ],
  },
  "sql-subqueries": {
    overview: [
      "Certaines questions ne peuvent pas recevoir de réponse en une seule requête plate : « les clients dont les commandes dépassent la moyenne », « les produits jamais achetés ». Les sous-requêtes — des requêtes imbriquées dans des requêtes — et les CTE vous laissent construire la réponse en couches composables.",
      "Cette leçon couvre les sous-requêtes scalaires et `IN`, `EXISTS`, les sous-requêtes corrélées, les expressions de table communes (`WITH`), et les opérateurs d'ensemble `UNION`, `INTERSECT` et `EXCEPT`.",
    ],
    learn: [
      {
        heading: "Des requêtes dans les requêtes",
        body: [
          "Une sous-requête est une requête complète imbriquée dans une autre — dans `WHERE`, `FROM` ou même `SELECT`. `WHERE x IN (SELECT id FROM ...)` garde les lignes dont la valeur apparaît dans le résultat interne. `EXISTS (SELECT ...)` teste seulement si la requête interne renvoie quoi que ce soit, ce qui est souvent plus rapide et plus clair que `IN` pour les questions « y en a-t-il au moins un ».",
          "Une sous-requête scalaire renvoie exactement une ligne et une colonne — une valeur unique utilisable partout où une valeur est attendue. Une sous-requête corrélée va plus loin : elle référence une colonne de la requête externe et est réévaluée pour chaque ligne externe. Puissante, expressive — et potentiellement lente, puisque la requête interne s'exécute une fois par ligne. Recourez-y délibérément, pas par défaut.",
        ],
      },
      {
        heading: "CTE et opérateurs d'ensemble",
        body: [
          "Une expression de table commune — `WITH monthly AS (SELECT ...)` — nomme un résultat temporaire que vous pouvez référencer dans la requête principale, comme une variable pour les ensembles de résultats. Les CTE transforment une requête imbriquée embrouillée en étapes nommées et lisibles, et les CTE récursives peuvent même parcourir des hiérarchies comme les organigrammes. Elles existent pour le lecteur autant que pour la machine.",
          "Les opérateurs d'ensemble combinent des ensembles de résultats entiers : `UNION` empile les lignes de deux requêtes et supprime les doublons (`UNION ALL` les garde et s'exécute plus vite), `INTERSECT` renvoie les lignes présentes dans les deux, `EXCEPT` renvoie les lignes de la première mais pas de la seconde. Le contrat : les deux requêtes doivent renvoyer le même nombre de colonnes avec des types compatibles, et les noms de colonnes viennent de la première requête.",
        ],
      },
      {
        heading: "CTE récursives et choix du bon outil",
        body: [
          "Une CTE récursive parcourt des hiérarchies comme un organigramme ou un arbre de catégories. Elle a une requête d'ancrage qui sélectionne les lignes de départ et une partie récursive qui se joint à la CTE : `WITH RECURSIVE chain AS (SELECT id, manager_id, name FROM staff WHERE id = 42 UNION ALL SELECT s.id, s.manager_id, s.name FROM staff s JOIN chain c ON s.id = c.manager_id) SELECT * FROM chain;` liste un employé et chaque manager au-dessus de lui. La récursion s'arrête quand la partie récursive ne renvoie aucune ligne.",
          "Sous-requêtes, CTE et jointures peuvent souvent exprimer la même question. Préférez une jointure quand vous avez besoin de colonnes des deux tables, `EXISTS` quand vous avez seulement besoin de savoir si une correspondance existe, et une CTE quand nommer une étape intermédiaire rend la requête plus facile à lire. Vérifiez la performance avec `EXPLAIN` plutôt que de supposer qu'une forme est plus rapide.",
        ],
      },
    ],
    examples: [
      {
        title: "Sous-requête et CTE",
        code: "-- clients ayant dépensé plus que la moyenne\nWITH spend AS (\n  SELECT customer_id, SUM(total) AS spent\n  FROM orders GROUP BY customer_id\n)\nSELECT customer_id, spent\nFROM spend\nWHERE spent > (SELECT AVG(spent) FROM spend);",
        explanation: "Une CTE nomme un résultat intermédiaire afin que la requête se lise de haut en bas ; la sous-requête scalaire calcule la moyenne une fois pour la comparaison.",
      },
    ],
    cheatSheet: [
      ["Sous-requête", "Une requête imbriquée dans une autre ; alimente `WHERE`, `FROM` ou `SELECT`."],
      ["IN (SELECT ...)", "Garde les lignes correspondant à n'importe quelle valeur de la requête interne."],
      ["EXISTS", "Vrai si la sous-requête renvoie au moins une ligne."],
      ["Sous-requête corrélée", "Référence la requête externe ; réévaluée par ligne externe — puissante mais lente."],
      ["CTE (`WITH x AS (...)`)", "Résultat temporaire nommé ; découpe les requêtes complexes en étapes lisibles."],
      ["UNION / UNION ALL", "Empile les ensembles de résultats ; `ALL` garde les doublons et est plus rapide."],
      ["INTERSECT / EXCEPT", "Lignes dans les deux / lignes dans la première mais pas la seconde."],
      ["Règle des opérateurs d'ensemble", "Même nombre de colonnes et types compatibles ; noms de la première requête."],
      ["Sous-requête scalaire", "Une ligne, une colonne — utilisable partout où va une valeur."],
    ],
    further_reading: [
      { title: "PostgreSQL — Subqueries — sous-requêtes", url: "https://www.postgresql.org/docs/current/queries-subqueries.html" },
      { title: "PostgreSQL — Subquery expressions — expressions de sous-requête", url: "https://www.postgresql.org/docs/current/functions-subquery.html" },
      { title: "MySQL — Subqueries — sous-requêtes", url: "https://dev.mysql.com/doc/refman/8.4/en/subqueries.html" },
    ],
  },
  "sql-indexes-norm": {
    overview: [
      "Une requête qui revient en millisecondes sur mille lignes peut prendre des minutes sur dix millions. La différence est presque toujours l'indexation — et derrière l'indexation se tient la conception du schéma : la normalisation, la discipline de stocker chaque fait exactement une fois.",
      "Cette leçon couvre le fonctionnement des index et leur coût, les balayages complets de table, les formes normales jusqu'à la 3NF, pourquoi normaliser, quand dénormaliser délibérément, les index composites, et la lecture des plans d'exécution avec `EXPLAIN`.",
    ],
    learn: [
      {
        heading: "Index : l'analogie de l'index de livre, rendue réelle",
        body: [
          "Un index est une structure de données — habituellement un arbre B — qui laisse la base trouver des lignes par valeur de colonne sans balayer toute la table, exactement comme un index de livre vous laisse trouver un sujet sans lire chaque page. Le compromis est fondamental : les index rendent les lectures plus rapides mais les écritures plus lentes, parce que chaque `INSERT` et `UPDATE` doit maintenir chaque index, et ils consomment du stockage. Indexez les colonnes sur lesquelles vous filtrez et joignez ; n'indexez pas tout.",
          "Sans index utilisable, la base retombe sur un balayage complet de table — lire chaque ligne pour répondre à la requête. Sur de petites tables c'est très bien ; sur de grandes c'est la falaise de performance. Un index composite sur `(a, b)` sert les requêtes filtrant sur `a`, ou sur `a` et `b` ensemble (la règle du préfixe le plus à gauche) — mais pas les requêtes sur `b` seul. Quand une requête est lente, `EXPLAIN` (ou `EXPLAIN ANALYZE`) montre le plan d'exécution réel du planificateur : quels balayages, quelles jointures, quels index ont été utilisés, et à quel coût. C'est le premier outil vers lequel vous vous tournez, chaque fois.",
        ],
      },
      {
        heading: "Normalisation : un fait, un endroit",
        body: [
          "La normalisation est la discipline d'éliminer la redondance. La première forme normale exige des valeurs atomiques — pas de tableaux ni de groupes répétitifs entassés dans une seule cellule, une valeur par colonne par ligne. La troisième forme normale va plus loin, en supprimant les dépendances transitives : chaque attribut non-clé doit dépendre de la clé, de toute la clé, et de rien que la clé. Le gain est l'intégrité — un fait stocké à un endroit ne peut pas se contredire, et les mises à jour ne peuvent pas laisser de copies périmées derrière elles.",
          "Mais la normalisation optimise pour la justesse, pas pour la vitesse, et les requêtes de reporting qui joignent une douzaine de tables le paient. La dénormalisation délibérée — accepter une certaine redondance pour éviter les jointures — est une technique de performance légitime, courante en analytique. La règle : normalisez par défaut pour l'intégrité, dénormalisez par la mesure quand les lectures l'exigent. Ne dénormalisez jamais au jugé.",
        ],
      },
      {
        heading: "Index composites et quand dénormaliser",
        body: [
          "Un index sur plusieurs colonnes s'utilise depuis la gauche. Un index sur `(customer_id, created_at)` sert `WHERE customer_id = 42` et `WHERE customer_id = 42 AND created_at > '2026-01-01'`, mais pas `WHERE created_at > '2026-01-01'` seul. Mettez la colonne utilisée pour l'égalité en premier et la colonne d'intervalle en second. Un index qui contient chaque colonne dont une requête a besoin (un index couvrant) laisse la base répondre sans lire la table.",
          "La normalisation jusqu'à la troisième forme normale est le bon défaut pour les systèmes transactionnels. Les systèmes de reporting et d'analytique dénormalisent souvent exprès, par exemple un schéma en étoile avec une large table de faits et des tables de dimensions, ou un total de commande stocké, parce que les lectures dépassent largement les écritures. Dénormalisez délibérément, et gardez les copies cohérentes avec des déclencheurs, des tâches planifiées ou des vues matérialisées.",
        ],
      },
    ],
    examples: [
      {
        title: "Voir un index changer le plan",
        code: "EXPLAIN SELECT * FROM orders WHERE customer_id = 42;\n-- Seq Scan on orders  (cost=0.00..18334.00 rows=10)\nCREATE INDEX idx_orders_customer ON orders (customer_id);\nEXPLAIN SELECT * FROM orders WHERE customer_id = 42;\n-- Index Scan using idx_orders_customer on orders  (cost=0.42..12.60 rows=10)",
        explanation: "Sans index, la base lit chaque ligne ; avec lui, elle saute aux correspondances. Les index accélèrent les lectures mais ralentissent les écritures, alors ajoutez-les pour de vrais motifs de requête.",
      },
    ],
    cheatSheet: [
      ["Index", "Structure en arbre B accélérant les recherches sur les colonnes indexées — comme un index de livre."],
      ["Compromis des index", "Lectures plus rapides ; écritures plus lentes et plus de stockage."],
      ["Balayage complet de table", "Lire chaque ligne — la falaise de performance sur les grandes tables."],
      ["1NF", "Valeurs atomiques : une valeur par colonne par ligne, pas de groupes répétitifs."],
      ["3NF", "Pas de dépendances transitives : les attributs non-clé ne dépendent que de la clé."],
      ["Normaliser", "Éliminer la redondance ; un fait à un endroit ; prévient les anomalies de mise à jour."],
      ["Dénormaliser", "Accepter la redondance pour la vitesse de lecture — par la mesure, jamais au jugé."],
      ["Index composite (a, b)", "Sert les filtres sur `a` ou `a`+`b` ; pas `b` seul (préfixe le plus à gauche)."],
      ["EXPLAIN", "Montre le plan de requête — balayages, jointures, usage des index, coût. Premier outil de diagnostic."],
      ["Clé primaire contre clé étrangère", "La clé primaire identifie les lignes de sa table ; la clé étrangère référence la clé primaire d'une autre."],
    ],
    further_reading: [
      { title: "PostgreSQL — Indexes — index", url: "https://www.postgresql.org/docs/current/indexes.html" },
      { title: "PostgreSQL — Constraints — contraintes", url: "https://www.postgresql.org/docs/current/ddl-constraints.html" },
      { title: "Use The Index, Luke — utilisez l'index, Luke", url: "https://use-the-index-luke.com/" },
    ],
  },
  "sql-transactions-security": {
    overview: [
      "Les bases de données ne font pas que stocker des données — elles les garantissent. Les transactions rendent les changements en plusieurs étapes atomiques, les vues façonnent ce que différents utilisateurs peuvent voir, et une posture de sécurité disciplinée empêche les attaquants de transformer votre base en leur terrain de jeu.",
      "Cette leçon couvre les transactions et ACID, `COMMIT` et `ROLLBACK`, les vues, les fonctions de fenêtrage, l'injection SQL et ses défenses, les comptes au moindre privilège, les niveaux d'isolation, et le stockage des mots de passe.",
    ],
    learn: [
      {
        heading: "Transactions : tout ou rien",
        body: [
          "Une transaction regroupe des instructions en une seule unité : soit toutes valident, soit aucune. Transférer de l'argent — débiter un compte, créditer un autre — ne doit jamais se terminer à moitié, et les transactions sont le mécanisme qui le garantit. `BEGIN` en ouvre une, `COMMIT` rend ses changements permanents, `ROLLBACK` annule tout depuis la dernière validation.",
          "Les garanties ont un nom : ACID. Atomicité (tout ou rien), Cohérence (la base passe d'un état valide à un autre), Isolation (les transactions concurrentes ne se corrompent pas entre elles), Durabilité (les données validées survivent aux plantages). L'isolation mérite un regard de plus près : les transactions concurrentes peuvent produire des lectures sales, des lectures non répétables et des lectures fantômes à moins que le niveau d'isolation ne les empêche — une isolation plus élevée signifie moins d'anomalies mais moins de concurrence, un compromis que vous réglez délibérément.",
        ],
      },
      {
        heading: "Vues, fenêtres et posture de sécurité",
        body: [
          "Une vue est un `SELECT` enregistré que vous interrogez comme une table — habituellement elle ne stocke pas de données elle-même. Les vues simplifient les requêtes complexes et, crucialement, peuvent restreindre les colonnes que différents utilisateurs voient : l'équipe de reporting obtient la vue sans la colonne salaire. Les fonctions de fenêtrage comme `ROW_NUMBER() OVER (...)` calculent sur des lignes liées à la ligne courante sans les réduire, contrairement à `GROUP BY` — classement, totaux cumulés et moyennes mobiles sans perdre le détail.",
          "Puis l'adversaire. L'injection SQL — faire passer du SQL malveillant par une entrée non assainie — reste une vulnérabilité web majeure des décennies après avoir été comprise. La défense est non négociable : les requêtes paramétrées (instructions préparées), où le pilote envoie les données séparément du SQL afin que l'entrée ne puisse jamais devenir du code. Complétez-la avec des comptes de base au moindre privilège — un utilisateur de reporting qui ne peut que lire, un utilisateur applicatif qui ne peut pas `DROP` — afin qu'une compromission soit contenue. Et les mots de passe ne sont jamais stockés en texte : stockez un hachage salé avec bcrypt ou argon2, parce que toute brèche exposant des mots de passe réversibles a déjà perdu.",
        ],
      },
      {
        heading: "Niveaux d'isolation et prévention de l'injection SQL",
        body: [
          "Les niveaux d'isolation décident ce que les transactions concurrentes peuvent voir. Read committed, le défaut dans PostgreSQL et SQL Server, empêche les lectures sales mais permet à une ligne de changer entre deux lectures de la même transaction. Repeatable read empêche cela, et serializable fait se comporter les transactions concurrentes comme si elles s'exécutaient une à la fois, au coût de plus de conflits que l'application doit réessayer. Choisissez le niveau le plus faible qui garde vos données correctes.",
          "L'injection SQL arrive quand l'entrée utilisateur est concaténée dans le texte de la requête. Le correctif est les requêtes paramétrées dans chaque langage, par exemple `cursor.execute(\"SELECT * FROM users WHERE email = %s\", (email,))`, jamais le formatage de chaînes. Soutenez-le avec des comptes de base au moindre privilège pour chaque application, aucun compte administratif dans les chaînes de connexion applicatives, et la validation d'entrée comme seconde couche.",
        ],
      },
    ],
    examples: [
      {
        title: "Transfert atomique avec utilisateur au moindre privilège",
        code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;   -- les deux ou aucun\n\nCREATE ROLE app_rw LOGIN PASSWORD '...';\nGRANT SELECT, INSERT, UPDATE ON accounts TO app_rw;   -- pas de DROP, pas de DELETE",
        explanation: "La transaction rend le transfert atomique ; le compte applicatif n'obtient que les privilèges dont il a besoin, limitant les dégâts d'une injection SQL.",
      },
    ],
    cheatSheet: [
      ["Transaction", "Instructions réussissant ou échouant comme une unité : `BEGIN` … `COMMIT` / `ROLLBACK`."],
      ["ACID", "Atomicité, Cohérence, Isolation, Durabilité."],
      ["ROLLBACK", "Annule tous les changements non validés de la transaction courante."],
      ["Vue", "`SELECT` enregistré interrogé comme une table ; simplifie les requêtes, restreint les colonnes."],
      ["Fonction de fenêtrage", "Calcule sur des lignes liées SANS les réduire (contrairement à `GROUP BY`)."],
      ["Injection SQL", "SQL malveillant via une entrée non assainie — un risque OWASP majeur."],
      ["Requêtes paramétrées", "La défense principale : données envoyées séparément du SQL, jamais concaténées."],
      ["Moindre privilège", "N'accordez que les droits nécessaires ; limite le rayon d'impact d'une compromission."],
      ["Niveaux d'isolation", "Empêchent les lectures sales/non répétables/fantômes ; plus haut = plus sûr mais plus lent."],
      ["Stockage des mots de passe", "Hachage salé (bcrypt/argon2) — jamais en clair, jamais en encodage réversible."],
    ],
    further_reading: [
      { title: "PostgreSQL tutorial — Transactions", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html" },
      { title: "PostgreSQL — Transaction isolation — isolation des transactions", url: "https://www.postgresql.org/docs/current/transaction-iso.html" },
      { title: "PostgreSQL — GRANT", url: "https://www.postgresql.org/docs/current/sql-grant.html" },
    ],
  },
};
