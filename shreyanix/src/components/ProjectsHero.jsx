import { useEffect, useRef, useState } from "react";
import img1 from "../assets/Hero/1.png";
import img2 from "../assets/Hero/2.png";
import img3 from "../assets/Hero/3.png";
import img4 from "../assets/Hero/4.png";

const slides = [img1, img2, img3, img4];

const ProjectsHero = () => {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(timerRef.current);
  }, []);

  const startAutoSlide = () => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((img, i) => (
        <div key={i} className={`absolute inset-0 transition-all duration-1000 ${active === i ? "opacity-100" : "opacity-0"}`}>
          <img src={img} alt="ShreyaNix Projects" className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="relative z-20 h-full flex items-center px-4 md:px-16">
        <div className="max-w-2xl bg-black/40 p-6 md:p-10 rounded-xl text-gray-200">
          <p className="text-sm tracking-widest text-gray-300 mb-3">
            OUR PROJECTS
          </p>

          <h1 className="text-3xl md:text-5xl font-semibold text-white mb-5">
            Delivering Real-World Digital Solutions That Drive Results
          </h1>

          <p className="text-gray-300 mb-6">
            Explore our portfolio of websites, mobile apps, SaaS platforms,
            and enterprise solutions built for startups and growing businesses
            using modern, scalable technologies.
          </p>

          <button className="px-8 py-3 border border-white/70 rounded-full hover:bg-white hover:text-black transition">
            View Our Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsHero;
