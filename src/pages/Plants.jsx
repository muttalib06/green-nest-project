import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLoaderData } from "react-router";
import PlantsCard from "../components/PlantsCard";
import Spinner from "../components/Spinner/Spinner";

const Plants = () => {
  const plantsData = useLoaderData();
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
if(loading) {
        return <Spinner></Spinner>
}
  return (
    <div className="bg-[#fcf9f3]">
      <Navbar></Navbar>

      <div className="md:max-w-[80%] mx-auto mt-10">
        <h2 className="text-center text-3xl">All Plants</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-5">
          {plantsData.map((plant) => (
            <PlantsCard key={plant.plantId} plant={plant}></PlantsCard>
          ))}
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Plants;
