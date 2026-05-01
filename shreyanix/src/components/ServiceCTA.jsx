import { motion } from "framer-motion";

/* ===== IMPORT BACKGROUND IMAGE ===== */
import ctaBg from "../assets/serv/abcta.png"; 
// ↑ same image jo AboutCTA me use ki hai

const ServiceCTA = () => {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${ctaBg})` }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-sm tracking-widest text-[#FF8F00] mb-4">
            OUR SERVICES
          </p>

          <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6">
            Need Expert IT Services to Build or Scale Your Business?
          </h2>

          <p className="text-gray-300 mb-10 leading-relaxed">
            From website development and mobile applications to cloud
            infrastructure, UI/UX design, SEO, and long-term maintenance —
            ShreyaNix Solutions delivers reliable digital services tailored
            to your business goals.
          </p>

          {/* CTA BUTTON */}
          <button
            className="
              relative group overflow-hidden
              px-10 py-4
              rounded-full
              border border-white
              text-white
              text-sm tracking-wide
              transition-all duration-300
            "
          >
            {/* GRADIENT FLOW */}
            <span
              className="
                absolute inset-0
                bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                translate-x-[-100%]
                group-hover:translate-x-0
                transition-transform duration-500
              "
            />
            <span className="relative z-10">
              Contact Us
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceCTA;
