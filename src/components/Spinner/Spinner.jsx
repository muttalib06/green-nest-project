import React from "react";
import "./spinner.css";

const Spinner = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-[#fcf9f3]">
      <div class="three-body">
        <div class="three-body__dot"></div>
        <div class="three-body__dot"></div>
        <div class="three-body__dot"></div>
      </div>
    </div>
  );
};

export default Spinner;
