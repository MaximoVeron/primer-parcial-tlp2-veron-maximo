import { Router } from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  logout,
} from "../controllers/auth.controller.js";
import { applyValidates } from "../middlewares/validator.middleware.js";
import {
  loginValidation,
  registerValidation,
} from "../middlewares/validations/auth.validations.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

export const authRoutes = Router();

// TODO: proteger las rutas con middlewares de autenticación y autorización faltantes (si fuera necesario)

// * registrar un usuario (publico)
authRoutes.post(
  "/auth/register",
  registerValidation,
  applyValidates,
  registerUser
);

// * loguearse (publico)
authRoutes.post("/auth/login", loginValidation, applyValidates, loginUser);

// * obtener perfil (usuario autenticado)
authRoutes.get("/auth/profile", authMiddleware, applyValidates, getProfile);

// * cerrar sesión (usuario autenticado)
authRoutes.post("/auth/logout", authMiddleware, logout);
