const ReferencePhotosCard = ({ photos }) => {
  if (!photos?.length) return null;

  return (
    <div className="bg-white rounded-2xl border border-donedash-50 p-5">
      <h3 className="font-bold text-gray-900 mb-4">Reference Photos</h3>
      <div className="grid grid-cols-3 gap-3">
        {photos.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`Reference ${i + 1}`}
            className="w-full h-28 object-cover rounded-xl border border-donedash-50"
          />
        ))}
      </div>
    </div>
  );
};

export default ReferencePhotosCard;
