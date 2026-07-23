import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, CheckCircle } from "lucide-react";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext";

const ProposalDetails = () => {
  const { proposalId } = useParams();
  const navigate = useNavigate();
  const { whatsapp, telegram, imo } = useAuth();
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    const fetchProposal = async () => {
      try {
        const res = await api.get(`/proposals/${proposalId}`);
        setProposal(res.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to load proposal.");
      } finally {
        setLoading(false);
      }
    };

    fetchProposal();
  }, [proposalId]);

  const handleAcceptProposal = async () => {
    const hasCommunication =
      whatsapp?.trim() || telegram?.trim() || imo?.trim();

    if (!hasCommunication) {
      toast(
        (t) => (
          <div className="flex flex-col gap-2">
            <span className="font-medium">
              Add at least one communication method before accepting a proposal.
            </span>

            <Link
              to="/edit/profile"
              onClick={() => toast.dismiss(t.id)}
              className="text-brand-primary font-semibold hover:underline"
            >
              Go to Edit Profile →
            </Link>
          </div>
        ),
        {
          duration: 6000,
          icon: "⚠️",
        },
      );

      return;
    }

    try {
      setAccepting(true);

      await api.patch(`/proposals/${proposalId}/accept`, {
        whatsapp,
        telegram,
        imo,
      });

      setProposal((prev) => ({
        ...prev,
        status: "ACCEPTED",
      }));

      toast.success("Proposal accepted!");

      navigate("/my-job-proposals");
    } catch (err) {
      console.log(err);
      toast.error("Failed to accept proposal.");
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Proposal not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-donedash-50 py-10">
      <div className="max-w-4xl mx-auto px-5">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-brand-primary mb-8 cursor-pointer"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-10">
          <div className="flex items-start justify-between">
            <div className="flex gap-5">
              <img
                src={proposal.helperAvatar}
                alt={proposal.helperFirstName}
                className="w-24 h-24 rounded-full object-cover"
              />

              <div>
                <h1 className="text-3xl font-bold">
                  {proposal.helperFirstName} {proposal.helperLastName}
                </h1>

                <div className="flex items-center gap-2 mt-3 text-gray-500">
                  <Calendar size={17} />
                  Submitted on{" "}
                  {new Date(proposal.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            <span
              className={`px-4 py-2 rounded-full text-sm font-bold uppercase
                ${
                  proposal.status === "PENDING"
                    ? "bg-yellow-100 text-yellow-700"
                    : proposal.status === "ACCEPTED"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                }`}
            >
              {proposal.status}
            </span>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold mb-4">Proposal</h2>

            <div className="bg-gray-50 rounded-2xl p-6 leading-8 text-gray-700 whitespace-pre-wrap">
              {proposal.proposalText}
            </div>
          </div>

          {proposal.status === "PENDING" && (
            <div className="flex justify-end mt-10">
              <button
                disabled={accepting}
                onClick={handleAcceptProposal}
                className="flex items-center gap-2 bg-action-success hover:bg-action-success-hover text-white px-7 py-3 rounded-xl transition disabled:opacity-60 cursor-pointer"
              >
                <CheckCircle size={20} />

                {accepting ? "Accepting..." : "Accept Proposal"}
              </button>
            </div>
          )}

          {proposal.status === "ACCEPTED" && (
            <div className="flex justify-end mt-10">
              <div className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-6 py-3 rounded-xl font-semibold">
                <CheckCircle size={18} />
                Proposal Accepted
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProposalDetails;
