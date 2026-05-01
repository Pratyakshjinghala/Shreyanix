import Blog from "../models/Blog.js";
import slugify from "slugify";
import cloudinary from "../config/cloudinary.js";

/* =====================================================
   ADMIN CONTROLLERS
===================================================== */

/**
 * Create new blog (Admin)
 */
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      shortDescription,
      content,
      featuredImage,
      metaTitle,
      metaDescription,
      status,
    } = req.body;

    if (!title || !shortDescription || !content) {
      return res.status(400).json({
        message: "Title, short description and content are required",
      });
    }

    const slug = slugify(title, { lower: true, strict: true });

    const exists = await Blog.findOne({ slug });
    if (exists) {
      return res.status(400).json({
        message: "Blog with same title already exists",
      });
    }

    const blog = await Blog.create({
      title,
      slug,
      shortDescription,
      content,
      featuredImage: featuredImage || {},
      metaTitle,
      metaDescription,
      status,
    });

    res.status(201).json(blog);
  } catch (err) {
    console.error("Create Blog Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get all blogs (Admin)
 */
export const getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (err) {
    console.error("Get Blogs Admin Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Update blog (Admin)
 */
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const {
      title,
      shortDescription,
      content,
      featuredImage,
      metaTitle,
      metaDescription,
      status,
    } = req.body;

    if (title && title !== blog.title) {
      blog.title = title;
      blog.slug = slugify(title, { lower: true, strict: true });
    }

    if (shortDescription) blog.shortDescription = shortDescription;
    if (content) blog.content = content;
    if (metaTitle !== undefined) blog.metaTitle = metaTitle;
    if (metaDescription !== undefined)
      blog.metaDescription = metaDescription;
    if (status) blog.status = status;

    if (
      featuredImage &&
      featuredImage.public_id &&
      blog.featuredImage?.public_id &&
      featuredImage.public_id !== blog.featuredImage.public_id
    ) {
      await cloudinary.uploader.destroy(blog.featuredImage.public_id);
      blog.featuredImage = featuredImage;
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    console.error("Update Blog Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Delete blog (Admin)
 */
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    if (blog.featuredImage?.public_id) {
      await cloudinary.uploader.destroy(blog.featuredImage.public_id);
    }

    await blog.deleteOne();
    res.json({ message: "Blog deleted successfully" });
  } catch (err) {
    console.error("Delete Blog Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   PUBLIC CONTROLLERS
===================================================== */

/**
 * Get published blogs (Public)
 */
export const getPublishedBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ status: "published" })
      .select("title slug shortDescription featuredImage createdAt")
      .sort({ createdAt: -1 });

    res.json(blogs);
  } catch (err) {
    console.error("Get Public Blogs Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * Get blog by slug (Public)
 */
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
      status: "published",
    });

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (err) {
    console.error("Get Blog By Slug Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
