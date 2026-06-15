// src/services/exercicios.service.js
import { ExerciciosModel } from "../models/exercicios.model.js";

// Grupos musculares válidos
const GRUPOS_VALIDOS = [
  "peito", "costas", "ombro", "biceps", "triceps",
  "abdomen", "quadriceps", "posterior", "gluteo", "panturrilha"
];

export const ExerciciosService = {

  listarTodos() {
    return ExerciciosModel.listarTodos();
  },

  buscarPorId(id) {
    const exercicio = ExerciciosModel.buscarPorId(id);
    if (!exercicio) throw new Error("Exercício não encontrado.");
    return exercicio;
  },

  criar({ nome, grupoMuscular, descricao }) {
    // Validação 1: campos obrigatórios
    if (!nome || !grupoMuscular) {
      throw new Error("Nome e grupo muscular são obrigatórios.");
    }

    // Validação 2: grupo muscular válido
    const grupoNormalizado = grupoMuscular.toLowerCase();
    if (!GRUPOS_VALIDOS.includes(grupoNormalizado)) {
      throw new Error(
        `Grupo muscular inválido. Use: ${GRUPOS_VALIDOS.join(", ")}.`
      );
    }

    // Validação 3: nome duplicado
    const existente = ExerciciosModel.buscarPorNome(nome);
    if (existente) throw new Error("Já existe um exercício com este nome.");

    return ExerciciosModel.inserir({ nome, grupoMuscular: grupoNormalizado, descricao });
  },

  remover(id) {
    const exercicio = ExerciciosModel.buscarPorId(id);
    if (!exercicio) throw new Error("Exercício não encontrado.");

    ExerciciosModel.remover(id);
    return { mensagem: "Exercício removido com sucesso." };
  },
};