import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  location: "",
  jobType: "",
  experience: "",
  shortDescription: "",
  description: "",
  responsibilities: "",
  requirements: "",
  benefits: "",
  seoTitle: "",
  seoDescription: "",
};

const JobForm = ({
  editingJob,
  onCreate,
  onUpdate,
  onCancel,
}) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingJob) {
      setForm({
        title: editingJob.title || "",
        location: editingJob.location || "",
        jobType: editingJob.jobType || "",
        experience: editingJob.experience || "",
        shortDescription:
          editingJob.shortDescription || "",
        description: editingJob.description || "",
        responsibilities:
          editingJob.responsibilities || "",
        requirements: editingJob.requirements || "",
        benefits: editingJob.benefits || "",
        seoTitle: editingJob.seo?.metaTitle || "",
        seoDescription:
          editingJob.seo?.metaDescription || "",
      });
    }
  }, [editingJob]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      location: form.location,
      jobType: form.jobType,
      experience: form.experience,
      shortDescription: form.shortDescription,
      description: form.description,
      responsibilities: form.responsibilities,
      requirements: form.requirements,
      benefits: form.benefits,
      seo: {
        metaTitle: form.seoTitle,
        metaDescription: form.seoDescription,
      },
    };

    editingJob ? onUpdate(payload) : onCreate(payload);
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#102542] p-6 rounded-xl space-y-4"
    >
      <h2 className="text-white font-semibold">
        {editingJob ? "Edit Job" : "Add New Job"}
      </h2>

      {[
        ["Job Title", "title"],
        ["Location", "location"],
        ["Job Type", "jobType"],
        ["Experience", "experience"],
      ].map(([label, key]) => (
        <input
          key={key}
          placeholder={label}
          value={form[key]}
          onChange={(e) =>
            setForm({ ...form, [key]: e.target.value })
          }
          className="w-full p-2 rounded"
        />
      ))}

      {[
        ["Short Description", "shortDescription"],
        ["Full Description", "description"],
        ["Responsibilities", "responsibilities"],
        ["Requirements", "requirements"],
        ["Benefits", "benefits"],
        ["SEO Meta Title", "seoTitle"],
      ].map(([label, key]) => (
        <textarea
          key={key}
          placeholder={label}
          rows={3}
          value={form[key]}
          onChange={(e) =>
            setForm({ ...form, [key]: e.target.value })
          }
          className="w-full p-2 rounded"
        />
      ))}

      <textarea
        placeholder="SEO Meta Description"
        rows={2}
        value={form.seoDescription}
        onChange={(e) =>
          setForm({ ...form, seoDescription: e.target.value })
        }
        className="w-full p-2 rounded"
      />

      <div className="flex gap-3">
        <button className="px-5 py-2 rounded bg-gradient-to-r from-[#FF8F00] to-[#E53935] text-white">
          {editingJob ? "Update Job" : "Create Job"}
        </button>

        {editingJob && (
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2 rounded bg-gray-600 text-white"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default JobForm;
