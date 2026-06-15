// src/controllers/itensTreino.controller.js
import { ItensTreinoService } from "../services/itensTreino.service.js";

export const ItensTreinoController = {

  async listarPorTreino(req, res) {
    try {
      const { treinoId } = req.params;
      const itens = ItensTreinoService.listarPorTreino(Number(treinoId));
      res.json(itens);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async adicionar(req, res) {
    try {
      const { treinoId, exercicioId, series, repeticoes, cargaKg } = req.body;
      const item = ItensTreinoService.adicionar({
        treinoId, exercicioId, series, repeticoes, cargaKg
      });
      res.status(201).json(item);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },

  async remover(req, res) {
    try {
      const resultado = ItensTreinoService.remover(Number(req.params.id));
      res.json(resultado);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },
};