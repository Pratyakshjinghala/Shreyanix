import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchProjects } from "../services/api";

/* ===== ICONS ===== */
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaPhp,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiLaravel,
  SiFlutter,
  SiNextdotjs,
  SiReact,
} from "react-icons/si";

/* ===== TECH ICON MAP (AUTO) ===== */
const techIconMap = {
  "React.js": FaReact,
  React: FaReact,
  "React Native": SiReact,
  "Node.js": FaNodeJs,
  Express: SiExpress,
  MongoDB: SiMongodb,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  Bootstrap: FaBootstrap,
  Tailwind: SiTailwindcss,
  TailwindCSS: SiTailwindcss,
  PHP: FaPhp,
  Laravel: SiLaravel,
  Flutter: SiFlutter,
  "Next.js": SiNextdotjs,
};

/* ===== ANIMATIONS (SAME AS SERVICES) ===== */
const revealFromLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0 },
};

const revealFromRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0 },
};

const ProjectShowcase = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects()
      .then((res) => setProjects(res.data))
      .catch(console.error);
  }, []);

  return (
    <section className="bg-[#0F172A] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-40">
        {projects.map((project, index) => {
          const reverse = index % 2 !== 0;

          return (
            <div key={project._id} className="relative">
              {/* ===== DESKTOP OVERLAP LAYOUT ===== */}
              <div
                className={`relative hidden md:flex ${
                  reverse ? "flex-row-reverse" : ""
                }`}
              >
                {/* IMAGE CARD */}
                <motion.div
                  variants={reverse ? revealFromRight : revealFromLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{ scale: 1.05 }}
                  className="relative z-10 w-[58%] rounded-3xl overflow-hidden border border-[#2A2A2A]"
                >
                  <img
                    src={project.image?.url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* CONTENT CARD (OVERLAP) */}
                <motion.div
                  variants={reverse ? revealFromLeft : revealFromRight}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  whileHover={{
                    y: -10,
                    boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
                  }}
                  className={`
                    absolute top-1/2 -translate-y-1/2
                    ${reverse ? "left-0" : "right-0"}
                    w-[48%]
                    z-20
                    bg-[#121212]
                    border border-[#2A2A2A]
                    rounded-3xl p-10
                  `}
                >
                  <h2 className="text-3xl md:text-4xl font-semibold mb-5 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
                    {project.title}
                  </h2>

                  <p className="text-[#D1D5DB] mb-4 text-lg">
                    {project.subtitle}
                  </p>

                  <p className="text-[#D1D5DB] mb-7 leading-relaxed">
                    {project.description}
                  </p>

                  {/* TECH STACK */}
                  <div className="flex flex-wrap gap-4 mb-10">
                    {project.techStack?.map((tech) => {
                      const Icon = techIconMap[tech];
                      return (
                        <motion.div
                          key={tech}
                          whileHover={{ y: -4 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-full
                          bg-[#0B0B0B] border border-[#2A2A2A]
                          text-[#E5E7EB] text-sm"
                        >
                          {Icon && (
                            <Icon className="text-lg text-[#FF8F00]" />
                          )}
                          <span>{tech}</span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* BUTTON */}
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#FF8F00] px-8 py-3 text-sm font-medium text-white"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F00] to-[#E53935] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                      <span className="relative z-10">
                        Visit Platform
                      </span>
                    </a>
                  )}
                </motion.div>
              </div>

              {/* ===== MOBILE STACK ===== */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                className="md:hidden space-y-8"
              >
                <div className="rounded-3xl overflow-hidden border border-[#2A2A2A]">
                  <img
                    src={project.image?.url}
                    alt={project.image.alt || project.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-[#121212] border border-[#2A2A2A] rounded-3xl p-8">
                  <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
                    {project.title}
                  </h2>

                  <p className="text-[#D1D5DB] mb-4">
                    {project.subtitle}
                  </p>

                  <p className="text-[#D1D5DB] mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.techStack?.map((tech) => {
                      const Icon = techIconMap[tech];
                      return (
                        <div
                          key={tech}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full
                          bg-[#0B0B0B] border border-[#2A2A2A]
                          text-sm text-[#E5E7EB]"
                        >
                          {Icon && (
                            <Icon className="text-[#FF8F00]" />
                          )}
                          {tech}
                        </div>
                      );
                    })}
                  </div>

                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#FF8F00] px-7 py-3 text-sm font-medium text-white"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F00] to-[#E53935] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                      <span className="relative z-10">
                        Visit Platform
                      </span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectShowcase;
