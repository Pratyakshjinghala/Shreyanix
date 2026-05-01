import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getJobBySlug } from "../services/api";
import ApplyForm from "../components/career/ApplyForm";

// ✅ CLEAN LIST RENDER (NO EMPTY BULLETS)
const renderList = (text) => {
  if (!text) return null;

  return (
    <ul className="list-disc pl-5 space-y-2 text-gray-600">
      {text
        .split("\n")
        .map((item) => item.trim())
        .filter((item) => item !== "")
        .map((item, i) => (
          <li key={i}>{item}</li>
        ))}
    </ul>
  );
};

const JobDetail = () => {
  const { slug } = useParams();
  const [job, setJob] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    getJobBySlug(slug).then((res) => {
      setJob(res.data);
    });
  }, [slug]);

  if (!job) return null;

  return (
    <>
      <Helmet>
        <title>{job.seo?.metaTitle || job.title}</title>
        <meta
          name="description"
          content={job.seo?.metaDescription || job.shortDescription}
        />
      </Helmet>

      {/* ================= APPLY FORM OVERLAY ================= */}
      {showForm && (
        <ApplyForm job={job} onClose={() => setShowForm(false)} />
      )}

      {/* ================= MAIN CONTENT ================= */}
      {!showForm && (
        <section className="bg-[#F6F8FC] min-h-screen py-20">
          <div className="max-w-7xl mx-auto px-4">

            {/* HEADER */}
            <div className="mb-12">
              <h1 className="text-3xl font-bold text-[#0A1931]">
                {job.title}
              </h1>

              <p className="text-gray-500 mt-2">
                {job.location} • {job.jobType} • {job.experience}
              </p>

              <p className="mt-5 max-w-3xl text-gray-600">
                {job.shortDescription}
              </p>
            </div>

            {/* GRID */}
            <div className="grid lg:grid-cols-3 gap-10">

              {/* LEFT */}
              <div className="lg:col-span-2 space-y-8">

                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="text-lg font-semibold mb-3">
                    Job Description
                  </h3>
                  <p className="text-gray-600">{job.description}</p>
                </div>

                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="text-lg font-semibold mb-3">
                    Key Responsibilities
                  </h3>
                  {renderList(job.responsibilities)}
                </div>

                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="text-lg font-semibold mb-3">
                    Requirements
                  </h3>
                  {renderList(job.requirements)}
                </div>

                {job.benefits && (
                  <div className="bg-white rounded-xl p-6 shadow">
                    <h3 className="text-lg font-semibold mb-3">
                      What You’ll Gain
                    </h3>
                    {renderList(job.benefits)}
                  </div>
                )}
              </div>

              {/* RIGHT */}
              <div className="space-y-6">

                <div className="bg-white rounded-xl p-6 shadow">
                  <h3 className="font-semibold mb-4">
                    Job Summary
                  </h3>

                  <div className="space-y-3 text-sm text-gray-600">
                    <p><b>Type:</b> {job.jobType}</p>
                    <p><b>Location:</b> {job.location}</p>
                    <p><b>Experience:</b> {job.experience}</p>
                    <p><b>Salary:</b> Negotiable</p>
                  </div>
                </div>

                {/* APPLY CTA */}
                <div className="bg-[#0A1931] rounded-xl p-6 text-center text-white">

                  <h3 className="text-lg font-semibold">
                    Ready to Apply?
                  </h3>

                  <p className="text-sm mt-2 text-gray-300">
                    Join ShreyaNix Solutions and grow with us.
                  </p>

                  {/* Animated Gradient Button */}
                  <button
                    onClick={() => setShowForm(true)}
                    className="group relative overflow-hidden mt-5 px-7 py-3 rounded-full font-medium border border-orange-400"
                  >
                    <span
                      className="
                        absolute inset-0
                        bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                        translate-x-[-100%]
                        group-hover:translate-x-0
                        transition-transform duration-500
                      "
                    />

                    <span className="relative text-white">
                      Apply Now →
                    </span>
                  </button>

                </div>

              </div>
            </div>

          </div>
        </section>
      )}
    </>
  );
};

export default JobDetail;
