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
      review,
      imagesBase64,
      rating,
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
      review,
      images: uploadedImages,
      status: "PENDING",
      rating,
    });

    res.status(201).json(submission);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Failed to submit work.",
    });
  }
};
