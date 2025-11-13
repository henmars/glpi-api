// src/controllers/authController.js
import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const login = async (req, res) => {
  const { name, password } = req.body;

  try {
    const [rows] = await pool.query(
      `SELECT 
        id,
        name,
        password,
        realname,
        firstname,
        is_active,
        is_deleted,
        profiles_id,
        entities_id
      FROM glpi_users
      WHERE name = ?
      LIMIT 1`,
      [name]
    );

    if (!rows.length) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const user = rows[0];

    if (user.is_deleted) {
      return res.status(403).json({ error: "El usuario está eliminado" });
    }

    if (!user.is_active) {
      return res.status(403).json({ error: "El usuario está inactivo" });
    }

    // 🔐 Comparar contraseñas (bcrypt o texto plano)
    let isMatch = false;
    try {
      isMatch = await bcrypt.compare(password, user.password);
    } catch {
      isMatch = user.password === password;
    }

    if (!isMatch) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    // 🔑 Generar token JWT con información útil
    const token = jwt.sign(
      {
        id: user.id,
        username: user.name,
        perfil: user.profiles_id,
        entidad: user.entities_id,
        role: user.profiles_id, // 👈 se incluye "role" para usar en verifyRole()
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    // ✅ Respuesta
    res.status(200).json({
      message: "Inicio de sesión exitoso",
      token,
      user: {
        id: user.id,
        username: user.name,
        nombre: user.firstname,
        apellido: user.realname,
        perfil: user.profiles_id,
        entidad: user.entities_id,
      },
    });
  } catch (error) {
    console.error("❌ Error en login:", error);
    res.status(500).json({ error: "Error interno del servidor" });
  }
};
