import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getBlogs } from "../services/api";
import BlogCard from "./BlogCard";
import { Link } from "react-router-dom";

const HomeBlogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogs().then((res) => {
      setBlogs(res.data.slice(0, 3)); // 🔥 latest 3
    });
  }, []);

  return (
    <section className="bg-[#F5F7F9] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="
              inline-block mb-4 px-4 py-1 text-xs font-semibold
              rounded-full
              bg-gradient-to-r from-[#FF8F00] to-[#E53935]
              text-white
            "
          >
            Latest Insights
          </span>

          <h2 className="text-2xl md:text-3xl font-semibold text-[#0A1931]">
            Latest Blogs from{" "}
            <span className="bg-gradient-to-r from-[#FF8F00] to-[#E53935] bg-clip-text text-transparent">
              ShreyaNix Solutions
            </span>
          </h2>
        </motion.div>

        {/* BLOG CARDS */}
        <div className="grid md:grid-cols-3 gap-10">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>

        {/* VIEW ALL */}
        <div className="text-center mt-16">
          <Link
            to="/blogs"
            className="
              inline-block px-8 py-3 rounded-full
              text-sm font-semibold
              bg-[#0A1931] text-white
              hover:bg-gradient-to-r
              hover:from-[#FF8F00]
              hover:to-[#E53935]
              transition-all duration-300
            "
          >
            View All Blogs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogs;
