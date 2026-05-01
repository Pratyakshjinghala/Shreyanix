import express from "express";
import {
  getPublishedBlogs,
  getBlogBySlug,
} from "../controllers/blog.controller.js";

const router = express.Router();

// Public routes
router.get("/", getPublishedBlogs);
router.get("/:slug", getBlogBySlug);

export default router;
