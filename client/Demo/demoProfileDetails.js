// ── Mock data ────────────────────────────────────────────────────────────────
export const MOCK_USER = {
  name: "Shraban Das",
  username: "@shrabandas",
  avatar: null, // null → initials fallback
  bio: "CS junior @ BUET. Available for tutoring, errands & coding gigs. Fast, reliable.",
  location: "Dhaka, Bangladesh",
  joinedDate: "September 2024",
  rating: 4.8,
  reviewCount: 34,
  isVerified: true,
  skills: ["Python", "Tutoring", "Data Entry", "Graphic Design", "Errands"],
  stats: {
    helper: {
      jobsCompleted: 27,
      activeJobs: 2,
      totalEarned: 14200,
      successRate: 96,
    },
    poster: {
      jobsPosted: 9,
      activeJobs: 1,
      totalSpent: 6800,
      helpersHired: 12,
    },
  },
};

export const MOCK_REVIEWS = [
  {
    id: 1,
    reviewer: "Nafisa K.",
    avatar: null,
    rating: 5,
    text: "Shraban delivered the Python assignment ahead of schedule. Explained everything clearly. Highly recommended!",
    date: "2 days ago",
    job: "Python Assignment Help",
  },
  {
    id: 2,
    reviewer: "Raihan M.",
    avatar: null,
    rating: 5,
    text: "Super reliable for campus errands. Got my library books returned on time.",
    date: "1 week ago",
    job: "Library Book Return",
  },
  {
    id: 3,
    reviewer: "Priya S.",
    avatar: null,
    rating: 4,
    text: "Good work on the data entry task. Took slightly longer than expected but quality was solid.",
    date: "2 weeks ago",
    job: "Spreadsheet Data Entry",
  },
];

export const MOCK_ACTIVE_JOBS = [
  {
    id: 1,
    title: "Calculus Tutoring Session",
    role: "helper",
    status: "In Progress",
    dueDate: "Today, 5:00 PM",
    pay: 500,
  },
  {
    id: 2,
    title: "Campus Grocery Run",
    role: "helper",
    status: "Pending",
    dueDate: "Tomorrow",
    pay: 200,
  },
];
