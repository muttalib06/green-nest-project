import React, { use } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../provider/AuthProvider";

const ProfileEdit = () => {
  const { user } = use(AuthContext);
  return (
    <div className="bg-[#fcf9f3]">
      <Navbar></Navbar>
      <div className="flex justify-center items-center flex-col mt-20">
        <div className="flex justify-start flex-col space-y-3">
          <h2 className="font-bold text-2xl">Edit Profile</h2>
          <p>
            Keep your personal details private. <br /> Information you add here
            is visible to anyone who can view your profile.
          </p>

          <img className="w-28 h-28 rounded-full" src={user?.photoURL} alt="" />

          <form className="space-y-3 mt-3">
            <div className="border p-4 rounded-xl">
              <label>Name</label> <br />
              <input type="text" className="focus:outline-none" />
            </div>
            <div className="border p-4 rounded-xl">
              <label>Photo URL</label> <br />
              <input type="text" className="focus:outline-none"/>
            </div>
            <button className="bg-[#b3a394] btn rounded-xl">Change</button>
          </form>
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default ProfileEdit;
