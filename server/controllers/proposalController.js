import Proposal from "../models/Proposal.js";
import Job from "../models/Job.js";

export const createProposal = async (req, res) => {
  try {
    const existingProposal = await Proposal.findOne({
      jobId: req.body.jobId,
      helperEmail: req.body.helperEmail,
    });

    if (existingProposal) {
      return res.status(400).json({
        message: "You already submitted a proposal.",
      });
    }

    const proposal = await Proposal.create(req.body);

    res.status(201).json(proposal);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getJobProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find({
      jobId: req.params.jobId,
    });

    res.json(proposals);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getHelperProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find({
      helperEmail: req.params.email,
      status: { $ne: "ACCEPTED" },
    })
      .populate("jobId")
      .sort({ createdAt: -1 });

    res.json(proposals);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const acceptProposal = async (req, res) => {
  try {
    const { whatsapp, telegram, imo } = req.body;
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) {
      return res.status(404).json({
        message: "Proposal not found",
      });
    }

    proposal.status = "ACCEPTED";
    await proposal.save();

    await Job.findByIdAndUpdate(proposal.jobId, {
      status: "IN PROGRESS",
      acceptedHelper: {
        email: proposal.helperEmail,
        firstName: proposal.helperFirstName,
        lastName: proposal.helperLastName,
        avatar: proposal.helperAvatar,
        wp: whatsapp || "",
        tg: telegram || "",
        imo: imo || "",
      },
    });

    await Proposal.updateMany(
      {
        jobId: proposal.jobId,
        _id: { $ne: proposal._id },
      },
      {
        status: "REJECTED",
      },
    );

    res.json({
      message: "Proposal accepted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get a specific proposal
export const getProposalById = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id).populate("jobId");

    if (!proposal) {
      return res.status(404).json({
        message: "Proposal not found",
      });
    }

    res.status(200).json(proposal);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
