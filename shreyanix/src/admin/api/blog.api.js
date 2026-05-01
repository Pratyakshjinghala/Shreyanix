import adminApi from "./adminApi";

// GET all blogs (admin)
export const getAllBlogs = () =>
  adminApi.get("/api/admin/blogs");

// CREATE blog
export const createBlog = (data) =>
  adminApi.post("/api/admin/blogs", data);

// UPDATE blog
export const updateBlog = (id, data) =>
  adminApi.put(`/api/admin/blogs/${id}`, data);

// DELETE blog
export const deleteBlog = (id) =>
  adminApi.delete(`/api/admin/blogs/${id}`);
