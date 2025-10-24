import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLoaderData, useParams } from "react-router";
import { FaShoppingCart } from "react-icons/fa";

const PlantDetail = () => {
  const [plant, setPlant] = useState(null);
  const plants = useLoaderData();
  const { id } = useParams();

  useEffect(() => {
    const findPlant = plants.find((plant) => plant.plantId == id);
    setPlant(findPlant);
  }, [plants, id]);

  return (
    <div>
      <Navbar></Navbar>
      <div className="my-10 max-w-[90%] mx-auto flex gap-8">
        <img className="flex-1 w-96" src={plant?.image} alt="" />

        <div className="flex-1">
          <div className="space-y-2">
            <h3 className="text-2xl">{plant?.plantName}</h3>
            <p className="text-xl">${plant?.price}</p>
            <hr className="text-gray-300 mt-5" />
          </div>

          <div className="mt-5 text-gray-400">
            <p>{plant?.description}</p>

            <p className="mt-8">{plant?.availableStock} in stock</p>
            <p>Rating:{plant?.rating}</p>

            <button className="bg-[#224229] w-full text-white py-2 rounded mt-3">
              Buy Now
            </button>
          </div>

          <div className="mt-8 border p-10 rounded space-y-5">
            <h4 className="text-lg flex items-center gap-3">
              {" "}
              <FaShoppingCart></FaShoppingCart> Book a Consultation
            </h4>
            <form className="space-y-3">
              <div>
                <label>Name</label> <br />
                <input
                  type="text"
                  placeholder="Your Name"
                  className="border w-full rounded-lg py-2 px-2 mt-2"
                />
              </div>
              <div>
                <label>Email</label> <br />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="border w-full rounded-lg py-2 px-2 mt-2"
                />
              </div>
              <button className="bg-[#fcf9f3] border border-gray-300 w-full rounded-lg py-2 px-2 mt-2">Book Now</button>
            </form>
          </div>
        </div>
      </div>

      <Footer></Footer>
    </div>
  );
};

export default PlantDetail;
