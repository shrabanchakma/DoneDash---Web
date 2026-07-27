import { MapPin, Clock, Wallet, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import ProposalStatusBadge from "./ProposalStatusBadge";

const ProposalCard = ({ proposal }) => {
  const { jobId, proposalText, status, createdAt } = proposal;
  console.log("proposal", proposal);
  const isLongProposal = proposalText.length > 160;

  const displayProposal = isLongProposal
    ? `${proposalText.substring(0, 160)}...`
    : proposalText;

  const submittedDate = new Date(createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="flex h-full flex-col rounded-[2.5rem] border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-teal-900/5 cursor-pointer">
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="line-clamp-2 text-xl font-bold text-gray-900">
            {jobId?.title}
          </h3>

          <p className="mt-2 text-sm font-medium text-brand-primary">
            {jobId?.category}
          </p>
        </div>

        <ProposalStatusBadge status={status} />
      </div>

      {/* Location */}
      <div className="mb-5 flex items-center gap-2 text-sm text-gray-500">
        <MapPin size={16} className="text-gray-400" />

        <span>{jobId?.location}</span>
      </div>

      {/* Proposal */}
      <div className="flex-1">
        <p className="text-sm leading-7 text-gray-500">
          {displayProposal}

          {isLongProposal && (
            <span className="ml-1 font-semibold text-brand-primary">
              Read More
            </span>
          )}
        </p>
      </div>

      <div className="my-6 h-px bg-gray-100" />

      {/* Footer */}
      <div className="flex items-center justify-between">
        {/* Budget */}

        <div className="flex items-center gap-2">
          <Wallet size={16} className="text-brand-primary" />

          <span className="font-bold text-gray-900">৳ {jobId?.budget}</span>
        </div>

        {/* View Job */}

        <Link
          to={`/jobs/job-details/${jobId?._id}`}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-brand-primary hover:underline"
        >
          <Eye size={15} />
          View Job
        </Link>

        {/* Submitted Date */}

        <div className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-gray-400">
          <Clock size={13} />

          <span>{submittedDate}</span>
        </div>
      </div>
    </div>
  );
};

export default ProposalCard;
