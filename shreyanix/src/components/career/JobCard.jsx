import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
  return (
    <div
      className="
        group
        relative
        bg-[#0A1931]
        border border-[#1E3A5F]
        rounded-2xl
        p-6
        flex flex-col justify-between
        overflow-hidden
        transition-all duration-300
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      {/* 🔥 Gradient Glow Border Effect */}
      <div
        className="
          absolute inset-0
          rounded-2xl
          opacity-0
          group-hover:opacity-100
          transition duration-500
          bg-gradient-to-r from-[#FF8F00]/20 to-[#E53935]/20
          pointer-events-none
        "
      />

      {/* CONTENT */}
      <div className="relative z-10">
        {/* JOB TITLE */}
        <h3
          className="
            text-xl font-semibold text-white
            group-hover:text-orange-400
            transition
          "
        >
          {job.title}
        </h3>

        {/* META */}
        <p className="text-sm text-gray-400 mt-1">
          {job.location} • {job.jobType}
        </p>

        {/* DESCRIPTION */}
        <p className="text-gray-300 mt-4 leading-relaxed line-clamp-3">
          {job.shortDescription}
        </p>
      </div>

      {/* FOOTER */}
      <div className="relative z-10 mt-6 flex justify-between items-center">

        {/* EXPERIENCE TAG */}
        <span
          className="
            text-xs
            px-3 py-1
            rounded-full
            bg-[#102542]
            border border-[#1E3A5F]
            text-gray-300
          "
        >
          {job.experience}
        </span>

        {/* CTA BUTTON */}
        <Link
          to={`/career/${job.slug}`}
          className="
            group relative overflow-hidden
            px-5 py-2
            rounded-full
            text-sm font-medium
            border border-orange-400
          "
        >
          {/* Gradient Slide */}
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
            View Details →
          </span>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;
