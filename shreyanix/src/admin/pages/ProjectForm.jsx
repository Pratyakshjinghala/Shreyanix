import { useState, useEffect } from "react";
import {
  createProject,
  updateProject,
} from "../api/projectApi";

const CLOUD_NAME = "dzluw6z08";
const UPLOAD_PRESET = "admin_products";

const emptyForm = {
  title: "",
  subtitle: "",
  description: "",
  techStack: "",
  projectUrl: "",
  image: null,
  imageAlt: "",
  metaTitle: "",
  metaDescription: "",
};

const ProjectForm = ({ editingProject, onSuccess, onCancel }) => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

 useEffect(() => {
  if (editingProject) {
    setForm({
      title: editingProject.title || "",
      subtitle: editingProject.subtitle || "",
      description: editingProject.description || "",
      techStack: editingProject.techStack?.join(", ") || "",
      projectUrl: editingProject.projectUrl || "",
      image: editingProject.image || null,
      imageAlt: editingProject.image?.alt || "",
      metaTitle: editingProject.seo?.metaTitle || "",
      metaDescription: editingProject.seo?.metaDescription || "",
    });
  }
}, [editingProject]);

  const uploadToCloudinary = async (file) => {
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      { method: "POST", body: data }
    );

    return res.json();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let imageData = editingProject?.image;

    if (form.image instanceof File) {
      const upload = await uploadToCloudinary(form.image);
      imageData = {
        url: upload.secure_url,
        public_id: upload.public_id,
        alt: form.imageAlt,
      };
    } else if (imageData) {
      imageData = {
        ...imageData,
        alt: form.imageAlt,
      };
    }

    const payload = {
      title: form.title,
      subtitle: form.subtitle,
      description: form.description,
      techStack: form.techStack.split(",").map((t) => t.trim()),
      projectUrl: form.projectUrl,
      image: imageData,
      seo: {
        metaTitle: form.metaTitle,
        metaDescription: form.metaDescription,
      },
    };

    if (editingProject) {
      await updateProject(editingProject._id, payload);
    } else {
      await createProject(payload);
    }

    setLoading(false);
    setForm(emptyForm);
    onSuccess();
  };

  return (
   <form
  onSubmit={handleSubmit}
  className="
    w-full
    max-w-full
    overflow-x-hidden
    bg-[#102542]
    p-4 md:p-6
    rounded-xl
    space-y-4
  "
>
      <h2 className="text-white text-lg font-semibold">
        {editingProject ? "Edit Project" : "Add New Project"}
      </h2>

      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Project Title"
        value={form.title}
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
      />

      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Subtitle / Short Description"
        value={form.subtitle}
        onChange={(e) =>
          setForm({ ...form, subtitle: e.target.value })
        }
      />

      <textarea
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Full Description"
        rows={4}
        value={form.description}
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
      />

      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Tech Stack (comma separated)"
        value={form.techStack}
        onChange={(e) =>
          setForm({ ...form, techStack: e.target.value })
        }
      />

      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Project URL"
        value={form.projectUrl}
        onChange={(e) =>
          setForm({ ...form, projectUrl: e.target.value })
        }
      />

      {/* IMAGE ALT TEXT */}
      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="Image Alt Text"
        value={form.imageAlt}
        onChange={(e) =>
          setForm({ ...form, imageAlt: e.target.value })
        }
      />

      {/* SEO META TITLE */}
      <input
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="SEO Meta Title"
        value={form.metaTitle}
        onChange={(e) =>
          setForm({ ...form, metaTitle: e.target.value })
        }
      />

      {/* SEO META DESCRIPTION */}
      <textarea
        className="w-full max-w-full p-2 rounded text-white"
        placeholder="SEO Meta Description"
        rows={3}
        value={form.metaDescription}
        onChange={(e) =>
          setForm({ ...form, metaDescription: e.target.value })
        }
      />

      <input
        className="text-white"
        type="file"
        onChange={(e) =>
          setForm({ ...form, image: e.target.files[0] })
        }
      />

      <div className="flex gap-3">
        <button
          disabled={loading}
          className="px-4 py-2 bg-gradient-to-r from-[#FF8F00] to-[#E53935] text-white rounded"
        >
          {loading ? "Saving..." : "Save Project"}
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ProjectForm;
