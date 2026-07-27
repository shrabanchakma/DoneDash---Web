import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import api from "../../api/axios";

import DescriptionCard from "../../components/JobDetails/DescriptionCard";
import JobHeader from "../../components/JobDetails/JobHeader";
import LocationTimingCard from "../../components/JobDetails/LocationTimingCard";
import PosterCard from "../../components/JobDetails/PosterCard";
import ReferencePhotosCard from "../../components/JobDetails/ReferencePhotoCard";

function JobDetails({ job }) {
  const navigate = useNavigate();
  const { user, role } = useAuth();

  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    if (!job?._id || !user?.email) return;

    const checkIfApplied = async () => {
      try {
        const res = await api.get("/jobs/has-applied", {
          params: {
            jobId: job._id,
            email: user.email,
          },
        });

        setHasApplied(res.data.applied);
      } catch (error) {
        console.error(error);
        setHasApplied(false);
      }
    };

    checkIfApplied();
  }, [job?._id, user?.email]);

  if (!job || !job._id) {
    return <div className="p-6 text-center">Loading job details...</div>;
  }

  const handleSendProposal = () => {
    navigate(`/jobs/submit-proposal/${job._id}`);
  };

  return (
    <div className="min-h-screen bg-base-canvas p-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <JobHeader
            category={job.category}
            postedAgo={new Date(job.createdAt).toLocaleDateString()}
            title={job.title}
            price={job.budget}
          />

          <DescriptionCard
            description={job.description}
            requirements={["Bring necessary tools", "On-time delivery"]}
          />

          <LocationTimingCard
            neighborhood={job.location || "On-Campus"}
            addressNote="Main Campus Area"
            date={new Date(job.deadline).toLocaleDateString()}
            timeWindow="Flexible"
          />

          <ReferencePhotosCard photos={job.images || []} />
        </div>

        <div>
          <PosterCard
            hasApplied={hasApplied}
            posterName={job?.poster?.name || "Campus User"}
            posterAvatar={job?.poster?.avatar || ""}
            memberSince="Joined Recently"
            rating={5}
            reviewCount={1}
            onSendProposal={handleSendProposal}
            navigate={navigate}
            role={role}
          />
        </div>
      </div>
    </div>
  );
}

export default JobDetails;
