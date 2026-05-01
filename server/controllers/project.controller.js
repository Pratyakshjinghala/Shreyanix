import Project from "../models/Project.model.js";

/* ================= ADD PROJECT (ADMIN) ================= */
export const createProject = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      techStack,
      image,
      projectUrl,
      featured,
      seo,
    } = req.body;

    if (
      !title ||
      !subtitle ||
      !description ||
      !techStack ||
      !image?.url ||
      !image?.alt ||
      !seo?.metaTitle ||
      !seo?.metaDescription
    ) {
      return res.status(400).json({
        message: "All required fields must be provided",
      });
    }

    const project = await Project.create({
      title,
      subtitle,
      description,
      techStack,
      image,
      projectUrl,
      featured,
      seo,
    });

    res.status(201).json(project);
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET PROJECTS (PUBLIC) ================= */
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= UPDATE PROJECT (ADMIN) ================= */
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch {
    res.status(500).json({ message: "Update failed" });
  }
};

/* ================= DELETE PROJECT (ADMIN) ================= */
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    await project.deleteOne();
    res.json({ message: "Project deleted successfully" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
};
