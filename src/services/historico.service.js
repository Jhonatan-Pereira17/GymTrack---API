// src/services/historico.service.js
import { HistoricoModel }  from "../models/historico.model.js";
import { UsuariosModel }   from "../models/usuarios.model.js";
import { TreinosModel }    from "../models/treinos.model.js";

export const HistoricoService = {

  listarTodos() {
    return HistoricoModel.listarTodos();
  },

  listarPorUsuario(usuarioId) {
    const usuario = UsuariosModel.buscarPorId(usuarioId);
    if (!usuario) throw new Error("Usuário não encontrado.");

    return HistoricoModel.listarPorUsuario(usuarioId);
  },

  registrar({ usuarioId, treinoId, observacoes }) {
    // Validação 1: campos obrigatórios
    if (!usuarioId || !treinoId) {
      throw new Error("usuarioId e treinoId são obrigatórios.");
    }

    // Validação 2: usuário existe?
    const usuario = UsuariosModel.buscarPorId(usuarioId);
    if (!usuario) throw new Error("Usuário não encontrado.");

    // Validação 3: treino existe?
    const treino = TreinosModel.buscarPorId(treinoId);
    if (!treino) throw new Error("Treino não encontrado.");

    // Validação 4: o treino pertence ao usuário?
    if (treino.usuarioId !== usuarioId) {
      throw new Error("Este treino não pertence ao usuário informado.");
    }

    return HistoricoModel.inserir({ usuarioId, treinoId, observacoes });
  },
};