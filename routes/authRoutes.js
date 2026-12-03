import { Router } from "express";

import {
  showRegister,
  showLogin,
  register,
  login,
  logout
} from "../controllers/authController.js";

const router = Router();

router.get("/register", showRegister);
router.post("/register", register);

router.get("/login", showLogin);
router.post("/login", login);

router.post("/logout", logout);

export default router;