import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const fetchProjects = () => api.get("/projects");

export const sendContact = (data) =>
  api.post("/contact", data);
// all published blogs (listing)
export const getBlogs = () => api.get("/blogs");

// single blog by slug (detail page)
export const getBlogBySlug = (slug) =>
  api.get(`/blogs/${slug}`);


/* ================= CAREERS / JOBS ================= */

// public jobs listing
export const getPublicJobs = () => api.get("/jobs");

// job detail page
export const getJobBySlug = (slug) =>
  api.get(`/jobs/${slug}`);

// apply job
export const applyJob = (data) =>
  api.post("/jobs/apply", data);

export default api;
