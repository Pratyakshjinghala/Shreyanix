import { useEffect, useState } from "react";
import { getBlogs } from "../services/api";
import BlogHero from "../components/BlogHero";
import BlogCard from "../components/BlogCard";
import BlogsIntro from "../components/BlogsIntro";
import ContactCTA from "../components/ContactCTA";


const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogs().then((res) => setBlogs(res.data));
  }, []);

  return (
    <>
      <BlogHero />
<BlogsIntro/>
      <section className="py-16 bg-[#F5F7F9]">
        <div className="max-w-7xl mx-auto px-4 grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      </section>

<ContactCTA/>
    </>
  );
};

export default Blogs;
