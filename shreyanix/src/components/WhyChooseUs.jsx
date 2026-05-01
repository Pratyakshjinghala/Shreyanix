import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const cardHover = {
  hover: {
    y: -10,
    scale: 1.03,
    boxShadow: "0px 25px 50px rgba(0,0,0,0.45)",
    transition: { type: "spring", stiffness: 200, damping: 18 },
  },
};

const imageMotion = {
  hover: {
    scale: 1.08,
    rotate: -1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const WhyChooseUs = () => {
  const points = [
    {
      title: "Consulting-First Mindset",
      desc: "We deeply understand your business, users, and long-term vision before designing any solution.",
    },
    {
      title: "Scalable & Secure Architecture",
      desc: "Our systems are engineered to handle growth, high traffic, and security demands without rework.",
    },
    {
      title: "Modern Technology Stack",
      desc: "React, Node.js, MongoDB, cloud infrastructure, and best-practice engineering standards.",
    },
    {
      title: "Long-Term Partnership",
      desc: "We stay with you after launch, providing monitoring, improvements, and technical support.",
    },
  ];

  return (
    <section className="bg-[#0F172A] text-white py-28 px-6 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >

        {/* LEFT CONTENT */}
        <motion.div variants={itemUp}>
          <motion.h2
            className="
              text-3xl md:text-4xl font-semibold mb-6
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              bg-clip-text text-transparent
            "
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            Why Choose ShreyaNix Solutions
          </motion.h2>

          <motion.p
            className="leading-relaxed mb-6 text-white/90"
            variants={itemUp}
          >
            ShreyaNix Solutions is an IT services and consulting company helping
            startups and growing businesses build scalable, secure, and
            future-ready digital products.
          </motion.p>

          <motion.p
            className="leading-relaxed mb-12 text-white/90"
            variants={itemUp}
          >
            We work as a strategic technology partner — focusing on architecture,
            performance, and long-term business success rather than short-term
            delivery.
          </motion.p>

          {/* LEFT CARDS – REDESIGNED */}
          <div className="grid sm:grid-cols-2 gap-8">
            {points.map((item, i) => (
              <motion.div
                key={i}
                variants={itemUp}
                whileHover="hover"
                className="
                  relative
                  bg-gradient-to-br from-white/10 to-white/5
                  border border-white/10
                  rounded-2xl p-6
                "
                {...cardHover}
              >
                {/* Accent bar */}
                <div className="absolute left-0 top-6 h-10 w-1 bg-gradient-to-b from-[#FF8F00] to-[#E53935] rounded" />

                <h4 className="text-lg font-semibold mb-3 pl-3">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-white/85 pl-3">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover="hover"
          variants={imageMotion}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="IT consulting team working together"
            className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
          />

          {/* Floating Card */}
          <motion.div
            className="
              absolute -bottom-10 left-1/2 -translate-x-1/2
              bg-white text-black
              px-8 py-4 rounded-xl shadow-xl
            "
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <p className="text-sm font-semibold">
              Trusted by startups & growing businesses
            </p>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default WhyChooseUs;
