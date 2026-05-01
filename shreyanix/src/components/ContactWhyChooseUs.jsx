import { motion } from "framer-motion";
import { ShieldCheck, Rocket, Users } from "lucide-react";

const ContactWhyChooseUs = () => {
  const cards = [
    {
      icon: <Rocket size={36} />,
      title: "Scalable Technology Solutions",
      desc: "We build high-performance websites, mobile applications, SaaS platforms, and cloud solutions designed to scale with your business growth.",
    },
    {
      icon: <ShieldCheck size={36} />,
      title: "Secure & Reliable Development",
      desc: "Our development process focuses on security, performance optimization, and clean architecture to ensure long-term reliability.",
    },
    {
      icon: <Users size={36} />,
      title: "Client-First Consulting Approach",
      desc: "We work as your technology partner, understanding your business goals and delivering customized digital solutions with transparency.",
    },
  ];

  return (
    <section className="bg-[#0F172A] py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ===== Heading Section ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-[#FF8F00] to-[#FF3D00] bg-clip-text text-transparent">
            Why Choose ShreyaNix Solutions
          </h2>

          <p className="mt-4 text-gray-200 max-w-2xl mx-auto text-sm md:text-base">
            ShreyaNix Solutions is a trusted IT services and consulting company
            helping businesses build scalable, secure, and future-ready digital
            products with a technology-first approach.
          </p>
        </motion.div>

        {/* ===== Cards Section ===== */}
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.04 }}
              className="group bg-[#131A2A] p-8 rounded-2xl border border-transparent hover:border-[#FF8F00] transition-all duration-300 shadow-lg"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF8F00] to-[#FF3D00] text-white mb-6">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-200 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ContactWhyChooseUs;
