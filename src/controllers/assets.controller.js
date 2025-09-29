import { AssetModel } from "../models/mongoose/asset.model.js";

export const createAsset = async (req, res) => {
  try {
    const newAsset = new AssetModel(req.vData);
    await newAsset.save();
    return res.status(201).json({
      ok: true,
      msg: "Asset creado",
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
    const assets = await AssetModel.find()
      .populate("responsible", "username email profile")
      .populate("category", "name description");

    return res.status(200).json({
      ok: true,
      msg: "Lista de assets",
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
    const myAssets = await AssetModel.find({
      responsible: req.user.id,
    }).populate("category", "name");

    return res.status(200).json({
      ok: true,
      data: myAssets,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};

export const deleteAsset = async (req, res) => {
  try {
    const asset = await AssetModel.findById(req.params.id);
    if (!asset) {
      return res.status(404).json({
        ok: false,
        msg: "Asset no encontrado",
      });
    }

    if (asset.responsible.toString() !== req.user.id) {
      return res.status(403).json({
        ok: false,
        msg: "No autorizado",
      });
    }

    await AssetModel.findByIdAndDelete(req.params.id);
    return res.status(200).json({
      ok: true,
      msg: "Asset eliminado",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      msg: "Error interno del servidor",
    });
  }
};
