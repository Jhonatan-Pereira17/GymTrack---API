// src/models/exercicios.model.js
import db from "../db.js";

function mapearExercicio(row) {
  return {
    id:            row.id,
    nome:          row.nome,
    grupoMuscular: row.grupo_muscular,
    descricao:     row.descricao,
    criadoEm:      row.criado_em,
  };
}

export const ExerciciosModel = {

  listarTodos() {
    const stmt = db.prepare("SELECT * FROM exercicios ORDER BY id DESC");
    return stmt.all().map(mapearExercicio);
  },

  buscarPorId(id) {
    const stmt = db.prepare("SELECT * FROM exercicios WHERE id = ?");
    const row = stmt.get(id);
    return row ? mapearExercicio(row) : null;
  },

  buscarPorNome(nome) {
    const stmt = db.prepare("SELECT * FROM exercicios WHERE nome = ?");
    const row = stmt.get(nome);
    return row ? mapearExercicio(row) : null;
  },

  inserir({ nome, grupoMuscular, descricao }) {
    const stmt = db.prepare(`
      INSERT INTO exercicios (nome, grupo_muscular, descricao)
      VALUES (?, ?, ?)
    `);
    const resultado = stmt.run(nome, grupoMuscular, descricao ?? null);

    const novo = db.prepare("SELECT * FROM exercicios WHERE id = ?")
                   .get(resultado.lastInsertRowid);
    return mapearExercicio(novo);
  },

  remover(id) {
    db.prepare("DELETE FROM exercicios WHERE id = ?").run(id);
  },
};