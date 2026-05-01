import { motion } from "framer-motion";

const MissionVision = () => {
  return (
    <section className="bg-[#F7F8FA] py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-sm tracking-widest text-[#FF8F00] mb-3">
            OUR PURPOSE
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
            Mission & Vision That Drive ShreyaNix Solutions
          </h2>
        </motion.div>

        {/* MISSION & VISION BLOCK */}
        <div className="relative grid md:grid-cols-2 gap-12">

          {/* MISSION CARD */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="relative bg-white rounded-3xl p-10 border border-[#E5E7EB] shadow-lg"
          >
            {/* Accent */}
            <div className="absolute -top-6 -left-6 h-16 w-16 rounded-full bg-gradient-to-r from-[#FF8F00] to-[#E53935] opacity-20" />

            <h3 className="text-2xl font-semibold text-black mb-4">
              Our Mission
            </h3>

            <p className="text-black leading-relaxed mb-4">
              At <strong>ShreyaNix Solutions</strong>, our mission is to help
              businesses turn ideas into reliable, scalable, and secure digital
              products. We strive to deliver high-quality websites, mobile
              applications, SaaS platforms, and cloud solutions that solve real
              business challenges.
            </p>

            <p className="text-black leading-relaxed">
              By combining strategy, design, and modern technology, we focus on
              building solutions that drive growth, efficiency, and long-term
              success for our clients.
            </p>
          </motion.div>

          {/* VISION CARD */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="relative bg-white rounded-3xl p-10 border border-[#E5E7EB] shadow-lg md:mt-20"
          >
            {/* Accent */}
            <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-gradient-to-r from-[#FF8F00] to-[#E53935] opacity-20" />

            <h3 className="text-2xl font-semibold text-black mb-4">
              Our Vision
            </h3>

            <p className="text-black leading-relaxed mb-4">
              Our vision is to become a trusted global technology partner for
              startups and enterprises by delivering innovative, future-ready
              digital solutions.
            </p>

            <p className="text-black leading-relaxed">
              We aim to build long-term partnerships based on transparency,
              quality, and continuous improvement — empowering businesses to
              scale confidently in a rapidly evolving digital world.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
