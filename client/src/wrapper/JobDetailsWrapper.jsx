import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AiOutlineLoading } from "react-icons/ai";
import api from "../api/axios";
import JobDetails from "../pages/JobDetails/JobDetails";

const JobDetailsWrapper = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data);
      } catch (err) {
        console.error("Error loading job:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchSingleJob();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-canvas">
        <AiOutlineLoading className="w-10 h-10 animate-spin text-[#348293]" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-gray-500">Job not found.</p>
        <button
          onClick={() => navigate("/feed")}
          className="px-6 py-2 bg-[#348293] text-white rounded-xl"
        >
          Back to Feed
        </button>
      </div>
    );
  }

  return <JobDetails job={job} />;
};

export default JobDetailsWrapper;
