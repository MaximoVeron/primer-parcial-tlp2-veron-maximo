import { Router } from "express";
import {
  createAsset,
  deleteAsset,
  getAllAssets,
  getMyAssets,
} from "../controllers/assets.controller.js";
import { createAssetValidation } from "../middlewares/validations/asset.validations.js";
import { applyValidates } from "../middlewares/validator.middleware.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { adminMiddleware } from "../middlewares/admin.middleware.js";
import { responsibleMiddleware } from "../middlewares/responsible.middleware.js";

export const assetRoutes = Router();

// * crear un recurso (usuario autenticado)
assetRoutes.post(
  "/assets",
  authMiddleware,
  createAssetValidation,
  applyValidates,
  createAsset
);

// * traer todos los recursos (usuario autenticado que sea admin)
assetRoutes.get(
  "/assets",
  authMiddleware,
  adminMiddleware,
  applyValidates,
  getAllAssets
);

// * traer mis recursos (usuario autenticado que sea responsible)
assetRoutes.get(
  "/assets/my-assets",
  authMiddleware,
  applyValidates,
  getMyAssets
);

// * eliminar un recurso por id (usuario autenticado que sea responsible)
assetRoutes.delete(
  "/assets/:id",
  authMiddleware,
  responsibleMiddleware,
  applyValidates,
  deleteAsset
);
