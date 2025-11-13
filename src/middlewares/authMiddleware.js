// src/middlewares/authMiddleware.js
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

/**
 * 🧩 Middleware que valida el token JWT
 */
export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Token no proporcionado o formato inválido" });
    }

    const token = authHeader.split(" ")[1];

    // 🔐 Verificamos el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Guardamos los datos del usuario autenticado en la solicitud
    req.user = {
      id: decoded.id,
      username: decoded.username,
      perfil: decoded.perfil,
      entidad: decoded.entidad,
      exp: decoded.exp,
    };

    next();
  } catch (error) {
    console.error("❌ Error de autenticación:", error.message);
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
};

/**
 * 🔐 Middleware adicional para verificar roles o perfiles
 * Puedes usarlo así:
 * router.get("/admin", verifyToken, verifyRole(["admin", "superadmin"]), ...)
 */
export const verifyRole = (roles = []) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }

    if (typeof roles === "string") roles = [roles];

    // En GLPI, podrías mapear `perfil` a un rol si lo deseas
    const userRole = req.user.perfil;

    if (roles.length && !roles.includes(userRole)) {
      return res.status(403).json({ error: "No tienes permisos suficientes" });
    }

    next();
  };
};
