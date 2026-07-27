import {
  ArrowRight,
  Briefcase,
  DollarSign,
  FileText,
  User,
  Mail,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { SiImessage } from "react-icons/si";

const JobProposalCard = ({ job }) => {
  const navigate = useNavigate();
  console.log("job from job proposal card->", job);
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

  // Helper or Poster details extracted cleanly
  const helperName = job.acceptedHelper
    ? `${job.acceptedHelper.firstName || ""} ${job.acceptedHelper.lastName || ""}`.trim()
    : null;
  const helperEmail = job.acceptedHelper?.email;

  return (
    <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-lg transition">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-gray-900 line-clamp-2">
          {job.title}
        </h2>

        <span
          className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${
            job.status === "IN PROGRESS"
              ? "bg-emerald-100 text-emerald-700"
              : "bg-sky-100 text-sky-700"
          }`}
        >
          {job.status}
        </span>
      </div>

      {/* Job Info */}
      <div className="mt-6 space-y-3">
        {/* Category Row with User Info aligned on the Right */}
        <div className="flex items-center justify-between text-gray-500">
          <div className="flex items-center gap-2">
            <Briefcase size={18} />
            <span>{job.category}</span>
          </div>

          {/* User Name & Email directly on the right */}
          {(helperName || helperEmail) && (
            <div className="flex items-center gap-3 text-xs text-gray-600 bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
              {helperName && (
                <div className="flex items-center gap-1 font-medium">
                  <User size={14} className="text-gray-400" />
                  <span>{helperName}</span>
                </div>
              )}
              {helperEmail && (
                <div className="flex items-center gap-1 font-medium text-gray-500">
                  <Mail size={14} className="text-gray-400" />
                  <span>{helperEmail}</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-gray-500">
          <DollarSign size={18} />
          <span>৳ {job.budget}</span>
        </div>

        {/* Proposal Count / Contact Helper */}
        {job.status === "IN PROGRESS" ? (
          <div className="pt-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-400">
              Contact Your Helper
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {/* WhatsApp */}
              <a
                href={
                  job.acceptedHelper?.wp
                    ? `https://wa.me/${job.acceptedHelper.wp}`
                    : undefined
                }
                target="_blank"
                rel="noreferrer"
                className={getContactButtonClasses(
                  !!job.acceptedHelper?.wp,
                  "green",
                )}
              >
                <FaWhatsapp size={20} />
                <span className="text-sm font-semibold">WhatsApp</span>
              </a>

              {/* Telegram */}
              <a
                href={
                  job.acceptedHelper?.tg
                    ? `https://t.me/${job.acceptedHelper.tg}`
                    : undefined
                }
                target="_blank"
                rel="noreferrer"
                className={getContactButtonClasses(
                  !!job.acceptedHelper?.tg,
                  "blue",
                )}
              >
                <FaTelegramPlane size={18} />
                <span className="text-sm font-semibold">Telegram</span>
              </a>

              {/* IMO */}
              <a
                href={
                  job.acceptedHelper?.imo
                    ? `https://imo.im/${job.acceptedHelper.imo}`
                    : undefined
                }
                target="_blank"
                rel="noreferrer"
                className={getContactButtonClasses(
                  !!job.acceptedHelper?.imo,
                  "gray",
                )}
              >
                <SiImessage size={18} />
                <span className="text-sm font-semibold">IMO</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 pt-2">
            <div className="flex items-center gap-2 rounded-full bg-brand-primary/10 px-3 py-1">
              <FileText size={16} className="text-brand-primary" />
              <span className="text-sm font-semibold text-brand-primary">
                {job.proposalCount || 0} Proposal
                {(job.proposalCount || 0) !== 1 && "s"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action */}
      {job.status === "IN PROGRESS" ? (
        job.submission ? (
          job.submission.status === "PENDING" ? (
            <button
              onClick={() => navigate(`/submitted-work/${job.submission._id}`)}
              className="mt-8 w-full rounded-xl bg-emerald-600 py-3 font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              View Submitted Work
            </button>
          ) : job.submission.status === "WORK_ACCEPTED" ? (
            <button
              onClick={() => navigate(`/submit-payment/${job.submission._id}`)}
              className="mt-8 w-full rounded-xl bg-brand-primary py-3 font-semibold text-white hover:opacity-90 cursor-pointer"
            >
              Submit Payment
            </button>
          ) : job.submission.status === "PAYMENT_PENDING" ? (
            <div className="mt-8 rounded-xl bg-yellow-50 border border-yellow-200 p-4 text-center">
              <p className="text-sm text-yellow-700">
                Waiting for the helper to confirm payment.
              </p>
            </div>
          ) : (
            <div className="mt-8 rounded-xl bg-green-50 border border-green-200 p-4 text-center">
              <p className="text-sm text-green-700">
                Job completed successfully.
              </p>
            </div>
          )
        ) : (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Waiting for the helper to submit the completed work.
            </p>
          </div>
        )
      ) : (
        <button
          onClick={() => navigate(`/my-job-proposals/${job._id}`)}
          className="mt-8 w-full rounded-xl bg-brand-primary py-3 font-semibold text-white transition hover:opacity-90 flex items-center justify-center gap-2"
        >
          View Proposals
          <ArrowRight size={18} />
        </button>
      )}
    </div>
  );
};

export default JobProposalCard;
