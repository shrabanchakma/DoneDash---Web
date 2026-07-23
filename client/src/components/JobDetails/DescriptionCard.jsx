export default function DescriptionCard({ description }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-lg font-bold mb-3">Job Description</h3>
      <p className="text-gray-600 leading-relaxed whitespace-pre-line">
        {description}
      </p>
    </div>
  );
}
