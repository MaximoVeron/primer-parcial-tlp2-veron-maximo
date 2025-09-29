import { body } from "express-validator";

export const createAssetValidation = [
  body("responsible").isMongoId().withMessage("ID de responsable inválido"),

  body("inventoryNumber")
    .notEmpty()
    .withMessage("Número de inventario requerido")
    .trim(),

  body("description")
    .isLength({ min: 10, max: 500 })
    .withMessage("Descripción entre 10 y 500 caracteres")
    .trim(),

  body("brand")
    .isLength({ min: 2, max: 100 })
    .withMessage("Marca entre 2 y 100 caracteres")
    .trim(),

  body("model")
    .isLength({ min: 2, max: 100 })
    .withMessage("Modelo entre 2 y 100 caracteres")
    .trim(),

  body("status")
    .optional()
    .isIn(["good", "regular", "bad", "out_of_service"])
    .withMessage("Estado inválido"),

  body("category")
    .isArray({ min: 1 })
    .withMessage("Debe seleccionar al menos una categoría"),
];
