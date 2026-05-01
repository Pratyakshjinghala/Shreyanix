import { useEffect, useState } from "react";
import { getPublicJobs } from "../services/api";
import JobCard from "../components/career/JobCard";

const AllJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPublicJobs().then((res) => {
      setJobs(res.data);
    });
  }, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-[#020B18] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* SEARCH */}
        <div className="max-w-xl mx-auto mb-12">
          <input
            type="text"
            placeholder="Search jobs by title or keyword..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full px-5 py-3 rounded-full
              bg-[#0A1931]
              border border-[#1E3A5F]
              text-white outline-none
              focus:border-[#FF8F00]
            "
          />
        </div>

        {/* JOBS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredJobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <p className="text-center text-gray-400 mt-16">
            No jobs found.
          </p>
        )}

      </div>
    </section>
  );
};

export default AllJobs;
