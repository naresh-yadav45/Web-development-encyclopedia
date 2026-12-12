import { t } from './helper';
import type { RawTopic } from '../../types';

const M = { group: 'MongoDB' };
const S = { group: 'SQL' };

export const databases: RawTopic[] = [
  // ---------------- MongoDB ----------------
  t('Introduction to MongoDB', 'Beginner',
    'MongoDB is a document-oriented NoSQL database that stores data as flexible JSON-like documents (BSON) grouped in collections.',
    ['Instead of tables and rows, MongoDB stores documents that can contain nested objects and arrays, so related data can live together in one record. The schema is flexible, but you should still design and validate your data shape.',
     'MongoDB scales horizontally through sharding and provides replication for availability. It fits content, catalogs, events and evolving data models.'],
    ['bash', `mongosh "mongodb://localhost:27017"
use shop
db.products.insertOne({ name: "Pen" })`],
    ['mongodb', `// a document in the "users" collection
{
  _id: ObjectId("665f1c2e8a1b2c3d4e5f6a7b"),
  name: "Asha",
  skills: ["React", "Node.js"],
  address: { city: "Jaipur", country: "India" }
}`],
    'One document holds the user, her skills array and a nested address object.',
    ['Treating flexible schema as no schema.', 'Exposing the database port to the internet without authentication.'],
    ['Design documents around how data is read.', 'Enable authentication and network restrictions.'],
    ['MongoDB stores JSON-like documents.', 'Flexible does not mean unstructured.'],
    M),

  t('NoSQL Concepts', 'Beginner',
    'NoSQL databases are non-relational systems that use models such as documents, key-value pairs, wide columns or graphs instead of tables.',
    ['Different NoSQL families fit different problems: document stores (MongoDB), key-value stores (Redis), wide-column stores (Cassandra) and graph databases (Neo4j). Many favor horizontal scaling and flexible schemas.',
     'The CAP theorem says a distributed system cannot guarantee consistency, availability and partition tolerance all at once. Choose based on your requirements, not on trends.'],
    ['text', `Document : { user: { name, orders: [...] } }   MongoDB
Key-value: session:42 -> "token"                 Redis
Column   : row key -> column families            Cassandra
Graph    : (User)-[:FOLLOWS]->(User)             Neo4j`],
    ['mongodb', `// embedded design: orders live inside the user document
{
  name: "Asha",
  orders: [
    { id: 1, total: 499 },
    { id: 2, total: 150 }
  ]
}`],
    'Reading one document returns the user and all orders in a single query, with no join.',
    ['Choosing NoSQL only because it sounds modern.', 'Ignoring consistency needs of financial data.'],
    ['Pick the database by access patterns.', 'Know the consistency guarantees you need.'],
    ['NoSQL covers several data models.', 'Trade-offs depend on workload.'],
    M),

  t('Documents and Collections', 'Beginner',
    'A document is a record of field-value pairs, and a collection is a group of documents, similar to a table but without a fixed schema.',
    ['Every document has a unique _id, generated as an ObjectId if you do not provide one. Documents can be up to 16 MB and may contain nested documents and arrays.',
     'Collections live inside databases and are created automatically on first insert. Use schema validation to enforce required fields.'],
    ['mongodb', `show dbs
use school
db.createCollection("students")
db.students.find()`],
    ['mongodb', `db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "year"],
      properties: {
        name: { bsonType: "string" },
        year: { bsonType: "int", minimum: 1, maximum: 4 }
      }
    }
  }
});`],
    'Inserting a student without name or with a year outside 1 to 4 is rejected.',
    ['Storing unrelated data types in one collection.', 'Never validating documents.'],
    ['Use JSON Schema validation.', 'Keep related documents in focused collections.'],
    ['Documents are records, collections are groups.', 'Validation keeps data consistent.'],
    M),

  t('CRUD Operations', 'Beginner',
    'CRUD stands for Create, Read, Update and Delete, the four basic operations on documents.',
    ['Create with insertOne and insertMany, read with find and findOne, update with updateOne, updateMany and replaceOne, delete with deleteOne and deleteMany. Updates use operators such as $set and $inc.',
     'Always include a filter on update and delete operations. An empty filter affects every document.'],
    ['mongodb', `db.users.insertOne({ name: "Asha" })
db.users.find({ name: "Asha" })
db.users.updateOne({ name: "Asha" }, { $set: { city: "Jaipur" } })
db.users.deleteOne({ name: "Asha" })`],
    ['mongodb', `db.products.insertMany([
  { name: "Pen", price: 10, stock: 100 },
  { name: "Notebook", price: 50, stock: 40 }
]);
db.products.updateOne({ name: "Pen" }, { $inc: { stock: -1 }, $set: { updatedAt: new Date() } });
db.products.deleteMany({ stock: 0 });`],
    'Two products are inserted, the Pen stock decreases by one, and sold-out items are removed.',
    ['Running deleteMany({}) by accident.', 'Replacing a document when only one field should change.'],
    ['Use $set and $inc instead of full replacement.', 'Test filters with find first.'],
    ['CRUD maps to insert, find, update, delete.', 'Filters limit the affected documents.'],
    M),

  t('MongoDB Queries', 'Intermediate',
    'MongoDB queries use filter documents with operators such as $gt, $in, $and and $regex, plus projection, sort, skip and limit.',
    ['A filter { age: { $gte: 18 } } matches documents by condition. Projection chooses which fields are returned, sort orders results and limit with skip implements pagination.',
     'Dot notation reaches nested fields and arrays: { "address.city": "Jaipur" }. For large offsets prefer range-based pagination using an indexed field.'],
    ['mongodb', `db.collection.find(filter, projection).sort({ field: 1 }).skip(n).limit(m)`],
    ['mongodb', `db.users.find(
  { age: { $gte: 18 }, "address.city": "Jaipur", skills: { $in: ["React", "Node.js"] } },
  { name: 1, age: 1, _id: 0 }
).sort({ age: -1 }).limit(10);`],
    'Up to ten adult users from Jaipur who know React or Node.js, showing only name and age, oldest first.',
    ['Using skip with huge offsets.', 'Fetching entire documents when only a few fields are needed.'],
    ['Project only needed fields.', 'Use indexes for filter and sort fields.'],
    ['Filters use query operators.', 'Projection, sort and limit shape the result.'],
    M),

  t('MongoDB Indexes', 'Intermediate',
    'Indexes are data structures that let MongoDB find documents without scanning the whole collection.',
    ['Without an index MongoDB performs a collection scan. Single-field, compound, text and unique indexes serve different queries. In a compound index the field order matters (equality, then sort, then range).',
     'Use explain("executionStats") to check whether a query uses an index. Each index speeds reads but slows writes and uses memory.'],
    ['mongodb', `db.users.createIndex({ email: 1 }, { unique: true })
db.orders.createIndex({ userId: 1, createdAt: -1 })
db.orders.find({ userId: 7 }).explain("executionStats")`],
    ['mongodb', `db.orders.createIndex({ userId: 1, createdAt: -1 });

// uses the index for both filter and sort
db.orders.find({ userId: 7 }).sort({ createdAt: -1 }).limit(20)
  .explain("executionStats").executionStats.totalDocsExamined;`],
    'totalDocsExamined stays close to the number returned, instead of the size of the collection.',
    ['Indexing every field.', 'Ignoring compound index field order.'],
    ['Create indexes from real query patterns.', 'Verify with explain().'],
    ['Indexes speed up reads.', 'They cost write speed and memory.'],
    M),

  t('Aggregation', 'Advanced',
    'The aggregation framework processes documents through a pipeline of stages such as $match, $group, $sort and $lookup to compute results.',
    ['Each stage transforms the stream of documents: $match filters, $group aggregates with accumulators like $sum and $avg, $project reshapes, $sort orders and $limit trims.',
     'Place $match and $limit early so indexes are used and less data flows through the pipeline.'],
    ['mongodb', `db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$userId", total: { $sum: "$amount" } } },
  { $sort: { total: -1 } }
])`],
    ['mongodb', `db.orders.aggregate([
  { $match: { status: "paid", createdAt: { $gte: ISODate("2026-01-01") } } },
  { $group: { _id: "$userId", total: { $sum: "$amount" }, orders: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 },
  { $lookup: { from: "users", localField: "_id", foreignField: "_id", as: "user" } }
]);`],
    'The five highest-spending users since the start of 2026, with their user document attached.',
    ['Putting $match late in the pipeline.', 'Using $lookup heavily where embedding would be simpler.'],
    ['Filter early.', 'Check pipeline performance with explain.'],
    ['Aggregation is a staged pipeline.', 'Filter first, group later.'],
    M),

  t('Relationships in MongoDB', 'Intermediate',
    'MongoDB models relationships by embedding related data inside a document or by referencing other documents by _id.',
    ['Embed when data is read together, is bounded in size and belongs to one parent (an address inside a user). Reference when data is shared, grows without bound or is updated independently (users and orders).',
     'References are resolved in your application, with $lookup, or with Mongoose populate. There are no foreign key constraints.'],
    ['mongodb', `// embedding
{ _id: 1, name: "Asha", address: { city: "Jaipur" } }
// referencing
{ _id: 101, userId: 1, total: 499 }`],
    ['mongodb', `// one-to-many by reference
db.users.insertOne({ _id: 1, name: "Asha" });
db.orders.insertMany([
  { userId: 1, total: 499 },
  { userId: 1, total: 150 }
]);
db.orders.find({ userId: 1 });`],
    'Two orders reference the user through userId and are fetched with a single indexed query.',
    ['Embedding unbounded arrays that exceed the 16 MB document limit.', 'Over-normalizing like a SQL database.'],
    ['Model for your read patterns.', 'Index reference fields.'],
    ['Embed for data read together.', 'Reference for shared or growing data.'],
    M),

  t('MongoDB with Node.js', 'Intermediate',
    'The official mongodb driver connects Node.js applications to MongoDB and exposes the same collection methods used in the shell.',
    ['Create one MongoClient at startup and reuse it, because it manages a connection pool. Store the connection string in an environment variable and never commit credentials.',
     'All operations return promises, so use async/await and close the client when the process shuts down.'],
    ['node', `import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db("shop");`],
    ['node', `import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const users = client.db("school").collection("users");

await users.insertOne({ name: "Asha", createdAt: new Date() });
const found = await users.findOne({ name: "Asha" });
console.log(found.name);
await client.close();`],
    'Asha',
    ['Opening a new client for every request.', 'Hard-coding the connection string.'],
    ['Reuse one client.', 'Load the URI from environment variables.'],
    ['One client, many operations.', 'Everything returns promises.'],
    M),

  t('Mongoose', 'Intermediate',
    'Mongoose is an object data modeling (ODM) library that adds schemas, validation, middleware and a friendly query API on top of MongoDB.',
    ['You define a Schema describing fields, types and validators, then compile it into a Model. Mongoose casts and validates data before saving and provides helpers such as populate and virtuals.',
     'Connect once with mongoose.connect and use the models throughout the app.'],
    ['node', `import mongoose from "mongoose";
await mongoose.connect(process.env.MONGODB_URI);`],
    ['node', `import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  createdAt: { type: Date, default: Date.now },
});
export const User = mongoose.model("User", userSchema);

const user = await User.create({ name: "Asha", email: "ASHA@example.com" });
console.log(user.email);`],
    'asha@example.com (the schema lowercases the email)',
    ['Relying on unique: true as validation (it creates an index).', 'Creating models inside request handlers.'],
    ['Define models once in their own files.', 'Handle duplicate key errors.'],
    ['Mongoose adds schemas on top of MongoDB.', 'Models give validation and convenience.'],
    M),

  t('Schemas and Models in Mongoose', 'Intermediate',
    'A Mongoose schema defines document structure, defaults, validation, virtuals and methods, and a model is the compiled class used to query and create documents.',
    ['Schema types include String, Number, Date, Boolean, ObjectId and arrays. Built-in validators (required, min, max, enum, match) and custom validators protect data quality.',
     'Use ref to link documents and populate() to load them. Instance methods and statics keep logic close to the model, and timestamps: true adds createdAt and updatedAt.'],
    ['node', `const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });`],
    ['node', `const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["pending", "paid", "shipped"], default: "pending" },
  total: { type: Number, min: 0, required: true },
}, { timestamps: true });

const Order = mongoose.model("Order", orderSchema);
const order = await Order.findOne().populate("user", "name email");
console.log(order?.user?.name, order?.status);`],
    'The order is returned with the referenced user\'s name and email, and a default status of pending when unset.',
    ['Forgetting required on essential fields.', 'Populating large collections in loops.'],
    ['Use enums and min/max validators.', 'Select only the populated fields you need.'],
    ['Schemas define structure and validation.', 'ref plus populate links documents.'],
    M),

  // ---------------- SQL ----------------
  t('Introduction to SQL', 'Beginner',
    'SQL (Structured Query Language) is the standard language for creating, querying and managing data in relational databases such as PostgreSQL, MySQL and SQLite.',
    ['SQL is declarative: you describe the data you want, and the database decides how to get it. Statements are grouped into DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE) and transaction control.',
     'Keywords are not case-sensitive, but writing them in uppercase and ending statements with semicolons improves readability.'],
    ['sql', `SELECT column1, column2
FROM table_name
WHERE condition;`],
    ['sql', `CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  year INT CHECK (year BETWEEN 1 AND 4)
);
SELECT name FROM students WHERE year = 2;`],
    'A students table is created, and the query lists the names of second-year students.',
    ['Forgetting the WHERE clause on UPDATE or DELETE.', 'Writing queries by concatenating user input.'],
    ['Use parameterized queries.', 'Format SQL consistently.'],
    ['SQL is a declarative language for relational data.', 'Statements fall into DDL and DML.'],
    S),

  t('Relational Databases', 'Beginner',
    'A relational database stores data in tables of rows and columns and connects tables through keys, enforcing integrity with constraints.',
    ['Each table models one entity, each row is a record and each column has a data type. Relationships between tables use primary and foreign keys, and constraints (NOT NULL, UNIQUE, CHECK) protect data quality.',
     'Relational databases provide ACID transactions, which makes them a strong default for business data such as orders and payments.'],
    ['text', `users               orders
id | name           id | user_id | total
1  | Asha     <---  10 | 1       | 499
2  | Ravi           11 | 1       | 150`],
    ['sql', `CREATE TABLE users (
  id    SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL
);
CREATE TABLE orders (
  id      SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id),
  total   NUMERIC(10,2) NOT NULL CHECK (total >= 0)
);`],
    'Orders must reference an existing user, and negative totals are rejected by the database.',
    ['Storing lists in one column instead of a related table.', 'Skipping constraints and relying on app code.'],
    ['Let the database enforce integrity.', 'Choose precise data types.'],
    ['Tables, rows, keys and constraints.', 'ACID transactions ensure reliability.'],
    S),

  t('Tables and Relationships', 'Intermediate',
    'Tables relate to each other as one-to-one, one-to-many or many-to-many, implemented with foreign keys and join tables.',
    ['One-to-many: the "many" table holds a foreign key to the "one" table (orders to users). Many-to-many needs a junction table with two foreign keys, such as enrollments linking students and courses.',
     'ON DELETE rules (CASCADE, SET NULL, RESTRICT) define what happens to children when a parent is deleted.'],
    ['sql', `CREATE TABLE enrollments (
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  course_id  INT REFERENCES courses(id)  ON DELETE CASCADE,
  PRIMARY KEY (student_id, course_id)
);`],
    ['sql', `CREATE TABLE students (id SERIAL PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE courses  (id SERIAL PRIMARY KEY, title TEXT NOT NULL);
CREATE TABLE enrollments (
  student_id INT REFERENCES students(id) ON DELETE CASCADE,
  course_id  INT REFERENCES courses(id)  ON DELETE RESTRICT,
  enrolled_on DATE DEFAULT CURRENT_DATE,
  PRIMARY KEY (student_id, course_id)
);`],
    'A student can enroll in many courses and a course has many students, but not twice in the same course.',
    ['Storing comma-separated ids in a column.', 'Choosing CASCADE without thinking about accidental data loss.'],
    ['Model many-to-many with a junction table.', 'Choose ON DELETE rules deliberately.'],
    ['Foreign keys express relationships.', 'Junction tables resolve many-to-many.'],
    S),

  t('SELECT', 'Beginner',
    'SELECT retrieves rows and columns from one or more tables.',
    ['List the columns you need, or * for all of them. Aliases (AS) rename columns, DISTINCT removes duplicates, LIMIT restricts the row count and expressions can compute values.',
     'Avoid SELECT * in application code because it fetches unnecessary data and breaks when columns change.'],
    ['sql', `SELECT col1, col2 AS alias
FROM table_name
LIMIT 10;`],
    ['sql', `SELECT name,
       price,
       price * 1.18 AS price_with_tax
FROM products
LIMIT 5;
SELECT DISTINCT category FROM products;`],
    'Five products with a computed tax-inclusive price, then the list of unique categories.',
    ['Using SELECT * in production code.', 'Forgetting LIMIT on exploratory queries of huge tables.'],
    ['Name the columns you need.', 'Use aliases for clarity.'],
    ['SELECT chooses columns and rows.', 'Expressions and aliases transform output.'],
    S),

  t('INSERT', 'Beginner',
    'INSERT adds new rows to a table.',
    ['List the target columns explicitly followed by VALUES. You can insert several rows in one statement, and RETURNING (PostgreSQL) gives back generated values such as ids.',
     'Columns omitted from the list use their default or NULL. Always use parameters when values come from user input.'],
    ['sql', `INSERT INTO table_name (col1, col2)
VALUES (value1, value2);`],
    ['sql', `INSERT INTO users (name, email)
VALUES ('Asha', 'asha@example.com'),
       ('Ravi', 'ravi@example.com')
RETURNING id, name;`],
    'Two users are inserted and their generated ids and names are returned.',
    ['Omitting the column list, which breaks when the table changes.', 'Building INSERT strings from user input.'],
    ['Always name columns.', 'Use RETURNING to get ids.'],
    ['INSERT creates rows.', 'Name columns explicitly.'],
    S),

  t('UPDATE', 'Beginner',
    'UPDATE modifies existing rows in a table.',
    ['Use SET to assign new values and WHERE to restrict which rows change. Without WHERE every row is updated.',
     'Run a SELECT with the same WHERE first to preview affected rows, and wrap risky updates in a transaction so they can be rolled back.'],
    ['sql', `UPDATE table_name
SET col1 = value1
WHERE condition;`],
    ['sql', `BEGIN;
UPDATE products
SET stock = stock - 1, updated_at = NOW()
WHERE id = 42 AND stock > 0;
COMMIT;`],
    'The stock of product 42 decreases by one only if stock remains available.',
    ['Forgetting WHERE.', 'Read-modify-write in application code instead of one atomic statement.'],
    ['Preview with SELECT first.', 'Use transactions for multi-step changes.'],
    ['UPDATE changes rows.', 'WHERE is essential.'],
    S),

  t('DELETE', 'Beginner',
    'DELETE removes rows from a table.',
    ['Use WHERE to target specific rows. Without it, all rows are deleted (TRUNCATE is the faster way to empty a table). Foreign key rules decide whether related rows are blocked, deleted or nulled.',
     'Many applications use soft deletes (a deleted_at column) so data can be recovered and audited.'],
    ['sql', `DELETE FROM table_name
WHERE condition;`],
    ['sql', `-- hard delete
DELETE FROM sessions WHERE expires_at < NOW();

-- soft delete
UPDATE users SET deleted_at = NOW() WHERE id = 7;
SELECT * FROM users WHERE deleted_at IS NULL;`],
    'Expired sessions are removed permanently, while user 7 is only hidden from normal queries.',
    ['Deleting without WHERE.', 'Hard deleting data that must be auditable.'],
    ['Back up before large deletes.', 'Consider soft deletes.'],
    ['DELETE removes rows.', 'Soft delete keeps history.'],
    S),

  t('WHERE', 'Beginner',
    'The WHERE clause filters rows using conditions with comparison, logical and pattern operators.',
    ['Combine conditions with AND, OR and NOT, and use parentheses to control precedence. Operators include =, <>, <, >, BETWEEN, IN, LIKE and IS NULL.',
     'NULL is not equal to anything, even NULL, so use IS NULL. A function on a column in the WHERE clause can prevent index use.'],
    ['sql', `WHERE price > 100 AND category IN ('books', 'toys')
  AND name LIKE 'A%' AND deleted_at IS NULL`],
    ['sql', `SELECT name, price
FROM products
WHERE (category = 'books' OR category = 'toys')
  AND price BETWEEN 100 AND 500
  AND description IS NOT NULL;`],
    'Books or toys priced between 100 and 500 that have a description.',
    ['Using = NULL instead of IS NULL.', 'Mixing AND and OR without parentheses.'],
    ['Use parentheses for clarity.', 'Compare columns directly to keep indexes usable.'],
    ['WHERE filters rows.', 'NULL needs IS NULL.'],
    S),

  t('ORDER BY', 'Beginner',
    'ORDER BY sorts the result set by one or more columns in ascending (ASC) or descending (DESC) order.',
    ['Sorting happens after filtering and grouping. You can sort by several columns, by expressions and by column position, and NULLS FIRST or LAST controls null placement in databases that support it.',
     'Without ORDER BY the row order is not guaranteed, even if it looks consistent. Pair ORDER BY with LIMIT for top-N queries.'],
    ['sql', `ORDER BY col1 DESC, col2 ASC`],
    ['sql', `SELECT name, price, created_at
FROM products
ORDER BY price DESC, name ASC
LIMIT 3;`],
    'The three most expensive products, with ties sorted alphabetically.',
    ['Relying on implicit ordering.', 'Sorting huge results without an index or limit.'],
    ['Always specify ORDER BY for paginated lists.', 'Add a unique column as a tie-breaker.'],
    ['ORDER BY defines the result order.', 'Without it, order is undefined.'],
    S),

  t('GROUP BY', 'Intermediate',
    'GROUP BY collects rows into groups so aggregate functions such as COUNT, SUM, AVG, MIN and MAX can be computed for each group.',
    ['Every selected column must be either in GROUP BY or inside an aggregate function. WHERE filters rows before grouping, while HAVING filters groups after aggregation.',
     'COUNT(*) counts rows, COUNT(column) ignores NULLs.'],
    ['sql', `SELECT category, COUNT(*) AS items, AVG(price) AS avg_price
FROM products
GROUP BY category
HAVING COUNT(*) > 2;`],
    ['sql', `SELECT user_id,
       COUNT(*)      AS orders,
       SUM(total)    AS revenue
FROM orders
WHERE status = 'paid'
GROUP BY user_id
HAVING SUM(total) > 1000
ORDER BY revenue DESC;`],
    'Customers with more than 1000 in paid orders, showing order count and revenue, highest first.',
    ['Using aggregate functions in WHERE.', 'Selecting non-grouped columns.'],
    ['Filter early with WHERE.', 'Use HAVING only for aggregate conditions.'],
    ['GROUP BY creates groups for aggregates.', 'HAVING filters groups.'],
    S),

  t('Joins', 'Intermediate',
    'A join combines rows from two tables based on a related column; common types are INNER, LEFT, RIGHT and FULL joins.',
    ['INNER JOIN returns only matching rows. LEFT JOIN returns every row from the left table plus matches from the right, with NULLs where none exist. Always specify the ON condition to avoid a cartesian product.',
     'Use table aliases to keep queries readable and index the join columns for speed.'],
    ['sql', `SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON o.user_id = u.id;`],
    ['sql', `-- users with and without orders
SELECT u.name, COALESCE(SUM(o.total), 0) AS spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name
ORDER BY spent DESC;`],
    'Every user appears, including those who have never ordered (spent = 0).',
    ['Forgetting the ON condition.', 'Using INNER JOIN when you also need unmatched rows.'],
    ['Alias tables.', 'Index foreign key columns.'],
    ['INNER keeps matches only; LEFT keeps all left rows.', 'The ON clause defines the relation.'],
    S),

  t('Primary Keys', 'Beginner',
    'A primary key uniquely identifies each row in a table and cannot be NULL.',
    ['Each table should have one primary key. It can be a surrogate key (auto-increment integer or UUID) or a natural key, though natural keys such as email can change.',
     'Primary keys create an index automatically. A composite primary key combines several columns, as in junction tables.'],
    ['sql', `id SERIAL PRIMARY KEY
-- or
id UUID PRIMARY KEY DEFAULT gen_random_uuid()`],
    ['sql', `CREATE TABLE customers (
  id    BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name  TEXT NOT NULL
);
INSERT INTO customers (email, name) VALUES ('a@example.com', 'Asha');
INSERT INTO customers (email, name) VALUES ('a@example.com', 'Duplicate'); -- fails: unique`],
    'The first insert succeeds; the second fails because the email already exists.',
    ['Using mutable data such as email as the primary key.', 'Reusing deleted ids manually.'],
    ['Prefer surrogate keys.', 'Keep a UNIQUE constraint on natural identifiers.'],
    ['A primary key identifies rows uniquely.', 'Surrogate keys are stable.'],
    S),

  t('Foreign Keys', 'Intermediate',
    'A foreign key is a column that references the primary key of another table and enforces referential integrity.',
    ['The database rejects rows that point to a non-existent parent and can cascade deletes or updates. This prevents orphaned records that application code might miss.',
     'Index foreign key columns, because joins and deletes on the parent table rely on them.'],
    ['sql', `FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE`],
    ['sql', `CREATE TABLE posts (
  id        SERIAL PRIMARY KEY,
  author_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title     TEXT NOT NULL
);
CREATE INDEX idx_posts_author ON posts(author_id);
INSERT INTO posts (author_id, title) VALUES (9999, 'Orphan'); -- fails if user 9999 does not exist`],
    'Inserting a post for a missing user fails; deleting a user removes that user\'s posts.',
    ['Leaving foreign keys unindexed.', 'Dropping constraints to make imports pass.'],
    ['Enforce relationships in the database.', 'Index foreign key columns.'],
    ['Foreign keys protect integrity.', 'ON DELETE defines child behavior.'],
    S),

  t('SQL Indexes', 'Intermediate',
    'An index is a data structure (usually a B-tree) that speeds up lookups, joins and sorting at the cost of extra storage and slower writes.',
    ['Index columns that appear in WHERE, JOIN and ORDER BY. A composite index on (a, b) helps queries filtering on a, or on a and b, but not on b alone.',
     'EXPLAIN (ANALYZE) shows whether the planner uses an index. Too many indexes slow INSERT and UPDATE operations.'],
    ['sql', `CREATE INDEX idx_orders_user ON orders (user_id);
CREATE UNIQUE INDEX idx_users_email ON users (email);
EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 7;`],
    ['sql', `CREATE INDEX idx_orders_user_date ON orders (user_id, created_at DESC);

EXPLAIN ANALYZE
SELECT id, total
FROM orders
WHERE user_id = 7
ORDER BY created_at DESC
LIMIT 20;`],
    'The plan shows an index scan on idx_orders_user_date instead of a sequential scan.',
    ['Indexing every column.', 'Wrapping indexed columns in functions in WHERE clauses.'],
    ['Create indexes from slow query evidence.', 'Check plans with EXPLAIN.'],
    ['Indexes accelerate reads.', 'They add write cost.'],
    S),

  t('Normalization', 'Advanced',
    'Normalization organizes tables to reduce redundancy and update anomalies, usually up to third normal form (3NF).',
    ['1NF: each column holds atomic values and there are no repeating groups. 2NF: every non-key column depends on the whole key. 3NF: non-key columns depend only on the key and not on other non-key columns.',
     'Denormalization (duplicating data on purpose) can speed up reads for reporting, but it must be a conscious trade-off.'],
    ['text', `Bad : orders(id, customer_name, customer_city, product, price)
Good: customers(id, name, city)
      products(id, name, price)
      orders(id, customer_id)
      order_items(order_id, product_id, quantity)`],
    ['sql', `CREATE TABLE customers (id SERIAL PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products  (id SERIAL PRIMARY KEY, name TEXT, price NUMERIC(10,2));
CREATE TABLE orders    (id SERIAL PRIMARY KEY, customer_id INT REFERENCES customers(id));
CREATE TABLE order_items (
  order_id   INT REFERENCES orders(id),
  product_id INT REFERENCES products(id),
  quantity   INT NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);`],
    'A customer\'s city is stored once, so changing it updates one row instead of many.',
    ['Repeating customer data on every order row.', 'Normalizing past the point of practicality.'],
    ['Normalize to 3NF first.', 'Denormalize only with measured need.'],
    ['Normalization removes redundancy.', '3NF is the usual target.'],
    S),

  t('Transactions', 'Advanced',
    'A transaction groups several statements into one all-or-nothing unit of work, following the ACID properties.',
    ['ACID: Atomicity (all or nothing), Consistency (constraints stay valid), Isolation (concurrent transactions do not interfere improperly) and Durability (committed data survives crashes). Use BEGIN, COMMIT and ROLLBACK.',
     'Isolation levels (READ COMMITTED, REPEATABLE READ, SERIALIZABLE) trade performance against anomalies. Keep transactions short to avoid locking.'],
    ['sql', `BEGIN;
-- statements
COMMIT;   -- or ROLLBACK;`],
    ['sql', `BEGIN;
UPDATE accounts SET balance = balance - 500 WHERE id = 1 AND balance >= 500;
UPDATE accounts SET balance = balance + 500 WHERE id = 2;
-- if either statement fails or affects 0 rows, run ROLLBACK instead
COMMIT;`],
    'Either both balances change or neither does, so money is never lost or created.',
    ['Holding transactions open while waiting for user input.', 'Ignoring deadlocks and retries.'],
    ['Keep transactions short.', 'Retry on serialization failures.'],
    ['Transactions are atomic units of work.', 'ACID keeps data consistent.'],
    S),
];
