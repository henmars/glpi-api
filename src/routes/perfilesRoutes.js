// src/routes/perfilesRoutes.js
import express from "express";
import { getPerfiles, getPerfilById } from "../controllers/perfilesController.js";
import { verifyToken } from "../middlewares/authMiddleware.js"; // 🛡️ Importamos el middleware de autenticación

const router = express.Router();

/**
 * @route   GET /api/perfiles
 * @desc    Obtiene todos los perfiles disponibles
 * @access  Privado (requiere token)
 */
router.get("/", verifyToken, getPerfiles);

/**
 * @route   GET /api/perfiles/:id
 * @desc    Obtiene un perfil específico por ID
 * @access  Privado (requiere token)
 */
router.get("/:id", verifyToken, getPerfilById);

export default router;
