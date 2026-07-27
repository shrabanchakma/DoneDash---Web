import axios from "axios";
import Job from "../models/Job.js";
import Proposal from "../models/Proposal.js";
import WorkSubmission from "../models/WorkSubmission.js";

// Helper: Upload Logic
const uploadImageToImgbb = async (base64Image) => {
  const url = `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`;
  const data = new URLSearchParams();
  data.append("image", base64Image);

  const response = await axios.post(url, data);
  return response.data.data.url;
};

// Controller: Create Job
export const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      deadline,
      budget,
      imagesBase64,
      userEmail,
      status,
      poster,
    } = req.body;
    console.log("poster", poster);
    // 1. Upload image using the helper above
    const uploadedImageUrls = await Promise.all(
      imagesBase64.map((image) => uploadImageToImgbb(image)),
    );
    // const imageUrl = "somethingImage";

    // 2. Create database entry
    const job = await Job.create({
      title,
      description,
      category,
      location,
      deadline,
      budget,
      images: uploadedImageUrls,
      userEmail,
      status,
      poster,
    });

    res.status(201).json(job);
  } catch (error) {
    // 500 is a generic error; 400 might be better if the user sent bad data
    res
      .status(500)
      .json({ message: error.message, imgbbAPI: process.env.IMGBB_API_KEY });
  }
};

export { uploadImageToImgbb };

// GET all jobs with Pagination and Filters
export const getJobs = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 4;
    const skip = (page - 1) * limit;

    const { categories, minBudget, maxBudget, sort } = req.query;

    // Always restrict queries to jobs with "OPEN" status
    const filter = { status: "OPEN" };

    // 1. Category Filter
    if (categories && categories !== "All") {
      const categoryArray = categories.split(",");
      if (categoryArray.length > 0) {
        filter.category = { $in: categoryArray };
      }
    }

    // 2. Budget Filter
    if (minBudget || maxBudget) {
      filter.budget = {};
      if (minBudget) filter.budget.$gte = Number(minBudget);
      if (maxBudget) filter.budget.$lte = Number(maxBudget);
    }

    // 3. Conditional Sorting Hierarchy
    let sortOption = { createdAt: -1 };

    if (minBudget || maxBudget) {
      sortOption = { budget: 1 };
    }

    if (sort === "budget_high") {
      sortOption = { budget: -1 };
    } else if (sort === "budget_low") {
      sortOption = { budget: 1 };
    }

    // 4. Database Query
    const totalJobs = await Job.countDocuments(filter);
    const jobs = await Job.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    res.json({
      jobs,
      currentPage: page,
      totalPages: Math.ceil(totalJobs / limit),
      totalJobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET jobs by user email
export const getMyJobs = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res
        .status(400)
        .json({ message: "Email query parameter is required" });
    }

    const jobs = await Job.find({
      userEmail: email,
      status: { $ne: "DONE" },
    }).sort({
      createdAt: -1,
    });

    const jobsWithProposalCount = await Promise.all(
      jobs.map(async (job) => {
        const proposalCount = await Proposal.countDocuments({
          jobId: job._id,
          status: "PENDING",
        });
        return {
          ...job.toObject(),
          proposalCount,
        };
      }),
    );

    res.status(200).json(jobsWithProposalCount);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET a single job by ID
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(job);
  } catch (error) {
    // If the ID is not a valid MongoDB ObjectId format, it throws a "CastError"
    res.status(500).json({ message: "Error fetching job details" });
  }
};

export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      category,
      location,
      deadline,
      budget,
      existingImages = [],
      newImages = [],
    } = req.body;

    // 1. Upload new images only if they exist
    let uploadedNewImages = [];
    if (newImages.length > 0) {
      uploadedNewImages = await Promise.all(
        newImages.map((img) => uploadImageToImgbb(img)),
      );
    }

    // 2. Merge existing URLs with new ones
    const updatedImages = [...existingImages, ...uploadedNewImages];

    // 3. Update in MongoDB
    const job = await Job.findByIdAndUpdate(
      id,
      {
        title,
        description,
        category,
        location,
        deadline,
        budget,
        images: updatedImages,
      },
      { new: true, runValidators: true },
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE a job
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found. It might have been already deleted.",
      });
    }

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting job" });
  }
};

// Get Total Number of Jobs + Reviews
export const getJobStats = async (req, res) => {
  try {
    const { email, role } = req.query;

    if (!email) {
      return res.status(400).json({
        message: "Email query parameter is required",
      });
    }

    // ---------------- Poster Stats ----------------
    const jobsPosted = await Job.countDocuments({
      userEmail: email,
    });

    const posterCompletedJobs = await WorkSubmission.find({
      posterEmail: email,
      status: "COMPLETED",
    }).populate("jobId", "budget");

    const totalSpent = posterCompletedJobs.reduce(
      (sum, submission) => sum + (submission.jobId?.budget || 0),
      0,
    );

    // ---------------- Helper Stats ----------------
    const helperCompletedJobs = await WorkSubmission.find({
      helperEmail: email,
      status: "COMPLETED",
    }).populate("jobId", "budget");

    const jobsDone = helperCompletedJobs.length;

    const totalEarned = helperCompletedJobs.reduce(
      (sum, submission) => sum + (submission.jobId?.budget || 0),
      0,
    );

    // ---------------- Recent Reviews ----------------
    let recentReviews = [];

    if (role === "helper") {
      recentReviews = await WorkSubmission.find({
        helperEmail: email,
        posterRating: { $gt: 0 },
      })
        .populate("jobId", "title")
        .sort({ updatedAt: -1 })
        .limit(5);
    } else {
      recentReviews = await WorkSubmission.find({
        posterEmail: email,
        helperRating: { $gt: 0 },
      })
        .populate("jobId", "title")
        .sort({ updatedAt: -1 })
        .limit(5);
    }
    console.log("recentRevies-->", recentReviews);
    res.status(200).json({
      jobsPosted,
      jobsDone,
      totalSpent,
      totalEarned,
      recentReviews,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
// check if the helper has already applied to the job
export const hasApplied = async (req, res) => {
  try {
    const { jobId, email } = req.query;
    const proposal = await Proposal.findOne({
      jobId,
      helperEmail: email,
    });

    if (!proposal) {
      return res.json({
        applied: false,
      });
    }
    res.json({
      applied: !!proposal,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get helpers active jobs
export const getHelperActiveJobs = async (req, res) => {
  try {
    const { email } = req.params;

    const jobs = await Job.find({
      "acceptedHelper.email": email,
      status: "IN PROGRESS",
    }).sort({
      updatedAt: -1,
    });

    res.status(200).json(jobs);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to fetch active jobs.",
    });
  }
};

// Poster Job History
export const getPosterJobHistory = async (req, res) => {
  try {
    const { email } = req.params;

    const submissions = await WorkSubmission.find({
      posterEmail: email,
      status: "COMPLETED",
    })
      .populate("jobId")
      .sort({
        updatedAt: -1,
      });

    res.status(200).json(submissions);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to fetch job history.",
    });
  }
};

// Helper Job History
export const getHelperJobHistory = async (req, res) => {
  try {
    const { email } = req.params;

    const submissions = await WorkSubmission.find({
      helperEmail: email,
      status: "COMPLETED",
    })
      .populate("jobId")
      .sort({
        updatedAt: -1,
      });

    res.status(200).json(submissions);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to fetch job history.",
    });
  }
};
