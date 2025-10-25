import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { AuthContext } from "../provider/AuthProvider";
import { NavLink, Outlet } from "react-router";
import Spinner from "../components/Spinner/Spinner";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Spinner></Spinner>;
  }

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
