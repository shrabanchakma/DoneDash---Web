import React from "react";
import {
  MapPin,
  Calendar,
  MessageSquare,
  Receipt,
  Star,
  User,
  Clock,
  Edit3,
  AlertTriangle,
  Trash2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const JobCard = ({ job, history = false }) => {
  const navigate = useNavigate();
  const {
    id,
    title,
    description,
    location,
    status,
    stats,
    deadline,
    assignedTo,
    rating,
    completedDate,
  } = job;
  console.log("job from jobcard --> ", job);
  const isLongDescription = description?.length > 178;
  const displayDescription = isLongDescription
    ? `${description.substring(0, 178)}...`
    : description;
  // Status Badge Logic
  const getStatusStyles = () => {
    switch (status) {
      case "OPEN":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "IN PROGRESS":
        return "bg-sky-100 text-sky-700 border-sky-200";
      case "DONE":
        return "bg-gray-100 text-gray-500 border-gray-200";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleCardClick = () => {
    if (history) {
      navigate(`/completed-job/${id}`);
      return;
    }

    navigate(`/jobs/${id}`);
  };

  const handleUpdateClick = (e) => {
    e.stopPropagation(); // Prevents handleCardClick from firing
    navigate(`/jobs/update/${id}`);
  };

  return (
    <div className="group flex h-full flex-col rounded-[2.5rem] border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-teal-900/5 cursor-pointer">
      {/* Header: Title & Status Badge */}
      <div className="mb-4 flex items-start justify-between gap-4">
        <h3
          onClick={handleCardClick}
          className="text-xl font-bold leading-tight text-gray-900 line-clamp-2 hover:underline"
        >
          {title}
        </h3>
        <span
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${getStatusStyles()}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${status === "OPEN" ? "bg-emerald-500" : status === "IN PROGRESS" ? "bg-sky-500" : "bg-gray-400"}`}
          />
          {status}
        </span>
      </div>

      {/* Meta Info Section */}
      <div className="mb-6 space-y-2">
        {status === "IN PROGRESS" ? (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <User size={16} className="text-gray-400" />
            <span className="font-medium">
              Assigned to:{" "}
              <span className="text-gray-900 font-semibold">{assignedTo}</span>
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={16} className="text-gray-400" />
            <span className="font-medium">{location}</span>
          </div>
        )}
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-500">
        {displayDescription}
        {isLongDescription && (
          <span className="ml-1 font-bold text-[#348293] hover:underline">
            More details
          </span>
        )}
      </p>

      {/* Footer Divider */}
      <div className="mb-6 h-px w-full bg-gray-100" />

      {/* Bottom Action Bar */}
      <div className="flex items-center justify-between">
        {status === "OPEN" && (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-50 font-bold text-sky-600 text-xs">
              {stats.proposals}
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-900">
              New Proposals
            </span>
          </div>
        )}
        {!history && (
          <button
            onClick={handleUpdateClick}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-[#348293] hover:underline cursor-pointer"
          >
            <Edit3 size={14} />
            Update
          </button>
        )}
        {status === "IN PROGRESS" && (
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#348293] transition hover:opacity-70">
            <MessageSquare size={16} />
            Message Pro
          </button>
        )}

        {status === "DONE" && history && (
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600">
            <Receipt size={16} />
            COMPLETED
          </div>
        )}

        {/* Dynamic Timing/Rating Info */}
        <div className="text-right">
          {status === "DONE" ? (
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill={i < rating ? "#f97316" : "none"}
                  stroke={i < rating ? "#f97316" : "#cbd5e1"}
                />
              ))}
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
              <Clock size={12} />
              <span className="uppercase tracking-tighter">
                {status?.toUpperCase() === "COMPLETED"
                  ? `Completed in ${completedDate}`
                  : status?.toUpperCase() === "IN PROGRESS"
                    ? `Due in ${deadline}`
                    : `Posted ${deadline}`}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
