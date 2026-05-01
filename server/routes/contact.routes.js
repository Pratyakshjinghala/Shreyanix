import express from "express";
import {
  createContact,
  getContacts,
  getContactById,
} from "../controllers/contact.controller.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Public
router.post("/", createContact);

// Admin
router.get("/", protectAdmin, getContacts);
router.get("/:id", protectAdmin, getContactById);

export default router;
