const ProposalStatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";

      case "ACCEPTED":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";

      case "REJECTED":
        return "bg-red-100 text-red-700 border-red-200";

      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getDotColor = () => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-500";

      case "ACCEPTED":
        return "bg-emerald-500";

      case "REJECTED":
        return "bg-red-500";

      default:
        return "bg-gray-400";
    }
  };

  return (
    <span
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-widest ${getStatusStyles()}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${getDotColor()}`} />

      {status}
    </span>
  );
};

export default ProposalStatusBadge;
