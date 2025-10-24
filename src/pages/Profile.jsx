import React, { use, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../provider/AuthProvider";
import { NavLink, Outlet } from "react-router";

const Profile = () => {
  const { user } = use(AuthContext);

  return (
    <div className="bg-[#fcf9f3]">
      <Navbar></Navbar>

      <div className="flex justify-center items-center flex-col mt-10 ">
        <div className=" mt-5 flex justify-center items-center flex-col space-y-3">
          <img className="w-28 h-28 rounded-full" src={user?.photoURL} alt="" />
          <p className="text-xl font-bold">{user?.displayName}</p>
          <p>{user?.email}</p>
          <NavLink to="/edit" className="bg-[#b3a394] btn rounded-xl">
            Edit Profile
          </NavLink>
        </div>

        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Profile;
