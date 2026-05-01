import Job from "../models/job.model.js";
import slugify from "slugify";

/* ================= ADMIN ================= */

// CREATE JOB
export const createJob = async (req, res) => {
  const data = req.body;

  const slug = slugify(data.title, { lower: true });

  const job = await Job.create({
    ...data,
    slug,
  });

  res.status(201).json(job);
};

// UPDATE JOB
export const updateJob = async (req, res) => {
  const { id } = req.params;
  const data = req.body;

  if (data.title) {
    data.slug = slugify(data.title, { lower: true });
  }

  const job = await Job.findByIdAndUpdate(id, data, {
    new: true,
  });

  res.json(job);
};

// DELETE JOB
export const deleteJob = async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
};

// ADMIN LIST
export const getAllJobsAdmin = async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
};

/* ================= PUBLIC ================= */

// PUBLIC LIST
export const getPublicJobs = async (req, res) => {
  const jobs = await Job.find({ status: "open" }).sort({
    createdAt: -1,
  });
  res.json(jobs);
};

// JOB DETAIL
export const getJobBySlug = async (req, res) => {
  const job = await Job.findOne({
    slug: req.params.slug,
    status: "open",
  });

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json(job);
};
