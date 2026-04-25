import React from "react";

const priorityColors = {
  High: "text-red-500",
  Medium: "text-yellow-500",
  Low: "text-gray-500",
};

const TaskCard = ({ title, desc, user, priority }) => {
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:shadow transition">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium text-gray-800">{title}</h4>
          <p className="text-sm text-gray-500">{desc}</p>
        </div>
        <span className={`text-xs font-medium ${priorityColors[priority]}`}>
          {priority}
        </span>
      </div>
      <div className="flex items-center mt-3">
        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-semibold"
             style={{ backgroundColor: "#4f46e5" }}>
          {user[0]}
        </div>
        <span className="ml-2 text-sm text-gray-600">{user}</span>
      </div>
    </div>
  );
};

export default TaskCard;
