import { body } from "express-validator";

export const createUserValidation = [
  body("username")
    .isString()
    .withMessage("El username debe ser un string")
    .isLength({ min: 3, max: 20 })
    .withMessage("El username debe tener entre 3 y 20 caracteres")
    .trim()
    .escape(),

  body("email")
    .isEmail()
    .withMessage("Debe ser un email válido")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("La contraseña debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),

  body("role")
    .optional()
    .isIn(["secretary", "administrator"])
    .withMessage("El rol debe ser 'secretary' o 'administrator'"),

  body("profile.employee_number")
    .isString()
    .withMessage("El número de empleado debe ser un string")
    .notEmpty()
    .withMessage("El número de empleado es requerido")
    .trim(),

  body("profile.first_name")
    .isString()
    .withMessage("El nombre debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres")
    .isAlpha()
    .withMessage("El nombre debe contener solo letras")
    .trim()
    .escape(),

  body("profile.last_name")
    .isString()
    .withMessage("El apellido debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres")
    .isAlpha()
    .withMessage("El apellido debe contener solo letras")
    .trim()
    .escape(),

  body("profile.phone")
    .optional()
    .isString()
    .withMessage("El teléfono debe ser un string")
    .trim()
    .escape(),
];

export const updateUserValidation = [
  body("username")
    .optional()
    .isString()
    .withMessage("El username debe ser un string")
    .isLength({ min: 3, max: 20 })
    .withMessage("El username debe tener entre 3 y 20 caracteres")
    .trim(),

  body("email")
    .optional()
    .isEmail()
    .withMessage("Debe ser un email válido")
    .normalizeEmail(),

  body("password")
    .optional()
    .isString()
    .withMessage("La contraseña debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),

  body("role")
    .optional()
    .isIn(["secretary", "administrator"])
    .withMessage("El rol debe ser 'secretary' o 'administrator'"),

  body("profile.employee_number")
    .optional()
    .isString()
    .withMessage("El número de empleado debe ser un string")
    .notEmpty()
    .withMessage("El número de empleado no puede estar vacío")
    .trim(),

  body("profile.first_name")
    .optional()
    .isString()
    .withMessage("El nombre debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres")
    .trim(),

  body("profile.last_name")
    .optional()
    .isString()
    .withMessage("El apellido debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres")
    .trim(),

  body("profile.phone")
    .optional()
    .isString()
    .withMessage("El teléfono debe ser un string")
    .trim(),
];
