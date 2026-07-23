import Avatar from "./Avatar";
import StarRating from "./StarRating";

function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-xl border border-donedash-50 p-4">
      <div className="flex items-start gap-3">
        <Avatar
          name={review.reviewer}
          size="sm"
          src={review.avatarUrl || review.photoURL}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-gray-900 text-sm truncate">
              {review.reviewer}
            </p>
            <StarRating rating={review.rating} />
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {review.date} • {review.job}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mt-2">
            {review.text}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReviewCard;
