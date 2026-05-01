import { useEffect, useState } from "react";

const BlogForm = ({ initialData = {}, onSubmit, loading }) => {
  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    content: "",
    metaTitle: "",
    metaDescription: "",
    status: "draft",
    featuredImage: {
      url: "",
      public_id: "",
      alt: "",
    },
  });

  const [uploading, setUploading] = useState(false);

  /* ================= LOAD EDIT DATA ================= */
  useEffect(() => {
    if (initialData?._id) {
      setForm({
        title: initialData.title || "",
        shortDescription: initialData.shortDescription || "",
        content: initialData.content || "",
        metaTitle: initialData.metaTitle || "",
        metaDescription: initialData.metaDescription || "",
        status: initialData.status || "draft",
        featuredImage: initialData.featuredImage || {
          url: "",
          public_id: "",
          alt: "",
        },
      });
    }
  }, [initialData]);

  /* ================= INPUT HANDLER ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  /* ================= CLOUDINARY UPLOAD (PROJECT STYLE) ================= */
  const handleImageUpload = async (file) => {
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append(
      "upload_preset",
      import.meta.env.VITE_CLOUDINARY_PRESET
    );
    formData.append(
      "cloud_name",
      import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    );

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${
          import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
        }/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      setForm((p) => ({
        ...p,
        featuredImage: {
          ...p.featuredImage,
          url: data.secure_url,
          public_id: data.public_id,
        },
      }));
    } catch (err) {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  /* ================= UI ================= */
  return (
    <form
      onSubmit={submitHandler}
      className="bg-gradient-to-br from-[#0A1931] to-[#102B46]
      rounded-xl p-6 md:p-8 shadow-xl space-y-5"
    >
      <h2 className="text-xl font-semibold text-white">
        {initialData?._id ? "Edit Blog" : "Add New Blog"}
      </h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Blog Title"
        required
        className="w-full bg-transparent border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      />

      <textarea
        name="shortDescription"
        value={form.shortDescription}
        onChange={handleChange}
        placeholder="Short Description"
        required
        className="w-full bg-transparent border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      />

      <textarea
        name="content"
        value={form.content}
        onChange={handleChange}
        placeholder="Full Blog Content"
        rows={6}
        required
        className="w-full bg-transparent border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      />

      {/* IMAGE UPLOAD */}
      <div className="space-y-3">
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            handleImageUpload(e.target.files[0])
          }
          className="text-white"
        />

        {uploading && (
          <p className="text-sm text-gray-400">
            Uploading image...
          </p>
        )}

        {form.featuredImage.url && (
          <img
            src={form.featuredImage.url}
            alt="preview"
            className="h-32 rounded-md"
          />
        )}

        <input
          value={form.featuredImage.alt}
          onChange={(e) =>
            setForm((p) => ({
              ...p,
              featuredImage: {
                ...p.featuredImage,
                alt: e.target.value,
              },
            }))
          }
          placeholder="Image Alt Text"
          className="w-full bg-transparent border border-[#1E3A5F]
          rounded-md px-4 py-2 text-white"
        />
      </div>

      <input
        name="metaTitle"
        value={form.metaTitle}
        onChange={handleChange}
        placeholder="SEO Meta Title"
        className="w-full bg-transparent border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      />

      <textarea
        name="metaDescription"
        value={form.metaDescription}
        onChange={handleChange}
        placeholder="SEO Meta Description"
        className="w-full bg-transparent border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      />

      {/* STATUS */}
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="w-full bg-[#0A1931] border border-[#1E3A5F]
        rounded-md px-4 py-2 text-white"
      >
        <option value="draft">Draft</option>
        <option value="published">Published</option>
      </select>

      <button
        disabled={loading || uploading}
        className="px-6 py-2 rounded-md
        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
        text-white font-semibold"
      >
        {loading ? "Saving..." : "Save Blog"}
      </button>
    </form>
  );
};

export default BlogForm;
