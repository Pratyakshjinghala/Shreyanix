import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    jobTitle: String,

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    phone: String,

    experience: {
      type: String,
      required: true,
    },

    education: String,

    resume: {
      url: {
        type: String,
        required: true,
      },
      public_id: String,
    },

    message: String,
  },
  { timestamps: true }
);

export default mongoose.model(
  "JobApplication",
  jobApplicationSchema
);
