import { motion } from "framer-motion";
import { Rocket, GraduationCap, Handshake } from "lucide-react";

const WhyJoinUs = () => {
  const data = [
    {
      icon: <Rocket size={32} />,
      title: "Real-World Software Projects",
      desc: "Work on live client projects including scalable websites, SaaS platforms, mobile applications, and cloud-based solutions using modern technologies.",
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Learning & Career Growth",
      desc: "Gain mentorship, hands-on experience, and performance-based growth opportunities to build a strong long-term career in the IT industry.",
    },
    {
      icon: <Handshake size={32} />,
      title: "Collaborative Work Culture",
      desc: "Be part of a transparent, innovative, and supportive team environment focused on building high-quality digital products.",
    },
  ];

  return (
    <section className="bg-[#F7F8FA] py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-semibold bg-gradient-to-r from-[#FF8F00] to-[#FF3D00] bg-clip-text text-transparent">
            Why Join ShreyaNix Solutions
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Join ShreyaNix Solutions and work with a growing IT consulting company
            that focuses on innovation, learning, and scalable digital solutions.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {data.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.04 }}
              className="bg-white p-8 rounded-2xl border border-[#E5E7EB] hover:border-[#FF8F00] shadow-sm hover:shadow-xl transition-all"
            >
              {/* Icon Box */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FF8F00] to-[#FF3D00] text-white mb-6">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyJoinUs;
