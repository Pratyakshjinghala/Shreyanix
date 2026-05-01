import adminApi from "./adminApi";

export const getProjects = () => adminApi.get("/api/projects");

export const createProject = (data) =>
  adminApi.post("/api/projects", data);

export const updateProject = (id, data) =>
  adminApi.put(`/api/projects/${id}`, data);

export const deleteProject = (id) =>
  adminApi.delete(`/api/projects/${id}`);
