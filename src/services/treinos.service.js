// src/services/treinos.service.js
import { TreinosModel } from "../models/treinos.model.js";
import { UsuariosModel } from "../models/usuarios.model.js";

export const TreinosService = {

  listarTodos() {
    return TreinosModel.listarTodos();
  },

  listarPorUsuario(usuarioId) {
    // Valida se o usuário existe
    const usuario = UsuariosModel.buscarPorId(usuarioId);
    if (!usuario) throw new Error("Usuário não encontrado.");

    return TreinosModel.listarPorUsuario(usuarioId);
  },

  buscarPorId(id) {
    const treino = TreinosModel.buscarPorId(id);
    if (!treino) throw new Error("Treino não encontrado.");
    return treino;
  },

  criar({ usuarioId, nome, descricao }) {
    // Validação 1: campos obrigatórios
    if (!usuarioId || !nome) {
      throw new Error("usuarioId e nome são obrigatórios.");
    }

    // Validação 2: usuário existe?
    const usuario = UsuariosModel.buscarPorId(usuarioId);
    if (!usuario) throw new Error("Usuário não encontrado.");

    return TreinosModel.inserir({ usuarioId, nome, descricao });
  },

  remover(id) {
    const treino = TreinosModel.buscarPorId(id);
    if (!treino) throw new Error("Treino não encontrado.");

    TreinosModel.remover(id);
    return { mensagem: "Treino removido com sucesso." };
  },
};