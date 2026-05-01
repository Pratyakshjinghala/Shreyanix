import { useEffect, useState } from "react";
import {
  getAllBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../api/blog.api";
import BlogForm from "../components/BlogForm";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadBlogs = async () => {
    const res = await getAllBlogs();
    setBlogs(res.data);
  };

  useEffect(() => {
    loadBlogs();
  }, []);

  const handleCreate = async (data) => {
    setLoading(true);
    await createBlog(data);
     setEditing(null); 
    setLoading(false);
    loadBlogs();
  };

  const handleUpdate = async (data) => {
    setLoading(true);
    await updateBlog(editing._id, data);
    setEditing(null);
    setLoading(false);
    loadBlogs();
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this blog?")) {
      await deleteBlog(id);
      loadBlogs();
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Blogs</h1>

      <BlogForm
        initialData={editing}
        onSubmit={editing ? handleUpdate : handleCreate}
        loading={loading}
      />

      <hr className="my-8" />

      <ul className="space-y-3">
        {blogs.map((b) => (
          <li
            key={b._id}
            className="p-3 border flex justify-between"
          >
            <span>
              {b.title} —{" "}
              <small className="opacity-70">{b.status}</small>
            </span>

            <div className="space-x-2">
              <button
                onClick={() => setEditing(b)}
                className="px-3 py-1 bg-yellow-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(b._id)}
                className="px-3 py-1 bg-red-600"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
