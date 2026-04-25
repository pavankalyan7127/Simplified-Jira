import React from "react";
import TaskCard from "./TaskCard";

const TaskColumn = ({ title, color, tasks }) => {
  const dotColor = {
    red: "bg-red-500",
    yellow: "bg-yellow-500",
    green: "bg-green-500",
  }[color];

  return (
    <div className="flex-1 bg-white rounded-2xl shadow-sm p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`}></span>
        <h3 className="font-semibold text-gray-800">{title}</h3>
      </div>
      <div className="space-y-3">
        {tasks.map((t, i) => (
          <TaskCard key={i} {...t} />
        ))}
      </div>
    </div>
  );
};

export default TaskColumn;
