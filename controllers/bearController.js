import { getAllFurColors } from "../models/furColorModel.js";
import { getAllOutfits } from "../models/outfitModel.js";
import { getAllAccessories } from "../models/accessoryModel.js";

import {
  createBear,
  getBearByIdForUser
} from "../models/bearModel.js";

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

export async function saveBear(req, res, next) {
  try {
    const {
      bearName,
      furColorId,
      outfitId,
      accessoryId
    } = req.body;

    const name = bearName?.trim();
    const furColor = Number(furColorId);
    const outfit = Number(outfitId);
    const accessory = Number(accessoryId);

    if (
      !name ||
      !Number.isInteger(furColor) ||
      !Number.isInteger(outfit) ||
      !Number.isInteger(accessory)
    ) {
      const error = new Error("Please complete all bear customization fields.");
      error.status = 400;
      return next(error);
    }

    const bear = await createBear({
      userId: req.session.user.id,
      name,
      furColorId: furColor,
      outfitId: outfit,
      accessoryId: accessory
    });

    res.redirect(`/bears/${bear.id}`);
  } catch (error) {
    next(error);
  }
}

export async function showSavedBear(req, res, next) {
  try {
    const bearId = Number(req.params.id);
    const userId = req.session.user.id;

    const bear = await getBearByIdForUser(bearId, userId);

    if (!bear) {
      const error = new Error("Bear not found.");
      error.status = 404;
      return next(error);
    }

    res.render("bears/show", {
      title: bear.name,
      bear
    });
  } catch (error) {
    next(error);
  }
}