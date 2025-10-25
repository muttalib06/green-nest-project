import React, { useContext, useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import loginImg from "../assets/chris-lee-70l1tDAI6rM-unsplash 1.png";
import { NavLink, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import Spinner from "../components/Spinner/Spinner";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // reset password state
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMessage, setForgotMessage] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";
  console.log(from);

  const { signIn, signInWithGoogle, resetPassword } = useContext(AuthContext);
  // reset function
  const handleResetPassword = (e) => {
    e.preventDefault();
    setForgotError("");
    setForgotMessage("");
    setForgotLoading(true);
    resetPassword(forgotEmail)
      .then(() => {
        setForgotMessage("A password reset email has been sent to your Gmail");
        setForgotLoading(false);
        setForgotEmail("");
      })
      .catch((error) => {
        setForgotError("Enter a valid registered email");
        setForgotLoading(false);
        console.log(error.message);
      });
  };
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    setError("");

    signIn(email, password)
      .then(() => {
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.log(error.message);
        setError("Invalid email or password.Please try again!");
      });
  };

  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        const user = result.user;
        navigate(from, { replace: true });
        console.log(user);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };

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
      <div className="flex justify-center items-center flex-col mt-20 p-20 px-4 md:px-0">
        <h2 className="text-[.8rem]  md:text-3xl font-bold my-4">
          Sign In and Grow Your Indoor Garden
        </h2>

        <div className=" bg-white flex gap-20  items-center p-20 rounded">
          <div>
            <div className="flex items-center justify-between">
              <form onSubmit={handleLogin}>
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
                <div className="mt-4">
                  <label>Password</label> <br />
                  <div className="relative">
                    <input
                      type={visible ? "text" : "password"}
                      name="password"
                      placeholder="Enter Your Password"
                      className="border text-[.8rem] rounded-2xl px-3 py-1 mt-1 w-80"
                    />
                    <button
                      onClick={() => setVisible(!visible)}
                      type="button"
                      className="absolute right-4 top-3"
                    >
                      {visible ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setShowForgotModal(true)}
                  type="button"
                  className="text-[.8rem] mt-3 hover:text-blue-500"
                >
                  Forgot Password?
                </button>

                <p className="text-red-500 text-[.8rem]">{error}</p>

                <button
                  type="submit"
                  className="border rounded-2xl px-3 py-1 mt-5 w-80 bg-[#3A5B22] text-white"
                >
                  Login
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
              Have an account?{" "}
              <span className="text-blue-500">
                <NavLink to="/sign-up">Sign Up</NavLink>
              </span>
            </p>
          </div>
          <img className="h-90 rounded hidden md:block" src={loginImg} alt="" />
        </div>
      </div>

      {/* Forgot Password Modal UI (Practice Version) */}
      {showForgotModal && (
        <div className="fixed inset-0 flex items-center justify-center  bg-gray-300 bg-opacity-40">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-lg">
            <h3 className="text-xl font-semibold mb-3 text-center text-gray-800">
              Reset Password
            </h3>

            <form onSubmit={handleResetPassword}>
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="border rounded-2xl px-3 py-2 w-full text-sm outline-none focus:border-green-600"
                required
              />

              {forgotError && (
                <p className="text-red-500 text-sm mt-2">{forgotError}</p>
              )}

              {forgotMessage && (
                <p className="text-green-600 text-sm mt-2">{forgotMessage}</p>
              )}

              <div className="flex justify-between mt-5">
                <button
                  type="submit"
                  className="bg-[#3A5B22] text-white px-4 py-2 rounded-2xl w-[48%] hover:bg-[#2f471a]"
                >
                  {forgotLoading ? "sending..." : "Send Reset Link"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="border border-gray-400 text-gray-700 px-4 py-2 rounded-2xl w-[48%] hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer></Footer>
    </div>
  );
};

export default Login;
