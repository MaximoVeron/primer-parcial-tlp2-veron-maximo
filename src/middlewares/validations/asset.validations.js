import { body } from "express-validator";

export const createAssetValidation = [
  body("responsible")
    .isMongoId()
    .withMessage("El ID del responsable debe ser un ObjectId válido")
    .notEmpty()
    .withMessage("El responsable es obligatorio"),

  body("inventoryNumber")
    .isString()
    .withMessage("El número de inventario debe ser un string")
    .notEmpty()
    .withMessage("El número de inventario es obligatorio")
    .trim(),

  body("description")
    .isString()
    .withMessage("La descripción debe ser un string")
    .isLength({ min: 10, max: 500 })
    .withMessage("La descripción debe tener entre 10 y 500 caracteres")
    .notEmpty()
    .withMessage("La descripción es obligatoria")
    .trim(),

  body("brand")
    .isString()
    .withMessage("La marca debe ser un string")
    .isLength({ min: 2, max: 100 })
    .withMessage("La marca debe tener entre 2 y 100 caracteres")
    .notEmpty()
    .withMessage("La marca es obligatoria")
    .trim(),

  body("model")
    .isString()
    .withMessage("El modelo debe ser un string")
    .isLength({ min: 2, max: 100 })
    .withMessage("El modelo debe tener entre 2 y 100 caracteres")
    .notEmpty()
    .withMessage("El modelo es obligatorio")
    .trim(),

  body("status")
    .optional()
    .isIn(["good", "regular", "bad", "out_of_service"])
    .withMessage("El estado debe ser: good, regular, bad o out_of_service"),

  body("category")
    .isArray({ min: 1 })
    .withMessage("Las categorías deben ser un array con al menos una categoría")
    .withMessage("Todas las categorías deben ser ObjectIds válidos"),

  body("acquisitionValue")
    .isNumeric()
    .withMessage("El valor de adquisición debe ser un número"),
];
