import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import ProposalForm from "../../components/submitProposal/ProposalForm";
import toast from "react-hot-toast";
import api from "../../api/axios";
import { useAuth } from "../../../context/AuthContext";
import TaskCard from "../../components/SubmitProposal/TaskCard";

const SubmitProposal = ({ job }) => {
  const [proposal, setProposal] = useState("");
  const { user, firstName, lastName, photoURL, whatsapp, telegram, imo } =
    useAuth();

  const navigate = useNavigate();
  console.log("job", job);
  console.log("user", user);
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!whatsapp && !telegram && !imo) {
      toast((t) => (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">
            You need to add at least one communication method before submitting
            a proposal.
          </p>

          <button
            onClick={() => {
              toast.dismiss(t.id);
              navigate("/edit/profile");
            }}
            className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            Update Profile
          </button>
        </div>
      ));

      return;
    }

    try {
      const proposalData = {
        jobId: job._id,
        helperEmail: user.email,
        helperFirstName: firstName,
        helperLastName: lastName,
        helperAvatar: photoURL,
        proposalText: proposal,
      };

      await api.post("/proposals", proposalData);

      toast.success("Proposal submitted!");

      navigate("/my-proposals");
    } catch (err) {
      console.log(err);
      toast.error("Failed to submit proposal");
    }
  };
  return (
    <div className="bg-donedash-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-5">
        <Link
          to={-1}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-primary"
        >
          <ArrowLeft size={16} />
          Back to Job Details
        </Link>

        <h1 className="text-4xl font-bold mt-4">Craft Your Proposal</h1>

        <p className="text-gray-500 mt-2 max-w-xl">
          Detail how you can help complete this task. A clear and competitive
          proposal increases your chances of being hired.
        </p>

        <div className="grid lg:grid-cols-3 gap-8 mt-10">
          <TaskCard job={job} />

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-8"
          >
            <ProposalForm proposal={proposal} setProposal={setProposal} />

            <div className="flex justify-end gap-4 mt-8">
              <button
                type="button"
                className="px-6 py-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-7 py-2 rounded-full bg-brand-primary text-white hover:opacity-90 transition"
              >
                Submit Proposal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitProposal;
