import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const BlogCard = ({ blog }) => {
  const plainText = blog?.content
    ? blog.content.replace(/<[^>]+>/g, "")
    : "";

  const readTime = Math.max(
    1,
    Math.ceil(plainText.split(" ").length / 200)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}   // 👈 every time reveal
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative group mb-12"
    >
      {/* CARD (NOT CLICKABLE) */}
      <div
        className="
          bg-white rounded-xl overflow-hidden
          shadow transition-all duration-300
          group-hover:shadow-xl
        "
      >
        {/* IMAGE */}
        {blog.featuredImage?.url && (
          <img
            src={blog.featuredImage.url}
            alt={blog.featuredImage.alt || blog.title}
            className="w-full h-52 object-cover"
          />
        )}

        {/* CONTENT */}
        <div className="p-6 pb-16">
          <h3 className="text-lg font-semibold text-gray-900">
            {blog.title}
          </h3>

          <p className="text-xs text-gray-500 mt-2">
            {blog.createdAt
              ? new Date(blog.createdAt).toDateString()
              : ""}
            {" • "}
            {readTime} min read
          </p>

          {blog.shortDescription && (
            <p className="text-sm text-gray-600 mt-4 line-clamp-3">
              {blog.shortDescription}
            </p>
          )}
        </div>
      </div>

      {/* CTA BUTTON */}
      <div className="absolute left-1/2 -bottom-6 transform -translate-x-1/2">
        <Link
          to={`/blogs/${blog.slug}`}
          className="
            px-10 py-3
            rounded-full
            text-sm font-semibold
            bg-[#0A1931] text-white
            transition-all duration-300
            group-hover:bg-gradient-to-r
            group-hover:from-[#FF8F00]
            group-hover:to-[#E53935]
            shadow-lg
            whitespace-nowrap
          "
        >
          Read Blog
        </Link>
      </div>
    </motion.div>
  );
};

export default BlogCard;
