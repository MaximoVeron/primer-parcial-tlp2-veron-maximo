import { CategoryModel } from "../models/mongoose/category.model.js";
import { AssetModel } from "../models/mongoose/asset.model.js";

export const createCategory = async (req, res) => {
  try {
    // TODO: crear category (solo admin)

    const newCategory = new CategoryModel(req.vData);
    await newCategory.save();
    return res.status(201).json({
      ok: true,
      msg: "Categoría creada correctamente",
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
    // TODO: listar categories con sus assets (populate inverso) (solo admin)

    const categories = await CategoryModel.find().populate("assets");
    return res.status(200).json({ ok: true, data: categories });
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
      msg: "Categoría eliminada correctamente",
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ ok: false, msg: "Error interno del servidor" });
  }
};
