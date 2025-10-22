import React from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";

const MainLayout = () => {
  return (
    <div>
      <header className="bg-[#fcf9f3]">
        <Navbar></Navbar>
      </header>

      {/* banner section */}
      <section>
        <Banner></Banner>
      </section>
    </div>
  );
};

export default MainLayout;
