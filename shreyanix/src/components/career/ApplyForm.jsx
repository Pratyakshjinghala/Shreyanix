import { useState } from "react";
import axios from "axios";
import { applyJob } from "../../services/api";

const ApplyForm = ({ job, onClose }) => {

  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    education: "",
    resume: null,
    message: "",
  });

  // ===============================
  // Upload Resume To Cloudinary
  // ===============================

  const uploadResume = async (file) => {

    const data = new FormData();
    data.append("file", file);
    data.append(
      "upload_preset",
      import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
    );

    const res = await axios.post(
      `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/auto/upload`,
      data
    );

    return res.data.secure_url;
  };

  // ===============================
  // Submit Handler
  // ===============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.resume) {
      alert("Please upload resume");
      return;
    }

    try {

      setLoading(true);

      const resumeUrl = await uploadResume(form.resume);

      await applyJob({
        jobId: job._id,
        jobTitle: job.title,
        name: form.name,
        email: form.email,
        phone: form.phone,
        experience: form.experience,
        education: form.education,
        message: form.message,
        resume: {
          url: resumeUrl
        }
      });

      // ✅ Show Success Popup
      setShowSuccess(true);

    } catch (err) {

      console.error(err);
      alert("Something went wrong. Try again!");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      {/* APPLY FORM MODAL */}
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center px-4">

        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl relative overflow-hidden">

          <div className="bg-[#0A1931] px-8 py-5 flex justify-between items-center">
            <h2 className="text-white text-xl font-semibold">
              Apply For {job.title}
            </h2>

            <button
              onClick={onClose}
              className="text-white text-xl hover:scale-110 transition"
            >
              ✕
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-8 grid md:grid-cols-2 gap-5"
          >

            {[
              { label: "Full Name", key: "name", type: "text", req: true },
              { label: "Email Address", key: "email", type: "email", req: true },
              { label: "Phone Number", key: "phone", type: "text" },
              { label: "Experience (Years)", key: "experience", type: "text", req: true },
            ].map((field) => (
              <input
                key={field.key}
                type={field.type}
                required={field.req}
                placeholder={field.label}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange-400"
                onChange={(e) =>
                  setForm({ ...form, [field.key]: e.target.value })
                }
              />
            ))}

            <input
              placeholder="Highest Education"
              className="md:col-span-2 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange-400"
              onChange={(e) =>
                setForm({ ...form, education: e.target.value })
              }
            />

            {/* Resume Upload */}

            <label className="md:col-span-2">

              <div className="border-2 border-dashed border-orange-300 rounded-lg p-4 text-center cursor-pointer hover:bg-orange-50">

                <p className="text-sm text-gray-600">
                  {form.resume
                    ? form.resume.name
                    : "Click to upload Resume (PDF/DOC)"}
                </p>

              </div>

              <input
                type="file"
                accept=".pdf,.doc,.docx"
                hidden
                required
                onChange={(e) =>
                  setForm({ ...form, resume: e.target.files[0] })
                }
              />

            </label>

            <textarea
              rows="3"
              placeholder="Message (optional)"
              className="md:col-span-2 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-orange-400"
              onChange={(e) =>
                setForm({ ...form, message: e.target.value })
              }
            />

            <div className="md:col-span-2 flex justify-center mt-6">

              <button
                type="submit"
                disabled={loading}
                className="px-12 py-3 rounded-full font-semibold border border-orange-400"
              >
                {loading ? "Uploading..." : "Submit Application"}
              </button>

            </div>

          </form>

        </div>
      </div>

      {/* SUCCESS POPUP */}
      {showSuccess && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center">

          <div className="bg-white rounded-xl shadow-xl p-8 w-[90%] max-w-md text-center relative">

            {/* Close Button */}
            <button
              onClick={() => {
                setShowSuccess(false);
                onClose();
              }}
              className="absolute top-3 right-3 text-gray-400 hover:text-black text-xl"
            >
              ✕
            </button>

            {/* Check Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 text-green-600 w-16 h-16 flex items-center justify-center rounded-full text-3xl">
                ✓
              </div>
            </div>

            <h3 className="text-xl font-semibold text-gray-800">
              Application Submitted Successfully!
            </h3>

            <p className="text-gray-500 mt-2 text-sm">
              Our team will review your application and contact you shortly.
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);
                onClose();
              }}
              className="mt-6 px-6 py-2 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
};

export default ApplyForm;
