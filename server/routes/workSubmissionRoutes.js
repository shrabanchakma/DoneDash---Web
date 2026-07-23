import express from "express";
import { submitWork } from "../controllers/workSubmissionController.js";

const router = express.Router();

router.post("/", submitWork);

export default router;
