// src/controllers/usuariosController.js
import { pool } from "../config/db.js";
import jwt from "jsonwebtoken";

/**
 * ✅ Middleware para verificar token JWT
 */
const verificarToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Token requerido" });

  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err)
      return res.status(403).json({ error: "Token inválido o expirado" });
    req.user = decoded;
    next();
  });
};

/**
 * 🔹 GET /api/usuarios
 * Lista los usuarios activos y no eliminados
 * Protegido con autenticación JWT
 */
export const getUsuarios = [
  verificarToken,
  async (req, res) => {
    try {
      const [rows] = await pool.query(`
        SELECT
          id,
          name AS usuario,
          realname AS apellido,
          firstname AS nombre,
          phone,
          mobile,
          locations_id,
          language,
          is_active,
          last_login,
          profiles_id,
          entities_id,
          comment,
          nickname,
          timezone
        FROM glpi_users
        WHERE is_deleted = 0
        ORDER BY id DESC
        LIMIT 100
      `);

      res.json(rows);
    } catch (err) {
      console.error("❌ Error al obtener usuarios:", err);
      res.status(500).json({ error: "Error interno al consultar usuarios" });
    }
  },
];

/**
 * 🔹 GET /api/usuarios/:id
 * Obtiene un usuario específico por su ID
 * Protegido con autenticación JWT
 */
export const getUsuarioById = [
  verificarToken,
  async (req, res) => {
    try {
      const [rows] = await pool.query(
        `
        SELECT
          id,
          name AS usuario,
          realname AS apellido,
          firstname AS nombre,
          phone,
          mobile,
          locations_id,
          language,
          is_active,
          last_login,
          profiles_id,
          entities_id,
          comment,
          nickname,
          timezone
        FROM glpi_users
        WHERE id = ? AND is_deleted = 0
        `,
        [req.params.id]
      );

      if (rows.length === 0) {
        return res.status(404).json({ error: "Usuario no encontrado" });
      }

      res.json(rows[0]);
    } catch (err) {
      console.error("❌ Error al obtener usuario:", err);
      res.status(500).json({ error: "Error interno al consultar usuario" });
    }
  },
];

/**
 * 🔹 GET /api/usuarios/perfil/:profiles_id
 * Filtra usuarios por tipo de perfil (docente, técnico, admin, etc.)
 * Protegido con autenticación JWT
 */
export const getUsuariosByPerfil = [
  verificarToken,
  async (req, res) => {
    try {
      const [rows] = await pool.query(
        `
        SELECT
          id,
          name AS usuario,
          realname AS apellido,
          firstname AS nombre,
          profiles_id,
          is_active,
          last_login
        FROM glpi_users
        WHERE profiles_id = ? AND is_deleted = 0
        `,
        [req.params.profiles_id]
      );

      res.json(rows);
    } catch (err) {
      console.error("❌ Error al obtener usuarios por perfil:", err);
      res.status(500).json({ error: "Error interno al consultar usuarios" });
    }
  },
];
