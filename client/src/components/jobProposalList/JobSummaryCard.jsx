import { Briefcase, DollarSign, FileText } from "lucide-react";

const JobSummaryCard = ({ job, proposalCount }) => {
  const getStatusStyles = () => {
    switch (job.status) {
      case "OPEN":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";

      case "PROPOSAL_ACCEPTED":
        return "bg-sky-100 text-sky-700 border-sky-200";

      case "COMPLETED":
        return "bg-gray-100 text-gray-700 border-gray-200";

      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 mt-8">
      <div className="flex justify-between items-start gap-5">
        <div>
          <h2 className="text-2xl font-bold">{job.title}</h2>

          <div className="flex flex-wrap gap-5 mt-5 text-gray-500">
            <div className="flex items-center gap-2">
              <Briefcase size={18} />
              {job.category}
            </div>

            <div className="flex items-center gap-2">
              <DollarSign size={18} />৳ {job.budget}
            </div>

            <div className="flex items-center gap-2">
              <FileText size={18} />
              {proposalCount} Proposal{proposalCount !== 1 && "s"}
            </div>
          </div>
        </div>

        <span
          className={`px-3 py-1 rounded-full border text-xs font-bold uppercase ${getStatusStyles()}`}
        >
          {job.status}
        </span>
      </div>
    </div>
  );
};

export default JobSummaryCard;
