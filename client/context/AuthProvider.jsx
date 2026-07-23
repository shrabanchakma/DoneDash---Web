import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { AuthContext } from "./AuthContext";
import { auth, db } from "../src/firebase/firebase";
import { AiOutlineLoading } from "react-icons/ai";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [telegram, setTelegram] = useState("");
  const [imo, setImo] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const data = docSnap.data();
            setUser(currentUser);
            setRole(data.role);
            setFirstName(data.firstName || "");
            setLastName(data.lastName || "");
            setLocation(data.location || "");
            setBio(data.bio || "");
            setPhotoURL(data.photoURL || "");
            setWhatsapp(data.whatsapp || "");
            setTelegram(data.telegram || "");
            setImo(data.imo || "");
          } else {
            setUser(currentUser);
            setRole(null);
          }
        } else {
          setUser(null);
          setRole(null);
          setFirstName("");
          setLastName("");
          setLocation("");
          setBio("");
          setPhotoURL("");
          setWhatsapp("");
          setTelegram("");
          setImo("");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUser(null);
        setRole(null);
        setFirstName("");
        setLastName("");
        setLocation("");
        setBio("");
        setPhotoURL("");
        setWhatsapp("");
        setTelegram("");
        setImo("");
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const updateProfile = async ({
    firstName: newFirstName,
    lastName: newLastName,
    whatsapp,
    telegram,
    imo,
    location: newLocation,
    bio: newBio,
    photoURL,
  }) => {
    let uploadedPhotoURL = photoURL;

    console.log("photoURL:", photoURL);
    console.log("Is File:", photoURL instanceof File);

    if (photoURL instanceof File) {
      const formData = new FormData();
      formData.append("image", photoURL);

      const res = await fetch(
        "https://api.imgbb.com/1/upload?key=256eaf7f3476d39f00723010ab666f0d",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await res.json();

      console.log("imgbb response:", data);

      if (!data.success) {
        throw new Error(data.error?.message || "Image upload to imgbb failed");
      }

      uploadedPhotoURL = data.data.url;
    }

    if (!uploadedPhotoURL) {
      uploadedPhotoURL = photoURL;
    }

    const docRef = doc(db, "users", user.uid);

    await setDoc(
      docRef,
      {
        firstName: newFirstName,
        lastName: newLastName,
        whatsapp: whatsapp || "",
        telegram: telegram || "",
        imo: imo || "",
        location: newLocation,
        bio: newBio,
        photoURL: uploadedPhotoURL,
      },
      { merge: true },
    );

    setFirstName(newFirstName);
    setLastName(newLastName);
    setLocation(newLocation);
    setBio(newBio);
    setPhotoURL(uploadedPhotoURL);
    setWhatsapp(whatsapp || "");
    setTelegram(telegram || "");
    setImo(imo || "");
  };
  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error);
      throw error;
    }
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        firstName,
        lastName,
        location,
        bio,
        photoURL,
        whatsapp,
        telegram,
        imo,
        updateProfile,
        logout,
      }}
    >
      {loading ? (
        <div className="min-h-screen flex items-center justify-center">
          <AiOutlineLoading className="w-8 h-8 animate-spin text-[#348293]" />
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
