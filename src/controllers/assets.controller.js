import { AssetModel } from "../models/mongoose/asset.model.js";

export const createAsset = async (req, res) => {
  try {
    // TODO: crear asset (usuario autenticado)

    const newAsset = new AssetModel(req.vData);
    await newAsset.save();
    return res.status(201).json({
      ok: true,
      msg: "Asset creado correctamente",
      data: newAsset,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};

export const getAllAssets = async (_req, res) => {
  try {
    // TODO: listar assets con el responsible y sus categories (populate) (solo admin)

    const assets = await AssetModel.find().populate("responsible categories");
    return res.status(200).json({
      ok: true,
      msg: "Assets obtenidos correctamente",
      data: assets,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};

export const getMyAssets = async (req, res) => {
  try {
    // TODO: assets con sus categories (populate) del usuario logueado (solo si el usuario logueado es responsible de assets)
    return res.status(200).json({ data: myAssets });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};

export const deleteAsset = async (req, res) => {
  try {
    await AssetModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      ok: true,
      msg: "Asset eliminado correctamente",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};
