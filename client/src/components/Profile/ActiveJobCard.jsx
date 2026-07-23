import { Briefcase, Clock, ChevronRight } from "lucide-react";

function ActiveJobCard({ job }) {
  const statusColor =
    job.status === "In Progress"
      ? "bg-action-success/10 text-action-success-active"
      : "bg-status-pending/20 text-donedash-600";

  return (
    <div className="bg-white rounded-xl border border-donedash-50 p-4 flex items-center gap-3 cursor-pointer hover:border-donedash-400 transition-all">
      <div className="w-9 h-9 rounded-lg bg-donedash-50 flex items-center justify-center flex-shrink-0">
        <Briefcase className="w-4 h-4 text-donedash-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-900 text-sm truncate">
          {job.title}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <Clock className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-500">{job.dueDate}</span>
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor}`}
          >
            {job.status}
          </span>
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-gray-900 text-sm">৳{job.pay}</p>
        <ChevronRight className="w-4 h-4 text-gray-400 ml-auto mt-0.5" />
      </div>
    </div>
  );
}

export default ActiveJobCard;
