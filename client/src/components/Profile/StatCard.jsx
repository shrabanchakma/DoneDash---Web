function StatCard({ label, value, accent = "brand" }) {
  const accents = {
    brand: "text-donedash-600",
    success: "text-action-success",
  };
  return (
    <div className="bg-white rounded-xl p-4 border border-donedash-50 flex-1">
      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className={`text-2xl font-bold ${accents[accent]}`}>{value}</p>
    </div>
  );
}

export default StatCard;
