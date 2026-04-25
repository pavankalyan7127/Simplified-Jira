import React from "react";
import ProgressBar from "../../components/CreateProject/ProgressBar";
import { NavLink } from "react-router-dom";

const Step1 = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      {/* Header */}
      <div className="w-full max-w-4xl bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-800">Create New Project</h2>
        <p className="text-sm text-gray-500 mt-1">Step 1 of 3: Project Type</p>
        <ProgressBar step={1} />
      </div>

      {/* Content */}
      <div className="w-full max-w-4xl bg-white mt-6 rounded-xl shadow p-8">
        <h3 className="text-xl font-medium text-center text-gray-800 mb-6">
          Where do you want to manage your team and workflow?
        </h3>
        <p className="text-center text-sm text-gray-500 mb-8">
          Choose the best setup for your team
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          {/* Card 1 */}
          <div className="flex-1 border rounded-xl p-6 hover:border-blue-500 cursor-pointer transition">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2 text-blue-600">
                <i className="fas fa-user text-lg"></i>
                <span className="font-medium">Team-Managed Project</span>
              </div>
              <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">Recommended</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Simpler and flexible — each team controls its own settings.
              Perfect for small teams or college projects.
            </p>
            <p className="text-xs text-gray-400 mt-3">Quick setup, easy to use, no admin required</p>
          </div>

          {/* Card 2 */}
          <div className="flex-1 border rounded-xl p-6 hover:border-blue-500 cursor-pointer transition">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2 text-blue-600">
                <i className="fas fa-building text-lg"></i>
                <span className="font-medium">Company-Managed Project</span>
              </div>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded">Advanced</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              More control and structure — suited for large organizations.
              Requires admin permissions.
            </p>
            <p className="text-xs text-gray-400 mt-3">
              Centralized control, custom workflows, admin features
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-center gap-4 mt-8">
        <NavLink to={"/homepage"}>
          <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
            Cancel
          </button>
        </NavLink>

        <NavLink to={"/step2"}>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Next
            </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Step1;
