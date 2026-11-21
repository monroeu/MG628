/* MG628 Week 11: "Try it in SQL" stage for each module.
   Adds a prepared-query workspace after "Watch the slides". Real PostgreSQL 17 (PGlite) runs in the
   student's browser with the dvdrental database; nothing is sent to a server and the lab engine is unchanged. */
(function () {
  'use strict';
  const META = { "actor" : [{"c" : "actor_id", "pk" : true, "fk" : null}, {"c" : "first_name", "pk" : false, "fk" : null}, {"c" : "last_name", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "address" : [{"c" : "address_id", "pk" : true, "fk" : null}, {"c" : "address", "pk" : false, "fk" : null}, {"c" : "address2", "pk" : false, "fk" : null}, {"c" : "district", "pk" : false, "fk" : null}, {"c" : "city_id", "pk" : false, "fk" : "city"}, {"c" : "postal_code", "pk" : false, "fk" : null}, {"c" : "phone", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "category" : [{"c" : "category_id", "pk" : true, "fk" : null}, {"c" : "name", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "city" : [{"c" : "city_id", "pk" : true, "fk" : null}, {"c" : "city", "pk" : false, "fk" : null}, {"c" : "country_id", "pk" : false, "fk" : "country"}, {"c" : "last_update", "pk" : false, "fk" : null}], "country" : [{"c" : "country_id", "pk" : true, "fk" : null}, {"c" : "country", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "customer" : [{"c" : "customer_id", "pk" : true, "fk" : null}, {"c" : "store_id", "pk" : false, "fk" : null}, {"c" : "first_name", "pk" : false, "fk" : null}, {"c" : "last_name", "pk" : false, "fk" : null}, {"c" : "email", "pk" : false, "fk" : null}, {"c" : "address_id", "pk" : false, "fk" : "address"}, {"c" : "activebool", "pk" : false, "fk" : null}, {"c" : "create_date", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}, {"c" : "active", "pk" : false, "fk" : null}], "film" : [{"c" : "film_id", "pk" : true, "fk" : null}, {"c" : "title", "pk" : false, "fk" : null}, {"c" : "description", "pk" : false, "fk" : null}, {"c" : "release_year", "pk" : false, "fk" : null}, {"c" : "language_id", "pk" : false, "fk" : "language"}, {"c" : "rental_duration", "pk" : false, "fk" : null}, {"c" : "rental_rate", "pk" : false, "fk" : null}, {"c" : "length", "pk" : false, "fk" : null}, {"c" : "replacement_cost", "pk" : false, "fk" : null}, {"c" : "rating", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}, {"c" : "special_features", "pk" : false, "fk" : null}, {"c" : "fulltext", "pk" : false, "fk" : null}], "film_actor" : [{"c" : "actor_id", "pk" : true, "fk" : "actor"}, {"c" : "film_id", "pk" : true, "fk" : "film"}, {"c" : "last_update", "pk" : false, "fk" : null}], "film_category" : [{"c" : "film_id", "pk" : true, "fk" : "film"}, {"c" : "category_id", "pk" : true, "fk" : "category"}, {"c" : "last_update", "pk" : false, "fk" : null}], "inventory" : [{"c" : "inventory_id", "pk" : true, "fk" : null}, {"c" : "film_id", "pk" : false, "fk" : "film"}, {"c" : "store_id", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "language" : [{"c" : "language_id", "pk" : true, "fk" : null}, {"c" : "name", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}], "payment" : [{"c" : "payment_id", "pk" : true, "fk" : null}, {"c" : "customer_id", "pk" : false, "fk" : "customer"}, {"c" : "staff_id", "pk" : false, "fk" : "staff"}, {"c" : "rental_id", "pk" : false, "fk" : "rental"}, {"c" : "amount", "pk" : false, "fk" : null}, {"c" : "payment_date", "pk" : false, "fk" : null}], "rental" : [{"c" : "rental_id", "pk" : true, "fk" : null}, {"c" : "rental_date", "pk" : false, "fk" : null}, {"c" : "inventory_id", "pk" : false, "fk" : "inventory"}, {"c" : "customer_id", "pk" : false, "fk" : "customer"}, {"c" : "return_date", "pk" : false, "fk" : null}, {"c" : "staff_id", "pk" : false, "fk" : "staff"}, {"c" : "last_update", "pk" : false, "fk" : null}], "staff" : [{"c" : "staff_id", "pk" : true, "fk" : null}, {"c" : "first_name", "pk" : false, "fk" : null}, {"c" : "last_name", "pk" : false, "fk" : null}, {"c" : "address_id", "pk" : false, "fk" : "address"}, {"c" : "email", "pk" : false, "fk" : null}, {"c" : "store_id", "pk" : false, "fk" : null}, {"c" : "active", "pk" : false, "fk" : null}, {"c" : "username", "pk" : false, "fk" : null}, {"c" : "password", "pk" : false, "fk" : null}, {"c" : "last_update", "pk" : false, "fk" : null}, {"c" : "picture", "pk" : false, "fk" : null}], "store" : [{"c" : "store_id", "pk" : true, "fk" : null}, {"c" : "manager_staff_id", "pk" : false, "fk" : "staff"}, {"c" : "address_id", "pk" : false, "fk" : "address"}, {"c" : "last_update", "pk" : false, "fk" : null}] };
  const EX = {"m1": [{"title": "Your first query", "concept": ["Each slide explains one SQL idea, says why managers use it, and gives you a ready-made query.", "Click <b>Copy</b>, paste the query into the workspace (Ctrl + V), and press <b>Run</b>. Or click <b>Paste it for me</b>.", "Then change it. The keyword buttons under the editor add SQL words at your cursor."], "why": "Running a working query first, then changing one thing at a time, is the fastest way to learn what each piece does.", "q": "SELECT first_name, last_name, email\nFROM customer\nLIMIT 10;", "tips": ["Change <code>LIMIT 10</code> to <code>LIMIT 3</code> and run again.", "Remove <code>email,</code> and see the column disappear."], "keys": ["SELECT", "FROM", "LIMIT"], "expect": 10}, {"title": "Meet the DVD Rental database", "concept": ["A relational database stores data in <b>tables</b>. Each <b>row</b> is one record; each <b>column</b> is one attribute.", "A <b>primary key</b> (PK) identifies each row. A <b>foreign key</b> (FK) holds another table's key, linking the tables.", "Our store has 15 tables in four groups: films, stock, transactions, and people and places."], "why": "Before asking a question, a manager needs to know where the answer lives. Open <b>Tables</b> in the workspace to see every table, its columns, and its keys.", "q": "SELECT *\nFROM film\nLIMIT 5;", "tips": ["Swap <code>film</code> for <code>customer</code>, <code>rental</code>, or <code>payment</code>.", "Table names are lower case and singular: <code>film</code>, not <code>Films</code>."], "keys": ["SELECT", "*", "FROM", "LIMIT"], "expect": 5}, {"title": "Follow a foreign key by hand", "concept": ["Each rental row stores ID numbers, not names.", "Look up the customer_id in the customer table to see who rented it."], "why": "This is exactly what a JOIN automates in Module 5: matching a foreign key to a primary key.", "q": "SELECT rental_id, customer_id, inventory_id\nFROM rental\nORDER BY rental_id\nLIMIT 3;\n\nSELECT first_name, last_name\nFROM customer\nWHERE customer_id = 130;", "tips": ["Change 130 to 459, the customer on rental 2.", "Look up inventory 367 with <code>SELECT film_id FROM inventory WHERE inventory_id = 367;</code>"], "keys": ["SELECT", "FROM", "WHERE", "ORDER BY", "LIMIT"], "expect": "3 rows, then 1 row (Charlotte Hunter)"}], "m2": [{"title": "SELECT * : see everything", "concept": ["<code>SELECT *</code> returns every column of a table. The star means “all columns”.", "It's the quickest way to explore a table you've never seen.", "On big tables, add <code>LIMIT</code> so you don't pull 16,044 rows just to look at a few."], "why": "Assignment 1B, Question 5 asks for exactly this: SELECT * from the table you chose, with a screenshot.", "q": "SELECT *\nFROM store;", "tips": ["Try <code>SELECT * FROM staff;</code>", "Try <code>SELECT * FROM rental LIMIT 5;</code>"], "keys": ["SELECT", "*", "FROM", "LIMIT"], "expect": 2}, {"title": "Choosing columns", "concept": ["List the columns you want after <code>SELECT</code>, separated by commas. They come back in that order.", "<code>AS</code> renames a column in the output only; the table itself doesn't change."], "why": "Reports need the right columns, not all of them. An email campaign needs names and emails, not address IDs.", "q": "SELECT first_name, last_name, email AS contact\nFROM customer;", "tips": ["Add <code>active</code> to the column list.", "Rename <code>last_name</code> with <code>AS surname</code>."], "keys": ["SELECT", "AS", "FROM"], "expect": 599}, {"title": "DISTINCT: remove the repeats", "concept": ["<code>DISTINCT</code> returns each different value once.", "<code>COUNT(DISTINCT column)</code> counts how many different values exist."], "why": "“What prices do we charge?” “Which ratings do we carry?” DISTINCT shows the full menu of values in a column. That's Assignment 1B, Question 7.", "q": "SELECT DISTINCT rental_rate\nFROM film\nORDER BY rental_rate;", "tips": ["Remove <code>DISTINCT</code>: 1,000 rows come back instead.", "Try <code>SELECT COUNT(DISTINCT first_name) FROM actor;</code>"], "keys": ["SELECT", "DISTINCT", "FROM", "ORDER BY"], "expect": 3}], "m3": [{"title": "WHERE: keep matching rows", "concept": ["<code>WHERE</code> tests every row and keeps only the ones where the test is true.", "Comparisons: <code>=  &lt;&gt;  &lt;  &gt;  &lt;=  &gt;=</code>", "Text and dates go in single quotes (<code>'PG'</code>). Numbers don't (<code>0.99</code>)."], "why": "Almost every business question has a filter: this region, this quarter, this kind of customer. WHERE is how you say it.", "q": "SELECT title, length, rating\nFROM film\nWHERE length > 180;", "tips": ["Change it to <code>WHERE rating = 'G'</code>.", "Try <code>WHERE rental_rate = 0.99</code>."], "keys": ["WHERE", "=", "<>", ">", "<"], "expect": 39}, {"title": "AND, OR, and parentheses", "concept": ["<code>AND</code>: both conditions must be true, so results get smaller. <code>OR</code>: either one, so results get bigger.", "SQL does AND before OR. Mixing them without parentheses can quietly give the wrong answer."], "why": "A parent wants something rated G and under an hour. Getting AND/OR right is the difference between 21 films and 253.", "q": "SELECT title, rating, rental_rate, length\nFROM film\nWHERE rating = 'PG-13'\n  AND (rental_rate = 0.99 OR length < 60);", "tips": ["Delete the parentheses and run it again: 156 rows, many of them not PG-13.", "Try <code>WHERE rating = 'G' AND length &lt; 60</code> (21), then change AND to OR (253)."], "keys": ["AND", "OR", "( )", "NOT"], "expect": 81}, {"title": "IN, BETWEEN, and LIKE", "concept": ["<code>IN ('G','PG')</code> matches any value in a list.", "<code>BETWEEN 90 AND 120</code> is a range that includes both ends.", "<code>LIKE 'S%'</code> matches a pattern; <code>%</code> means any characters. <code>ILIKE</code> ignores upper and lower case."], "why": "Lists of product codes, price bands, and partial names come up constantly. These shortcuts keep filters short and readable.", "q": "SELECT title, rating, length\nFROM film\nWHERE rating IN ('G', 'PG')\n  AND length BETWEEN 90 AND 120\nORDER BY length;", "tips": ["Try <code>SELECT first_name, last_name FROM customer WHERE last_name LIKE 'S%';</code> (54 rows).", "Try <code>SELECT title FROM film WHERE title ILIKE '%love%';</code> then change ILIKE to LIKE."], "keys": ["IN ( )", "BETWEEN … AND", "LIKE '%…%'", "ILIKE"], "expect": 89}, {"title": "NULL: the missing value", "concept": ["NULL means no value was recorded. It isn't zero and it isn't blank.", "<code>= NULL</code> never matches anything. Use <code>IS NULL</code> or <code>IS NOT NULL</code>."], "why": "In rental, a NULL return_date means the disc hasn't come back. In a hospital, a NULL discharge_date means the patient is still in a bed. These are the lists operations managers act on.", "q": "SELECT rental_id, rental_date, customer_id\nFROM rental\nWHERE return_date IS NULL;", "tips": ["Change <code>IS NULL</code> to <code>= NULL</code>: zero rows, with no error.", "Try <code>IS NOT NULL</code>."], "keys": ["IS NULL", "IS NOT NULL"], "expect": 183}, {"title": "Filtering by date", "concept": ["Dates compare like numbers: earlier is smaller.", "For a whole month, use <code>&gt;=</code> the first day <code>AND &lt;</code> the first day of the next month.", "<code>&lt;= '2007-04-30'</code> stops at midnight and misses the rest of April 30."], "why": "This month, last quarter, year to date: managers live in time periods. This pattern is the safe way to write any of them.", "q": "SELECT COUNT(*) AS april_payments\nFROM payment\nWHERE payment_date >= '2007-04-01'\n  AND payment_date <  '2007-05-01';", "tips": ["Change the dates to March 2007.", "Replace <code>COUNT(*)</code> with <code>SUM(amount)</code> to get April revenue."], "keys": [">=", "<", "AND"], "expect": 1}], "m4": [{"title": "COUNT: how many?", "concept": ["<code>COUNT(*)</code> counts rows. Add <code>WHERE</code> to count only the rows you care about.", "<code>COUNT(column)</code> skips rows where that column is NULL."], "why": "“How many?” is the most-asked question in business: customers, orders, open tickets, readmissions. Assignment 2A starts here.", "q": "SELECT COUNT(*) AS active_customers\nFROM customer\nWHERE active = 1;", "tips": ["Remove the WHERE line: 599.", "Try <code>SELECT COUNT(*), COUNT(return_date) FROM rental;</code>. The gap is the discs still out."], "keys": ["COUNT(*)", "WHERE", "AS"], "expect": 1}, {"title": "SUM, AVG, MIN, MAX", "concept": ["<code>SUM</code> adds up, <code>AVG</code> gives the mean, <code>MIN</code> and <code>MAX</code> give the range.", "<code>ROUND(x, 2)</code> tidies decimals for a report."], "why": "One query, one row, five numbers: a complete revenue snapshot of the kind that heads every finance dashboard.", "q": "SELECT SUM(amount)            AS revenue,\n       ROUND(AVG(amount), 2) AS avg_payment,\n       MIN(amount)           AS smallest,\n       MAX(amount)           AS largest,\n       COUNT(*)              AS payments\nFROM payment;", "tips": ["Add <code>WHERE staff_id = 1</code> to see one staff member's numbers.", "Try the same on <code>film</code> with <code>length</code>."], "keys": ["SUM( )", "AVG( )", "MIN( )", "MAX( )", "ROUND( , 2)"], "expect": 1}, {"title": "ORDER BY and LIMIT: top N", "concept": ["<code>ORDER BY</code> sorts; <code>ASC</code> (the default) is smallest first, <code>DESC</code> is largest first.", "<code>LIMIT n</code> keeps the first n rows after sorting.", "Ties: 53 films share the top price, so add a second sort column to make the list predictable."], "why": "Top-five lists drive attention and budgets. Knowing whether there are ties, and how they break, keeps the list honest.", "q": "SELECT title, replacement_cost\nFROM film\nORDER BY replacement_cost DESC, title\nLIMIT 5;", "tips": ["Remove <code>DESC</code> to see the cheapest films instead.", "Change the tie-breaker to <code>length DESC</code>."], "keys": ["ORDER BY", "DESC", "ASC", "LIMIT"], "expect": 5}, {"title": "GROUP BY: one row per group", "concept": ["<code>GROUP BY</code> collects rows that share a value into one group; COUNT, SUM, or AVG then run once per group.", "Rule: every column in SELECT must be in GROUP BY or inside COUNT, SUM, AVG, MIN, or MAX."], "why": "Totals by store, region, product, or ward are the core of management reporting. Store 1 serves 326 customers and store 2 serves 273: a staffing question in one query.", "q": "SELECT store_id, COUNT(*) AS customers\nFROM customer\nGROUP BY store_id\nORDER BY store_id;", "tips": ["Add <code>first_name,</code> after <code>store_id,</code> and read the error message.", "Try <code>GROUP BY rental_duration</code> on the <code>film</code> table."], "keys": ["GROUP BY", "COUNT(*)", "ORDER BY"], "expect": 2}, {"title": "HAVING: filter the groups", "concept": ["<code>WHERE</code> filters rows before grouping. <code>HAVING</code> filters groups after grouping.", "If the condition mentions COUNT, SUM, or AVG, it belongs in HAVING."], "why": "“Which units average a wait over 30 minutes?” “Which regions sold more than $1M?” Those are HAVING questions.", "q": "SELECT rental_duration, COUNT(*) AS films\nFROM film\nGROUP BY rental_duration\nHAVING COUNT(*) > 200\nORDER BY films DESC;", "tips": ["Change 200 to 190.", "Move the condition into a WHERE clause and read the error."], "keys": ["GROUP BY", "HAVING", "COUNT(*)", ">"], "expect": 3}], "m5": [{"title": "INNER JOIN: combine two tables", "concept": ["Tables store IDs, not names. <code>JOIN … ON</code> matches a foreign key to a primary key.", "Short aliases (<code>c</code>, <code>a</code>) save typing: <code>c.first_name</code>.", "INNER JOIN keeps only rows with a match on both sides."], "why": "Real questions span tables: who rented it, what film, which city. JOIN is how one question reaches across the whole database.", "q": "SELECT c.first_name, c.last_name, a.address, a.district\nFROM customer c\nJOIN address a ON a.address_id = c.address_id\nLIMIT 10;", "tips": ["Add <code>JOIN city ci ON ci.city_id = a.city_id</code> and select <code>ci.city</code>.", "Select <code>address_id</code> with no prefix and read the error: both tables have that column."], "keys": ["JOIN … ON", "AS", "."], "expect": 10}, {"title": "Chaining joins", "concept": ["Each JOIN adds one table and one ON condition. Follow the keys like a path: customer → address → city → country.", "GROUP BY and ORDER BY work on the joined result."], "why": "Where do our customers live? No single table can answer that. Four joined tables can.", "q": "SELECT co.country, COUNT(*) AS customers\nFROM customer c\nJOIN address a  ON a.address_id  = c.address_id\nJOIN city ci    ON ci.city_id     = a.city_id\nJOIN country co ON co.country_id  = ci.country_id\nGROUP BY co.country\nORDER BY customers DESC\nLIMIT 3;", "tips": ["Change <code>LIMIT 3</code> to <code>LIMIT 10</code>.", "Add <code>WHERE c.active = 1</code> before GROUP BY."], "keys": ["JOIN … ON", "GROUP BY", "ORDER BY", "DESC"], "expect": 3}, {"title": "LEFT JOIN: keep the zeros", "concept": ["<code>LEFT JOIN</code> keeps every row from the left table. Missing matches become NULL.", "INNER JOIN would silently drop the rows with no match."], "why": "Zeros matter: products with no sales, clinics with no visits, languages with no films. LEFT JOIN shows them.", "q": "SELECT l.name AS language, COUNT(f.film_id) AS films\nFROM language l\nLEFT JOIN film f ON f.language_id = l.language_id\nGROUP BY l.name\nORDER BY films DESC;", "tips": ["Change <code>LEFT JOIN</code> to <code>JOIN</code>: five languages vanish.", "<code>RIGHT JOIN</code> is the same idea with the tables swapped."], "keys": ["LEFT JOIN", "RIGHT JOIN", "COUNT( )"], "expect": 6}, {"title": "Finding what's missing", "concept": ["LEFT JOIN, then keep rows where the right side <code>IS NULL</code>: left rows with no match at all."], "why": "42 titles are in the catalog but on no shelf. Stock them or delist them? The same pattern finds customers with no orders or products never sold.", "q": "SELECT f.title\nFROM film f\nLEFT JOIN inventory i ON i.film_id = f.film_id\nWHERE i.inventory_id IS NULL\nORDER BY f.title;", "tips": ["Replace <code>f.title</code> with <code>COUNT(*)</code> and remove ORDER BY.", "Find customers with no rentals: LEFT JOIN rental to customer."], "keys": ["LEFT JOIN", "IS NULL", "ORDER BY"], "expect": 42}], "m6": [{"title": "Extract a list for Excel", "concept": ["Query exactly the rows and columns a colleague needs.", "Then click <b>Copy results</b> and paste into Excel: that's an export."], "why": "Marketing wants the active customers' contact list for a campaign. This is the everyday extraction task.", "q": "SELECT first_name, last_name, email\nFROM customer\nWHERE active = 1\nORDER BY last_name, first_name;", "tips": ["Click Copy results, open Excel, and paste.", "Add <code>store_id</code> to the column list so the list can be split by store."], "keys": ["SELECT", "FROM", "WHERE", "ORDER BY"], "expect": 584}, {"title": "Practice: Assignments 1B and 2A", "concept": ["Read the prompt, then find the clause: “how many” → <code>COUNT</code>; “top 5” → <code>ORDER BY … LIMIT</code>; “per category” → <code>GROUP BY</code>; data in two tables → <code>JOIN</code>.", "Sketch the key path first, e.g. rental → inventory → film.", "Screenshot the query and the result together for your submission."], "why": "Then write the so-what: <b>finding</b> (the number in plain words), <b>meaning</b> (why it matters), <b>action</b> (what you'd do next).", "q": "-- Start from a pattern and adapt it:\nSELECT column, COUNT(*) AS n\nFROM table_name\nGROUP BY column\nORDER BY n DESC\nLIMIT 5;", "tips": ["The workspace below starts empty: write your own query.", "Use the keyword buttons and the Tables list."], "keys": ["SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "LIMIT", "JOIN … ON"], "expect": null}]};
  const BASE = new URL('sql/', document.currentScript.src);
  const KW = ["SELECT","*","DISTINCT","AS","FROM","WHERE","AND","OR","NOT","( )","=","<>",">","<",">=","<=","IN ( )","BETWEEN … AND","LIKE '%…%'","ILIKE","IS NULL","IS NOT NULL","COUNT(*)","COUNT( )","SUM( )","AVG( )","MIN( )","MAX( )","ROUND( , 2)","GROUP BY","HAVING","ORDER BY","ASC","DESC","LIMIT","JOIN … ON","LEFT JOIN","RIGHT JOIN",".",";"];
  const INS = {"( )":["(",")"],"IN ( )":["IN (",")"],"BETWEEN … AND":["BETWEEN "," AND "],"LIKE '%…%'":["LIKE '%","%'"],"COUNT( )":["COUNT(",")"],"SUM( )":["SUM(",")"],"AVG( )":["AVG(",")"],"MIN( )":["MIN(",")"],"MAX( )":["MAX(",")"],"ROUND( , 2)":["ROUND(",", 2)"],"JOIN … ON":["JOIN "," ON "]};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const LS = 'mg628-w11-sql';
  let store = {}; try { store = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) {}
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) {} };

  /* ---------- styles ---------- */
  const css = `
ol.stepper a b.sq{width:auto;padding:0 7px;border-radius:12px;font-size:.72rem}
#st-sql .sqtabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}
#st-sql .sqtabs button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:7px 14px;font:600 .86rem var(--sans);cursor:pointer;min-height:38px}
#st-sql .sqtabs button[aria-pressed=true]{background:var(--deep);border-color:var(--deep);color:var(--onteal)}
#st-sql .sqgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:18px;align-items:start}
#st-sql .sqcon ul{margin:0 0 12px;padding-left:20px}#st-sql .sqcon li{margin:0 0 6px}
#st-sql .sqwhy{background:var(--sunk);border-radius:8px;padding:10px 14px;font-size:.93rem}
#st-sql .sqwhy b{display:block;margin-bottom:2px}
#st-sql .sqprep{border:1px solid var(--line);border-radius:10px;overflow:hidden}
#st-sql .sqprep .hd{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--deep);color:var(--onteal);font-weight:700;font-size:.88rem}
#st-sql .sqprep .hd button{border:1px solid currentColor;background:transparent;color:inherit;border-radius:7px;padding:5px 12px;font:600 .84rem var(--sans);cursor:pointer;min-height:34px}
#st-sql .sqprep .hd button.go{background:var(--amber);border-color:var(--amber);color:#1B2733}
#st-sql pre.sqq{margin:0;padding:12px 14px;background:#14202A;color:#E4ECF0;font:14px/1.6 ui-monospace,Consolas,"Courier New",monospace;overflow-x:auto;white-space:pre}
#st-sql pre.sqq .w{color:#F0B65C;font-weight:700}#st-sql pre.sqq .s{color:#8FD6A8}#st-sql pre.sqq .c{color:#93A3AE;font-style:italic}#st-sql pre.sqq .num{color:#9FD3FF}
#st-sql .sqexp{font-size:.86rem;color:var(--muted);padding:7px 12px;border-top:1px solid var(--line)}
#st-sql .sqtips{font-size:.92rem;margin-top:10px}#st-sql .sqtips ol{margin:4px 0 0;padding-left:20px}
#st-sql code{font:.9em ui-monospace,Consolas,monospace;background:var(--sunk);border-radius:4px;padding:0 4px;overflow-wrap:anywhere}
#st-sql .sqws{margin-top:18px;border:1px solid var(--ink);border-radius:10px;overflow:hidden;background:var(--surface)}
#st-sql .sqws textarea{display:block;width:100%;min-height:150px;resize:vertical;border:0;padding:12px 14px;font:16px/1.6 ui-monospace,Consolas,monospace;background:transparent;color:var(--ink)}
#st-sql .sqws textarea:focus{outline:2px solid var(--teal);outline-offset:-2px}
#st-sql .sqkw{display:flex;flex-wrap:wrap;gap:5px;padding:8px 10px;border-top:1px solid var(--line);background:var(--sunk)}
#st-sql .sqkw span{font-size:.8rem;color:var(--muted);align-self:center;margin-right:4px}
#st-sql .sqkw button{font:12.5px ui-monospace,Consolas,monospace;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:5px;padding:3px 8px;cursor:pointer;min-height:32px}
#st-sql .sqkw button.hot{border:2px solid var(--deep);background:var(--amber);color:#1B2733;font-weight:700}
#st-sql .sqbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 10px;border-top:1px solid var(--line)}
#st-sql .sqbar .hint{margin-left:auto;font-size:.8rem;color:var(--muted)}
#st-sql .sqstatus{font-size:.82rem;font-weight:600;border-radius:999px;padding:3px 10px;background:var(--sunk);color:var(--muted)}
#st-sql .sqstatus.ok{background:var(--goodbg);color:var(--good)}#st-sql .sqstatus.bad{background:var(--badbg);color:var(--coral)}
#st-sql .sqtables{border-top:1px solid var(--line);padding:10px;max-height:300px;overflow:auto;background:var(--sunk);columns:3 220px;column-gap:16px}
#st-sql .sqtables details{break-inside:avoid;margin:0 0 4px}#st-sql .sqtables summary{cursor:pointer;font-weight:600;font-size:.9rem;padding:3px 0}
#st-sql .sqtables ul{list-style:none;margin:2px 0 6px;padding:0 0 0 10px;font:12.5px ui-monospace,Consolas,monospace}
#st-sql .k{font:700 10px var(--sans);padding:0 4px;border-radius:3px;background:var(--ink);color:var(--surface);margin-right:4px}#st-sql .k.f{background:transparent;color:var(--ink);border:1px solid var(--ink)}
#st-sql .sqout{margin-top:12px}
#st-sql .sqmeta{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:.86rem;color:var(--muted);margin-bottom:6px}#st-sql .sqmeta b{color:var(--ink)}
#st-sql .sqscroll{overflow:auto;max-height:420px;border:1px solid var(--line);border-radius:8px}
#st-sql table.sqgridt{border-collapse:collapse;font-size:13.5px;width:max-content;min-width:100%}
#st-sql .sqgridt th{position:sticky;top:0;background:var(--sunk);text-align:left;padding:6px 10px;border-bottom:1px solid var(--line);white-space:nowrap;font-family:ui-monospace,Consolas,monospace}
#st-sql .sqgridt td{padding:4px 10px;border-bottom:1px solid var(--line);white-space:nowrap;max-width:380px;overflow:hidden;text-overflow:ellipsis;font-family:ui-monospace,Consolas,monospace}
#st-sql .sqgridt td.n{text-align:right}#st-sql .sqgridt td.nul{color:var(--muted);font-style:italic}#st-sql .sqgridt .rn{color:var(--muted);text-align:right}
#st-sql .sqmsg{border-left:4px solid var(--good);background:var(--goodbg);padding:10px 14px;border-radius:0 8px 8px 0;font-size:.93rem}
#st-sql .sqmsg.e{border-color:var(--coral);background:var(--badbg)}
#st-sql .sqempty{color:var(--muted);padding:20px;text-align:center;border:1px dashed var(--line);border-radius:8px;font-size:.92rem}
@media (max-width:860px){#st-sql .sqgrid{grid-template-columns:minmax(0,1fr)}#st-sql .sqbar .hint{display:none}}`;
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

  /* ---------- database (loaded once, in the background) ---------- */
  let db = null, ready = false, failed = '';
  const listeners = new Set();
  const announce = () => listeners.forEach(f => f());
  const dbReady = (async () => {
    try {
      const [mod, sql] = await Promise.all([
        import(new URL('pglite/index.js', BASE).href),
        fetch(new URL('dvdrental.sql', BASE)).then(r => { if (!r.ok) throw new Error('dvdrental ' + r.status); return r.text(); })]);
      const raw = v => v;
      db = new mod.PGlite({ parsers: { 1082: raw, 1083: raw, 1114: raw, 1184: raw, 1186: raw } });
      await db.waitReady; await db.exec(sql); await db.exec('SET search_path TO public; SET datestyle TO ISO;');
      ready = true;
    } catch (e) { failed = e.message || String(e); console.error(e); }
    announce();
  })();

  /* ---------- helpers ---------- */
  const HW = /\b(SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|IN|BETWEEN|LIKE|ILIKE|IS|NULL|AS|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|JOIN|LEFT|RIGHT|INNER|ON|COUNT|SUM|AVG|MIN|MAX|ROUND)\b/g;
  const hl = q => q.split('\n').map(line => {
    const ci = line.indexOf('--'); const code = ci >= 0 ? line.slice(0, ci) : line, com = ci >= 0 ? line.slice(ci) : '';
    return code.split(/('(?:[^']|'')*')/).map((p, i) => i % 2 ? `<span class="s">${esc(p)}</span>` : esc(p).replace(HW, '<span class="w">$1</span>').replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="num">$1</span>')).join('') + (com ? `<span class="c">${esc(com)}</span>` : '');
  }).join('\n');
  const fmt = v => v == null ? null : Array.isArray(v) ? '{' + v.join(',') + '}' : (typeof v === 'object' ? JSON.stringify(v) : String(v).trimEnd());
  const isNum = v => typeof v === 'number' || typeof v === 'bigint' || (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v));
  function hint(m) {
    m = m.toLowerCase();
    if (m.includes('relation') && m.includes('does not exist')) return 'Check the table name under Tables (lower case, singular: film, not films). In the practice pattern, replace table_name with a real table.';
    if (m.includes('column') && m.includes('does not exist')) return 'Check the column name under Tables. Text values need single quotes: \'PG\', not "PG".';
    if (m.includes('must appear in the group by')) return 'Every column in SELECT must be in GROUP BY or inside COUNT, SUM, AVG, MIN or MAX.';
    if (m.includes('aggregate functions are not allowed in where')) return 'Conditions on COUNT, SUM or AVG go in HAVING, after GROUP BY.';
    if (m.includes('ambiguous')) return 'Two joined tables share this column: put the alias in front, e.g. c.address_id.';
    if (m.includes('syntax error')) return 'Look just before the word in the error: a missing comma or quote, or clauses out of order (SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT).';
    if (m.includes('invalid input value for enum')) return 'rating only takes G, PG, PG-13, R or NC-17, in single quotes.';
    return '';
  }
  const tablesHTML = Object.keys(META).map(t => `<details><summary>${t} <small style="color:var(--muted)">${META[t].length}</small></summary><ul>${META[t].map(c => `<li>${c.pk ? '<span class="k">PK</span>' : ''}${c.fk ? '<span class="k f">FK</span>' : ''}${c.c}${c.fk ? ` <span style="color:var(--muted)">→ ${c.fk}</span>` : ''}</li>`).join('')}</ul></details>`).join('');

  /* ---------- the stage ---------- */
  function stage(mid) {
    const list = EX[mid]; if (!list) return null;
    const sec = document.createElement('section'); sec.className = 'stage'; sec.id = 'st-sql';
    sec.innerHTML = `<h2><span class="n">SQL</span>Try it in SQL<span class="meta"><span class="sqstatus" data-st>Loading the database…</span></span></h2>
      <p class="lede">Run the queries from the slides on the real DVD Rental database, right here. Copy a prepared query into the workspace (or click <b>Paste it for me</b>), run it, then change it. Nothing you do here is graded or can break the data.</p>
      <div class="sqtabs" role="group" aria-label="Exercises">${list.map((e, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}">${i + 1}. ${esc(e.title)}</button>`).join('')}</div>
      <div data-ex></div>
      <div class="sqws">
        <label class="sr" style="position:absolute;left:-9999px" for="sq-${mid}">SQL workspace</label>
        <textarea id="sq-${mid}" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Paste or type a query here…"></textarea>
        <div class="sqkw" data-kw></div>
        <div class="sqbar"><button type="button" class="btn primary" data-run disabled>Run ▶</button><button type="button" class="btn" data-tbl aria-expanded="false">Tables</button><button type="button" class="btn" data-clr>Clear</button><button type="button" class="btn" data-copy>Copy results</button><span class="hint">Ctrl + Enter runs · select text to run just that part</span></div>
        <div class="sqtables" data-tables hidden>${tablesHTML}</div>
      </div>
      <div class="sqout" data-out aria-live="polite"><div class="sqempty">Results appear here.</div></div>`;
    const $ = s => sec.querySelector(s);
    const ta = $('textarea'), out = $('[data-out]'), runB = $('[data-run]'), st = $('[data-st]');
    let cur = 0, last = null;
    const key = i => mid + ':' + i;
    function status() {
      if (failed) { st.textContent = 'Database did not start'; st.className = 'sqstatus bad'; out.innerHTML = `<div class="sqmsg e"><b>The database did not start.</b> ${esc(failed)}. Try a current Chrome, Edge or Firefox, then refresh.</div>`; }
      else if (ready) { st.textContent = 'Ready · dvdrental'; st.className = 'sqstatus ok'; runB.disabled = false; }
    }
    listeners.add(status); status();
    function showEx(i) {
      cur = i; const e = list[i];
      sec.querySelectorAll('.sqtabs button').forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      const practice = e.q.includes('table_name');
      $('[data-ex]').innerHTML = `<div class="sqgrid"><div class="sqcon"><ul>${e.concept.map(c => `<li>${c}</li>`).join('')}</ul><div class="sqwhy"><b>Why managers use it</b>${e.why}</div></div>
        <div><div class="sqprep"><div class="hd"><span>${practice ? 'Pattern to adapt' : 'Prepared query'}</span><span style="display:flex;gap:6px"><button type="button" data-cp>Copy</button><button type="button" class="go" data-pp>Paste it for me</button></span></div>
        <pre class="sqq">${hl(e.q)}</pre><div class="sqexp">${practice ? 'Replace <b>column</b> and <b>table_name</b> with real names from Tables.' : typeof e.expect === 'number' ? `You should see <b>${e.expect.toLocaleString()} row${e.expect === 1 ? '' : 's'}</b>.` : `You should see <b>${esc(e.expect)}</b>.`}</div></div>
        <div class="sqtips"><b>Then try</b><ol>${e.tips.map(t => `<li>${t}</li>`).join('')}</ol></div></div></div>`;
      const hot = new Set(e.keys), order = [...e.keys.filter(k => KW.includes(k)), ...KW.filter(k => !hot.has(k))];
      $('[data-kw]').innerHTML = '<span>Keywords</span>' + order.map(k => `<button type="button" class="${hot.has(k) ? 'hot' : ''}" data-k="${esc(k)}">${esc(k)}</button>`).join('');
      ta.value = store[key(i)] || '';
      out.innerHTML = '<div class="sqempty">Results appear here.</div>'; last = null; if (failed) status();
      $('[data-cp]').onclick = async () => {
        const b = $('[data-cp]');
        try { await navigator.clipboard.writeText(e.q); b.textContent = 'Copied'; }
        catch (err) { const r = document.createRange(); r.selectNodeContents($('pre.sqq')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Press Ctrl+C'; }
        setTimeout(() => b.textContent = 'Copy', 1800);
      };
      $('[data-pp]').onclick = () => { ta.value = e.q; store[key(cur)] = ta.value; save(); ta.focus(); if (ready && !practice) run(); };
    }
    async function run() {
      if (!ready) return;
      const sel = ta.value.substring(ta.selectionStart, ta.selectionEnd).trim(), q = sel || ta.value.trim();
      if (!q) { out.innerHTML = '<div class="sqempty">Paste or type a query first.</div>'; return; }
      runB.disabled = true; const t0 = performance.now(); let html = ''; last = null;
      try {
        const res = await db.exec(q), ms = Math.round(performance.now() - t0), sets = res.filter(r => r.fields && r.fields.length);
        if (!sets.length) html = `<div class="sqmsg"><b>Done.</b> Ran in ${ms} ms.</div>`;
        sets.forEach(r => {
          const cols = r.fields.map(f => f.name), rows = r.rows; last = r;
          html += `<div style="margin-bottom:12px"><div class="sqmeta"><span><b>${rows.length.toLocaleString()}</b> row${rows.length === 1 ? '' : 's'}</span><span>${cols.length} column${cols.length === 1 ? '' : 's'}</span><span>${ms} ms</span>${rows.length > 1000 ? '<span>showing first 1,000</span>' : ''}</div>`;
          html += rows.length ? `<div class="sqscroll"><table class="sqgridt"><thead><tr><th class="rn">#</th>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(0, 1000).map((row, n) => `<tr><td class="rn">${n + 1}</td>${cols.map(c => { const v = fmt(row[c]); return v === null ? '<td class="nul">NULL</td>' : `<td class="${isNum(row[c]) ? 'n' : ''}" title="${esc(v)}">${esc(v)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>` : '<div class="sqempty">The query ran, but no rows matched.</div>';
          html += '</div>';
        });
      } catch (err) { const h = hint(err.message || ''); html = `<div class="sqmsg e"><b>Error:</b> <code>${esc(err.message)}</code>${h ? `<div style="margin-top:6px">${esc(h)}</div>` : ''}</div>`; }
      out.innerHTML = html; runB.disabled = false;
    }
    sec.querySelector('.sqtabs').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) showEx(+b.dataset.i); });
    ta.addEventListener('input', () => { store[key(cur)] = ta.value; save(); });
    ta.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(); }
      if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); ta.setRangeText('  ', ta.selectionStart, ta.selectionEnd, 'end'); }
      e.stopPropagation();
    });
    runB.addEventListener('click', run);
    $('[data-clr]').addEventListener('click', () => { ta.value = ''; store[key(cur)] = ''; save(); ta.focus(); });
    $('[data-tbl]').addEventListener('click', e => { const t = $('[data-tables]'); t.hidden = !t.hidden; e.currentTarget.setAttribute('aria-expanded', String(!t.hidden)); });
    $('[data-copy]').addEventListener('click', async e => {
      const b = e.currentTarget; if (!last) { b.textContent = 'Run a query first'; setTimeout(() => b.textContent = 'Copy results', 1500); return; }
      const cols = last.fields.map(f => f.name), cell = v => { const x = fmt(v); return x === null ? '' : /[\t\n"]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
      try { await navigator.clipboard.writeText([cols.join('\t'), ...last.rows.map(r => cols.map(c => cell(r[c])).join('\t'))].join('\n')); b.textContent = 'Copied · paste into Excel'; }
      catch (err) { b.textContent = 'Copy blocked by browser'; }
      setTimeout(() => b.textContent = 'Copy results', 1800);
    });
    $('[data-kw]').addEventListener('click', e => {
      const b = e.target.closest('button[data-k]'); if (!b) return; const k = b.dataset.k, m = INS[k];
      const a = m ? m[0] : k, z = m ? m[1] : '', s0 = ta.selectionStart, s1 = ta.selectionEnd, before = ta.value.slice(0, s0), mid2 = ta.value.slice(s0, s1);
      const pre = before && !/[\s(]$/.test(before) && !/^[.,;)]/.test(a) ? ' ' : '', post = z ? '' : (/^[.(]$/.test(a) ? '' : ' ');
      ta.setRangeText(pre + a + mid2 + z + post, s0, s1, 'end');
      if (z) { const p = s0 + pre.length + a.length + mid2.length; ta.setSelectionRange(p, p); }
      ta.focus(); store[key(cur)] = ta.value; save();
    });
    showEx(0);
    return sec;
  }

  /* ---------- insert into each module view ---------- */
  function inject() {
    const s1 = document.getElementById('st-s'); if (!s1 || document.getElementById('st-sql')) return;
    const mid = (location.hash.slice(1) || 'm1'); const sec = stage(EX[mid] ? mid : 'm1'); if (!sec) return;
    s1.after(sec);
    const step = document.querySelector('.stepper'); const li = step && step.children[[...step.children].findIndex(x => x.querySelector('[data-stage-done$=":s"]'))];
    if (li) {
      const a = document.createElement('a'); a.href = '#' + mid; a.innerHTML = '<b class="sq">SQL</b>Try it in SQL';
      a.addEventListener('click', e => { e.preventDefault(); sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
      const nl = document.createElement('li'); nl.append(a); li.after(nl);
    }
  }
  const main = document.getElementById('main');
  if (main) { new MutationObserver(inject).observe(main, { childList: true }); inject(); }
})();
