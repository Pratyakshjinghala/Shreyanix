import { useEffect, useRef, useState } from "react";

import img1 from "../assets/Hero/1.png";
import img2 from "../assets/Hero/2.png";
import img3 from "../assets/Hero/3.png";
import img4 from "../assets/Hero/4.png";

const slides = [img1, img2, img3, img4];

const AboutHero = () => {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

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
      {slides.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000
          ${active === index ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
        >
          <img src={img} alt="About ShreyaNix Solutions" className="w-full h-full object-cover" />
        </div>
      ))}

      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="relative z-20 h-full flex items-center px-4 md:px-16">
        <div className="max-w-2xl bg-black/40 p-6 md:p-10 rounded-xl text-gray-200 animate-[fadeUp_0.8s_ease-out]">
          <p className="text-sm tracking-widest text-gray-300 mb-3">
            ABOUT SHREYANIX SOLUTIONS
          </p>

          <h1 className="text-3xl md:text-5xl font-semibold text-white mb-5">
            Turning Your Ideas into Reality with Technology & Innovation
          </h1>

          <p className="text-gray-300 mb-6">
            ShreyaNix Solutions is an IT services and consulting company
            specializing in website development, mobile app development,
            SaaS applications, UI/UX design, cloud infrastructure, and digital
            growth solutions. We help businesses build scalable and future-ready
            digital products.
          </p>

          <button className="px-8 py-3 border border-white/70 rounded-full hover:bg-white hover:text-black transition">
            Know Our Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
