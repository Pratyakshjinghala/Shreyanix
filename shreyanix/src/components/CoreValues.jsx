import { motion } from "framer-motion";

/* ===== SINGLE IMAGE ===== */
import valuesImg from "../assets/serv/core.png"; 
// ↑ yahan apni single image ka path rakho

const CoreValues = () => {
  return (
    <section className="bg-[#F7F8FA] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src={valuesImg}
              alt="ShreyaNix Solutions Core Values"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-sm tracking-widest text-[#FF8F00] mb-3">
              OUR CORE VALUES
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold mb-6 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
              Values That Drive Everything We Build at ShreyaNix Solutions
            </h2>

            <p className="text-black mb-10 leading-relaxed">
              At <strong>ShreyaNix Solutions</strong>, our core values guide how
              we design, develop, and deliver digital solutions. From strategy
              to execution, these principles ensure we build secure, scalable,
              and high-impact products that help businesses grow with
              confidence.
            </p>

            <div className="space-y-6">
              {[
                {
                  title: "Client-Centric Approach",
                  desc: "We prioritize understanding business goals to deliver solutions that create real value.",
                },
                {
                  title: "Quality & Scalability",
                  desc: "Our solutions are built with clean architecture, performance, and long-term scalability in mind.",
                },
                {
                  title: "Innovation-Driven Thinking",
                  desc: "We continuously adapt modern technologies to solve real-world business challenges.",
                },
                {
                  title: "Transparency & Trust",
                  desc: "Clear communication, honest timelines, and long-term partnerships define how we work.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-4 items-start"
                >
                  {/* ICON DOT */}
                  <div className="mt-1 h-10 w-10 flex items-center justify-center rounded-full bg-[#FF8F00]/15 text-[#FF8F00] font-bold">
                    ✓
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-black mb-1">
                      {item.title}
                    </h3>
                    <p className="text-black/80 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CoreValues;
