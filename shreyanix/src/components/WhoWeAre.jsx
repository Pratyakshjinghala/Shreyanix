import { motion } from "framer-motion";

const WhoWeAre = () => {
  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-sm tracking-widest text-[#FF8F00] mb-3">
              WHO WE ARE
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold mb-6 bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
              A Technology Partner Focused on Growth, Scale & Innovation
            </h2>

            <p className="text-black mb-5 leading-relaxed">
              <strong>ShreyaNix Solutions</strong> is a modern IT services and
              consulting company helping startups, growing businesses, and
              enterprises turn ideas into reliable digital products. We
              specialize in building scalable websites, mobile applications,
              SaaS platforms, and cloud-powered solutions tailored to real
              business needs.
            </p>

            <p className="text-black leading-relaxed">
              Our approach combines strategy, design, and technology to deliver
              secure, performance-driven, and SEO-ready solutions. We don’t just
              develop software — we build long-term partnerships focused on
              innovation, transparency, and measurable results.
            </p>
          </motion.div>

          {/* RIGHT CARDS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {[
              {
                title: "IT Services & Consulting",
                desc: "End-to-end web, mobile, SaaS, and cloud development services.",
              },
              {
                title: "Scalable Architecture",
                desc: "Future-ready solutions designed for performance and growth.",
              },
              {
                title: "Client-First Approach",
                desc: "Transparent communication and tailored solutions.",
              },
              {
                title: "Long-Term Support",
                desc: "Maintenance, optimization, and continuous improvements.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="border border-[#2A2A2A] rounded-2xl p-6 bg-white shadow-sm hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold mb-2 text-black">
                  {item.title}
                </h3>
                <p className="text-black text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
