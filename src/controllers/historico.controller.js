// src/controllers/historico.controller.js
import { HistoricoService } from "../services/historico.service.js";

export const HistoricoController = {

  async listar(req, res) {
    try {
      // Se vier ?usuarioId=1, filtra por usuário
      const { usuarioId } = req.query;

      const historico = usuarioId
        ? HistoricoService.listarPorUsuario(Number(usuarioId))
        : HistoricoService.listarTodos();

      res.json(historico);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async registrar(req, res) {
    try {
      const { usuarioId, treinoId, observacoes } = req.body;
      const registro = HistoricoService.registrar({ usuarioId, treinoId, observacoes });
      res.status(201).json(registro);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },
};