import express from "express";
import {
  createJob,
  updateJob,
  deleteJob,
  getAllJobsAdmin,
} from "../controllers/job.controller.js";
import { protectAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(protectAdmin);

router.get("/", getAllJobsAdmin);
router.post("/", createJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

export default router;
