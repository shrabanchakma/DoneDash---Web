import { ShieldCheck } from "lucide-react";
import Avatar from "../profile/Avatar";
import StarRating from "../profile/StarRating";

const PosterCard = ({
  posterName,
  posterAvatar,
  memberSince,
  rating,
  reviewCount,
  paymentVerified,
  onSendProposal,
  hasApplied,
  navigate,
}) => {
  console.log("hasApplied", hasApplied);
  return (
    <div className="bg-white rounded-2xl border border-donedash-50 p-5 sticky top-6">
      {hasApplied ? (
        <button
          type="button"
          onClick={() => navigate("/my-proposals")}
          className="w-full py-3 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
        >
          View Proposal Status →
        </button>
      ) : (
        <button
          type="button"
          onClick={onSendProposal}
          className="w-full py-3 rounded-xl bg-donedash-600 text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer"
        >
          Send Proposal →
        </button>
      )}
      <hr className="border-donedash-50 mb-5" />

      <p className="text-xs text-gray-400 uppercase tracking-wide mb-3">
        About the Poster
      </p>

      <div className="flex items-center gap-3 mb-3">
        <Avatar name={posterName} size="md" src={posterAvatar} />
        <div>
          <p className="font-semibold text-gray-900 text-sm">{posterName}</p>
          <p className="text-xs text-gray-400">Member since {memberSince}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-2">
        <StarRating rating={rating} size="sm" />
        <span className="text-sm font-semibold text-gray-800">{rating}</span>
        <span className="text-xs text-gray-400">({reviewCount} reviews)</span>
      </div>

      {paymentVerified && (
        <div className="flex items-center gap-1.5 text-xs text-action-success-active font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          Payment Verified
        </div>
      )}
    </div>
  );
};

export default PosterCard;
