import { Router } from "express";
import { showBearBuilder } from "../controllers/bearController.js";

const router = Router();

router.get("/", showBearBuilder);

export default router;