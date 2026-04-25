import React from "react";

const FooterBar = ({ total, completed }) => {
  const progress = Math.round((completed / total) * 100);
  return (
    <div className="mt-6 flex justify-between items-center text-sm text-gray-600 border-t pt-4">
      <div className="flex gap-6">
        <p>Total tasks: <span className="font-semibold">{total}</span></p>
        <p>Completed: <span className="font-semibold">{completed}</span></p>
        <p>Progress:</p>
        <div className="w-40 bg-gray-200 rounded-full h-2 relative">
          <div
            className="absolute top-0 left-0 bg-blue-500 h-2 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700">
          View Report
        </button>
        <button className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg">
          + Add Task
        </button>
      </div>
    </div>
  );
};

export default FooterBar;
