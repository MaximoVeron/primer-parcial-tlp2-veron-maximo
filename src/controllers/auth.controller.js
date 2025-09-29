import { comparePassword, hashPassword } from "../helpers/bcrypt.helper.js";
import { generateToken } from "../helpers/jwt.helper.js";
import { UserModel } from "../models/mongoose/user.model.js";

export const registerUser = async (req, res) => {
  const validateData = req.vData;
  try {
    const securePassword = await hashPassword(validateData.password);
    const newUser = new UserModel({
      ...validateData,
      password: securePassword,
    });
    await newUser.save();
    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(404).json({ message: "Credenciales invalidas" });
    }
    const passwordExist = await comparePassword(password, user.password);
    if (!passwordExist) {
      return res.status(404).json({ message: "Credenciales invalidas" });
    }
    const newToken = generateToken({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
    res.cookie("token", newToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.json({ message: "Login exitoso" });
  } catch (error) {
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await UserModel.findById(userId);
    return res.status(200).json(user.profile);
  } catch (error) {
    return res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const logout = async (_req, res) => {
  res.clearCookie("token");
  return res.status(204).json({ msg: "Sesión cerrada correctamente" });
};
