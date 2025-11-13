// src/routes/usuariosRoutes.js
import express from "express";
import {
  getUsuarios,
  getUsuarioById,
  getUsuariosByPerfil,
} from "../controllers/usuariosController.js";
import { verifyToken } from "../middlewares/authMiddleware.js"; // 🛡️ Protección con JWT

const router = express.Router();

/**
 * @route   GET /api/usuarios
 * @desc    Obtiene todos los usuarios activos
 * @access  Privado (requiere token)
 */
router.get("/", verifyToken, getUsuarios);

/**
 * @route   GET /api/usuarios/:id
 * @desc    Obtiene un usuario por su ID
 * @access  Privado (requiere token)
 */
router.get("/:id", verifyToken, getUsuarioById);

/**
 * @route   GET /api/usuarios/perfil/:profile_id
 * @desc    Obtiene los usuarios filtrados por perfil
 * @access  Privado (requiere token)
 */
router.get("/perfil/:profile_id", verifyToken, getUsuariosByPerfil);

export default router;
