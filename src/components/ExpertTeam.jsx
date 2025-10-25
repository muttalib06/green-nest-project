import React from "react";
import person1 from "../assets/person1.jpg";
import person2 from "../assets/person2.webp";
import person3 from "../assets/person3.jpg";
import person4 from "../assets/person4.jpg";

const ExpertTeam = () => {
  return (
    <div className="flex-col md:flex-row flex items-center gap-5 mt-10">
      <div className="grid md:grid-cols-2 flex-1 gap-3">
        <div className="shadow flex justify-center items-center flex-col py-5 px-3 border border-gray-300 space-y-3 rounded">
                <img className="w-20 h-20 rounded-full" src={person1} alt="" />
                <h3 className="font-semibold">Ethan Leaf</h3>
                <p className="text-gray-500 text-[.8rem]">Organic Gardening Specialist</p>

        </div>
        <div className="shadow flex justify-center items-center flex-col py-5 px-3 border border-gray-300 space-y-3 rounded">
                <img className="w-20 h-20 rounded-full" src={person2} alt="" />
                <h3 className="font-semibold">Liam Woods</h3>
                <p className="text-gray-500 text-[.8rem]">Botany Researcher</p>

        </div>
        <div className="shadow flex justify-center items-center flex-col py-5 px-3 border border-gray-300 space-y-3 rounded">
                <img className="w-20 h-20 rounded-full" src={person3} alt="" />
                <h3 className="font-semibold">Oliver Moss</h3>
                <p className="text-gray-500 text-[.8rem]">Indoor Plant Consultant</p>

        </div>
        <div className="shadow flex justify-center items-center flex-col py-5 px-3 border border-gray-300 space-y-3 rounded">
                <img className="w-20 h-20 rounded-full" src={person4} alt="" />
                <h3 className="font-semibold">Noah Fern</h3>
                <p className="text-center text-gray-500 text-[.8rem]">Sustainable Plant Care Expert</p>

        </div>
        
      </div>

      <div className="flex-1 text-justify px-4 md:px-0">
       <p>Our team of passionate green experts is here to guide you on your indoor plant journey. From choosing the right plants for your home to offering personalized care tips, each expert brings unique knowledge and years of experience in nurturing nature indoors. Meet the people who make your space greener, fresher, and full of life!</p>
      </div>
    </div>
  );
};

export default ExpertTeam;
