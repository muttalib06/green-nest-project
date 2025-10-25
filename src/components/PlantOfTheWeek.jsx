import React from "react";
import weekPlant from "../assets/weekly-plant.jpg";

const PlantOfTheWeek = () => {
  return (
    <div>
      <h2 className="text-3xl">Plant of the Week</h2>
      <p>
        Discover a new plant every week, learn care tips, and grow your indoor
        garden
      </p>

      <div className="mt-8 flex-col md:flex-row flex-col-reverse flex">
        <div className="bg-[#e2e6db] flex justify-center items-center p-5">
          <div className="text-left space-y-4">
            <h2 className="text-3xl">
              More ways to find <br /> the{" "}
              <span className="italic"> perfect plant</span>
            </h2>
            <p>
             Whether you’re looking for low-maintenance greenery, air-purifying plants, or something that brightens your room, we make it easy to explore and find the perfect match. Filter by light level, care needs, or aesthetic — and let your ideal plant find you.
            </p>
            <button className="btn bg-[#224229] text-white">shop Now</button>
          </div>
        </div>
        <img className="w-96 rounded" src={weekPlant} alt="" />
      </div>
    </div>
  );
};

export default PlantOfTheWeek;
