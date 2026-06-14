// src/models/treinos.model.js
import db from "../db.js";

function mapearTreino(row) {
  return {
    id:        row.id,
    usuarioId: row.usuario_id,
    nome:      row.nome,
    descricao: row.descricao,
    criadoEm: row.criado_em,
  };
}

export const TreinosModel = {

  listarTodos() {
    const stmt = db.prepare("SELECT * FROM treinos ORDER BY id DESC");
    return stmt.all().map(mapearTreino);
  },

  listarPorUsuario(usuarioId) {
    const stmt = db.prepare(
      "SELECT * FROM treinos WHERE usuario_id = ? ORDER BY id DESC"
    );
    return stmt.all(usuarioId).map(mapearTreino);
  },

  buscarPorId(id) {
    const stmt = db.prepare("SELECT * FROM treinos WHERE id = ?");
    const row = stmt.get(id);
    return row ? mapearTreino(row) : null;
  },

  inserir({ usuarioId, nome, descricao }) {
    const stmt = db.prepare(`
      INSERT INTO treinos (usuario_id, nome, descricao)
      VALUES (?, ?, ?)
    `);
    const resultado = stmt.run(usuarioId, nome, descricao ?? null);

    const novo = db.prepare("SELECT * FROM treinos WHERE id = ?")
                   .get(resultado.lastInsertRowid);
    return mapearTreino(novo);
  },

  remover(id) {
    db.prepare("DELETE FROM treinos WHERE id = ?").run(id);
  },
};