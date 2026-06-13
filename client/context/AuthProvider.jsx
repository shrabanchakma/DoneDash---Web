// src/context/AuthProvider.jsx
import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { AuthContext } from "./AuthContext";
import { auth, db } from "../src/firebase/firebase";
import { AiOutlineLoading } from "react-icons/ai";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [photoURL, setPhotoURL] = useState("");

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
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setUser(null);
        setRole(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // ── Upload avatar to imgbb and update Firestore ───────────────────────────
  const updateProfile = async ({
    firstName: newFirstName,
    lastName: newLastName,
    phone,
    location: newLocation,
    bio: newBio,
    photoURL,
  }) => {
    let uploadedPhotoURL = photoURL;

    console.log("photoURL:", photoURL);
    console.log("Is File:", photoURL instanceof File);

    // Upload only if a new file was selected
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

    // If no new image was selected, keep the existing URL
    if (!uploadedPhotoURL) {
      uploadedPhotoURL = photoURL;
    }

    // Save to Firestore
    const docRef = doc(db, "users", user.uid);

    await setDoc(
      docRef,
      {
        firstName: newFirstName,
        lastName: newLastName,
        phone: phone || "",
        location: newLocation,
        bio: newBio,
        photoURL: uploadedPhotoURL,
      },
      { merge: true },
    );

    // Update local state
    setFirstName(newFirstName);
    setLastName(newLastName);
    setLocation(newLocation);
    setBio(newBio);
    setPhotoURL(uploadedPhotoURL);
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
        updateProfile,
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
