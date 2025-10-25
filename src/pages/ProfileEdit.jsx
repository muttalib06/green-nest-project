import React, { useContext, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../provider/AuthProvider";
import { useNavigate } from "react-router";
import Spinner from "../components/Spinner/Spinner";

const ProfileEdit = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoURL || "");
  const navigate = useNavigate();
  const handleUpdate = (e) => {
    e.preventDefault();

    updateUserProfile(displayName, photoUrl)
      .then(() => {
        navigate("/profile");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  return (
    <div className="bg-[#fcf9f3]">
      <Navbar></Navbar>
      <div className="flex justify-center items-center flex-col mt-20 px-5 md:px-0">
        <div className="flex justify-start flex-col space-y-3">
          <h2 className="font-bold text-2xl">Edit Profile</h2>
          <p>
            Keep your personal details private. <br /> Information you add here
            is visible to anyone who can view your profile.
          </p>

          <img className="w-28 h-28 rounded-full" src={user?.photoURL} alt="" />

          <form onSubmit={handleUpdate} className="space-y-3 mt-3">
            <div className="border p-4 rounded-xl">
              <label className="font-semibold">Name</label> <br />
              <input
                onChange={(e) => setDisplayName(e.target.value)}
                type="text"
                value={displayName}
                className="focus:outline-none"
              />
            </div>
            <div className="border p-4 rounded-xl">
              <label className="font-semibold">Photo URL</label> <br />
              <input
                onChange={(e) => setPhotoUrl(e.target.value)}
                type="text"
                value={photoUrl}
                className="focus:outline-none w-full"
              />
            </div>
            <button type="submit" className="bg-[#b3a394] btn rounded-xl">
              Change
            </button>
          </form>
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default ProfileEdit;
