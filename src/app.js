// src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

import { verifyToken } from "./middlewares/authMiddleware.js"; // ✅ Importar middleware de seguridad

import reservasRoutes from "./routes/reservasRoutes.js";
import usuariosRoutes from "./routes/usuariosRoutes.js";
import perfilesRoutes from "./routes/perfilesRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// 🧱 Middlewares globales
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan("dev"));

// 🌐 Rutas públicas
app.use("/api/auth", authRoutes); // 🔓 Login y autenticación pública

// 🔒 Rutas protegidas (requieren token válido)
app.use("/api/reservas", verifyToken, reservasRoutes);
app.use("/api/usuarios", verifyToken, usuariosRoutes);
app.use("/api/perfiles", verifyToken, perfilesRoutes);

// ✅ Ruta raíz
app.get("/", (req, res) => {
  res.send("API GLPI conectada correctamente 🚀");
});

export default app;
