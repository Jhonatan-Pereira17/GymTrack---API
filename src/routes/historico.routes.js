// src/routes/historico.routes.js
import { Router } from "express";
import { HistoricoController } from "../controllers/historico.controller.js";

const router = Router();

// GET /api/historico            → lista tudo
// GET /api/historico?usuarioId=1 → filtra por usuário
router.get("/",  HistoricoController.listar);

// POST /api/historico → registra treino realizado
router.post("/", HistoricoController.registrar);

export default router;