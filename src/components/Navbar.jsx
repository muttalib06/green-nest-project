import React from "react";
import logo from "../assets/greenLogo-depositphotos-bgremover.png";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="max-w-[80%] mx-auto flex justify-between items-center py-5">
      <div className="text-2xl flex gap-2 items-center">
        <img className="w-20" src={logo} alt="" />
        <h2 className="font-bold text-[#224229]">Green Nest</h2>
      </div>

      <div>
        <ul className="flex gap-5 primary-color text-[.9rem]">
          <li>
            <NavLink to="/">HOME</NavLink>
          </li>
          <li>
            <NavLink to="/plants">PlANTS</NavLink>
          </li>
          <li>
            <NavLink to="/profile">MY PROFILE</NavLink>
          </li>
        </ul>
      </div>

      <NavLink to="/login" className="btn bg-[#fcf9f3] border-gray-400">Login</NavLink>
    </div>
  );
};

export default Navbar;
