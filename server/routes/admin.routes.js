import express from "express";
import { loginAdmin, getMe } from "../controllers/auth.controller.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", loginAdmin);
router.get("/me", protectAdmin, getMe);

export default router;
