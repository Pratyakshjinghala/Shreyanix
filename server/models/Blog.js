import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
    },

    shortDescription: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true, // rich text (HTML)
    },

    featuredImage: {
      url: String,
      public_id: String,
      alt: String,
    },

    metaTitle: {
      type: String,
    },

    metaDescription: {
      type: String,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
