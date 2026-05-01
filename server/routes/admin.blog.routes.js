import express from "express";
import {protectAdmin} from "../middlewares/auth.middleware.js";
import {
  createBlog,
  getAllBlogsAdmin,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";

const router = express.Router();

// Admin protected routes
router.use(protectAdmin);

router.post("/", createBlog);
router.get("/", getAllBlogsAdmin);
router.put("/:id", updateBlog);
router.delete("/:id", deleteBlog);

export default router;
