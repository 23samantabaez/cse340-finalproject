import { Router } from "express";

import {
  showCreateOrder,
  createOrder,
  showOrderDetails,
  showCustomerOrders
} from "../controllers/orderController.js";

import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/new", requireAuth, showCreateOrder);

router.post("/", requireAuth, createOrder);

router.get("/", requireAuth, showCustomerOrders);

router.get("/:id", requireAuth, showOrderDetails);

export default router;