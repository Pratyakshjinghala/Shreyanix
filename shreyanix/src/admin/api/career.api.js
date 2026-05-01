import adminApi from "./adminApi";

export const getAllJobs = () =>
  adminApi.get("/api/admin/jobs");

export const createJob = (data) =>
  adminApi.post("/api/admin/jobs", data);

export const updateJob = (id, data) =>
  adminApi.put(`/api/admin/jobs/${id}`, data);

export const deleteJob = (id) =>
  adminApi.delete(`/api/admin/jobs/${id}`);
