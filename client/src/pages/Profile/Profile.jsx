import { useNavigate } from "react-router-dom";
import { Edit3, Bell, LogOut } from "lucide-react";
import {
  Avatar,
  StarRating,
  ReviewCard,
  StatCard,
  SettingsRow,
} from "../../components/profile";
import { MOCK_REVIEWS, MOCK_USER } from "../../../Demo/demoProfileDetails";
import { useAuth } from "../../../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import CommunicationCard from "../../components/Profile/CommunicationCard";

const Profile = () => {
  const navigate = useNavigate();
  const {
    user,
    firstName,
    lastName,
    photoURL,
    logout,
    role,
    whatsapp,
    telegram,
    imo,
  } = useAuth();
  const displayName =
    [firstName, lastName].filter(Boolean).join(" ") || user?.displayName;
  console.log("role", role);
  const displayPhoto = photoURL;
  const profileData = MOCK_USER;
  const stats = profileData.stats.helper;
  const [jobsPosted, setJobsPosted] = useState(0);

  useEffect(() => {
    if (!user?.email) return;

    const fetchStats = async () => {
      try {
        const { data } = await api.get(
          `/jobs/stats?email=${user?.email || ""}`,
        );
        console.log(data.jobsPosted);
        setJobsPosted(data.jobsPosted);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, [user]);
  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div className="bg-base-canvas min-h-screen p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-xs font-semibold text-donedash-600 uppercase tracking-wide">
            Profile Dashboard
          </p>
        </div>
        <button
          onClick={() => navigate("/edit/profile")}
          className="flex items-center gap-1.5 text-sm font-medium text-donedash-600 hover:text-donedash-600/80 cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-donedash-50 p-5">
            <div className="flex items-center gap-3">
              <Avatar name={displayName} size="lg" src={displayPhoto} />
              <div>
                <p className="font-bold text-gray-900">{displayName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-action-success/15 text-action-success-active capitalize">
                    {role}
                  </span>
                  <div className="flex items-center gap-1">
                    <StarRating rating={profileData.rating} />
                    <span className="text-xs font-semibold text-gray-700">
                      {profileData.rating}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <hr className="my-4 border-donedash-50" />

            <button className="w-full py-2.5 mb-2.5 rounded-xl bg-donedash-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer">
              View Public Profile
            </button>
            {/* Logout Button */}
            <SettingsRow
              icon={LogOut}
              label="Log out"
              onClick={handleLogout}
              danger
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {role == "poster" && (
              <>
                <StatCard
                  label="Jobs Posted"
                  value={jobsPosted}
                  accent="brand"
                />
                <StatCard
                  label="Total Spent (৳)"
                  // value={`${(stats.totalSpent / 1000).toFixed(1)}k`}
                  value={1000}
                  accent="success"
                />
              </>
            )}
            {role == "helper" && (
              <>
                <StatCard label="Jobs Done" value={100} accent="brand" />
                <StatCard
                  label="Total Earned (৳)"
                  // value={`${(stats.totalSpent / 1000).toFixed(1)}k`}
                  value={1000}
                  accent="success"
                />
              </>
            )}
          </div>
          <CommunicationCard
            whatsapp={whatsapp}
            telegram={telegram}
            imo={imo}
          />
          <div className="bg-white rounded-2xl border border-donedash-50 p-2">
            <SettingsRow
              icon={Bell}
              label="Notifications"
              sublabel="Manage alerts and reminders"
              onClick={() => navigate("/notifications")}
            />
          </div>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 bg-donedash-50/60 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Recent Reviews</h3>
            <button className="text-xs text-donedash-600 font-medium hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-3">
            {MOCK_REVIEWS.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
