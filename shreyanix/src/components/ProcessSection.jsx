import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    title: "User-Centric at the Core",
    desc:
      "Every decision, from feature planning to UI design, is made with the end-user in mind. We build intuitive, accessible, and engaging digital experiences.",
    img:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=500&fit=crop&auto=format&q=70",
  },
  {
    title: "Performance-Driven",
    desc:
      "Our development focuses on speed, SEO, scalability, and clean architecture to ensure long-term performance and business growth.",
    img:
      "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=700&h=500&fit=crop&auto=format&q=70",
  },
  {
    title: "Scalable by Design",
    desc:
      "We design future-ready systems that scale seamlessly with your business without compromising stability or security.",
    img:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=700&h=500&fit=crop&auto=format&q=70",
  },
  {
    title: "Truly Collaborative",
    desc:
      "Cross-functional collaboration and transparent communication keep all stakeholders aligned throughout the project lifecycle.",
    img:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=700&h=500&fit=crop&auto=format&q=70",
  },
];

const ProcessCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  /* ---------- AUTO ROTATE ---------- */
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section className="bg-[#0F172A] py-32 px-6 text-white">
      <div className="max-w-7xl mx-auto">

        {/* ===== TOP HEADING (SCROLL REVEAL) ===== */}
       <motion.div
  className="text-center mb-20"
  initial={{ opacity: 0, x: -60 }}
  whileInView={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.9, ease: "easeOut" }}
  viewport={{ amount: 0.6 }}   // 👈 repeat on every scroll entry
>
  <h2
    className="
      text-3xl md:text-4xl font-semibold mb-4
      bg-gradient-to-r from-[#FF8F00] to-[#E53935]
      bg-clip-text text-transparent
    "
  >
    Core Principles of IT Project Development
  </h2>

  <p className="max-w-3xl mx-auto text-white/85 leading-relaxed">
    ShreyaNix Solutions believe in user-centric design, fast performance,
    scalability, and collaborative project execution.
  </p>
</motion.div>


        {/* ===== CONTENT GRID ===== */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT (IMAGE + TEXT) */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <img
                  src={steps[active].img}
                  alt={steps[active].title}
                  className="rounded-2xl shadow-lg mb-8 w-full max-w-md"
                  loading="lazy"
                  decoding="async"
                />

                <h3 className="text-3xl font-semibold mb-4">
                  {steps[active].title}
                </h3>

                <p className="text-white/85 leading-relaxed max-w-md">
                  {steps[active].desc}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT STEPS LIST */}
          <div
            className="space-y-6"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {steps.map((step, i) => (
              <button
                key={i}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
                className={`
                  w-full text-left p-6 rounded-xl border transition-all duration-300
                  ${
                    active === i
                      ? "bg-white/5 border-[#FF8F00]"
                      : "bg-transparent border-white/15 hover:bg-white/5"
                  }
                `}
              >
                <h4
                  className={`text-lg font-semibold mb-1 ${
                    active === i ? "text-[#FF8F00]" : "text-white"
                  }`}
                >
                  {step.title}
                </h4>

                <p className="text-sm text-white/70">
                  {step.desc.slice(0, 70)}…
                </p>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProcessCarousel;
