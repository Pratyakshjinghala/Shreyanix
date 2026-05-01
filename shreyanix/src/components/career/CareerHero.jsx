import { useEffect, useRef, useState } from "react";

import img1 from "../../assets/Hero/1.png";
import img2 from "../../assets/Hero/2.png";
import img3 from "../../assets/Hero/3.png";
import img4 from "../../assets/Hero/4.png";

const slides = [img1, img2, img3, img4];

const CareerHero = () => {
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
            alt="Careers at ShreyaNix Solutions"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center px-4 md:px-16">
        <div
          key={active}
          className="
            max-w-2xl
            bg-black/45 
            p-6 md:p-10
            rounded-xl
            text-center md:text-left
            text-gray-200
            animate-[fadeUp_0.8s_ease-out]
          "
        >
          {/* SEO Tagline */}
          <p className="text-sm tracking-widest text-gray-300 mb-3 uppercase">
            Careers at ShreyaNix Solutions
          </p>

          {/* Main SEO Heading */}
          <h1 className="text-3xl md:text-5xl font-semibold leading-tight mb-5 text-white">
            Build Your Career With a Growing IT Consulting Company
          </h1>

          {/* SEO Description */}
          <p className="text-gray-300 mb-6 text-sm md:text-base">
            Join ShreyaNix Solutions and work on scalable web applications,
            mobile apps, SaaS platforms, and cloud-based digital solutions.
            Grow your skills with real-world projects and modern technologies.
          </p>

          {/* CTA Button */}
         <button
  className="
    group relative overflow-hidden
    inline-flex items-center justify-center
    px-8 py-3
    rounded-full
    border border-white/60
    text-white text-sm tracking-wide
    transition-all duration-300
  "
>
  {/* Gradient Slide Layer */}
  <span
    className="
      absolute inset-0
      bg-gradient-to-r from-[#FF8F00] to-[#E53935]
      translate-x-[-100%]
      group-hover:translate-x-0
      transition-transform duration-500 ease-out
    "
  />

  {/* Button Text */}
  <span className="relative z-10">
    View Open Positions
  </span>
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

      {/* Animation */}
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

export default CareerHero;
