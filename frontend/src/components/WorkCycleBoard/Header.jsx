import React from "react";
import ProgressBar from "./ProgressBar";

const Header = () => {
  return (
    <div className="flex justify-between items-center border-b pb-3">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">Current Work Cycle</h2>
        <p className="text-sm text-gray-500">Track your ongoing tasks and progress</p>
        <ProgressBar progress={42} dateRange="Oct 15 - Oct 29" />
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg">
          + Add Task
        </button>
        <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-sm rounded-lg text-gray-700">
          End Work Cycle
        </button>
      </div>
    </div>
  );
};

export default Header;
