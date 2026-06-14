// src/controllers/treinos.controller.js
import { TreinosService } from "../services/treinos.service.js";

export const TreinosController = {

  async listar(req, res) {
    try {
      // Se vier ?usuarioId=1 na query, filtra por usuário
      const { usuarioId } = req.query;

      const treinos = usuarioId
        ? TreinosService.listarPorUsuario(Number(usuarioId))
        : TreinosService.listarTodos();

      res.json(treinos);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async buscarPorId(req, res) {
    try {
      const treino = TreinosService.buscarPorId(Number(req.params.id));
      res.json(treino);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async criar(req, res) {
    try {
      const { usuarioId, nome, descricao } = req.body;
      const treino = TreinosService.criar({ usuarioId, nome, descricao });
      res.status(201).json(treino);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },

  async remover(req, res) {
    try {
      const resultado = TreinosService.remover(Number(req.params.id));
      res.json(resultado);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },
};