import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Star,
  MapPin,
  Calendar,
  Edit3,
  Briefcase,
  CheckCircle,
  Clock,
  DollarSign,
  ChevronRight,
  Award,
  Repeat,
  Bell,
  LogOut,
  Camera,
  Shield,
  TrendingUp,
} from "lucide-react";
import {
  MOCK_REVIEWS,
  MOCK_ACTIVE_JOBS,
  MOCK_USER,
} from "../../Demo/demoProfileDetails";
import { useAuth } from "../../context/AuthContext";

// ── Sub-components ────────────────────────────────────────────────────────────

function Avatar({ name, size = "lg", src }) {
  const initials = name
    ? name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-20 h-20 text-2xl",
  };

  if (src)
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    );

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-white flex-shrink-0`}
    >
      {initials}
    </div>
  );
}

function StarRating({ rating, size = "sm" }) {
  const starSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${starSize} ${
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

// Keep ReviewCard avatar handling intact for testimonials
function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <Avatar
          name={review.reviewer}
          size="md"
          src={review.avatarUrl || review.photoURL}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-gray-900 text-sm truncate">
              {review.reviewer}
            </p>
            <span className="text-xs text-gray-400 flex-shrink-0">
              {review.date}
            </span>
          </div>
          <StarRating rating={review.rating} />
          <p className="text-xs text-gray-500 mt-0.5 mb-2">{review.job}</p>
          <p className="text-sm text-gray-700 leading-relaxed">{review.text}</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, accent }) {
  const accents = {
    violet: "bg-violet-50 text-violet-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex flex-col gap-3">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center ${accents[accent]}`}
      >
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-gray-900 leading-none">{value}</p>
        <p className="text-xs text-gray-500 mt-1">{label}</p>
      </div>
    </div>
  );
}

