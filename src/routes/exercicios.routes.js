// src/routes/exercicios.routes.js
import { Router } from "express";
import { ExerciciosController } from "../controllers/exercicios.controller.js";

const router = Router();

router.get("/",       ExerciciosController.listar);
router.get("/:id",    ExerciciosController.buscarPorId);
router.post("/",      ExerciciosController.criar);
router.delete("/:id", ExerciciosController.remover);

export default router;