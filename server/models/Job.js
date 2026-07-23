import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    budget: {
      type: Number,
      required: true,
    },
    images: {
      type: [String],
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["OPEN", "IN PROGRESS", "DONE"],
      default: "OPEN",
    },
    poster: {
      name: { type: String },
      avatar: { type: String },
      role: { type: String },
    },

    acceptedHelper: {
      type: {
        email: String,
        firstName: String,
        lastName: String,
        wp: String,
        tg: String,
        imo: String,
      },

      validate: {
        validator: function (value) {
          if (!value || Object.keys(value).length === 0) return true;

          return !!(value.wp || value.tg || value.imo);
        },
        message:
          "At least one communication method (WhatsApp, Telegram, or IMO) is required.",
      },
      default: undefined, // Prevents mongoose from creating a blank object on entry
    },
  },
  { timestamps: true },
);

const Job = mongoose.model("Job", jobSchema);

export default Job;
