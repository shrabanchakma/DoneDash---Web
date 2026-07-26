import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { CloudUpload, X } from "lucide-react";

export default function SubmitPayment() {
  const { id } = useParams();

  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [paymentNote, setPaymentNote] = useState("");
  const [paymentImageBase64, setPaymentImageBase64] = useState("");
  const [paymentPreview, setPaymentPreview] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setPaymentPreview(reader.result);
      setPaymentImageBase64(reader.result.split(",")[1]);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setPaymentPreview("");
    setPaymentImageBase64("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paymentImageBase64) {
      toast.error("Please upload a payment screenshot.");
      return;
    }

    try {
      setLoading(true);

      await api.patch(`/work-submissions/${id}/payment`, {
        paymentNote,
        paymentImageBase64,
      });

      toast.success("Payment submitted.");

      navigate("/my-job-proposals");
    } catch (err) {
      console.log(err);

      toast.error("Failed to submit payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#348293]/10 to-white py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-[32px] shadow-sm border border-gray-100 p-6 sm:p-10">
        <h1 className="text-4xl font-bold text-brand-primary mb-8">
          Submit Payment
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Payment Note
            </label>

            <textarea
              rows={4}
              value={paymentNote}
              onChange={(e) => setPaymentNote(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-gray-200 p-4 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 outline-none"
              placeholder="Optional note..."
            />
          </div>

          <div>
            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 p-8 hover:border-brand-primary hover:bg-brand-primary/5 transition">
              <input
                ref={fileInputRef}
                hidden
                type="file"
                accept="image/*"
                onChange={handleImage}
              />

              <CloudUpload
                size={42}
                className="text-gray-400 group-hover:text-brand-primary"
              />

              <p className="mt-4 text-sm font-medium text-gray-600">
                Upload Payment Screenshot
              </p>
            </label>
          </div>

          {paymentPreview && (
            <div className="relative rounded-xl overflow-hidden border">
              <img src={paymentPreview} className="w-full h-72 object-cover" />

              <button
                type="button"
                onClick={removeImage}
                className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full hover:bg-red-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-2xl bg-brand-primary py-4 text-white font-semibold hover:opacity-90 disabled:opacity-60 cursor-pointer"
          >
            {loading ? "Submitting..." : "Submit Payment"}
          </button>
        </form>
      </div>
    </div>
  );
}
