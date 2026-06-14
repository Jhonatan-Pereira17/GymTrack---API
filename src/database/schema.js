// src/database/schema.js
// Responsabilidade: criar as tabelas do banco caso não existam
// Padrão: snake_case nos nomes de colunas (convenção de banco de dados)

import db from "../db.js";

export function criarTabelas() {
  // ─────────────────────────────────────────────
  // TABELA: usuarios
  // Armazena os usuários do sistema
  // ─────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      nome        TEXT    NOT NULL,
      email       TEXT    NOT NULL UNIQUE,
      criado_em   TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // ─────────────────────────────────────────────
  // TABELA: exercicios
  // Catálogo de exercícios disponíveis
  // ─────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS exercicios (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      nome            TEXT    NOT NULL,
      grupo_muscular  TEXT    NOT NULL,
      descricao       TEXT,
      criado_em       TEXT    NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // ─────────────────────────────────────────────
  // TABELA: treinos
  // Cada treino pertence a um usuário
  // ─────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS treinos (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id  INTEGER NOT NULL,
      nome        TEXT    NOT NULL,
      descricao   TEXT,
      criado_em   TEXT    NOT NULL DEFAULT (datetime('now')),

      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );
  `);

  // ─────────────────────────────────────────────
  // TABELA: itens_treino
  // Relaciona exercícios a treinos com detalhes
  // ─────────────────────────────────────────────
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

  // ─────────────────────────────────────────────
  // TABELA: historico_treinos
  // Registro de cada vez que um treino foi realizado
  // ─────────────────────────────────────────────
  db.exec(`
    CREATE TABLE IF NOT EXISTS historico_treinos (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id     INTEGER NOT NULL,
      treino_id      INTEGER NOT NULL,
      data_execucao  TEXT    NOT NULL DEFAULT (datetime('now')),
      observacoes    TEXT,

      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
      FOREIGN KEY (treino_id)  REFERENCES treinos(id)  ON DELETE CASCADE
    );
  `);

  console.log("✅ Tabelas criadas/verificadas com sucesso.");
}