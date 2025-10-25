import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import { Outlet, useLocation } from "react-router";
import Footer from "../components/Footer";
import Spinner from "../components/Spinner/Spinner";

const MainLayout = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return <Spinner></Spinner>;
  }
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
