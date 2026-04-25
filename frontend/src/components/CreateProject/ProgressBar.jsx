import React from "react";

const ProgressBar = ({ step }) => {
  const stepWidths = ["w-1/3", "w-2/3", "w-full"];
  return (
    <div className="w-2/3 mx-auto mt-2">
      <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full bg-blue-500 transition-all duration-300 ${stepWidths[step - 1]}`}></div>
      </div>
    </div>
  );
};

export default ProgressBar;
