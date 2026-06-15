// src/models/historico.model.js
import db from "../db.js";

function mapearHistorico(row) {
  return {
    id:            row.id,
    usuarioId:     row.usuario_id,
    treinoId:      row.treino_id,
    nomeTreino:    row.nome_treino,
    nomeUsuario:   row.nome_usuario,
    dataExecucao:  row.data_execucao,
    observacoes:   row.observacoes,
  };
}

export const HistoricoModel = {

  // Lista histórico de um usuário com JOIN para pegar nome do treino
  listarPorUsuario(usuarioId) {
    const stmt = db.prepare(`
      SELECT
        h.id,
        h.usuario_id,
        h.treino_id,
        t.nome  AS nome_treino,
        u.nome  AS nome_usuario,
        h.data_execucao,
        h.observacoes
      FROM historico_treinos h
      INNER JOIN treinos  t ON t.id = h.treino_id
      INNER JOIN usuarios u ON u.id = h.usuario_id
      WHERE h.usuario_id = ?
      ORDER BY h.data_execucao DESC
    `);
    return stmt.all(usuarioId).map(mapearHistorico);
  },

  // Lista todo o histórico (todos os usuários)
  listarTodos() {
    const stmt = db.prepare(`
      SELECT
        h.id,
        h.usuario_id,
        h.treino_id,
        t.nome  AS nome_treino,
        u.nome  AS nome_usuario,
        h.data_execucao,
        h.observacoes
      FROM historico_treinos h
      INNER JOIN treinos  t ON t.id = h.treino_id
      INNER JOIN usuarios u ON u.id = h.usuario_id
      ORDER BY h.data_execucao DESC
    `);
    return stmt.all().map(mapearHistorico);
  },

  inserir({ usuarioId, treinoId, observacoes }) {
    const stmt = db.prepare(`
      INSERT INTO historico_treinos (usuario_id, treino_id, observacoes)
      VALUES (?, ?, ?)
    `);
    const resultado = stmt.run(usuarioId, treinoId, observacoes ?? null);

    // Retorna o registro completo com JOIN
    const novo = db.prepare(`
      SELECT
        h.id,
        h.usuario_id,
        h.treino_id,
        t.nome  AS nome_treino,
        u.nome  AS nome_usuario,
        h.data_execucao,
        h.observacoes
      FROM historico_treinos h
      INNER JOIN treinos  t ON t.id = h.treino_id
      INNER JOIN usuarios u ON u.id = h.usuario_id
      WHERE h.id = ?
    `).get(resultado.lastInsertRowid);

    return mapearHistorico(novo);
  },
};