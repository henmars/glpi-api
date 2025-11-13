// src/routes/authRoutes.js
import express from "express";
import { login } from "../controllers/authController.js";

const router = express.Router();

/**
 * @route   POST /api/auth/login
 * @desc    Autentica al usuario y devuelve un token JWT
 * @access  Público
 */
router.post("/login", login);

export default router;
