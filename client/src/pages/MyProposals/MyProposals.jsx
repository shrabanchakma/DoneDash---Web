import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import api from "../../api/axios";

import { useAuth } from "../../../context/AuthContext";
import ProposalCard from "../../components/MyProposals/ProposalCard";

const MyProposals = () => {
  const { user } = useAuth();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyProposals = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);

      const res = await api.get(`/proposals/helper/${user.email}`);
      setProposals(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchMyProposals();
  }, [user]);

  useEffect(() => {
    if (!user?.email) return;

    const handleFocus = () => {
      fetchMyProposals();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [user]);

  if (loading) {
    return (
      <section className="bg-donedash-50 min-h-screen">
        <div className="mx-auto max-w-7xl px-8 py-20">
          <p className="text-lg text-gray-500">Loading proposals...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-donedash-50 min-h-screen">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-8 pt-20 pb-14 flex justify-between items-end">
        <div>
          <h1 className="text-6xl font-black text-brand-primary">
            My Proposals
          </h1>

          <p className="mt-6 max-w-3xl text-2xl leading-relaxed text-gray-400">
            Track every proposal you've submitted and monitor whether it has
            been accepted, rejected, or is still pending.
          </p>
        </div>

        <Link
          to="/feed"
          className="flex items-center gap-3 rounded-full bg-brand-primary px-8 py-4 font-bold uppercase tracking-wider text-white shadow-lg transition hover:opacity-90"
        >
          <Plus size={22} />
          Browse Jobs
        </Link>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-8 pb-16">
        {proposals.length === 0 ? (
          <div className="rounded-[2.5rem] bg-white p-20 text-center shadow-sm">
            <h2 className="text-3xl font-bold text-gray-800">
              No Proposals Yet
            </h2>

            <p className="mt-4 text-lg text-gray-500">
              Browse available jobs and submit your first proposal.
            </p>

            <Link
              to="/feed"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-primary px-8 py-4 font-semibold text-white"
            >
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {proposals.map((proposal) => (
              <ProposalCard key={proposal._id} proposal={proposal} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default MyProposals;
