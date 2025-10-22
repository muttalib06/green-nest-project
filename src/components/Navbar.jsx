import React from "react";
import logo from "../assets/greenLogo-depositphotos-bgremover.png";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="max-w-[80%] mx-auto flex justify-between items-center py-5">
      <div className="text-2xl flex gap-2 items-center">
        <img className="w-[80px]" src={logo} alt="" />
        <h2>Green Nest</h2>
      </div>

      <div>
        <ul className="flex gap-5 text-gray-500">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/plants">Plants</NavLink>
          </li>
          <li>
            <NavLink to="/profile">My Profile</NavLink>
          </li>
        </ul>
      </div>

      <button className="btn bg-[#fcf9f3] border-gray-400">Login</button>
    </div>
  );
};

export default Navbar;
