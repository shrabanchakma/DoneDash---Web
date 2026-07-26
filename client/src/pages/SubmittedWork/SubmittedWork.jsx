import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";

const SubmittedWork = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(null);

  useEffect(() => {
    const fetchSubmission = async () => {
      try {
        const res = await api.get(`/work-submissions/${id}`);
        setSubmission(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load submission data.");
      }
    };

    fetchSubmission();
  }, [id]);

  if (!submission) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  const job = submission.jobId || {};

  const handleAccept = async () => {
    try {
      await api.patch(`/work-submissions/${id}/accept`);

      toast.success("Work accepted.");

      navigate(`/submit-payment/${id}`);
    } catch (err) {
      console.log(err);

      toast.error("Failed to accept work.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-[#348293]/10 to-white py-10 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl border shadow-sm p-8">
        <h1 className="text-3xl font-bold text-brand-primary">
          Submitted Work
        </h1>

        <div className="mt-8 space-y-4">
          <div>
            <p className="text-sm text-gray-400">Job</p>
            <p className="font-semibold">{job.title}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Helper</p>
            <p className="font-semibold">{submission.helperEmail}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Completion Message</p>
            <p>{submission.message}</p>
          </div>

          {submission.review && (
            <div>
              <p className="text-sm text-gray-400">Review</p>
              <p>{submission.review}</p>
            </div>
          )}

          {Number(submission.rating) > 0 && (
            <div>
              <p className="text-sm text-gray-400">Rating</p>
              <p>⭐ {submission.rating}/5</p>
            </div>
          )}
        </div>

        {submission.images?.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {submission.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className="rounded-xl border h-60 w-full object-cover"
              />
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4 mt-10">
          <button
            onClick={handleAccept}
            className="bg-green-600 text-white rounded-xl py-3 font-semibold cursor-pointer"
          >
            Accept Work
          </button>

          <button className="bg-red-500 text-white rounded-xl py-3 font-semibold cursor-pointer">
            Reject Work
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubmittedWork;
