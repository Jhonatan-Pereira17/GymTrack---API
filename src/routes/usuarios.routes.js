// src/routes/usuarios.routes.js
import { Router } from "express";
import { UsuariosController } from "../controllers/usuarios.controller.js";

const router = Router();

router.get("/",       UsuariosController.listar);
router.get("/:id",    UsuariosController.buscarPorId);
router.post("/",      UsuariosController.criar);
router.delete("/:id", UsuariosController.remover);

export default router;