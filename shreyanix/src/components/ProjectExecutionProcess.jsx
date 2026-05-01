import { motion } from "framer-motion";
import {
  FaSearch,
  FaPencilRuler,
  FaCode,
  FaRocket,
  FaTools,
} from "react-icons/fa";

const steps = [
  {
    icon: FaSearch,
    title: "Discovery & Research",
    description:
      "We begin every project with deep research into your business goals, users, and market. This phase helps us understand real challenges, technical feasibility, and growth opportunities.",
    points: [
      "Business & requirement analysis",
      "User research & competitor study",
      "Technology & architecture planning",
    ],
  },
  {
    icon: FaPencilRuler,
    title: "Design & Strategy",
    description:
      "Our design team transforms insights into intuitive UI/UX experiences. We focus on clarity, usability, and brand consistency while keeping scalability in mind.",
    points: [
      "Wireframes & user flows",
      "UI / UX design systems",
      "Design validation & feedback",
    ],
  },
  {
    icon: FaCode,
    title: "Development & Engineering",
    description:
      "Using modern technologies, we build secure, scalable, and high-performance applications. Clean architecture and best practices ensure long-term maintainability.",
    points: [
      "Frontend & backend development",
      "API & database integration",
      "Performance & security standards",
    ],
  },
  {
    icon: FaTools,
    title: "Testing & Optimization",
    description:
      "Every feature goes through rigorous testing to ensure stability, speed, and reliability across devices and environments.",
    points: [
      "Functional & performance testing",
      "Bug fixing & optimization",
      "Cross-device compatibility",
    ],
  },
  {
    icon: FaRocket,
    title: "Launch & Continuous Support",
    description:
      "After launch, we continue to support, monitor, and optimize your product to help it scale smoothly with your business growth.",
    points: [
      "Production deployment",
      "Monitoring & updates",
      "Long-term maintenance & support",
    ],
  },
];

const ProjectExecutionProcess = () => {
  return (
    <section className="bg-[#F9FAFB] py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-6
            bg-gradient-to-r from-[#FF8F00] to-[#E53935]
            bg-clip-text text-transparent">
            How We Deliver Successful Projects
          </h2>

          <p className="text-gray-700 leading-relaxed">
            At ShreyaNix Solutions, we follow a structured and transparent
            project execution process to build scalable, secure, and
            future-ready digital solutions. From idea validation to long-term
            support, every step is designed to ensure quality, performance,
            and business impact.
          </p>
        </motion.div>

        {/* STEPS */}
        <div className="grid md:grid-cols-2 gap-14">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 30px 80px rgba(0,0,0,0.08)",
                }}
                className="bg-white rounded-3xl p-10 border border-gray-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center
                    bg-gradient-to-r from-[#FF8F00] to-[#E53935] text-white">
                    <Icon />
                  </div>

                  <h3 className="text-xl font-semibold text-[#0B0B0B]">
                    {step.title}
                  </h3>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  {step.description}
                </p>

                <ul className="space-y-3">
                  {step.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-gray-700">
                      <span className="text-[#FF8F00] font-bold">✔</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectExecutionProcess;
