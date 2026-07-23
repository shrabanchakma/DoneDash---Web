import ProposalCard from "./ProposalCard";

const ProposalList = ({ proposals }) => {
  if (proposals.length === 0) {
    return (
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-12 text-center mt-8">
        <h3 className="text-2xl font-bold">No Proposals Yet</h3>

        <p className="text-gray-500 mt-2">
          Helpers haven't submitted any proposals for this job yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 mt-8">
      {proposals.map((proposal) => (
        <ProposalCard key={proposal._id} proposal={proposal} />
      ))}
    </div>
  );
};

export default ProposalList;
