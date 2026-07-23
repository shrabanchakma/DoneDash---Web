const JobHeader = ({
  category,
  postedAgo,
  title,
  price,
  priceType = "Fixed Price",
}) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-3">
        <span className="text-xs font-bold text-donedash-600 uppercase tracking-wide">
          {category}
        </span>
        <span className="text-xs text-gray-400">• Posted {postedAgo}</span>
      </div>
      <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
        {title}
      </h1>
      <p className="text-2xl font-bold text-donedash-600">
        ৳{price}{" "}
        <span className="text-sm font-normal text-gray-400">{priceType}</span>
      </p>
    </div>
  );
};

export default JobHeader;
