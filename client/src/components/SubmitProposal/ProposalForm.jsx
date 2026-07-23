const ProposalForm = ({ proposal, setProposal }) => {
  return (
    <div className="mt-10">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-lg">Your Proposal</h2>

          <p className="text-sm text-gray-500 mt-1">
            Introduce yourself and explain why you're a great fit.
          </p>
        </div>

        <span className="text-xs text-gray-400">{proposal.length}/500</span>
      </div>

      <textarea
        rows={9}
        maxLength={500}
        value={proposal}
        onChange={(e) => setProposal(e.target.value)}
        placeholder="Hi Rahim! I have experience moving furniture and own a dolly that can make this job quicker. I live nearby and can be there exactly at 10 AM. Let me know if you need any packing supplies!"
        className="w-full mt-4 rounded-2xl border border-gray-300 p-5 resize-none outline-none focus:border-brand-primary"
      />
    </div>
  );
};

export default ProposalForm;
