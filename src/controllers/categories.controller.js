import { CategoryModel } from "../models/mongoose/category.model.js";
import { AssetModel } from "../models/mongoose/asset.model.js";

export const createCategory = async (req, res) => {
  try {
    const newCategory = new CategoryModel(req.vData);
    await newCategory.save();
    return res.status(201).json({
      ok: true,
      msg: "Categoría creada",
      data: newCategory,
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ ok: false, msg: "Error interno del servidor" });
  }
};

export const getAllCategories = async (_req, res) => {
  try {
    const categories = await CategoryModel.find().populate("assets");
    return res.status(200).json({
      ok: true,
      msg: "Lista de categorías",
      data: categories,
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ ok: false, msg: "Error interno del servidor" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await AssetModel.updateMany(
      { category: req.params.id },
      { $pull: { category: req.params.id } }
    );
    await CategoryModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      ok: true,
      msg: "Categoría eliminada",
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ ok: false, msg: "Error interno del servidor" });
  }
};
