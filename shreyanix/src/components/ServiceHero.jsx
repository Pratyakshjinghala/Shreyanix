import { useEffect, useRef, useState } from "react";

import img1 from "../assets/Hero/1.png";
import img2 from "../assets/Hero/2.png";
import img3 from "../assets/Hero/3.png";
import img4 from "../assets/Hero/4.png";

const slides = [img1, img2, img3, img4];

const ServiceHero = () => {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  /* ---------- AUTO SLIDE ---------- */
  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(timerRef.current);
  }, []);

  const startAutoSlide = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 4500);
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out
          ${active === index ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
        >
          <img
            src={img}
            alt="ShreyaNix Solutions Services"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center px-4 md:px-16">
        <div
          key={active}
          className="
            max-w-2xl
            bg-black/40 
            p-6 md:p-10
            rounded-xl
            text-center md:text-left
            text-gray-200
            animate-[fadeUp_0.8s_ease-out]
          "
        >
          <p className="text-sm tracking-widest text-gray-300 mb-3">
            OUR IT SERVICES
          </p>

          {/* H1 – SEO PRIMARY */}
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight mb-5 text-white">
            End-to-End Digital Services to Build, Scale & Grow Your Business
          </h1>

          {/* Supporting SEO content */}
          <p className="text-gray-300 mb-6 text-sm md:text-base">
            ShreyaNix Solutions delivers professional website development,
            mobile app development, SaaS applications, UI/UX design, cloud
            infrastructure, and SEO & digital marketing services — focused on
            performance, scalability, and business growth.
          </p>

          <button
            className="
              inline-flex items-center justify-center
              px-8 py-3
              border border-white/70
              rounded-full
              text-sm tracking-wide
              transition-all duration-300
              hover:bg-white hover:text-black
            "
          >
            Discuss Your Project
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-all duration-300
            ${active === i ? "bg-white scale-125" : "bg-white/40"}`}
          />
        ))}
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}
      </style>
    </section>
  );
};

export default ServiceHero;
