// src/db.js
// Responsabilidade: criar e exportar a conexão com o banco SQLite
// Seguindo SRP: este arquivo só cuida da conexão

import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Em ES Modules, __dirname não existe nativamente.
// Precisamos recriar usando import.meta.url
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// O banco.db fica na raiz do projeto (um nível acima de src/)
const DB_PATH = path.join(__dirname, "..", "banco.db");

// Abre (ou cria) o banco de dados
// DatabaseSync é síncrono — simples e direto para projetos acadêmicos
const db = new DatabaseSync(DB_PATH);

// Habilita foreign keys (desabilitado por padrão no SQLite!)
// Sem isso, as relações entre tabelas não são respeitadas
db.exec("PRAGMA foreign_keys = ON;");

export default db;