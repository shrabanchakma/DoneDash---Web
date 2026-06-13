import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, MapPin, Camera, User, FileText } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

// ── Reused Avatar Sub-component ──────────────────────────────────────────────
function Avatar({ name, size = "lg", src }) {
  const initials = name ? name : "?";

  const sizes = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-20 h-20 text-2xl",
  };

  if (src)
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover`}
      />
    );

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-white flex-shrink-0`}
    >
      {initials}
    </div>
  );
}

// ── Main Page Component ───────────────────────────────────────────────────────
const EditProfile = () => {
  const navigate = useNavigate();
  const {
    firstName: initialFirstName,
    lastName: initialLastName,
    location: initialLocation,
    bio: initialBio,
    photoURL: initialPhoto,
    updateProfile,
  } = useAuth();

  // ── State Management ──
  const [firstName, setFirstName] = useState(initialFirstName || "");
  const [lastName, setLastName] = useState(initialLastName || "");
  const [location, setLocation] = useState(initialLocation || "");
  const [bio, setBio] = useState(initialBio || "");
  const [previewPhoto, setPreviewPhoto] = useState(initialPhoto || null);
  const [photoFile, setPhotoFile] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Derived display name for Avatar initialization fallback
  const displayName = [firstName, lastName].filter(Boolean).join(" ") || "?";

  // ── Handlers ──
  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setPhotoFile(file);

    const reader = new FileReader();

    reader.onload = (event) => {
      setPreviewPhoto(event.target.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await updateProfile({
        firstName,
        lastName,
        location,
        bio,

        // Send the actual File if selected,
        // otherwise send the existing URL.
        photoURL: photoFile || previewPhoto,
      });

      navigate("/profile");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Header ── */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-600 transition-colors"
              aria-label="Back to profile"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">Edit Profile</h1>
          </div>
          <button
            onClick={handleSave}
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400 transition-colors text-white text-sm font-medium shadow-sm"
          >
            <Save className="w-3.5 h-3.5" />
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      <div className="mx-auto px-4 py-6 space-y-5 ">
        {/* ── Profile Header Card ── */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-violet-500 via-indigo-500 to-violet-600" />

          <div className="px-5 pb-6">
            {/* Avatar Interaction Row */}
            <div className="flex items-end justify-between -mt-10 mb-6">
              <div className="relative group">
                <div className="ring-4 ring-white rounded-full overflow-hidden bg-white">
                  <Avatar name={displayName} size="lg" src={previewPhoto} />
                </div>
                <label
                  htmlFor="photo-upload"
                  className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Camera className="w-5 h-5 text-white" />
                </label>
                <label
                  htmlFor="photo-upload"
                  className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center shadow-md hover:bg-violet-700 transition-colors cursor-pointer border-2 border-white"
                >
                  <Camera className="w-3.5 h-3.5 text-white" />
                </label>
                <input
                  id="photo-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </div>
            </div>

            {/* ── Form Inputs ── */}
            <form onSubmit={handleSave} className="space-y-4">
              {/* Name Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all text-sm text-gray-900 font-medium"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all text-sm text-gray-900 font-medium"
                  />
                </div>
              </div>

              {/* Location Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Dhaka, Bangladesh"
                  className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all text-sm text-gray-900 font-medium"
                />
              </div>

              {/* Bio Textarea */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Professional Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell clients about your expertise and work ethic..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:border-violet-500 focus:ring-1 focus:ring-violet-500 outline-none transition-all text-sm text-gray-700 font-medium leading-relaxed resize-none"
                />
              </div>
            </form>
          </div>
        </div>
        <div className="h-6" />
      </div>
    </div>
  );
};

export default EditProfile;
