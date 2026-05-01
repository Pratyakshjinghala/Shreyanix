import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPublicJobs } from "../services/api";
import JobCard from "../components/career/JobCard";
import WhyJoinUs from "../components/career/WhyJoinUs";
import HiringProcess from "../components/career/HiringProcess";
import CareerHero from "../components/career/CareerHero";

const CareerHome = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Fetch latest jobs
  useEffect(() => {
    getPublicJobs().then((res) => {
      setJobs(res.data.slice(0, 3));
    });
  }, []);

  // Scroll reveal animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <>
    <CareerHero/>
    <WhyJoinUs/>
    <HiringProcess/>
    <section
      ref={sectionRef}
      className={`
        min-h-screen bg-[#020B18] py-20
        transition-all duration-700 transform
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* TITLE */}
        <h1
          className={`
            text-3xl font-semibold text-white text-center mb-12
            transition-all duration-700 delay-150
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
        >
          Latest Opportunities at ShreyaNix Solutions
        </h1>

        {/* JOB GRID */}
        <div
          className={`
            grid md:grid-cols-3 gap-8
            transition-all duration-700 delay-300
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
          `}
        >
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} />
          ))}
        </div>

        {/* CTA BUTTON */}
        <div
          className={`
            text-center mt-14
            transition-all duration-700 delay-500
            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
          `}
        >
          <button
            onClick={() => navigate("/career/jobs")}
            className="group relative overflow-hidden px-8 py-3 rounded-full font-medium border border-orange-400"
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
              Explore More Opportunities →
            </span>
          </button>
        </div>

      </div>
    </section>
    </>
  );
};

export default CareerHome;
