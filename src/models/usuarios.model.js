// src/models/usuarios.model.js
import db from "../db.js";

function mapearUsuario(row) {
  return {
    id:       row.id,
    nome:     row.nome,
    email:    row.email,
    criadoEm: row.criado_em,
  };
}

export const UsuariosModel = {

  listarTodos() {
    const stmt = db.prepare("SELECT * FROM usuarios ORDER BY id DESC");
    const rows = stmt.all();
    return rows.map(mapearUsuario);
  },

  buscarPorId(id) {
    const stmt = db.prepare("SELECT * FROM usuarios WHERE id = ?");
    const row = stmt.get(id);
    return row ? mapearUsuario(row) : null;
  },

  buscarPorEmail(email) {
    const stmt = db.prepare("SELECT * FROM usuarios WHERE email = ?");
    const row = stmt.get(email);
    return row ? mapearUsuario(row) : null;
  },

  inserir({ nome, email }) {
    const stmt = db.prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)");
    const resultado = stmt.run(nome, email);

    const novo = db.prepare("SELECT * FROM usuarios WHERE id = ?")
                   .get(resultado.lastInsertRowid);
    return mapearUsuario(novo);
  },

  remover(id) {
    db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
  },
};