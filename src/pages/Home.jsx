import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import PlantsCard from "../components/PlantsCard";
import PlantCare from "../components/PlantCare";
import ExpertTeam from "../components/ExpertTeam";
import PlantOfTheWeek from "../components/PlantOfTheWeek";

const Home = () => {
  const [plants, setPlants] = useState([]);
  const plantsData = useLoaderData();

  useEffect(() => {
    const filteredData = plantsData.filter((plant) => plant.rating > 4.6);
    setPlants(filteredData);
  }, [plantsData]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="md:max-w-[80%] mx-auto mt-5">
      <h2 className="text-center text-3xl">Most Popular</h2>
      <div className="grid md:grid-cols-3 gap-6 mt-5">
        {plants.map((plant) => (
          <PlantsCard key={plant.plantId} plant={plant}></PlantsCard>
        ))}
      </div>
      {/* plant care guide section */}
      <div className="mt-10">
        <h2 className="text-center text-3xl">
          Plant Care <span>Guide</span>
        </h2>
        <PlantCare plantsData={plantsData}></PlantCare>
      </div>

      {/* Expert Team section */}
      <div className="mt-10">
        <h2 className="text-center text-3xl">Meet Our Green Expert</h2>
        <ExpertTeam></ExpertTeam>
      </div>

      {/* weekly plant */}
      <div className="text-center mt-20">
        <PlantOfTheWeek></PlantOfTheWeek>
      </div>
    </div>
  );
};

export default Home;
