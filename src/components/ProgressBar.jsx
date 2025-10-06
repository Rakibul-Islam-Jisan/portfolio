import React from "react";

const ProgressBar = ({  value , className }) => {
  return (
    <div className="w-full pt-2 max-w-lg">
      {/* Label & Percentage */}
      <div className="flex justify-center mb-1 text-sm font-medium text-gray-700">
        <span>{value}%</span>
      </div>

      {/* Progress Container */}
      <div className="w-[80%] mx-auto shadow-[inset_2px_2px_5px_#BABECC,inset_-5px_-5px_10px_#FFF] bg-[#EBECF0] rounded-full h-2 overflow-hidden">
        {/* Progress Fill with stripes */}
        <div
          className={`h-2 rounded-full  transition-all duration-500 ${className} `}
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
