// src/routes/treinos.routes.js
import { Router } from "express";
import { TreinosController } from "../controllers/treinos.controller.js";

const router = Router();

router.get("/",       TreinosController.listar);
router.get("/:id",    TreinosController.buscarPorId);
router.post("/",      TreinosController.criar);
router.delete("/:id", TreinosController.remover);

export default router;