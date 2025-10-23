import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Spinner from "../components/Spinner/Spinner";


const Profile = () => {
  return (
    <div>
      <Navbar></Navbar>

      <div>
        <h1>Profile</h1>
       <Spinner></Spinner>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Profile;
