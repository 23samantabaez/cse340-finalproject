import { getAllFurColors } from "../models/furColorModel.js";
import { getAllOutfits } from "../models/outfitModel.js";
import { getAllAccessories } from "../models/accessoryModel.js";

export async function showBearBuilder(req, res, next) {
  try {
    const [furColors, outfits, accessories] = await Promise.all([
      getAllFurColors(),
      getAllOutfits(),
      getAllAccessories()
    ]);

    res.render("bears/index", {
      title: "Build Your Bear",
      furColors,
      outfits,
      accessories
    });
  } catch (error) {
    next(error);
  }
}