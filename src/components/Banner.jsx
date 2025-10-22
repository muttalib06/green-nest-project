import React from "react";
import bannerImg from "../assets/pexels-nextvoyage-3075352-depositphotos-bgremover.png";

const Banner = () => {
  return (
    <div className="bg-[#dbcaba]">
      <div className=" flex justify-between items-center max-w-[80%] mx-auto">
        <div className="flex-1 space-y-3">
          <h1 className="text-4xl">Uncomplicate <br /> indoor <span className="italic">gardening</span></h1>
          <p className="text-[#313232]">
            Transform your home into a green sanctuary with beautiful, healthy
            indoor plants. Explore our curated collection designed to purify
            your air, uplift your mood, and bring peace to your living space.
            Let every corner of your home breathe with nature.
          </p>
          <button className="btn bg-[#224229] text-white border-0">Shop Now</button>
        </div>

        <img className="w-96" src={bannerImg} alt="" />
      </div>
    </div>
  );
};

export default Banner;
