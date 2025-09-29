import { Schema, Types, model } from "mongoose";

// TODO: completar relaciones embebidas y referenciadas

const AssetSchema = new Schema(
  {
    inventoryNumber: { type: String, required: true, unique: true },
    description: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 500,
    },
    information: {
      brand: { type: String, required: true, minlength: 2, maxlength: 100 },
      model: { type: String, required: true, minlength: 2, maxlength: 100 },
      status: {
        type: String,
        enum: ["good", "regular", "bad", "out_of_service"],
        default: "good",
      },
      acquisitionDate: { type: Date, required: true },
      acquisitionValue: { type: Number, required: true, min: 0 },
    },
    category: {
      type: Types.ObjectId,
      ref: "Category",
    },
  },
  { timestamps: true }
);

export const AssetModel = model("Asset", AssetSchema);
// se referencio el modelo de categoria y se embebio la informacion del asset dentro del documento
