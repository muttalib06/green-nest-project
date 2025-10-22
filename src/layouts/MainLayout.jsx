import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="bg-[#fcf9f3]">
      <header className="bg-[#fcf9f3]">
        <Navbar></Navbar>
      </header>

      {/* banner section */}
      <section>
        <Banner></Banner>
      </section>

      <main>
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </div>
  );
};

export default MainLayout;
