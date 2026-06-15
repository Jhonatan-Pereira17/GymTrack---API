// src/controllers/exercicios.controller.js
import { ExerciciosService } from "../services/exercicios.service.js";

export const ExerciciosController = {

  async listar(req, res) {
    try {
      const exercicios = ExerciciosService.listarTodos();
      res.json(exercicios);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  },

  async buscarPorId(req, res) {
    try {
      const exercicio = ExerciciosService.buscarPorId(Number(req.params.id));
      res.json(exercicio);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },

  async criar(req, res) {
    try {
      const { nome, grupoMuscular, descricao } = req.body;
      const exercicio = ExerciciosService.criar({ nome, grupoMuscular, descricao });
      res.status(201).json(exercicio);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  },

  async remover(req, res) {
    try {
      const resultado = ExerciciosService.remover(Number(req.params.id));
      res.json(resultado);
    } catch (erro) {
      res.status(404).json({ erro: erro.message });
    }
  },
};