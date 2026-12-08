import { Router } from "express";

import {
  showBearBuilder,
  saveBear,
  showSavedBear
} from "../controllers/bearController.js";

import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", showBearBuilder);

router.post("/", requireAuth, saveBear);

router.get("/:id", requireAuth, showSavedBear);

export default router;