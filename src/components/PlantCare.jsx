import React, {useEffect, useState } from "react";
import { BiLeaf } from "react-icons/bi";
import { BsDroplet } from "react-icons/bs";
import { PiSunLight } from "react-icons/pi";

const PlantCare = ({ plantsData }) => {
  const [plant, setPlant] = useState({});
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (plantsData && plantsData.length > 0) {
      const firstPlant = plantsData[0];
      setPlant(firstPlant);
      setActive(firstPlant.plantId);
    }
  }, []);

  const handleClick = (id) => {
    const findPlant = plantsData.find(
      (singlePlant) => singlePlant.plantId === id
    );
    setPlant(findPlant);
    setActive(id);
  };

  return (
    <div className="mt-10 flex-col md:flex-row  flex justify-between items-center md:items-start gap-20">
      <div>
        <h3 className="font-bold text-xl">All Plants</h3>
        <ul className="mt-5 space-y-3">
          {plantsData.map((singlePlant) => (
            <li className="hover:text-gray-400" key={singlePlant.plantId}>
              {" "}
              <button
                className={`${
                  active === singlePlant.plantId ? "text-gray-400" : ""
                }`}
                onClick={() => handleClick(singlePlant.plantId)}
              >
                {singlePlant.plantName}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex-2 border-l pl-0 px-2 md:px-0 md:pl-8 space-y-2">
        {/* watering */}
        <div className="group rounded-xl p-6 shadow">
          <div className="flex items-center mb-4">
            <div>
              <BsDroplet className="text-blue-400 text-2xl " />
            </div>
            <h3 className="text-lg font-bold  ml-3">Watering</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs  uppercase tracking-wide">Frequency</p>
              <p className="text-blue-400 font-semibold">
                {plant?.watering?.frequency}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Amount
              </p>
              <p className="text-blue-400 font-semibold">
                {plant?.watering?.amount}
              </p>
            </div>
            <div className="pt-2 border-t border-blue-500/20">
              <p className="text-xs text-blue-400 italic">
                {plant?.watering?.tips}
              </p>
            </div>
          </div>
        </div>

        {/* sunlight */}

        <div className="group rounded-xl p-6 shadow">
          <div className="flex items-center mb-4">
            <div>
              <PiSunLight className="text-orange-400 text-2xl" size={24} />
            </div>
            <h3 className="text-lg font-bold  ml-3">Sunlight</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Requirement
              </p>
              <p className="text-orange-400 font-semibold">
                {plant?.sunlight?.requirement}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Duration
              </p>
              <p className="text-orange-400 font-semibold">
                {plant?.sunlight?.duration}
              </p>
            </div>
            <div className="pt-2 border-t border-yellow-500/20">
              <p className="text-xs text-orange-400 italic">
                {plant?.sunlight?.tips}
              </p>
            </div>
          </div>
        </div>

        {/* fertilizer */}

        <div className="group rounded-xl p-6 shadow">
          <div className="flex items-center mb-4">
            <div>
              <BiLeaf className="text-[#82b440] text-2xl " size={24} />
            </div>
            <h3 className="text-lg font-bold  ml-3">Fertilizing</h3>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Frequency
              </p>
              <p className="text-[#82b440]  font-semibold">
                {plant?.fertilizing?.frequency}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wide">
                Type
              </p>
              <p className="text-[#82b440] font-semibold">
                {plant?.fertilizing?.type}
              </p>
            </div>
            <div className="pt-2 border-t border-green-500/20">
              <p className="text-xs text-[#82b440] italic">
                {plant?.fertilizing?.tips}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCare;
