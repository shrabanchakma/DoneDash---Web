import express from "express";
import {
  createJob,
  deleteJob,
  getHelperActiveJobs,
  getHelperJobHistory,
  getJobById,
  getJobs,
  getJobStats,
  getMyJobs,
  getPosterJobHistory,
  hasApplied,
  updateJob,
} from "../controllers/jobController.js";

const router = express.Router();

router.post("/", createJob);
router.get("/", getJobs);
router.get("/user/jobs", getMyJobs);
router.get("/stats", getJobStats);
router.get("/has-applied", hasApplied);

router.get("/:id", getJobById);
router.patch("/:id", updateJob);
router.delete("/:id", deleteJob);
router.get("/helper-active/:email", getHelperActiveJobs);
router.get("/history/poster/:email", getPosterJobHistory);
router.get("/history/helper/:email", getHelperJobHistory);
export default router;
