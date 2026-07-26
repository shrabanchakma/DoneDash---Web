import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

const PaymentVerification = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/work-submissions/${id}`);
        setSubmission(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load payment details.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubmission();
  }, [id]);

  const handleConfirm = async () => {
    try {
      setConfirming(true);

      await api.patch(`/work-submissions/${id}/confirm-payment`);

      toast.success("Payment confirmed. Job completed!");

      navigate("/active-jobs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to confirm payment.");
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Submission not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#348293]/10 to-white py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-[32px] border border-gray-100 shadow-sm p-8">
        <h1 className="text-4xl font-bold text-brand-primary mb-8">
          Payment Verification
        </h1>

        {/* Payment Screenshot */}

        <div>
          <h2 className="text-xl font-semibold mb-4">Payment Screenshot</h2>

          <img
            src={submission.paymentScreenshot}
            alt="Payment Screenshot"
            className="w-full rounded-2xl border object-cover"
          />
        </div>

        {/* Payment Note */}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Payment Note</h2>

          <div className="rounded-2xl border bg-gray-50 p-5">
            {submission.paymentNote || "No payment note."}
          </div>
        </div>

        {/* Completion Message */}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Completion Message</h2>

          <div className="rounded-2xl border bg-gray-50 p-5 whitespace-pre-wrap">
            {submission.message}
          </div>
        </div>

        {/* Review */}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Helper Review</h2>

          <div className="rounded-2xl border bg-gray-50 p-5 whitespace-pre-wrap">
            {submission.review}
          </div>
        </div>

        {/* Rating */}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Rating</h2>

          <div className="text-3xl">
            {"⭐".repeat(Number(submission.rating))}
          </div>
        </div>

        {/* Work Screenshots */}

        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Work Screenshots</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {submission.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Work ${index + 1}`}
                className="rounded-2xl border h-56 w-full object-cover"
              />
            ))}
          </div>
        </div>

        {/* Buttons */}

        <div className="mt-10 flex gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex-1 rounded-2xl border border-gray-300 py-4 font-semibold cursor-pointer"
          >
            Back
          </button>

          <button
            onClick={handleConfirm}
            disabled={confirming}
            className="flex-1 rounded-2xl bg-brand-primary py-4 text-white font-semibold hover:opacity-90 disabled:opacity-50 cursor-pointer"
          >
            {confirming ? "Confirming..." : "Confirm Payment"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentVerification;
