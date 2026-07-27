import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../api/axios";
import JobCard from "../MyPostedJobs/JobCard";

const JobHistory = () => {
  const { user, role } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchHistory = async () => {
    if (!user?.email || !role) return;

    try {
      setLoading(true);

      const endpoint =
        role === "poster"
          ? `/jobs/history/poster/${user.email}`
          : `/jobs/history/helper/${user.email}`;

      const res = await api.get(endpoint);

      setJobs(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchHistory();
  }, [user, role]);

  useEffect(() => {
    if (!user?.email || !role) return;

    const handleFocus = () => {
      fetchHistory();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [user, role]);
  const formattedJobs = jobs.map((submission) => {
    const job = submission.jobId;

    return {
      id: submission._id,
      jobId: job._id,

      title: job.title,
      description: job.description,
      location: job.location,
      category: job.category,
      budget: job.budget,

      status: submission.status,

      rating: submission.rating,

      review: submission.review,

      completedDate: new Date(submission.updatedAt).toLocaleDateString(
        "en-US",
        {
          month: "short",
          day: "numeric",
          year: "numeric",
        },
      ),
    };
  });

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#348293]/15 to-white px-6 pb-24 pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h1 className="text-6xl font-bold text-brand-primary">Job History</h1>

          <p className="mt-4 text-xl text-gray-400">
            View all of your completed jobs.
          </p>
        </div>

        {formattedJobs.length === 0 ? (
          <div className="rounded-3xl border bg-white p-16 text-center">
            <p className="text-gray-500">No completed jobs yet.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {formattedJobs.map((job) => (
              <JobCard key={job.id} job={job} history />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobHistory;
