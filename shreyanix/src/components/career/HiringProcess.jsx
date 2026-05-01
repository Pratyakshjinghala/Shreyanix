import { motion } from "framer-motion";
import { FileText, Search, Code2, UserCheck, BadgeCheck } from "lucide-react";

const HiringProcess = () => {
  const steps = [
    {
      icon: <FileText size={24} />,
      title: "Apply Online",
      desc: "Submit your application through our career page by selecting your desired role.",
    },
    {
      icon: <Search size={24} />,
      title: "Profile Screening",
      desc: "Our hiring team reviews your experience, skills, and portfolio.",
    },
    {
      icon: <Code2 size={24} />,
      title: "Technical Evaluation",
      desc: "A technical round or assignment based on your applied position.",
    },
    {
      icon: <UserCheck size={24} />,
      title: "Final Interview",
      desc: "Discussion about culture fit, expectations, and growth opportunities.",
    },
    {
      icon: <BadgeCheck size={24} />,
      title: "Offer & Onboarding",
      desc: "Successful candidates receive offer letter and onboarding support.",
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
            Our Hiring Process
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Our structured and transparent hiring process ensures fair evaluation
            and smooth onboarding for all candidates.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-6 md:grid-cols-5">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-xl border border-[#E5E7EB] shadow-sm hover:shadow-lg transition text-center"
            >
              <div className="w-11 h-11 mx-auto mb-4 flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8F00] to-[#FF3D00] text-white">
                {step.icon}
              </div>

              <h3 className="text-sm font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>

              <p className="text-xs text-gray-600">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HiringProcess;
