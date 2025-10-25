import { use } from "react";
import logo from "../assets/greenLogo-depositphotos-bgremover.png";
import { NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogOut = () => {
    logOut()
      .then(() => {
        alert("Sign Out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="max-w-[80%] mx-auto flex flex-col space-y-3 md:space-y-0 md:flex-row justify-between items-center py-5">
      <div className="text-2xl flex gap-2 items-center">
        <img className="w-20" src={logo} alt="" />
        <h2 className="font-bold text-[#224229]">Green Nest</h2>
      </div>

      <div>
        <ul className="flex gap-5 primary-color text-[.9rem]">
          <li>
            <NavLink className={({isActive}) => isActive?"border-b pb-1":""} to="/">HOME</NavLink>
          </li>
          <li>
            <NavLink className={({isActive}) => isActive?"border-b pb-1":""} to="/plants">PlANTS</NavLink>
          </li>
          <li>
            <NavLink className={({isActive}) => isActive?"border-b pb-1":""} to="/profile">MY PROFILE</NavLink>
          </li>
        </ul>
      </div>

      {user ? (
        <button
          onClick={handleLogOut}
          className="btn bg-[#fcf9f3] border-gray-400"
        >
          Logout
        </button>
      ) : (
        <NavLink to="/login" className="btn bg-[#fcf9f3] border-gray-400">
          Login
        </NavLink>
      )}
    </div>
  );
};

export default Navbar;
