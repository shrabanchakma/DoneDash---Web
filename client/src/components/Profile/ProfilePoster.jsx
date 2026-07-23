import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Calendar,
  Edit3,
  Bell,
  LogOut,
  Camera,
  Shield,
  Star,
} from "lucide-react";
import {
  Avatar,
  StarRating,
  ReviewCard,
  StatCard,
  ActiveJobCard,
  SettingsRow,
} from ".";
import {
  MOCK_REVIEWS,
  MOCK_ACTIVE_JOBS,
  MOCK_USER,
} from "../../Demo/demoProfileDetails";
import { useAuth } from "../../context/AuthContext";

const ProfilePoster = () => {
  const navigate = useNavigate();

  const {
    user: authUser,
    firstName,
    lastName,
    location,
    bio,
    photoURL,
    logout,
  } = useAuth();

  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") ||
    authUser?.displayName ||
    MOCK_USER.name;

  const displayEmail = authUser?.email || MOCK_USER.username;
  const displayLocation = location || MOCK_USER.location;
  const displayBio = bio || MOCK_USER.bio;

  const displayPhoto =
    photoURL || MOCK_USER.photoURL || MOCK_USER.avatar || null;

  const profileData = MOCK_USER;
  const stats = profileData.stats.poster;

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div>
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
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-violet-500 via-indigo-500 to-violet-600" />

          <div className="px-5 pb-5">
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
            </div>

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

              <div className="flex items-center gap-2">
                <StarRating rating={profileData.rating} size="md" />
                <span className="font-bold text-gray-900 text-sm">
                  {profileData.rating}
                </span>
                <span className="text-gray-400 text-sm">
                  ({profileData.reviewCount} reviews)
                </span>
              </div>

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

              {displayBio && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {displayBio}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label="Jobs Posted"
            value={stats.jobsPosted}
            accent="brand"
          />
          <StatCard
            label="Total Spent (৳)"
            value={`${(stats.totalSpent / 1000).toFixed(1)}k`}
            accent="success"
          />
        </div>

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

export default ProfilePoster;
