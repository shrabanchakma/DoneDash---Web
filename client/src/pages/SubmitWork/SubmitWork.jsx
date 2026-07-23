import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuth } from "../../../context/AuthContext";
import { CloudUpload, X, Star } from "lucide-react";

export default function SubmitWork() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const fileInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [imagesBase64, setImagesBase64] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [rating, setRating] = useState(0);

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
    setImagesBase64((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      toast.error("Please enter a completion message.");
      return;
    }

    if (imagesBase64.length === 0) {
      toast.error("Upload at least one screenshot.");
      return;
    }

    try {
      setLoading(true);

      // fetch the job to get poster email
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

      toast.success("Work submitted successfully.");
      navigate("/active-jobs");
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit work.");
    } finally {
      setLoading(false);
    }
  };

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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-200 p-4 text-gray-800 placeholder-gray-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition"
              placeholder="Describe what you've completed..."
            />
          </div>

          {/* ===========================
                  REVIEW & RATING
        =========================== */}

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Review
              <span className="text-gray-400 font-normal"> (Optional)</span>
            </label>

            {/* Star Rating */}
            <div className="flex items-center gap-2 mt-3 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="cursor-pointer transition hover:scale-110"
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
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-200 p-4 text-gray-800 placeholder-gray-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition"
              placeholder="Share your experience with this job (optional)..."
            />
          </div>

          {/* Upload Box */}
          <div>
            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 p-8 transition hover:border-brand-primary hover:bg-brand-primary/5">
              <input
                ref={fileInputRef}
                hidden
                multiple
                type="file"
                accept="image/*"
                onChange={handleImage}
              />
              <CloudUpload
                size={42}
                className="text-gray-400 group-hover:text-brand-primary transition"
              />
              <p className="mt-4 text-sm font-medium text-gray-600 group-hover:text-brand-primary transition">
                Upload screenshots
              </p>
            </label>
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
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white transition hover:bg-red-600 cursor-pointer"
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
            className="w-full rounded-2xl bg-brand-primary py-4 font-semibold text-white transition hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? "Submitting..." : "Submit Work"}
          </button>
        </form>
      </div>
    </div>
  );
}
