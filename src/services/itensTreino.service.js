// src/services/itensTreino.service.js
import { ItensTreinoModel } from "../models/itensTreino.model.js";
import { TreinosModel }     from "../models/treinos.model.js";
import { ExerciciosModel }  from "../models/exercicios.model.js";

export const ItensTreinoService = {

  listarPorTreino(treinoId) {
    const treino = TreinosModel.buscarPorId(treinoId);
    if (!treino) throw new Error("Treino não encontrado.");

    return ItensTreinoModel.listarPorTreino(treinoId);
  },

  adicionar({ treinoId, exercicioId, series, repeticoes, cargaKg }) {
    // Validação 1: campos obrigatórios
    if (!treinoId || !exercicioId || !series || !repeticoes) {
      throw new Error("treinoId, exercicioId, series e repeticoes são obrigatórios.");
    }

    // Validação 2: valores numéricos positivos
    if (series <= 0 || repeticoes <= 0) {
      throw new Error("Séries e repetições devem ser maiores que zero.");
    }

    if (cargaKg !== undefined && cargaKg !== null && cargaKg < 0) {
      throw new Error("Carga não pode ser negativa.");
    }

    // Validação 3: treino existe?
    const treino = TreinosModel.buscarPorId(treinoId);
    if (!treino) throw new Error("Treino não encontrado.");

    // Validação 4: exercício existe?
    const exercicio = ExerciciosModel.buscarPorId(exercicioId);
    if (!exercicio) throw new Error("Exercício não encontrado.");

    // Validação 5: exercício já está no treino?
    const duplicata = ItensTreinoModel.buscarPorTreinoEExercicio(treinoId, exercicioId);
    if (duplicata) throw new Error("Este exercício já está neste treino.");

    return ItensTreinoModel.inserir({ treinoId, exercicioId, series, repeticoes, cargaKg });
  },

  remover(id) {
    const item = ItensTreinoModel.buscarPorId(id);
    if (!item) throw new Error("Item de treino não encontrado.");

    ItensTreinoModel.remover(id);
    return { mensagem: "Item removido do treino com sucesso." };
  },
};