import { CalendarDays, MapPin, Wallet, Star } from "lucide-react";

const TaskCard = ({ job }) => {
  if (!job || !job._id) {
    return (
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-fit">
        Loading task details...
      </div>
    );
  }

  const formattedDate = job.deadline
    ? new Date(job.deadline).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "No deadline set";

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-fit">
      <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-gray-600">
        {job.category}
      </span>
      <h2 className="text-xl font-bold mt-4 leading-7">{job.title}</h2>
      <p className="text-gray-500 text-sm mt-3 leading-6">{job.description}</p>
      <div className="border-t my-6"></div>
      <div className="space-y-6">
        <div className="flex gap-3">
          <Wallet size={18} className="text-brand-primary mt-1" />
          <div>
            <p className="text-xs uppercase text-gray-400">Client Budget</p>
            <p className="font-semibold text-lg">৳ {job.budget}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <CalendarDays size={18} className="text-brand-primary mt-1" />
          <div>
            <p className="text-xs uppercase text-gray-400">Deadline</p>
            <p>{formattedDate}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <MapPin size={18} className="text-brand-primary mt-1" />
          <div>
            <p className="text-xs uppercase text-gray-400">Location</p>
            <p>{job.location || "On-Campus"}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 rounded-2xl p-4 flex items-center gap-3">
        <img
          src={job.poster?.avatar || "/default-avatar.png"}
          alt={job.poster?.name || "Poster"}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h3 className="font-semibold">{job.poster?.name || "Campus User"}</h3>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Star size={14} fill="#FACC15" strokeWidth={0} />
            Poster
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
