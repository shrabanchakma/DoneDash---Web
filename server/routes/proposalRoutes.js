import express from "express";
import {
  createProposal,
  getJobProposals,
  getHelperProposals,
  acceptProposal,
  getProposalById,
} from "../controllers/proposalController.js";

const router = express.Router();

router.post("/", createProposal);

router.get("/job/:jobId", getJobProposals);

router.get("/helper/:email", getHelperProposals);
router.get("/:id", getProposalById);
router.patch("/:id/accept", acceptProposal);

export default router;
