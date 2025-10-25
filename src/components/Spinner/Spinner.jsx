import React from "react";
import "./spinner.css";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-[#fcf9f3]">
      <div className="three-body">
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
        <div className="three-body__dot"></div>
      </div>
    </div>
  );
};

export default Spinner;
