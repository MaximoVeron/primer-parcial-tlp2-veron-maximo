import { body } from "express-validator";

export const createCategoryValidation = [
  body("name")
    .isString()
    .withMessage("El nombre debe ser un string")
    .isLength({ min: 3, max: 100 })
    .withMessage("El nombre debe tener entre 3 y 100 caracteres")
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .trim(),

  body("description")
    .optional()
    .isString()
    .withMessage("La descripción debe ser un string")
    .isLength({ max: 500 })
    .withMessage("La descripción no puede superar los 500 caracteres")
    .trim(),
];
