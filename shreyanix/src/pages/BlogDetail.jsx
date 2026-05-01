import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { getBlogBySlug, getBlogs } from "../services/api";

const BlogDetail = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    getBlogBySlug(slug).then((res) => setBlog(res.data));
    getBlogs().then((res) => setRelated(res.data));
  }, [slug]);

  if (!blog) return null;

  const plainText = blog?.content
    ? blog.content.replace(/<[^>]+>/g, "")
    : "";

  const readTime = Math.max(
    1,
    Math.ceil(plainText.split(" ").length / 200)
  );

  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>{blog.metaTitle || blog.title}</title>
        <meta
          name="description"
          content={
            blog.metaDescription ||
            blog.shortDescription ||
            blog.title
          }
        />
      </Helmet>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">

          {/* TITLE */}
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {blog.title}
          </h1>

          {/* META */}
          <p className="mt-2 text-sm text-gray-500">
            {blog.createdAt
              ? new Date(blog.createdAt).toDateString()
              : ""}
            {" • "}
            {readTime} min read
          </p>

          {/* SHORT DESCRIPTION */}
          {blog.shortDescription && (
            <p className="mt-6 text-lg text-gray-600">
              {blog.shortDescription}
            </p>
          )}

          {/* IMAGE */}
          {blog.featuredImage?.url && (
            <img
              src={blog.featuredImage.url}
              alt={blog.featuredImage.alt || blog.title}
              className="w-full rounded-xl my-10"
            />
          )}

          {/* CONTENT */}
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{
              __html: blog.content || "",
            }}
          />

          {/* ================= RELATED BLOGS ================= */}
          {related.length > 1 && (
            <div className="mt-24">
              {/* GRADIENT HEADING */}
              <h2
                className="
                  text-3xl font-semibold text-center mb-12
                  bg-gradient-to-r from-[#FF8F00] to-[#E53935]
                  bg-clip-text text-transparent
                "
              >
                Related Blogs
              </h2>

              <div className="grid sm:grid-cols-2 gap-10">
                {related
                  .filter((b) => b.slug !== slug)
                  .slice(0, 4)
                  .map((b) => {
                    const text = b?.content
                      ? b.content.replace(/<[^>]+>/g, "")
                      : "";

                    const rt = Math.max(
                      1,
                      Math.ceil(text.split(" ").length / 200)
                    );

                    return (
                      <div
                        key={b._id}
                        className="relative group mb-12"
                      >
                        {/* CARD */}
                        <div
                          className="
                            bg-white rounded-xl overflow-hidden
                            shadow transition-all duration-300
                            group-hover:shadow-xl
                          "
                        >
                          {b.featuredImage?.url && (
                            <img
                              src={b.featuredImage.url}
                              alt={b.featuredImage.alt || b.title}
                              className="w-full h-48 object-cover"
                            />
                          )}

                          <div className="p-6 pb-16">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {b.title}
                            </h3>

                            <p className="text-xs text-gray-500 mt-2">
                              {b.createdAt
                                ? new Date(
                                    b.createdAt
                                  ).toDateString()
                                : ""}
                              {" • "}
                              {rt} min read
                            </p>

                            {b.shortDescription && (
                              <p className="text-sm text-gray-600 mt-4 line-clamp-3">
                                {b.shortDescription}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* CTA BUTTON */}
                        <div className="absolute left-1/2 -bottom-6 transform -translate-x-1/2">
                          <Link
                            to={`/blogs/${b.slug}`}
                            className="
                              px-10 py-3 rounded-full
                              text-sm font-semibold
                              bg-[#0A1931] text-white
                              transition-all duration-300
                              group-hover:bg-gradient-to-r
                              group-hover:from-[#FF8F00]
                              group-hover:to-[#E53935]
                              shadow-lg whitespace-nowrap
                            "
                          >
                            Read Blog
                          </Link>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
