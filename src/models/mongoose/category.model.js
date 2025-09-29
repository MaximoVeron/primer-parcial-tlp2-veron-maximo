import { Schema, model } from "mongoose";

// TODO: configurar el virtuals para el populate inverso con assets

const CategorySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 100,
    },
    description: { type: String, maxlength: 500 },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

CategorySchema.virtual("assets", {
  ref: "Asset",
  localField: "_id",
  foreignField: "tags",
});

TagSchema.virtual("articles", {
  ref: "Article",
  localField: "_id",
  foreignField: "tags",
});

export const CategoryModel = model("Category", CategorySchema);
