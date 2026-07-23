import mongoose from "mongoose";

const proposalSchema = new mongoose.Schema(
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

    helperFirstName: {
      type: String,
      required: true,
    },
    helperLastName: {
      type: String,
      required: true,
    },

    helperAvatar: {
      type: String,
      default: "",
    },

    proposalText: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "REJECTED"],
      default: "PENDING",
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Proposal", proposalSchema);
