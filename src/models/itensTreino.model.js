// src/models/itensTreino.model.js
import db from "../db.js";

function mapearItem(row) {
  return {
    id:          row.id,
    treinoId:    row.treino_id,
    exercicioId: row.exercicio_id,
    series:      row.series,
    repeticoes:  row.repeticoes,
    cargaKg:     row.carga_kg,
  };
}

function mapearItemCompleto(row) {
  return {
    id:             row.id,
    treinoId:       row.treino_id,
    exercicioId:    row.exercicio_id,
    nomeExercicio:  row.nome_exercicio,
    grupoMuscular:  row.grupo_muscular,
    series:         row.series,
    repeticoes:     row.repeticoes,
    cargaKg:        row.carga_kg,
  };
}

export const ItensTreinoModel = {

  // Lista itens de um treino com o nome do exercício (JOIN)
  listarPorTreino(treinoId) {
    const stmt = db.prepare(`
      SELECT
        it.id,
        it.treino_id,
        it.exercicio_id,
        e.nome  AS nome_exercicio,
        e.grupo_muscular,
        it.series,
        it.repeticoes,
        it.carga_kg
      FROM itens_treino it
      INNER JOIN exercicios e ON e.id = it.exercicio_id
      WHERE it.treino_id = ?
      ORDER BY it.id ASC
    `);
    return stmt.all(treinoId).map(mapearItemCompleto);
  },

  buscarPorId(id) {
    const stmt = db.prepare("SELECT * FROM itens_treino WHERE id = ?");
    const row = stmt.get(id);
    return row ? mapearItem(row) : null;
  },

  // Verifica se exercício já está no treino (evita duplicata)
  buscarPorTreinoEExercicio(treinoId, exercicioId) {
    const stmt = db.prepare(`
      SELECT * FROM itens_treino
      WHERE treino_id = ? AND exercicio_id = ?
    `);
    const row = stmt.get(treinoId, exercicioId);
    return row ? mapearItem(row) : null;
  },

  inserir({ treinoId, exercicioId, series, repeticoes, cargaKg }) {
    const stmt = db.prepare(`
      INSERT INTO itens_treino (treino_id, exercicio_id, series, repeticoes, carga_kg)
      VALUES (?, ?, ?, ?, ?)
    `);
    const resultado = stmt.run(
      treinoId, exercicioId, series, repeticoes, cargaKg ?? null
    );

    const novo = db.prepare("SELECT * FROM itens_treino WHERE id = ?")
                   .get(resultado.lastInsertRowid);
    return mapearItem(novo);
  },

  remover(id) {
    db.prepare("DELETE FROM itens_treino WHERE id = ?").run(id);
  },
};