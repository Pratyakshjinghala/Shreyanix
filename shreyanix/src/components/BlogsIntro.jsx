import { motion } from "framer-motion";

const BlogsIntro = () => {
  return (
    <section className="bg-[#F5F7F9] py-14">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}   // 👈 every time reveal
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-4xl mx-auto px-4 text-center"
      >
        {/* SMALL BADGE */}
        <span
          className="
            inline-block mb-4 px-4 py-1 text-xs font-semibold
            rounded-full
            bg-gradient-to-r from-[#FF8F00] to-[#E53935]
            text-white
          "
        >
          ShreyaNix Insights
        </span>

        {/* HEADING */}
        <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1931]">
          Expert Blogs by{" "}
          <span className="bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
            ShreyaNix Solutions
          </span>
        </h2>

        {/* SUB TEXT */}
        <p className="mt-4 text-gray-600 text-sm md:text-base">
          We share practical insights, industry trends, and real-world
          experiences from building scalable digital products, helping
          businesses grow with technology.
        </p>
      </motion.div>
    </section>
  );
};

export default BlogsIntro;
