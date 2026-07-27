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

    helperReview: {
      type: String,
      default: "",
    },

    helperRating: {
      type: Number,
      default: 0,
    },

    posterReview: {
      type: String,
      default: "",
    },

    posterRating: {
      type: Number,
      default: 0,
    },

    images: {
      type: [String],
      default: [],
    },

    paymentScreenshot: {
      type: String,
      default: "",
    },

    paymentNote: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "PAYMENT_PENDING", "COMPLETED", "REJECTED"],
      default: "PENDING",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("WorkSubmission", workSubmissionSchema);
