import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      index: true,
    },

    location: String,
    jobType: String,
    experience: String,

    shortDescription: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    responsibilities: String,
    requirements: String,
    benefits: String,

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },

    seo: {
      metaTitle: String,
      metaDescription: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
