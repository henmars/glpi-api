// src/routes/reservasRoutes.js
import express from "express";
import {
  getReservas,
  getReservaById,
  createReserva,
  updateReserva,
  deleteReserva
} from "../controllers/reservasController.js";
import { verifyToken } from "../middlewares/authMiddleware.js"; // 🛡️ Protección con JWT

const router = express.Router();

/**
 * @route   GET /api/reservas
 * @desc    Lista todas las reservas
 * @access  Privado (requiere token)
 */
router.get("/", verifyToken, getReservas);

/**
 * @route   GET /api/reservas/:id
 * @desc    Obtiene una reserva por ID
 * @access  Privado (requiere token)
 */
router.get("/:id", verifyToken, getReservaById);

/**
 * @route   POST /api/reservas
 * @desc    Crea una nueva reserva
 * @access  Privado (requiere token)
 */
router.post("/", verifyToken, createReserva);

/**
 * @route   PUT /api/reservas/:id
 * @desc    Actualiza una reserva existente
 * @access  Privado (requiere token)
 */
router.put("/:id", verifyToken, updateReserva);

/**
 * @route   DELETE /api/reservas/:id
 * @desc    Elimina una reserva
 * @access  Privado (requiere token)
 */
router.delete("/:id", verifyToken, deleteReserva);

export default router;
