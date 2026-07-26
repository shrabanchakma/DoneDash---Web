import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuth } from "../../../context/AuthContext";
import { CloudUpload, X, Star, Loader2 } from "lucide-react";

export default function SubmitWork() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [imagesBase64, setImagesBase64] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [rating, setRating] = useState(0);

  // 1 & 2. Check for duplicate submission with 404 check and initial loading state
  useEffect(() => {
    const checkSubmission = async () => {
      try {
        await api.get(`/work-submissions/job/${id}`);

        toast.error("You have already submitted work for this job.");
        navigate("/active-jobs");
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error(err);
        }
      } finally {
        setIsChecking(false);
      }
    };

    checkSubmission();
  }, [id, navigate]);

  const handleImage = (e) => {
    const files = Array.from(e.target.files || []);

    const readers = files.map(
      (file) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();

          reader.onloadend = () => {
            const result = reader.result;
            resolve({
              base64: result.split(",")[1],
              preview: result,
            });
          };

          reader.onerror = reject;
          reader.readAsDataURL(file);
        }),
    );

    Promise.all(readers).then((results) => {
      setImagesBase64((prev) => [...prev, ...results.map((img) => img.base64)]);

      setImagePreviews((prev) => [
        ...prev,
        ...results.map((img) => img.preview),
      ]);
    });
  };

  const removeImage = (index) => {
    if (loading) return;
    setImagesBase64((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      toast.error("Please enter a completion message.");
      return;
    }

    if (!review.trim()) {
      toast.error("Please write a review for the poster.");
      return;
    }

    if (rating === 0) {
      toast.error("Please rate the poster.");
      return;
    }

    if (imagesBase64.length === 0) {
      toast.error("Upload at least one screenshot.");
      return;
    }

    try {
      setLoading(true);

      const job = await api.get(`/jobs/${id}`);

      const payload = {
        jobId: id,
        helperEmail: user.email,
        posterEmail: job.data.userEmail,
        message,
        review,
        rating,
        imagesBase64,
      };

      await api.post("/work-submissions", payload);

      toast.success(
        "Work submitted. Waiting for the poster to review your work.",
      );
      navigate("/active-jobs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit work.");
    } finally {
      setLoading(false);
    }
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#348293]/10 to-white">
        <Loader2 className="w-8 h-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#348293]/10 to-white py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 sm:p-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-brand-primary mb-8">
          Submit Completed Work
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Completion Message */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Completion Message <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              disabled={loading}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-200 p-4 text-gray-800 placeholder-gray-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition disabled:bg-gray-50 disabled:cursor-not-allowed"
              placeholder="Describe what you completed and any important notes for the poster..."
            />
          </div>

          {/* Review & Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Review <span className="text-red-500">*</span>
            </label>

            {/* Star Rating */}
            <div className="flex items-center gap-2 mt-3 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  disabled={loading}
                  onClick={() => setRating(star)}
                  className="transition hover:scale-110 disabled:hover:scale-100 disabled:cursor-not-allowed"
                >
                  <Star
                    size={28}
                    fill={rating >= star ? "#facc15" : "none"}
                    stroke={rating >= star ? "#facc15" : "#cbd5e1"}
                  />
                </button>
              ))}

              {rating > 0 && (
                <span className="ml-2 text-sm text-gray-500">{rating}/5</span>
              )}
            </div>

            {/* Review Text */}
            <textarea
              rows={3}
              maxLength={250}
              disabled={loading}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-200 p-4 text-gray-800 placeholder-gray-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition disabled:bg-gray-50 disabled:cursor-not-allowed"
              placeholder="Tell the poster how the job went..."
            />
            <p className="mt-1 text-xs text-gray-400">
              {review.length}/250 characters
            </p>
          </div>

          {/* Upload Box */}
          <div>
            <label
              className={`group flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 p-8 transition ${
                loading
                  ? "bg-gray-50 cursor-not-allowed"
                  : "cursor-pointer hover:border-brand-primary hover:bg-brand-primary/5"
              }`}
            >
              <input
                ref={fileInputRef}
                hidden
                multiple
                type="file"
                disabled={loading}
                accept="image/*"
                onChange={handleImage}
              />
              <CloudUpload
                size={42}
                className={`transition ${
                  loading
                    ? "text-gray-300"
                    : "text-gray-400 group-hover:text-brand-primary"
                }`}
              />
              <p
                className={`mt-4 text-sm font-medium transition ${
                  loading
                    ? "text-gray-400"
                    : "text-gray-600 group-hover:text-brand-primary"
                }`}
              >
                Upload screenshots
              </p>
            </label>
            <p className="mt-2 text-sm text-gray-500">
              Upload at least one screenshot showing the completed work.
            </p>
          </div>

          {/* Image Previews Grid */}
          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {imagePreviews.map((img, index) => (
                <div
                  key={index}
                  className="relative group rounded-xl overflow-hidden border border-gray-100"
                >
                  <img
                    src={img}
                    alt={`Preview ${index + 1}`}
                    className="h-28 w-full object-cover"
                  />
                  {/* 3. Disable image removal during submission */}
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => removeImage(index)}
                    className={`absolute right-2 top-2 rounded-full p-1.5 text-white transition ${
                      loading
                        ? "bg-gray-500/50 cursor-not-allowed"
                        : "bg-black/60 hover:bg-red-600 cursor-pointer"
                    }`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-brand-primary py-4 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              "Submit Work for Review"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
