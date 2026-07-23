import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import SubmitProposal from "../pages/SubmitProposal/SubmitProposal";
import api from "../api/axios";
import { useAuth } from "../../context/AuthContext";

const SubmitProposalWrapper = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    const check = async () => {
      if (!user?.email) return;
      const res = await api.get(
        `/jobs/has-applied?jobId=${id}&email=${user.email}`,
      );
      setHasApplied(res.data.applied);
    };
    fetchJob();
    check();
  }, [id, user]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!job) {
    return <p>Job not found.</p>;
  }

  return <SubmitProposal job={job} />;
};

export default SubmitProposalWrapper;
