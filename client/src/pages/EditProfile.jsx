import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  MapPin,
  Camera,
  User,
  FileText,
  MessageCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Avatar({ name, size = "lg", src }) {
  const initials = name ? name.charAt(0) : "?";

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
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-donedash-500 to-donedash-700 flex items-center justify-center font-bold text-white flex-shrink-0`}
    >
      {initials}
    </div>
  );
}

const EditProfile = () => {
  const navigate = useNavigate();
  const {
    firstName: initialFirstName,
    lastName: initialLastName,
    location: initialLocation,
    bio: initialBio,
    photoURL: initialPhoto,
    updateProfile,
    whatsapp: initialWhatsapp,
    telegram: initialTelegram,
    imo: initialImo,
  } = useAuth();

  // Local States
  const [firstName, setFirstName] = useState(initialFirstName || "");
  const [lastName, setLastName] = useState(initialLastName || "");
  const [location, setLocation] = useState(initialLocation || "");
  const [bio, setBio] = useState(initialBio || "");
  const [whatsapp, setWhatsapp] = useState(initialWhatsapp || "");
  const [telegram, setTelegram] = useState(initialTelegram || "");
  const [imo, setImo] = useState(initialImo || "");

  const [previewPhoto, setPreviewPhoto] = useState(initialPhoto || null);
  const [photoFile, setPhotoFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [communicationError, setCommunicationError] = useState("");

  const displayName = [firstName, lastName].filter(Boolean).join(" ") || "?";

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
    if (e) e.preventDefault();

    setCommunicationError("");

    // Validation Check
    if (!whatsapp.trim() && !telegram.trim() && !imo.trim()) {
      setCommunicationError(
        "Please provide at least one communication method.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      await updateProfile({
        firstName,
        lastName,
        whatsapp,
        telegram,
        imo,
        location,
        bio,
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
    <div className="bg-base-canvas ">
      {/* Header Sticky Bar */}
      <div className="bg-white border-b border-donedash-50 sticky top-0 z-20">
        <div className=" mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="p-1.5 rounded-xl hover:bg-donedash-50 text-gray-600 transition-colors cursor-pointer"
              aria-label="Back to profile"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-gray-900">Edit Profile</h1>
          </div>
          {/* Changed type button to handle submit via HTML form tracking */}
          <button
            form="edit-profile-form"
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-donedash-600 hover:opacity-90 disabled:bg-donedash-400 transition-opacity text-white text-sm font-semibold shadow-sm cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            {isSubmitting ? "Saving..." : "Save"}
          </button>
        </div>
      </div>

      {/* Main Form container layout */}
      <div className=" mx-auto px-6 py-6 space-y-5">
        <div className="bg-white rounded-2xl border border-donedash-50 shadow-sm overflow-hidden">
          <div className="h-24 bg-donedash-600/10 border-b border-donedash-50" />

          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-10 mb-6">
              <div className="relative group">
                <div className="ring-4 ring-white rounded-full overflow-hidden bg-white shadow-sm">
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
                  className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-donedash-600 flex items-center justify-center shadow-md hover:opacity-90 transition-opacity cursor-pointer border-2 border-white"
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

            <form
              id="edit-profile-form"
              onSubmit={handleSave}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-donedash-600 uppercase tracking-wide flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm text-gray-900 font-medium"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-donedash-600 uppercase tracking-wide flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Doe"
                    className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm text-gray-900 font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-donedash-600 uppercase tracking-wide flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Uttara, Dhaka"
                  className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm text-gray-900 font-medium"
                />
              </div>
              <div className="space-y-4">
                <label className="text-xs font-semibold text-donedash-600 uppercase tracking-wide flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Communication Methods
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="WhatsApp Number"
                    className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm"
                  />

                  <input
                    type="text"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                    placeholder="Telegram Username"
                    className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm"
                  />

                  <input
                    type="text"
                    value={imo}
                    onChange={(e) => setImo(e.target.value)}
                    placeholder="IMO Number"
                    className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm"
                  />
                </div>

                {communicationError && (
                  <p className="text-sm text-red-600 font-medium">
                    {communicationError}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-donedash-600 uppercase tracking-wide flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Professional Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell clients about your expertise and work ethic..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-donedash-50 bg-base-canvas/40 focus:bg-white focus:border-donedash-600 focus:ring-1 focus:ring-donedash-600 outline-none transition-all text-sm text-gray-700 font-medium leading-relaxed resize-none"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;
