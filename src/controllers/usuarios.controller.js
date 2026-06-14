// src/controllers/usuarios.controller.js
// Responsabilidade: receber req/res e chamar o Service
// SRP: não valida, não acessa banco — só orquestra HTTP
// Regra de ouro: controller não tem if de negócio, só try/catch

import { UsuariosService } from "../services/usuarios.service.js";

export const UsuariosController = {

  async listar(req, res) {
    try {
      const usuarios = UsuariosService.listarTodos();
      res.json(usuarios);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  },

  async buscarPorId(req, res) {
    try {
      const { id } = req.params;
      const usuario = UsuariosService.buscarPorId(Number(id));
      res.json(usuario);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async criar(req, res) {
    try {
      const { nome, email } = req.body;
      const usuario = UsuariosService.criar({ nome, email });
      res.status(201).json(usuario);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },

  async remover(req, res) {
    try {
      const { id } = req.params;
      const resultado = UsuariosService.remover(Number(id));
      res.json(resultado);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },
};