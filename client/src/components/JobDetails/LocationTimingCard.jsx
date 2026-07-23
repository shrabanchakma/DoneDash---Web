import { MapPin, Calendar } from "lucide-react";

const LocationTimingCard = ({
  neighborhood,
  addressNote,
  date,
  timeWindow,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-donedash-50 p-5">
      <h3 className="font-bold text-gray-900 mb-4">Location & Timing</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-donedash-50 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-donedash-600" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              Neighborhood
            </p>
            <p className="text-sm font-semibold text-gray-900">
              {neighborhood}
            </p>
            {addressNote && (
              <p className="text-xs text-gray-400 mt-0.5">{addressNote}</p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-donedash-50 flex items-center justify-center flex-shrink-0">
            <Calendar className="w-4 h-4 text-donedash-600" />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              Preferred Time
            </p>
            <p className="text-sm font-semibold text-gray-900">{date}</p>
            <p className="text-xs text-gray-400 mt-0.5">{timeWindow}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationTimingCard;
