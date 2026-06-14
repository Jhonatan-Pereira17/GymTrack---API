// src/database/schema.js
import db from "../db.js";

export function criarTabelas() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      nome      TEXT NOT NULL,
      email     TEXT NOT NULL UNIQUE,
      criado_em TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS exercicios (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      nome           TEXT NOT NULL,
      grupo_muscular TEXT NOT NULL,
      descricao      TEXT,
      criado_em      TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS treinos (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      nome       TEXT NOT NULL,
      descricao  TEXT,
      criado_em  TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS itens_treino (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      treino_id    INTEGER NOT NULL,
      exercicio_id INTEGER NOT NULL,
      series       INTEGER NOT NULL,
      repeticoes   INTEGER NOT NULL,
      carga_kg     REAL,
      FOREIGN KEY (treino_id)    REFERENCES treinos(id)    ON DELETE CASCADE,
      FOREIGN KEY (exercicio_id) REFERENCES exercicios(id) ON DELETE CASCADE
    );
  `);

  db.exec(`
    CREATE TABLE IF NOT EXISTS historico_treinos (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id    INTEGER NOT NULL,
      treino_id     INTEGER NOT NULL,
      data_execucao TEXT NOT NULL DEFAULT (datetime('now')),
      observacoes   TEXT,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
      FOREIGN KEY (treino_id)  REFERENCES treinos(id)  ON DELETE CASCADE
    );
  `);

  console.log("✅ Tabelas criadas/verificadas com sucesso.");
}