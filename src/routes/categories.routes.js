import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
} from "../controllers/categories.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";
import { applyValidates } from "../middlewares/validator.middleware.js";

export const categoryRoutes = Router();

// TODO: proteger las rutas con middlewares de autenticación y autorización faltantes

// * crear una categoria (usuario autenticado que sea admin)
categoryRoutes.post(
  "/categories",
  authMiddleware,
  adminMiddleware,
  applyValidates,
  createCategory
);

// * obtener todas las categorias (usuario autenticado)
categoryRoutes.get(
  "/categories",
  authMiddleware,
  adminMiddleware,
  applyValidates,
  getAllCategories
);

// * eliminar una categoria por id (usuario autenticado que sea admin)
categoryRoutes.delete(
  "/categories/:id",
  authMiddleware,
  adminMiddleware,
  applyValidates,
  deleteCategory
);
