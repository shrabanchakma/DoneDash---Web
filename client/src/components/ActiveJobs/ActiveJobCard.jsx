import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  DollarSign,
  MapPin,
  Briefcase,
  ArrowRight,
  XCircle,
} from "lucide-react";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { SiImessage } from "react-icons/si";
import api from "../../api/axios";

const ActiveJobCard = ({ job }) => {
  const navigate = useNavigate();
  console.log("job from active job card-->", job);
  const helper = job.acceptedHelper || {};

  const whatsapp = helper.wp || helper.whatsapp;
  const telegram = helper.tg || helper.telegram;
  const imo = helper.imo;

  const [submission, setSubmission] = useState(null);
  const [loadingSubmission, setLoadingSubmission] = useState(true);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/work-submissions/job/${job._id}`);
        setSubmission(res.data);
      } catch (err) {
        // No submission yet is completely normal
        if (err.response?.status !== 404) {
          console.log(err);
        }
      } finally {
        setLoadingSubmission(false);
      }
    };

    fetchSubmission();
  }, [job._id]);

  const getContactButtonClasses = (isAvailable, color) => {
    if (!isAvailable) {
      return "flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-4 py-2 text-gray-400 cursor-not-allowed pointer-events-none";
    }

    switch (color) {
      case "green":
        return "flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-2 text-green-700 transition hover:bg-green-100 cursor-pointer";

      case "blue":
        return "flex items-center gap-2 rounded-xl border border-sky-100 bg-sky-50 px-4 py-2 text-sky-700 transition hover:bg-sky-100 cursor-pointer";

      default:
        return "flex items-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-4 py-2 text-gray-700 transition hover:bg-gray-200 cursor-pointer";
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-lg transition">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-gray-900 line-clamp-2">
          {job.title}
        </h2>
        <span
          className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${
            job.status === "DONE"
              ? "bg-blue-100 text-blue-700"
              : "bg-emerald-100 text-emerald-700"
          }`}
        >
          {job.status === "DONE" ? "Completed" : "In Progress"}
        </span>
      </div>

      {/* Description */}
      {job.description && (
        <p className="text-gray-500 mt-3 line-clamp-2 text-sm leading-relaxed">
          {job.description}
        </p>
      )}

      {/* Job Info */}
      <div className="mt-6 space-y-3">
        {/* Category & Poster */}
        <div className="flex items-center justify-between text-gray-500">
          {job.category && (
            <div className="flex items-center gap-2">
              <Briefcase size={18} />
              <span>{job.category}</span>
            </div>
          )}

          {job.poster?.name && (
            <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              <User size={14} className="text-gray-400" />
              <span>{job.poster.name}</span>
            </div>
          )}
        </div>

        {/* Location */}
        {job.location && (
          <div className="flex items-center gap-2 text-gray-500">
            <MapPin size={18} />
            <span>{job.location}</span>
          </div>
        )}

        {/* Budget */}
        <div className="flex items-center gap-2 text-gray-500">
          <DollarSign size={18} />
          <span>৳ {job.budget}</span>
        </div>

        {/* Communication */}
        <div className="pt-2">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
            Contact Details
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsapp ? `https://wa.me/${whatsapp}` : undefined}
              target="_blank"
              rel="noreferrer"
              className={getContactButtonClasses(!!whatsapp, "green")}
            >
              <FaWhatsapp size={20} />
              <span className="text-sm font-semibold">WhatsApp</span>
            </a>

            <a
              href={telegram ? `https://t.me/${telegram}` : undefined}
              target="_blank"
              rel="noreferrer"
              className={getContactButtonClasses(!!telegram, "blue")}
            >
              <FaTelegramPlane size={18} />
              <span className="text-sm font-semibold">Telegram</span>
            </a>

            <a
              href={imo ? `https://imo.im/${imo}` : undefined}
              target="_blank"
              rel="noreferrer"
              className={getContactButtonClasses(!!imo, "gray")}
            >
              <SiImessage size={18} />
              <span className="text-sm font-semibold">IMO</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
        {loadingSubmission ? (
          <>
            <button
              disabled
              className="w-full rounded-xl bg-gray-200 py-3 font-semibold text-gray-500"
            >
              Loading...
            </button>

            <button
              disabled
              className="w-full rounded-xl bg-gray-100 py-3 font-semibold text-gray-400"
            >
              Loading...
            </button>
          </>
        ) : !submission ? (
          <>
            <button
              onClick={() => navigate(`/submit-work/${job._id}`)}
              className="w-full rounded-xl bg-brand-primary py-3 font-semibold text-white transition hover:opacity-90 flex items-center justify-center gap-2 cursor-pointer"
            >
              Submit Work
              <ArrowRight size={18} />
            </button>

            <button className="w-full rounded-xl border border-red-200 bg-red-50 py-3 font-semibold text-red-600 transition hover:bg-red-100 flex items-center justify-center gap-2 cursor-pointer">
              <XCircle size={18} />
              Cancel Job
            </button>
          </>
        ) : submission.status === "PENDING" ? (
          <>
            <button
              disabled
              className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white"
            >
              ✓ Work Submitted
            </button>

            <button
              disabled
              className="w-full rounded-xl border border-gray-200 bg-gray-100 py-3 font-semibold text-gray-500"
            >
              Waiting for Approval
            </button>
          </>
        ) : submission.status === "PAYMENT_PENDING" ? (
          <>
            <button
              onClick={() =>
                navigate(`/payment-verification/${submission._id}`)
              }
              className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white cursor-pointer"
            >
              Confirm Payment
            </button>

            <button
              onClick={() =>
                navigate(`/payment-verification/${submission._id}`)
              }
              className="w-full rounded-xl border border-brand-primary text-brand-primary py-3 font-semibold hover:bg-brand-primary hover:text-white transition cursor-pointer"
            >
              View Payment
            </button>
          </>
        ) : (
          <>
            <button
              disabled
              className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white"
            >
              ✓ Job Completed
            </button>

            <button
              disabled
              className="w-full rounded-xl border border-gray-200 bg-gray-100 py-3 font-semibold text-gray-500"
            >
              Payment Confirmed
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ActiveJobCard;
