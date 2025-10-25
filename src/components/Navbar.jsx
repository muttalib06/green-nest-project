import { use } from "react";
import logo from "../assets/greenLogo-depositphotos-bgremover.png";
import { NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { FaChevronDown, FaSignOutAlt, FaUser } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Signout Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <>
      <div className="max-w-[80%] mx-auto flex flex-col space-y-3 md:space-y-0 md:flex-row justify-between items-center py-5">
        <div className="text-2xl flex gap-2 items-center">
          <img className="w-20" src={logo} alt="" />
          <h2 className="font-bold text-[#224229]">Green Nest</h2>
        </div>

        <div>
          <ul className="flex gap-5 primary-color text-[.9rem]">
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b pb-1" : "")}
                to="/"
              >
                HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b pb-1" : "")}
                to="/plants"
              >
                PlANTS
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => (isActive ? "border-b pb-1" : "")}
                to="/profile"
              >
                MY PROFILE
              </NavLink>
            </li>
          </ul>
        </div>

        {user ? (
          <div className="flex gap-4 items-center">
            {/* Dropdown */}
            <div className="dropdown dropdown-start">
              <div
                tabIndex={0}
                role="button"
                className=" flex items-center gap-3 m-1"
              >
                <div className="border border-gray-300 rounded-full p-2">
                  <FaUser></FaUser>
                </div>{" "}
                <FaChevronDown></FaChevronDown>
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box z-2 w-52 p-2 shadow-sm"
              >
                <li className="pl-2 text-sm text-gray-700 ">
                  {user?.displayName}
                </li>
                <li>
                  <div>
                    <FaSignOutAlt></FaSignOutAlt>
                    <button
                      onClick={handleLogOut}
                      className="w-full flex items-center  py-2 text-sm text-gray-700"
                    >
                      Logout
                    </button>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-x-3">
            <NavLink to="/login" className="btn bg-[#fcf9f3] border-gray-400">
              Login
            </NavLink>
            <NavLink to="/sign-up" className="btn bg-[#fcf9f3] border-gray-400">
              Register
            </NavLink>
          </div>
        )}
      </div>
      <ToastContainer></ToastContainer>
    </>
  );
};

export default Navbar;
