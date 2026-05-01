import express from "express";
import {
  getPublicJobs,
  getJobBySlug,
} from "../controllers/job.controller.js";
import { applyJob } from "../controllers/jobApplication.controller.js";

const router = express.Router();

router.get("/", getPublicJobs);
router.get("/:slug", getJobBySlug);
router.post("/apply", applyJob);

export default router;
