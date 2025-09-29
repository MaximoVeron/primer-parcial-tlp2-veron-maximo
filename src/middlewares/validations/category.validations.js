import { body } from "express-validator";

export const createCategoryValidation = [
  body("name")
    .isLength({ min: 3, max: 100 })
    .withMessage("Nombre entre 3 y 100 caracteres")
    .trim(),

  body("description")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Máximo 500 caracteres")
    .trim(),
];
