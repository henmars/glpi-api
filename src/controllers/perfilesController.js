// src/controllers/perfilesController.js
import { pool } from "../config/db.js";

/**
 * Obtener todos los perfiles (requiere token válido)
 */
export const getPerfiles = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM glpi_profiles");
    res.json(rows);
  } catch (error) {
    console.error("❌ Error al obtener perfiles:", error);
    res.status(500).json({ error: "Error interno al obtener los perfiles" });
  }
};

/**
 * Obtener un perfil específico (requiere token válido)
 */
export const getPerfilById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM glpi_profiles WHERE id = ?", [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Perfil no encontrado" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("❌ Error al obtener perfil:", error);
    res.status(500).json({ error: "Error interno al obtener el perfil" });
  }
};
