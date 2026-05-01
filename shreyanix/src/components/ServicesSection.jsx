import { useLocation } from "react-router-dom";
import { useEffect } from "react";

import { motion } from "framer-motion";


/* ===== IMAGES ===== */
import webImg from "../assets/serv/web.png";
import mobileImg from "../assets/serv/mobile.png";
import maintenanceImg from "../assets/serv/maintenance.png";
import uiuxImg from "../assets/serv/uiux.png";
import cloudImg from "../assets/serv/cloud.png";
import seoImg from "../assets/serv/seo.png";

/* ===== SERVICES DATA ===== */
const services = [
  {
    id: "web-development",
    title: "Website Development",
    tag: "WEB SOLUTIONS",
    description:
      "We design and develop high-performance, scalable, and SEO-optimized websites that help businesses establish a strong digital presence and drive conversions.",
    points: [
      "Custom business & corporate websites",
      "Scalable web applications",
      "SEO-friendly & responsive builds",
      "Secure backend & API integrations",
    ],
    image: webImg,
  },
  {
    id: "mobile-app",
    title: "Mobile App Development",
    tag: "APP DEVELOPMENT",
    description:
      "ShreyaNix Solutions builds secure, scalable, and user-centric mobile applications for Android and iOS with a strong focus on performance and usability.",
    points: [
      "Android & iOS app development",
      "Cross-platform mobile solutions",
      "UI/UX focused mobile experiences",
      "Performance & security optimization",
    ],
    image: mobileImg,
  },
  {
     id: "maintenance",
    title: "Maintenance & Support",
    tag: "ONGOING SUPPORT",
    description:
      "We keep your web and mobile applications stable, secure, and up-to-date with continuous maintenance, bug fixes, and dedicated technical support.",
    points: [
      "Bug fixes & issue resolution",
      "Web & mobile app maintenance",
      "Performance monitoring & updates",
      "Dedicated technical support",
    ],
    image: maintenanceImg,
  },
  {
    id: "ui-ux",
    title: "UI / UX Design",
    tag: "DESIGN EXPERIENCE",
    description:
      "We craft intuitive and conversion-focused UI/UX designs that enhance user engagement while maintaining brand consistency.",
    points: [
      "User-first interface design",
      "Wireframes & interactive prototypes",
      "Conversion-focused layouts",
      "Consistent brand experience",
    ],
    image: uiuxImg,
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    tag: "CLOUD & DEVOPS",
    description:
      "We design and manage secure, scalable cloud infrastructure to support business growth with high availability and performance.",
    points: [
      "Cloud architecture & deployment",
      "Scalable hosting solutions",
      "DevOps & CI/CD pipelines",
      "Monitoring & performance optimization",
    ],
    image: cloudImg,
  },
  {
     id: "seo",
    title: "SEO & Digital Marketing",
    tag: "GROWTH MARKETING",
    description:
      "Our SEO and digital marketing strategies help businesses improve search visibility, attract quality traffic, and achieve long-term growth.",
    points: [
      "Technical & on-page SEO",
      "Content & keyword strategy",
      "Analytics & performance tracking",
      "Conversion-driven campaigns",
    ],
    image: seoImg,
  },
];

const revealFromLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0 },
};

const revealFromRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0 },
};

const ServicesSection = () => {
  const location = useLocation();

useEffect(() => {
  const targetId = location.state?.scrollTo;

  if (targetId) {
    const element = document.getElementById(targetId);

    if (element) {
      setTimeout(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 400);
    }
  }
}, [location]);

  return (
    <section className="bg-[#0F172A] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-40">
        {services.map((service, index) => {
          const reverse = index % 2 !== 0;

          return (
            <div key={index}
             id={service.id}
            className="relative scroll-mt-28">
              {/* DESKTOP OVERLAP LAYOUT */}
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
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* CONTENT CARD – OVERLAP + SCROLL */}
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
                  <p className="text-sm tracking-widest text-[#FFC107] mb-3">
                    {service.tag}
                  </p>

                  <h2 className="text-3xl md:text-4xl font-semibold mb-5 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
                    {service.title}
                  </h2>

                  <p className="text-[#D1D5DB] mb-7 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-10">
                    {service.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-[#D1D5DB]">
                        <span className="text-[#FF8F00] font-bold">✔</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#FF8F00] px-8 py-3 text-sm font-medium text-white">
                    <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F00] to-[#E53935] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    <span className="relative z-10">
                      Transform Your Idea
                    </span>
                  </button>
                </motion.div>
              </div>

              {/* MOBILE STACK (SCROLL ANIMATED) */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                className="md:hidden space-y-8"
              >
                <div className="rounded-3xl overflow-hidden border border-[#2A2A2A]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-[#121212] border border-[#2A2A2A] rounded-3xl p-8">
                  <p className="text-sm tracking-widest text-[#FFC107] mb-3">
                    {service.tag}
                  </p>

                  <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
                    {service.title}
                  </h2>

                  <p className="text-[#D1D5DB] mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {service.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-[#D1D5DB]">
                        <span className="text-[#FF8F00] font-bold">✔</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#FF8F00] px-7 py-3 text-sm font-medium text-white">
                    <span className="absolute inset-0 bg-gradient-to-r from-[#FF8F00] to-[#E53935] -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                    <span className="relative z-10">
                      Transform Your Idea
                    </span>
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;
