import express from "express";
import {
  submitWork,
  getSubmissionByJobId,
  getPosterSubmissions,
  getSubmissionById,
  acceptWork,
  submitPayment,
  confirmPayment,
  submitPosterReview,
} from "../controllers/workSubmissionController.js";

const router = express.Router();

router.post("/", submitWork);

router.get("/job/:jobId", getSubmissionByJobId);

router.get("/poster/:email", getPosterSubmissions);

router.get("/:id", getSubmissionById);

router.patch("/:id/accept", acceptWork);
router.patch("/:id/payment", submitPayment);
router.patch("/:id/confirm-payment", confirmPayment);
router.patch("/:id/review", submitPosterReview);
export default router;
