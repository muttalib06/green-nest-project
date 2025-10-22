import React from "react";

const PlantsCard = ({ plant }) => {
  const { plantName, image, price, rating } = plant;
  return (
    <div className="border border-gray-300 p-4 rounded shadow space-y-3">
     <div className="flex justify-center items-center">
       <img className="w-90 h-90 rounded" src={image} alt="" />
     </div>
      <h3 className="text-2xl">{plantName}</h3>
      <div className="flex justify-between items-center">
        <p>{price} US$</p>
        <p>{rating}</p>
      </div>
      <button className="btn bg-[#224229] text-white w-full">View Detail</button>
    </div>
  );
};

export default PlantsCard;
