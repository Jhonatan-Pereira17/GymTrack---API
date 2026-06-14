// src/services/usuarios.service.js
// Responsabilidade: regras de negócio dos usuários
// SRP: só valida e orquestra — não acessa banco, não conhece req/res
// DIP: depende do Model (abstração), não do banco diretamente

import { UsuariosModel } from "../models/usuarios.model.js";

export const UsuariosService = {

  listarTodos() {
    return UsuariosModel.listarTodos();
  },

  buscarPorId(id) {
    const usuario = UsuariosModel.buscarPorId(id);

    if (!usuario) {
      throw new Error("Usuário não encontrado.");
    }

    return usuario;
  },

  criar({ nome, email }) {
    // Validação 1: campos obrigatórios
    if (!nome || !email) {
      throw new Error("Nome e email são obrigatórios.");
    }

    // Validação 2: formato de email
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      throw new Error("Email inválido.");
    }

    // Validação 3: email já cadastrado
    const emailExistente = UsuariosModel.buscarPorEmail(email);
    if (emailExistente) {
      throw new Error("Este email já está cadastrado.");
    }

    // Tudo válido — cria o usuário
    return UsuariosModel.inserir({ nome, email });
  },

  remover(id) {
    // Verifica se existe antes de remover
    const usuario = UsuariosModel.buscarPorId(id);

    if (!usuario) {
      throw new Error("Usuário não encontrado.");
    }

    UsuariosModel.remover(id);

    return { mensagem: "Usuário removido com sucesso." };
  },
};