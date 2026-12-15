import { Router } from "express";

import { showCustomerDashboard } from "../controllers/dashboardController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, showCustomerDashboard);

export default router;