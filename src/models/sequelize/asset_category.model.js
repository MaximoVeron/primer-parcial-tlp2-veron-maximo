import { DataTypes } from "sequelize";
import { AssetModel } from "./asset.model";

export const AssetCategoryModel = sequelize.define("AssetCategory", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
});

// TODO: completar relaciones muchos a muchos entre Asset y Category mediante AssetCategory.
// * N:M Asset ↔ Category through AssetCategory
// * 'categories' (Asset) y 'assets' (Category)
AssetModel.belongsToMany(AssetModel, {
  through: AssetCategoryModel,
  foreignKey: "assetId",
  otherKey: "categoryId",
  as: "categories",
  onDelete: "CASCADE",
});
AssetModel.belongsToMany(AssetModel, {
  through: AssetCategoryModel,
  foreignKey: "categoryId",
  otherKey: "assetId",
  as: "assets",
  onDelete: "CASCADE",
});
