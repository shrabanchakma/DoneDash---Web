import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import api from "../../api/axios";
import JobProposalCard from "../../components/viewProposals/JobProposalCard";
import EmptyState from "../../components/viewProposals/EmptyState";

const ViewProposals = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  if (jobs) console.log("jobs are", jobs);
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs/user/jobs", {
          params: {
            email: user.email,
          },
        });

        setJobs(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-donedash-50 py-10">
      <div className="max-w-7xl mx-auto px-5">
        <h1 className="text-4xl font-bold">View Proposals</h1>

        <p className="text-gray-500 mt-2">
          Review the proposals submitted to your posted jobs.
        </p>

        {jobs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid lg:grid-cols-2 gap-6 mt-10">
            {jobs.map((job) => (
              <JobProposalCard key={job._id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewProposals;
