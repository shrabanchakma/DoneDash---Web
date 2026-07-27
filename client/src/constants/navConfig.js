// src/constants/navConfig.js
export const navConfig = {
  guest: [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "Pricing", path: "/pricing" },
    { label: "How It Works", path: "/how-it-works" },
  ],
  poster: [
    { label: "Home", path: "/feed" },
    { label: "Post a Job", path: "/post-job" },
    { label: "My Posted Jobs", path: "/my-jobs" },
    { label: "View Proposals", path: "/my-job-proposals" },
    { label: "Job History", path: "/job-history" },
  ],
  helper: [
    { label: "Home", path: "/feed" },
    { label: "My Active Jobs", path: "/active-jobs" },
    { label: "My Proposals", path: "/my-proposals" },
    { label: "Job History", path: "/job-history" },
  ],
  admin: [
    { label: "Overview", path: "/admin/stats" },
    { label: "User Management", path: "/admin/users" },
    { label: "Flagged Content", path: "/admin/reports" },
    { label: "System Settings", path: "/admin/settings" },
  ],
};
