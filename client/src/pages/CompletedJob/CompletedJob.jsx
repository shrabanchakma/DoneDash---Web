import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

const CompletedJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/work-submissions/${id}`);
        setSubmission(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load completed job.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Completed job not found.
      </div>
    );
  }

  const job = submission.jobId || {};

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#348293]/10 to-white py-10 px-4">
      <div className="max-w-5xl mx-auto rounded-[32px] border border-gray-100 bg-white p-8 shadow-sm">
        <h1 className="mb-8 text-4xl font-bold text-brand-primary">
          Completed Job
        </h1>

        {/* Job Information */}

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-sm text-gray-400">Job Title</p>
            <p className="font-semibold">{job.title}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Category</p>
            <p className="font-semibold">{job.category}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Budget</p>
            <p className="font-semibold">৳{job.budget}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Location</p>
            <p className="font-semibold">{job.location}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Poster</p>
            <p className="font-semibold">{submission.posterEmail}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Helper</p>
            <p className="font-semibold">{submission.helperEmail}</p>
          </div>
        </div>

        {/* Completion Message */}

        <div className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">Completion Message</h2>

          <div className="rounded-2xl border bg-gray-50 p-5 whitespace-pre-wrap">
            {submission.message}
          </div>
        </div>

        {/* Review */}

        <div className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">Review</h2>

          <div className="rounded-2xl border bg-gray-50 p-5 whitespace-pre-wrap">
            {submission.review}
          </div>
        </div>

        {/* Rating */}

        <div className="mt-8">
          <h2 className="mb-3 text-xl font-semibold">Rating</h2>

          <div className="text-3xl">
            {"⭐".repeat(Number(submission.rating))}
          </div>
        </div>

        {/* Work Screenshots */}

        <div className="mt-8">
          <h2 className="mb-4 text-xl font-semibold">Work Screenshots</h2>

          <div className="grid gap-4 md:grid-cols-3">
            {submission.images?.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Work ${index + 1}`}
                className="h-56 w-full rounded-2xl border object-cover"
              />
            ))}
          </div>
        </div>

        {/* Payment Proof */}

        <div className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">Payment Proof</h2>

          <img
            src={submission.paymentScreenshot}
            alt="Payment"
            className="w-full rounded-2xl border"
          />

          <div className="mt-4 rounded-2xl border bg-gray-50 p-5 whitespace-pre-wrap">
            {submission.paymentNote || "No payment note."}
          </div>
        </div>

        {/* Status */}

        <div className="mt-8">
          <span className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-700">
            ✅ Completed
          </span>
        </div>

        {/* Back */}

        <button
          onClick={() => navigate(-1)}
          className="mt-10 w-full rounded-2xl border border-gray-300 py-4 font-semibold cursor-pointer"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default CompletedJob;
