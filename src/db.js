// src/db.js
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, "..", "banco.db");

const db = new DatabaseSync(DB_PATH);

db.exec("PRAGMA foreign_keys = ON;");

export default db;