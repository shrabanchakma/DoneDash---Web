import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";
import JobSummaryCard from "../../components/jobProposalList/JobSummaryCard";
import ProposalList from "../../components/jobProposalList/ProposalList";

const JobProposalList = () => {
  const { jobId } = useParams();

  const [job, setJob] = useState(null);
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobRes, proposalRes] = await Promise.all([
          api.get(`/jobs/${jobId}`),
          api.get(`/proposals/job/${jobId}`),
        ]);

        setJob(jobRes.data);
        setProposals(proposalRes.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [jobId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-donedash-50 py-10">
      <div className="max-w-6xl mx-auto px-5">
        <h1 className="text-4xl font-bold">Job Proposals</h1>

        <p className="text-gray-500 mt-2">
          Review the proposals submitted for this job.
        </p>

        <JobSummaryCard job={job} proposalCount={proposals.length} />

        <ProposalList proposals={proposals} />
      </div>
    </div>
  );
};

export default JobProposalList;
