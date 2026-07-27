import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../../context/AuthContext";
import ActiveJobCard from "../../components/ActiveJobs/ActiveJobCard";

const ActiveJobs = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const fetchJobs = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);

      const jobsRes = await api.get(`/jobs/helper-active/${user.email}`);

      const jobsWithSubmission = await Promise.all(
        jobsRes.data.map(async (job) => {
          try {
            const submissionRes = await api.get(
              `/work-submissions/job/${job._id}`,
            );

            return {
              ...job,
              submission: submissionRes.data,
            };
          } catch {
            return {
              ...job,
              submission: null,
            };
          }
        }),
      );

      setJobs(jobsWithSubmission);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchJobs();
  }, [user]);
  useEffect(() => {
    if (!user?.email) return;

    const handleFocus = () => {
      fetchJobs();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [user]);
  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-[#348293]/10 to-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-brand-primary mb-8">
          Active Jobs
        </h1>

        {jobs.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center border">
            <p className="text-gray-500">No active jobs.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <ActiveJobCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveJobs;
