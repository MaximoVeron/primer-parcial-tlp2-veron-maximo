import { body } from "express-validator";

export const registerValidation = [
  body("username")
    .isString()
    .withMessage("El username debe ser un string")
    .isLength({ min: 3, max: 20 })
    .withMessage("El username debe tener entre 3 y 20 caracteres")
    .isAlphanumeric()
    .withMessage("El username solo puede contener letras y números")
    .notEmpty()
    .withMessage("El username es obligatorio")
    .trim(),

  body("email")
    .isEmail()
    .withMessage("Debe ser un email válido")
    .notEmpty()
    .withMessage("El email es obligatorio")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("La contraseña debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage(
      "La contraseña debe contener al menos una mayúscula, una minúscula y un número"
    )
    .notEmpty()
    .withMessage("La contraseña es obligatoria"),

  body("role")
    .isIn(["secretary", "administrator"])
    .withMessage("El rol debe ser 'secretary' o 'administrator'")
    .notEmpty()
    .withMessage("El rol es obligatorio"),

  body("profile.employee_number")
    .isString()
    .withMessage("El número de empleado debe ser un string")
    .notEmpty()
    .withMessage("El número de empleado es obligatorio")
    .trim(),

  body("profile.first_name")
    .isString()
    .withMessage("El nombre debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres")
    .isAlpha()
    .withMessage("El nombre debe contener solo letras")
    .notEmpty()
    .withMessage("El nombre es obligatorio")
    .trim(),

  body("profile.last_name")
    .isString()
    .withMessage("El apellido debe ser un string")
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres")
    .isAlpha()
    .withMessage("El apellido debe contener solo letras")
    .notEmpty()
    .withMessage("El apellido es obligatorio")
    .trim(),

  body("profile.phone")
    .optional()
    .isMobilePhone("es-AR")
    .withMessage("El teléfono debe tener un formato válido")
    .trim(),
];

export const loginValidation = [
  body("email")
    .isEmail()
    .withMessage("Debe ser un email válido")
    .notEmpty()
    .withMessage("El email es obligatorio")
    .normalizeEmail(),

  body("password")
    .isString()
    .withMessage("La contraseña debe ser un string")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres")
    .notEmpty()
    .withMessage("La contraseña es obligatoria"),
];
