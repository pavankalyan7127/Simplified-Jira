import React from "react";
import { NavLink } from "react-router-dom";

const ProjectCard = ({ title, description, members, tasks }) => {
  return (
    <NavLink to={"/dashboard"}>
    <div className="bg-white rounded-2xl p-4 card-shadow hover:shadow-lg transition-shadow duration-200 cursor-pointer">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-500 text-sm mt-1">{description}</p>

      <div className="flex items-center gap-2 mt-3 flex-wrap">
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-md font-medium">
          Active
        </span>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
          {members} members
        </span>
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
          {tasks} tasks
        </span>
      </div>
    </div>
    </NavLink>
  );
};

export default ProjectCard;
