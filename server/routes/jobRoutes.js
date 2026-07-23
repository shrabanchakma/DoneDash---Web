import express from "express";
import {
  createJob,
  deleteJob,
  getHelperActiveJobs,
  getJobById,
  getJobs,
  getJobStats,
  getMyJobs,
  hasApplied,
  updateJob,
} from "../controllers/jobController.js";

const router = express.Router();

router.post("/", createJob);

router.get("/", getJobs);

router.get("/user/jobs", getMyJobs);

router.get("/stats", getJobStats);

router.get("/has-applied", hasApplied);

router.get("/test", (req, res) => {
  console.log("TEST ROUTE HIT");
  res.json({ success: true });
});

// Dynamic routes ALWAYS LAST
router.get("/:id", getJobById);
router.patch("/:id", updateJob);
router.delete("/:id", deleteJob);
router.get("/helper-active/:email", getHelperActiveJobs);

export default router;
