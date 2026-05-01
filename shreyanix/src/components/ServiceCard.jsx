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
    title: "Website Development",
    image: webImg,
    desc:
      "High-performance, SEO-optimized websites built for scalability and business growth.",
    points: ["Custom websites", "SEO-ready", "Secure & scalable"],
  },
  {
    title: "Mobile App Development",
    image: mobileImg,
    desc:
      "User-centric Android & iOS apps designed for performance and long-term growth.",
    points: ["Android & iOS", "Cross-platform", "High performance"],
  },
  {
    title: "Maintenance & Support",
    image: maintenanceImg,
    desc:
      "Reliable support to keep your web and mobile applications stable and secure.",
    points: ["Bug fixes", "Performance monitoring", "Dedicated support"],
  },
  {
    title: "UI / UX Design",
    image: uiuxImg,
    desc:
      "Intuitive and conversion-focused UI/UX designs that users love.",
    points: ["User-first design", "Prototypes", "Brand consistency"],
  },
  {
    title: "Cloud Infrastructure",
    image: cloudImg,
    desc:
      "Secure and scalable cloud infrastructure for modern digital products.",
    points: ["Cloud setup", "DevOps", "Scalable hosting"],
  },
  {
    title: "SEO & Digital Marketing",
    image: seoImg,
    desc:
      "SEO strategies that improve rankings, traffic, and conversions.",
    points: ["On-page SEO", "Content strategy", "Growth focused"],
  },
];

const ServiceCard = () => {
  return (
    <section className="bg-[#F5F7F9] py-28">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* ===== SECTION HEADING ===== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
            Services ShreyaNix Provides
          </h2>

          <p className="text-black/70">
            ShreyaNix Solutions provides reliable IT services to build, scale,
            and maintain high-quality digital products for modern businesses.
          </p>
        </motion.div>

        {/* ===== CARDS GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group perspective"
            >
              {/* CARD */}
              <div className="relative h-[420px] w-full transform-style-preserve-3d transition-transform duration-700 group-hover:rotate-y-180">
                {/* FRONT */}
                <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white">
                  {/* IMAGE (TALLER) */}
                  <div className="h-[85%] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* TITLE (COMPACT HEIGHT) */}
                  <div className="h-[15%] flex items-center px-5">
                    <h3 className="text-lg font-semibold text-black">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* BACK (HOVER CONTENT RESTORED) */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#121212] border border-[#2A2A2A] rounded-2xl p-6 flex flex-col justify-center">
                  <h3 className="text-lg font-semibold mb-3 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
                    {service.title}
                  </h3>

                  <p className="text-[#D1D5DB] text-sm mb-4">
                    {service.desc}
                  </p>

                  <ul className="space-y-2 text-sm">
                    {service.points.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-[#D1D5DB]"
                      >
                        <span className="text-[#FF8F00]">✔</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== 3D HELPERS ===== */}
      <style>
        {`
          .perspective {
            perspective: 1200px;
          }
          .transform-style-preserve-3d {
            transform-style: preserve-3d;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}
      </style>
    </section>
  );
};

export default ServiceCard;
