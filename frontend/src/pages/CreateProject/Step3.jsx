import React from "react";
import ProgressBar from "../../components/CreateProject/ProgressBar";
import { NavLink } from "react-router-dom";

const Step3 = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      {/* Header */}
      <div className="w-full max-w-4xl bg-white rounded-lg p-6 shadow-sm text-center">
        <h2 className="text-2xl font-semibold text-gray-800">Create New Project</h2>
        <p className="text-sm text-gray-500 mt-1">Step 3 of 3: Team & Roles</p>
        <ProgressBar step={3} />
      </div>

      {/* Content */}
      <div className="w-full max-w-4xl bg-white mt-6 rounded-xl shadow p-8">
        <h3 className="text-lg font-medium text-gray-800 mb-6">Add your team and assign roles</h3>

        <div className="space-y-6">
          {/* Project Leader */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Project Leader (You)
            </label>
            <p className="text-sm text-gray-600">@johndoe</p>
          </div>

          {/* Administrator */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Add Administrator (Optional)
            </label>
            <input
              type="text"
              placeholder="Search by username..."
              className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Team Members */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Add Team Members <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Search by username..."
              className="w-full border rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <p className="text-xs text-red-500 mt-1">⚠️ At least one developer is required</p>
          </div>

          {/* Summary */}
          <div className="mt-6 border rounded-lg p-4 bg-gray-50">
            <h4 className="font-medium text-gray-700 mb-2">Project Summary</h4>
            <p className="text-sm text-gray-600">Project Leader: @johndoe</p>
            <p className="text-sm text-gray-600">Developers: None added yet</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-center gap-4 mt-8">
        <NavLink to={"/step2"}>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Back
          </button>
        </NavLink>

        <NavLink to={"/dashboard"}>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Create Project
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Step3;
