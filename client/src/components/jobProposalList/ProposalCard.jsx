import { ArrowRight, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProposalCard = ({ proposal }) => {
  const navigate = useNavigate();

  const getStatusStyles = () => {
    switch (proposal.status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700";

      case "ACCEPTED":
        return "bg-emerald-100 text-emerald-700";

      case "REJECTED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-8 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <img
            src={proposal.helperAvatar}
            alt={proposal.helperFirstName}
            className="w-16 h-16 rounded-full object-cover"
          />

          <div>
            <h3 className="text-xl font-bold">
              {proposal.helperFirstName} {proposal.helperLastName}
            </h3>

            <p className="text-gray-500 mt-2 line-clamp-2">
              {proposal.proposalText}
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm text-gray-400">
              <Calendar size={15} />
              {new Date(proposal.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusStyles()}`}
        >
          {proposal.status}
        </span>
      </div>

      <div className="flex justify-end mt-8">
        <button
          onClick={() =>
            navigate(`/my-job-proposals/proposals/${proposal._id}`)
          }
          className="flex items-center gap-2 bg-brand-primary text-white px-6 py-3 rounded-xl hover:opacity-90 transition"
        >
          View Details
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProposalCard;
