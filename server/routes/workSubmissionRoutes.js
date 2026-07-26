import express from "express";
import {
  submitWork,
  getSubmissionByJobId,
  getPosterSubmissions,
} from "../controllers/workSubmissionController.js";

const router = express.Router();

router.post("/", submitWork);

router.get("/job/:jobId", getSubmissionByJobId);
router.get("/poster/:email", getPosterSubmissions);

export default router;
