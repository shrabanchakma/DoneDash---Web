import Avatar from "./Avatar";
import StarRating from "./StarRating";

function ReviewCard({ review, role }) {
  const isHelperProfile = role === "helper";
  console.log("review from reviewcard->", review);
  const rating = isHelperProfile ? review.posterRating : review.helperRating;
  const text = isHelperProfile ? review.posterReview : review.helperReview;
  const reviewerEmail = isHelperProfile
    ? review.posterEmail
    : review.helperEmail;

  return (
    <div className="bg-white rounded-xl border border-donedash-50 p-4">
      <div className="flex items-start gap-3">
        <Avatar name={reviewerEmail} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-semibold text-gray-900 text-sm truncate">
              {reviewerEmail}
            </p>
            <StarRating rating={rating} />
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            {new Date(review.updatedAt).toLocaleDateString()}
            {review.jobId?.title ? ` • ${review.jobId.title}` : ""}
          </p>
          <p className="text-sm text-gray-600 leading-relaxed mt-2">{text}</p>
        </div>
      </div>
    </div>
  );
}

export default ReviewCard;
