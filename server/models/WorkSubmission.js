import mongoose from "mongoose";

const workSubmissionSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    helperEmail: {
      type: String,
      required: true,
    },

    posterEmail: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      required: true,
    },

    review: {
      type: String,
      default: "",
    },
    rating: {
      type: String,
      default: 0,
    },

    images: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      default: "PENDING",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("WorkSubmission", workSubmissionSchema);
