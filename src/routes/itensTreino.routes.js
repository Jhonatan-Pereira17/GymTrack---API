// src/routes/itensTreino.routes.js
import { Router } from "express";
import { ItensTreinoController } from "../controllers/itensTreino.controller.js";

const router = Router();

// Lista todos os itens de um treino específico
router.get("/treino/:treinoId", ItensTreinoController.listarPorTreino);

// Adiciona exercício ao treino
router.post("/", ItensTreinoController.adicionar);

// Remove item do treino
router.delete("/:id", ItensTreinoController.remover);

export default router;