import Job from "../models/Job.js";
import WorkSubmission from "../models/WorkSubmission.js";
import axios from "axios";
export const submitWork = async (req, res) => {
  try {
    const {
      jobId,
      helperEmail,
      posterEmail,
      message,
      helperReview,
      helperRating,
      imagesBase64,
    } = req.body;

    const uploadedImages = [];

    for (const base64 of imagesBase64) {
      const formData = new URLSearchParams();

      formData.append("key", process.env.IMGBB_API_KEY);
      formData.append("image", base64);

      const response = await axios.post(
        "https://api.imgbb.com/1/upload",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );

      uploadedImages.push(response.data.data.url);
    }

    const submission = await WorkSubmission.create({
      jobId,
      helperEmail,
      posterEmail,
      message,
      helperReview,
      helperRating,
      images: uploadedImages,
      status: "PENDING",
    });
    res.status(201).json(submission);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to submit work.",
    });
  }
};

export const submitPosterReview = async (req, res) => {
  try {
    const { posterReview, posterRating } = req.body;

    const submission = await WorkSubmission.findByIdAndUpdate(
      req.params.id,
      {
        posterReview,
        posterRating,
      },
      { new: true },
    );

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    res.status(200).json(submission);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to submit review.",
    });
  }
};
// GET submission by Job ID
export const getSubmissionByJobId = async (req, res) => {
  try {
    const submission = await WorkSubmission.findOne({
      jobId: req.params.jobId,
    });

    if (!submission) {
      return res.status(404).json({
        message: "No submission found.",
      });
    }

    res.status(200).json(submission);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch submission.",
    });
  }
};

// GET all submissions for a poster
export const getPosterSubmissions = async (req, res) => {
  try {
    const submissions = await WorkSubmission.find({
      posterEmail: req.params.email,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json(submissions);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch submissions.",
    });
  }
};

// GET one submission
export const getSubmissionById = async (req, res) => {
  try {
    const submission = await WorkSubmission.findById(req.params.id).populate(
      "jobId",
    );

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    res.status(200).json(submission);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch submission.",
    });
  }
};

// Accept work
export const acceptWork = async (req, res) => {
  try {
    const submission = await WorkSubmission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    submission.status = "ACCEPTED";

    await submission.save();

    res.status(200).json({
      message: "Work accepted.",
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to accept work.",
    });
  }
};

// submit payment
export const submitPayment = async (req, res) => {
  try {
    const { id } = req.params;
    const { paymentNote, paymentImageBase64 } = req.body;

    let paymentScreenshot = "";

    if (paymentImageBase64) {
      const formData = new URLSearchParams();

      formData.append("key", process.env.IMGBB_API_KEY);
      formData.append("image", paymentImageBase64);

      const response = await axios.post(
        "https://api.imgbb.com/1/upload",
        formData,
        {
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );

      paymentScreenshot = response.data.data.url;
    }

    const submission = await WorkSubmission.findByIdAndUpdate(
      id,
      {
        paymentScreenshot,
        paymentNote,
        status: "PAYMENT_PENDING",
      },
      {
        new: true,
      },
    );

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    res.json(submission);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to submit payment.",
    });
  }
};

// confirm payment
export const confirmPayment = async (req, res) => {
  try {
    const submission = await WorkSubmission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({
        message: "Submission not found.",
      });
    }

    if (submission.status !== "PAYMENT_PENDING") {
      return res.status(400).json({
        message: "Payment has not been submitted yet.",
      });
    }

    submission.status = "COMPLETED";
    await submission.save();

    await Job.findByIdAndUpdate(submission.jobId, {
      status: "DONE",
    });

    res.json({
      message: "Payment confirmed successfully.",
      submission,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to confirm payment.",
    });
  }
};
