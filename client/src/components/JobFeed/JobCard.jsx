import React from "react";
import TakaIcon from "../../components/ui/TakaIcon";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(`/jobs/job-details/${job._id}`);
  };
  return (
    <div
      onClick={handleNavigation}
      className="group bg-white rounded-[2rem] p-8 shadow-sm border border-gray-50 hover:shadow-xl hover:shadow-[#348293]/5 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden cursor-pointer"
    >
      <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] uppercase tracking-widest bg-[#348293]/10 text-[#348293] px-4 py-1.5 rounded-full font-bold">
          {job.category}
        </span>
        <div className="flex items-center gap-1 text-[#348293] font-black text-lg">
          <TakaIcon size={18} />
          <span>{job.budget}</span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#348293] transition-colors line-clamp-1">
        {job.title}
      </h3>

      <p className="text-gray-500 text-sm mt-3 line-clamp-2 leading-relaxed">
        {job.description}
      </p>

      <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-tight">
          {new Date(job.createdAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <button className="text-sm font-bold text-[#348293] hover:underline cursor-pointer">
          View Details →
        </button>
      </div>
    </div>
  );
};

export default JobCard;