function ActiveJobCard({ job }) {
  const statusColor =
    job.status === "In Progress"
      ? "bg-emerald-50 text-emerald-700"
      : "bg-amber-50 text-amber-700";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm flex items-center gap-3 cursor-pointer hover:border-violet-200 hover:shadow-md transition-all">
      <div className="w-9 h-9 rounded-xl bg-violet-50 flex items-center justify-center flex-shrink-0">
        <Briefcase className="w-4 h-4 text-violet-600" />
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

function SettingsRow({ icon: Icon, label, sublabel, onClick, danger = false }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-4 rounded-2xl border border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm transition-all text-left ${
        danger ? "hover:border-red-100 hover:bg-red-50/30" : ""
      }`}
    >
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${danger ? "bg-red-50" : "bg-gray-50"}`}
      >
        <Icon
          className={`w-4 h-4 ${danger ? "text-red-500" : "text-gray-600"}`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium text-sm ${danger ? "text-red-500" : "text-gray-800"}`}
        >
          {label}
        </p>
        {sublabel && <p className="text-xs text-gray-400 mt-0.5">{sublabel}</p>}
      </div>
      <ChevronRight
        className={`w-4 h-4 flex-shrink-0 ${danger ? "text-red-400" : "text-gray-400"}`}
      />
    </button>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
const Profile = () => {
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState("helper");

  const {
    user: authUser,
    firstName,
    lastName,
    location,
    bio,
    photoURL,
    logout,
  } = useAuth();

  // Derived display values — real auth data with mock fallbacks
  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") ||
    authUser?.displayName ||
    MOCK_USER.name;

  const displayEmail = authUser?.email || MOCK_USER.username;
  const displayLocation = location || MOCK_USER.location;
  const displayBio = bio || MOCK_USER.bio;

  // FIX: Fixed fallback hierarchy to accurately check both common mock photo keys
  const displayPhoto =
    photoURL || MOCK_USER.photoURL || MOCK_USER.avatar || null;

  const profileData = MOCK_USER;
  const stats =
    activeRole === "helper"
      ? profileData.stats.helper
      : profileData.stats.poster;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div>
      {/* ── Header ── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-900">My Profile</h1>
          <button
            onClick={() => navigate("/edit/profile")}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-50 hover:bg-violet-100 transition-colors text-violet-700 text-sm font-medium"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit
          </button>
        </div>
      </div>

      <div className="mx-auto px-4 py-6 space-y-5">
        {/* ── Profile Card ── */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-violet-500 via-indigo-500 to-violet-600" />

          <div className="px-5 pb-5">
            {/* Avatar + Role Toggle */}
            <div className="flex items-end justify-between -mt-10 mb-3">
              <div className="relative">
                <div className="ring-4 ring-white rounded-full bg-white overflow-hidden">
                  <Avatar name={displayName} size="lg" src={displayPhoto} />
                </div>
                <button
                  onClick={() => navigate("/edit/profile")}
                  className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center shadow-md hover:bg-violet-700 transition-colors"
                >
                  <Camera className="w-3 h-3 text-white" />
                </button>
              </div>

              {/* Role Toggle */}
              <div className="bg-gray-100 rounded-2xl p-1 flex gap-1">
                {/* <button
                  onClick={() => setActiveRole("helper")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeRole === "helper"
                      ? "bg-white text-violet-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Helper
                </button>
                <button
                  onClick={() => setActiveRole("poster")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeRole === "poster"
                      ? "bg-white text-indigo-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Poster
                </button> */}
              </div>
            </div>

            {/* Name + meta */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-xl font-bold text-gray-900">
                  {displayName}
                </h2>
                {profileData.isVerified && (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-xs font-medium px-2 py-0.5 rounded-full">
                    <Shield className="w-3 h-3" /> Verified
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-400">{displayEmail}</p>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <StarRating rating={profileData.rating} size="md" />
                <span className="font-bold text-gray-900 text-sm">
                  {profileData.rating}
                </span>
                <span className="text-gray-400 text-sm">
                  ({profileData.reviewCount} reviews)
                </span>
              </div>

              {/* Location + Join */}
              <div className="flex items-center gap-4 text-xs text-gray-500 flex-wrap">
                {displayLocation && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {displayLocation}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Joined{" "}
                  {profileData.joinedDate}
                </span>
              </div>

              {/* Bio */}
              {displayBio && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {displayBio}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            {activeRole === "helper" ? "Your Performance" : "Hiring Stats"}
          </h3>
          {activeRole === "helper" ? (
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                icon={CheckCircle}
                label="Jobs Completed"
                value={stats.jobsCompleted}
                accent="emerald"
              />
              <StatCard
                icon={Briefcase}
                label="Active Jobs"
                value={stats.activeJobs}
                accent="violet"
              />
              <StatCard
                icon={DollarSign}
                label="Total Earned (৳)"
                value={`${(stats.totalEarned / 1000).toFixed(1)}k`}
                accent="indigo"
              />
              <StatCard
                icon={Award}
                label="Success Rate"
                value={`${stats.successRate}%`}
                accent="amber"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                icon={Briefcase}
                label="Jobs Posted"
                value={stats.jobsPosted}
                accent="indigo"
              />
              <StatCard
                icon={Clock}
                label="Active Jobs"
                value={stats.activeJobs}
                accent="violet"
              />
              <StatCard
                icon={DollarSign}
                label="Total Spent (৳)"
                value={`${(stats.totalSpent / 1000).toFixed(1)}k`}
                accent="amber"
              />
              <StatCard
                icon={CheckCircle}
                label="Helpers Hired"
                value={stats.helpersHired}
                accent="emerald"
              />
            </div>
          )}
        </div>

        {/* ── Active Jobs ── */}
        {MOCK_ACTIVE_JOBS.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
                <Clock className="w-4 h-4" /> Active Jobs
              </h3>
              <button className="text-xs text-violet-600 font-medium hover:underline">
                View All
              </button>
            </div>
            <div className="space-y-2.5">
              {MOCK_ACTIVE_JOBS.map((job) => (
                <ActiveJobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}

        {/* ── Recent Reviews ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
              <Star className="w-4 h-4" /> Recent Reviews
            </h3>
            <button className="text-xs text-violet-600 font-medium hover:underline">
              See All {profileData.reviewCount}
            </button>
          </div>
          <div className="space-y-2.5">
            {MOCK_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>

        {/* ── Account Settings ── */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4" /> Account
          </h3>
          <div className="space-y-2">
            <SettingsRow
              icon={Bell}
              label="Notifications"
              sublabel="Manage alerts and reminders"
              onClick={() => navigate("/notifications")}
            />
            <SettingsRow
              icon={Repeat}
              label="Switch Role"
              sublabel={`Currently viewing as ${activeRole === "helper" ? "Helper" : "Poster"}`}
              onClick={() =>
                setActiveRole(activeRole === "helper" ? "poster" : "helper")
              }
            />
            <SettingsRow
              icon={Shield}
              label="Privacy & Security"
              sublabel="Password, linked accounts"
              onClick={() => navigate("/privacy")}
            />
            <SettingsRow
              icon={LogOut}
              label="Log Out"
              onClick={handleLogout}
              danger
            />
          </div>
        </div>

        <div className="h-6" />
      </div>
    </div>
  );
};

export default Profile;
