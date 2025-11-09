import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import loginImg from "../assets/chris-lee-70l1tDAI6rM-unsplash 1.png";
import { NavLink, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import Spinner from "../components/Spinner/Spinner";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SignUp = () => {
  const {user, createUser, signInWithGoogle, setUser, updateUserProfile } =
    useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();


  const handleSignUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const photoUrl = e.target.photoUrl.value;
    const name = e.target.name.value;
    setError("");
    // password validation
    if (!password) {
      setError("please enter your password");
      return;
    }
    if (password.length < 6) {
      setError("password must be at least 6 characters long");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("password must contain at least one uppercase letter (A-Z)!");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter (a-z)!");
      return;
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);

        updateUserProfile(name, photoUrl)
          .then(() => {})
          .catch((error) => {
            console.log(error.message);
          });
        console.log(user);

        navigate("/");
      })
      .catch((error) => {
        setError(error.code)
        console.log(error)
      });
  };

  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        const user = result.user;
        setUser(user);
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
      <header className="bg-[#fcf9f3]">
        <Navbar></Navbar>
      </header>
      <div className="  flex justify-center items-center flex-col mt-20 p-20 px-4 md:px-0">
        <h2 className="text-[.8rem] md:text-3xl font-bold my-4">Sign Up and Grow With Us</h2>

        <div className=" bg-white flex gap-20  items-center p-20 rounded">
          <div>
            <div className="flex items-center justify-between">
              <form onSubmit={handleSignUp} className="space-y-3">
                <div>
                  <label>Name</label> <br />
                  <input
                    type="text"
                    name="name"
                    autoComplete="off"
                    placeholder="Enter Your Name"
                    className="border text-[.8rem]   rounded-2xl px-3 py-1 mt-1 w-80"
                  />
                </div>
                <div>
                  <label>Email</label> <br />
                  <input
                    type="email"
                    name="email"
                    autoComplete="off"
                    placeholder="Enter Your Email"
                    className="border text-[.8rem]   rounded-2xl px-3 py-1 mt-1 w-80"
                  />
                </div>
                <div>
                  <label>Photo URL</label> <br />
                  <input
                    type="text"
                    name="photoUrl"
                    autoComplete="off"
                    placeholder="Photo URL"
                    className="border text-[.8rem]   rounded-2xl px-3 py-1 mt-1 w-80"
                  />
                </div>
                <div>
                  <label>Password</label> <br />
                  <div className="relative">
                    <input
                      type={visible ? "text" : "password"}
                      name="password"
                      placeholder="Enter Your Password"
                      className="border text-[.8rem]  rounded-2xl px-3 py-1 mt-1 w-80"
                    />
                    <button
                      type="button"
                      onClick={() => setVisible(!visible)}
                      className="absolute right-3 top-3"
                    >
                      {visible ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}{" "}
                    </button>
                  </div>
                </div>
                <p className="text-red-500 text-[.8rem]">{error}</p>
                <p className="text-[.8rem] mt-2">Forgot Password?</p>

                <button
                  type="submit"
                  className="border text-[.8rem] rounded-2xl px-3 py-1 mt-5 w-80 bg-[#3A5B22] text-white"
                >
                  Sign Up
                </button>
              </form>
            </div>
            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-gray-500">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            <button
              onClick={handleLoginWithGoogle}
              className="border flex gap-2 items-center w-80 justify-center bg-white text-black border-[#e5e5e5] rounded-2xl px-3 py-1"
            >
              <svg
                aria-label="Google logo"
                width="16"
                height="16"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              Login with Google
            </button>

            <p className="font-bold text-[.8rem] text-center mt-4">
              Already have an account?{" "}
              <span className="text-blue-500">
                <NavLink to="/login">Login</NavLink>
              </span>
            </p>
          </div>
          <img className="h-96 rounded hidden md:block" src={loginImg} alt="" />
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default SignUp;
